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
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 }
]
```

## lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac

- inputSha256: `aa148c121065564250e2909313cc236e83b9e9e663efcc0c35c92ef15f350bac`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-47ba75e2fcb0b5b5a7c9aba1 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-3283763616e650de594f425d (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-8d20b50cacc897b59edaa19f (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-d0fe7b2ba960b90ab893cc41 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-74576ec6720b900045a6828d (context), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), tax-financial-provisions-act-2022-11-20/p-c1a37b2a7564d7994f7fa4e6 (context), tax-financial-provisions-act-2022-11-20/p-5fc6eecc39d4fc0066e4fe66 (cited), tax-financial-provisions-act-2022-11-20/p-301df47b394214f008612653 (context), tax-financial-provisions-act-2022-11-20/p-5faa41b7d15c0bd78de7ff1e (context), tax-financial-provisions-act-2022-11-20/p-0aa0eaf49c8a3796dbdc04f4 (cited), tax-financial-provisions-act-2022-11-20/p-039fb0b7577a7852610495b6 (context), labour-charges-reduction-act-2022-03-28/p-3ab6d7866b68153d9d9b566d (context), labour-charges-reduction-act-2022-03-28/p-943f579cb25197a054d3a7a0 (cited), labour-charges-reduction-act-2022-03-28/p-8ee59ea2849ecd2a10535bf0 (context), labour-charges-reduction-act-2022-03-28/p-672fc47719ba69b5ba8196ff (context), labour-charges-reduction-act-2022-03-28/p-2f063f58156e46bcdaf8b45b (cited), labour-charges-reduction-act-2022-03-28/p-5125036e2e6fad014319bce3 (context), income-tax-code-art-275-5-income-2021/p-d33a9806f1d14bd50a854294 (context), income-tax-code-art-275-5-income-2021/p-47b07e8685923f89bdbd3373 (cited), income-tax-code-art-275-5-income-2021/p-89bf71bfcc0c77bbf25cbde2 (context), circular-2021-c-99-one-third-norm/p-eb85e7202888c0ce7a6df8cf (context), circular-2021-c-99-one-third-norm/p-38d72679daca25c9a48854c3 (cited), circular-2021-c-99-one-third-norm/p-e43eb37feaca9948fea86ed3 (context), circular-2021-c-99-one-third-norm/p-7f7df6a98444426300e937db (context), circular-2021-c-99-one-third-norm/p-44389d98086169c76c7e194c (cited), circular-2021-c-99-one-third-norm/p-61e1a0c915575e104e90ca40 (context), circular-2021-c-99-one-third-norm/p-2f8317ed8a91c93a96c1a516 (cited), circular-2021-c-99-one-third-norm/p-12a45cce2b233597887e9bf7 (context), income-tax-code-art-275-5-historical/p-5a5ec38c403ee0b17b14bc10 (context), income-tax-code-art-275-5-historical/p-f6fd16608e845c031fabbc0d (cited), income-tax-code-art-275-5-historical/p-209c7adcc66c025ad4dcd6a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac","kind":"threshold","title":"One-third norm: at least one third of monthly working time in team works in immovable property on site","actor":{"text":"Employer claiming the exemption for a given employee and month.","evidenceIds":["e2"]},"action":{"text":"May claim the exemption for an employee only if, under the employee's work arrangement, at least one third of the employee's working time in the month concerned was spent in team works in immovable property on location.","evidenceIds":["e1","e2","e4","e6"]},"conditions":[{"text":"From 10 December 2022 (statute: art. 275/5, § 5, paragraph inserted by the Act of 20 November 2022, art. 50, 4°): the numerator counts the hours effectively worked in team plus the hours of suspension of the employment contract with continued pay only where it can be shown that the employee, under the work arrangement, would have done team works in immovable property on location; the denominator counts all hours effectively worked plus all hours of suspension with continued pay; periods of suspension without pay are not taken into account.","evidenceIds":["e6","e7","e8","e9","e10","e11"]},{"text":"Historical, before 1 April 2022 (statute: art. 275/5, § 1, fourth paragraph, as then in force; its application to construction team work rests on circular 2020/C/38, guidance): the numerator included actual work plus all suspensions of the employment contract with continued pay; unpaid suspension periods were not counted in the denominator. From 16 November 2021 circular 2021/C/99, FAQ 9.2 and note 13 (guidance, not law) counts paid suspension hours in the numerator only where the worker, under the work arrangement, would have done team works in immovable property on location and such work in fact took place; for 16 November 2021 to 31 March 2022 this guidance conflicts with the statutory text then in force, whose reading is the default (see limitations). Whether the § 1 norm applied to § 5 at all is unsettled (see limitations).","evidenceIds":["e3","e15","e16","e17","e18"]},{"text":"Historical, from 1 April 2022 to 9 December 2022 (statute: § 1 as replaced by the Act of 28 March 2022, art. 10, 1°, applied by its art. 11 to remuneration paid or granted from 1 April 2022; applied to construction team work through § 5, which set 'de vrijstelling bedoeld in paragraaf 1' and deemed the § 5 hourly wage a shift premium, as read by the circulars): the numerator counts the hours effectively worked in shift work with a shift premium plus the hours of suspension with continued pay only where it can be shown that the employee, under the work arrangement, would have been employed in shift work and would have received a shift premium; the denominator counts all hours effectively worked plus all hours of suspension with continued pay; periods of suspension without pay are not taken into account. Circular 2021/C/99, note 13 (guidance) further requires that team work on location in fact took place.","evidenceIds":["e12","e13","e14","e19","e20","e16"]}],"exceptions":[{"text":"Per circular 2020/C/38, FAQ 14 (guidance, not law): time worked in classic shift/night work or in a continuous system cannot be added to construction team-work time to reach the one-third norm (and vice versa). From 10 December 2022 the statutory § 5 norm itself counts in the numerator only hours effectively worked in team, within a norm on team works in immovable property on location.","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"Assessed per month for which the benefit is claimed.","evidenceIds":["e2","e3"]},{"text":"The statutory § 5 norm applies from 10 December 2022, the entry into force Justel gives for the Act of 20 November 2022 (no separate date for art. 50 was found in the archived act). Before that the norm for construction team work rested on the § 1 norm as applied to § 5 by circulars 2020/C/38 and 2021/C/99 (guidance): § 1 in its version before 1 April 2022, then § 1 as replaced by the Act of 28 March 2022 for remuneration paid or granted from 1 April 2022. Circular 2021/C/99 applies from its publication on 16 November 2021, its hour basis (FAQ 3) from 1 January 2022.","evidenceIds":["e10","e11","e1","e14","e17","e18"]}],"quantities":[{"text":"At least one third of working time.","evidenceIds":["e2","e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","The circular presents the paragraph 5 one-third norm as an application of the paragraph 1 norm (but see the contradiction below: § 5 now contains its own norm) and refers to a separate FisconetPlus FAQ on the norm. Cross-check 2026-12-08: that FAQ is archived in two versions, both administrative guidance, not law: fisconet-faq-shift-night-work-one-third-norm (published 09.09.2015, updated to 31.08.2015; classic shift and night work only, with a free but coherent choice of day or hour basis, p-b92faec80aa6de43d3a11f56) and its update circular-2021-c-99-one-third-norm (16.11.2021), which extends it to construction team work (p-089f2921d45be64da64d31bd).","Relevant to Flie: monthly per-employee ratio of on-site team time to total working time would need reliable time records with team and site attribution; Flie must not present such a ratio as establishing entitlement.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm (16.11.2021; guidance, not law) computes the norm for construction team work as the working time in team works in immovable property on location in the month divided by the total working time of the month (FAQ 2.2, p-d467fd094afbdf5198940611), on an hourly basis for all such workers (FAQ 3.3, p-1bee12caf95d5b39d5d343ea; worked example 67/160 = 0.42, p-33a65e545b9ba206c07d9611). The hourly rule applies from 1 January 2022; returns filed before then could use a coherent day or hour basis (p-44389d98086169c76c7e194c). Paid suspension hours count in the numerator only where team work on location would in fact have taken place, and unpaid suspension is left out of the denominator (FAQ 9.2, p-38d72679daca25c9a48854c3); for paid suspension hours this is narrower than e3, not consistent with it (corrected by the LR5 improvement of 2026-12-10, round 22). Overtime counts in numerator and denominator in the month it is worked, not in the month it is recovered (FAQ 11, p-548280a635897a84a24fb20c); ADV days count in neither (FAQ 12, p-f39ab1a8fe0dd75a6acaf246); for agency workers the norm is computed per user undertaking (FAQ 10, p-160812207d8973a7ffd2f535). Flie could show such a ratio for information only; it does not establish entitlement.","Contradiction: the one-third norm for construction team work is statutory, not only an administrative extension: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59; same in income-tax-code-art-275-5-income-2027, p-42491392f68060728172f5e4) grants the exemption only for workers who, under their work schedule, spend at least one third of their working time in the month on team works in immovable property on location, disregards unpaid suspension, and defines the numerator (hours effectively worked in team plus paid suspension hours where the worker would have done team work on location) and the denominator (all hours effectively worked plus paid suspension hours). Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09 (new text): annex IIIter KB/WIB 92, point V/3, for income 2026 (itc-royal-decree-annex-iiiter-income-2026, FisconetPlus administrative publication) has the employer list per month and per worker the hours actually worked in team work on site, the paid suspended hours in which such work would have been done, the total hours actually worked and the total paid suspended hours (p-1a304bfcedca2274bf8d636c, p-b1b11550d7a851c63c68f4d2): the figures from which the one-third share can be checked. The annex does not state how suspended hours count toward the one third. Current force not certified.","Cross-check 2026-12-10 (law; tax-financial-provisions-act-2022-11-20, Justel text): the Act of 20 November 2022 on various tax and financial provisions, art. 50, 4° (passage p-0aa0eaf49c8a3796dbdc04f4), inserted between the fifth and sixth paragraphs of art. 275/5, § 5 the paragraph granting the exemption only for workers who, under their work schedule, spend 'tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie' in the month, with its numerator and denominator. Justel gives publication on 30 November 2022 and commencement on 10 December 2022 (passage p-5fc6eecc39d4fc0066e4fe66); the FisconetPlus notes agree ('is van toepassing 10 dagen na publicatie ... (10.12.2022)', income-tax-code-art-275-5-income-2022 passage p-b6a18067a114c33bf0161af8). The FisconetPlus versions for income 2020 and 2021 have no such paragraph in § 5 (income-tax-code-art-275-5-income-2021 passage p-f4ee72b9cb3c5ab457ecc20f). Nor does § 5 hold one in the income 2020 version (income-tax-code-art-275-5-income-2020 passage p-84b953179d1b5320f093e8d0) or in the historical file's version after the Act of 28 March 2022 (income-tax-code-art-275-5-historical passage p-f6fd16608e845c031fabbc0d); all these are FisconetPlus administrative publications, not the authentic text. Before 10 December 2022 the norm for construction team work therefore rested not on § 5 itself but on the one-third norm of § 1, fourth paragraph, the exemption that § 5 then set as 'de vrijstelling bedoeld in paragraaf 1', as read by circulars 2020/C/38 (FAQ 13) and 2021/C/99 (guidance, not law); whether that reading was correct is unsettled. The historical file also holds the 2018 wording of § 1, fourth paragraph: 'tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid zijn tewerkgesteld' (income-tax-code-art-275-5-historical passage p-c4950aafd65aada4a1129a34). Current force not certified.","LR5 improvement 2026-12-10: the counting condition now states the statutory § 5 norm in force from 10 December 2022 (Act of 20 November 2022, art. 50, 4°), under which paid suspension hours enter the numerator only where team work on location would have been done; the circular's paragraph 1 reading (all paid suspensions in the numerator) is kept as a historical condition for earlier periods, not deleted. The hour basis from 1 January 2022 (circular 2021/C/99) remains guidance.","LR5 improvement 2026-12-10 (round 22): the dated history of the paid-suspension count is corrected. Before 1 April 2022 the statutory § 1, fourth paragraph counted all paid suspensions in the numerator (income-tax-code-art-275-5-income-2021, p-47b07e8685923f89bdbd3373, the same words circular 2020/C/38 quotes, e3). Circular 2021/C/99 (published 16 November 2021, in force on publication except FAQ 3) counts paid suspension hours only where team work on location would have been done and in fact took place (FAQ 9.2 and note 13, p-38d72679daca25c9a48854c3). For 16 November 2021 to 31 March 2022 that guidance conflicts with the statute then in force: following D-047877e9 the statutory reading (all paid suspensions) is the default, the circular's narrower reading is shown as the administration's guidance, and the company's administrator sets the value it applies after its own advice; Flie does not claim either reading is correct. From 1 April 2022 § 1 as replaced by the Act of 28 March 2022, art. 10, 1° (p-943f579cb25197a054d3a7a0; art. 11, p-2f063f58156e46bcdaf8b45b) itself counts paid suspension hours only where the worker would have been employed in shift work with a shift premium, and § 5 deemed its hourly wage a shift premium (income-tax-code-art-275-5-historical, p-f6fd16608e845c031fabbc0d); the earlier condition, which said all paid suspensions counted until 10 December 2022, was wrong for this period. Note 13's further requirement that team work in fact took place remains guidance in every period. The FAQ 14 exception is now labelled as guidance. The conflict changes no Flie behaviour (no executable rule) and is recorded here as documentation only."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-3283763616e650de594f425d","quote":"Ja. De één derde-norm is van toepassing op deze steunmaatregel."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-3283763616e650de594f425d","quote":"enkel wordt toegekend aan werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand tenminste één derde van hun arbeidstijd in ploegenarbeid werken in onroerende staat op locatie verrichten."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-6490e9c4b767e939e1318d64","quote":"Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet meegerekend in de noemer."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-8d20b50cacc897b59edaa19f","quote":"dan moet de werknemer tenminste één derde van zijn arbeidstijd in ploegenarbeid werken in onroerende staat op locatie verrichten."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-8d20b50cacc897b59edaa19f","quote":"Neen."},{"id":"e6","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie"},{"id":"e7","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten"},{"id":"e8","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald."},{"id":"e9","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen."},{"id":"e10","sourceId":"tax-financial-provisions-act-2022-11-20","passageId":"p-5fc6eecc39d4fc0066e4fe66","quote":"Inwerkingtreding : 10 december 2022"},{"id":"e11","sourceId":"tax-financial-provisions-act-2022-11-20","passageId":"p-0aa0eaf49c8a3796dbdc04f4","quote":"tussen het vijfde en het zesde lid wordt een lid ingevoegd, luidende:"},{"id":"e12","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-943f579cb25197a054d3a7a0","quote":"indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen"},{"id":"e13","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-943f579cb25197a054d3a7a0","quote":"de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald."},{"id":"e14","sourceId":"labour-charges-reduction-act-2022-03-28","passageId":"p-2f063f58156e46bcdaf8b45b","quote":"Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 april 2022."},{"id":"e15","sourceId":"income-tax-code-art-275-5-income-2021","passageId":"p-47b07e8685923f89bdbd3373","quote":"Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen."},{"id":"e16","sourceId":"circular-2021-c-99-one-third-norm","passageId":"p-38d72679daca25c9a48854c3","quote":"mogen enkel in de teller worden meegeteld als er in de feiten ook effectief sprake is van ploegenarbeid en werken in onroerende staat op locatie."},{"id":"e17","sourceId":"circular-2021-c-99-one-third-norm","passageId":"p-44389d98086169c76c7e194c","quote":"Deze FAQ treedt in werking op datum van publicatie in Fisconetplus."},{"id":"e18","sourceId":"circular-2021-c-99-one-third-norm","passageId":"p-2f8317ed8a91c93a96c1a516","quote":"FOD Financiën, 16.11.2021"},{"id":"e19","sourceId":"income-tax-code-art-275-5-historical","passageId":"p-f6fd16608e845c031fabbc0d","quote":"worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend."},{"id":"e20","sourceId":"income-tax-code-art-275-5-historical","passageId":"p-f6fd16608e845c031fabbc0d","quote":"Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-10","evidenceIds":["e6","e10","e11"],"note":"Start of the one-third norm as § 5 itself states it: art. 50, 4° of the Act of 20 November 2022 inserted it. That act sets no separate date for art. 50; 10 December 2022 is the entry into force shown for the act. The conditions marked as historical in the record describe earlier periods, when the norm of § 1 was applied through the circulars."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. From 1 January 2027 § 5 gets an extra paragraph that reduces the amount by a correction factor (Programme Act of 30 May 2026, arts. 24 and 33); the parts stated in this record do not change."},"verifiedOn":"2026-12-24"}}
```

## lk-00bcae2c-e7cf-4897-965a-70b77a2994c7

- inputSha256: `24f238447a80e0cb4335edf4ca45ea627d9833c960ea01947d29e47b144821f1`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-ae540975b71e956bae108f94 (context), circular-2024-c-88/p-c6941ea32d7abbe0d6bbf18b (cited), circular-2024-c-88/p-950077a29a96b647d6073019 (context), circular-2024-c-88/p-42ac4f21b72493d29665036e (context), circular-2024-c-88/p-0e84475b42870701e04c209e (cited), circular-2024-c-88/p-ddfe67b893698da394250838 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00bcae2c-e7cf-4897-965a-70b77a2994c7","kind":"financial","title":"Circular: transfer of a business not opposable to the receiver for a month after notification, and transferee jointly liable for prepaid price","actor":{"text":"Transferee (overnemer) of a business (a set of assets allowing the clientele to be retained, used for a profession or an industrial, commercial or agricultural business); the measure also covers the establishment of a usufruct on the same assets.","evidenceIds":["e2","e3","e8"]},"action":{"text":"Is jointly liable for the transferor's fiscal and non-fiscal debts up to the price already paid if it pays before the one-month period expires; the transfer is not opposable to the receiver until then. The circular says this existing income-tax and VAT measure now covers all fiscal and non-fiscal claims. Until the period expires, the receiver may take any security or enforcement measures on the transferred assets despite the transfer.","evidenceIds":["e1","e2","e3","e6"]},"exceptions":[{"text":"Not applicable if the transferor attaches a receiver's certificate drawn up within the 30 days before notification; the certificate is refused where, on the day of the request, the transferor still owes fiscal or non-fiscal claims, or the request is made after the announcement of or during a tax investigation or after a request for information about its tax position.","evidenceIds":["e4","e7"]},{"text":"Not applicable to transfers in bankruptcy, judicial reorganisation by transfer under court authority, etc.","evidenceIds":["e5"]}],"timing":[{"text":"Opposable only after the month following the month in which a certified copy of the deed was notified to the receiver.","evidenceIds":["e2"]}],"quantities":[{"text":"Liability limited to the amount of the price already paid.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019) and its royal decree; the WMGI articles and implementing royal decree themselves (researched separately) and their current consolidated versions must be checked before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","Circular cites art. 50 WMGI. Relevance to Flie is limited to context for companies acquiring a construction business; Flie does not model business transfers.","Cross-check 2026-12-08: WMGI art. 50 is not archived (only arts. 53 to 59 of the recovery code are archived, as recovery-code-art-53 to recovery-code-art-59).","LR5 improvement 2026-12-10: after reviews run-lr5-opus-bd58-a and -b, added from the cited circular passage (p-c6941ea32d7abbe0d6bbf18b) that the measure also covers a usufruct on the same assets, that the receiver may take security or enforcement measures on the transferred assets until the period expires, and when the certificate is refused. WMGI art. 50 is still not archived."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-c6941ea32d7abbe0d6bbf18b","quote":"Deze maatregel, die reeds bestaat inzake IB en btw, wordt overgenomen in het WMGI en wordt uitgebreid naar alle fiscale en niet-fiscale schuldvorderingen (95)."},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-c6941ea32d7abbe0d6bbf18b","quote":"slechts tegenstelbaar maakt aan de ontvanger na verloop van de maand die volgt op die waarin een met het origineel eensluidend verklaard afschrift van de akte tot overdracht (of vestiging) hem ter kennis is gebracht."},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-c6941ea32d7abbe0d6bbf18b","quote":"Anderzijds is de overnemer, wanneer hij reeds een deel of het geheel van de prijs van de overdracht heeft betaald aan de overdrager voor het verstrijken van deze termijn van een maand, hoofdelijk aansprakelijk voor de betaling van de sommen verschuldigd door de overdrager uit hoofde van fiscale en niet-fiscale schuldvorderingen, tot beloop van het bedrag dat reeds is betaald."},{"id":"e4","sourceId":"circular-2024-c-88","passageId":"p-c6941ea32d7abbe0d6bbf18b","quote":"De (tijdelijke) niet-tegenstelbaarheid van de overdracht en de hoofdelijkheid van de overnemer zijn evenwel niet van toepassing indien de overdrager bij de kennisgeving van het afschrift van de akte van overdracht (of vestiging) een certificaat voegt dat uitsluitend met dit doel is opgemaakt door de ontvanger binnen 30 dagen die aan de kennisgeving voorafgaat."},{"id":"e5","sourceId":"circular-2024-c-88","passageId":"p-c6941ea32d7abbe0d6bbf18b","quote":"Deze maatregel is daarentegen niet van toepassing op overdrachten die worden uitgevoerd in bepaalde omstandigheden (faillissement, gerechtelijke reorganisatie dooroverdracht van een onderneming onder gerechtelijk gezag, enz.)."},{"id":"e6","sourceId":"circular-2024-c-88","passageId":"p-c6941ea32d7abbe0d6bbf18b","quote":"Zolang deze termijn niet verstreken is, kan de ontvanger, ondanks de overdracht, alle waarborg- of uitvoerende maatregelen nemen op de overgedragen goederen."},{"id":"e7","sourceId":"circular-2024-c-88","passageId":"p-c6941ea32d7abbe0d6bbf18b","quote":"De uitreiking van het certificaat wordt geweigerd indien, op de dag van zijn aanvraag, de overdrager bedragen verschuldigd blijft uit hoofde van fiscale en niet-fiscale schuldvorderingen, of indien de aanvraag is ingediend na de aankondiging van of tijdens een belastingonderzoek dan wel na het verzenden van een vraag om inlichtingen met betrekking tot zijn fiscale toestand."},{"id":"e8","sourceId":"circular-2024-c-88","passageId":"p-c6941ea32d7abbe0d6bbf18b","quote":"(evenals de vestiging van een vruchtgebruik op dezelfde goederen)"},{"id":"e9","sourceId":"circular-2024-c-88","passageId":"p-0e84475b42870701e04c209e","quote":"en dus het WMGI en zijn uitvoeringsbesluiten – traden in werking op 1 januari 2020."},{"id":"e10","sourceId":"circular-2024-c-88","passageId":"p-c6941ea32d7abbe0d6bbf18b","quote":"(95) Art. 50, WMGI."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e9","e10"],"note":"Circular 2024/C/88 states that the recovery code (Act of 13 April 2019) entered into force on 1 January 2020. Its footnote cites art. 50 without an amendment, while it marks amended articles. Uncertain: the text and history of art. 50 are not archived. As a rule it does not apply to claims for which an enforceable title already existed before 1 January 2020 (circular 2024/C/88, part IV)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2079be4f-4276-4e2a-a97b-8ff8db7d1b94

- inputSha256: `31e3aa993e2760a47340e9d10578339eaad55db8554fb18fd95141e3865445b8`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-14e4749b32f76dd8f62ea128 (context), circular-2024-c-88/p-6afe10fcc525d7badef074a6 (cited), circular-2024-c-88/p-336549387fe876afb8565671 (context), circular-2024-c-88/p-03aa96cf37bb88803858ec92 (cited), circular-2024-c-88/p-b3c0a44aaca7ee89734ef938 (cited), circular-2024-c-88/p-1eee37c0f5a1413954fed048 (context), recovery-code-art-13/p-4e9dee106b877bb6522f87c5 (cited), recovery-code-art-13/p-ff411ad0e545d1bd5ed510fc (cited), recovery-code-art-13/p-8bbb383380cb3d79518cef5e (context), recovery-code-art-13/p-5e31fe523c810821977ae74d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2079be4f-4276-4e2a-a97b-8ff8db7d1b94","kind":"deadline","title":"Circular: payment reminder to debtor or co-debtor, its effect date and one-month wait before enforcement","actor":{"text":"Receiver of the General Administration for Collection and Recovery pursuing a debtor or co-debtor.","evidenceIds":["e1"]},"action":{"text":"Must start recovery with an amicable phase by sending a payment reminder; enforcement measures may follow only after one month from the reminder's effective date. The reminder is required only before enforcement measures: as a rule no prior reminder is needed for conservatory or security measures or for recovery measures of the WMGI that are not enforcement measures (against a co-debtor those non-enforcement measures may be taken only from the reminder's effective date).","evidenceIds":["e1","e5","e10","e7"]},"conditions":[{"text":"A reminder to a co-debtor must include a copy of the assessment notice or collection notice, the legal or regulatory grounds and the amount of the co-debtor's debt.","evidenceIds":["e3"]},{"text":"Before the reminder is sent to a co-debtor, only conservatory or security measures may be taken against that co-debtor.","evidenceIds":["e7"]}],"exceptions":[{"text":"The one-month wait (and for the debtor the 3rd-working-day effect) does not apply where the Treasury's rights are at risk.","evidenceIds":["e6","e8"]},{"text":"The ten-day wait before the reminder may be sent does not apply where the Treasury's rights are at risk; the reminder may then be sent from expiry of the statutory payment term.","evidenceIds":["e9"]}],"timing":[{"text":"Reminder may be sent only after ten days from the first day after expiry of the legal payment term.","evidenceIds":["e2"]},{"text":"Reminder takes effect from the 3rd working day after sending (for a co-debtor regardless of risk to the Treasury).","evidenceIds":["e4","e8"]},{"text":"Enforcement only after one month from the reminder's effective date.","evidenceIds":["e5"]}],"quantities":[{"text":"10 days; 3rd working day; one month.","evidenceIds":["e2","e4","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019) and its royal decree; the WMGI articles and implementing royal decree themselves (researched separately) and their current consolidated versions must be checked before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","Circular cites art. 13 WMGI (as amended by the law of 20.12.2021). This describes administration-side procedure; it is relevant to Flie only to explain timelines a jointly liable principal may face. The circular also notes the ten-day wait may be skipped when Treasury rights are at risk (same passage).","Cross-check 2026-12-08: WMGI art. 13 is not archived (only arts. 53 to 59 of the recovery code are archived, as recovery-code-art-53 to recovery-code-art-59).","Cross-check 2026-12-09: recovery-code-art-14 (FisconetPlus, p-3d0984895e8d3aecd4c99d9a) states that the payment reminder of art. 13 counts as formal notice ('geldt als ingebrekestelling') and starts late-payment interest from its effective date; art. 13 itself, which governs the reminder and its effective date, remains not archived. Current force not certified.","Cross-check 2026-12-09 (round N): this settles the statement above that WMGI art. 13 is not archived: it is archived as recovery-code-art-13 (FisconetPlus; in force 1 January 2020 and amended by the Act of 20 December 2021 with effect from 7 January 2022 according to its notes, passages p-4e9dee106b877bb6522f87c5 and p-ff411ad0e545d1bd5ed510fc). § 1 (p-8bbb383380cb3d79518cef5e): the reminder to the debtor is sent by ordinary mail, takes effect from the third working day after sending, or from the sending date where the Treasury's rights are at risk, and may be sent only after ten days counted from the first day after the statutory payment term, unless those rights are at risk. § 2 (p-662e827370eaab0dc5738495): the reminder to a co-debtor contains a copy of the assessment notice or of the collection notice, the legal or regulatory causes and the amount of the co-debtor's debt, takes effect from the third working day after sending (no exception for Treasury rights is written for its effective date) and is subject to the same ten-day wait; for income taxes, withholding taxes and taxes assimilated to income taxes, the sending of the copy of the assessment notice starts the co-debtor's objection period of arts. 371 and 373 WIB 92, counted from the date on which that sending takes effect. § 3 (p-82f7a91aebacb63e310805ed): a first enforcement measure only after one month from the reminder's effective date, unless the Treasury's rights are at risk. § 4, second paragraph (p-87c42cbc00c6d9df11635877): recovery measures that are not enforcement measures may be taken against a co-debtor only from the effective date of the reminder sent to him, except protective use under art. 334, § 4, second paragraph, of the Programme Act of 27 December 2004. This matches the circular. The same notes flag future amendments (Act of 26 January 2021, marked 'Inwerkingtreding: 01.01.2025' yet still shown as future law; Act of 12 May 2024, in force 1 January 2028; the bracketed future wording, under which the King sets how the reminder is sent and the § 2 effective-date wording changes slightly, is not attributed to either Act in the text, so whether sending 'bij gewone zending' is still the wording in force today is unsettled); their effect is not verified here. Current force not certified. (Corrected after the Fable review of 9 December 2026.)","LR5 improvement 2026-12-10: after reviews run-lr5-opus-bd58-a and -b, the waiver of the ten-day wait where the Treasury's rights are at risk is now an exception (circular p-6afe10fcc525d7badef074a6; recovery-code-art-13, § 1, p-8bbb383380cb3d79518cef5e), and the action states that the reminder is required only before enforcement measures (context passage p-b3c0a44aaca7ee89734ef938)."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-6afe10fcc525d7badef074a6","quote":"Ongeacht de aard van de fiscale of niet-fiscale schuldvordering, begint de invordering tegen de schuldenaar of een medeschuldenaar altijd met een fase van minnelijke invordering, die bestaat uit de verzending van een aanmaning tot betaling (37)."},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-6afe10fcc525d7badef074a6","quote":"Deze mag hem slechts worden verzonden na het verstrijken van een termijn van tien dagen, te rekenen vanaf de eerste dag na het verstrijken van de wettelijke betaaltermijn van de fiscale of niet-fiscale schuldvordering"},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-6afe10fcc525d7badef074a6","quote":"b) als de invordering gebeurt ten laste van een medeschuldenaar: een exemplaar van het aanslagbiljet of een afschrift van het innings- en invorderingsbericht, de wettelijke of reglementaire oorzaken (38) en het bedrag van zijn schuld."},{"id":"e4","sourceId":"circular-2024-c-88","passageId":"p-6afe10fcc525d7badef074a6","quote":"- voor de aanmaning verzonden aan de medeschuldenaar: vanaf de 3e werkdag volgend op de verzendingsdatum (ongeacht of de rechten van de Schatkist in het gedrang zijn)."},{"id":"e5","sourceId":"circular-2024-c-88","passageId":"p-03aa96cf37bb88803858ec92","quote":"De eerste aanwending van middelen tot tenuitvoerlegging (of vervolgingen) tegen de schuldenaar of een medeschuldenaar kan slechts gebeuren na het verstrijken van een termijn van een maand vanaf de uitwerkingsdatum van de aanmaning tot betaling verstuurd aan de vervolgde schuldenaar of medeschuldenaar (40)."},{"id":"e6","sourceId":"circular-2024-c-88","passageId":"p-03aa96cf37bb88803858ec92","quote":"Deze termijn van een maand moet evenwel niet worden gerespecteerd in situaties waarin de rechten van de Schatkist in het gedrang zijn"},{"id":"e7","sourceId":"circular-2024-c-88","passageId":"p-b3c0a44aaca7ee89734ef938","quote":"Vóór de verzending van een aanmaning aan de medeschuldenaar kunnen ten aanzien van hem enkel bewarende of waarborgmaatregelen worden genomen"},{"id":"e8","sourceId":"circular-2024-c-88","passageId":"p-6afe10fcc525d7badef074a6","quote":"- voor de aanmaning verzonden aan de schuldenaar: vanaf de 3e werkdag volgend op de verzendingsdatum, behalve wanneer de rechten van de Schatkist in het gedrang zijn, in welk geval zij uitwerking heeft vanaf de verzendingsdatum;"},{"id":"e9","sourceId":"circular-2024-c-88","passageId":"p-6afe10fcc525d7badef074a6","quote":"Deze termijn van 10 dagen moet evenwel niet worden gerespecteerd wanneer de rechten van de Schatkist in het gedrang zijn. In dat geval kan de aanmaning tot betaling worden verzonden vanaf het verstrijken van de wettelijke betaaltermijn van de fiscale of niet-fiscale schuldvordering."},{"id":"e10","sourceId":"circular-2024-c-88","passageId":"p-b3c0a44aaca7ee89734ef938","quote":"Aangezien de aanmaning tot betaling slechts vereist is voor de aanwending van middelen tot tenuitvoerlegging, moet de administratie in regel geen voorafgaandelijke aanmaning tot betaling verzenden:"},{"id":"e11","sourceId":"recovery-code-art-13","passageId":"p-ff411ad0e545d1bd5ed510fc","quote":"Artikel 13 gewijzigd door de wet van 20.12.2021 (B.S.28.12.2021- Numac: 2021034484). Inwerkingtreding : 07.01.2022"},{"id":"e12","sourceId":"recovery-code-art-13","passageId":"p-4e9dee106b877bb6522f87c5","quote":"Art. 13 treedt in werking op 01.01.2020"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e11","e12"],"note":"Recovery code art. 13 is in force from 1 January 2020 and was amended by the Act of 20 December 2021 from 7 January 2022; the later date is used. An earlier wording applied from 1 January 2020. As a rule it does not apply to claims for which an enforceable title already existed before 1 January 2020 (circular 2024/C/88, part IV)."},"applicationUntil":{"status":"UNKNOWN","note":"No end date recorded. The archived page lists later amendments as future law (Act of 26 January 2021 from 1 January 2025, Act of 12 May 2024 from 1 January 2028); the archive does not confirm that they took effect or whether they change the rule stated here."},"verifiedOn":"2026-12-24"}}
```

## lk-267a5c24-9493-4a8f-b361-279d042ca199

- inputSha256: `c7c5424033124d6f9f1e820de07d0bbc3da783e19b0aeda0b603df0232f3a014`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-3aba154d448a4430aceaaca5 (cited), circular-2024-c-88/p-8c0a5238784aabfc78270dd6 (cited), circular-2024-c-88/p-fa34b94ccfafc0c240c03e57 (cited), circular-2024-c-88/p-6921c8b3409ae377f25d8eeb (context), circular-2024-c-88/p-160f8a526e2b2ca4d679f94c (context), circular-2024-c-88/p-42ac4f21b72493d29665036e (context), circular-2024-c-88/p-0e84475b42870701e04c209e (cited), circular-2024-c-88/p-ddfe67b893698da394250838 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-267a5c24-9493-4a8f-b361-279d042ca199","kind":"obligation","title":"Circular: debtors, co-debtors and third parties must produce books (including cloud-stored data) and information to recovery officials","actor":{"text":"Debtor, co-debtor or third party (including a person in a commercial or employment relationship with the debtor, such as an employer) asked by recovery officials.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Must produce requested books and documents and provide adequate, relevant and non-excessive information; data kept in an IT system must be shown in readable and intelligible form, including data on external (cloud) servers in Belgium or abroad.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Requests are limited to what is adequate, relevant and not excessive for determining the asset position of a debtor or co-debtor for recovery.","evidenceIds":["e4","e5"]},{"text":"Officials may use investigative powers only after exhausting other means available to them (only-once principle).","evidenceIds":["e8"]},{"text":"Related power of the officials, not a condition of or exception to this duty: the officials may also keep (retain) books and documents when they consider that these help show the asset position of a debtor or co-debtor. That retention right does not apply to books not yet closed, and its exercise is recorded in a report (proces-verbaal), a copy of which is handed to the person concerned within five working days; that handover is the administration's duty, not a deadline for the person asked.","evidenceIds":["e10","e9"]}],"timing":[{"text":"For written requests the official sets in the request the period within which the information must be given in writing.","evidenceIds":["e7"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019) and its royal decree; the WMGI articles and implementing royal decree themselves (researched separately) and their current consolidated versions must be checked before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","Circular cites arts. 74 and 75 WMGI. Professional-secrecy holders follow a separate disciplinary-authority procedure (art. 79 WMGI). For Flie this bears on the company's ability to export readable records it holds on employees (e.g. wages owed) when lawfully requested; Flie itself never answers authorities on a company's behalf.","Refusing to answer an information request can attract an administrative fine (see the separate fines proposition).","Cross-check 2026-12-08: WMGI arts. 74, 75 and 79 are not archived (only arts. 53 to 59 of the recovery code are archived, as recovery-code-art-53 to recovery-code-art-59). income-tax-code-art-315 is archived but is the income-tax assessment duty to produce books and documents, not the recovery-code power described here.","LR5 improvement 2026-12-10: the circular's sentence that the retention right does not apply to books not yet closed, with the five-working-day copy of the report (e9), was filed as an exception to and a timing of the duty to produce. It only limits the officials' power to keep books, and the copy is handed over by the administration; it is now stated as such in a condition with the sentence granting the retention right (e10). The circular does not say that books not yet closed need not be produced."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-8c0a5238784aabfc78270dd6","quote":"De ambtenaren belast met de invordering kunnen de voorlegging van boeken en bescheiden vragen aan de schuldenaar, aan een medeschuldenaar of aan een derde (118)."},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-8c0a5238784aabfc78270dd6","quote":"Als de boeken en bescheiden worden gehouden door middel van een informaticasysteem, moet de aangezochte persoon de op informatiedragers geplaatste gegevens in een leesbare en verstaanbare vorm ter inzage voorleggen."},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-8c0a5238784aabfc78270dd6","quote":"Wanneer de gegevens zijn opgeslagen op externe servers (“cloud”), geldt de verplichting tot mededeling ongeacht of de gegevens zich digitaal in België of in het buitenland bevinden."},{"id":"e4","sourceId":"circular-2024-c-88","passageId":"p-8c0a5238784aabfc78270dd6","quote":"De gevraagde boeken en bescheiden dienen toereikend, ter zake dienend, en niet overmatig te zijn en kunnen enkel worden opgevraagd met het oog op het bepalen van de vermogenssituatie van een schuldenaar of medeschuldenaar om de invordering van de fiscale en niet-fiscale schuldvorderingen te verzekeren."},{"id":"e5","sourceId":"circular-2024-c-88","passageId":"p-fa34b94ccfafc0c240c03e57","quote":"De ambtenaren belast met de invordering kunnen van elke persoon (schuldenaar, medeschuldenaar of derde) vorderen dat deze hem, mondeling of schriftelijk, alle in zijn bezit zijnde toereikende, ter zake dienende en niet overmatige inlichtingen meedelen"},{"id":"e6","sourceId":"circular-2024-c-88","passageId":"p-fa34b94ccfafc0c240c03e57","quote":"Het kan dus gaan om een persoon die een handels-, bank- of arbeidsrelatie heeft en dit zowel in de privé als in de beroepssfeer."},{"id":"e7","sourceId":"circular-2024-c-88","passageId":"p-fa34b94ccfafc0c240c03e57","quote":"Voor de aanvragen tot schriftelijke inlichtingen moet de ambtenaar belast met de invordering, in zijn aanvraag, de termijn bepalen waarbinnen de inlichtingen schriftelijk verstrekt moeten worden"},{"id":"e8","sourceId":"circular-2024-c-88","passageId":"p-3aba154d448a4430aceaaca5","quote":"mogen de ambtenaren belast met de invordering evenwel slechts overgaan tot de toepassing van hun onderzoeksbevoegdheden na uitputting van de andere middelen waarover ze beschikken."},{"id":"e9","sourceId":"circular-2024-c-88","passageId":"p-8c0a5238784aabfc78270dd6","quote":"De uitoefening van dit retentierecht is niet van toepassing op de boeken die niet zijn afgesloten, en maakt daarnaast het voorwerp uit van een proces-verbaal, waarvan een afschrift binnen de vijf werkdagen aan de betrokken persoon wordt uitgereikt."},{"id":"e10","sourceId":"circular-2024-c-88","passageId":"p-8c0a5238784aabfc78270dd6","quote":"De ambtenaren belast met de invordering hebben bovendien eveneens het recht de boeken en bescheiden te behouden wanneer zij menen dat deze ertoe bijdragen de vermogenssituatie van een schuldenaar of medeschuldenaar aan te tonen."},{"id":"e11","sourceId":"circular-2024-c-88","passageId":"p-0e84475b42870701e04c209e","quote":"en dus het WMGI en zijn uitvoeringsbesluiten – traden in werking op 1 januari 2020."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e11","e1","e5"],"note":"Circular 2024/C/88 states that the recovery code (Act of 13 April 2019) entered into force on 1 January 2020. Its footnotes 118 and 119 give no amendment for the articles on books and information (arts. 74 and 75), while they mark amended articles elsewhere. Uncertain: the text and history of these articles are not archived. As a rule it does not apply to claims for which an enforceable title already existed before 1 January 2020 (circular 2024/C/88, part IV)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-61b93e1b-7163-406b-92c0-852892a1e742

- inputSha256: `0dfb54e05ad0f3b7701b296d28a84aa1151a6e793558591af6ad1d09e2d11981`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-b3c0a44aaca7ee89734ef938 (context), circular-2024-c-88/p-1eee37c0f5a1413954fed048 (cited), circular-2024-c-88/p-d16b8466e6f22d1f21a8b972 (context), recovery-code-art-14/p-4b4eaac20f6128402cd928bb (context), recovery-code-art-14/p-3d0984895e8d3aecd4c99d9a (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-61b93e1b-7163-406b-92c0-852892a1e742","kind":"financial","title":"Circular: payment reminder starts late-payment interest at the legal tax rate, calculated per calendar month","actor":{"text":"Debtor or co-debtor who receives a payment reminder.","evidenceIds":["e1"]},"action":{"text":"Owes late-payment interest at the legal tax interest rate from the reminder's effective date, where interest was not already running under law or judgment.","evidenceIds":["e1"]},"conditions":[{"text":"Only where neither the law nor a judgment already caused late-payment interest to run.","evidenceIds":["e1"]}],"timing":[{"text":"Month of the reminder's effective date not counted; month of payment counted as a full month.","evidenceIds":["e3"]}],"quantities":[{"text":"Base rounded down to a multiple of EUR 10; monthly interest claimed only if at least EUR 5.","evidenceIds":["e2","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019) and its royal decree; the WMGI articles and implementing royal decree themselves (researched separately) and their current consolidated versions must be checked before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","Circular cites art. 14 WMGI. The applicable legal interest rate in tax matters for a given year is not stated here and must be verified. Flie should not compute official interest amounts.","Cross-check 2026-12-08: WMGI art. 14 is not archived (only arts. 53 to 59 of the recovery code are archived, as recovery-code-art-53 to recovery-code-art-59). No archived source for the legal interest rate in tax matters was found by search for 'wettelijke interestvoet in fiscale zaken'.","Cross-check 2026-12-09: fps-finance-legal-interest-rates-note-2026-h2 (FOD Financiën information note; guidance, not law; p-8791b24d5707d9f9bba44756) gives the civil legal interest rate (4.5% for 2026) and the commercial late-payment rate (10.5% for each half of 2026); searches for 'fiscale', 'belasting', 'belastingzaken' and 'nalatigheidsinterest' found no rate in tax matters in it, so neither figure is the WMGI art. 14 rate. The tax-matter rate remains without an archived source.","Cross-check 2026-12-09: this settles the statement above that WMGI art. 14 is not archived: recovery-code-art-14 (FisconetPlus; in force 1 January 2020 according to its note, p-3d0984895e8d3aecd4c99d9a) states that the payment reminder of art. 13 counts as formal notice and, from its effective date, starts late-payment interest at the legal interest rate in tax matters where such interest is not already running; the interest is calculated per calendar month for each claim on the remaining principal, surcharges and administrative and tax fines, rounded down to the nearest multiple of EUR 10; the month of the reminder's effective date is not counted, the month of payment counts as a full month, and a month's interest under EUR 5 is not charged. This matches the circular. Art. 14 does not state the rate, which remains without an archived source. Flie should not compute official interest amounts. Current force not certified.","Cross-check 2026-12-09 (round N): interest-act-1865-05-05 (Act of 5 May 1865, FisconetPlus consolidated text) art. 2, § 2/1 (passage p-ca0fab96e0c74dfedb6eaade) is the source of the legal interest rate in tax matters for claims collected, refunded or recovered by the FPS Finance (regional taxes under art. 3 of the special Act of 16 January 1989 excluded): for amounts to be recovered it is set each year at the average of reference index J for April, May and June of the preceding year, at least 4 pct. and at most 10 pct.; for amounts to be refunded it is 2 points lower; the FPS Finance publishes the rate for the following calendar year in a notice in the Belgian Official Gazette during the third quarter; § 2/2 bars capitalisation of that interest. This settles where the rate comes from, not the figure. The FisconetPlus note under art. 4 (passage p-6252c748dfc1ba71ce0902d6) lists 4 pct. for 2024, 2025, 2026 (notice in the Gazette of 1 July 2025) and 2027 (notice in the Gazette of 2 July 2026); that note is an administrative annotation, and the Gazette notices themselves are not archived, so the yearly figure is not taken from an archived legal instrument here. legal-interest-rate-notice-2026-01-30 (passage p-1bda65b4925937c7d6d8256c) gives 4.5% for 2026 under art. 2, § 1, the civil rate, not the rate in tax matters. Flie should not compute official interest amounts. Current force not certified.","Cross-check 2026-12-09 (round N): recovery-code-art-13 (FisconetPlus) § 1 (passage p-8bbb383380cb3d79518cef5e) is the payment reminder whose effective date art. 14 uses: sent by ordinary mail, effective from the third working day after sending, or from the sending date where the Treasury's rights are at risk; this matches the circular's description of the effective date. Current force not certified.","Cross-check 2026-12-09 (new texts): the rate figure now has a legal source. The FOD Financiën notices under art. 2, § 2/1, second paragraph, of the Act of 5 May 1865, published in the Belgian Official Gazette, set the rate of art. 2, § 2/1, first paragraph, 1° at 'vier procent' for calendar year 2026 (legal-interest-rate-tax-notice-2025-07-01, Gazette of 1 July 2025, numac 2025004733, p-da3ff512e198aa4b1eac9629) and for calendar year 2027 (legal-interest-rate-tax-notice-2026-07-02, Gazette of 2 July 2026, numac 2026004926, p-e689bf51aa9f19af2d1d902d). This confirms the FisconetPlus annotation for 2026 and 2027 and settles the statements above that the figure has no archived source for those years; the notices for 2024 and 2025 are still not archived. Flie computes no interest. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-1eee37c0f5a1413954fed048","quote":"Wanneer de nalatigheidsinteresten nog niet eerder lopen, doet zij, vanaf haar uitwerkingsdatum, een nalatigheidsinterest lopen berekend tegen de wettelijke rentevoet in fiscale zaken (41)."},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-1eee37c0f5a1413954fed048","quote":"Deze interest wordt berekend per kalendermaand op het resterend verschuldigd bedrag van de fiscale of niet-fiscale schuldvordering in hoofdsom, verhogingen, administratieve en fiscale geldboeten, afgerond op het dichtstbijzijnde lagere veelvoud van 10 euro."},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-1eee37c0f5a1413954fed048","quote":"De maand van de uitwerkingsdatum van de aanmaning tot betaling wordt niet meegerekend maar de maand in de loop waarvan de betaling gebeurt wordt gerekend voor een volledige maand. Daarnaast wordt de maandinterest slechts gevorderd indien hij minstens 5 euro bedraagt."},{"id":"e4","sourceId":"recovery-code-art-14","passageId":"p-3d0984895e8d3aecd4c99d9a","quote":"Art. 14 treedt in werking op 01.01.2020"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e4"],"note":"Recovery code art. 14 (Act of 13 April 2019) is in force from 1 January 2020 according to the archived FisconetPlus page. As a rule it does not apply to claims for which an enforceable title already existed before 1 January 2020 (circular 2024/C/88, part IV)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-77865804-b4f7-419b-9ea1-da49ddfb6b77

- inputSha256: `e16c1cad2f01841dab16c7cec81a94a83b3b8e3ed583749f1f27f04c69163741`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-f4bd4c416454a698eb72b4e2 (context), circular-2024-c-88/p-6e3d77bd0e34d342f6fbe6e4 (cited), circular-2024-c-88/p-08230f7577f315106dd1df5a (cited), circular-2024-c-88/p-1c1b58c2518d701fad28b1dc (context), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (context), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (cited), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (context), recovery-code-art-53/p-efde5a5d86f4272bc982dfee (context), recovery-code-art-53/p-8e32324d6420a081a27645cc (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-77865804-b4f7-419b-9ea1-da49ddfb6b77","kind":"financial","title":"Circular: principal or contractor jointly liable up to 35% of works price for tax and non-tax debts of a contractor or subcontractor","actor":{"text":"Principal (opdrachtgever) or contractor (aannemer) that engages a contractor or subcontractor for the works covered by the mechanism.","evidenceIds":["e1","e3"]},"action":{"text":"Is jointly and severally liable for payment of the tax and non-tax debts of its co-contractor; the circular says the former income-tax mechanism is taken into the WMGI and extended to all fiscal and non-fiscal claims.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The co-contractor has tax and/or non-tax debts at the moment the agreement is concluded; liability also covers debts arising during execution of the agreement and debts of partners of a company without legal personality acting as (sub)contractor.","evidenceIds":["e3","e5","e6"]},{"text":"Covered works: the circular names the construction, meat and guarding/surveillance sectors and an extension to delivery of ready-mixed concrete; certain green-sector activities are excluded.","evidenceIds":["e9"]}],"exceptions":[{"text":"Not applied to a natural person who has works carried out purely for private purposes.","evidenceIds":["e3"]},{"text":"Lapses where joint liability has already been applied in social-security matters against the same principal or contractor.","evidenceIds":["e7"]},{"text":"Not applied where withholding and payment were done correctly at each payment; where they were not, any amounts paid over are deducted from the amount for which the principal or contractor is held liable (art. 55, § 4, second paragraph).","evidenceIds":["e8","e12"]},{"text":"Sums covered by a correctly observed payment plan, and debts in suspension during the suspension period of a judicial reorganisation (Code of Economic Law, book XX, title V), are not debts for arts. 54 to 59 WMGI and so do not trigger the joint liability (art. 53, second paragraph; the circular says the same in its footnote 103).","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Capped at 35% of the total price of the works entrusted to the (sub)contractor, excluding VAT.","evidenceIds":["e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019) and its royal decree; the WMGI articles and implementing royal decree themselves (researched separately) and their current consolidated versions must be checked before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","Circular footnote attributes the mechanism to arts. 53 to 59 WMGI (art. 53 as amended by the law of 20.12.2021) and, for the social-security counterpart, to arts. 30bis and 30ter of the law of 27.06.1969; the statutory texts are archived as recovery-code-art-53 to recovery-code-art-59 and social-security-act-1969 (art. 30bis), the royal decree of 27.12.2007 as royal-decree-2007-12-27 (Justel, amendments published up to 12.02.2026) and the FOD Financiën pages as fod-withholding-summary and fod-withholding-construction; read them for the exact definitions of works, sectors and exclusions.","The circular describes the scope of 'bedoelde werken' only by sector names; it does not list the activity codes or works definitions. Do not derive which Flie works orders are in scope from this proposition.","Cross-check 2026-12-08: recovery-code-art-54 § 1 and § 2 (p-5998899fe58a59894274c8f7, p-c321c4a3656fc2aa98f03ac8) make the principal or contractor jointly liable when the co-contractor has debts at the time the contract is concluded, § 4 (p-f0ba965b5ddf336a82b0af03) caps this at 35 percent of the total price of the works excluding VAT, § 6 (p-ee3900eb7aca95b2eaf67fd9) extends it to debts arising during performance, and § 7 (p-2972ee5f2782dd611601d0cd) excludes it where social joint liability under art. 30bis § 3 or 30ter § 2 was already applied; this matches the circular. The FisconetPlus page records an amendment of art. 54 by art. 35 of the Act of 10.02.2026 (in force 09.03.2026); correction 2026-12-08: that amending act is now archived as various-fiscal-provisions-act-2026-02-10, and its art. 35 (p-3a164d50b13e72f8ea9e37b1) only replaces the reference to Civil Code arts. 1200 to 1216 in art. 54, § 3 by arts. 5.160 to 5.164, so the paragraphs relied on here are unchanged. Current force not certified.","Cross-check 2026-12-08: recovery-code-art-53 (p-8e32324d6420a081a27645cc, p-d6e0acba46cb3ad2b05c47d9) defines 'works' as the activities of art. 20 § 2 of VAT royal decree no. 1 (archived as vat-royal-decree-1-art-20, p-832fa2b5680f41fcc33433a2) and the delivery of ready-mix concrete, minus 33 listed agriculture, horticulture and forestry activities, plus activities designated by the King; royal-decree-2007-12-27 arts. 1 and 2 (p-e66fe06fdaeab2b70c6c0a6d, p-01d0268de2b5560e05ca3ee9) designate the security and meat sectors. The private natural-person exception is recovery-code-art-58 (p-54dfe4105857b24085801843).","LR5 improvement 2026-12-10: added, after review run-lr5-opus-bd58-a (MAJOR) and -b, the exclusion of sums under a correctly observed payment plan and debts suspended in judicial reorganisation (recovery-code-art-53, second paragraph, p-8bce7cf4f3abf43d13f95723; circular footnote 103 as guidance) and the deduction of amounts paid over when withholding was not correct at every payment (recovery-code-art-55, § 4, second paragraph, p-bb3b7b39b51fa15c5cb201df). Not modelled here: the subsidiary cascaded joint liability of art. 54, § 8 (p-db38d9a6a5ee242177fc6071; circular p-08230f7577f315106dd1df5a), under which the principal, the contractor and every intervening subcontractor are jointly liable when a subcontractor does not pay the sums claimed from it under §§ 1 and 2, applied first to the contractor that engaged that subcontractor and then in cascade to earlier contractors and lastly the principal, where the contractor has not paid within thirty days after service of a writ of execution ('dwangbevel'); it belongs in a separate proposition."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"De maatregel van de hoofdelijke aansprakelijkheid en de inhoudingsplicht van de opdrachtgever of de aannemer die een beroep doet op een aannemer of een onderaannemer die fiscale schulden heeft"},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"wordt overgenomen in het WMGI en wordt uitgebreid naar alle fiscale en niet-fiscale schuldvorderingen (101)."},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"Er wordt aan herinnerd dat deze maatregel de opdrachtgever – met uitzondering van de natuurlijke persoon die louter voor privédoeleinden werken laat uitvoeren – of de aannemer die voor de bedoelde werken een beroep doet op een aannemer of op een onderaannemer die fiscale en/of niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, hoofdelijk aansprakelijk stelt voor de betaling van de schulden van zijn medecontractant."},{"id":"e4","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot 35 % van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief btw."},{"id":"e5","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"- geldt eveneens voor de fiscale en niet-fiscale schulden van de vennoten van een vennootschap zonder rechtspersoonlijkheid die optreedt als aannemer of onderaannemer;"},{"id":"e6","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"- is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst;"},{"id":"e7","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"- vervalt wanneer de hoofdelijke aansprakelijkheid reeds is toegepast inzake sociale zekerheid (104) in hoofde van dezelfde opdrachtgever of aannemer."},{"id":"e8","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"Wanneer de inhouding en storting correct zijn gebeurd bij elke betaling, wordt de hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e9","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"Nu initieel geen enkele wijziging werd aangebracht voor wat betreft de bedoelde sectoren (bouwsector, vleessector en bewaking- en/of toezichtsector), wordt het toepassingsgebied van dit mechanisme voortaan – zoals reeds het geval is in sociale zaken – uitgebreid naar de levering van stortklaar beton"},{"id":"e10","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59."},{"id":"e11","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"(103) Zoals voorheen worden de schulden waarvoor een correct nageleefd afbetalingsplan bestaat en schulden in de opschorting tijdens de periode van opschorting in het kader van de procedure tot gerechtelijke reorganisatie niet in aanmerking genomen."},{"id":"e12","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e13","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e13"],"note":"Recovery code art. 53, which defines the works, was amended by the Act of 20 December 2021 from 7 January 2022; the other articles used are in force from 1 January 2020. The later date is used; an earlier wording applied from 1 January 2020."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a720aeae-8271-4660-a27d-9f77632bcf5e

- inputSha256: `a2b1217c1d206e75bede62172462f7b712f40c33f44a6725db89db6bf80670b7`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-6e3d77bd0e34d342f6fbe6e4 (context), circular-2024-c-88/p-08230f7577f315106dd1df5a (cited), circular-2024-c-88/p-1c1b58c2518d701fad28b1dc (context), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (context), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (cited), recovery-code-art-55/p-1674d3dee3407de61808d70b (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (cited), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (context), royal-decree-2019-12-20/p-527b6e3115979ecdcfa1eef4 (context), royal-decree-2019-12-20/p-f7c3a3bb004328cfc277118c (cited), royal-decree-2019-12-20/p-44a91f0fc1ef827b9c0f6dc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a720aeae-8271-4660-a27d-9f77632bcf5e","kind":"threshold","title":"Circular: invoice threshold of EUR 7,143 excl. VAT and 20-day debt certificate for limiting the 15% withholding","actor":{"text":"Principal or contractor obliged to withhold on a payment to an indebted contractor or subcontractor.","evidenceIds":["e1","e2"]},"action":{"text":"Per the circular (guidance): applies the 15% withholding automatically for invoices below EUR 7,143 excl. VAT; for invoices of EUR 7,143 or more must invite the co-contractor to produce a certificate from the competent receiver stating its debt. The statute (art. 55, § 5, WMGI) sets the certificate route where the invoice presented is equal to or above EUR 7,143, without stating the VAT basis, and has no 'automatic' rule for smaller invoices (see limitations).","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Certificate shows a debt higher than the 15% withholding, or is not produced within one month of the request: full 15% withholding and payment.","evidenceIds":["e3"]},{"text":"Certificate shows a debt lower than the 15% withholding: withholding and payment limited to the debt.","evidenceIds":["e4"]}],"timing":[{"text":"Certificate valid for 20 days following its issue; must be produced within one month of the request.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Per the circular: invoice threshold EUR 7,143.00 excluding VAT; 15% withholding rate. Statute (art. 55, § 5, WMGI): invoice amount equal to or above EUR 7,143, VAT basis not stated.","evidenceIds":["e1","e2","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019) and its royal decree; the WMGI articles and implementing royal decree themselves (researched separately) and their current consolidated versions must be checked before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","Circular footnote attributes the mechanism to arts. 53 to 59 WMGI (art. 53 as amended by the law of 20.12.2021) and, for the social-security counterpart, to arts. 30bis and 30ter of the law of 27.06.1969; the statutory texts are archived as recovery-code-art-53 to recovery-code-art-59 and social-security-act-1969 (art. 30bis), the royal decree of 27.12.2007 as royal-decree-2007-12-27 (Justel, amendments published up to 12.02.2026) and the FOD Financiën pages as fod-withholding-summary and fod-withholding-construction; read them for the exact definitions of works, sectors and exclusions.","Cross-check 2026-12-08: the EUR 7,143 figure is in recovery-code-art-55 § 5, second paragraph (p-2bba2ae34f1f7d38f95a79c2): 'hoger dan of gelijk aan 7.143 euro', measured on 'het bedrag van de factuur die hem is voorgelegd'. The archived statute does not say whether that amount includes VAT and, unlike art. 30bis § 4 for the social withholding (social-security-act-1969, p-07a31f6a647d23be01194a45), gives the King no power to adjust it. The 'excluding VAT' basis appears only in guidance: this circular and rsz-withholding-faq-invoice (p-15bee4ef2a912785b70b9baa), which says 'hoger dan 7143 euro (excl. btw)', i.e. strictly above rather than 'equal to or above'. Treat the VAT basis as unvalidated.","Cross-check 2026-12-08: royal-decree-2019-12-20 art. 5 (p-dbdfa269947dca0a504f4077) sets the certificate validity at twenty days following its issue by the competent receiver, and recovery-code-art-55 § 5 (p-2bba2ae34f1f7d38f95a79c2) requires the full 15 percent 'Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt', i.e. the trigger is the co-contractor's confirmation or the missing certificate, not the certificate's content; otherwise this matches the circular. The decree page carries no consolidation date. Current force not certified (corrected after the Fable review of 2026-12-08).","Note (Fable review 2026-12-08): the circular says 'indien de factuur kleiner is dan 7.143,00 EUR (exclusief btw) is de inhouding en storting van 15 % automatisch van toepassing' (circular-2024-c-88 p-08230f7577f315106dd1df5a). The statute has no such rule: recovery-code-art-55 § 3 (p-ca666b97bb201a4a20e8cb9b) limits the withholdings 'in voorkomend geval' to the contractor's debts at the time of payment without any invoice threshold, and § 5 (p-2bba2ae34f1f7d38f95a79c2) only adds a certificate route from EUR 7,143. Whether a payer of a smaller invoice may limit the withholding to a known lower debt is unsettled in the archived texts; 'automatic' is the administration's reading.","LR5 improvement 2026-12-10: Action and quantity labelled as the circular's reading; the statutory threshold wording of art. 55, § 5, WMGI added beside it without a VAT basis.","The VAT basis and boundary of the EUR 7,143 threshold (law: 'hoger dan of gelijk aan 7.143 euro', no VAT basis; circular and RSZ FAQ: excluding VAT, and the RSZ FAQ 'hoger dan') are conflict 25 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, a company value if built.","LR5 improvement 2026-12-10 (round 26): reference to conflict 25 of Q-e694eb3e added. Review set to null."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"a) indien de factuur kleiner is dan 7.143,00 EUR (exclusief btw) is de inhouding en storting van 15 % automatisch van toepassing;"},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"b) indien het bedrag van de te betalen factuur hoger is dan of gelijk is aan 7.143,00 EUR (exclusief btw), moet de opdrachtgever of de aannemer zijn medecontractant uitnodigen om hem een attest voor te leggen – afgeleverd door de bevoegde ontvanger en geldig gedurende 20 dagen volgend op de aflevering ervan – dat het bedrag van zijn schuld weergeeft:"},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"- indien de schuld op het attest hoger is dan de in principe te verrichten inhouding van 15 %, of indien het door de opdrachtgever of de aannemer vereiste attest niet binnen de maand na de aanvraag door de medecontractant wordt voorgelegd, moeten de inhouding en de storting van 15 % van het verschuldigde bedrag worden uitgevoerd;"},{"id":"e4","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"- indien de schuld op het attest lager is dan de in principe te verrichten inhouding van 15 %, worden de inhouding en de storting beperkt tot het bedrag van de schuld."},{"id":"e5","sourceId":"recovery-code-art-55","passageId":"p-2bba2ae34f1f7d38f95a79c2","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro"},{"id":"e6","sourceId":"recovery-code-art-55","passageId":"p-09cd636441a49a7fcd17daae","quote":"Art. 55 treedt in werking op 01.01.2020"},{"id":"e7","sourceId":"royal-decree-2019-12-20","passageId":"p-f7c3a3bb004328cfc277118c","quote":"Dit besluit treedt in werking op 1 januari 2020."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e6","e7"],"note":"Recovery code art. 55 and the royal decree of 20 December 2019 (art. 5 on the certificate, art. 22 on commencement) are in force from 1 January 2020."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c5716e97-8b27-4189-a163-01d381b5eccd

- inputSha256: `001fa689ef5dcfac3b060dd2d98f51ff302862384de9ae4453baca88c64b5d61`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-f4bd4c416454a698eb72b4e2 (context), circular-2024-c-88/p-6e3d77bd0e34d342f6fbe6e4 (cited), circular-2024-c-88/p-08230f7577f315106dd1df5a (cited), circular-2024-c-88/p-1c1b58c2518d701fad28b1dc (context), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), recovery-code-art-53/p-efde5a5d86f4272bc982dfee (context), recovery-code-art-53/p-8e32324d6420a081a27645cc (cited), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-55/p-1674d3dee3407de61808d70b (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (cited), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5716e97-8b27-4189-a163-01d381b5eccd","kind":"obligation","title":"Circular: 15% withholding and payment on each payment to a contractor or subcontractor with tax or non-tax debts","actor":{"text":"Principal or contractor paying the price of the works referred to to a contractor or subcontractor; the circular takes the works from arts. 53 to 59 WMGI (construction, meat and security sectors, extended to ready-mix concrete).","evidenceIds":["e1","e8","e9"]},"action":{"text":"Must withhold 15% of the amount owed, excluding VAT, and pay it over, at each payment of part or all of the price.","evidenceIds":["e1"]},"conditions":[{"text":"The contractor or subcontractor has tax and/or non-tax debts at the moment of payment. Per the circular's footnote 103 (guidance), debts under a correctly respected payment plan and debts suspended during the suspension period of a judicial reorganisation are not taken into account. The circular's public database (checkinhoudingsplicht.be) lets the payer check whether the duty exists; it is a means of verification, not a separate condition.","evidenceIds":["e1","e7","e3","e4"]}],"exceptions":[{"text":"Arts. 54 and 55 WMGI do not apply to a natural-person principal in so far as he has the works of art. 53, first paragraph, 1°, carried out for purely private purposes (art. 58 WMGI); the circular states the same exclusion in its paragraph on joint liability.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Assessed at each payment of part or all of the price.","evidenceIds":["e1"]}],"quantities":[{"text":"15% of the amount owed excluding VAT, limited where applicable to the amount of the co-contractor's debts at the moment of payment.","evidenceIds":["e1","e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019) and its royal decree; the WMGI articles and implementing royal decree themselves (researched separately) and their current consolidated versions must be checked before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","Circular footnote attributes the mechanism to arts. 53 to 59 WMGI (art. 53 as amended by the law of 20.12.2021) and, for the social-security counterpart, to arts. 30bis and 30ter of the law of 27.06.1969; the statutory texts are archived as recovery-code-art-53 to recovery-code-art-59 and social-security-act-1969 (art. 30bis), the royal decree of 27.12.2007 as royal-decree-2007-12-27 (Justel, amendments published up to 12.02.2026) and the FOD Financiën pages as fod-withholding-summary and fod-withholding-construction; read them for the exact definitions of works, sectors and exclusions.","The database URL is as cited in the circular footnote; its current address and any consultation-record requirements must be verified on the official FOD Financiën site (its evidential value is stated in recovery-code-art-55 § 5, see below). Flie must not treat a database result as an official confirmation without the authoritative service.","Cross-check 2026-12-08: recovery-code-art-55 §§ 1 to 3 (p-0092b24d6492a5a0f04cfbbd, p-0efd8e5d3aecc5d521db4e14, p-ca666b97bb201a4a20e8cb9b) set the 15 percent withholding on the amount owed excluding VAT at each payment to a co-contractor with debts at the time of payment, limited to those debts; § 5 (p-2bba2ae34f1f7d38f95a79c2) states that the FPS Finance database made available to the public has evidential value (bewijskracht) for arts. 54 and 55. royal-decree-2019-12-20 art. 4 (p-acdb6aca85fc273087f0f1d7) sets the payment modalities. This matches the circular. Current force not certified.","LR5 improvement 2026-12-10: Art. 58 WMGI exclusion of a natural-person principal acting for purely private purposes added as an exception, from the archived statute and the circular.","LR5 improvement 2026-12-10 (round 26): the public-database check is no longer a separate condition; it is noted in the remaining condition as a means of verification, not a prerequisite; the circular's footnote 103 exclusions (payment plan, judicial reorganisation) added to the condition as guidance (e7); the actor tied to the works referred to (e8, e9). Review set to null."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"De opdrachtgever of de aannemer is bovendien verplicht, bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die, op het ogenblik van de betaling, fiscale en/of niet-fiscale schulden heeft, 15 % van het door hem verschuldigde bedrag, exclusief de btw, in te houden en door te storten."},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"De inhoudingen en stortingen worden, in voorkomend geval, beperkt tot het bedrag van de schulden van de aannemer of de onderaannemer op het ogenblik van de betaling:"},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"Voor de toepassing van deze regels wordt door de FOD Financiën een gegevensbank ter beschikking gesteld van het publiek (106) die de opdrachtgever of de aannemer toelaat na te gaan of hij wel of niet de verplichting heeft om inhoudingen te doen"},{"id":"e4","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"(106) Zie https://www.checkinhoudingsplicht.be."},{"id":"e5","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden"},{"id":"e6","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"met uitzondering van de natuurlijke persoon die louter voor privédoeleinden werken laat uitvoeren"},{"id":"e7","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"worden de schulden waarvoor een correct nageleefd afbetalingsplan bestaat en schulden in de opschorting tijdens de periode van opschorting in het kader van de procedure tot gerechtelijke reorganisatie niet in aanmerking genomen."},{"id":"e8","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"(bouwsector, vleessector en bewaking- en/of toezichtsector)"},{"id":"e9","sourceId":"circular-2024-c-88","passageId":"p-6e3d77bd0e34d342f6fbe6e4","quote":"(101) Art. 53 tot 59, WMGI."},{"id":"e10","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022."},{"id":"e11","sourceId":"recovery-code-art-55","passageId":"p-09cd636441a49a7fcd17daae","quote":"Art. 55 treedt in werking op 01.01.2020"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e10","e11"],"note":"Recovery code art. 53, which defines the works, was amended by the Act of 20 December 2021 from 7 January 2022; art. 55 on the withholding is in force from 1 January 2020. The later date is used; an earlier wording applied from 1 January 2020."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d02b083e-d338-4f40-a180-af9fa5196491

- inputSha256: `0570f52a22d93e57f5fdcac69a3f4b93bb3cedf3336ace620dc2db56047fd6eb`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-d16b8466e6f22d1f21a8b972 (context), circular-2024-c-88/p-bf09dcbef8f6d0cbfc4c9197 (cited), circular-2024-c-88/p-b5fe00181dcba254b3b80b76 (cited), circular-2024-c-88/p-eec9e3d73822eb870615ac46 (context), circular-2024-c-88/p-ef8131525375e21e3b25595c (context), circular-2024-c-88/p-7fa542fcaaa259e6c97bcb17 (cited), circular-2024-c-88/p-526a66afa5ff75d12cb5fc96 (context), circular-2024-c-88/p-55f03d994f878d8f689f7b06 (context), circular-2024-c-88/p-2d3fe1afccd2b7157a348e03 (cited), circular-2024-c-88/p-5a695e5d8a0fb85475bd896d (context), royal-decree-2019-12-20/p-7f3dc1cf59eaaa7a87db41d0 (context), royal-decree-2019-12-20/p-42026e3cd2de244e09c79c0a (cited), royal-decree-2019-12-20/p-732dd4f8d275696cc6bbd1b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d02b083e-d338-4f40-a180-af9fa5196491","kind":"obligation","title":"Circular: payment of fiscal claims to designated FOD Financiën accounts with the prescribed structured communication","actor":{"text":"Person paying fiscal or non-fiscal claims collected by the General Administration for Collection and Recovery, including an employer paying declared payroll withholding tax.","evidenceIds":["e1","e3"]},"action":{"text":"Pays, as a rule, to the 'Inning en Invordering' account (or by recognised electronic means or bailiff); spontaneous payments of declared VAT, payroll withholding tax and similar go to separate designated accounts; must use the communication prescribed by FOD Financiën.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Payment rules brought into the WMGI from 1.02.2025.","evidenceIds":["e6"]},{"text":"Status per the circular: on 1.02.2025 payment by direct debit was not yet permitted for any fiscal or non-fiscal claim.","evidenceIds":["e5"]}],"quantities":[{"text":"Sanction, per the circular (guidance): any infringement of the WMGI or its implementing decrees, for example not using the communication prescribed by FOD Financiën when paying, can be fined EUR 50 to 1,250 (art. 84 WMGI, per the circular). This is a consequence, not a condition of the payment rule.","evidenceIds":["e7","e8"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019) and its royal decree; the WMGI articles and implementing royal decree themselves (researched separately) and their current consolidated versions must be checked before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","Circular cites arts. 15 to 15/2 WMGI and arts. 3/1 to 3/13 of the implementing royal decree (as inserted by the royal decree of 17.12.2024). Account numbers are stated as current at the time of the circular and must be verified. Flie does not make tax payments.","Cross-check 2026-12-08: WMGI arts. 15 to 15/2 are not archived. The implementing royal decree is archived as royal-decree-2019-12-20 (FisconetPlus): its chapter 2 on payments is marked as replaced by art. 2 of the royal decree of 17.12.2024, in force 01.02.2025 (p-42026e3cd2de244e09c79c0a); art. 2 (p-732dd4f8d275696cc6bbd1b3) names the 'Inning en Invordering' financial account without a number, and arts. 3/1 to 3/13 list specific accounts for VAT and miscellaneous taxes. The circular's account numbers were not compared one by one with those articles. Current force not certified.","LR5 improvement 2026-12-10: Structure noted, not split: conditions[0] is the circular's example of an infringement punishable by an administrative fine of EUR 50 to 1,250 (art. 84 WMGI per the circular, p-2d3fe1afccd2b7157a348e03), not a prerequisite of the payment rule; exceptions[0] is the circular's status of direct debit on 1.02.2025, not an exception; and 'as a rule' stands for the circular's reservation 'Behalve indien de andere fiscale of niet-fiscale bepalingen hier anders over beschikken' (p-bf09dcbef8f6d0cbfc4c9197). WMGI arts. 15 to 15/2 and 84 are not archived, so a split into separate law-based propositions is not supported yet.","LR5 improvement 2026-12-10 (round 26): the fine moved from the conditions to a sanction quantity (e7, e8) and the direct-debit status from the exceptions to the timing (e5), so conditions and exceptions are empty; the earlier LR5 line's structural note is now reflected in the fields. Review set to null."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-bf09dcbef8f6d0cbfc4c9197","quote":"1° ofwel door storting of overschrijving op de financiële rekening “Inning en Invordering” van de AAII. Het betreft momenteel de rekening BE42 6792 0000 0054 (BIC: PCHQBEBB);"},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-bf09dcbef8f6d0cbfc4c9197","quote":"Bij de betaling moet gebruik worden gemaakt van de mededeling bepaald door de FOD Financiën."},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-bf09dcbef8f6d0cbfc4c9197","quote":"- van de btw, de bedrijfsvoorheffing, de roerende voorheffing of de diverse taksen verschuldigd ingevolge het indienen van een aangifte in deze materies, voordat deze bedragen worden opgenomen in een uitvoerbaar verklaard kohier of innings-en invorderingsregister;"},{"id":"e4","sourceId":"circular-2024-c-88","passageId":"p-bf09dcbef8f6d0cbfc4c9197","quote":"Moet aldus met name gebeuren op afzonderlijke financiële rekeningen (andere dan de financiële rekening “Inning en Invordering”) van de AAII, de betaling (45):"},{"id":"e5","sourceId":"circular-2024-c-88","passageId":"p-b5fe00181dcba254b3b80b76","quote":"Op 1.02.2025 is betaling via domiciliëring nog niet toegestaan voor eventuele fiscale of niet-fiscale schuldvorderingen."},{"id":"e6","sourceId":"circular-2024-c-88","passageId":"p-7fa542fcaaa259e6c97bcb17","quote":"wordt vanaf 1.02.2025 uitgebreid tot bepaalde aspecten van de inning van diezelfde schulden: het gaat om het geheel van de regels met betrekking tot de betalingen van fiscale en niet-fiscale schuldvorderingen, ongeacht in welk stadium zij worden gedaan (11)."},{"id":"e7","sourceId":"circular-2024-c-88","passageId":"p-2d3fe1afccd2b7157a348e03","quote":"of nog het feit geen gebruik te maken van de mededeling bepaald door de FOD Financiën bij de betaling van fiscale en niet-fiscale schuldvorderingen."},{"id":"e8","sourceId":"circular-2024-c-88","passageId":"p-2d3fe1afccd2b7157a348e03","quote":"met een geldboete van 50 tot 1.250 EUR (130)."},{"id":"e9","sourceId":"royal-decree-2019-12-20","passageId":"p-42026e3cd2de244e09c79c0a","quote":"Inwerktreding: 01.02.2025"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-02-01","evidenceIds":["e6","e9"],"note":"Circular 2024/C/88: the recovery code covers the payment rules from 1 February 2025; the chapter on payments in the royal decree of 20 December 2019 was replaced from the same date by the royal decree of 17 December 2024. The account number is given by the circular as the current one; its own start is not stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e98271ec-97f0-479c-a613-8a82f1a326f9

- inputSha256: `20efcdf35907b5cffac4815968bcecd0fa5532c789bf8762c013524f212f16fd`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-6e3d77bd0e34d342f6fbe6e4 (context), circular-2024-c-88/p-08230f7577f315106dd1df5a (cited), circular-2024-c-88/p-1c1b58c2518d701fad28b1dc (context), recovery-code-art-54/p-2972ee5f2782dd611601d0cd (cited), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (cited), recovery-code-art-58/p-82386ce7af8b966824855dbc (context), recovery-code-art-58/p-54dfe4105857b24085801843 (cited), recovery-code-art-54/p-ee3900eb7aca95b2eaf67fd9 (context), recovery-code-art-53/p-efde5a5d86f4272bc982dfee (context), recovery-code-art-53/p-8e32324d6420a081a27645cc (cited), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-54/p-1f5aee173bfe0139abf7b3ce (context), recovery-code-art-54/p-aa3280b3d544dc879473d44f (cited), recovery-code-art-54/p-8b1b19126d574efa3707e54d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e98271ec-97f0-479c-a613-8a82f1a326f9","kind":"financial","title":"Circular: cascading subsidiary joint liability of upstream contractors and finally the principal","actor":{"text":"Contractor that engaged the subcontractor which did not or did not fully pay the sums claimed from it; then, stepwise, the contractors at an earlier stage, and lastly the principal that commissions, for a price, the works of art. 53, first paragraph, 1°, a, WMGI (art. 54, § 8, which names that principal, the contractor of art. 53, first paragraph, 3°, a, and every intervening subcontractor). The circular describes the chain in chronological order up to 'de opdrachtgever'.","evidenceIds":["e8","e4","e2","e3"]},"action":{"text":"Is jointly liable for the sums claimed from its subcontractor under the joint liability of art. 54, §§ 1 and 2, WMGI that the subcontractor did not or did not fully pay (art. 54, § 8). The circular describes this as the 35% joint-liability amount claimed from a subcontractor that failed to withhold and pay on invoices of its own subcontractor.","evidenceIds":["e4","e1","e2"]},"conditions":[{"text":"The sums claimed from the subcontractor under the joint liability of art. 54, §§ 1 and 2, WMGI were not or not fully paid (art. 54, § 8, first paragraph).","evidenceIds":["e4"]},{"text":"Circular's description of the case: the subcontractor became liable because it failed to make the required withholdings and payments when paying its own subcontractor; this explains the subcontractor's liability and is not itself the statutory trigger of the cascade.","evidenceIds":["e2"]}],"exceptions":[{"text":"Arts. 54 and 55 WMGI do not apply to a natural-person principal in so far as he has the works of art. 53, first paragraph, 1°, carried out for purely private purposes (art. 58 WMGI), so such a principal is not the last link of the cascade.","evidenceIds":["e5"]},{"text":"The joint liability of art. 54 WMGI does not apply to a principal or contractor for whom the joint liability of art. 30bis, § 3, or art. 30ter, § 2, of the Act of 27 June 1969 has already been applied (art. 54, § 7).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Liability moves up the chain if the contractor does not pay within 30 days of service of a writ (dwangbevel).","evidenceIds":["e3"]}],"quantities":[{"text":"Law (art. 54, § 8, WMGI): the sums claimed from the subcontractor under the joint liability of §§ 1 and 2 that were not or not fully paid. The circular (guidance) describes this as the 35% joint-liability amount claimed from the subcontractor; the statute does not restate a percentage for each link.","evidenceIds":["e4","e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019) and its royal decree; the WMGI articles and implementing royal decree themselves (researched separately) and their current consolidated versions must be checked before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","Circular footnote attributes the mechanism to arts. 53 to 59 WMGI (art. 53 as amended by the law of 20.12.2021) and, for the social-security counterpart, to arts. 30bis and 30ter of the law of 27.06.1969; the statutory texts are archived as recovery-code-art-53 to recovery-code-art-59 and social-security-act-1969 (art. 30bis), the royal decree of 27.12.2007 as royal-decree-2007-12-27 (Justel, amendments published up to 12.02.2026) and the FOD Financiën pages as fod-withholding-summary and fod-withholding-construction; read them for the exact definitions of works, sectors and exclusions. The circular cites art. 54, § 8, WMGI for the cascade.","Cross-check 2026-12-08: recovery-code-art-54 § 8 (p-db38d9a6a5ee242177fc6071) applies the liability first to the contractor who engaged the defaulting subcontractor, then stepwise to earlier contractors and lastly to the principal who commissions art. 53, first paragraph, 1°, a works, when that contractor fails to pay within thirty days after service of a writ (dwangbevel); this matches the circular. The statute does not itself restate the 35 percent amount for each link; the circular describes the cascaded claim as the 35 percent amount claimed from the subcontractor. The social counterpart (social-security-act-1969 art. 30bis § 3/2, p-07a31f6a647d23be01194a45) runs from thirty days after a registered notice instead. Current force not certified.","LR5 improvement 2026-12-10: Trigger restated from art. 54, § 8, WMGI (non-payment of the sums claimed from the subcontractor under §§ 1 and 2) instead of the subcontractor's failure to withhold, which is kept as the circular's description; art. 58 WMGI exclusion of a private natural-person principal added for the last link.","LR5 improvement 2026-12-10 (round 26): art. 54, § 7, WMGI (e6, e7) added as an exception: no liability under art. 54 for a principal or contractor already held jointly liable under art. 30bis, § 3 or art. 30ter, § 2 of the Act of 27 June 1969. The quantity now gives the statute's measure (the unpaid sums claimed, § 8) with the 35% labelled as the circular's description, and the actor's last link is limited to the principal of art. 53, first paragraph, 1°, a works (e8). Review set to null."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"Tot slot is subsidiair eveneens een getrapte hoofdelijke aansprakelijkheid van toepassing (107)."},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"Wanneer een aannemer een beroep doet op een nalatige onderaannemer (die heeft nagelaten de vereiste inhoudingen en stortingen te doen bij de betaling van de facturen van zijn eigen onderaannemer en dus hoofdelijk aansprakelijk is ten belope van 35 % van de prijs van de werken), is deze aannemer hoofdelijk aansprakelijk voor de betaling van dit bedrag van de hoofdelijke aansprakelijkheid van 35 % die wordt gevorderd van zijn onderaannemer."},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"Indien diezelfde aannemer op zijn beurt in gebreke blijft dit bedrag van de hoofdelijke aansprakelijkheid te betalen binnen de 30 dagen vanaf de betekening van een dwangbevel, wordt de hoofdelijke aansprakelijkheid voor de betaling van dit bedrag vervolgens, in chronologische volgorde, toegepast ten opzichte van de andere in een voorafgaand stadium tussenkomende aannemers en in de laatste plaats ten opzichte van de opdrachtgever."},{"id":"e4","sourceId":"recovery-code-art-54","passageId":"p-db38d9a6a5ee242177fc6071","quote":"Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht"},{"id":"e5","sourceId":"recovery-code-art-58","passageId":"p-54dfe4105857b24085801843","quote":"De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden"},{"id":"e6","sourceId":"recovery-code-art-54","passageId":"p-2972ee5f2782dd611601d0cd","quote":"De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969"},{"id":"e7","sourceId":"recovery-code-art-54","passageId":"p-2972ee5f2782dd611601d0cd","quote":"bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer."},{"id":"e8","sourceId":"recovery-code-art-54","passageId":"p-db38d9a6a5ee242177fc6071","quote":"de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer"},{"id":"e9","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022."},{"id":"e10","sourceId":"recovery-code-art-54","passageId":"p-aa3280b3d544dc879473d44f","quote":"Art. 54 treedt in werking op 01.01.2020"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e9","e10"],"note":"Recovery code art. 53, which defines the works, was amended by the Act of 20 December 2021 from 7 January 2022; recovery code art. 54 start on 1 January 2020. The later date is used; an earlier wording applied from 1 January 2020. The amendment of 2026 to art. 54, § 3, only changes a Civil Code reference."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f4103216-c5dc-43c5-94a2-ad609f9d6423

- inputSha256: `e4379c23ee2eff160805a1be144abe16011d0fb341cbd3442888ceb07e9b5b88`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4103216-c5dc-43c5-94a2-ad609f9d6423","kind":"reference","title":"Hierarchy of sources in employment relations (art. 51)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"4. de geschreven individuele overeenkomst;"},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"6. het arbeidsreglement;"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"9. het gebruik."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"7. de aanvullende bepalingen van de wet;"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"8. de mondelinge individuele overeenkomst;"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"Employers and employees determining which source governs a term of employment.","evidenceIds":["e1"]},"action":{"text":"Apply the order: mandatory law; generally binding agreements (National Labour Council, joint committee, subcommittee); non-generally-binding agreements signed by the employer or its organisation; written individual agreement; non-generally-binding joint-body agreement for unaffiliated employers in the remit; work rules; supplementary law; oral individual agreement; custom.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified.","Neighbouring passage p-920f95048c6992602c4a3b16 (art. 51) read to resolve art. 26; it is not in the assigned package. Hierarchy alone does not resolve favourability questions between sources.","No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1969-07-15","evidenceIds":["e11","e1"],"note":"Entry into force of the Act of 5 December 1968 (title block); art. 51 carries no later amendment marker in the archived consolidation, updated to 27 January 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb

- inputSha256: `a1570bb38c1e85cdbda0aadb347cfeec57cc2c6f8816d9a700b3ea19cb25d95a`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (context), construction-works-royal-decree-1960-05-30/p-c474b06adb60ed23f2a2ad83 (context), construction-works-royal-decree-1960-05-30/p-a53ac31fc13dec29f4f3b1f5 (cited), construction-works-royal-decree-1960-05-30/p-f35ed04b5c8416c6b4d1eb87 (context), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (cited), construction-works-royal-decree-1960-05-30/p-786add300069e82447109033 (cited), construction-works-royal-decree-1960-05-30/p-df5fbebc44bc66b44d5a9b63 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (cited), labour-act-2026-05-18/p-1fbc7e78e4b43d985f8c49e7 (context), construction-works-royal-decree-1960-05-30/p-7f5d2994b4b36454c4b1b754 (context), construction-works-royal-decree-1960-05-30/p-a8ec6fa2ded1b9f9630fcd8f (context), construction-works-royal-decree-1960-05-30/p-0b8d738afd672004d74faf9d (cited), construction-works-royal-decree-1960-05-30/p-00683501716cb6211dd8b5f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb","kind":"obligation","title":"Notice of construction work on Saturdays, Sundays, public holidays or paid replacement days under a working-time derogation (Act of 6 April 1960, art. 5; royal decree of 30 May 1960, art. 2): when a derogation from working-time and rest-day rules is used to work outside the limits of art. 4, the Minister of Labour is informed by a letter to the social inspector of the district where the works take place, at the latest the day before the derogation is used, or within 24 hours after the works start when that was not possible; no notice is needed for a regime provided in the work rules, and an employer without work rules available at the place of the works cannot rely on the derogations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."},{"id":"e3","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-a53ac31fc13dec29f4f3b1f5","quote":"30 MEI 1960. - Koninklijk besluit getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken"},{"id":"e4","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid op de hoogte gebracht worden bij een aan de sociale inspecteur van het distrikt, waar de werken worden uitgevoerd, gericht schrijven ten laatste de dag voor deze waarop van de afwijkende bepalingen, bedoeld in de wetten en besluiten betreffende de arbeidsduur en de rustdagen, gebruik gemaakt wordt."},{"id":"e5","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"Wanneer het niet mogelijk is geweest zich te houden aan het bepaalde in vorig lid"},{"id":"e6","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid verwittigd worden binnen de vierentwintig uren welke volgen op het begin van uitvoering der werken."},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-76ba830dd18525c1bbaad57c","quote":"Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven."},{"id":"e11","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-9c57da9b23a6f8e43487692d","quote":"<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>"},{"id":"e12","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-0b8d738afd672004d74faf9d","quote":"Gewijzigd artikel :1bis"},{"id":"e13","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan;"},{"id":"e14","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"3° 's zondags;"},{"id":"e15","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.)"}],"actor":{"text":"An employer carrying out covered construction works outside the limits of art. 4 under a working-time or rest-day derogation.","evidenceIds":["e1","e2"]},"action":{"text":"Inform the Minister of Labour by a letter addressed to the social inspector of the district where the works are carried out.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Applies when, under the derogating working-time or rest-day provisions, work is carried out outside the limits of art. 4. From 1 June 2026 those limits are only (art. 4, 2° to 4°): Saturday, or the part of Saturday during which rest is granted to construction workers by or under the law or by a generally binding joint-committee agreement; Sunday; and a public holiday or a replacement day for which the person concerned is paid under the Act of 4 January 1974 on public holidays. Art. 19 of the Act of 18 May 2026 repealed art. 4, 1°.","evidenceIds":["e1","e13","e14","e15","e7","e8"]},{"text":"An employer without work rules available at the place of the works cannot rely on the derogations.","evidenceIds":["e2"]}],"exceptions":[{"text":"No notice is required where the working arrangement is provided for in the work rules (arbeidsreglement).","evidenceIds":["e1"]}],"timing":[{"text":"At the latest the day before the day on which the derogation is used.","evidenceIds":["e4"]},{"text":"Where that was not possible (notably in the cases of Labour Act arts. 24 § 1, 1° and 25), within 24 hours after the works start.","evidenceIds":["e5","e6"]},{"text":"The limits of art. 4 that trigger the notice are 2° to 4° only from 1 June 2026, the date on which art. 27 of the Act of 18 May 2026 brings art. 19 (section 4) into force; before that date work outside art. 4, 1° also counted. Art. 1bis of the royal decree was repealed by art. 21 of the same Act from the same date; arts. 2 to 5 of the decree, including the notice rule, were not amended by it (the decree's list of amendments names the Act of 18 May 2026 for art. 1bis only).","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Research packages rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960; assigned passage p-fe1d1ca5e81626ec3fc990c0) and rq-087de8588abbbcafc57e68d4e6f68d0e (construction-works-royal-decree-1960-05-30; assigned passages p-a53ac31fc13dec29f4f3b1f5, p-786add300069e82447109033). Added on 10 December 2026 for the repeals: art. 4 of the Act (p-986609faabbe7913c762783c), art. 1bis and the list of amendments of the decree (p-9c57da9b23a6f8e43487692d, p-0b8d738afd672004d74faf9d) and arts. 19, 21 and 27 of the Act of 18 May 2026 (labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, p-76ba830dd18525c1bbaad57c, p-c7941fd8be18b89d8707f501); that arts. 19 and 21 sit in section 4 was read in its headings (see lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd).","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026. Art. 4, 1° and art. 4bis were repealed by the Act of 18 May 2026 from 1 June 2026; their earlier wording is not in the copy. Amendments published after the copies' update date of 1 June 2026 could not be checked on 10 December 2026 (the Justel site answered this environment with a bot check); on the saved texts the quoted provisions are the version in force on 10 December 2026, so far as no later amendment exists.","Source: Justel consolidated Dutch text of the royal decree of 30 May 1960 implementing the Act of 6 April 1960, updated to 1 June 2026; its only listed amendment is the repeal of art. 1bis by the Act of 18 May 2026, whose earlier wording is not in the copy. The Act of 18 May 2026 does not amend Labour Act arts. 24 or 25, to which art. 2 refers. Which office is 'de sociale inspecteur van het distrikt' today and whether e-mail counts as a letter are not stated in the text.","The cases of Labour Act arts. 24 § 1, 1° and 25 are quoted only by reference; the decree's text in brackets was inserted by the royal decree of 20 May 1980. Which derogations exist and whether a joint-committee agreement counts as 'provided in the work rules' were not verified.","For Flie: when the office plans work on a Saturday, Sunday, public holiday or replacement day on a covered site, Flie could remind it of the notice deadline (day before, or 24 hours after start) and keep a dated copy of the letter. Flie sends nothing to the inspectorate and never claims the notice was received.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e7","e9"],"note":"Start of the limits of art. 4 of the Act of 6 April 1960 as stated here, without 1°: art. 19 of the Act of 18 May 2026, in force on 1 June 2026 (art. 27). The duty to give notice in art. 5 of the Act and art. 2 of the royal decree of 30 May 1960 is much older and was not changed on that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8

- inputSha256: `1bf62e7b37e43b90b307f04e588f6bbc1e381ec1b27a84f5af469b20f04de40a`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-562b5fb13e36a170cb07beaa (context), constructiv-statutes-cao-2016/p-4fe161cb23f125011cd3ef8b (cited), constructiv-statutes-cao-2016/p-b748051207962f862a5d7edf (context), constructiv-statutes-cao-2016/p-2c46a72c1524296c596166c7 (context), constructiv-statutes-cao-2016/p-a099c09077e60a8f8d49db6b (cited), constructiv-statutes-cao-2016/p-e396c3d1bcd76f7754f055d7 (context), constructiv-statutes-cao-2016/p-eaf5f49bd1f56fee7c7cc262 (cited), constructiv-statutes-cao-2016/p-3feef190a339c9627bbaf205 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-aa5b436d89ff1ffeabfca370 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-7ed9438017c87600bf073442 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-c9fb9575d78af9224f5fa628 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8","kind":"obligation","title":"Institutions entrusted with tasks of Constructiv are liable for the sums it advances and must account for their use (statutes, art. 10)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4fe161cb23f125011cd3ef8b","quote":"Artikel 10. De in artikelen 7 § 1, 8 en 9 beoogde Article 10. Les organismes visés aux articles 7 § 1,\ninstellingen zijn aansprakelijk voor de door 8 et 9 sont responsables des sommes avancées\nConstructiv voorgeschoten bedragen en moeten de par Constructiv et doivent en justifier l'emploi.\naanwending ervan verantwoorden."},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-a099c09077e60a8f8d49db6b","quote":"Artikel 7 § 1. Het Paritair Comité van het Article 7 § 1. La Commission paritaire la\nbouwbedrijf kan bij collectieve arbeidsovereenkomst construction peut confier par convention collective\n(een deel van) de administratieve organisatie van de travail (une partie de) l'organisation\nde taken beoogd onder artikel 4 § 1 en § 2 administrative des missions visées à l'article 4 § 1\ntoevertrouwen aan instellingen die uitdrukkelijk et § 2 à des organismes expressément désignés à\ndaartoe aangeduid werden. ceteffet."},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-eaf5f49bd1f56fee7c7cc262","quote":"Artikel 8. In toepassing van artikel 7 § 1 wordt de Article 8. En application de l'article 7 § 1, la\nuitbetaling van de bij artikel 4, § 1, 1° beoogde liquidation des allocations complémentaires de\naanvullende werkloosheidsuitkeringen toevertrouwd chômage visées par l'article 4 § 1, 1° est confiée\naan de voor de betaling van de aux organismes de paiement agréés des allocations\nhoofdwerkloosheidsuitkeringen erkende principales de chômage.\nuitbetalingsinstellingen."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e5","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e6","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-7ed9438017c87600bf073442","quote":"1 oktober 2016 en wordt gesloten voor onbepaalde duur."},{"id":"e7","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."}],"actor":{"text":"The institutions referred to in arts. 7, § 1, 8 and 9 of the statutes: institutions expressly designated for (part of) the administrative organisation of the tasks of art. 4, §§ 1 and 2, the recognised payment institutions for supplementary unemployment benefits, and the institutions of art. 9.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Are liable for the amounts advanced by Constructiv and must account for their use.","evidenceIds":["e1"]},"timing":[{"text":"The collective agreement of 30 June 2016 with these statutes was made generally binding by the royal decree of 11 August 2017.","evidenceIds":["e4"]},{"text":"A collective agreement of 19 March 2026 amending the statutes was made generally binding by the royal decree of 3 December 2026.","evidenceIds":["e5"]}],"limitations":["Read in the deposited collective agreement of 30 June 2016 (134501/CO/124) and the two royal decrees. Dutch and French are interleaved in the quotations.","The rule concerns the relation between Constructiv and these institutions; it gives an ordinary employer no duty.","Which institutions are designated today, and amendments between 2016 and 2026 other than the agreement of 19 March 2026, were not checked and stay UNKNOWN.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e6","e7","e8"],"note":"Art. 5 of the agreement of 30 June 2016: the statutes apply from 1 October 2016. It was made generally binding by a royal decree published within a year of that start, so under art. 32 of the Act of 5 December 1968 it binds the whole sector from the same date. The agreement of 19 March 2026 only adds a point to art. 4 from 1 January 2026 and leaves art. 10 as it is. Older statutes may have had the same rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7

- inputSha256: `154164442f4ee1763a2ce6b8f3971ccd648dc72594fed653f6a6949113c2f621`
- dependencyDigests: `{}`
- passages: contractor-recognition-royal-decree-1991/p-2267a783a5387a297e33beb2 (context), contractor-recognition-royal-decree-1991/p-991aabcc274b5d85206b8657 (cited), contractor-recognition-royal-decree-1991/p-b43ec6483768986c7668bf80 (cited), contractor-recognition-royal-decree-1991/p-00f3bc6fe386ac8ccabcaa4d (cited), contractor-recognition-royal-decree-1991/p-fa4d357d8a2faa7c77459706 (cited), contractor-recognition-royal-decree-1991/p-d749153910f0e92d4a2fbfba (cited), contractor-recognition-royal-decree-1991/p-3d0487ab2ecf8a6a64e4081f (cited), contractor-recognition-royal-decree-1991/p-f41ecba157036ea9c8edd5b4 (cited), contractor-recognition-royal-decree-1991/p-c02e87bf7fdb50ac0f5d82e4 (context), contractor-recognition-royal-decree-1991/p-dcc9521eb663f0e4faabe453 (cited), contractor-recognition-royal-decree-1991/p-2669377900c86bada6f13b69 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7","kind":"threshold","title":"Financial and technical capacity criteria for contractor recognition (royal decree of 26 September 1991, arts. 10 and 11): financial capacity is assessed on equity and, at revision, the solvency ratio, plus total turnover in works in three of the last eight years; equity required ranges from EUR 45,000 (class 2) to EUR 1,800,000 (class 8) and turnover from EUR 400,000 to EUR 18,600,000; limited-liability companies below a solvency ratio of 21.7% (abridged accounts) or 14.3% (full accounts) at revision must show it did not fall by more than 20% since first recognition; technical capacity is assessed on references of completed works per (sub)category and the average number of workers and managerial staff over three freely chosen semesters (two consecutive social security quarters each) in the five years before the application","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"het eigen vermogen en in het geval van de herziening bedoeld in artikel 18 van de wet van 20 maart 1991 eveneens de solvabiliteitsratio;"},{"id":"e2","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"de totale omzet aan werken tijdens drie van de jongste acht jaren."},{"id":"e3","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"klasse 2 : (45 000 EUR)"},{"id":"e4","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"klasse 8 : (1 800 000 EUR)."},{"id":"e5","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"geen solvabiliteitsratio bereiken van minstens 21,7 % voor de ondernemingen met een jaarrekening volgens een verkort schema en van minstens 14,3 % voor de ondernemingen met een jaarrekening volgens een volledig schema, aan te tonen dat hun solvabiliteitsratio er niet met meer dan 20 % op achteruitging sinds het verkrijgen van hun eerste erkenning"},{"id":"e6","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"Eigen Vermogen/Totaal Vermogen x 100"},{"id":"e7","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-b43ec6483768986c7668bf80","quote":"klasse 2 : (400 000 EUR)"},{"id":"e8","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-b43ec6483768986c7668bf80","quote":"klasse 8 : (18 600 000 EUR)."},{"id":"e9","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-00f3bc6fe386ac8ccabcaa4d","quote":"het gemiddeld aantal werklieden en kaderleden gedurende drie semesters vrij te kiezen uit de vijf jaren onmiddellijk voorafgaand aan het semester waarin de aanvraag wordt ingediend"},{"id":"e10","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-00f3bc6fe386ac8ccabcaa4d","quote":"Onder semester wordt verstaan : twee opeenvolgende R.S.Z.-kwartalen."},{"id":"e11","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-00f3bc6fe386ac8ccabcaa4d","quote":"de referenties van uitgevoerde werken waarvan het aantal en het bedrag, exclusief B.T.W., hierna worden bepaald"},{"id":"e12","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-fa4d357d8a2faa7c77459706","quote":"Gaat het om erkenningen in een ondercategorie, dan worden de vermelde bedragen met 30 % verminderd."},{"id":"e13","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-d749153910f0e92d4a2fbfba","quote":"8 83 44 15"},{"id":"e14","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-d749153910f0e92d4a2fbfba","quote":"wordt rekening gehouden met het aantal werklieden en kaderleden tewerkgesteld door een tijdelijke vereniging, waaraan de aannemer deelneemt en dit in verhouding tot zijn deelneming."},{"id":"e15","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-3d0487ab2ecf8a6a64e4081f","quote":"Personen tewerkgesteld in een deeltijds arbeidsstelsel worden naar rato van hun tewerkstelling meegerekend."},{"id":"e16","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-3d0487ab2ecf8a6a64e4081f","quote":"de zelfstandige helpers en de meewerkende vennoten;"},{"id":"e17","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-f41ecba157036ea9c8edd5b4","quote":"worden de criteria gesteld bij artikelen 10 en 11 inzake omzet, uitgevoerde werken en aantal werklieden - type B - en kaderleden met 30 % verminderd."},{"id":"e18","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-f41ecba157036ea9c8edd5b4","quote":"worden tevens de criteria gesteld bij artikel 10 inzake eigen vermogen met 50 % verminderd."},{"id":"e19","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"door middel van een advies gegeven door een accountant of bedrijfsrevisor en kan de Commissie vragen om de betrokken accountant of bedrijfsrevisor ter zake te horen"},{"id":"e20","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"beoordeeld worden op het ogenblik van het indienen van de offerte, overeenkomstig de wijze voorzien onder 2"},{"id":"e21","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"verminderd met de door de vennoten, aandeelhouders, bestuurders of zaakvoerders van de vennootschap verschuldigde sommen."},{"id":"e22","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"het geheel der goederen dat de gemeenschappelijke waarborg voor de schuldeisers vormt."},{"id":"e23","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-00f3bc6fe386ac8ccabcaa4d","quote":"werken uitgevoerd in de jongste acht jaren :"},{"id":"e24","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-00f3bc6fe386ac8ccabcaa4d","quote":"of 3 van (55 000 EUR)"},{"id":"e25","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-fa4d357d8a2faa7c77459706","quote":"of 5 van (1 070 000 EUR)."},{"id":"e26","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-fa4d357d8a2faa7c77459706","quote":"Werklieden Kaderleden"},{"id":"e27","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-fa4d357d8a2faa7c77459706","quote":"Type A Type B"},{"id":"e28","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-d749153910f0e92d4a2fbfba","quote":"- S, S 1, S 2, S 3 en S 4;"},{"id":"e29","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-d749153910f0e92d4a2fbfba","quote":"- T 3, T 4 en T 6."},{"id":"e30","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-d749153910f0e92d4a2fbfba","quote":"- D 17;"},{"id":"e31","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-3d0487ab2ecf8a6a64e4081f","quote":"de erkende leerlingen;"},{"id":"e32","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-dcc9521eb663f0e4faabe453","quote":"De voorlopige erkenning kan verkregen worden, overeenkomstig artikel 6, voor elke categorie of ondercategorie van activiteiten uitgeoefend sinds minder dan vijf jaar en waarvoor geen erkenning werd bekomen."},{"id":"e33","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-dcc9521eb663f0e4faabe453","quote":"1° het eigen vermogen en in geval van de herziening bedoeld in artikel 18 van de wet van 20 maart 1991 eveneens de solvabiliteitsratio;\n2° het aantal werklieden, alsmede het aantal kaderleden, op het tijdstip van het onderzoek van de aanvraag."},{"id":"e34","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-991aabcc274b5d85206b8657","quote":"<KB 2000-07-20/53, art. 29, 002; Inwerkingtreding : 01-01-2002>"},{"id":"e35","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-b43ec6483768986c7668bf80","quote":"<KB 2000-07-20/53, art. 29, 002; Inwerkingtreding : 01-01-2002>"},{"id":"e36","sourceId":"contractor-recognition-royal-decree-1991","passageId":"p-fa4d357d8a2faa7c77459706","quote":"<KB 2000-07-20/53, art. 29, 002; Inwerkingtreding : 01-01-2002>"}],"actor":{"text":"Contractors applying for recognition or a higher class, and the recognition authority assessing them.","evidenceIds":["e1","e9"]},"action":{"text":"Show the required equity, turnover, solvency (at revision), references of completed works and average numbers of workers and managerial staff for the requested class.","evidenceIds":["e1","e2","e11","e9"]},"conditions":[{"text":"Solvency ratio test applies to limited-liability companies at revision; ratio = equity / total assets x 100 as used by the National Bank. Equity means, for limited-liability companies, the equity of the balance-sheet schema of the annual accounts less the sums owed by partners, shareholders, directors or managers, and, for sole traders and unlimited-liability companies, all assets forming the common security of the creditors.","evidenceIds":["e5","e6","e21","e22"]},{"text":"If the solvency ratio has fallen by more than 20%, the consequence is not an automatic refusal: the Minister may ask for an examination of the financial capacity by an opinion of an accountant or company auditor, and the Commission may ask to hear that accountant or auditor, to check whether the contractor still has the financial capacity needed to keep the recognition.","evidenceIds":["e19"]},{"text":"For limited-liability companies relying on art. 3 § 1, 2° of the Act of 20 March 1991, the solvency test is applied when the tender is submitted, in the same way; where there is no first recognition under that Act, a decline of more than 20% is compared with their solvency at the time of their previous registration under that provision.","evidenceIds":["e20"]}],"exceptions":[{"text":"For recognition in categories U and V and subcategory D 23 (art. 12), the art. 10 and 11 criteria on turnover, executed works and number of type B workers and managerial staff are reduced by 30%, so the turnover, references and staff figures stated here are not the required ones for those categories.","evidenceIds":["e17"]},{"text":"For recognition in subcategory D 23 the art. 10 equity criterion is additionally reduced by 50% (art. 12).","evidenceIds":["e18"]},{"text":"Provisional recognition (art. 14), for a category or subcategory in which the contractor has been active for less than five years and for which it has no recognition, is set on equity (and, at revision, the solvency ratio) and on the numbers of workers and managerial staff at the time the application is examined; the turnover, the references of works and the three-semester staff averages stated here are not among its criteria.","evidenceIds":["e32","e33"]}],"quantities":[{"text":"Equity: class 2 EUR 45,000 … class 8 EUR 1,800,000; turnover in three of the last eight years: class 2 EUR 400,000 … class 8 EUR 18,600,000. These are the amounts before the art. 12 reductions (see exceptions).","evidenceIds":["e3","e4","e2","e7","e8"]},{"text":"Staff averages per class are tabulated in columns workers type A, workers type B and managerial staff (for class 8: 83 type A workers or 44 type B workers, plus 15 managerial staff in either case; the two worker columns are alternatives, not cumulative); only recognitions in the listed categories D 17, K 3, L, L 1, L 2, M, M 1, P 2, P 3, P 4, S, S 1 to S 4, T 3, T 4 and T 6 fall under type B, and by implication the other recognitions fall under the type A column. Subcategory reference amounts are reduced by 30%; part-time staff count pro rata; recognised apprentices, self-employed helpers and working partners and technical employees count as workers; joint-venture staff count in proportion to the share.","evidenceIds":["e13","e12","e15","e16","e14","e26","e27","e30","e28","e29","e31"]},{"text":"A semester means two consecutive social security (RSZ) quarters.","evidenceIds":["e10"]},{"text":"References of completed works (art. 11 § 2, 1°): for each class a number of works executed in the last eight years, excluding VAT, of at least a stated amount, given as alternatives (for example class 2: 2 works of EUR 89,000, or 3 of EUR 55,000, or 4 of EUR 37,500, or 5 of EUR 27,500; class 8: 2 of EUR 3,465,000, or 3 of EUR 2,150,000, or 4 of EUR 1,470,000, or 5 of EUR 1,070,000); for a subcategory the amounts are reduced by 30%.","evidenceIds":["e23","e24","e25","e12"]}],"limitations":["Research package rq-4e0a79ade067873d54f3e6279e84652e. Assigned passage p-991aabcc274b5d85206b8657 (art. 10 §§ 1-2); neighbouring passages p-b43ec6483768986c7668bf80 (art. 10 § 3) and p-00f3bc6fe386ac8ccabcaa4d, p-fa4d357d8a2faa7c77459706, p-d749153910f0e92d4a2fbfba, p-3d0487ab2ecf8a6a64e4081f (art. 11) cited.","Source: royal decree of 26 September 1991 laying down implementing measures of the Act of 20 March 1991 on the recognition of contractors of works, archived Justel consolidated Dutch text (text updated to 26 April 2024; in force 1 November 1991). The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid them. Amendments after 26 April 2024 and any regional rules were not verified.","The staff table is split over extracted lines (columns: workers type A, type B, managerial staff); values were matched by order and must be checked in the official PDF. Art. 10 § 2 still refers to the royal decree of 8 October 1976 on annual accounts.","For Flie: Flie holds engagement and time data; an office export of average headcount per RSZ semester could help a company prepare a recognition file, but Flie does not compute or assert compliance with these criteria.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 10 (financial and economic capacity) and art. 11 (technical capacity) are separate, independently amendable articles with the same actor and trigger; this record keeps them together. The art. 12 reductions and the art. 14 provisional recognition are exceptions; the reduced figures are not computed here. Provisional recognition is recorded in lk-f9df9274-dd73-4e06-af72-e89c8a573431 and lk-472e2697-875e-4015-afe5-a27164a09392."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-01-01","evidenceIds":["e34","e35","e36"],"note":"Royal decree of 26 September 1991, arts. 10 and 11: the euro amounts carry a marker of the royal decree of 20 July 2000 (art. 29), in force 1 January 2002. The rest of the quoted articles shows no change since the decree started on 1 November 1991 (art. 20). Before 2002 the amounts were in another wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-058db9fe-0956-4c07-ac48-2d51d3fc5964

- inputSha256: `aad70e5ff2534bf95ee0ea60ff14da4f1854e33f7d438f3789c7515fe4cad8c4`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-13c2e4d93ac408aec5defacd (context), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (cited), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context), dimona-royal-decree-2002-recopy-2026-12/p-74df6399c1a2667dab6fe47a (context), dimona-royal-decree-2002-recopy-2026-12/p-7b5cedee616e6d70f2c66c19 (cited), dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context), dimona-royal-decree-2002-recopy-2026-12/p-56686a83a32a56b95e63cd88 (context), dimona-royal-decree-2002-recopy-2026-12/p-66c7682040fae864da1cabc1 (cited), dimona-royal-decree-2002-recopy-2026-12/p-31060e4fc903d2499f3e8644 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-058db9fe-0956-4c07-ac48-2d51d3fc5964","kind":"definition","title":"Basic Dimona entry data every employer communicates to the collecting institution","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"4° de datum van indiensttreding van de werknemer;"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"5° in voorkomend geval, het nummer van het Paritair Comité waaronder de werknemer ressorteert;"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b5cedee616e6d70f2c66c19","quote":"Artikel 4 bevat de basisgegevens die op elke onmiddellijke aangifte van indiensttreding moeten voorkomen."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b5cedee616e6d70f2c66c19","quote":"De formulering van het artikel laat het toekomstige gebruik van het uniek ondernemingsnummer toe voor de identificatie van een werkgever."},{"sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"2° het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van voormeld koninklijk besluit van 18 december 1996, of, zo dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer;","id":"e6"},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-66c7682040fae864da1cabc1","quote":"Dit besluit treedt in werking op 1 januari 2003"}],"actor":{"text":"Every employer within the decree's scope.","evidenceIds":["e1","e4"]},"action":{"text":"Must communicate to the institution collecting social security contributions the basic data: employer registration number (or identification), employee's social security identification number or, if that number does not exist, the employee's name, first names, place and date of birth and main residence, social identity card number, date of entry into service, where applicable the joint committee number, where applicable the exit date, and where applicable proof of electronic reading of the social identity card.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"The 2002 report notes the wording allows future identification of the employer by the unique enterprise number.","evidenceIds":["e5"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","Operative art. 4 (passage p-637d76a352a16fd09b16a8c4, neighbouring) read to resolve the Report to the King passage p-207bd2b3a680052df7190ed8. Whether the social identity card items remain current is not verified. For Flie: Dimona data are personal data; collect only what the official contract requires.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e7"],"note":"Royal decree of 5 November 2002 (Dimona), art. 13: the decree enters into force on 1 January 2003. Art. 4, on which this record rests, shows no amendment marker in the archived consolidation, so the text dates from the start of the decree."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which is updated to 31 March 2022; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-314efe34-7305-40a1-a776-a3e3875e9034

- inputSha256: `d9eb669c45ace309158529e219e3c32097ba9c5dd727bd4174e072d07b41bc92`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (context), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (cited), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (context), dimona-royal-decree-2002-recopy-2026-12/p-b1ea77811d44c9e2c62c3f86 (context), dimona-royal-decree-2002-recopy-2026-12/p-4bc846c9af1845cb1018ac01 (cited), dimona-royal-decree-2002-recopy-2026-12/p-e8ef23566071f98b5a8578c1 (context), dimona-royal-decree-2002-recopy-2026-12/p-65ade6229837ffa353b2111d (context), dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (cited), dimona-royal-decree-2002-recopy-2026-12/p-bc2be6fcbda8be688d4cb848 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-314efe34-7305-40a1-a776-a3e3875e9034","kind":"obligation","title":"Temporary-work agencies add user-company data to the Dimona (art. 6 § 1); for workers with an open-ended agency contract § 2 derogates: basic data when the worker starts, and per assignment the worker's identification and the § 1 data that the institution does not yet hold","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"1° de datum van aanvang van tewerkstelling bij de gebruiker;"},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"3° het nummer waaronder de gebruiker is ingeschreven bij de instelling."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4bc846c9af1845cb1018ac01","quote":"Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector."},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter"},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer"},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int."},{"id":"e9","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :\n1° het tijdstip van het begin van de prestaties;\n2° het tijdstip van het einde van de prestaties.)"},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-71dd376c2bb5f7468353ed45","quote":"Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat."},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>"},{"id":"e12","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"2° de datum van het einde van de tewerkstelling bij de gebruiker;"},{"id":"e13","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"4° het nummer van het Paritair Comité voor de uitzendarbeid;\n5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen."},{"id":"e14","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;"}],"actor":{"text":"Employers under the joint committee for agency work (temporary-work agencies).","evidenceIds":["e1","e5"]},"action":{"text":"Must communicate, with the art. 4 and 5 data, the start and end dates of employment with the user, the user's registration number with the institution (if there is none: for a natural person the name, first name and main residence, for a legal person the company name, legal form and registered office, or in either case another means of identification determined by the institution), the agency joint committee number and, where applicable, proof of electronic reading of the social identity card. For an agency worker employed as an occasional worker with a user under the joint committee for hotels, agriculture or horticulture, also the start and end time of the work per day (§ 1, 6°).","evidenceIds":["e1","e2","e12","e3","e13","e9","e14"]},"exceptions":[{"text":"Open-ended agency contract (art. 8ter of the Act of 24 July 1987): § 2 derogates from § 1. The agency declares the art. 4 and 5 data for the worker, and for each assignment entrusted to that worker it communicates the worker's identification number (or, if there is none, name, first names, place and date of birth and main residence) and the data listed in § 1, except data that the institution collecting the contributions already holds.","evidenceIds":["e6","e4","e7","e8"]}],"timing":[{"text":"General rule: the data of this section are communicated at the latest when the worker starts work (art. 8).","evidenceIds":["e10"]},{"text":"Open-ended agency contract: the art. 4 and 5 data at the latest when the worker starts work (§ 2, first paragraph). The second paragraph, on the data per assignment, gives no moment of its own.","evidenceIds":["e4","e7"]},{"text":"§ 2 applies from 16 October 2017 according to the publisher.","evidenceIds":["e11"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","Evidence includes the Report to the King accompanying the original 2002 decree: explanatory text, not operative law, describing the decree as originally adopted; later amendments may have changed what it describes.","The general declaration deadline is recorded in lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a. How the general deadline of art. 8 works for the data per assignment under § 2, second paragraph, was not checked in RSZ instructions.","For Flie: when a construction company uses agency workers, the agency (not the user) files Dimona and names the user; the user's own obligations (e.g. attendance registration) are separate.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-10-16","evidenceIds":["e11"],"note":"Royal decree of 5 November 2002 (Dimona), art. 6: the latest amendment marker of this article (Act of 30 September 2017, art. 42) is in force from 16 October 2017. Most of § 1 is older; an earlier wording may have applied before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which is updated to 31 March 2022; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### circular-2020-c-38-withholding-exemption-construction-teams p-47ba75e2fcb0b5b5a7c9aba1 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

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

### circular-2020-c-38-withholding-exemption-construction-teams p-3283763616e650de594f425d (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
13. Is de één derde-norm van toepassing op deze steunmaatregel?
Ja. De één derde-norm is van toepassing op deze steunmaatregel.
Dit betekent dus dat deze vrijstelling van doorstorting van de bedrijfsvoorheffing, enkel wordt toegekend aan werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand tenminste één derde van hun arbeidstijd in ploegenarbeid werken in onroerende staat op locatie verrichten.
Meer uitleg over de één derde-norm vindt u in de FAQ hierover op Fisconetplus.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-8d20b50cacc897b59edaa19f (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
14. Mag voor de bepaling van de één derde-norm zowel rekening gehouden worden met de arbeidstijd waarin de werknemer in ploegenarbeid werken in onroerende staat heeft verricht op locatie, als met de arbeidstijd waarin de werknemer in ploegen- en nachtarbeid werd tewerkgesteld overeenkomstig de 'klassieke' definitie van onderneming waar ploegen- of nachtarbeid wordt verricht of in een volcontinu arbeidssysteem werd tewerkgesteld?
Neen.
Indien de werkgever aanspraak wenst te maken op de 'klassieke' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- of nachtarbeid of op de 'verhoogde' vrijstelling van doorstorting van de bedrijfsvoorheffing voor een volcontinu arbeidssysteem, dan moet de werknemer tenminste één derde van zijn arbeidstijd in ploegen- of nachtarbeid ('klassieke' vrijstelling) zijn tewerkgesteld, of in een volcontinu arbeidssysteem ('verhoogde' vrijstelling).
Indien de werkgever aanspraak wenst te maken op de 'specifieke' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ondernemingen die werken in onroerende staat, in ploegenarbeid op locatie verrichten, dan moet de werknemer tenminste één derde van zijn arbeidstijd in ploegenarbeid werken in onroerende staat op locatie verrichten.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d0fe7b2ba960b90ab893cc41 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Artikel 2755, WIB 92
```

### circular-2020-c-38-withholding-exemption-construction-teams p-6490e9c4b767e939e1318d64 (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
§ 1. De ondernemingen waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 pct. van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling voorzien in dit artikel wordt gevraagd ploegenarbeid hebben verricht tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze vrijstelling van doorstorting van de bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid zijn tewerkgesteld. Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet meegerekend in de noemer.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-4378bc5f9a5a0216fceb0c33 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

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

### circular-2020-c-38-withholding-exemption-construction-teams p-74576ec6720b900045a6828d (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
15. Is er voor eenzelfde werknemer een cumul mogelijk tussen de 'klassieke' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- en nachtarbeid (22,8 %) of de 'verhoogde' vrijstelling van doorstorting van de bedrijfsvoorheffing voor een volcontinu arbeidssysteem (25 %), en de 'nieuwe' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ondernemingen die werken in onroerende staat, in ploegenarbeid op locatie verrichten?
Neen. Er is geen cumul mogelijk in hoofde van eenzelfde werknemer.
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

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

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac; excerpt; retrieve the complete passage with source.passages)

```text
[... 1519 characters before]
de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar 
[... 1338 characters after]
```

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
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

### labour-charges-reduction-act-2022-03-28 p-8ee59ea2849ecd2a10535bf0 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac; excerpt; retrieve the complete passage with source.passages)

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

### labour-charges-reduction-act-2022-03-28 p-672fc47719ba69b5ba8196ff (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
9° paragraaf 5 wordt aangevuld met een lid, luidende:
"De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.".
```

### labour-charges-reduction-act-2022-03-28 p-2f063f58156e46bcdaf8b45b (cited by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Art. 11. Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 april 2022.
Afdeling 4. - Wijzigingen aan de overige vrijstellingsstelsels van doorstorting
```

### labour-charges-reduction-act-2022-03-28 p-5125036e2e6fad014319bce3 (context by lk-b6fbd989-bdd3-4cb9-b7eb-818cbad1d7ac)

```text
Art. 12. Artikel 2753, § 1, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 20 december 2020, wordt aangevuld met een lid, luidende:
"De in dit artikel bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing kan niet worden toegepast op de bedrijfsvoorheffing die aanvullend bovenop de bedrijfsvoorheffing die reglementair minimaal verschuldigd is, wordt ingehouden.".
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

### circular-2024-c-88 p-ae540975b71e956bae108f94 (context by lk-00bcae2c-e7cf-4897-965a-70b77a2994c7)

```text
Informatieplicht van openbare ambtenaren en ministeriële officieren die belast zijn met de openbare verkoop van roerende goederen
Het mechanisme van inlichting en kennisgeving in het kader van de openbare verkoop van roerende goederen, zoals dit op heden bestaat inzake IB en btw, wordt overgenomen in het WMGI.
Het is voortaan van toepassing op alle fiscale en niet-fiscale schuldvorderingen, en de minimale waarde van de betrokken roerende goederen wordt gebracht van 250 naar 2.500 EUR.
Er wordt aan herinnerd dat dit mechanisme bestaat uit (93) :
- de verplichting voor de openbare ambtenaren of de ministeriële officieren (bv. gerechtsdeurwaarders) die belast zijn met de openbare verkoop van roerende goederen waarvan de waarde ten minste 2.500 EUR bedraagt, om bij aangetekende zending, de ontvanger, ten minste 7 werkdagen (94) vooraf, hiervan te verwittigen, op straffe van hun burgerlijke aansprakelijkheid in het gedrang te brengen voor de schade die zij hebben toegebracht aan de Staat;
- de mogelijkheid voor de ontvanger om, bij aangetekende zending en uiterlijk daags vóór de verkoop, het bedrag dat door de eigenaar van de goederen verschuldigd is uit hoofde van fiscale en niet-fiscale schuldvorderingen ter kennis te geven. Die kennisgeving geldt als beslag onder derden in handen van de openbare ambtenaar of de ministeriële officier die belast is met de verkoop.
(93) Art. 49, WMGI.
(94) Art. 49, eerste lid, WMGI (zoals gewijzigd, ingevolge de wijziging van het begrip werkdag in het Burgerlijk Wetboek, door de wet van 28.12.2023 houdende diverse fiscale bepalingen, BS 29.12.2023), in werking vanaf 8.01.2024. Deze termijn bedroeg voorheen 8 werkdagen.
```

### circular-2024-c-88 p-c6941ea32d7abbe0d6bbf18b (cited by lk-00bcae2c-e7cf-4897-965a-70b77a2994c7)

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

### circular-2024-c-88 p-950077a29a96b647d6073019 (context by lk-00bcae2c-e7cf-4897-965a-70b77a2994c7)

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

### circular-2024-c-88 p-42ac4f21b72493d29665036e (context by lk-00bcae2c-e7cf-4897-965a-70b77a2994c7, lk-267a5c24-9493-4a8f-b361-279d042ca199)

```text
4.2. Afschaffing van de toestemming van de schuldeiser om dadingen aan te gaan met de schuldenaar te goeder trouw
Om met het oog op de invordering van niet-fiscale schuldvorderingen dadingen aan te gaan met de schuldenaar te goeder trouw, moet de bevoegde adviseur-generaal van de AAII of zijn afgevaardigde niet langer de toestemming van de schuldeiser vragen (153).
(153) Art. 4, nieuw, domaniale wet van 22.12.1949. Dit principe is eveneens van toepassing voor wat betreft de niet-fiscale schuldvorderingen ingevorderd voor rekening van de deelstaten (Gemeenschappen, Gewesten) en de instellingen van openbaar nut die ervan afhangen.
```

### circular-2024-c-88 p-0e84475b42870701e04c209e (cited by lk-00bcae2c-e7cf-4897-965a-70b77a2994c7, lk-267a5c24-9493-4a8f-b361-279d042ca199)

```text
IV. Inwerkingtreding en overgangsbepaling
Voormelde wet van 13 april 2019 en de andere opeenvolgende wettelijke en reglementaire wijzigingen ingevolge de invoering van het WMGI – en dus het WMGI en zijn uitvoeringsbesluiten – traden in werking op 1 januari 2020.
Om de rechtszekerheid en de praktische efficiëntie van de reeds door de administratie gestelde akten te verzekeren, zijn het WMGI en zijn uitvoeringsbesluit, evenals de andere wettelijke en reglementaire wijzigingen, evenwel in regel (zie hierna voor de afwijking op deze overgangsbepaling) niet van toepassing wanneer er reeds een uitvoerbare titel bestond voor 1 januari 2020 (154). Het gaat om:
1° de administratieve dwangbevelen inzake btw die ter kennis werden gebracht of werden betekend voor 1.01.2020;
2° de administratieve dwangbevelen inzake diverse rechten en taksen die betekend werden voor 1.01.2020;
3° de administratieve dwangbevelen inzake rolrechten die betekend werden voor 1.01.2020;
4° de administratieve dwangbevelen inzake niet-fiscale schuldvorderingen die ter kennis werden gebracht of werden betekend voor 1.01.2020;
5° fiscale en niet-fiscale schuldvorderingen opgenomen in een kohier, een bijzonder kohier of een innings- en invorderingsregister, uitvoerbaar verklaard voor 1.01.2020;
6° fiscale en niet-fiscale schuldvorderingen, andere dan deze waarvan de inning en de invordering verzekerd zijn in toepassing van de DAVO-wet, die het voorwerp hebben uitgemaakt van een in kracht van gewijsde getreden rechterlijke beslissing houdende veroordeling tot hun betaling, voor 1.01.2020.
(154) Art. 138, voormelde wet van 13.04.2019.
(155) Dit is niet van toepassing op de schuldvorderingen verschuldigd in het kader van de toepassing van de DAVO-wet, omdat, zelfs al wordt een onderhoudsuitkering toegekend in een rechterlijke beslissing, deze wordt hernomen in een administratief dwangbevel.
Met betrekking tot deze uitvoerbare titels en de erin opgenomen schuldvorderingen blijven de vroegere bepalingen inzake de invordering van de fiscale wetboeken en hun uitvoeringsbesluit(en), of van de wetten met betrekking tot de fiscale of niet-fiscale schuldvorderingen en hun uitvoeringsbesluiten, aldus van toepassing.
Bijvoorbeeld, wanneer een btw-schuld werd opgenomen in een administratief dwangbevel dat ter kennis werd gebracht of werd betekend voor 1.01.2020 of in een voor deze datum uitvoerbaar verklaard innings- en invorderingsregister, genieten enkel de belasting, de interesten en de kosten van het algemeen voorrecht van de Schatkist en zijn zij gewaarborgd door de wettelijke hypotheek van de Schatkist, met uitsluiting aldus van de geldboeten en de interesten en kosten die betrekking hebben op deze geldboeten (156).
(156) Art. 86, oud, WBTW.
In afwijking van deze overgangsmaatregel, zijn de bepalingen van het WMGI en van het KB tot uitvoering van het WMGI met betrekking tot de betalingen (157) vanaf 1.02.2025, van toepassing op alle fiscale en niet-fiscale schuldvorderingen, ongeacht de datum van de uitvoerbare titel waarin deze schuldvorderingen zijn opgenomen (158).
(157) Art. 15 tot 18, WMGI, en art. 2 tot 3/13, KB tot uitvoering van het WMGI.
(158) Art. 138, tweede lid, voormelde wet van 13.04.2019 (zoals ingevoegd door door de wet van 12.03.2023 tot modernisering van de btw-ketting en van de inning van fiscale en niet-fiscale schuldvorderingen binnen de FOD Financiën, BS van 23.03.2023).
OPMERKING:
Voor de alimentatievorderingen is het WMGI (en het uitvoeringsbesluit) van toepassing vanaf 1 juni 2020 (159).
Het WMGI is in regel echter niet van toepassing wanneer er reeds een uitvoerbare titel bestond (administratief dwangbevel of innings- en invorderingsregister) vóór deze datum. In dat geval blijven de vroegere invorderingsbepalingen van de DAVO-wet van toepassing.
```

### circular-2024-c-88 p-ddfe67b893698da394250838 (context by lk-00bcae2c-e7cf-4897-965a-70b77a2994c7, lk-267a5c24-9493-4a8f-b361-279d042ca199)

```text
(159) Zie wet van 9.07.2020 tot wijziging van de wet van 21 februari 2003 tot oprichting van een Dienst voor alimentatievorderingen bij de FOD Financiën met het oog op de afschaffing van de inkomensvoorwaarde voor de toekenning van voorschotten op het onderhoudsgeld dat verschuldigd is aan kinderen en het toepasbaar maken van sommige bepalingen van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en tot wijziging van artikel 11 van de wet van 29 maart 2018 tot uitbreiding van de opdrachten en versterking van de rol van de fiscale bemiddelingsdienst, BS van 17.07.2020.
```

### circular-2024-c-88 p-14e4749b32f76dd8f62ea128 (context by lk-2079be4f-4276-4e2a-a97b-8ff8db7d1b94)

```text
2.1. De aanmaning tot betaling voorafgaand aan de vervolgingen
```

### circular-2024-c-88 p-6afe10fcc525d7badef074a6 (cited by lk-2079be4f-4276-4e2a-a97b-8ff8db7d1b94)

```text
Verzending van een aanmaning tot betaling
Ongeacht de aard van de fiscale of niet-fiscale schuldvordering, begint de invordering tegen de schuldenaar of een medeschuldenaar altijd met een fase van minnelijke invordering, die bestaat uit de verzending van een aanmaning tot betaling (37).
(37) Art. 13, §§ 1 en 2, WMGI (zoals gewijzigd door de wet van 20.12.2021 tot invoering van diverse bepalingen inzake de invordering en tot aanpassing van bepalingen ten gevolge van de invoering van het wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, BS van 28.12.2021).
Deze aanmaning tot betaling is een ingebrekestelling van de schuldenaar of de medeschuldenaar vóór het aanwenden van middelen tot tenuitvoerlegging tegen hem.
Deze mag hem slechts worden verzonden na het verstrijken van een termijn van tien dagen, te rekenen vanaf de eerste dag na het verstrijken van de wettelijke betaaltermijn van de fiscale of niet-fiscale schuldvordering (bv. de betaaltermijn van 2 maanden te rekenen vanaf de verzendingsdatum van het aanslagbiljet inzake IB).
Deze termijn van 10 dagen moet evenwel niet worden gerespecteerd wanneer de rechten van de Schatkist in het gedrang zijn. In dat geval kan de aanmaning tot betaling worden verzonden vanaf het verstrijken van de wettelijke betaaltermijn van de fiscale of niet-fiscale schuldvordering.
De aanmaning tot betaling vermeldt:
a) als de invordering gebeurt ten laste van de schuldenaar: alle gegevens over de schuldvordering (aard van de schuldvordering, bedrag, uitvoerbare titel, enz.) die de schuldenaar toelaten de aard en de omvang van de schuldvordering, waarvan de betaling van hem gevorderd wordt, ondubbelzinnig vast te stellen;
b) als de invordering gebeurt ten laste van een medeschuldenaar: een exemplaar van het aanslagbiljet of een afschrift van het innings- en invorderingsbericht, de wettelijke of reglementaire oorzaken (38) en het bedrag van zijn schuld.
(38) Onder wettelijke of reglementaire oorzaken moet worden verstaan, de wettelijke of reglementaire basis krachtens dewelke de medeschuldenaar gehouden is tot de betaling van het geheel of een gedeelte van de fiscale of niet-fiscale schuldvordering die verschuldigd is door de schuldenaar, evenals de grondslag van deze schuldvordering.
De aanmaning tot betaling wordt in principe geautomatiseerd verstuurd aan de schuldenaar of medeschuldenaar per gewone post en heeft uitwerking:
- voor de aanmaning verzonden aan de schuldenaar: vanaf de 3e werkdag volgend op de verzendingsdatum, behalve wanneer de rechten van de Schatkist in het gedrang zijn, in welk geval zij uitwerking heeft vanaf de verzendingsdatum;
- voor de aanmaning verzonden aan de medeschuldenaar: vanaf de 3e werkdag volgend op de verzendingsdatum (ongeacht of de rechten van de Schatkist in het gedrang zijn).
Wanneer de schuldenaar of de medeschuldenaar geen gekende woonplaats in België of in het buitenland heeft, wordt ze per gewone post aan de procureur des Konings te Brussel verzonden.
De verzendingskosten van deze aanmaning tot betaling worden niet ten laste van de schuldenaar of de medeschuldenaar gelegd.
```

### circular-2024-c-88 p-336549387fe876afb8565671 (context by lk-2079be4f-4276-4e2a-a97b-8ff8db7d1b94)

```text
Bezwaarrecht van de medeschuldenaar inzake de IB, de voorheffingen en de met de IB gelijkgestelde belastingen
Inzake de IB (of de minimumbelasting voor MNO-groepen en omvangrijke binnenlandse groepen), de voorheffingen en de met de IB gelijkgestelde belastingen, doet de verzending aan de medeschuldenaar van het exemplaar van het aanslagbiljet dat bij de aanmaning tot betaling wordt gevoegd, de bezwaartermijn, bedoeld in artikel 371 en 373 van het WIB 92, voor die gevestigde aanslagen ten voordele van de medeschuldenaar lopen, vanaf de uitwerkingsdatum van deze verzending (3de werkdag volgend op de verzendingsdatum) (39).
(39) Art. 13, § 2, derde lid, WMGI; zie eveneens art. 37 tot 43, voormelde wet van 13.04.2019.
```

### circular-2024-c-88 p-03aa96cf37bb88803858ec92 (cited by lk-2079be4f-4276-4e2a-a97b-8ff8db7d1b94)

```text
Wachttermijn van een maand voor de vervolgingen
De eerste aanwending van middelen tot tenuitvoerlegging (of vervolgingen) tegen de schuldenaar of een medeschuldenaar kan slechts gebeuren na het verstrijken van een termijn van een maand vanaf de uitwerkingsdatum van de aanmaning tot betaling verstuurd aan de vervolgde schuldenaar of medeschuldenaar (40).
(40) Art. 13, § 3, WMGI.
Als middelen tot tenuitvoerlegging worden bedoeld, de middelen tot tenuitvoerlegging bedoeld in het Deel V, Titel III, van het Gerechtelijk Wetboek (uitvoerende beslagen naar gemeen recht, met inbegrip van het voorafgaand bevel) en het vereenvoudigd uitvoerend beslag onder derden bedoeld in artikel 21 van het WMGI.
Deze termijn van een maand moet evenwel niet worden gerespecteerd in situaties waarin de rechten van de Schatkist in het gedrang zijn (bv. dreigende verjaring, geschokt zijn van het krediet, de staking van betaling, een dreigend vertrek naar het buitenland, faillissement, enz.). In dat geval mogen de middelen tot tenuitvoerlegging worden aangewend te rekenen vanaf de uitwerkingsdatum van de aanmaning tot betaling.
De schuldenaar of de medeschuldenaar beschikt dus, tenzij de rechten van de Schatkist in het gedrang komen, over een (laatste) termijn van één maand om zijn schuld te betalen of desgevallend betalingsfaciliteiten aan te vragen voordat tot tenuitvoerlegging wordt overgegaan.
```

### circular-2024-c-88 p-b3c0a44aaca7ee89734ef938 (cited by lk-2079be4f-4276-4e2a-a97b-8ff8db7d1b94, lk-61b93e1b-7163-406b-92c0-852892a1e742)

```text
Wat met de bewarende of waarborgmaatregelen en de andere invorderingsmaatregelen?
Aangezien de aanmaning tot betaling slechts vereist is voor de aanwending van middelen tot tenuitvoerlegging, moet de administratie in regel geen voorafgaandelijke aanmaning tot betaling verzenden:
- om bewarende of waarborgmaatregelen aan te wenden overeenkomstig het WMGI, andere fiscale of niet-fiscale bepalingen, of het gemeen recht (bv. de inschrijving van de wettelijke hypotheek, de kennisgeving in het kader van het afleveren van akten of attesten van erfopvolging, een inhouding van een belastingkrediet inzake btw, of nog een bewarend beslag naar gemeen recht);
- om de in het WMGI vastgelegde invorderingsmaatregelen die geen middelen tot tenuitvoerlegging zijn aan te wenden (bv. de kennisgeving in het kader van het opstellen van akten met als voorwerp de vervreemding of de hypothecaire aanwending van een voor hypotheek vatbaar goed, de kennisgeving in het kader van de openbare verkoop van roerende goederen);
- voor de toepassing van de aanwending zonder formaliteiten (of bijzondere schuldvergelijking sui generis) zoals vastgelegd in artikel 334 van de programmawet van 27 december 2004.
Ten aanzien van een medeschuldenaar kunnen evenwel slechts plaatsvinden, vanaf de uitwerkingsdatum van de aanmaning tot betaling die hem werd verzonden:
- de invorderingsmaatregelen bedoeld in het WMGI die geen middelen tot tenuitvoerlegging uitmaken;
- de aanwending zonder formaliteiten voor het niet-betwiste gedeelte van de schuldvordering bedoeld in voormeld artikel 334.
Vóór de verzending van een aanmaning aan de medeschuldenaar kunnen ten aanzien van hem enkel bewarende of waarborgmaatregelen worden genomen – met inbegrip van de aanwending zonder formaliteiten ten bewarende titel bedoeld in artikel 334, § 4, tweede lid van de programmawet van 27 december 2004, voor het betwiste gedeelte van de schuldvordering.
```

### circular-2024-c-88 p-1eee37c0f5a1413954fed048 (cited by lk-2079be4f-4276-4e2a-a97b-8ff8db7d1b94, lk-61b93e1b-7163-406b-92c0-852892a1e742)

```text
Gevolgen van de aanmaning tot betaling
De aanmaning tot betaling geldt als ingebrekestelling. Wanneer de nalatigheidsinteresten nog niet eerder lopen, doet zij, vanaf haar uitwerkingsdatum, een nalatigheidsinterest lopen berekend tegen de wettelijke rentevoet in fiscale zaken (41).
(41) Art. 14, WMGI.
Het gaat dus om de gevallen waarin noch de wet, noch de rechterlijke beslissing houdende veroordeling tot betaling van de fiscale of niet-fiscale schuldvordering al nalatigheidsinteresten heeft doen lopen.
Deze interest wordt berekend per kalendermaand op het resterend verschuldigd bedrag van de fiscale of niet-fiscale schuldvordering in hoofdsom, verhogingen, administratieve en fiscale geldboeten, afgerond op het dichtstbijzijnde lagere veelvoud van 10 euro. De maand van de uitwerkingsdatum van de aanmaning tot betaling wordt niet meegerekend maar de maand in de loop waarvan de betaling gebeurt wordt gerekend voor een volledige maand. Daarnaast wordt de maandinterest slechts gevorderd indien hij minstens 5 euro bedraagt.
```

### recovery-code-art-13 p-4e9dee106b877bb6522f87c5 (cited by lk-2079be4f-4276-4e2a-a97b-8ff8db7d1b94)

```text
Art. 13 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
Toekomstig recht: Art. 13 gewijzigd door de wet d.d 26.01.2021 (B.S. 10.02.2021). Inwerkingtreding: 01.01.2025.
```

### recovery-code-art-13 p-ff411ad0e545d1bd5ed510fc (cited by lk-2079be4f-4276-4e2a-a97b-8ff8db7d1b94)

```text
Artikel 13 gewijzigd door de wet van 20.12.2021 (B.S.28.12.2021- Numac: 2021034484). Inwerkingtreding : 07.01.2022
Toekomstig recht: Art. 13 gewijzigd door de wet van 12.05.2024 (B.S. : 30.05.2024 - Numac: 2024003880). Inwerktreding: 01.01.2028
```

### recovery-code-art-13 p-8bbb383380cb3d79518cef5e (context by lk-2079be4f-4276-4e2a-a97b-8ff8db7d1b94)

```text
§ 1. Wanneer de invordering van een fiscale of niet-fiscale schuldvordering wordt vervolgd lastens een schuldenaar, wordt een aanmaning tot betaling, waarin de gegevens van de schuldvordering volledig en ondubbelzinnig zijn opgenomen, bij gewone zending aan de schuldenaar verzonden. De aanmaning tot betaling heeft uitwerking vanaf de derde werkdag die volgt op de datum van haar verzending, behalve wanneer de rechten van de Schatkist in het gedrang komen, in welk geval de aanmaning tot betaling uitwerking heeft vanaf de datum van haar verzending. Behalve wanneer de rechten van de Schatkist in het gedrang komen, mag deze aanmaning niet verzonden worden dan na het verstrijken van een termijn van tien dagen, te rekenen van de eerste dag na het verstrijken van de wettelijke betaaltermijn van de fiscale of niet-fiscale schuldvordering.
Wanneer de schuldenaar geen gekende woonplaats in België of in het buitenland heeft, wordt deze aanmaning tot betaling aan de procureur des Konings te Brussel verzonden. [Toekomstig recht: De Koning bepaalt de wijze van verzending van deze aanmaning].
```

### recovery-code-art-13 p-5e31fe523c810821977ae74d (context by lk-2079be4f-4276-4e2a-a97b-8ff8db7d1b94)

```text
Artikel 13, Wetboek Invordering
```

### circular-2024-c-88 p-3aba154d448a4430aceaaca5 (cited by lk-267a5c24-9493-4a8f-b361-279d042ca199)

```text
Bedoelde ambtenaren en toepassingsvoorwaarden
Alle ambtenaren (of alle personeelsleden) van de AAII belast met de invordering van fiscale en niet-fiscale schuldvorderingen hebben in regel de bevoegdheid gebruik te maken van onderzoeksbevoegdheden, voor zover dit enkel gebeurt met het doel de invordering van fiscale en niet-fiscale schuldvorderingen te verzekeren.
Er wordt in principe geen enkele voorwaarde of aan de onderzoeken voorafgaande machtiging opgelegd inzake de invordering, behalve deze die uitdrukkelijk in de wet zijn voorzien (bv. voor toegang tot het centraal aanspreekpunt van de Nationale Bank van België).
Overeenkomstig het principe van de unieke gegevensinzameling (117) mogen de ambtenaren belast met de invordering evenwel slechts overgaan tot de toepassing van hun onderzoeksbevoegdheden na uitputting van de andere middelen waarover ze beschikken.
(117) “Only Once“-principe; zie wet van 5.05.2014 houdende verankering van het principe van de unieke gegevensinzameling in de werking van de diensten en instanties die behoren tot of taken uitvoeren voor de overheid en tot vereenvoudiging en gelijkschakeling van elektronische en papieren formulieren.
Zij moeten dus in eerste instantie verifiëren of de op te zoeken inlichtingen niet reeds voorkomen in een dossier of bestand aangelegd door de AAII of door een andere administratie van de FOD Financiën.
```

### circular-2024-c-88 p-8c0a5238784aabfc78270dd6 (cited by lk-267a5c24-9493-4a8f-b361-279d042ca199)

```text
Voorlegging van boeken en bescheiden
De ambtenaren belast met de invordering kunnen de voorlegging van boeken en bescheiden vragen aan de schuldenaar, aan een medeschuldenaar of aan een derde (118).
(118) Art. 74, WMGI.
Als de boeken en bescheiden worden gehouden door middel van een informaticasysteem, moet de aangezochte persoon de op informatiedragers geplaatste gegevens in een leesbare en verstaanbare vorm ter inzage voorleggen. Wanneer de gegevens zijn opgeslagen op externe servers (“cloud”), geldt de verplichting tot mededeling ongeacht of de gegevens zich digitaal in België of in het buitenland bevinden.
De gevraagde boeken en bescheiden dienen toereikend, ter zake dienend, en niet overmatig te zijn en kunnen enkel worden opgevraagd met het oog op het bepalen van de vermogenssituatie van een schuldenaar of medeschuldenaar om de invordering van de fiscale en niet-fiscale schuldvorderingen te verzekeren.
Onder “boeken en bescheiden” worden verstaan: de geschriften en boekhoudstukken van personen die een boekhouding of ontvangstbewijsboekjes en dagboeken moeten houden, maar ook alle andere documenten op basis waarvan het vermogen van een schuldenaar of medeschuldenaar kan worden bepaald (bv. de rekeningen geopend bij een bankinstelling, de aandeelhouders- en obligatiehoudersregisters, de notariële akten, de huurcontracten, enz.).
De ambtenaren belast met de invordering hebben bovendien eveneens het recht de boeken en bescheiden te behouden wanneer zij menen dat deze ertoe bijdragen de vermogenssituatie van een schuldenaar of medeschuldenaar aan te tonen.
De uitoefening van dit retentierecht is niet van toepassing op de boeken die niet zijn afgesloten, en maakt daarnaast het voorwerp uit van een proces-verbaal, waarvan een afschrift binnen de vijf werkdagen aan de betrokken persoon wordt uitgereikt.
```

### circular-2024-c-88 p-fa34b94ccfafc0c240c03e57 (cited by lk-267a5c24-9493-4a8f-b361-279d042ca199)

```text
Aanvragen tot mondelinge of schriftelijke inlichtingen
De ambtenaren belast met de invordering kunnen van elke persoon (schuldenaar, medeschuldenaar of derde) vorderen dat deze hem, mondeling of schriftelijk, alle in zijn bezit zijnde toereikende, ter zake dienende en niet overmatige inlichtingen meedelen teneinde zijn vermogenssituatie of die van derden te bepalen met het oog op het invorderen van de fiscale en niet-fiscale schuldvorderingen (119).
(119) Art. 75, WMGI.
Het recht om inlichtingen te vragen, is dus beperkt en mag niet verder gaan dan strikt noodzakelijk.
Voor de aanvragen tot schriftelijke inlichtingen moet de ambtenaar belast met de invordering, in zijn aanvraag, de termijn bepalen waarbinnen de inlichtingen schriftelijk verstrekt moeten worden, rekening houdend met de concrete omstandigheden van elk geval afzonderlijk (de aard en omvang van de gevraagde inlichtingen, de administratieve en boekhoudkundige organisatie van de betrokkenen, de vrijwaring van de rechten van de Schatkist, enz.).
De plicht om inlichtingen te verstrekken, geldt voor iedere natuurlijke of rechtspersoon, ongeacht de hoedanigheid van deze persoon (met inbegrip van de bank-, wissel-, krediet- en spaarinstellingen) of zijn relatie met de schuldenaar of medeschuldenaar. Het kan dus gaan om een persoon die een handels-, bank- of arbeidsrelatie heeft en dit zowel in de privé als in de beroepssfeer.
OPMERKING:
De verplichting om inlichtingen te verstrekken geldt eveneens voor het centraal aanspreekpunt van de Nationale Bank van België (CAP).
De toegang tot de beschikbare gegevens betreffende een schuldenaar of een medeschuldenaar (nummers van rekeningen en contracten die hij aanhoudt in elke bank-, wissel-, krediet- en spaarinstelling) kan evenwel slechts gebeuren:
- door de ontvanger, met uitsluiting van de andere ambtenaren belast met de invordering;
- mits een machtiging van een ambtenaar met minstens de graad van adviseur-generaal.
Er wordt geen enkele andere beperking opgelegd voor de consultatie van het CAP.
```

### circular-2024-c-88 p-6921c8b3409ae377f25d8eeb (context by lk-267a5c24-9493-4a8f-b361-279d042ca199)

```text
Visitatierecht van de beroepslokalen en de lokalen waar werkzaamheden worden uitgeoefend
Iedere natuurlijke of rechtspersoon (schuldenaar, medeschuldenaar of derde) is ertoe gehouden aan de ambtenaren belast met de invordering, voorzien van hun aanstellingsbewijs, vrije toegang te verlenen tot de beroepslokalen of de lokalen waar hij zijn werkzaamheden uitoefent (kantoren, werkhuizen, werkplaatsen, enz.) (120).
(120) Art. 76, WMGI.
Indien het een particuliere woning of bewoonde lokalen betreft, mogen de ambtenaren belast met de invordering er slecht binnentreden van 5 uur ’s morgens tot 9 uur ’s avonds, en dit enkel mits machtiging van de politierechter.
Het gaat niet om een opsporingsrecht of om een huiszoeking, maar enkel om een visitatierecht. De ambtenaren belast met de invordering mogen dus bijvoorbeeld geen gesloten kast openen, noch een beroep doen op een slotenmaker om ze te openen of een afgesloten lokaal binnen te gaan.
Dit visitatierecht, dat enkel mag worden uitgeoefend teneinde de vermogenssituatie van de betrokkene of die van een derde te bepalen met het oog op het invorderen van de fiscale en niet-fiscale schuldvorderingen, heeft tot doel:
- de aard en de belangrijkheid van de uitgeoefende werkzaamheden en het daarvoor aangestelde personeel, vast te stellen;
- het bestaan, de aard en de hoeveelheid na te zien van de voorraden en voorwerpen van alle aard die er zich bevinden, met inbegrip van de installaties en het rollend materieel;
- de boeken en bescheiden die toereikend, ter zake dienend en niet overmatig zijn en die zich in de bezochte lokalen bevinden, te onderzoeken.
```

### circular-2024-c-88 p-160f8a526e2b2ca4d679f94c (context by lk-267a5c24-9493-4a8f-b361-279d042ca199)

```text
4.1. De onderzoeksbevoegdheden
De onderzoeksbevoegdheden, waarover de ambtenaren belast met de invordering op heden beschikken inzake IB, btw en niet-fiscale schuldvorderingen, worden overgenomen in het WMGI.
```

### circular-2024-c-88 p-d16b8466e6f22d1f21a8b972 (context by lk-61b93e1b-7163-406b-92c0-852892a1e742, lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
2.2. De betalingen
```

### recovery-code-art-14 p-4b4eaac20f6128402cd928bb (context by lk-61b93e1b-7163-406b-92c0-852892a1e742)

```text
Artikel 14, Wetboek Invordering
```

### recovery-code-art-14 p-3d0984895e8d3aecd4c99d9a (cited by lk-61b93e1b-7163-406b-92c0-852892a1e742)

```text
Art. 14 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De aanmaning tot betaling bedoeld in artikel 13 geldt als ingebrekestelling. Zij doet, vanaf haar uitwerkingsdatum, een nalatigheidsinterest berekend tegen de wettelijke rentevoet in fiscale zaken lopen wanneer de nalatigheidsinteresten niet eerder lopen.
De nalatigheidsinterest verschuldigd overeenkomstig het eerste lid wordt berekend per kalendermaand voor elke fiscale en niet-fiscale schuldvordering op het resterende verschuldigd bedrag in hoofdsom, verhogingen, administratieve en fiscale geldboeten, afgerond op het dichtstbijzijnde lagere veelvoud van 10 euro. De maand van de uitwerkingsdatum van de aanmaning tot betaling wordt niet gerekend, maar de maand in de loop waarvan de betaling gebeurt wordt gerekend voor een volledige maand. De interest van een maand wordt niet aangerekend wanneer hij geen 5 euro bedraagt.
```

### circular-2024-c-88 p-f4bd4c416454a698eb72b4e2 (context by lk-77865804-b4f7-419b-9ea1-da49ddfb6b77, lk-c5716e97-8b27-4189-a163-01d381b5eccd)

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

### circular-2024-c-88 p-6e3d77bd0e34d342f6fbe6e4 (cited by lk-77865804-b4f7-419b-9ea1-da49ddfb6b77, lk-a720aeae-8271-4660-a27d-9f77632bcf5e, lk-c5716e97-8b27-4189-a163-01d381b5eccd, lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
Hoofdelijke aansprakelijkheid en inhoudingsplicht voor de fiscale en niet-fiscale schulden van een aannemer of onderaannemer
De maatregel van de hoofdelijke aansprakelijkheid en de inhoudingsplicht van de opdrachtgever of de aannemer die een beroep doet op een aannemer of een onderaannemer die fiscale schulden heeft, zoals deze tot op heden van toepassing is inzake de IB, de voorheffingen en de met de IB gelijkgestelde belastingen, wordt overgenomen in het WMGI en wordt uitgebreid naar alle fiscale en niet-fiscale schuldvorderingen (101).
(101) Art. 53 tot 59, WMGI.
Nu initieel geen enkele wijziging werd aangebracht voor wat betreft de bedoelde sectoren (bouwsector, vleessector en bewaking- en/of toezichtsector), wordt het toepassingsgebied van dit mechanisme voortaan – zoals reeds het geval is in sociale zaken – uitgebreid naar de levering van stortklaar beton, terwijl voor de “groene” sectoren (landbouw, tuinbouw en bosbouw) bepaalde activiteiten zijn uitgesloten (102).
(102) Art. 53, eerste lid, 1°, a), WMGI (zoals gewijzigd door de wet van 20.12.2021 tot invoering van diverse bepalingen inzake de invordering en tot aanpassing van bepalingen ten gevolge van de invoering van het wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, BS van 28.12.2021).
Voor welke schulden?
De in aanmerking te nemen fiscale en niet-fiscale schulden voor de hoofdelijke aansprakelijkheid en de inhoudingsplicht zijn aldus voortaan (103):
- de sommen die verschuldigd zijn uit hoofde van fiscale en niet-fiscale schuldvorderingen, ongeacht hun aard (IB, voorheffingen, met de IB gelijkgestelde belastingen, btw, diverse taksen, rolrecht, minimumbelasting voor MNO-groepen en omvangrijke binnenlandse groepen, niet-fiscale schuldvorderingen), met inbegrip van de niet-betaalde bedragen in het kader van de hoofdelijke aansprakelijkheid;
- de fiscale schulden van buitenlandse oorsprong, waarvoor invorderingsbijstand is gevraagd.
(103) Zoals voorheen worden de schulden waarvoor een correct nageleefd afbetalingsplan bestaat en schulden in de opschorting tijdens de periode van opschorting in het kader van de procedure tot gerechtelijke reorganisatie niet in aanmerking genomen.
Hoofdelijke aansprakelijkheid van de opdrachtgever of de aannemer
Er wordt aan herinnerd dat deze maatregel de opdrachtgever – met uitzondering van de natuurlijke persoon die louter voor privédoeleinden werken laat uitvoeren – of de aannemer die voor de bedoelde werken een beroep doet op een aannemer of op een onderaannemer die fiscale en/of niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, hoofdelijk aansprakelijk stelt voor de betaling van de schulden van zijn medecontractant.
De hoofdelijke aansprakelijkheid wordt beperkt tot 35 % van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief btw.
De hoofdelijke aansprakelijkheid:
- geldt eveneens voor de fiscale en niet-fiscale schulden van de vennoten van een vennootschap zonder rechtspersoonlijkheid die optreedt als aannemer of onderaannemer;
- is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst;
- vervalt wanneer de hoofdelijke aansprakelijkheid reeds is toegepast inzake sociale zekerheid (104) in hoofde van dezelfde opdrachtgever of aannemer.
(104) Art. 30bis, § 3, en 30ter, § 2, wet van 27.06.1969 tot herziening van de besluitwet van 28.12.1944 betreffende de maatschappelijke zekerheid der arbeiders.
Inhoudingsplicht
De opdrachtgever of de aannemer is bovendien verplicht, bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die, op het ogenblik van de betaling, fiscale en/of niet-fiscale schulden heeft, 15 % van het door hem verschuldigde bedrag, exclusief de btw, in te houden en door te storten.
```

### circular-2024-c-88 p-08230f7577f315106dd1df5a (cited by lk-77865804-b4f7-419b-9ea1-da49ddfb6b77, lk-a720aeae-8271-4660-a27d-9f77632bcf5e, lk-c5716e97-8b27-4189-a163-01d381b5eccd, lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
De inhoudingen en stortingen worden, in voorkomend geval, beperkt tot het bedrag van de schulden van de aannemer of de onderaannemer op het ogenblik van de betaling:
a) indien de factuur kleiner is dan 7.143,00 EUR (exclusief btw) is de inhouding en storting van 15 % automatisch van toepassing;
b) indien het bedrag van de te betalen factuur hoger is dan of gelijk is aan 7.143,00 EUR (exclusief btw), moet de opdrachtgever of de aannemer zijn medecontractant uitnodigen om hem een attest voor te leggen – afgeleverd door de bevoegde ontvanger en geldig gedurende 20 dagen volgend op de aflevering ervan – dat het bedrag van zijn schuld weergeeft:
- indien de schuld op het attest hoger is dan de in principe te verrichten inhouding van 15 %, of indien het door de opdrachtgever of de aannemer vereiste attest niet binnen de maand na de aanvraag door de medecontractant wordt voorgelegd, moeten de inhouding en de storting van 15 % van het verschuldigde bedrag worden uitgevoerd;
- indien de schuld op het attest lager is dan de in principe te verrichten inhouding van 15 %, worden de inhouding en de storting beperkt tot het bedrag van de schuld.
De betaling van het ingehouden bedrag moet gelijktijdig gebeuren met de betaling aan de aannemer, uitsluitend per overschrijving of storting op de rekening van de Dienst “inhoudingsplicht FOD Financiën” van het Inningscentrum van de AAII (momenteel: rekening IBAN BE33 6792 0023 2046, BIC: PCHQBEBB). Terzelfder tijd moet een kopie van de factuur worden verzonden aan deze dienst (105).
(105) Zie https://financien.belgium.be/nl/ondernemingen/inhoudingsplicht_voor_fod_financien.
Voor de toepassing van deze regels wordt door de FOD Financiën een gegevensbank ter beschikking gesteld van het publiek (106) die de opdrachtgever of de aannemer toelaat na te gaan of hij wel of niet de verplichting heeft om inhoudingen te doen omwille van het bestaan van fiscale en/of niet-fiscale schulden in hoofde van de aannemer of onderaannemer.
(106) Zie https://www.checkinhoudingsplicht.be.
Wanneer de inhouding en storting correct zijn gebeurd bij elke betaling, wordt de hoofdelijke aansprakelijkheid niet toegepast.
Getrapte en subsidiaire hoofdelijke aansprakelijkheid
Tot slot is subsidiair eveneens een getrapte hoofdelijke aansprakelijkheid van toepassing (107).
(107) Art. 54, § 8, WMGI.
Wanneer een aannemer een beroep doet op een nalatige onderaannemer (die heeft nagelaten de vereiste inhoudingen en stortingen te doen bij de betaling van de facturen van zijn eigen onderaannemer en dus hoofdelijk aansprakelijk is ten belope van 35 % van de prijs van de werken), is deze aannemer hoofdelijk aansprakelijk voor de betaling van dit bedrag van de hoofdelijke aansprakelijkheid van 35 % die wordt gevorderd van zijn onderaannemer.
Indien diezelfde aannemer op zijn beurt in gebreke blijft dit bedrag van de hoofdelijke aansprakelijkheid te betalen binnen de 30 dagen vanaf de betekening van een dwangbevel, wordt de hoofdelijke aansprakelijkheid voor de betaling van dit bedrag vervolgens, in chronologische volgorde, toegepast ten opzichte van de andere in een voorafgaand stadium tussenkomende aannemers en in de laatste plaats ten opzichte van de opdrachtgever.
```

### circular-2024-c-88 p-1c1b58c2518d701fad28b1dc (context by lk-77865804-b4f7-419b-9ea1-da49ddfb6b77, lk-a720aeae-8271-4660-a27d-9f77632bcf5e, lk-c5716e97-8b27-4189-a163-01d381b5eccd, lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
Hoofdelijke aansprakelijkheid van de groepsentiteiten voor de minimumbelasting (binnenlandse bijheffing en UTPR-bijheffing)
De berekening van de verschuldigde binnenlandse bijheffing en de UTPR-bijheffing (108) wordt uitgevoerd op het niveau van een bepaalde jurisdictie voor de MNO-groep of de omvangrijke binnenlandse groep. De belasting wordt echter in eerste instantie geheven bij één specifieke groepsentiteit in België die deel uitmaakt van deze groep.
(108) De UTPR-bijheffing betreft enkel de MNO-groepen en niet de omvangrijke binnenlandse groepen.
Indien meerdere in België gevestigde groepsentiteiten behoren tot een MNO-groep of een omvangrijke binnenlandse groep, wordt de binnenlandse bijheffing of de UTPR-bijheffing geheven (109):
- in principe, bij de groepsentiteit met het grootste netto kwalificerend inkomen in België;
- in afwijking hiervan, bij een andere in België gevestigde groepsentiteit hiertoe aangeduid door de MNO-groep of de omvangrijke binnenlandse groep.
(109) Art. 28, § 3 en 35, § 2 van de wet van 19.12.2023 houdende de invoering van een minimumbelasting voor multinationale ondernemingen en omvangrijke binnenlandse groepen, BS van 28.12.2023.
Om de rechten van de Schatkist te garanderen zijn de andere in België gevestigde groepsentiteiten echter hoofdelijk aansprakelijk voor de betaling van de sommen die uit hoofde van deze twee bijheffingen worden geheven bij de groepsentiteit die de hoogste in aanmerking komende nettowinst in België heeft of die aangeduid werd voor de heffing van belasting (110).
(110) Art. 59/1, WMGI (de wet van 19.12.2023 houdende de invoering van een minimumbelasting voor multinationale ondernemingen en omvangrijke binnenlandse groepen, BS van 28.12.2023).
Deze hoofdelijke aansprakelijkheid heeft zowel betrekking op het bedrag van de binnenlandse bijheffing of de UTPR-bijheffing, als op elk daarmee samenhangend bedrag, zoals een vermeerdering door ontoereikende voorafbetalingen of nalatigheidsinteresten.
```

### recovery-code-art-53 p-d6e0acba46cb3ad2b05c47d9 (context by lk-77865804-b4f7-419b-9ea1-da49ddfb6b77, lk-c5716e97-8b27-4189-a163-01d381b5eccd, lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
17) teelt van andere meerjarige gewassen;
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging.
b) de door de Koning bepaalde activiteiten of werkzaamheden;
2° ‘opdrachtgever’: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° ‘aannemer’:
```

### recovery-code-art-53 p-8bce7cf4f3abf43d13f95723 (cited by lk-77865804-b4f7-419b-9ea1-da49ddfb6b77)

```text
a) eenieder die zich er toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
b) iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
c) wanneer de Koning gebruik heeft gemaakt van de delegatie die hem is gegeven in het derde lid, de aannemer die gelijkgesteld wordt met de opdrachtgever.
4° ‘onderaannemer’: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° ‘fiscale en niet-fiscale schulden’:
a) de sommen verschuldigd uit hoofde van fiscale en niet-fiscale schuldvorderingen, met inbegrip van de niet-betaalde bedragen in het kader van de hoofdelijke aansprakelijkheid bedoeld in artikel 54;
b) de sommen verschuldigd uit hoofde van buitenlandse fiscale schuldvorderingen waarvoor invorderingsbijstand is gevraagd in het kader van internationale en communautaire rechtsinstrumenten.
De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59.
De Koning kan, voor de in het eerste lid, 1°, b, bedoelde activiteiten of werkzaamheden, na het eenparig advies van de bevoegde paritaire comités of subcomités, de aannemer gelijkstellen met de opdrachtgever. In dat geval neemt de aannemer alle rechten en verplichtingen van de opdrachtgever bedoeld in de artikelen 54 tot 59 over.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (context by lk-77865804-b4f7-419b-9ea1-da49ddfb6b77)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (cited by lk-77865804-b4f7-419b-9ea1-da49ddfb6b77, lk-a720aeae-8271-4660-a27d-9f77632bcf5e)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (cited by lk-77865804-b4f7-419b-9ea1-da49ddfb6b77, lk-a720aeae-8271-4660-a27d-9f77632bcf5e)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### recovery-code-art-53 p-efde5a5d86f4272bc982dfee (context by lk-77865804-b4f7-419b-9ea1-da49ddfb6b77, lk-c5716e97-8b27-4189-a163-01d381b5eccd, lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
Art. 53 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-53 p-8e32324d6420a081a27645cc (cited by lk-77865804-b4f7-419b-9ea1-da49ddfb6b77, lk-c5716e97-8b27-4189-a163-01d381b5eccd, lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022.
Voor de toepassing van de artikelen 54 tot 59, wordt verstaan onder:
1° ‘werken’:
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde; alsook de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden:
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

### recovery-code-art-55 p-1674d3dee3407de61808d70b (context by lk-a720aeae-8271-4660-a27d-9f77632bcf5e, lk-c5716e97-8b27-4189-a163-01d381b5eccd)

```text
Artikel 55, Wetboek Invordering
```

### recovery-code-art-55 p-09cd636441a49a7fcd17daae (cited by lk-a720aeae-8271-4660-a27d-9f77632bcf5e, lk-c5716e97-8b27-4189-a163-01d381b5eccd)

```text
Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-55 p-0092b24d6492a5a0f04cfbbd (context by lk-a720aeae-8271-4660-a27d-9f77632bcf5e, lk-c5716e97-8b27-4189-a163-01d381b5eccd)

```text
§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### royal-decree-2019-12-20 p-527b6e3115979ecdcfa1eef4 (context by lk-a720aeae-8271-4660-a27d-9f77632bcf5e)

```text
Artikel 21
Afdeling 1 van hoofdstuk II van het ministerieel besluit van 17 juli 1970 tot uitvoering van het Wetboek van de met de Inkomstenbelastingen gelijkgestelde belastingen wordt opgeheven.
HOOFDSTUK 8. - Slotbepalingen
```

### royal-decree-2019-12-20 p-f7c3a3bb004328cfc277118c (cited by lk-a720aeae-8271-4660-a27d-9f77632bcf5e)

```text
Artikel 22
Dit besluit treedt in werking op 1 januari 2020.
```

### royal-decree-2019-12-20 p-44a91f0fc1ef827b9c0f6dc6 (context by lk-a720aeae-8271-4660-a27d-9f77632bcf5e)

```text
Artikel 23
De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 20 december 2019.
FILIP
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
A. DE CROO
```

### recovery-code-art-58 p-82386ce7af8b966824855dbc (context by lk-c5716e97-8b27-4189-a163-01d381b5eccd, lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
<span id="ms-rterangecursor-start" RteNodeId="1"></span><span id="ms-rterangecursor-end"></span>Artikel 58, Wetboek Invordering
```

### recovery-code-art-58 p-54dfe4105857b24085801843 (cited by lk-c5716e97-8b27-4189-a163-01d381b5eccd, lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
Art. 58 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
De artikelen 54 en 55 zijn niet van toepassing op de opdrachtgever-natuurlijke persoon in de mate dat hij voor louter privédoeleinden de in artikel 53, eerste lid, 1°, vermelde werken laat uitvoeren.
```

### circular-2024-c-88 p-bf09dcbef8f6d0cbfc4c9197 (cited by lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
Betalingswijzen
Standaardwijzen – Betaling op de financiële rekening “Inning en Invordering”
Behalve indien de andere fiscale of niet-fiscale bepalingen hier anders over beschikken (42) of als hiervan wordt afgeweken voor de spontane betaling van bepaalde fiscale en niet-fiscale schuldvorderingen (zie hierna), moeten zij in regel betaald worden (43):
1° ofwel door storting of overschrijving op de financiële rekening “Inning en Invordering” van de AAII. Het betreft momenteel de rekening BE42 6792 0000 0054 (BIC: PCHQBEBB);
2° ofwel via elk door de minister van Financiën of zijn gemachtigde erkend elektronisch betaalmiddel die deze rekening rechtstreeks of onrechtstreeks crediteert (bv. debetkaart, kredietkaart, enz.);
3° ofwel door domiciliëring die tot gevolg heeft dat deze rekening wordt gecrediteerd, wanneer die betalingswijze is toegestaan door de AAII voor de categorie van de te betalen schuldvorderingen;
4° ofwel in handen van de gerechtsdeurwaarder die belast is met de vervolgingen (betalingen die deze laatste later overschrijft op deze rekening).
(42) Zo stellen met name de fiscale bepalingen zelf vast hoe bepaalde fiscale schuldvorderingen in bepaalde stadia en/of omstandigheden moeten worden betaald. Voorbeelden: inzake btw, voor de betaling van de belasting bij de invoer (Koninklijk besluit nr. 7 van 29.12.1992 met betrekking tot de invoer van goederen voor de toepassing van de belasting over de toegevoegde waarde) of de belasting verschuldigd omwille van de intracommunautaire verwerving van een nieuw vervoermiddel (Koninklijk besluit nr. 46 van 29.12.1992, tot regeling van de aangifte van de intracommunautaire verwerving van vervoermiddelen en van de betaling van de ter zake verschuldigde BTW), inzake inkomstenbelastingen voor de betaling van de bedrijfsvoorheffing met betrekking tot de meerwaarden verwezenlijkt door aan de belasting van niet-inwoners onderworpen belastingplichtigen bij de overdracht onder bezwarende titel van in België gelegen onroerende goederen of van zakelijke rechten met betrekking tot zulke onroerende goederen (art. 412bis, WIB 92), inzake de minimumbelasting voor MNO-groepen en omvangrijke binnenlandse groepen voor de betaling van de voorafbetalingen (Koninklijk besluit van 7.07.2024 tot uitvoering van de artikelen 30, § 3, en 34, § 2, van de wet van 19 december 2023 houdende de invoering van een minimumbelasting voor multinationale ondernemingen en omvangrijke binnenlandse groepen), enz.
(43) Art. 15, WMGI (zoals gewijzigd door de wet van 12.03.2023 tot modernisering van de btw-ketting en van de inning van fiscale en niet-fiscale schuldvorderingen binnen de FOD Financiën, BS van 23.03.2023).
Bij de betaling moet gebruik worden gemaakt van de mededeling bepaald door de FOD Financiën.
Uitzonderingen voor de spontane betaling van bepaalde fiscale en niet-fiscale schuldvorderingen
Zoals eerder vermeld, worden alle regels die de wijze van betaling van fiscale en niet-fiscale schuldvorderingen regelen, ongeacht of de betaling plaatsvindt in de fase van de zuivere inning (spontane betaling) of in de fase van minnelijke en gedwongen invordering, opgenomen in het WMGI vanaf 1.02.2025.
De Koning kan daarom bepalen dat, in afwijking van de betaling op de financiële rekening “Inning en Invordering” (zie hiervoor), de spontane betaling van fiscale en niet-fiscale schuldvorderingen gebeurt op één van de volgende manieren (44):
1° door storting of overschrijving op de (andere) financiële rekeningen van de AAII, bepaald in functie van de aard van de te betalen schuldvordering;
2° via elk elektronisch betaalmiddel dat door de minister van Financiën is erkend en dat rechtstreeks of onrechtstreeks leidt tot het crediteren van deze rekeningen (bv. debetkaart, kredietkaart, enz.);
3° door domiciliëring die tot gevolg heeft dat deze rekeningen wordt gecrediteerd, wanneer die betalingswijze is toegestaan door de AAII voor de categorie van de te betalen schuldvorderingen.
(44) Art. 15/1, WMGI (zoals ingevoegd door de wet van 12.03.2023 tot modernisering van de btw-ketting en van de inning van fiscale en niet-fiscale schuldvorderingen binnen de FOD Financiën, BS van 23.03.2023).
Moet aldus met name gebeuren op afzonderlijke financiële rekeningen (andere dan de financiële rekening “Inning en Invordering”) van de AAII, de betaling (45):
- van de btw, de bedrijfsvoorheffing, de roerende voorheffing of de diverse taksen verschuldigd ingevolge het indienen van een aangifte in deze materies, voordat deze bedragen worden opgenomen in een uitvoerbaar verklaard kohier of innings-en invorderingsregister;
- de voorafbetalingen inzake de IB of de minimumbelasting voor MNO-groepen en omvangrijke binnenlandse groepen;
```

### circular-2024-c-88 p-b5fe00181dcba254b3b80b76 (cited by lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
- enz.
(45) Art. 3/1 tot 3/10, KB tot uitvoering van het WMGI (zoals ingevoegd door het koninklijk besluit van 17.12.2024 genomen met het oog op het integreren van de inningsregels in het koninklijk besluit tot uitvoering van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en het bepalen van de werking van de Provisierekening btw).
Bij de betaling moet gebruik worden gemaakt van de mededeling bepaald door de FOD Financiën.
Bijzonderheid voor de betaling per domiciliëring
Nu het een Europese domiciliëring betreft, zoals vastgelegd en geregeld door het Wetboek van economisch recht, moet, indien het juiste bedrag of de datum van debitering niet bepaald is bij het sluiten van het mandaat tot domiciliëring, de schuldenaar in principe, binnen een redelijke termijn voorafgaand aan het initiëren van iedere betalingstransactie, op de hoogte worden gebracht van het bedrag en van de datum van de debitering (= voorafgaande kennisgeving) (46).
(46) Art. VII.33, § 3 van het Wetboek van economisch recht.
Deze voorafgaande kennisgeving is evenwel niet verplicht voor de betaling per domiciliëring (47) :
- van de btw en de nalatigheidsinteresten verschuldigd door de belastingplichtige uit hoofde van door hem (of zijn gemachtigde) ingediende periodieke (gewone) aangiften;
- van de roerende voorheffing of de bedrijfsvoorheffing, en van de nalatigheidsinteresten, verschuldigd uit hoofde van door de schuldenaar van deze voorheffingen (of zijn gemachtigde) ingediende aangiften.
(47) Art. 15/2, WMGI (zoals ingevoegd door de wet van 12.03.2023 tot modernisering van de btw-ketting en van de inning van fiscale en niet-fiscale schuldvorderingen binnen de FOD Financiën, BS van 23.03.2023). Deze vrijstelling van voorafgaande kennisgeving geldt niet voor de eventuele verhogingen, administratieve of fiscale geldboeten (bv. voor de niet-betaling of de laattijdige betaling).
OPMERKING:
Op 1.02.2025 is betaling via domiciliëring nog niet toegestaan voor eventuele fiscale of niet-fiscale schuldvorderingen.
De activering en het beheer van het domiciliëringsmandaat zullen uitsluitend online via het MyMinfin-platform gebeuren, behalve voor degenen die er geen toegang toe hebben (48).
De schuldvorderingen waarvoor betaling via domiciliëring is toegestaan, zullen worden vermeld op het MyMinfin-platform; deze informatie zal ook beschikbaar zijn op de website van FOD Financiën.
(48) Art. 3/11, § 2, KB tot uitvoering van het WMGI (zoals ingevoegd door het koninklijk besluit van 17.12.2024 genomen met het oog op het integreren van de inningsregels in het koninklijk besluit tot uitvoering van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en het bepalen van de werking van de Provisierekening btw).
```

### circular-2024-c-88 p-eec9e3d73822eb870615ac46 (context by lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
Bewijs van de betalingen
Het bewijs van de betalingen kan worden geleverd (49):
1° voor stortingen: door de ontvangstbewijzen van bpost;
2° voor overschrijvingen, elektronische betalingen en betalingen per domiciliëring: door de rekeninguittreksels en de bijbehorende stukken.
(49) Art. 16, WMGI (zoals gewijzigd door de wet van 12.03.2023 tot modernisering van de btw-ketting en van de inning van fiscale en niet-fiscale schuldvorderingen binnen de FOD Financiën, BS van 23.03.2023).
```

### circular-2024-c-88 p-ef8131525375e21e3b25595c (context by lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
I. Doel van de wet
Om de invorderingsprocedures te harmoniseren, voerde de wet van 13 april 2019 (1) op 1.01.2020 het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen (“WMGI”) in.
(1) Wet van 13 april 2019 tot invoering van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, BS van 30.04.2019.
Het WMGI, zoals ingevoerd door voormelde wet van 13 april 2019, omvat een geheel van specifieke regels die de minnelijke en gedwongen invordering regelen en harmoniseren van verschillende categorieën van fiscale en niet-fiscale schuldvorderingen waarmee de Algemene Administratie van de Inning en de Invordering (“AAII”) is belast.
Deze wet wijzigt eveneens sommige bepalingen van fiscale wetboeken en andere fiscale of niet-fiscale bepalingen of heft deze op, in de mate dat deze bepalingen inhoudelijk zijn opgenomen in het WMGI of aanpassingen vereisen, gelet op de invorderingsprocedure ingevoerd door het WMGI.
Bovendien is een koninklijk besluit tot uitvoering van het WMGI aangenomen (2) en zijn de uitvoeringsbesluiten van de fiscale wetboeken en de bijzondere wetten met betrekking tot de fiscale en niet-fiscale schuldvorderingen aangepast (3). De louter technische aanpassingen aan deze uitvoeringsbesluiten worden hieronder evenwel niet becommentarieerd.
(2) Koninklijk besluit van 20.12.2019 houdende uitvoering van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en betreffende de werking van de Provisierekening btw, BS van 24.12.2019 (“KB tot uitvoering van het WMGI”; titel gewijzigd door het koninklijk besluit van 17.12.2024 genomen met het oog op het integreren van de inningsregels in het koninklijk besluit tot uitvoering van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en het bepalen van de werking van de Provisierekening btw).
(3) Koninklijk besluit van 9.12.2019 tot wijziging of opheffing van diverse uitvoeringsbesluiten als gevolg van de invoering van het wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, BS van 16.12.2019; koninklijk besluit van 1.10.2019 tot uitvoering van artikel 3 van de domaniale wet van 22.12.1949 met betrekking tot de opmaak van de innings- en invorderingsregisters, BS van 24.10.2019; koninklijk besluit van 22.06..2020 tot uitvoering van de artikelen 93ter tot 93quinquies van het wetboek van de belasting over de toegevoegde waarde, de artikelen 412bis, 433 tot 435 van het wetboek van de inkomstenbelastingen 1992, de artikelen 35 tot 37, 43 tot 45 en 47 van het wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en de artikelen 157 tot 159 en 161 van de programmawet (i) van 29 maart 2012, inzake het e-notariaat , BS van 26.06.2020; ministerieel besluit van 16.07.2019 tot aanduiding van de ambtenaren die in de functie van adviseur-generaal zitting hebben in de beroepscommissie zoals bedoeld in artikel 66, § 2, van het wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en dat aan die beroepscommissie de machtiging geeft om op te treden als beroepscommissie zoals bedoeld in artikel 84octies, § 2, van het wetboek van de belasting over de toegevoegde waarde en als beroepscommissie zoals bedoeld in artikel 413quinquies, § 2, van het wetboek van de inkomstenbelastingen 1992, BS van 2.08.2019.
Vervolgens werden achtereenvolgens verschillende wijzigingen en aanpassingen doorgevoerd aan het WMGI, evenals aan het koninklijk uitvoeringsbesluit ervan, door:
- de wetten van 7 februari 2021 (4) en van 20 december 2021 (5);
- de wet van 28 december 2023 (6) ingevolge de wijziging van het begrip werkdag in het Burgerlijk Wetboek;
- de wet van 12 maart 2023 die met name tot doel heeft de regels met betrekking tot de spontane betaling van fiscale en niet-fiscale schuldvorderingen op te nemen in het WMGI (7);
- de wet van 19 december 2023 naar aanleiding van de invoering van een minimumbelasting voor multinationale ondernemingen (“MNO-groep”) en omvangrijke binnenlandse groepen (8);
- het koninklijk besluit van 17.12.2024 naar aanleiding van het opnemen in het WMGI van de regels met betrekking tot de spontane betaling van fiscale en niet-fiscale schuldvorderingen (9).
(4) Wet van 7.02.2021 houdende diverse wijzigingen aan het Wetboek der registratie-, hypotheek- en griffierechten, aan het Wetboek der successierechten, aan het Wetboek diverse rechten en taksen en aan de hypotheekwet van 16 december 1851, alsook aan het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, BS van 19.02.2021.
(5) Wet van 20.12.2021 tot invoering van diverse bepalingen inzake de invordering en tot aanpassing van bepalingen ten gevolge van de invoering van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, BS van 28.12.2021.
(6) Wet van 28.12.2023 houdende diverse fiscale bepalingen, BS van 29.12.2023.
(7) Wet van 12.03.2023 tot modernisering van de btw-ketting en van de inning van fiscale en niet-fiscale schuldvorderingen binnen de FOD Financiën, BS van 23.03.2023.
(8) Wet van 19.12.2023 houdende de invoering van een minimumbelasting voor multinationale ondernemingen en omvangrijke binnenlandse groepen, BS van 28.12.2023.
(9) Het koninklijk besluit van 17.12.2024 genomen met het oog op het integreren van de inningsregels in het koninklijk besluit tot uitvoering van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en het bepalen van de werking van de Provisierekening btw.
```

### circular-2024-c-88 p-7fa542fcaaa259e6c97bcb17 (cited by lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
OPMERKING:
- Voor de schuldvorderingen waarvoor reeds een uitvoerbare titel bestaat op 01.01.2020 (op 01.06.2020 voor de alimentatievorderingen) en die een overgangsmaatregel genieten, zijn het WMGI en zijn uitvoeringsbesluit in principe niet van toepassing (10), maar blijven de vroegere bepalingen van de fiscale wetboeken of van de wetten met betrekking tot de fiscale en niet-fiscale schuldvorderingen en hun uitvoeringsbesluiten van toepassing.
- Het toepassingsgebied van het WMGI, aanvankelijk beperkt tot de invordering van fiscale en niet-fiscale schuldvorderingen, wordt vanaf 1.02.2025 uitgebreid tot bepaalde aspecten van de inning van diezelfde schulden: het gaat om het geheel van de regels met betrekking tot de betalingen van fiscale en niet-fiscale schuldvorderingen, ongeacht in welk stadium zij worden gedaan (11).
(10) Met uitzondering, vanaf 1.02.2025, van de regels met betrekking tot de betalingen (art. 15 tot 18, WMGI, en art. 2 tot 3/13, KB tot uitvoering van het WMGI) ; zie punt IV.
(11) Art. 1, tweede lid, WMGI (zoals ingevoegd door de wet van 12.03.2023 tot modernisering van de btw-ketting en van de inning van fiscale en niet-fiscale schuldvorderingen binnen de FOD Financiën, BS van 23.03.2023). Worden in essentie dus bedoeld: de betalingswijzen, ongeacht of de betaling spontaan gebeurt of in de fase van de minnelijke of gedwongen invordering.
```

### circular-2024-c-88 p-526a66afa5ff75d12cb5fc96 (context by lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
II. Het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen
```

### circular-2024-c-88 p-55f03d994f878d8f689f7b06 (context by lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
5. Administratieve, strafrechtelijke en bijzondere sancties – Uitoefening van de strafvordering
```

### circular-2024-c-88 p-2d3fe1afccd2b7157a348e03 (cited by lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
5.1. Administratieve geldboeten
Net als hetgeen is voorzien in de fiscale wetboeken, kan iedere overtreding van de bepalingen van het WMGI of van zijn uitvoeringsbesluiten worden bestraft, door de adviseur-generaal van de AAII of door een door hem gemachtigde ambtenaar, met een geldboete van 50 tot 1.250 EUR (130).
(130) Art. 84, WMGI.
Kan aldus bijvoorbeeld worden bestraft, het weigeren om te antwoorden op een vraag tot inlichtingen of vrije toegang te verlenen tot de beroepslokalen, of nog het feit geen gebruik te maken van de mededeling bepaald door de FOD Financiën bij de betaling van fiscale en niet-fiscale schuldvorderingen.
Voor het vaststellen van het bedrag van de administratieve geldboeten, wordt rekening gehouden met het feit of de overtreding al dan niet toe te schrijven is aan kwade trouw van de betrokkene of aan het opzet de betaling van de fiscale en niet-fiscale schuldvorderingen te ontduiken, evenals met het al of niet repetitieve karakter van de overtreding (131).
(131) Art. 11, KB tot uitvoering van het WMGI.
Opdat een overtreding een repetitief karakter zou hebben, d.w.z. dat eerdere overtredingen in rekening worden gebracht, is vereist:
- dat een overtreding werd bestraft in de loop van de 4 laatste kalenderjaren die voorafgaan aan dat in de loop waarvan de nieuwe overtreding moet worden bestraft;
- dat op het ogenblik waarop de nieuwe overtreding werd begaan, de geldboete waarmee de eerdere overtreding werd bestraft ter kennis werd gebracht van de overtreder.
De schaal van de geldboeten is vastgelegd als volgt:
Aard van de overtredingen
Bedrag van de geldboete
Overtreding ten gevolge van omstandigheden onafhankelijk van de wil van de schuldenaar of medeschuldenaar:
Nihil
Overtreding niet toe te schrijven aan kwade trouw of aan het opzet de betaling van de fiscale en niet-fiscale schuldvorderingen te ontduiken:
- 1ste overtreding :
50 EUR
- 2e overtreding:
125 EUR
- 3e overtreding:
```

### circular-2024-c-88 p-5a695e5d8a0fb85475bd896d (context by lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
250 EUR
- 4e overtreding:
625 EUR
- Volgende overtredingen:
1.250 EUR
Overtreding toe te schrijven aan kwade trouw of aan het opzet de betaling van de fiscale en niet-fiscale schuldvorderingen te ontduiken:
1.250 EUR
In geval van niet-betaling wordt de geldboete opgenomen in een innings- en invorderingsregister en ter kennis gebracht van de betrokkene door de verzending van een innings- en invorderingsbericht (132).
(132) Overeenkomstig art. 3, §§ 2 tot 4, domaniale wet van 22.12.1949.
In geval van verzoeken tot kwijtschelding of vermindering van deze boeten, beslist de fiscale bemiddelingsdienst over deze verzoeken (133).
(133) Art. 5, § 2, wet van 29.03.2018 tot uitbreiding van de opdrachten en versterking van de rol van de fiscale bemiddelingsdienst (zoals vervangen door de wet van 28.12.2023 houdende diverse fiscale bepalingen, BS van 29.12.2023).
```

### royal-decree-2019-12-20 p-7f3dc1cf59eaaa7a87db41d0 (context by lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
(BS: 24.12.2019 - Numac : 2019042912 )
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de Grondwet, artikel 108;
Gelet op het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, ingevoegd bij de wet van 13 april 2019, de artikelen 2, § 2, 15, § 1, derde lid, 18, § 1, eerste lid, 26, eerste en tweede lid, 53, 55, §§ 1, 2 en 5, 57, 69 en 84, tweede lid;
Gelet op het koninklijk besluit van 27 augustus 1993 tot uitvoering van het Wetboek van de inkomstenbelastingen 1992;
Gelet op het koninklijk besluit van 25 februari 2005 tot uitvoering van de artikelen 413bis tot 413sexies van het Wetboek van de inkomstenbelastingen 1992;
Gelet op het koninklijk besluit van 7 juni 2007 tot uitvoering van de artikelen 84quinquies tot 84decies van het Wetboek van de belasting over de toegevoegde waarde;
Gelet op het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
Gelet op het ministerieel besluit van 17 juli 1970 tot uitvoering van het Wetboek van de met de Inkomstenbelastingen gelijkgestelde belastingen;
Gelet op het advies van de inspecteur van Financiën, gegeven op 29 juli 2019;
Gelet op de regelgevingsimpactanalyse uitgevoerd overeenkomstig artikelen 6 en 7 van de wet van 15 december 2013 houdende diverse bepalingen inzake administratieve vereenvoudiging;
Gelet op het advies nr. 66.535/3 van de Raad van State, gegeven op 23 september 2019, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Gelet op het overleg met de gewesten, gehouden op 21 november 2019;
Gelet op het advies nr. 177/2019 van de Gegevensbeschermingsautoriteit, gegeven op 29 november 2019;
Overwegende dat het louter gaat om een uitvoeringsbesluit van bestaande wetgeving en dit besluit op zich geen enkele nieuwe budgettaire weerslag heeft, moet geen akkoord van de Minister van Begroting worden gevraagd;
Op de voordracht van de Vice-Eerste Minister en Minister van Financiën,
Hebben Wij besloten en besluiten Wij :
HOOFDSTUK 1. - Modaliteiten en voorwaarden voor de verzending en kennisgeving van de documenten
```

### royal-decree-2019-12-20 p-42026e3cd2de244e09c79c0a (cited by lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
Artikel 1
Behalve indien het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen er anders over beschikt, worden de documenten voorzien door het Wetboek verzonden aan hun bestemmelingen bij gewone zending onder gesloten omslag.
HOOFDSTUK 2. - Betalingen
Vervangen door art. 2 van het eerste hoofdstuk van het K.B. van 17.12.2024 (B.S.: 24.12.2024; Numac: 2024011600). Inwerktreding: 01.02.2025
Afdeling 1. - Betalingen in toepassing van artikel 15 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen
```

### royal-decree-2019-12-20 p-732dd4f8d275696cc6bbd1b3 (context by lk-d02b083e-d338-4f40-a180-af9fa5196491)

```text
Artikel 2
De financiële rekening "Inning en Invordering" bedoeld in artikel 15 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen is de financiële rekening van de dienst van de algemene administratie van de Federale Overheidsdienst Financiën belast met de inning en de invordering van fiscale en niet-fiscale schuldvorderingen, die instaat voor de centralisatie van de betalingen bedoeld in artikel 18, §§ 1 en 2, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
```

### recovery-code-art-54 p-2972ee5f2782dd611601d0cd (cited by lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
§ 7. De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

### recovery-code-art-54 p-db38d9a6a5ee242177fc6071 (cited by lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
§ 8. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn.
De in het eerste lid vermelde aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van de paragrafen 1 en 2 worden gevorderd, niet of niet volledig heeft betaald.
Ze wordt in getrapte volgorde toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, en in de laatste plaats ten opzichte van de in het eerste lid bedoelde opdrachtgever, wanneer de in het tweede lid vermelde aannemer nagelaten heeft de van hem gevorderde sommen binnen dertig dagen na de betekening van een dwangbevel te vereffenen.
```

### recovery-code-art-54 p-ee3900eb7aca95b2eaf67fd9 (context by lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
§ 6. De hoofdelijke aansprakelijkheid bedoeld in dit artikel is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
```

### recovery-code-art-54 p-1f5aee173bfe0139abf7b3ce (context by lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
Artikel 54, Wetboek Invordering
```

### recovery-code-art-54 p-aa3280b3d544dc879473d44f (cited by lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
Art. 54 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-54 p-8b1b19126d574efa3707e54d (context by lk-e98271ec-97f0-479c-a613-8a82f1a326f9)

```text
Artikel 54 gewijzigd door artikel 35 van de wet d.d. 10.02.2026 (B.S.: 27.02.2026; Numac: 2026001286). Inwerkingtreding: 09.03.2026
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-f4103216-c5dc-43c5-94a2-ad609f9d6423)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-f4103216-c5dc-43c5-94a2-ad609f9d6423)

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

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-f4103216-c5dc-43c5-94a2-ad609f9d6423)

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

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context by lk-f4103216-c5dc-43c5-94a2-ad609f9d6423)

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

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited by lk-f4103216-c5dc-43c5-94a2-ad609f9d6423)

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

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context by lk-f4103216-c5dc-43c5-94a2-ad609f9d6423)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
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

### constructiv-statutes-cao-2016 p-562b5fb13e36a170cb07beaa (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
§ 2. Het beheerscomité van Building your Benefits § 2. Le comité de gestion de Building your Benefits
beslist over de toekenning of de intrekking van de accorde ou retire I'agréation à ces organismes.
erkenning van deze instellingen.
```

### constructiv-statutes-cao-2016 p-4fe161cb23f125011cd3ef8b (cited by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 10. De in artikelen 7 § 1, 8 en 9 beoogde Article 10. Les organismes visés aux articles 7 § 1,
instellingen zijn aansprakelijk voor de door 8 et 9 sont responsables des sommes avancées
Constructiv voorgeschoten bedragen en moeten de par Constructiv et doivent en justifier l'emploi.
aanwending ervan verantwoorden.
```

### constructiv-statutes-cao-2016 p-b748051207962f862a5d7edf (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 11. De tegemoetkoming van Building your Article 11. L'intervention de Building your Benefits
Benefits, beoogd bij artikel 4 § 3, 3°, gebeurt telle que visée par l'article 4 § 3, 3° est faite
conform de wettelijke bepalingen ter zake. conformément aux dispositions légales qui
l'organisent.
```

### constructiv-statutes-cao-2016 p-2c46a72c1524296c596166c7 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 6. Het beheerscomité van Building your Article 6. Le comité de gestion de Building your
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 8/23
Benefits wordt belast met de uitvoering, de Benefits est chargé de la mise en œuvre, de
interpretatie en de toepassing van de in de artikelen l'interprétation et de l'application des conventions
4 en 5 beoogde collectieve arbeidsovereenkomsten. collectives de travail visées aux articles 4 et 5.
```

### constructiv-statutes-cao-2016 p-a099c09077e60a8f8d49db6b (cited by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 7 § 1. Het Paritair Comité van het Article 7 § 1. La Commission paritaire la
bouwbedrijf kan bij collectieve arbeidsovereenkomst construction peut confier par convention collective
(een deel van) de administratieve organisatie van de travail (une partie de) l'organisation
de taken beoogd onder artikel 4 § 1 en § 2 administrative des missions visées à l'article 4 § 1
toevertrouwen aan instellingen die uitdrukkelijk et § 2 à des organismes expressément désignés à
daartoe aangeduid werden. ceteffet.
```

### constructiv-statutes-cao-2016 p-e396c3d1bcd76f7754f055d7 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
§ 2. Het doel en de omvang van dit mandaat § 2. L'objet et la portée de ce mandat sont
worden uitsluitend vastgelegd volgens de exclusivement définis suivant les modalités et
modaliteiten en voorwaarden bepaald in onderlinge conditions arrêtées de commun accord entre les
overeenstemming tussen de voornoemde organismes précités et le comité de gestion de
instellingen en het beheerscomité van Building your Building your Benefits.
Benefits.
```

### constructiv-statutes-cao-2016 p-eaf5f49bd1f56fee7c7cc262 (cited by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 8. In toepassing van artikel 7 § 1 wordt de Article 8. En application de l'article 7 § 1, la
uitbetaling van de bij artikel 4, § 1, 1° beoogde liquidation des allocations complémentaires de
aanvullende werkloosheidsuitkeringen toevertrouwd chômage visées par l'article 4 § 1, 1° est confiée
aan de voor de betaling van de aux organismes de paiement agréés des allocations
hoofdwerkloosheidsuitkeringen erkende principales de chômage.
uitbetalingsinstellingen.
```

### constructiv-statutes-cao-2016 p-3feef190a339c9627bbaf205 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 9 § 1. In toepassing van artikel 7 § 1 wordt Article 9 § 1. En application de l'article 7 § 1, la
de uitbetaling van de bij artikel 4, § 1, 8° beoogde liquidation de l'avantage visé par l'article 4, § 1, 8°
voordeel toevertrouwd aan de est confiée aux organismes de paiement créés par
uitbetalingsinstellingen die werden opgericht door les organisations signataires de ces conventions.
de partijen die deze overeenkomsten hebben
ondertekend.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-6ee9b98ca4e33f7e140a7fb4 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-ad41b42967da3c1081679444 (cited by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,
paritaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
des statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor
construction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse
fonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-dbcd90176cb96568fdda19c1 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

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

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-47214855143fd3676d202ff0 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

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

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-b6560837f44889b97e619711 (cited by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv".
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-4e7c30784d3b74ed24b6d0ab (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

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

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-aa5b436d89ff1ffeabfca370 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Art. 4. Les statuts du fonds de sécurité d’existence, dénommé Art. 4. De statuten van het fonds voor bestaanszekerheid, ″Fonds
″Fonds de sécurité d’existence des ouvriers de la construction - fbz-fse voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse
Constructiv″, institué par décision du 29 septembre 1960 de la Constructiv″ genaamd, opgericht bij beslissing van 29 september 1960
Commission paritaire de la construction, rendue obligatoire par arrêté van het Paritair Comité voor het bouwbedrijf, algemeen verbindend
royal du 25 octobre 1960, telle que modifiée par des décisions et verklaard bij koninklijk besluit van 25 oktober 1960, zoals gewijzigd bij
conventions collectives de travail rendues obligatoires ultérieurement, latere algemeen verbindend verklaarde beslissingen en collectieve
sont modifiés et coordonnés tels qu’ils figurent à l’annexe 2 de la arbeidsovereenkomsten, worden gewijzigd en gecoördineerd zoals
présente convention collective de travail. opgenomen in bijlage 2 bij deze collectieve arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-7ed9438017c87600bf073442 (cited by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Art. 5. La présente convention collective de travail entre en vigueur Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er octobre 2016 et est conclue pour une durée indéterminée. 1 oktober 2016 en wordt gesloten voor onbepaalde duur.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-c9fb9575d78af9224f5fa628 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Art. 6. La présente convention collective de travail ne peut être Art. 6. Deze collectieve arbeidsovereenkomst kan slechts opgezegd
dénoncée que selon les modalités prévues par la décision initiale worden volgens de modaliteiten voorzien bij de initiële beslissing tot
d’institution du fonds de sécurité d’existence dénommé ″Fonds de oprichting van het fonds voor bestaanszekerheid genaamd ″Fonds voor
sécurité d’existence des ouvriers de la construction″. bestaanszekerheid van de werklieden uit het bouwbedrijf″.
Vu pour être annexé à l’arrêté royal du 11 août 2017. Gezien om te worden gevoegd bij het koninklijk besluit van
11 augustus 2017.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Annexe 1ère à la convention collective de travail du 30 juin 2016, Bijlage 1 aan de collectieve arbeidsovereenkomst van 30 juni 2016,
conclue au sein de la Commission paritaire de la construction, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
relative à la modification et la coordination des statuts du ″Fonds de wijziging en de coördinatie van de statuten van het ″Fonds voor
sécurité d’existence des ouvriers de la construction - fbz-fse Cons- bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse
tructiv″ dans le cadre de l’intégration des fonds sectoriels Constructiv″ in het kader van de integratie van de sectorfondsen
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-709f2f04ea5fa5326245041c (cited by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### contractor-recognition-royal-decree-1991 p-2267a783a5387a297e33beb2 (context by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 9. De adviezen van de Commissie worden bij gewone meerderheid van stemmen uitgebracht.
Wanneer het standpunt van de minderheid ten minste een vierde der stemmen van de aanwezige leden heeft bekomen, wordt het eveneens aan de Minister medegedeeld.
Bij staking van stemmen worden de twee adviezen, samen met het standpunt van de voorzitter, aan de Minister medegedeeld.
HOOFDSTUK V. - Erkenning.
```

### contractor-recognition-royal-decree-1991 p-991aabcc274b5d85206b8657 (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 10. § 1. Om de financiële en economische draagkracht van de aannemers te beoordelen, wordt rekening gehouden met :
1° het eigen vermogen en in het geval van de herziening bedoeld in artikel 18 van de wet van 20 maart 1991 eveneens de solvabiliteitsratio;
2° de totale omzet aan werken tijdens drie van de jongste acht jaren.
§ 2. Voor de erkenning in de verschillende klassen :
1° zijn de volgende bedragen aan eigen vermogen vereist :
klasse 2 : (45 000 EUR)
klasse 3 : (85 000 EUR)
klasse 4 : (150 000 EUR)
klasse 5 : (308 000 EUR)
klasse 6 : (550 000 EUR)
klasse 7 : (895 000 EUR)
klasse 8 : (1 800 000 EUR). <KB 2000-07-20/53, art. 29, 002; Inwerkingtreding : 01-01-2002>
Voor de toepassing van dit besluit, wordt als eigen vermogen beschouwd :
a) voor de vennootschappen met beperkte aansprakelijkheid :
Het eigen vermogen zoals bedoeld in het schema van de balans opgenomen in bijlage bij het koninklijk besluit van 8 oktober 1976 met betrekking tot de jaarrekening van de ondernemingen verminderd met de door de vennoten, aandeelhouders, bestuurders of zaakvoerders van de vennootschap verschuldigde sommen.
b) voor de eenmanszaken en de vennootschappen met onbeperkte aansprakelijkheid : het geheel der goederen dat de gemeenschappelijke waarborg voor de schuldeisers vormt.
2° dienen de vennootschappen met beperkte aansprakelijkheid die op het ogenblik van de herziening van hun erkenning, overeenkomstig artikel 18 van de wet, geen solvabiliteitsratio bereiken van minstens 21,7 % voor de ondernemingen met een jaarrekening volgens een verkort schema en van minstens 14,3 % voor de ondernemingen met een jaarrekening volgens een volledig schema, aan te tonen dat hun solvabiliteitsratio er niet met meer dan 20 % op achteruitging sinds het verkrijgen van hun eerste erkenning op basis van de wet van 20 maart 1991.
Deze ratio wordt berekend overeenkomstig de formule : Eigen Vermogen/Totaal Vermogen x 100, zoals gehanteerd door de Nationale Bank van België.
In geval de solvabiliteitsratio er met meer dan 20 % is op achteruitgegaan kan de Minister aan de betrokkene vragen dat een onderzoek wordt ingesteld naar zijn financiële draagkracht door middel van een advies gegeven door een accountant of bedrijfsrevisor en kan de Commissie vragen om de betrokken accountant of bedrijfsrevisor ter zake te horen, ten einde na te gaan of de betrokken aannemer desalniettemin over de nodige financiële draagkracht beschikt om de erkenning te behouden.
3° de solvabiliteit zoals bepaald onder 2° van artikel 10, § 2 zal voor de vennootschappen met beperkte aansprakelijkheid die zich beroepen op artikel 3, § 1, 2° van de wet van 20 maart 1991, beoordeeld worden op het ogenblik van het indienen van de offerte, overeenkomstig de wijze voorzien onder 2° met dien verstande dat bij gebrek van een eerste erkenning op basis van de wet van 20 maart 1991, de gebeurlijke achteruitgang van hun solvabiliteit met meer dan 20 % wordt vergeleken met hun solvabiliteit op het moment van hun vorige inschrijving overeenkomstig artikel 3, § 1, 2° van de wet.
```

### contractor-recognition-royal-decree-1991 p-b43ec6483768986c7668bf80 (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
§ 3. De totale omzet aan werken tijdens drie van de jongste acht jaren vereist voor de erkenning in de verschillende klassen bedraagt :
klasse 2 : (400 000 EUR)
klasse 3 : (750 000 EUR)
klasse 4 : (1 350 000 EUR)
klasse 5 : (2 750 000 EUR)
klasse 6 : (5 000 000 EUR)
klasse 7 : (10 700 000 EUR)
klasse 8 : (18 600 000 EUR). <KB 2000-07-20/53, art. 29, 002; Inwerkingtreding : 01-01-2002>
```

### contractor-recognition-royal-decree-1991 p-00f3bc6fe386ac8ccabcaa4d (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 11. § 1. Om de technische bekwaamheid van de aannemers te beoordelen, worden volgende gegevens in aanmerking genomen :
1° voor elke categorie of ondercategorie waarvoor een erkenning wordt aangevraagd : de referenties van uitgevoerde werken waarvan het aantal en het bedrag, exclusief B.T.W., hierna worden bepaald in § 2, 1°;
2° het gemiddeld aantal werklieden en kaderleden gedurende drie semesters vrij te kiezen uit de vijf jaren onmiddellijk voorafgaand aan het semester waarin de aanvraag wordt ingediend overeenkomstig § 2, 2°.
Onder semester wordt verstaan : twee opeenvolgende R.S.Z.-kwartalen.
§ 2. Volgende referenties zijn vereist voor de erkenning in de verschillende klassen :
1° werken uitgevoerd in de jongste acht jaren :
klasse 2 : 2 van (89 000 EUR)
of 3 van (55 000 EUR)
of 4 van (37 500 EUR)
of 5 van (27 500 EUR)
klasse 3 : 2 van (178 000 EUR)
of 3 van (110 000 EUR)
of 4 van (75 000 EUR)
of 5 van (55 000 EUR)
klasse 4 : 2 van (325 000 EUR)
of 3 van (200 000 EUR)
of 4 van (137 000 EUR)
of 5 van (100 000 EUR)
klasse 5 : 2 van (580 000 EUR)
of 3 van (360 000 EUR)
```

### contractor-recognition-royal-decree-1991 p-fa4d357d8a2faa7c77459706 (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
of 4 van (246 000 EUR)
of 5 van (179 000 EUR)
klasse 6 : 2 van (1 177 000 EUR)
of 3 van (725 000 EUR)
of 4 van (500 000 EUR)
of 5 van (365 000 EUR)
klasse 7 : 2 van (2 100 000 EUR)
of 3 van (1 300 000 EUR)
of 4 van (887 000 EUR)
of 5 van (645 000 EUR)
klasse 8 : 2 van (3 465 000 EUR)
of 3 van (2 150 000 EUR)
of 4 van (1 470 000 EUR)
of 5 van (1 070 000 EUR). <KB 2000-07-20/53, art. 29, 002; Inwerkingtreding : 01-01-2002>
Gaat het om erkenningen in een ondercategorie, dan worden de vermelde bedragen met 30 % verminderd.
2° het gemiddelde aantal werklieden en kaderleden gedurende drie semesters vrij te kiezen uit de vijf jaren onmiddellijk voorafgaand aan het semester waarin de aanvraag werd ingediend :
Werklieden Kaderleden
Type A Type B
Klasse 2 3 3 1
3 5 4 1
```

### contractor-recognition-royal-decree-1991 p-d749153910f0e92d4a2fbfba (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
4 8 5 1
5 13 8 2
6 23 12 5
7 44 23 9
8 83 44 15
Enkel de erkenningen in de hiernavolgende categorieën en ondercategorieën vallen onder type B :
- D 17;
- K 3;
- L, L 1 en L 2;
- M en M 1;
- P 2, P 3 en P 4;
- S, S 1, S 2, S 3 en S 4;
- T 3, T 4 en T 6.
Voor het bepalen van deze gemiddelden wordt rekening gehouden met het aantal werklieden en kaderleden tewerkgesteld door een tijdelijke vereniging, waaraan de aannemer deelneemt en dit in verhouding tot zijn deelneming.
§ 3. Voor de toepassing van dit besluit worden als kaderpersoneel beschouwd :
- de aannemer zelf voor de éénmanszaken, de afgevaardigde-bestuurder of de zaakvoerder voor de vennootschappen;
- de houders van een universitair diploma of van een diploma van het niet-universitair hoger onderwijs;
- de houders van een diploma van het technisch onderwijs - technische afdeling - met volledig leerplan (STO of A2) of van het onderwijs voor sociale promotie (STL of B1);
- de houders van een getuigschrift van ondernemersopleiding;
- de personen die gedurende ten minste tien jaar als meesterknecht werkzaam zijn geweest.
```

### contractor-recognition-royal-decree-1991 p-3d0487ab2ecf8a6a64e4081f (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
§ 4. Met werkman wordt gelijkgesteld :
1° de erkende leerlingen;
2° de zelfstandige helpers en de meewerkende vennoten;
3° de technische bedienden.
Personen tewerkgesteld in een deeltijds arbeidsstelsel worden naar rato van hun tewerkstelling meegerekend.
```

### contractor-recognition-royal-decree-1991 p-f41ecba157036ea9c8edd5b4 (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 12. In het geval van een erkenning in de categorieën U en V en de ondercategorie D 23 worden de criteria gesteld bij artikelen 10 en 11 inzake omzet, uitgevoerde werken en aantal werklieden - type B - en kaderleden met 30 % verminderd.
Gaat het om een erkenning in de ondercategorie D 23 dan worden tevens de criteria gesteld bij artikel 10 inzake eigen vermogen met 50 % verminderd.
```

### contractor-recognition-royal-decree-1991 p-c02e87bf7fdb50ac0f5d82e4 (context by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 13. Om de gelijkwaardigheid inzake de financiële en economische draagkracht en de technische bekwaamheid te beoordelen van de inschrijving op de officiële lijst van de erkende aannemers in een andere lid-Staat van de Europese Gemeenschappen wordt rekening gehouden met de criteria bepaald in de artikelen 10, 11 en 12.
```

### contractor-recognition-royal-decree-1991 p-dcc9521eb663f0e4faabe453 (cited by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 14. § 1. De voorlopige erkenning kan verkregen worden, overeenkomstig artikel 6, voor elke categorie of ondercategorie van activiteiten uitgeoefend sinds minder dan vijf jaar en waarvoor geen erkenning werd bekomen.
§ 2. Met de volgende criteria wordt rekening gehouden voor het bepalen van de klasse, de categorie en/of ondercategorie van de voorlopige erkenning :
1° het eigen vermogen en in geval van de herziening bedoeld in artikel 18 van de wet van 20 maart 1991 eveneens de solvabiliteitsratio;
2° het aantal werklieden, alsmede het aantal kaderleden, op het tijdstip van het onderzoek van de aanvraag.
§ 3. De voorlopige erkenning blijkt uit een bijzonder getuigschrift afgegeven door de Minister.
Dat getuigschrift vermeldt het nummer van inschrijving in een register met betrekking tot de klasse van voorlopige erkenning in een categorie of ondercategorie van werken, alsook de datum waarop de voorlopige erkenning verkregen werd en tot wanneer ze geldig is.
§ 4. Niemand kan gelijktijdig voorlopig erkend zijn in meer dan vijf categorieën of ondercategorieën.
§ 5. De klasseverhoging van een voorlopige erkenning kan ten vroegste ter gelegenheid van de eerste verlenging bekomen worden. De voorlopige erkenning kan slechts maximaal met één klasse worden verhoogd.
§ 6. De verlengingsaanvragen moeten uiterlijk drie maanden vóór de vervaldatum ingediend worden.
Behoudens in geval van herziening, klasseverhoging en uitbreiding gebeurt de verlenging zonder dat daartoe een volledig dossier moet worden ingediend.
De geldigheidsduur van elke verlenging, verkregen ingevolge een te laat ingediende aanvraag, zal worden beperkt tot het nog resterend aantal maanden te rekenen vanaf de vervaldatum van de te verlengen voorlopige erkenning.
HOOFDSTUK VI. - Overdracht van de erkenning.
```

### contractor-recognition-royal-decree-1991 p-2669377900c86bada6f13b69 (context by lk-d34bac4b-b743-4711-85e7-5a7f6b3d92f7)

```text
Art. 15. § 1. In de hiernavolgende gevallen kan, onverminderd de mogelijkheid tot herziening, de overdracht van de erkenning plaatsvinden :
1° Bij fusie waarbij het geheel van het activa- en passivavermogen van de erkende onderneming wordt ingebracht.
De overdracht kan in dit geval enkel plaatsvinden indien de verzoekende onderneming voldoet aan de criteria inzake eigenvermogen en solvabiliteitsratio;
2°
a) bij splitsing van een erkende onderneming met meerdere erkenningen, waarbij elk van de erkenningen slechts aan één van de nieuwe entiteiten wordt toegewezen;
b) bij omvorming van een eenmanszaak in een vennootschap of bij overname van een eenmanszaak door een andere eenmanszaak.
De overdracht kan in deze gevallen enkel plaatsvinden indien de verzoekende onderneming voldoet aan de criteria inzake eigen vermogen, solvabiliteitsratio en het aantal werklieden en kaderleden.
§ 2. In alle andere gevallen kan om aan de ter zake gestelde voorwaarden te voldoen gebruik gemaakt worden van de door de eertijds erkende onderneming gerealiseerde referenties inzake omzet, uitgevoerde werken en tewerkstelling op voorwaarde dat door de bevoegde personen van de overdragende onderneming definitief en zonder voorbehoud afstand wordt gedaan van de haar verleende erkenningen en de door haar gerealiseerde referenties.
De verzoekende onderneming dient te voldoen aan alle bij de artikelen 10 en 11 gestelde criteria.
HOOFDSTUK VII. - Sancties.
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

### dimona-royal-decree-2002-recopy-2026-12 p-b1ea77811d44c9e2c62c3f86 (context by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964, lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Artikel 5 bevat de gegevens die bijkomend moeten worden medegedeeld door de werkgevers die ressorteren onder het paritair comité voor het bouwbedrijf, waar het hun arbeiders betreft.
```

### dimona-royal-decree-2002-recopy-2026-12 p-56686a83a32a56b95e63cd88 (context by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964)

```text
Art. 12quater. <Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003> Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
```

### dimona-royal-decree-2002-recopy-2026-12 p-66c7682040fae864da1cabc1 (cited by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964)

```text
Art. 13. Dit besluit treedt in werking op 1 januari 2003, met uitzondering van artikel 3, § 1, 3° en 4°, welke bepalingen in werking treden op 1 januari 2003 en ophouden uitwerking te hebben op (1 januari 2005). <W 2004-06-23/47, art. 2, 004 ; Inwerkingtreding : 01-01-2004>
```

### dimona-royal-decree-2002-recopy-2026-12 p-31060e4fc903d2499f3e8644 (context by lk-058db9fe-0956-4c07-ac48-2d51d3fc5964)

```text
Art. 14. Onze Minister van Werkgelegenheid en Onze Minister van Sociale Zaken en Pensioenen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### dimona-royal-decree-2002-recopy-2026-12 p-259f507f60119ae7f872150c (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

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

### dimona-royal-decree-2002-recopy-2026-12 p-4bc846c9af1845cb1018ac01 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Artikel 6 stelt een set van gegevens vast die, samen met de basisgegevens, moeten worden medegedeeld door werkgevers uit de uitzendsector.
De gegevens opgesomd in artikel 7 moeten enkel worden opgegeven indien het een aangifte van een student betreft. De melding van het adres van de plaats van tewerkstelling laat toe dat een kopie van de arbeidsovereenkomst voor studenten niet langer moet worden opgestuurd naar de inspectiediensten.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e8ef23566071f98b5a8578c1 (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Artikel 8 stelt het principe vast dat de aangifte moet worden ingediend uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
De aangifte van een uitdiensttreding wordt beschreven in een volgende afdeling.
```

### dimona-royal-decree-2002-recopy-2026-12 p-65ade6229837ffa353b2111d (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 7/2. [1 Samen met de gegevens opgesomd in artikel 4, deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee, niet vroeger dan 15 dagen voor het begin van elk kwartaal:
1° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17, § 1, derde lid, van voormeld koninklijk besluit van 28 november 1969, waarop de werknemer zal worden tewerkgesteld;
2° de datum van indiensttreding en de datum van uitdiensttreding van de werknemer per kwartaal;
3° de aard van de gewerkte prestatie van de werknemer zoals bedoeld in artikel 17, § 1, eerste lid, 2°, of in het derde lid, 1° en 2°, van voormeld koninklijk besluit van 28 november 1969, volgens de door de Rijksdienst voor Sociale Zekerheid bepaalde modaliteiten.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002-recopy-2026-12 p-71dd376c2bb5f7468353ed45 (cited by lk-314efe34-7305-40a1-a776-a3e3875e9034)

```text
Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
Afdeling II. - Aangifte van uitdiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-bc2be6fcbda8be688d4cb848 (context by lk-314efe34-7305-40a1-a776-a3e3875e9034)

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

