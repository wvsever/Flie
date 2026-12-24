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
  "seconds": 11.1,
  "detail": "run by the remote factory executor at 20ee02a0698d842403edfbfb8eaebe507c23b270"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 20ee02a0698d842403edfbfb8eaebe507c23b270"
 }
]
```

## lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c

- inputSha256: `e3edb563a44b368fd34afcd44198a7da4ddfc217e19345f82ba06116bea80508`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-8cbac2e29f3698bfaeef673f (context), labour-act-1971/p-b58b64eeb717814fbde42e44 (cited), labour-act-1971/p-795b506a007f075e003e403d (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c","kind":"threshold","title":"Labour Act art. 21: each work period lasts at least three hours unless the King or a collective agreement provides otherwise","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-b58b64eeb717814fbde42e44","quote":"De duur van elke werkperiode mag niet korter zijn dan drie uren."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-b58b64eeb717814fbde42e44","quote":"Deze duur kan gewijzigd worden door de Koning of door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-b58b64eeb717814fbde42e44","quote":"kan de Koning voorwaarden stellen aan de verdeling van prestaties in verschillende werkperiodes tijdens eenzelfde dag."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-b58b64eeb717814fbde42e44","quote":"<W 1989-12-22/31, art. 189, 006; Inwerkingtreding : 09-01-1990>"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employers scheduling employees, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e5"]},"action":{"text":"Each work period must last at least three hours.","evidenceIds":["e1"]},"exceptions":[{"text":"The King or a collective agreement concluded under the Act of 5 December 1968 may change this duration; the King may set conditions for splitting work into several periods on the same day.","evidenceIds":["e2","e3"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 21 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e5","e13","e14"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e15","e16","e17"]}],"quantities":[{"text":"Minimum 3 hours per work period.","evidenceIds":["e1"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","In force in this wording since 9 January 1990 according to the Justel annotation. Part-time minimum rules elsewhere were not checked.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1990-01-09","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 21. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-251e81ce-8b55-458e-bb92-00471f68b53e

- inputSha256: `9506634380ba46f59409756178ada7c35d1542e0412aa66cf7dabf116a469c26`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-d30da88df3cd0277dbb441b3 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-b48bf6f85b557ca01570ac17 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-32b36fa593396f42b8bf341e (context), circular-2020-c-38-withholding-exemption-construction-teams/p-d0fe7b2ba960b90ab893cc41 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (context), itc-royal-decree-annex-iiiter-income-2026/p-46a8eda6f295537358608914 (context), itc-royal-decree-annex-iiiter-income-2026/p-1a304bfcedca2274bf8d636c (cited), itc-royal-decree-annex-iiiter-income-2026/p-b1b11550d7a851c63c68f4d2 (cited), itc-royal-decree-annex-iiiter-income-2026/p-c758c1a81aa0c8237f5b51fd (context), kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2/p-b9ddc3f78ce1c643153cad80 (context), kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2/p-55f322ab5f93bc0494595b75 (cited), kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2/p-1e5ecad694676ac0b849ae3d (context), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-251e81ce-8b55-458e-bb92-00471f68b53e","kind":"obligation","title":"Burden of proof and records for the construction team-work withholding exemption","actor":{"text":"Employer or temporary work agency claiming the exemption.","evidenceIds":["e1","e5"]},"action":{"text":"The employer or temporary work agency claiming the exemption bears the burden of proof of the factual elements giving rise to it (circular 2020/C/38, guidance). The team-work paragraph of art. 275/5 WIB 92 (§ 5) has no proof clause of its own beyond the agency clause (an agency is treated like the user undertaking only if it can prove that it meets all conditions of the article); § 6 leaves the formalities of the article to the King. For remuneration paid or granted from 1 April 2022 those formalities are in point V/3 of annex IIIter KB/WIB 92 (art. 95², § 4): the employer must keep a monthly nominative list per worker, and per site proof of the art. 30bis declaration, available to the administration (see the conditions). The proof clause of § 1 (shift work with shift premiums) is not applied to § 5 here; whether it reaches § 5 through the deeming provisions is not stated in § 5 itself.","evidenceIds":["e1","e5","e12","e14","e6","e11"]},"conditions":[{"text":"Per circular 2020/C/38 (guidance, not law), registration on the worksites (registratie op de werven) is one possible means of proof.","evidenceIds":["e1"]},{"text":"Context from circular 2020/C/38 (guidance, not law): the circular reproduces the proof clause of § 1 of art. 275/5 (the employer proves, on the occasion of the withholding tax return, that the workers did the work in the return period, the King setting the modalities). That is the § 1 clause on shift work, in a wording the current consolidated § 1 has replaced (it now also requires proof of shift premiums received); it is not stated as a rule of § 5.","evidenceIds":["e4"]},{"text":"Legislation (annex IIIter KB/WIB 92, point V/3, inserted by the royal decree of 19 May 2022): for each worker who did team work in immovable property on location, the employer must keep at the administration's disposal a nominative list per month with the full identity; the hours actually worked in such team work; where applicable the paid suspended hours in which the worker would have done such work; the total hours actually worked; the total paid suspended hours; the identification of the site or sites; the taxable remuneration under art. 31, second paragraph, 1° and 2°, excluding double holiday pay, end-of-year bonus and arrears; the withholding tax withheld; and the gross hourly wage before personal social security contribution.","evidenceIds":["e6","e7"]},{"text":"Legislation (same point V/3): for each site where the team work in immovable property is done, the employer keeps at the administration's disposal proof either that the work was declared to RSZ under art. 30bis of the Act of 27 June 1969 or that art. 30bis requires no declaration.","evidenceIds":["e8","e9","e10"]},{"text":"Legislation (art. 275/5, § 5): a recognised temporary work agency is treated like the user undertaking only on condition that it can prove that it meets all conditions of the article and, for remuneration of agency workers paid or granted from 1 October 2022, that it has obtained the user's agreement in the manner set by the King.","evidenceIds":["e12","e13"]},{"text":"Guidance only, and only for remuneration paid or granted before 1 April 2022 (before point V/3 existed): circular 2020/C/38 describes an optional ('kunnen') nominative list per employee with full identity and the period of the year in which team work was done; the administration may verify it and request supporting documents. From 1 April 2022 the monthly list of point V/3 is required instead (see the limitations).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Legislation: point V/3 of annex IIIter applies to remuneration paid or granted from 1 April 2022 (royal decree of 19 May 2022, art. 4), and its list is kept per month.","evidenceIds":["e6","e11"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","The circular does not state that worksite registration (for example Checkinatwork/CIAW presence registration) is required or sufficient; it calls it a possible means of proof. The KB/WIB 92 (art. 95² and annexes IIIbis and IIIter, where proof formalities are set) is not archived as an authentic consolidated text; art. 95² and annex IIIter are archived as FisconetPlus administrative publications (the annex IIIbis code list is reproduced in circular 2026/C/40; see the cross-check below); withholding-exemption-amendment-royal-decree-2024-12-20 (arts. 1 to 3: p-937f57b53049c12c6c380756, p-2a18768ecc7480fcd23b5f2e, p-b3345a16e9a0b9bd58730c9c) amends only entries for §§ 1/1 and 3/1, overtime and natural disasters, not § 5.","The nominative list is described as optional ('kunnen'); data in such a list is personal data and must be limited to what is needed (see privacy register). Flie must not claim its records prove entitlement.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59) has no proof clause of its own except that agencies must prove they meet all conditions; § 6 leaves the formalities to the King (p-5df3128b5bbbadbb8420ed5f). overtime-withholding-royal-decree-2026-07-22 amends art. 95² and annex IIIbis of the KB/WIB 92 only for overtime and seasonal fruit and vegetable work (arts. 1 and 3, p-de2c815ea5778b759e45521d, p-04d36f9705bd1ab1fca0244d), not for § 5; its report to the King cites a royal decree of 16 September 2024 on how agencies prove the user's agreement under art. 275/5 (p-6badeb4bff1d7ded2fefee5c); that decree is described below.","Cross-check 2026-12-08: circular-2026-c-40-overtime-road-rail-works (FOD Financiën, 16 March 2026, guidance, not law) para. 60 reproduces the coordinated annex IIIbis KB/WIB 92 as amended by the royal decree of 20 December 2024 (p-5d29ce4be3b072cfdd13b7d6), whose code list includes '57 ploegenarbeid werken in onroerende staat (Art. 2755, § 5, WIB 92)' next to codes 06, 53, 63, 74 and 75 for the other art. 275/5 exemptions (p-6834a826670c0ed95d380228). The special rules reproduced with that annex concern only the overtime codes (p-5adc2d9a0d53cde05d68883c); no proof formality for § 5 appears in it. The formalities for § 5 are in annex IIIter, point V/3 (see the conditions). belcotax-on-web-brochure-income-2026 (guidance) has no entry on the team-work exemption (searches for 'ploeg', 'onroerende staat', '275/5'). Current force not certified.","Cross-check 2026-12-08 (guidance, not law): fin-overtime-immovable-works-page requires, for the overtime exemption only, a nominative list (identity, overtime hours, calculation base, period) and, for the 50 extra hours, proof that an electronic attendance registration system was used on the sites and in the period concerned (p-fa9de019f89d3f1fb77d21ee); it does not mention team work, so it does not make attendance registration a condition or proof for § 5. Contradiction: the same page says attendance registration is mandatory on sites with works from EUR 800,000 excluding VAT (p-b992be0994d592688fa8c107), whereas beswic-check-out-at-work-2026-10-09 (guidance, p-2dba88609328825894a05e79) states that the EUR 800,000 threshold applied from 1 April 2014 to 29 February 2016 and was lowered to EUR 500,000 from 1 March 2016; the FIN page is outdated on this point, and neither guidance settles the statutory threshold.","Cross-check 2026-12-09: the agency proof condition noted above comes from labour-charges-reduction-act-2022-03-28 (Act of 28 March 2022 lowering charges on labour, archived Justel text) art. 10, 8° (p-8ee59ea2849ecd2a10535bf0), applicable to remuneration paid or granted from 1 April 2022 (art. 11, p-2f063f58156e46bcdaf8b45b), with the user's-agreement condition for agency workers' remuneration from 1 October 2022. For §§ 1 and 2 the same act requires the employer to prove, with its withholding tax return, that the workers concerned did shift or night work and received the premiums, with the King to set the details (art. 10, 1° and 2°, p-943f579cb25197a054d3a7a0, p-8ee59ea2849ecd2a10535bf0); it adds no such clause to § 5. Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09: the royal decree of 16 September 2024 is archived as agency-agreement-team-work-royal-decree-2024-09-16 (Justel text; published 23 September 2024, p-4a6f1f98a93ea61d9f329ce0). Its art. 2 (p-891e7b192044f67c52e647e4) inserts art. 954/2 KB/WIB 92: a recognised temporary work agency placing agency workers with an undertaking within art. 275/5, § 5, that has them do team works in immovable property on location shows, for the work they do, that it has obtained that undertaking's agreement to apply the exemption. The agency and the user conclude a written agreement, or clauses in their commercial agreement, setting the procedure; it must at least provide that the agency applies the exemption only for work for which the user, after the work, has drawn up a declaration stating unambiguously that the agency worker actually did team works in immovable property on location and confirming that the user can prove the conditions are met; how the agency can show the tax administration in writing that the declaration exists and when it was made; the user's cooperation in providing proof; and the user's liability to the agency for damage where it declared such work but does not prove it. If the administration finds the procedure is not actually applied, the agreement is deemed not obtained. Art. 3 (p-572a05b3e164d7fb6793e897) adds to annex IIIter KB/WIB 92 that an agency keeps the agreement and the declarations available to the administration. Art. 4 (p-3058c4c742a1c9db7fdc8eda) applies arts. 2 and 3 to remuneration paid or granted from 1 January 2025 (art. 1, which amends art. 95² KB/WIB 92, applies from 1 April 2022: its points a) to d) correct the Dutch text only, replacing 'vakantiegeld' by 'dubbel vakantiegeld' in § 3, first paragraph, c), 7° to 7°/3; its point e), p-6fe2a00225364278eca4cabd, is not limited to the Dutch text and makes the exclusions in 7°/4, the return item for § 5, premiums, double holiday pay, the end-of-year bonus and arrears). Flie could at most prepare such a post-work declaration for the user company to review; it must not issue it as proof. Current force not certified.","Cross-check 2026-12-09 (new text): art. 95² KB/WIB 92 is now archived in its first form (royal decree of 22 August 2006, kb-wib-92-amendment-royal-decree-2006-08-22, art. 2; p-b99e8f917fc38605f4d2fff3, p-14819a1ffb608d41d127c5c6). Its § 4 requires the debtors of § 1, then including art. 275/5 undertakings with shift or night work, to follow 'ter staving van hun aangiften' the modalities of annex IIIter, which art. 4 of the same decree adds (p-e4d210b7e97219b9d7ff6bf8). Part V of that annex, for those undertakings, requires a nominative list kept at the administration's disposal with, for each employee, the full identity, 'het aantal uren overwerk, de berekeningsgrondslag van de overwerktoeslag en de periode', wording that repeats part I on overtime and does not fit shift work; how it reads for construction team work is not shown. This 2006 text predates the team-work paragraph of 2018. The current texts are archived as FisconetPlus administrative publications, not as authentic consolidated texts: itc-royal-decree-art-95-2-income-2026 (§ 4, p-d6d86681e09a0b7a847709bd, requires the debtors of § 1 to follow the modalities of annex IIIter) and itc-royal-decree-annex-iiiter-income-2026 (point V/3 for construction team work, p-1a304bfcedca2274bf8d636c, p-b1b11550d7a851c63c68f4d2). Current force not certified.","Contradiction (guidance against law; new text): the conditions above, taken from circular 2020/C/38, say the employer 'may' keep a nominative list with identity and period. Annex IIIter KB/WIB 92 in its version for income 2026 (itc-royal-decree-annex-iiiter-income-2026, FisconetPlus administrative publication), point V/3, applying art. 95², § 4, says the employers of art. 95², § 1, third paragraph, 5°, e) 'moeten een nominatieve lijst ter beschikking van de administratie houden met daarin per maand', for each worker who did team work in immovable property on site: the full identity; the hours actually worked in such team work; where applicable the hours of suspension with continued pay in which the worker would, under his work schedule, have done such work; the total hours actually worked; the total suspended hours with continued pay; the site or sites; the taxable remuneration under art. 31 excluding double holiday pay, end-of-year bonus and arrears; the tax withheld; and the gross hourly wage before personal social security contribution (p-1a304bfcedca2274bf8d636c, p-b1b11550d7a851c63c68f4d2). For each site they must also keep proof that it was declared to RSZ under art. 30bis of the Act of 27 June 1969, or that art. 30bis requires no declaration (p-b1b11550d7a851c63c68f4d2). The royal decree governs: the list is required, not optional. This supersedes the 2006 annex IIIter wording noted above for team work. Flie's records could feed such a list but must not be presented as proof of entitlement. Current force not certified.","Cross-check 2026-12-09 (amending decree now archived as a Justel text): point V/3 of annex IIIter, with the required monthly nominative list, was inserted by kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 art. 3 (p-c518f90fca711a7b6ff23143) for pay from 1 April 2022 (art. 4, p-55f322ab5f93bc0494595b75). The historical versions of annex IIIter (itc-royal-decree-annex-iiiter-historical, FisconetPlus) show no point for construction team work before that date, so from 2018 to 31 March 2022 no royal decree set a proof list for it and the circulars' optional list stood alone. Current force not certified.","LR5 improvement 2026-12-10: the action no longer applies the § 1 proof clause (shift work with shift premiums, quoted from the circular's reproduction of § 1 in e4) to the team-work paragraph; § 5 has only the agency proof clause and § 6 delegates the formalities to the King, so the statutory basis is now cited from the income 2026 consolidation of art. 275/5 (FisconetPlus, administrative publication, current force not certified). The annex IIIter V/3 monthly list and the per-site art. 30bis proof are conditions with evidence, applicable from 1 April 2022; the circular's optional list is kept only as guidance for earlier remuneration; the circular's burden-of-proof sentence and its worksite-registration sentence are labelled guidance. Evidence e4 (the circular's § 1 clause) is now cited only as labelled context in a condition, not as the basis of the action. Whether the § 1 proof clause reaches § 5 through the deeming provisions of § 5 is not settled by the archived texts and stays unknown. Not split: the agency agreement and post-work declaration (art. 95²/2 KB/WIB 92, from 1 January 2025) stay described in the limitations only."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b48bf6f85b557ca01570ac17","quote":"De werkgever of het uitzendkantoor moet het bewijs kunnen leveren van de feitelijke elementen die aanleiding geven voor de vrijstelling. Registratie op de werven is daarbij een mogelijk bewijsmiddel."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b48bf6f85b557ca01570ac17","quote":"De werkgever en het uitzendkantoor kunnen ook een nominatieve lijst ter beschikking van de administratie houden met daarin, voor elke werknemer, de volledige identiteit en de periode van het jaar gedurende dewelke die werknemer ploegenarbeid heeft verricht."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b48bf6f85b557ca01570ac17","quote":"De administratie kan steeds de juistheid van de gegevens vermeld in dit document nagaan en daartoe de nodige bewijsstukken opvragen en onderzoeken."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-6490e9c4b767e939e1318d64","quote":"moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling voorzien in dit artikel wordt gevraagd ploegenarbeid hebben verricht tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b48bf6f85b557ca01570ac17","quote":"draagt de bewijslast ervan."},{"id":"e6","sourceId":"itc-royal-decree-annex-iiiter-income-2026","passageId":"p-1a304bfcedca2274bf8d636c","quote":"Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin per maand, voor elke werknemer die in ploegverband werken in onroerende staat op locatie heeft verricht:"},{"id":"e7","sourceId":"itc-royal-decree-annex-iiiter-income-2026","passageId":"p-1a304bfcedca2274bf8d636c","quote":"het aantal effectief gepresteerde arbeidsuren waarin in ploegverband werken in onroerende staat op locatie werden verricht"},{"id":"e8","sourceId":"itc-royal-decree-annex-iiiter-income-2026","passageId":"p-b1b11550d7a851c63c68f4d2","quote":"Deze schuldenaars houden voor elke locatie waar in ploegverband de werken in onroerende staat worden verricht, het bewijs ter beschikking van de administratie dat:"},{"id":"e9","sourceId":"itc-royal-decree-annex-iiiter-income-2026","passageId":"p-b1b11550d7a851c63c68f4d2","quote":"ofwel de aanmelding bij de Rijksdienst van Sociale Zekerheid werd gedaan overeenkomstig artikel 30bis van de wet van 27 juni 1969"},{"id":"e10","sourceId":"itc-royal-decree-annex-iiiter-income-2026","passageId":"p-b1b11550d7a851c63c68f4d2","quote":"ofwel artikel 30bis van de voormelde wet van 27 juni 1969 geen aanmelding vereist."},{"id":"e11","sourceId":"kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2","passageId":"p-55f322ab5f93bc0494595b75","quote":"zijn van toepassing op de vanaf 1 april 2022 betaalde of toegekende bezoldigingen"},{"id":"e12","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen"},{"id":"e13","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld"},{"id":"e14","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-5df3128b5bbbadbb8420ed5f","quote":"De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel."}]}
```

## lk-2fcf194e-7b2d-4078-b3b5-d2e88fc6be19

- inputSha256: `feac6066d5aee3df90880b6265bca63c911c1d7a35d10719fede0e3bcb44b584`
- dependencyDigests: `{}`
- passages: joint-subcommittees-royal-decree-1985-03-13/p-bb3918a86ed5971323250df1 (context), joint-subcommittees-royal-decree-1985-03-13/p-9972530511d59e4ff1b0966e (cited), joint-subcommittees-royal-decree-1985-03-13/p-8965a4b8e62645e9a98440ca (context), joint-subcommittees-royal-decree-1985-03-13/p-e367f87c55232d5dc054bf74 (context), joint-subcommittees-royal-decree-1985-03-13/p-ce33cd4db86655bbf47faecd (cited), joint-subcommittees-royal-decree-1985-03-13/p-2021504232c8b42fe26d2d76 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2fcf194e-7b2d-4078-b3b5-d2e88fc6be19","kind":"definition","title":"Joint sub-committee for precious metals: manual workers of undertakings mainly making, repairing or trading watches, jewellery and gold- and silverwork, not under the metal-construction committee (royal decree of 13 March 1985, art. 1, 3)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers."},{"id":"e2","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-ce33cd4db86655bbf47faecd","quote":"Inwerkingtreding : 26 april 1985"},{"id":"e3","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"3. Paritair Subcomité voor de edele metalen, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, zich hoofdzakelijk bezighouden met :"},{"id":"e4","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"a) de fabricage van en de herstelling, onderhoud en/of handel (invoer, uitvoer, groot- en/of kleinhandel) van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;"},{"id":"e5","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"b) het vergulden, verzilveren, rhodiëren van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;"},{"id":"e6","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"c) het polijsten van horlogerieartikelen, juwelen, goud- en/of zilverwerk;"},{"id":"e7","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"d) de fabricage en de herstelling van de medailles in alle metalen;"},{"id":"e8","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"e) het graveren op edele metalen;"},{"id":"e9","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"f) het zetten van edelstenen."}],"actor":{"text":"Joint Sub-committee for precious metals (Paritair Subcomité voor de edele metalen), set up by art. 1, 3 of the royal decree of 13 March 1985.","evidenceIds":["e3"]},"action":{"text":"Is competent for manual workers and their employers in undertakings that mainly carry out: a) manufacture, repair, maintenance and/or trade (import, export, wholesale and/or retail) of all watch articles, jewellery and gold- and/or silverwork; b) gilding, silvering and rhodium-plating of them; c) polishing them; d) manufacture and repair of medals in all metals; e) engraving on precious metals; f) setting precious stones.","evidenceIds":["e1","e3","e4","e5","e6","e7","e8","e9"]},"exceptions":[{"text":"Excluded: undertakings under the Joint Committee for metal, machine and electrical construction.","evidenceIds":["e3"]}],"limitations":["Research package rq-10b7fb97448270846311042ef37c0929; reading of the royal decree of 13 March 1985 setting up joint sub-committees for sectors related to metal, machine and electrical construction (Gazette 16 April 1985, numac 1985012194), Justel consolidated text updated to 13 December 2012.","Archived metadata: entry into force 26 April 1985; the latest amendment included in art. 1 is in force since 23 December 2012 (royal decree of 24 October 2012, art. 1). The list of amendments on the archived page also names a royal decree of 18 April 2023 (published 11 May 2023), but only for art. 2 (number of members). Other amendments or a repeal after the archived consolidation of 13 December 2012 are not verified; current applicability is unverified. Sub-committee numbers (such as 149.0x) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For this sub-committee the text looks at what the undertaking mainly does ('hoofdzakelijk') and at the worker category, which this text alone cannot establish for a given company; other scope decrees can use another test.","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","In the archived consolidation item 3 (precious metals) has no logistics-exclusion paragraph: the 2012 sentence follows items 1, 2 and 4 only. It therefore does not apply to this sub-committee according to the archived text.","Relevance to construction: none known; the record is kept for completeness of the art. 1 scope boundaries, and because the metal-trade sub-committee's point a) yields to this sub-committee.","LR5 improvement 2026-12-11: split from the compound record lk-5e6669cd-b650-4be2-8067-ff4f866660c9, which defined three sub-committees with different scopes and exclusions in one proposition and stated none of their exclusions. This record is based on the same archived consolidated art. 1; the original keeps its text, evidence and history.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from joint-subcommittees-royal-decree-1985-03-13 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"1985-04-26","evidenceIds":["e2"],"note":"Entry into force of the royal decree of 13 March 1985 according to the archived Justel metadata."},"applicationUntil":{"status":"UNKNOWN","note":"The archived consolidation (updated to 13 December 2012) shows no end date; later amendments or repeal were not verified."},"verifiedOn":"2026-12-11"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5e6669cd-b650-4be2-8067-ff4f866660c9","evidenceIds":["e3"],"note":"Atomic successor: the precious-metals sub-committee (art. 1, 3), with its committee exclusion."}]}
```

## lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63

- inputSha256: `4d8aae7c6546a1ebdac32fc9b6c7a0e91469b2b74c870cbd8b55f648194ebc35`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-2d49c0ced609616351d8ab96 (context), fps-employment-posting-sheet-pc124-fr/p-dc807e46c9af2adbd467f22a (cited), fps-employment-posting-sheet-pc124-fr/p-e72561bcb6bb98560d00da61 (context), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), fps-employment-posting-sheet-pc124-en/p-28515294c67895ae608f94b3 (cited), fps-employment-posting-sheet-pc124-en/p-da8e1e632877f43541dca2b3 (context), pc124-stamps-cao-binding-2014-04-28/p-f9b1e9865fdddb8948c9df9f (context), pc124-stamps-cao-binding-2014-04-28/p-31707deff862c801a993673a (cited), pc124-stamps-cao-binding-2014-04-28/p-cbbfd004b1bb9fd6d0c72915 (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (cited), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (context), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63","kind":"definition","title":"PC 124 fidelity stamps CLA also covers temporary agency workers and their agencies, but not student contracts","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dc807e46c9af2adbd467f22a","quote":"Article 1er. § 1. La présente convention s'applique également aux intérimaires occupés chez une"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dc807e46c9af2adbd467f22a","quote":"La présente convention collective de travail ne s'applique pas aux occupations des personnes avec un"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-28515294c67895ae608f94b3","quote":"Article 1. § 1. This CLA also applies to temporary workers employed by a company referred to in"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-28515294c67895ae608f94b3","quote":"This CLA is not applicable to people employed with a student employment contract."},{"id":"e5","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-31707deff862c801a993673a","quote":"is deze overeenkomst eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt."},{"id":"e6","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-31707deff862c801a993673a","quote":"Deze collectieve arbeidsovereenkomst is niet van toepassing op de tewerkstellingen van personen met een arbeidsovereenkomst voor studenten, bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten."},{"id":"e7","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-3225c4af9b6ef6a930554311","quote":"28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e8","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e9","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Temporary work agencies supplying temporary workers to a PC 124 company.","evidenceIds":["e1","e3","e5"]},"action":{"text":"The fidelity stamps CLA applies to these temporary workers and agencies (with reference to article 12 of the Act of 24 July 1987 on temporary work).","evidenceIds":["e1","e3","e5"]},"exceptions":[{"text":"Not applicable to persons employed under a student employment contract (Title VII of the Act of 3 July 1978).","evidenceIds":["e2","e4","e6"]}],"timing":[{"text":"The stamps agreement of 12 September 2013 (117345/CO/124) is in force from 1 September 2013 and was made generally binding by the royal decree of 28 April 2014 (Belgian Official Gazette of 19 August 2014). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 September 2013.","evidenceIds":["e7","e8","e9","e10","e11"]}],"limitations":["Research package rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-28515294c67895ae608f94b3.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. The agreement text and the royal decrees that make it generally binding are archived separately (see the next limitation); amendments after 2019 were not checked.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. Both royal decrees that make these agreements generally binding are archived with the agreement text annexed: pc124-stamps-cao-binding-2014-04-28 (royal decree of 28 April 2014, Belgian Official Gazette of 19 August 2014) and pc124-stamps-cao-binding-2019-06-23 (royal decree of 23 June 2019, Belgian Official Gazette of 11 July 2019). The 2019 agreement replaces art. 1 § 2 and adds § 3; it leaves art. 1 § 1 unchanged. The collecting body of article 6 is OPOC/PDOK (Employers' Office for the Organisation and Control of Welfare Schemes).","EN passage p-28515294c67895ae608f94b3 is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","The cited article 1 § 1 only sets the personal scope of the fidelity stamps CLA (agency workers and their agencies in, student contracts out); the duties themselves are in other articles (contributions in arts. 2 to 4, guidelines in art. 24)."]}
```

## lk-65c5f8f4-794e-4220-9107-dac8a2359c7a

- inputSha256: `f81b413ffb6344a599798d683aa574c341a9530c525f6dfc9a994641f7905664`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-b9d640f55054b301b5e76874 (context), chamber-55-3697-016/p-af5fdb0a955d94ef30d35da1 (cited), chamber-55-3697-016/p-16253c699255eddc68a4c181 (cited), chamber-55-3697-016/p-5419ff4cef55daf78b2792d0 (context), social-security-act-1969/p-8e5ec0f9518e38143ae735d1 (context), social-security-act-1969/p-cef6b972d7891dd06e51c068 (cited), social-security-act-1969/p-50a41960f35e6899e3c677ae (context), programme-act-2023-12-22/p-371b5fc77e4a2bd7f7a81aac (context), programme-act-2023-12-22/p-843b3760ad13883a48fe707d (cited), programme-act-2023-12-22/p-8ecce75751d4aefe459ed648 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-65c5f8f4-794e-4220-9107-dac8a2359c7a","kind":"deadline","title":"Art. 21/1 of the Act of 27 June 1969 (bill text DOC 55 3697/016, in force since 1 January 2024) requires employers of flexi-job workers to declare flexi-wage and performance data to RSZ electronically by the fifth day after payroll","actor":{"text":"Employer that employs flexi-job workers (article 21/1 of the law of 27 June 1969, inserted by article 189 of the Programme Act of 22 December 2023).","evidenceIds":["e1","e8","e12"]},"action":{"text":"Declare the flexi-wage and performance data to RSZ/ONSS by an electronic technique approved by RSZ/ONSS; the data are the same as those already declared under article 21 of the 1969 law for flexi-job workers.","evidenceIds":["e1","e2","e3","e5","e8","e9"]},"conditions":[{"text":"Stated purpose: enabling RSZ/ONSS to inform workers in time that they may exceed the fiscal ceiling of article 38, paragraph 1, first subparagraph, 29°, of the Income Tax Code 1992.","evidenceIds":["e6","e7","e10"]}],"timing":[{"text":"Within a period set by the King, and at the latest on the 5th day after the wage calculation and the drawing-up of the pay slips.","evidenceIds":["e4","e6","e8","e10"]},{"text":"In force since 1 January 2024.","evidenceIds":["e11"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Sources: DOC 55 3697/016, the draft Programme Act text (2023-2024 session), which is preparatory works, not the act itself, and art. 21/1 as adopted: art. 189 of the Programme Act of 22 December 2023 (programme-act-2023-12-22, Justel Dutch text updated to 2 July 2026, p-843b3760ad13883a48fe707d) inserts it with the bill's wording, and social-security-act-1969 (Justel, text updated to 2 July 2026) shows it in force from 1 January 2024 (p-cef6b972d7891dd06e51c068). The Dutch first paragraph lacks the verb for 'declare' ('moeten flexiloon en -prestatiegegevens ... aan de Rijksdienst voor Sociale Zekerheid'); the French bill text reads 'doivent déclarer'. The same rule is recorded with its scope in lk-6c692831-196c-4578-9d02-624ca5cb7e9e. Current force not certified.","The royal decree setting the period and RSZ/ONSS technical instructions are not archived (rsz-royal-decree-1969, text updated to 17 July 2026, has no provision on art. 21/1 found by search for 'flexi'). The consolidated art. 21 (p-8e5ec0f9518e38143ae735d1) does not itself state who may access the data or how long they are kept. Programme Act 2026 art. 117 (p-5c6f053bec85a30b5db47659) extends the art. 29 indemnity for late, incomplete or incorrect declarations to art. 21/1 from 1 January 2028. The fiscal ceiling the notice serves was replaced from income year 2025 by a base amount of EUR 8,955 (act-2025-12-18-various-tax art. 19, p-081511def08cdb6181f992cf); art. 20 (p-1897fb7225dae23012c15fda) removes the provision from the list of non-indexed amounts in art. 178, § 5, 1°, so that amount is indexed (see the lines on indexation below and the flexi-job cap proposition lk-f492871d-6a9e-4376-95d2-131ee1a3cf58). Relevant to Flie only where a company actually uses flexi-job workers and Flie hands performance data to the payroll provider; Flie should not file this declaration itself.","Cross-check 2026-12-08: flexi-job-act-2015-11-16 (text updated to 2 July 2026) art. 24 (p-9b96ff2f69c83fbd92f7cd9d) requires an employer using flexi-job workers to use a system, electronic from 1 July 2026 (Act of 28 June 2026 art. 9, now archived as flexi-job-amendment-act-2026-06-28, p-6d2112dcc789f5ca8c86a697), that records the exact start and end time of each flexi-job worker's work; registration under art. 28/10, § 2, of the royal decree of 16 May 2003 or devices under art. 164 of the Programme Act of 22 December 1989 replace it, and art. 25 presumes full-time work for the quarter when a worker is found without such registration. PC 124 is within the flexi-job scope from 1 July 2026 on the archived texts (flexi-job-scope-royal-decree-2026-08-30 art. 1, p-00a79072881f01be5483358c), although the PC 124 agreement of 15 October 2026 excludes flexi-job work as a manual worker only for work to realise the structure on a temporary or mobile site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training, except for pensioners meeting the basic safety training conditions; flexi-job contracts for all other activities remain possible (pc124-cao-2026-10-15-flexi-jobs arts. 3 and 4, p-6f96d149865dec9f0607a729, p-7298866a6eadbe7abb337dc1, p-fd31282f00801ccb013ac038, p-8b0f6ed37977fcfbed76c1f2, p-d4e3db47c08c1d863046aa36). Whether that agreement has been made generally binding was not verified. Flie time records could support this registration only if the company decides so; Flie must not claim compliance. Current force not certified.","Cross-check 2026-12-08 (guidance, not law): fod-waso-flexi-job-contract confirms that a system recording all of the flexi-job worker's work must apply (p-b8f789237b07cf1cb8cb899f), that the framework agreement must be in writing before the first employment and the framework agreement and flexi-job contracts must be kept at the flexi-job worker's place of work (p-86dc2c61b0175bf32a27557a, p-744127048429e5d3882dfe63), and that employer and employee representatives must consult on the use of flexi-jobs in each calendar year in which flexi-job workers are employed (p-2cc5272b9ff268cbc6a4e355). Neither this page nor rsz-dmfa-flexi-scope (archived scope chapter only) describes the art. 21/1 declaration or its deadline. rsz-dmfa-flexi-scope (p-370723642dec6a3e1d4aba54) does not list PC 124 among the opt-outs. Current force not certified.","Cross-check 2026-12-08 (parliamentary procedure page, not law): chamber-dossier-56k1526-flexi-jobs-act-2026 records the government bill on various flexi-job provisions as Chamber document 56K1526/001, filed 8 May 2026 under the art. 74 unicameral procedure (p-278dc5ace3cc1fd22fd571e4), urgency granted 13 May 2026 and adopted in plenary on 18 June 2026 (p-368910e35beffac6bab3f6af; adopted text 56K1526/009, p-307e6574642d962e9335739c), with the law dated 28 June 2026 and published in the Belgian Official Gazette of 2 July 2026, no. 144 (p-278dc5ace3cc1fd22fd571e4). This matches the archived Justel header of flexi-job-amendment-act-2026-06-28 (publication 2 July 2026, entry into force 1 July 2026, p-340eec42def611541c272f09). Current force not certified.","Cross-check 2026-12-08 (administrative notice, not law): fisconet-automatic-indexation-aj-2027 (FOD Financiën notice on the automatic indexation for assessment year 2027, dated 3 August 2026 and updated to the Act of 15 July 2026; administrative notice, not law) lists the flexi-job exemption of art. 38, § 1, first paragraph, 29° among the indexed amounts, base amount 8,955, indexed amount 18,440 for income 2026 (p-12bb1b8457a9f93db05595e8; coefficient 2.0592 of art. 178, §§ 1 and 3, first paragraph, 2°, p-da55484ddce13cfa3e2739a8), so the fiscal ceiling the notice serves is indexed and is EUR 18,440 for income 2026; see lk-f492871d-6a9e-4376-95d2-131ee1a3cf58. Flie does not compute income tax.","Cross-check 2026-12-09 on the indexation of the EUR 8,955 ceiling: income-tax-code-art-178-income-2025 and income-tax-code-art-178-income-2026 (FisconetPlus) § 5 lists the amounts that are not indexed and, from income year 2025, names under 1° only art. 38/1, not art. 38, § 1, first paragraph, 29° (p-816dcd5123d3a79204813064, p-67579f9422672bf94956a2a7, p-faf6f1279214b5faf0036e39), so the ceiling is indexed under § 1; fisconet-automatic-indexation-aj-2026 (administrative notice, not law) gives EUR 18,000 for income 2025 (p-8a29e578759fe9b9f38cadd1), next to the EUR 18,440 for income 2026 above. See lk-f492871d-6a9e-4376-95d2-131ee1a3cf58. Flie does not compute income tax.","Cross-check 2026-12-09 (explanatory memorandum and committee report, not law; chamber-doc-56-1526-001-flexi-job-bill p-8abefe9312ef777b3a22b9d1; -003-flexi-job-report p-1b9a8609c663a7971fe215c2, p-bcee30e4a020a50ec2b78178): the bill's art. 9 is art. 9 of the Act of 28 June 2026, and the memorandum calls the word 'elektronisch' in art. 24 of the 2015 Act a clarification. In committee the minister listed the options shown on the RSZ website: a registered cash register (horeca), the alternative attendance registration system as a complement to Dimona, the time registration system used for part-time work, a daily Dimona stating start and end time, which he says suffices, and a digital tachograph (bus and coach). He added that the general working-time registration the government has decided on will also apply to flexi-jobs; the report gives its start as '1 januari 2026 of 1 april 2026', dates already past when the report was made, so that date is not relied on. This is a minister's statement, not law, and names no construction-specific system; whether Checkinatwork or a company's own time records meet art. 24 is unsettled. The Chamber documents do not discuss the art. 21/1 declaration. Flie must not claim compliance. Current force not certified.","Cross-check 2026-12-10 (Chamber documents, not law, and the French Justel text): chamber-doc-56-1526-008-flexi-job-plenary-amendment holds plenary amendments nos. 5 to 13 (e.g. no. 5 on art. 7, passage p-2c66aab763b6653acfce34c7), and chamber-doc-56-1526-009-flexi-job-text-plenary (passage p-0e1ad64bc585d4ec8cc1dd22) states that the text adopted by the plenary on 18 June 2026 'is dezelfde als de artikelen aangenomen in eerste lezing door de commissie (DOC 56 1526/004)', so none of those amendments changed the adopted text (an inference: 009 does not mention the amendments). This agrees with the 2026-12-09 line above, which found art. 9 of the bill to be art. 9 of the Act of 28 June 2026; the comparison of the Dutch text of 004 with the Act is recorded in lk-da1ed738-1dc5-438b-9676-17b76ec29844, not in this file. The French text of the Act (flexi-job-amendment-act-2026-06-28-fr) has the same art. 9 ('électronique', passage p-210a60781a586bdcc912e095), art. 14 ('sur la base trimestrielle', passage p-d273d0aadd11f816970ce730) and art. 17 (in force on 1 July 2026, passage p-4a7a012a6f054270c79469b0). Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-af5fdb0a955d94ef30d35da1","quote":"sociale doivent déclarer auprès de l’Office national de"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-af5fdb0a955d94ef30d35da1","quote":"moyen d’un procédé électronique approuvé par l’Office,"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-af5fdb0a955d94ef30d35da1","quote":"sécurité sociale, le flexisalaire et les données concernant"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-af5fdb0a955d94ef30d35da1","quote":"dans un délai déterminé par le Roi."},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-af5fdb0a955d94ef30d35da1","quote":"Les données visées au paragraphe 1er sont les mêmes"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-16253c699255eddc68a4c181","quote":"au plus tard le 5e jour qui suit le calcul des salaires et"},{"id":"e7","sourceId":"chamber-55-3697-016","passageId":"p-16253c699255eddc68a4c181","quote":"plafond fiscal visé à l’article 38, § 1er, alinéa 1er, 29°, du"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-cef6b972d7891dd06e51c068","quote":"Werkgevers die flexijobwerknemers, zoals bedoeld in artikel 3,3° van de wet van 16 november 2015 houdende diverse bepalingen in sociale zaken tewerkstellen, moeten flexiloon en -prestatiegegevens, bedoeld in artikel 3, 2°, van dezelfde wet, aan de Rijksdienst voor Sociale Zekerheid, door middel van een door deze Rijksdienst goedgekeurde elektronische techniek, binnen een door de Koning bepaalde termijn."},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-cef6b972d7891dd06e51c068","quote":"De gegevens bedoeld in het eerste lid betreffen dezelfde gegevens die reeds in het kader van artikel 21 van deze wet worden aangegeven voor de flexi-jobwerknemers"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-cef6b972d7891dd06e51c068","quote":"De gegevens zullen uiterlijk de 5e dag die volgt op de loonberekeningen en de opmaak van de weddefiches moeten worden doorgestuurd door de werkgever, om de Rijksdienst voor sociale zekerheid toe te staan de werknemers tijdig op de hoogte te brengen van de eventuele overschrijding van het fiscale plafond bedoeld in artikel 38, § 1, eerste lid, 29°, van het Wetboek van de inkomstenbelastingen 1992."},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-cef6b972d7891dd06e51c068","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 189, 090; Inwerkingtreding : 01-01-2024>"},{"id":"e12","sourceId":"programme-act-2023-12-22","passageId":"p-843b3760ad13883a48fe707d","quote":"wordt een artikel 21/1 ingevoegd, luidende:"}]}
```

## lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8

- inputSha256: `1e32bc4446a629db15240a9e3b57d163b22942cebb56f2e73b3064ddf68e9025`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), labour-act-1971/p-c3741880a08baa1469c4a2ee (cited), labour-act-1971/p-1e130b79a7a83599013f3b5a (cited), labour-act-1971/p-ee216fdfa4c29a5937de6588 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8","kind":"exception","title":"Labour Act art. 20ter: flexible hours (glijdend uurrooster) by collective agreement or work rules: core and flexible time, max 9 h a day and 45 h a week, carry-over max 12 h","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"of het arbeidsreglement kan de invoering toelaten van een glijdend uurrooster dat de overschrijding van de bij artikel 19 vastgestelde grenzen toestaat."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"Het glijdend uurrooster bevat vaste periodes waarbinnen de werknemer verplicht aanwezig en ter beschikking van de werkgever moet zijn in de zin van artikel 19 en variabele periodes waarbinnen de werknemer zelf het begin en het einde van zijn werkdag en van zijn pauzes kiest"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de referteperiode die drie kalendermaanden bedraagt tenzij de collectieve arbeidsovereenkomst of het arbeidsreglement een andere duur bepaalt zonder evenwel een jaar te mogen overschrijden;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"De dagelijkse arbeidsduur kan negen uur niet overschrijden;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"zonder dat de wekelijkse arbeidsduur 45 uren mag overschrijden;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"zonder dat dit aantal hoger mag zijn dan twaalf uren."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"kunnen worden verhoogd bij collectieve arbeidsovereenkomst."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"zal de recuperatie van deze uren kunnen gebeuren binnen de drie maanden die volgen op het einde van de referteperiode."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-1e130b79a7a83599013f3b5a","quote":"<Ingevoegd bij W 2017-03-05/03, art. 68, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"2° de uren van verplichte aanwezigheid van de werknemer in de onderneming, hierna genoemd de stamtijd;\n3° de uren van de variabele periodes, hierna genoemd glijtijd, waarbinnen de werknemer zelf zijn aankomst, vertrek en pauzes bepaalt."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"4° het aantal uren dat kan worden gepresteerd onder of boven de grens van de gemiddelde wekelijkse arbeidsduur vastgelegd in de onderneming"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"§ 3. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gelden als arbeidsduur voor de berekening van de arbeidsduur die moet worden gerespecteerd binnen de referteperiode; deze dagen worden gelijkgesteld rekening houdend met de gemiddelde dagelijkse arbeidsduur vermeld in het arbeidsreglement;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"§ 4. De grenzen vastgesteld in § 2, 3° en 4°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"Als de werknemer op het einde van de referteperiode meer of minder uren heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur als gevolg van het zich voordoen van een geval van overmacht die de werknemer verhindert om tijdens een deel van de referteperiode te werken"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employer that introduces a flexible-hours schedule by collective agreement or work rules, and its employees, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e15"]},"action":{"text":"May exceed the art. 19 limits through a schedule with fixed core periods of mandatory presence and variable periods in which the worker chooses start, end and breaks.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The agreement or work rules state at least the average weekly working time over the reference period, core time, flexible time, the number of hours that may be worked below or above that average, and the number of hours above or below it that may be carried over at the end of the reference period.","evidenceIds":["e3","e10","e4","e11","e5","e6"]},{"text":"Public holidays and periods of suspension of the employment contract count as working time for the reference period, at the average daily working time stated in the work rules (§ 3).","evidenceIds":["e12"]}],"exceptions":[{"text":"The 12-hour carry-over may be raised by collective agreement. If force majeure that prevented the worker from working during part of the reference period leaves more or fewer hours than the average at its end, these hours can be recovered within three months after the reference period.","evidenceIds":["e7","e14","e8"]},{"text":"The limits of 9 hours a day and 45 hours a week may be exceeded where arts. 25, 25bis and 26 apply (§ 4).","evidenceIds":["e13"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 20ter is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e15","e23","e24"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e25","e26","e27"]}],"timing":[{"text":"Reference period three calendar months unless another duration (max one year) is set.","evidenceIds":["e3"]}],"quantities":[{"text":"Max 9 h/day; max 45 h/week; carry-over at most 12 hours.","evidenceIds":["e4","e5","e6"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The time-tracking duty of § 5 is a separate proposition. Arts. 25, 25bis and 26, to which § 4 refers, are not restated here.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 20ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8626b0ce-f2c7-444a-828d-2202da3b4073

- inputSha256: `bb8257c0e4c9a902d5a7a913cb6c642885d6a7f3565a4c37f3729f794dfc43ac`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-bc84b747fc77c93d041603fe (context), labour-act-1971/p-b1dbc04f5151f3d565639ef7 (cited), labour-act-1971/p-aed6f064a130d2550d5d5ae8 (context), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (cited), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8626b0ce-f2c7-444a-828d-2202da3b4073","kind":"exception","title":"Labour Act art. 24: the King may allow the limits to be exceeded for preparatory or finishing work and for transport, loading and unloading, and set higher limits in certain sectors","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"voor de werknemers die voorbereidend werk of nawerk verrichten, dat noodzakelijk buiten de voor bedrijfsarbeid vastgestelde tijd moet worden uitgevoerd; de Koning bepaalt wat onder voorbereidend werk en nawerk wordt verstaan;"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"voor de werknemers tewerkgesteld aan werken van vervoer, laden en lossen."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"De Koning kan hogere grenzen dan die bepaald bij"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"de tijd nodig voor het verrichten van de arbeid, wegens de aard van het werk, niet nauwkeurig kan worden bepaald;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"§ 1. (De Koning kan toestaan dat de bij (de artikelen 19 en 20, en de krachtens artikel 20bis) vastgestelde grenzen overschreden worden :"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"vaststellen voor de werknemers die tewerkgesteld zijn in bedrijfstakken waarin :"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"2° de verwerkte stoffen zeer snel kunnen ontaarden."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"§ 4. De afwijkingen bedoeld in de artikelen 22, 1° en 2°, 23 en 24 zijn niet van toepassing op de nachtarbeiders wanneer hun werk bijzondere risico's met zich meebrengt of belangrijke lichamelijke of geestelijke spanningen."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"kan bepaalde van deze afwijkingen geheel of gedeeltelijk toepasselijk verklaren op de nachtarbeiders, bedoeld in het eerste lid."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"The King, for specified categories of employees.","evidenceIds":["e1","e3"]},"action":{"text":"May authorise exceeding the limits of arts. 19, 20 and those set under art. 20bis for preparatory or finishing work that must be done outside normal operating time (the King defines these terms) and for transport, loading and unloading work; may set higher limits in sectors where the nature of the work prevents the time needed from being determined precisely or where the materials processed deteriorate very quickly.","evidenceIds":["e1","e5","e2","e3","e6","e4","e7"]},"conditions":[{"text":"Only to the extent a royal decree grants the derogation; the Act itself does not.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"The art. 24 derogations do not apply to night workers, that is workers usually employed in a working scheme under art. 38, § 4, when their work involves special risks or considerable physical or mental strain; a generally binding collective agreement or, failing that, the King may declare certain derogations wholly or partly applicable to them (art. 27, § 4).","evidenceIds":["e8","e9","e10"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 24 is in section 2) do not apply to the following groups, who therefore have no section 2 limits to exceed and do not need a derogation under art. 24: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3); a derogation under art. 24 is not needed for them either.","evidenceIds":["e11","e19","e20"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e21","e22","e23"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Whether a royal decree under art. 24 covers construction loading or preparatory work was not checked; such hours are subject to the quarterly average of art. 26bis and the absolute limits of art. 27.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."]}
```

## lk-957d083e-260c-4089-bbe2-5cffb2587554

- inputSha256: `0046ca06de3786fb4bf6b90972d3bf0d2fc2092ea359d7419b308f3e6f6cba4a`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-99f071de0f1f3e4e2a77b531 (context), joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (cited), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context), joint-committees-royal-decree-1978-07-05/p-33c70f62a610c81af3733292 (cited), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-957d083e-260c-4089-bbe2-5cffb2587554","kind":"threshold","title":"Metal joinery made and fitted: outside the metal committee when own staff fit over half the output and site fitting exceeds 35% of hours","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;)"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;"}],"actor":{"text":"Undertakings that both make and fit metal joinery (metalen schrijnwerk).","evidenceIds":["e1"]},"action":{"text":"Are an example of the metal committee's scope, except undertakings whose own staff fit more than half of their annual production where fitting on sites takes more than 35% of the hours worked by all the undertaking's manual workers.","evidenceIds":["e1"]},"conditions":[{"text":"The same wording appears in the white-collar metal committee's example list (§ 2).","evidenceIds":["e2"]}],"quantities":[{"text":"More than half of annual production fitted with own staff, and more than 35% of all manual workers' hours on site fitting.","evidenceIds":["e1"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Later changes not verified; current applicability is unverified. Committee numbers (111, 116, 207, 209) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For this committee the text looks at what the undertaking mainly does ('hoofdzakelijk') and at the worker category, which this text alone cannot establish for a given company; other scope decrees can use another test. The main activity alone does not settle the border with PC 124: art. 1 of the royal decree of 4 March 1975 attaches PC 124 to an undertaking's 'normal' (gewone) activities and does not define that term; according to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) a normal activity excludes an occasional activity but need not be the main activity.","The text does not say which committee covers the excluded undertakings; that they fall under PC 124 is not established here. How production and hours are measured, and over which period, is not stated.","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."]}
```

## lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204

- inputSha256: `473e9173f8ca1f0e39ab3bc6bb5b2854d7317d27aba5f428af0c773b1b6f2a16`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-4fce7332db1b891ec9638fa3 (context), joint-committees-royal-decree-1978-07-05/p-099029947e73c2df4240957d (cited), joint-committees-royal-decree-1978-07-05/p-330d24306aef1e574e5d64db (context), joint-committees-royal-decree-1978-07-05/p-99f071de0f1f3e4e2a77b531 (context), joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (cited), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), joint-committees-royal-decree-1978-07-05/p-cd252bf94ee90b30bcd5f586 (cited), joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204","kind":"definition","title":"Joint Committee for metal, machine and electrical construction: manual workers of undertakings working metal and similar materials with its own techniques","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-099029947e73c2df4240957d","quote":"Inwerkingtreding : 7 augustus 1978"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"fabriceren, verwerken, bewerken, ineenzetten of slechts"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"_ bouw, montage en controle van bruggen, gebinten en liften;"},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;"},{"id":"e7","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);"},{"id":"e8","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten"},{"id":"e9","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit"},{"id":"e10","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten."},{"id":"e11","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003>"},{"id":"e12","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>"},{"id":"e13","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>"},{"id":"e14","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"en in elke andere vervangingsstof"},{"id":"e15","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :\n- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;\n- het uitvoeren van allerlei hijswerken.)"},{"id":"e16","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;)"},{"id":"e17","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"<KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>"}],"actor":{"text":"Joint Committee for metal, machine and electrical construction (art. 1, § 1, 1).","evidenceIds":["e2"]},"action":{"text":"Covers manual workers of undertakings that mainly make, process, work or assemble elements in ferrous and non-ferrous metal, precious metal, plastics, composites or any other substitute material (or carry out only one of these operations) where the materials, techniques or knowledge are those of metal, machine and electrical construction, and related design offices, and also undertakings whose main activity is storage or distribution of raw materials, goods or products on behalf of undertakings under this committee or of foreign-based manufacturers of metal products, machines, electrical or electronic equipment or means of transport, when these logistics activities are an inseparable part of a production activity, and undertakings whose main activity is hiring out services or equipment for lifting work or carrying out lifting work; examples include making and fitting metal joinery, building, assembling and inspecting bridges, trusses and lifts, making ventilation and air-treatment elements, and the electromechanical part of water-treatment installations.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e14","e15","e16"]},"exceptions":[{"text":"Contrary to the definition, the committee does not cover undertakings under the joint committee for the port sector, undertakings whose main activity is metal trade, or undertakings under the joint committee for the chemical industry whose activity is the distribution of chemical products.","evidenceIds":["e10"]},{"text":"Lifting undertakings that fall under the Joint Committee for construction (see lk-972c3047-b518-4d5f-8afe-192a94863fa6).","evidenceIds":["e15"]},{"text":"Making and fitting metal joinery is not covered for undertakings whose own staff fit more than half of the yearly production, where fitting on sites takes more than 35% of the hours worked by all the undertaking's manual workers (see lk-957d083e-260c-4089-bbe2-5cffb2587554).","evidenceIds":["e16"]}],"timing":[{"text":"Decree in force 7 August 1978.","evidenceIds":["e1"]},{"text":"The logistics extension and the exclusion paragraph of art. 1, § 1, 1 carry amendment markers of the royal decree of 10 January 2003 (art. 1, in force 1 February 2003) and of the royal decree of 7 May 2007 (art. 1, 1° and 2°, in force 10 June 2007); the consolidation does not say which words each decree inserted.","evidenceIds":["e11","e12","e13"]},{"text":"The lifting clause carries the marker of the royal decree of 12 December 1991, in force 30 December 1991.","evidenceIds":["e17"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Later changes not verified; current applicability is unverified. Committee numbers (111, 116, 207, 209) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For this committee the text looks at what the undertaking mainly does ('hoofdzakelijk') and at the worker category, which this text alone cannot establish for a given company; other scope decrees can use another test. The main activity alone does not settle the border with PC 124: art. 1 of the royal decree of 4 March 1975 attaches PC 124 to an undertaking's 'normal' (gewone) activities and does not define that term; according to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) a normal activity excludes an occasional activity but need not be the main activity.","The example list is long; only construction-adjacent items are summarised.","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: added the express exclusion of port-committee undertakings, metal traders and chemical-committee distributors as an exception, the storage and distribution extension to the action, and the 2003 and 2007 amendment dates to the timing, all from p-c4853f5050fa1c3503282af3. The '(...)' in the exclusion paragraph marks words removed by an amendment that the consolidation does not show. Amendments after the archived consolidation (updated to 17 March 2015) are unverified.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from joint-committees-royal-decree-1978-07-05 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","The lifting clause, the metal-joinery boundary and \"any other substitute material\" are part of the archived text of art. 1, § 1, 1; the lifting clause is also recorded in lk-972c3047-b518-4d5f-8afe-192a94863fa6 and the metal-joinery boundary in lk-957d083e-260c-4089-bbe2-5cffb2587554."]}
```

## lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741

- inputSha256: `6c66705e6e2777dec23ee96f78a02c510c8cd2a7be87b25189c8d90bde2b0a24`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-b641a094bbf258fd4fb1f27c (context), fps-employment-posting-sheet-pc124-en/p-4881192e1ddfe08b6ea02b3c (cited), fps-employment-posting-sheet-pc124-en/p-b226cfbdc65b440951ee4527 (context), fps-employment-posting-sheet-pc124-en/p-1f1a3b53cef952a953d6d721 (context), fps-employment-posting-sheet-pc124-en/p-e66c9dddfbcc0d09d85398a8 (cited), fps-employment-posting-sheet-pc124-en/p-7392e5363e176679151c7bd9 (context), fps-employment-posting-sheet-pc124-fr/p-8ae13b3f96f9d3f73b50f4b6 (context), fps-employment-posting-sheet-pc124-fr/p-85356479ee31cc32260bbe37 (cited), fps-employment-posting-sheet-pc124-fr/p-56247a2ebd751fdcb452070c (context), pc124-stamps-cao-binding-2019-06-23/p-ab1a72d8fbd8ce333f618f10 (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (cited), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-2ecbccdeb1170620c0bd7927 (context), pc124-stamps-cao-binding-2019-06-23/p-63c2236f55a7abc8e29c95ce (cited), pc124-stamps-cao-binding-2019-06-23/p-12025d501fb8151fe7cfe714 (cited), pc124-stamps-cao-binding-2019-06-23/p-c2837441aa5b614180ada3f4 (context), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741","kind":"reference","title":"Comparable-bonus claims of foreign PC 124 employers: OPOC assesses and reports, may ask for information, which the employer must supply, and its finding that the fidelity-stamp provisions do not apply holds only if the Social Law Inspection finds no evidence to the contrary","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4881192e1ddfe08b6ea02b3c","quote":"When the foreign employer invokes a similar arrangement, the aforementioned collecting body will"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4881192e1ddfe08b6ea02b3c","quote":"will report its findings to the foreign employer. If necessary, the foreign employer will provide the"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4881192e1ddfe08b6ea02b3c","quote":"employer, is only valid provided the Inspection unit ‘Control of Social Legislation’ finds no evidence"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e66c9dddfbcc0d09d85398a8","quote":"When a foreign employer mentions a comparable scheme, the above-mentioned collecting body"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-85356479ee31cc32260bbe37","quote":"communique ses constatations à l'employeur étranger. Le cas échéant, l'employeur étranger fournit"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-85356479ee31cc32260bbe37","quote":"Lois Sociales n'émette pas de constatations selon lesquelles cet employeur étranger ne verse malgré"},{"id":"e7","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-257c643c8b6e1dc4a214595e","quote":"Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever."},{"id":"e8","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-257c643c8b6e1dc4a214595e","quote":"In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen."},{"id":"e9","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-257c643c8b6e1dc4a214595e","quote":"geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt."},{"id":"e10","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels."},{"id":"e11","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-257c643c8b6e1dc4a214595e","quote":"Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :"},{"id":"e12","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-12025d501fb8151fe7cfe714","quote":"23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e13","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-63c2236f55a7abc8e29c95ce","quote":"Inhoudstafel van 11 juli 2019"},{"id":"e14","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"OPOC/PDOK, the collecting body, when a foreign employer invokes an arrangement comparable to fidelity stamps.","evidenceIds":["e1","e4","e7"]},"action":{"text":"Assesses whether the arrangement is comparable and reports its findings to the employer; where appropriate, the employer must supply the necessary additional information at its request.","evidenceIds":["e1","e2","e4","e5","e7","e8"]},"conditions":[{"text":"Being released from the fidelity-stamp provisions requires that the employer is established in an EU Member State and that its workers already receive comparable benefits for the period of work in Belgium (art. 1 § 2; what counts as comparable is recorded in lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda).","evidenceIds":["e10"]}],"exceptions":[{"text":"A finding that the fidelity-stamp contribution, allocation and valuation provisions do not apply to the employer is valid only as long as the Social Law Inspection finds no evidence that the employer does not pay a comparable bonus after all.","evidenceIds":["e3","e6","e9"]}],"timing":[{"text":"Art. 1 § 3 was added by the agreement of 14 February 2019 (151099/CO/124), in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 (Gazette of 11 July 2019). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so it is generally binding from 1 January 2019.","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5, rq-c3165186e35fcfe7b0439742daa48c92 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. The agreement text and the royal decrees that make it generally binding are archived separately (see the next limitation); amendments after 2019 were not checked.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. Both royal decrees that make these agreements generally binding are archived with the agreement text annexed: pc124-stamps-cao-binding-2014-04-28 (royal decree of 28 April 2014, Belgian Official Gazette of 19 August 2014) and pc124-stamps-cao-binding-2019-06-23 (royal decree of 23 June 2019, Belgian Official Gazette of 11 July 2019). Art. 1 § 3 on the assessment and the validity of the finding was added by the agreement of 14 February 2019; before that a similar rule stood in art. 1 § 2 of the agreement of 12 September 2013. The collecting body of article 6 is OPOC/PDOK.","Related propositions by batch P1-035 on the French section 5 summary: lk-1de2e5d6-d16b-4247-a0f5-96386f64244c (9.12% contribution owed by foreign employers unless exempted) and lk-75e58ef1-3028-45d7-bb64-027aa2724768 (registration with OPOC through Limosa, EU equivalence exemption); those claims are not repeated here.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."]}
```

## lk-ac60b371-5051-41d9-8176-9572107a1d0a

- inputSha256: `9be0a7e536f36bbd368992cea520176485c104b46cea8e5d893de647d946bb24`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (cited), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (cited), joint-committees-royal-decree-1978-07-05/p-cd252bf94ee90b30bcd5f586 (context), joint-committees-royal-decree-1978-07-05/p-33c70f62a610c81af3733292 (context), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (cited), joint-committees-royal-decree-1978-07-05/p-2d256f3b52ab01cb9aee596a (context), joint-committees-royal-decree-1978-07-05/p-99f071de0f1f3e4e2a77b531 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac60b371-5051-41d9-8176-9572107a1d0a","kind":"exception","title":"Electrical installation and lighting or signalling equipment fitting are listed under the metal committee only when the undertaking makes the material itself, wholly or partly","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-ab82b7d3c741c795ad0fdce5","quote":"_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-ab82b7d3c741c795ad0fdce5","quote":"_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf, geheel of gedeeltelijk industrieel vervaardigt;"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-ab82b7d3c741c795ad0fdce5","quote":"_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2155914f90f631dbfe8fa142","quote":"_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk industrieel vervaardigt;"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-ab82b7d3c741c795ad0fdce5","quote":"<KB 2008-02-10/32, art. 1, 011; Inwerkingtreding : 28-02-2008>"},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastische en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw"},{"id":"e7","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :"},{"id":"e8","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2155914f90f631dbfe8fa142","quote":"_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;"},{"id":"e9","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-ab82b7d3c741c795ad0fdce5","quote":"met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart"}],"actor":{"text":"Undertakings installing electrical installations or lighting and signalling equipment.","evidenceIds":["e1","e2"]},"action":{"text":"Are examples of the metal committee's scope only when they themselves make, wholly or partly (industrially, for electrical installations), the material they install; repair, maintenance and inspection of machines and installations made by metal-sector undertakings are also listed.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The lists give examples of sectors deemed to meet the committee's definition: undertakings that mainly ('hoofdzakelijk') manufacture, process, work or assemble metal, plastic or substitute-material parts where this needs techniques or knowledge proper to metal, machine and electrical construction.","evidenceIds":["e6","e7"]},{"text":"The white-collar metal committee's example list repeats the conditions for electrical installations and for lighting and signalling equipment.","evidenceIds":["e4","e8"]}],"exceptions":[{"text":"Repair, maintenance and inspection are not listed for undertakings under the Joint Committee for garages or the Joint Committee for commercial aviation.","evidenceIds":["e9"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Later changes not verified; current applicability is unverified. Committee numbers (111, 116, 207, 209) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For this committee the definition looks at what the undertaking mainly does ('hoofdzakelijk') and at the worker category, which this text alone cannot establish for a given company. The main activity alone does not settle the border with PC 124: art. 1 of the royal decree of 4 March 1975 attaches PC 124 to an undertaking's 'normal' (gewone) activities and does not define that term; according to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) a normal activity excludes an occasional activity but need not be the main activity.","Electrical installers that do not make their material are the subject of the electricians' sub-committee (royal decree of 13 March 1985), which excludes undertakings under this committee.","Quotes are exact extracted text of the archived HTML; some were cut. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-02-28","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-afe1853b-9049-4d80-aa73-173dbe78ea04

- inputSha256: `fc9ca9f4d5d9786783fe90a41a3079808116b430d4a092c5fd248104f93d02db`
- dependencyDigests: `{}`
- passages: income-tax-code-art-154bis-income-2025/p-9a454a626b374c263eaa3d4b (cited), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), income-tax-code-art-154bis-income-2027/p-35121709d459f320b5bdbdd0 (cited), programme-act-2025-07-18/p-8f51c4d254188891ed8d1d75 (context), programme-act-2025-07-18/p-980a8e01e7306a54855f5784 (cited), programme-act-2025-07-18/p-ff31efde1626f3f3401068be (context), programme-act-2025-07-18/p-afcde47aa5ecb7c400c805c6 (cited), programme-act-2025-07-18/p-811de9cd5127e512dff09065 (cited), programme-act-2025-07-18/p-08acbc123e5fd3613dc8e95c (context), overtime-annex-iii-royal-decree-2025-08-18/p-2303f7ae247ef50a738430c4 (context), overtime-annex-iii-royal-decree-2025-08-18/p-668fec4074fd33185ff93162 (cited), overtime-annex-iii-royal-decree-2025-08-18/p-46ae91778c1f0d43b9a1cf44 (cited), overtime-annex-iii-royal-decree-2025-08-18/p-e8c16bfe77501d07fd9d988e (context), overtime-annex-iii-royal-decree-2025-08-18/p-5a0f78537c8ef18cce341fa8 (context), overtime-annex-iii-royal-decree-2025-08-18/p-04f4eae0bc2ba70c50e1eb45 (cited), overtime-annex-iii-royal-decree-2025-08-18/p-594274be144c094d750e107e (context), withholding-tax-royal-decree-2024-12-12/p-cfb5cfa4366023ef50f94122 (context), withholding-tax-royal-decree-2024-12-12/p-a5d637cd1f7eee6062f5dcbf (cited), withholding-tax-royal-decree-2024-12-12/p-9fb3f1f5d5fac5b4c7af032b (cited), withholding-tax-royal-decree-2024-12-12/p-c83fc3f5589388ce99b2bdee (cited), withholding-tax-royal-decree-2024-12-12/p-ddf9b30fa8128f7e76ddc784 (context), itc-royal-decree-art-63-19-income-2026/p-af2abed6f4c83e0e998ef3cb (cited), overtime-relief-royal-decree-2007-06-03/p-0c1bac979f2179df77bb909f (context), overtime-relief-royal-decree-2007-06-03/p-4e0078011b25912abfd88bcb (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (context), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-7a00610c43514f7df964ca2c (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-16ff33c3d635299451d6792a (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-e8423a37abc00e5bb73bf12d (context), jobsdeal-act-2019-03-23/p-26242d071d76b898b7a76723 (context), jobsdeal-act-2019-03-23/p-8cd3794a56b5bb88120d330f (cited), jobsdeal-act-2019-03-23/p-ac076f2346391004b686c29e (context), social-agreement-act-2021-12-12/p-0b2ba3b985205b4e593fb1a4 (context), social-agreement-act-2021-12-12/p-68a1bc1ff81acf5fdabf13a9 (cited), social-agreement-act-2021-12-12/p-d8ec13402d2675427262e47e (context), income-tax-code-art-154bis-historical/p-000a604e23270292a42cb06b (context), income-tax-code-art-154bis-historical/p-904ed118342857aa267dceea (cited), income-tax-code-art-154bis-historical/p-fa294d72b998338a7615efe1 (context), fisconet-notice-fiche-281-10-income-2025/p-c4a58f715d789a081de4b71c (context), fisconet-notice-fiche-281-10-income-2025/p-d832065191867d7d9993b566 (cited), fisconet-notice-fiche-281-10-income-2025/p-341cfb54b8a62127c6573d6c (cited), fisconet-notice-fiche-281-10-income-2025/p-099f1005484ad9b5a1718916 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-7a3b7acaa02c7313788ace5a (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-f5ff9910d58a05012d1ac260 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-113e5a3ed9cc0ab230fba418 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-7642943eba86c5fd46c4ad46 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-f86e806e252acbe87f81c5ab (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-287dc36de1a066891c939948 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-164afd79d7277336e2973557 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-a371fb6c2402026b724af2f5 (context), programme-act-2025-07-18/p-a8497067759df0dfcd9fa88f (context), various-fiscal-provisions-act-2026-02-10/p-9538f5ae2620ff4d1798990a (context), various-fiscal-provisions-act-2026-02-10/p-ce8b9af85c8cd411f28dd9ee (cited), various-fiscal-provisions-act-2026-02-10/p-6b41d99aff1ab9f8a49869ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afe1853b-9049-4d80-aa73-173dbe78ea04","kind":"threshold","title":"Art. 154bis WIB 92 (income 2025, 2026, 2027 versions): employee's overtime tax reduction, base rate 24.75% in the Act (raised by art. 63/19 KB/WIB 92 to 66.81% or 57.75% depending on the overtime premium) — 130 h base with 180 h (temporary all-sector, permanent immovable works with presence registration), 280 h road/rail with registration and 360 h hotel before 2026; 180 h base, 280 h road/rail with registration, 360 h hotel from 2026","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"De belastingvermindering is gelijk aan 24,75 %"},{"id":"e2","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"Indien meer dan 130 uren als overwerk zijn gepresteerd"},{"id":"e3","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026"},{"id":"e4","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"Art. 154bis, derde lid, is van toepassing vanaf 01.07.2025"},{"id":"e5","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e6","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren"},{"id":"e7","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd"},{"id":"e8","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf"},{"id":"e9","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd"},{"id":"e10","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e11","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"en derde lid (opgeheven)"},{"id":"e12","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"Indien meer dan 180 uren als overwerk zijn gepresteerd"},{"id":"e13","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers."},{"id":"e14","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten"},{"id":"e15","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken"},{"id":"e16","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd"},{"id":"e17","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten"},{"id":"e18","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;"},{"id":"e19","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"Art. 154bis, negende lid, a), treedt in werking op 01.04.2026"},{"id":"e20","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd"},{"id":"e21","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"treedt in werking op 31.12.2026 en is van toepassing op de overuren die vanaf 01.01.2027 worden gepresteerd"},{"id":"e22","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"Indien meer dan 180 uren als overwerk zijn gepresteerd"},{"id":"e23","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten"},{"id":"e24","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"c) dat in aanmerking komt voor de toepassing van artikel 171, 1°, e) of k)."},{"id":"e25","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023"},{"id":"e26","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"de woorden \"2024 en 2025\" worden vervangen door de woorden \"2024, 2025 en 2026\""},{"id":"e27","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025"},{"id":"e28","sourceId":"programme-act-2025-07-18","passageId":"p-811de9cd5127e512dff09065","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025."},{"id":"e29","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-668fec4074fd33185ff93162","quote":"worden de woorden \"tot en met 30 juni 2025\" vervangen door de woorden \"tot en met 31 december 2025\""},{"id":"e30","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-668fec4074fd33185ff93162","quote":"vervangen bij het koninklijk besluit van 12 december 2024 en gewijzigd bij het koninklijk besluit van 17 mei 2025"},{"id":"e31","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-46ae91778c1f0d43b9a1cf44","quote":"Dit besluit heeft uitwerking met ingang van 1 juli 2025."},{"id":"e32","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-04f4eae0bc2ba70c50e1eb45","quote":"een belastingvermindering wordt toegekend voor de bezoldigingen voor 130 uren overwerk met overwerktoeslag die in het belastbare tijdperk worden gepresteerd"},{"id":"e33","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-04f4eae0bc2ba70c50e1eb45","quote":"dat met de verhoging van het aantal uren overwerk zo snel mogelijk rekening moet kunnen worden gehouden voor de toepassing van de bedrijfsvoorheffing"},{"id":"e34","sourceId":"withholding-tax-royal-decree-2024-12-12","passageId":"p-a5d637cd1f7eee6062f5dcbf","quote":"wordt vervangen door de bijlage bij dit besluit"},{"id":"e35","sourceId":"withholding-tax-royal-decree-2024-12-12","passageId":"p-9fb3f1f5d5fac5b4c7af032b","quote":"Dit besluit is van toepassing op de vanaf 1 januari 2025 betaalde of toegekende inkomsten."},{"id":"e36","sourceId":"withholding-tax-royal-decree-2024-12-12","passageId":"p-c83fc3f5589388ce99b2bdee","quote":"(Beeld niet opgenomen om technische redenen"},{"id":"e37","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e38","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e39","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e40","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;"},{"id":"e41","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is."},{"id":"e42","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e43","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-16ff33c3d635299451d6792a","quote":"worden de woorden \"artikel 154bis, derde lid,\" vervangen door de woorden \"artikel 154bis, vijfde lid,\""},{"id":"e44","sourceId":"jobsdeal-act-2019-03-23","passageId":"p-8cd3794a56b5bb88120d330f","quote":"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020 en 2021."},{"id":"e45","sourceId":"social-agreement-act-2021-12-12","passageId":"p-68a1bc1ff81acf5fdabf13a9","quote":"de woorden \"voor de aanslagjaren 2020 en 2021\" vervangen door de woorden \"voor de aanslagjaren 2020, 2021 en 2023\""},{"id":"e46","sourceId":"income-tax-code-art-154bis-historical","passageId":"p-904ed118342857aa267dceea","quote":"(art. 6 en 8, W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881)"},{"id":"e47","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-d832065191867d7d9993b566","quote":"Het betreft hier enkel de tijdens het belastbaar tijdperk effectief gepresteerde overuren"},{"id":"e48","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-341cfb54b8a62127c6573d6c","quote":"noch wanneer deze betaling gebeurde"},{"id":"e49","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-341cfb54b8a62127c6573d6c","quote":"die in aanmerking komen voor de begrenzing tot 180 uren (bouw met"},{"id":"e50","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;"},{"id":"e51","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156."},{"id":"e52","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast"},{"id":"e53","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast"},{"id":"e54","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast"},{"id":"e55","sourceId":"social-agreement-act-2021-12-12","passageId":"p-68a1bc1ff81acf5fdabf13a9","quote":"voor het aanslagjaar 2024 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2023 tot en met 30 juni 2023."},{"id":"e56","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f5ff9910d58a05012d1ac260","quote":"1° in de eerste zin worden de woorden \"voor de aanslagjaren 2020, 2021 en 2023\" vervangen door de woorden \"voor de aanslagjaren 2020, 2021, 2023, 2024 en 2025\";"},{"id":"e57","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f5ff9910d58a05012d1ac260","quote":"2° in de tweede zin worden de woorden \"voor het aanslagjaar 2024\" vervangen door de woorden \"voor het aanslagjaar 2026\";"},{"id":"e58","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f5ff9910d58a05012d1ac260","quote":"3° in de tweede zin worden de woorden \"in de periode van 1 januari 2023 tot en met 30 juni 2023\" vervangen door de woorden \"in de periode van 1 januari 2025 tot en met 30 juni 2025\"."},{"id":"e59","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-7642943eba86c5fd46c4ad46","quote":"Dit hoofdstuk treedt in werking op 1 juli 2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend."},{"id":"e60","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e61","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling."},{"id":"e62","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f86e806e252acbe87f81c5ab","quote":"1° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 juli 2023 tot en met 31 december 2023 overeenkomstig artikel 2 worden gepresteerd"},{"id":"e63","sourceId":"programme-act-2025-07-18","passageId":"p-afcde47aa5ecb7c400c805c6","quote":"worden in de bepaling onder 3° de woorden \"30 juni 2025\" vervangen door de woorden \"31 december 2025\"."},{"id":"e64","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-ce8b9af85c8cd411f28dd9ee","quote":"\"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd.\""}],"actor":{"text":"Employees who performed overtime giving right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 (construction joint committee), employed by an employer subject to the Act of 5 December 1968 or by listed public companies; from the income-2026 version also agency workers placed with employers subject to the Act of 5 December 1968 (the first category; not with the listed public companies).","evidenceIds":["e1","e13"]},"action":{"text":"Receive a tax reduction equal to 24.75% of the total calculation bases for the overtime premium for the hours worked as overtime during the taxable period; above the ceiling, that total counts only in the ratio of the ceiling to the total overtime hours.","evidenceIds":["e1","e2","e9","e12","e20"]},"conditions":[{"text":"Income-2025 version (governs overtime performed before 1 January 2026): ceiling 130 hours; raised to 180 hours for workers of employers performing work on immovable property on condition that they use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996 (no end year stated).","evidenceIds":["e2","e5"]},{"text":"Income-2025 version: raised to 280 hours for workers of employers that mainly carry out road works (excluding underground pipes and cables) or rail works and on whom the authority imposes weekend, holiday or night work, on condition that the employers use that registration system and on condition and to the extent that the workers actually did such works during the overtime hours.","evidenceIds":["e6","e7"]},{"text":"Income-2026 version (overtime performed from 1 January 2026): base ceiling 180 hours; raised to 280 hours for employees and agency workers of employers mainly doing such road or rail works for which the authority directly or indirectly imposes weekend, holiday or night work, on condition that the employers use the registration system, and to the extent that the workers actually did those works during the overtime hours. No immovable-works ceiling remains.","evidenceIds":["e10","e11","e12","e14","e15","e16"]},{"text":"Both versions: raised to 360 hours for the hotel joint committee (in 2025 also agency work for a hotel user; in 2026 employees and agency workers placed with hotel-committee employers). Not construction.","evidenceIds":["e8","e17"]},{"text":"Cap (income-2025, income-2026 and income-2027 versions): the reduction may not exceed the State tax on the net amount of the remuneration of art. 30, 1° that is taxed under art. 130, other than compensation for a temporary loss of remuneration.","evidenceIds":["e52","e53","e54"]},{"text":"Guidance (FOD Financiën notice to employers on fiche 281.10, income 2025, version 1 of 23 January 2026, INSTRUCTION): box 18 covers only overtime hours actually performed during the taxable period, whether or not and whenever the premium was paid or converted into rest, with a separate line for the 180-hour ceiling for construction with a registration system. On that reading, overtime performed in 2025 belongs on the income-2025 fiche even if paid in 2026.","evidenceIds":["e47","e48","e49"]}],"exceptions":[{"text":"Income-2025 version: no reduction for overtime that qualifies for art. 38, § 1, first paragraph, 30° or whose tax is reduced under arts. 155 or 156. Income-2026 version: the same two exclusions, with point a) extended to art. 38, § 1, first paragraph, 29°/1 and 30° (exempt voluntary overtime); that extension of point a) takes effect on 1 April 2026 and applies to overtime performed from that date (the FisconetPlus header calls it the 'negende lid', counted before the temporary third paragraph was repealed); the 30° exclusion itself applied before. Income-2027 version (FUTURE_EFFECTIVE) adds c): overtime qualifying for art. 171, 1°, e) or k), for overtime performed from 1 January 2027.","evidenceIds":["e50","e51","e18","e19","e24","e21"]},{"text":"No reduction either for voluntary overtime that qualifies for the income-tax exemption of the 'relance' hours (art. 9, § 3 of the Act of 31 July 2023). That exemption covers 120 such hours in each period: 1 July to 31 December 2023, 2024, 2025 (extended from 30 June to 31 December 2025 by art. 68 of the Programme Act of 18 July 2025) and 1 January to 31 March 2026 (art. 54 of the Act of 10 February 2026).","evidenceIds":["e60","e61","e62","e63","e64"]}],"timing":[{"text":"Income-2025 version: the general raise to 180 hours covers assessment years 2020, 2021 and 2023-2026 (2022 for hours from 1 July 2021); its paragraph applies from 1 July 2025 per the Programme Act of 18 July 2025. Verified in legislation: art. 65 of the Programme Act of 18 July 2025 (effect 1 July 2025, art. 69) replaced '2024 en 2025' with '2024, 2025 en 2026' in the third paragraph (inserted by the Act of 23 March 2019, amended by the Acts of 12 December 2021 and 31 July 2023) and repealed the clause that allowed assessment year 2026 only for hours performed from 1 January to 30 June 2025, so all overtime performed in 2025 is covered.","evidenceIds":["e3","e4","e25","e26","e27","e28"]},{"text":"Income-2026 version: the changes take effect on 1 January 2026 and apply to overtime performed from that date (arts. 47 and 49 of the Act of 15 July 2026), with the temporary third paragraph repealed. Income-2027 version (FUTURE_EFFECTIVE): same 180/280 ceilings, the added exclusion c) applying to overtime performed from 1 January 2027.","evidenceIds":["e10","e11","e21","e22","e23"]},{"text":"Withholding tax (legislation): the royal decree of 18 August 2025 (effect 1 July 2025) replaces 'tot en met 30 juni 2025' with 'tot en met 31 december 2025' in no. 45.2, third paragraph, of the application rules of annex III KB/WIB 92, so that the raised hours are taken into account in payroll withholding as soon as possible; its recitals describe art. 154bis as a reduction for remuneration for overtime hours performed in the taxable period. Annex III itself was replaced by the royal decree of 12 December 2024 for income paid or granted from 1 January 2025 and amended by the royal decree of 17 May 2025. The Justel text of the 2024 decree does not reproduce the annex ('Beeld niet opgenomen').","evidenceIds":["e29","e30","e31","e32","e33","e34","e35","e36"]},{"text":"Legislation for the temporary paragraph's earlier steps: art. 6 of the Act of 23 March 2019 inserted it (assessment years 2020 and 2021); art. 18 of the Act of 12 December 2021 added assessment year 2023 and, for assessment year 2024, only overtime performed from 1 January to 30 June 2023; art. 6 of the Act of 31 July 2023 (Gazette 5 September 2023, numac 2023044881) made it cover assessment years 2024 and 2025 in full and, for assessment year 2026, overtime performed from 1 January to 30 June 2025. Those last changes are in force from 1 July 2023 and apply to remuneration paid or granted from that date (art. 8).","evidenceIds":["e44","e45","e55","e56","e57","e58","e59","e46","e25"]}],"quantities":[{"text":"24.75%; before 2026: 130 hours, 180 hours (temporary all-sector or immovable works with registration), 280 hours road/rail, 360 hours hotel; from 2026: 180 hours, 280 hours road/rail with registration, 360 hours hotel.","evidenceIds":["e1","e2","e3","e5","e6","e8","e12","e14","e17"]},{"text":"Rates actually applied (legislation, art. 63/19 KB/WIB 92, version for income 2026): the 24.75% of the second paragraph is raised to 66.81% for an hour with a 20% statutory overtime premium and 57.75% for an hour with a 50 or 100% premium.","evidenceIds":["e37","e38","e39"]},{"text":"The 66.81% and 57.75% were introduced by the royal decree of 3 June 2007 (art. 1, inserting art. 63/19 KB/WIB 92) for remuneration paid or granted from 1 April 2007 for hours performed as overtime (art. 3); art. 7 of the royal decree of 22 May 2017 only updated the reference to art. 154bis from the third to the fifth paragraph.","evidenceIds":["e40","e41","e42","e43"]}],"limitations":["Sources: FisconetPlus versions of art. 154bis WIB 92 for income 2025 (income-tax-code-art-154bis-income-2025, LEGISLATION, VERIFIED), income 2026 (income-tax-code-art-154bis-income-2026, LEGISLATION, VERIFIED) and income 2027 (income-tax-code-art-154bis-income-2027, LEGISLATION, FUTURE_EFFECTIVE); FisconetPlus is an administrative consolidation and the Belgian Official Gazette text governs. Assessment year 2026 corresponds to income 2025; that mapping is general tax law, not stated in this article. The percentage is raised by art. 63/19 KB/WIB 92 to 66.81% (20% premium) or 57.75% (50 or 100% premium); read on 9 December 2026 in itc-royal-decree-art-63-19-income-2026 and recorded in lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7. Added 2026-12-08 (legislation, Justel): Programme Act of 18 July 2025 (programme-act-2025-07-18, arts. 65 and 69), royal decree of 18 August 2025 (overtime-annex-iii-royal-decree-2025-08-18) and royal decree of 12 December 2024 (withholding-tax-royal-decree-2024-12-12; its annex is not reproduced as text).","Open, not resolved by the text: art. 154bis does not settle overtime performed in 2025 and paid in 2026. Legislation now verified: the general 180-hour raise covers assessment years up to 2026 (income 2025) for all 2025 overtime (Programme Act of 18 July 2025 art. 65), and the income-2026 version (art. 49 of the Act of 15 July 2026) applies the new 180/280/360 text only to overtime performed from 1 January 2026, so earlier overtime stays under the previous text, whose 180-hour immovable-works ceiling with registration has no end year and whose base is 130 hours. Read together, that would mean 130 hours generally and 180 hours for immovable works with registration for such hours if they are taxed as income 2026, but no archived text says so, the article measures hours 'performed during the taxable period' without addressing a different payment year, and how pre-2026 and 2026 hours combine against one yearly ceiling is not stated. The withholding side does not settle it either: annex III, which the royal decree of 12 December 2024 publishes only as an image, is now archived as text (see the follow-up below), and the royal decree of 17 May 2025 (now archived) concerns only no. 71, student work. Both income-2026 Belcotax brochures (guidance, INSTRUCTION: final version of 4 December 2026 and pre-opening version of 3 November 2026) still have a 'construction with registration system' 180-hour field; the income-2025 version's permanent construction ceiling is consistent with that field serving pre-2026 overtime paid in 2026, but no archived text says so. The employer-side withholding exemption (art. 2751) requires the road/rail works for all exempted hours, whereas art. 154bis says 'to the extent'. Legal chain of the temporary increase: lk-dce3d43b-2196-4423-9978-b7db8309f0fb.","Circular 2026/C/88 (circular-2026-c-88-overtime-voluntary-horeca, guidance, INSTRUCTION) concerns exempt voluntary and hospitality overtime under arts. 43-46 of the Act of 15 July 2026 and confirms the art. 154bis exclusion of voluntary overtime; it says nothing on construction or road/rail ceilings and is not cited as evidence here. The meaning of art. 171, 1°, e) and k) is not examined.","Notable for Flie: the reduction is computed from fiche 281.10 data per worker and year. Flie's approved time records could supply overtime hour totals per worker, per month performed and per site or work type, but Flie must not decide the ceiling category, 'mainly', or whether the presence registration condition is met, and is not the statutory presence registration system. Withholding-tax declarations and fiches 281.10 are made by the employer or social secretariat, not by Flie. Research proposition, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-09: annex III KB/WIB 92 is archived as `itc-royal-decree-annex-iii-income-2025` and `itc-royal-decree-annex-iii-income-2026` (FisconetPlus) and no. 45.2 was read now. The 2025 version (income paid or granted from 1 January 2025) keeps 130 hours as the base, 180 hours for employers doing work on immovable property that use the presence registration system (no end date), 280 hours for qualifying road/rail works and 360 for hotels, and, in the third paragraph applicable from 1 July 2025, 180 hours for all workers 'voor zover dat die bijkomende uren overwerk worden gepresteerd in de periode van 1 januari 2023 tot en met 31 december 2025': the date refers to when the hours were performed. The 2026 version (income paid or granted from 1 January 2026, effect 1 January 2026) has 180 hours as the base without a date condition, 280 hours for road/rail works 'in de mate dat' and 360 for hotels. This is consistent with the claims on the 2025 and 2026 ceilings. Withholding on overtime performed in 2025 but paid in 2026 would on this wording follow the 2026 annex (180 hours), while art. 154bis applies its 2026 text only to overtime performed from 1 January 2026; annex III is a withholding calculation rule and does not decide the final tax reduction, so the open point stays open. The annex header shows that the royal decree of 17 May 2025 concerns no. 71, not overtime.","Follow-up 2026-12-10: added from newly archived legislation the origin of the 66.81% and 57.75% rates (royal decree of 3 June 2007, arts. 1 and 3, overtime-relief-royal-decree-2007-06-03), the reference update of the royal decree of 22 May 2017 (art. 7) and the 2019 and 2021 Acts behind the temporary paragraph (jobsdeal-act-2019-03-23 art. 6, social-agreement-act-2021-12-12 art. 18). The royal decree of 17 May 2025 is archived (itc-annex-iii-student-work-royal-decree-2025-05-17) and concerns student work only. The Act of 31 July 2023 behind the extension to assessment years 2024 and 2025 (numac 2023044881) is archived as `interprofessional-agreement-2023-2024-act-2023-07-31` (Gazette text; arts. 6, 8 and 9 read); the archived `various-fiscal-provisions-act-2023-07-31` is a different Act (numac 2023044178). Overtime performed in 2025 and paid in 2026 is narrowed on the employee side by guidance only: the income-2025 fiche notice (INSTRUCTION) counts hours in the year performed, whenever paid, which would keep 2025 hours, with the construction line, on the income-2025 fiche under the income-2025 text of art. 154bis. That is the administration's instruction, not a statutory text, and it does not say how an income-2026 fiche treats them or explain field 2.176 there.","The record is compound (three versions of art. 154bis, rates, withholding and fiche guidance). A possible split: income-2025 text, income-2026 and income-2027 text, withholding and fiche guidance, with the rates left to lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7. Art. 63/19 KB/WIB 92 refers to 'artikel 154bis, vijfde lid', which in the archived consolidation is the sixth paragraph of the income-2025 version and the fifth of the income-2026 version (after the third paragraph is repealed); the rates stated are not affected."]}
```

## lk-b06e7bf8-f75c-4a49-929a-26e0d360a567

- inputSha256: `9ca6d656182da4243b7afc4fbc0475e74c1b6cbf4cb6ff88d4b7ff53c4fc6502`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b06e7bf8-f75c-4a49-929a-26e0d360a567","kind":"obligation","title":"Labour Act art. 35, § 4: an employer in the distribution and related sectors that plans, for economic reasons, to change the existing night premiums refers the plan to the joint committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"An employer in the distribution sector or related sectors, including e-commerce, that intends for economic reasons to change the existing premiums and benefits of workers who started before 1 June 2026, within the scope of chapter III, section 4 of the Labour Act (see exceptions).","evidenceIds":["e1","e2","e7"]},"action":{"text":"Refers the matter to the joint committee, so that the committee can test the planned changes against the sector agreements and make recommendations to support the social dialogue in the undertaking.","evidenceIds":["e1"]},"conditions":[{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 35 is in section 4) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e7","e15","e16"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e17","e18","e19"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e6"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) is. The committee and activities of the undertaking decide.","The King may change the definition of the distribution sector after an evaluation report of the Central Economic Council and the National Labour Council, due between 1 April and 30 September 2027, or, from 1 October 2027, after asking the advice of both councils (§ 6); no such decree is archived.","Art. 35 sets no time limit, form or sanction for the referral in the passage read.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only the duty to refer planned changes to the joint committee (art. 35, § 4, second sentence).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: the duty to refer planned changes to the joint committee (art. 35, § 4, second sentence)."}]}
```

## lk-b9de5988-4bc6-458a-abab-43296e568523

- inputSha256: `0094ae76f9ec744bd9a5fc2139225866dfb89df9b26526c79f001a39d2e884d6`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9de5988-4bc6-458a-abab-43296e568523","kind":"financial","title":"Labour Act art. 35, § 2: in the distribution and related sectors, premiums linked to the hours between 20:00 and 06:00 apply to workers who start from 1 June 2026 only for work between 23:00 and 06:00","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employers in the distribution sector and related sectors, including e-commerce, and their new workers who start from 1 June 2026, within the scope of chapter III, section 4 of the Labour Act (see exceptions).","evidenceIds":["e1","e2","e9"]},"action":{"text":"Premiums and benefits linked to the hours between 20:00 and 06:00 under agreements, regulations or the work rules apply only to work performed between 23:00 and 06:00.","evidenceIds":["e1"]},"conditions":[{"text":"A new worker is a person employed under an employment relationship whose performance starts from 1 June 2026.","evidenceIds":["e2"]},{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"An agreement, a regulation or the work rules may depart from this, if the departure takes effect after 1 June 2026.","evidenceIds":["e6"]},{"text":"Workers who worked for this employer as an employee or agency worker under another employment relationship during all or part of the period from 1 June 2025 to 31 May 2026 do not count as new workers.","evidenceIds":["e7"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 35 is in section 4) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e9","e17","e18"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e19","e20","e21"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e8"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) is. The committee and activities of the undertaking decide.","The King may change the definition of the distribution sector after an evaluation report of the Central Economic Council and the National Labour Council, due between 1 April and 30 September 2027, or, from 1 October 2027, after asking the advice of both councils (§ 6); no such decree is archived.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only night premiums for workers who start from 1 June 2026 (art. 35, § 2, second and third sentences).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: night premiums for workers who start from 1 June 2026 (art. 35, § 2, second and third sentences)."}]}
```

## lk-d1b06c8e-85b5-4cce-a905-db26938379bd

- inputSha256: `aa9808783ae21a3c5dff4d23eb5f95f33a1bc5b8778e79298b7e56cac1999c47`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-4a80187879340e4f37f259bb (cited), fps-employment-posting-sheet-pc124-en/p-cab724112ff4b9f6383dffd9 (cited), fps-employment-posting-sheet-pc124-en/p-83469488be2b25600f816b6d (context), fps-employment-posting-sheet-pc124-en/p-b134840a047fbe35e48ac8ac (cited), fps-employment-posting-sheet-pc124-en/p-6e51a45a0940e34c0a9c2c08 (context), fps-employment-posting-sheet-pc124-fr/p-b798d609ef5ad0706c7a016a (context), fps-employment-posting-sheet-pc124-fr/p-766ebb8aa0e562f021158495 (cited), fps-employment-posting-sheet-pc124-fr/p-5e0c15cf66661c4311f5db9b (context), pc124-stamps-cao-binding-2014-04-28/p-43d5c786f145b7d240f499d4 (cited), pc124-stamps-cao-binding-2014-04-28/p-86b0d51516299fee0733f35e (cited), pc124-stamps-cao-binding-2014-04-28/p-fa9133424e4ebd4d8ab067ee (context), pc124-stamps-cao-binding-2014-04-28/p-c2ff1f919cfa03878d81dd12 (context), pc124-stamps-cao-binding-2019-06-23/p-2ecbccdeb1170620c0bd7927 (context), pc124-stamps-cao-binding-2019-06-23/p-ab1a72d8fbd8ce333f618f10 (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (context), pc124-stamps-cao-binding-2019-06-23/p-63c2236f55a7abc8e29c95ce (cited), pc124-stamps-cao-binding-2019-06-23/p-12025d501fb8151fe7cfe714 (cited), pc124-stamps-cao-binding-2019-06-23/p-c2837441aa5b614180ada3f4 (context), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (cited), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (context), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1b06c8e-85b5-4cce-a905-db26938379bd","kind":"deadline","title":"Fidelity stamps for posted workers: OPOC sends the stamp document to the foreign employer or its Belgian representative, who must hand it to the workers by 31 October after the service year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-cab724112ff4b9f6383dffd9","quote":"Art. 14. In the event of workers being posted in Belgium by a foreign employer in the year of service,"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-cab724112ff4b9f6383dffd9","quote":"The foreign employer or his/her representatives in Belgium are required to deliver the document to the"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-4a80187879340e4f37f259bb","quote":"following the end of the year of service set out in Article 11, paragraph 2, 1° as far as fidelity stamps"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b134840a047fbe35e48ac8ac","quote":"Art. 11. The term ‘year of service’ means the 12-month period from 1 July to 30 June of the next year."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-766ebb8aa0e562f021158495","quote":"L'employeur étranger ou son représentant en Belgique sont tenus de remettre le document aux"},{"id":"e6","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-86b0d51516299fee0733f35e","quote":"wordt, in afwijking op het vorige artikel, het in artikel 10, 1e lid bedoelde document aan de werkgever of diens vertegenwoordiger in België opgestuurd."},{"id":"e7","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-86b0d51516299fee0733f35e","quote":"De buitenlandse werkgever of diens vertegenwoordigers in België zijn gehouden het document aan de betrokken arbeiders te overhandigen uiterlijk op het in vorig artikel vermelde data."},{"id":"e8","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-43d5c786f145b7d240f499d4","quote":"1° 31 oktober volgend op het einde van het in artikel 11, 2e lid, 1°, vastgestelde dienstjaar, als het de getrouwheidszegel betreft;"},{"id":"e9","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels."},{"id":"e10","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-12025d501fb8151fe7cfe714","quote":"23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e11","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-63c2236f55a7abc8e29c95ce","quote":"Inhoudstafel van 11 juli 2019"},{"id":"e12","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-3225c4af9b6ef6a930554311","quote":"28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e16","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e17","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."}],"actor":{"text":"A foreign employer, or its representative in Belgium, that posted PC 124 workers during the year of service.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Receives the stamp document from the collecting body and must deliver it to the workers concerned.","evidenceIds":["e1","e2","e5","e6","e7"]},"exceptions":[{"text":"Since 1 January 2019 the provisions on paying the contributions and on issuing and cashing the fidelity stamps do not apply to a foreign employer established in an EU Member State and its workers temporarily employed in Belgium where the workers already receive, for their period of work in Belgium, benefits comparable to the fidelity stamps (art. 1 § 2 as replaced by the agreement of 14 February 2019, made generally binding by the royal decree of 23 June 2019, Gazette of 11 July 2019).","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"By the date in article 13: 31 October following the end of the year of service (1 July to 30 June).","evidenceIds":["e2","e3","e4","e7","e8"]},{"text":"The stamps agreement of 12 September 2013 (117345/CO/124) is in force from 1 September 2013 and was made generally binding by the royal decree of 28 April 2014 (Belgian Official Gazette of 19 August 2014). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 September 2013.","evidenceIds":["e15","e16","e17","e13","e14"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-4a80187879340e4f37f259bb, p-b134840a047fbe35e48ac8ac.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. The agreement text and the royal decrees that make it generally binding are archived separately (see the next limitation); amendments after 2019 were not checked.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. Both royal decrees that make these agreements generally binding are archived with the agreement text annexed: pc124-stamps-cao-binding-2014-04-28 (royal decree of 28 April 2014, Belgian Official Gazette of 19 August 2014) and pc124-stamps-cao-binding-2019-06-23 (royal decree of 23 June 2019, Belgian Official Gazette of 11 July 2019). The 2019 agreement changes only art. 1, not arts. 11, 13 and 14. The collecting body of article 6 is OPOC/PDOK (Employers' Office for the Organisation and Control of Welfare Schemes).","EN p-4a80187879340e4f37f259bb (art. 13) and p-b134840a047fbe35e48ac8ac (art. 11) are context outside the packages.","This record covers the fidelity stamps only. Since 1 January 2019 no bad-weather stamps are issued for foreign employers and the workers they employ temporarily in Belgium (see lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39).","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."]}
```

## lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7

- inputSha256: `c26a4dc3f0e39452648a4dbd3cc2e80e1f9625f84e5eb7324d7e3fb8e615a6b1`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (cited), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited), personal-income-tax-reform-act-2026-07-15/p-d8667bfabf2ab633b8052b27 (context), personal-income-tax-reform-act-2026-07-15/p-6e409bb31c9deec5af3084c8 (cited), personal-income-tax-reform-act-2026-07-15/p-37e6893031054149d376ced9 (cited), personal-income-tax-reform-act-2026-07-15/p-7a782c83d8bbe0f03aaf18e5 (context), welfare-act-1996/p-e8f95c7194d40eae7e49cb27 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (cited), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (context), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited), circular-2025-c-53-overtime/p-5ca3ab2c55771c7ce4a503a5 (context), circular-2025-c-53-overtime/p-8c40651a50904483d3e73b2c (cited), circular-2025-c-53-overtime/p-a780695f01af65c62d75ac6e (context), circular-2026-c-40-overtime-road-rail-works/p-0aed704a21af0181cc9f28b5 (context), circular-2026-c-40-overtime-road-rail-works/p-649b141c8c5c9cf338028392 (cited), circular-2026-c-40-overtime-road-rail-works/p-1156b18bc7e5d201eeb89536 (context), circular-2026-c-40-overtime-road-rail-works/p-5f0ad1f52094601c3f81fb45 (context), circular-2026-c-40-overtime-road-rail-works/p-aa00c3b5da4207dc76905d84 (cited), circular-2026-c-40-overtime-road-rail-works/p-c2a7d7af22e58996220b598b (context), belcotax-on-web-brochure-income-2026/p-581af3c5ca5dec61c9a66ecf (context), belcotax-on-web-brochure-income-2026/p-c4744937c4791291d85ce7b3 (cited), belcotax-on-web-brochure-income-2026/p-fd78dc21f837146b00ebff0c (context), belcotax-on-web-brochure-income-2026/p-5e937fcdbfb72eace5211a40 (context), belcotax-on-web-brochure-income-2026/p-68b8dea96f0711f9909810aa (cited), belcotax-on-web-brochure-income-2026/p-e0fb99b1e554fddba33d510f (context), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), income-tax-code-art-154bis-income-2025/p-9a454a626b374c263eaa3d4b (cited), programme-act-2025-07-18/p-980a8e01e7306a54855f5784 (context), programme-act-2025-07-18/p-ff31efde1626f3f3401068be (cited), programme-act-2025-07-18/p-a8497067759df0dfcd9fa88f (context), programme-act-2025-07-18/p-afcde47aa5ecb7c400c805c6 (context), programme-act-2025-07-18/p-811de9cd5127e512dff09065 (cited), programme-act-2025-07-18/p-08acbc123e5fd3613dc8e95c (context), belcotax-on-web-preopening-brochure-2026-11-03/p-d4746d6912de6bd21fe8499d (context), belcotax-on-web-preopening-brochure-2026-11-03/p-5013211c0d252f68cd16cbb2 (cited), belcotax-on-web-preopening-brochure-2026-11-03/p-550cbdea13f890c28cadcbee (context), belcotax-on-web-preopening-brochure-2026-11-03/p-a06e8cbed55152bc87a1b237 (context), belcotax-on-web-preopening-brochure-2026-11-03/p-11e0e4d719a414ac3588a05c (cited), belcotax-on-web-preopening-brochure-2026-11-03/p-509609b217de41d0a18b5d09 (context), belcotax-on-web-preopening-brochure-2026-11-03/p-5aac1e9053e3076afadbcfa4 (context), belcotax-on-web-preopening-brochure-2026-11-03/p-7a1c200cd6f590523eb6c7e9 (cited), belcotax-on-web-preopening-brochure-2026-11-03/p-c1784c77592bc74a72c6741d (context), chamber-dossier-56k1243-income-tax-reform-2026/p-a219aa9f9f3b7515f2aa4ca5 (context), chamber-dossier-56k1243-income-tax-reform-2026/p-855b1ab689f05542785bbe94 (cited), chamber-dossier-56k1243-income-tax-reform-2026/p-ca4414abd44e00e733ddbaae (context), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), income-tax-code-art-275-1-historical/p-328394a86a3ae9478b4af5b5 (context), income-tax-code-art-275-1-historical/p-4123cde08d7215830c475750 (cited), income-tax-code-art-275-1-historical/p-f7ae995bf492f86a549345b4 (context), jobsdeal-act-2019-03-23/p-8cd3794a56b5bb88120d330f (context), jobsdeal-act-2019-03-23/p-ac076f2346391004b686c29e (cited), jobsdeal-act-2019-03-23/p-4226b8ca2a4b8dce28f61eb4 (cited), jobsdeal-act-2019-03-23/p-151e744bdf16bb23774dcd2f (context), social-agreement-act-2021-12-12/p-68a1bc1ff81acf5fdabf13a9 (context), social-agreement-act-2021-12-12/p-d8ec13402d2675427262e47e (cited), social-agreement-act-2021-12-12/p-4605cce88ad3ee651a3ec062 (cited), social-agreement-act-2021-12-12/p-15e98588c3fcef1e9b8f0fda (context), itc-royal-decree-annex-iiibis-historical/p-63318b3a00eec1fbd1b23616 (context), itc-royal-decree-annex-iiibis-historical/p-fdf04d67218e38d0a9377643 (cited), itc-royal-decree-annex-iiibis-historical/p-c6f0ff5b4d0f53e88c0f72a8 (context), itc-royal-decree-annex-iiibis-income-2026/p-04f192827b5759a767bad39a (cited), itc-royal-decree-annex-iiibis-income-2026/p-8663481c0926d7a1f5c35eba (context), itc-royal-decree-annex-iiibis-income-2026/p-3c3723f0d83080f73482911a (cited), fisconet-notice-fiche-281-10-income-2025/p-c4a58f715d789a081de4b71c (context), fisconet-notice-fiche-281-10-income-2025/p-d832065191867d7d9993b566 (cited), fisconet-notice-fiche-281-10-income-2025/p-341cfb54b8a62127c6573d6c (cited), fisconet-notice-fiche-281-10-income-2025/p-099f1005484ad9b5a1718916 (context), overtime-relief-royal-decree-2007-06-03/p-4e0078011b25912abfd88bcb (context), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (cited), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-160e4420d8f4ab4e68a49326 (context), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-d0d0aaaf4afae404c69d6a0b (cited), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-cecef2ba15bc42409d3b7211 (cited), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-2f6bf02d128c6d1fbd1d1c1d (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-f5ff9910d58a05012d1ac260 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-113e5a3ed9cc0ab230fba418 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-7642943eba86c5fd46c4ad46 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-f86e806e252acbe87f81c5ab (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-287dc36de1a066891c939948 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-164afd79d7277336e2973557 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-a371fb6c2402026b724af2f5 (context), various-fiscal-provisions-act-2026-02-10/p-9538f5ae2620ff4d1798990a (context), various-fiscal-provisions-act-2026-02-10/p-ce8b9af85c8cd411f28dd9ee (cited), various-fiscal-provisions-act-2026-02-10/p-6b41d99aff1ab9f8a49869ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7","kind":"threshold","title":"Art. 275^1 WIB 92 (overtime performed from 1 January 2026): overtime withholding exemption of the statutory 24.75% of the overtime-premium base, raised by art. 95/1 KB/WIB 92 to 32.19% for hours with a 20% premium and 41.25% for hours with a 50 or 100% premium, for the first 180 hours, 280 hours for imposed road/rail night or weekend works with electronic presence registration","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden"},{"id":"e2","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren"},{"id":"e3","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002"},{"id":"e4","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag."},{"id":"e5","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert."},{"id":"e6","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of"},{"id":"e7","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e8","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd"},{"id":"e9","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd"},{"id":"e10","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°."},{"id":"e11","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e12","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"het zevende lid wordt opgeheven"},{"id":"e13","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-37e6893031054149d376ced9","quote":"Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd."},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-339778fe3192c901481f11f3","quote":"Aanwezigheidsregistratiesysteem"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon"},{"id":"e16","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor"},{"id":"e17","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"treedt in werking op 01.01.2027"},{"id":"e18","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers"},{"id":"e19","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf"},{"id":"e20","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt"},{"id":"e21","sourceId":"circular-2025-c-53-overtime","passageId":"p-8c40651a50904483d3e73b2c","quote":"wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend"},{"id":"e22","sourceId":"circular-2025-c-53-overtime","passageId":"p-8c40651a50904483d3e73b2c","quote":"180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4"},{"id":"e23","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-649b141c8c5c9cf338028392","quote":"Wat de onderaannemers betreft, is het in dat verband niet vereist dat de overheid die verplichting rechtstreeks aan hen oplegt."},{"id":"e24","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-649b141c8c5c9cf338028392","quote":"Het volstaat dat in het kader van een aanbestedingsprocedure deze verplichting door de overheid wordt opgelegd aan de hoofdaannemer."},{"id":"e25","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-aa00c3b5da4207dc76905d84","quote":"Deze circulaire heeft betrekking op de bezoldigingen betaald of toegekend voor fiscaal voordelige overuren met overwerktoeslag die tot 31.12.2025 worden gepresteerd"},{"id":"e26","sourceId":"belcotax-on-web-brochure-income-2026","passageId":"p-c4744937c4791291d85ce7b3","quote":"(bouw met registratiesysteem)"},{"id":"e27","sourceId":"belcotax-on-web-brochure-income-2026","passageId":"p-68b8dea96f0711f9909810aa","quote":"2.142 = 2.118+2.176"},{"id":"e28","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e29","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"Indien meer dan 180 uren als overwerk zijn gepresteerd"},{"id":"e30","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd"},{"id":"e31","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd"},{"id":"e32","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e33","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023"},{"id":"e34","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"de woorden \"31 december 2024\" worden vervangen door de woorden \"31 december 2025\""},{"id":"e35","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd"},{"id":"e36","sourceId":"programme-act-2025-07-18","passageId":"p-811de9cd5127e512dff09065","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025."},{"id":"e37","sourceId":"belcotax-on-web-preopening-brochure-2026-11-03","passageId":"p-5013211c0d252f68cd16cbb2","quote":"(bouw met registratiesysteem) (*)"},{"id":"e38","sourceId":"belcotax-on-web-preopening-brochure-2026-11-03","passageId":"p-11e0e4d719a414ac3588a05c","quote":"2.142 = 2.118+2.176"},{"id":"e39","sourceId":"belcotax-on-web-preopening-brochure-2026-11-03","passageId":"p-7a1c200cd6f590523eb6c7e9","quote":"beschreven en deze enkel voor inkomstenjaar 2026."},{"id":"e40","sourceId":"belcotax-on-web-preopening-brochure-2026-11-03","passageId":"p-5013211c0d252f68cd16cbb2","quote":"Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen"},{"id":"e41","sourceId":"chamber-dossier-56k1243-income-tax-reform-2026","passageId":"p-855b1ab689f05542785bbe94","quote":"Stemming Kamer 09/07/2026"},{"id":"e42","sourceId":"chamber-dossier-56k1243-income-tax-reform-2026","passageId":"p-855b1ab689f05542785bbe94","quote":"Staatsblad datum 15/07/2026"},{"id":"e43","sourceId":"chamber-dossier-56k1243-income-tax-reform-2026","passageId":"p-855b1ab689f05542785bbe94","quote":"Datum wet 29/07/2026"},{"id":"e44","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-0c61dd0d642cda39f6a10ef7","quote":"elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e45","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e46","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e47","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e48","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-4123cde08d7215830c475750","quote":"W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881"},{"id":"e49","sourceId":"jobsdeal-act-2019-03-23","passageId":"p-ac076f2346391004b686c29e","quote":"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 worden betaald of toegekend."},{"id":"e50","sourceId":"jobsdeal-act-2019-03-23","passageId":"p-4226b8ca2a4b8dce28f61eb4","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 januari 2019."},{"id":"e51","sourceId":"social-agreement-act-2021-12-12","passageId":"p-d8ec13402d2675427262e47e","quote":"en vanaf 1 januari 2022 tot en met 31 december 2022"},{"id":"e52","sourceId":"social-agreement-act-2021-12-12","passageId":"p-4605cce88ad3ee651a3ec062","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2021."},{"id":"e53","sourceId":"itc-royal-decree-annex-iiibis-historical","passageId":"p-fdf04d67218e38d0a9377643","quote":"is van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd"},{"id":"e54","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend"},{"id":"e55","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd"},{"id":"e56","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-d832065191867d7d9993b566","quote":"Het betreft hier enkel de tijdens het belastbaar tijdperk effectief gepresteerde overuren"},{"id":"e57","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-341cfb54b8a62127c6573d6c","quote":"noch wanneer deze betaling gebeurde"},{"id":"e58","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-341cfb54b8a62127c6573d6c","quote":"die in aanmerking komen voor de begrenzing tot 180 uren (bouw met"},{"id":"e59","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :"},{"id":"e60","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e61","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12, 10"},{"id":"e62","sourceId":"kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor","passageId":"p-d0d0aaaf4afae404c69d6a0b","quote":"De derde aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de correctie van het bedrag van de bedrijfsvoorheffing"},{"id":"e63","sourceId":"kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor","passageId":"p-cecef2ba15bc42409d3b7211","quote":"Dit besluit treedt in werking op 1 januari 2027"},{"id":"e64","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724"},{"id":"e65","sourceId":"social-agreement-act-2021-12-12","passageId":"p-d8ec13402d2675427262e47e","quote":"voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2023 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2023 tot en met 30 juni 2023 worden gepresteerd."},{"id":"e66","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-113e5a3ed9cc0ab230fba418","quote":"1° in de eerste zin worden de woorden \"tot en met 31 december 2022\" vervangen door de woorden \"tot en met 31 december 2024\";"},{"id":"e67","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-113e5a3ed9cc0ab230fba418","quote":"2° in de tweede zin worden de woorden \"voor de bezoldigingen die in 2023 worden betaald of toegekend\" vervangen door de woorden \"voor de bezoldigingen die in 2025 worden betaald of toegekend\";"},{"id":"e68","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-113e5a3ed9cc0ab230fba418","quote":"3° in de tweede zin worden de woorden \"de periode van 1 januari 2023 tot en met 30 juni 2023\" vervangen door de woorden \"de periode van 1 januari 2025 tot en met 30 juni 2025\"."},{"id":"e69","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-7642943eba86c5fd46c4ad46","quote":"Dit hoofdstuk treedt in werking op 1 juli 2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend."},{"id":"e70","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek"},{"id":"e71","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling."},{"id":"e72","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-ce8b9af85c8cd411f28dd9ee","quote":"\"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd.\""}],"actor":{"text":"Employers subject to the Act of 5 December 1968 for workers under the Labour Act of 16 March 1971 in category 1 (art. 330 Programme Act of 24 December 2002), recognised temporary work agencies for such workers, and the listed public companies, that withhold payroll tax on remuneration for overtime.","evidenceIds":["e1","e3"]},"action":{"text":"Are exempted from paying over to the Treasury part of the payroll withholding tax on remuneration for overtime that gives right to a legal overtime premium under art. 29 Labour Act or art. 7 of royal decree no. 213 (construction joint committee): the statutory 24.75% of the gross remuneration used as the basis for the overtime premium (third paragraph), which art. 95/1 KB/WIB 92, under the fourth paragraph, raises to 32.19% for an hour with a 20% statutory overtime premium and 41.25% for an hour with a 50 or 100% premium.","evidenceIds":["e1","e2","e4","e45","e46","e47"]},"conditions":[{"text":"The payroll withholding tax must be withheld in full on that remuneration.","evidenceIds":["e1"]},{"text":"The 280-hour ceiling applies only to employers mainly carrying out road works (excluding laying underground pipes and cables) or rail works that the authorities directly or indirectly require at weekends, on public holidays or at night, that use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996, and only for workers who actually performed those works during all overtime hours for which the exemption is claimed; temporary work agencies qualify for agency workers placed with such employers on the same condition of actual works.","evidenceIds":["e6","e7","e8","e18"]},{"text":"Chapter V, section 4 of the Welfare Act is the section 'Aanwezigheidsregistratiesysteem' on presence registration on temporary or mobile construction sites (arts. 31bis ff.).","evidenceIds":["e14","e15"]},{"text":"The employer must prove, with its withholding-tax declaration, that the workers concerned performed overtime giving right to a legal overtime premium in the declared period; the King sets the proof details.","evidenceIds":["e9"]},{"text":"Guidance (circular 2026/C/40, written for overtime performed until 31 December 2025): a subcontractor meets the imposed-schedule condition when the authority imposed weekend, holiday or night work on the main contractor in the tender, because the obligation passes indirectly to subcontractors. The 2026 statute now reads 'rechtstreeks of onrechtstreeks oplegt', which is consistent with that reading; the circular itself does not address the 2026 text.","evidenceIds":["e6","e23","e24","e25"]},{"text":"Employee side, legislation (art. 154bis WIB 92, income-2026 version, for overtime performed from 1 January 2026): the employee's tax reduction uses the same ceilings, 180 hours generally and 280 hours for qualifying road/rail works on condition that the employer uses the presence registration system of chapter V, section 4 of the Welfare Act, but only 'in de mate dat' (to the extent) the workers actually did those works during the overtime hours, not for all exempted hours as art. 2751 requires. The previous version (income 2025) read 'op voorwaarde en in de mate dat' and still had the 180-hour immovable-works ceiling with registration.","evidenceIds":["e28","e29","e30","e31","e32"]},{"text":"Guidance (FOD Financiën notice to employers on fiche 281.10, income 2025, version 1 of 23 January 2026, INSTRUCTION): box 18 covers only overtime hours actually performed during the taxable period, regardless of whether or when the premium was paid or converted into rest, and still has a line for the 180-hour ceiling for construction with a registration system. This concerns the employee's fiche (art. 154bis), not the employer's withholding-tax declaration.","evidenceIds":["e56","e57","e58"]}],"exceptions":[{"text":"The exemption does not apply to overtime that qualifies for the income-tax exemption of art. 38, § 1, first paragraph, 29°/1 (240 voluntary overtime hours) and 30°. The reference to 29°/1 applies to overtime performed from 1 April 2026 (arts. 45 and 46 of the Act of 15 July 2026); before that the paragraph excluded only 30°.","evidenceIds":["e10","e44"]},{"text":"The exemption does not apply either to voluntary overtime that qualifies for the income-tax exemption of the 'relance' hours (art. 9, § 3 of the Act of 31 July 2023); for 2026 that exemption covers 120 such hours performed from 1 January to 31 March 2026 (art. 9, § 1, 4°, added by art. 54 of the Act of 10 February 2026).","evidenceIds":["e70","e71","e72"]}],"timing":[{"text":"Act of 15 July 2026 art. 48 (legislation): the 130-hour base becomes 180 hours (1°), the seventh paragraph is repealed (2°) and the eighth paragraph, which held the 180-hour immovable-works ceiling with registration and the 280-hour road/rail ceiling, is replaced by a road/rail-only 280-hour paragraph that becomes the seventh (3°). The repealed seventh paragraph was the temporary 180-hour ceiling for remuneration paid or granted in 2019-2020 and 2022-2025, as reproduced in the coordinated text of circular 2025/C/53 (guidance). Art. 49: these changes take effect on 1 January 2026 and apply to overtime performed from that date.","evidenceIds":["e11","e12","e13","e20","e21","e22"]},{"text":"Legislation (Programme Act of 18 July 2025, art. 66, effect 1 July 2025 under art. 69): the temporary 180-hour paragraph that the Act of 15 July 2026 repeals (art. 2751, seventh paragraph, inserted by the Act of 23 March 2019 and amended by the Acts of 12 December 2021 and 31 July 2023) had its end date changed from '31 december 2024' to '31 december 2025', and the clause that limited remuneration paid or granted in 2025 to hours performed from 1 January to 30 June 2025 was repealed. The paragraph is keyed to remuneration paid or granted in a period, not to the date the overtime was performed.","evidenceIds":["e33","e34","e35","e36"]},{"text":"From 1 January 2027 the amount not paid over is reduced in proportion to the correction factor of art. 2750/2 WIB 92 (twelfth paragraph in the income-2027 version).","evidenceIds":["e16","e17"]},{"text":"Parliamentary record (SECONDARY, not law): the Chamber fiche of dossier 56K1243 shows the bill adopted in plenary on 9 July 2026; it gives 'Staatsblad datum 15/07/2026' and 'Datum wet 29/07/2026', which swaps the two dates: the Act is dated 15 July 2026 and was published on 29 July 2026, according to the FisconetPlus note. The archived fiche holds only procedural data, not the explanatory memorandum or reports, so it gives no reason for the 2026 overtime changes.","evidenceIds":["e41","e42","e43","e64"]},{"text":"Legislative history of the temporary all-sector paragraph (legislation): art. 7 of the Act of 23 March 2019 inserted it in art. 2751 (130 raised to 180 hours for remuneration paid or granted from 1 January 2019 to 31 December 2020; chapter effect 1 January 2019, art. 8); art. 19 of the Act of 12 December 2021 added remuneration paid or granted from 1 January to 31 December 2022, the 2021 split and, for remuneration paid or granted in 2023, only hours performed from 1 January to 30 June 2023 (effect 1 July 2021, art. 20); art. 7 of the Act of 31 July 2023 (Gazette 5 September 2023, numac 2023044881) moved the end date to 31 December 2024 and, for remuneration paid or granted in 2025, covered hours performed from 1 January to 30 June 2025 (in force 1 July 2023, for remuneration paid or granted from that date, art. 8).","evidenceIds":["e49","e50","e51","e65","e52","e66","e67","e68","e69","e48"]},{"text":"Declaration codes (legislation, annex IIIbis KB/WIB 92 as consolidated by FisconetPlus): the 2024 version (royal decree of 20 December 2024, codes 51/52 for immovable works and 58/59 for the temporary raise) applies to overtime performed from 1 June 2024; the version of the royal decree of 22 July 2026, which repeals codes 51, 52, 58 and 59, applies to remuneration paid or granted from 1 January 2026, and its conversion of a filed 51 or 52 into 44 or 45 covers only overtime performed in calendar year 2026.","evidenceIds":["e53","e54","e55"]},{"text":"From 1 January 2027 the royal decree of 20 November 2026 adds a third withholding-tax return used only to correct the exempted amount that, after the art. 2750/2 correction factor, must still not be paid over; it applies to remuneration paid or granted from that date.","evidenceIds":["e62","e63"]}],"quantities":[{"text":"24.75% of the overtime-premium base; 180 hours per worker per year; 280 hours for qualifying road/rail works; 360 hours applies to the hotel joint committee (not construction).","evidenceIds":["e4","e5","e6","e19"]},{"text":"Guidance (Belcotax-on-web brochure, income 2026): fiche 281.10 item 17.6 still splits overtime hours eligible for the 180-hour ceiling into a general field (2.118) and a 'construction with registration system' field (2.176), totalled in code 305 (field 2.142).","evidenceIds":["e26","e27"]},{"text":"Guidance (Belcotax-on-web pre-opening brochure, version 2.0 of 3 November 2026, a temporary test version limited to income 2026): the same split as the final brochure, field 2.176 'construction with registration system' beside field 2.118, with 2.142 = 2.118 + 2.176.","evidenceIds":["e37","e38","e39","e40"]},{"text":"Rates actually applied (legislation, art. 95/1 KB/WIB 92, version for income 2026): the 24.75% of the third paragraph is raised to 32.19% for an hour with a 20% statutory overtime premium and 41.25% for an hour with a 50 or 100% premium, the maxima art. 2751, fourth paragraph, allows.","evidenceIds":["e45","e46","e47"]},{"text":"The 32.19% and 41.25% rates were set by art. 2 of the royal decree of 3 June 2007 (legislation), which put the overtime paragraph at the head of art. 95/1 KB/WIB 92 for remuneration paid or granted from 1 April 2007 for hours performed as overtime (art. 3); the Justel title note says it was ratified by the Act of 24 July 2008 with effect from its entry into force (that Act is not archived).","evidenceIds":["e59","e60","e61"]}],"limitations":["Sources: FisconetPlus consolidated text of art. 2751 WIB 92 for income 2026 (income-tax-code-art-275-1-income-2026, LEGISLATION, VERIFIED) and income 2027 (income-tax-code-art-275-1-income-2027, FUTURE_EFFECTIVE), and the Act of 15 July 2026 (personal-income-tax-reform-act-2026-07-15, arts. 45 and 48-49). FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs. Circulars 2025/C/53 and 2026/C/40 and the Belcotax-on-web brochure (income 2026, version 1.0 of 4 December 2026) are guidance (INSTRUCTION), not law. Added 2026-12-08: Programme Act of 18 July 2025 (programme-act-2025-07-18, Justel, LEGISLATION, arts. 66 and 69), the Belcotax-on-web pre-opening brochure version 2.0 of 3 November 2026 (belcotax-on-web-preopening-brochure-2026-11-03, INSTRUCTION, temporary test version) and the Chamber fiche of dossier 56K1243 (chamber-dossier-56k1243-income-tax-reform-2026, SECONDARY, preparatory record).","Read with the pre-2026 coordinated text (circular 2025/C/53, no. 17), art. 48, 2° repeals the temporary 180-hour paragraph and art. 48, 3° replaces the immovable-works/road-rail paragraph; so for overtime performed from 1 January 2026, 180 hours for every eligible employer with no registration condition, and the registration condition only for the 280-hour road/rail ceiling. The statute names chapter V, section 4 of the Welfare Act (construction-site presence registration, arts. 31bis ff.), not a named service; whether an equivalent 'other automatic registration method' under art. 31ter, § 1, 2° satisfies the condition, and how 'use' is proven, are not stated.","Open, narrowed (overtime performed in 2025 and paid in 2026). Legislation now verified: Programme Act of 18 July 2025 art. 66 (effect 1 July 2025) ends the temporary all-sector 180-hour paragraph at remuneration paid or granted up to 31 December 2025, and the Act of 15 July 2026 art. 49 applies the new 180/280/360 text only to overtime performed from 1 January 2026. Read together, remuneration paid in 2026 for overtime performed before 2026 would fall under the pre-2026 text without the temporary paragraph: 130 hours generally and 180 hours for immovable works with use of the presence registration system. That is a reading; no archived text states it, and how pre-2026 and 2026 hours combine against one yearly ceiling is not stated. Guidance vs legislation, unresolved: both income-2026 Belcotax brochures (guidance: final version 1.0 of 4 December 2026 and pre-opening test version 2.0 of 3 November 2026) keep field 2.176 'construction with registration system' under the 180-hour ceiling, which the 2026 statute no longer has. The reading above would explain field 2.176, but would also need a 130-hour category for other sectors, which neither brochure has. Neither brochure gives a reason or defines its '(*)' note; the archived Chamber fiche (SECONDARY) holds no explanatory text; the royal decree of 18 August 2025 concerns only withholding-tax annex III. The Acts of 23 March 2019 and 12 December 2021 are now archived (see the follow-up of 2026-12-10); so is the Act of 31 July 2023 that amended the paragraph (numac 2023044881, interprofessional-agreement-2023-2024-act-2023-07-31). The pre-2026 art. 2751 is archived as FisconetPlus's historical versions (income-tax-code-art-275-1-historical); the wording of the pre-2026 seventh and eighth paragraphs was first read from circular 2025/C/53 (guidance) and the amending articles and has now been checked against it (see the follow-up below). On the employee side see the art. 154bis proposition (lk-afe1853b-9049-4d80-aa73-173dbe78ea04) and the legal chain of the temporary increase in lk-dce3d43b-2196-4423-9978-b7db8309f0fb.","Guidance on the 280-hour ceiling (circular 2026/C/40: 'mainly' is a factual question, overtime need not itself fall at night or at weekends, workshop or maintenance hours do not count, a yearly per-worker choice between 180 and 280, user-side conditions for agency workers) concerns overtime performed until 31 December 2025 and is recorded in its own proposition; whether the administration applies it unchanged to the 2026 text is not stated.","Verified 2026-12-08 from income-tax-code-art-154bis-income-2026 (legislation, effective for overtime performed from 1 January 2026): the employee-side tax reduction (art. 154bis, amended by art. 47 of the same Act) and annex III no. 45.2 KB/WIB 92 (withholding-rules-royal-decree-2026-07-24 art. 2) word the 280-hour rule as 'in de mate dat' (to the extent) the worker did those works, whereas art. 2751 requires those works during all exempted overtime hours; the employer exemption follows art. 2751. The correction factor percentages of art. 2750/2 are recorded in the programme-act proposition, not here.","Declaration codes for these claims are in annex IIIbis KB/WIB 92 as amended by overtime-withholding-royal-decree-2026-07-22 (codes 51/52/58/59 repealed, 44/45 for the first 180 hours, 82/83 for road/rail). Flie could at most supply overtime hour totals per worker and work type, and must not claim eligibility. Withholding-tax declarations and fiches 281.10 are made by the employer or social secretariat, not by Flie. Research proposition, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","The title speaks of overtime from 1 January 2026, but the 29°/1 exclusion starts later: the consolidated text says the eleventh paragraph as amended applies to overtime performed from 1 April 2026 (e44). The gloss '240 voluntary overtime hours' comes from art. 43 of the Act of 15 July 2026, not from the quoted paragraph.","Added 9 December 2026: the 24.75% in the title and action is the statutory base; art. 95/1 KB/WIB 92 (itc-royal-decree-art-95-1-income-2026, FisconetPlus, version for income 2026) raises it to 32.19% and 41.25%. Current percentages for both sides: lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7.","Follow-up 2026-12-09: the pre-2026 consolidated art. 2751 is archived as `income-tax-code-art-275-1-historical` (FisconetPlus, LEGISLATION) and was read now. The version applicable from 1 July 2025 (Programme Act of 18 July 2025, arts. 66 and 69) has 130 hours as the base (sixth paragraph); 180 hours for remuneration paid or granted from 1 January 2019 to 31 December 2020 and from 1 January 2022 to 31 December 2025, with the 2021 split (seventh paragraph); and 180 hours for employers doing work on immovable property that use the presence registration system and 280 hours for qualifying road/rail works, with no end date (eighth paragraph). The version with effect from 1 January 2026 (Act of 15 July 2026, arts. 48 and 49, overtime performed from that date) has 180 hours, the seventh paragraph repealed and the road/rail-only 280-hour paragraph. This confirms the wording taken from circular 2025/C/53 and the reading of art. 48, 2° and 3° above. FisconetPlus is an administrative consolidation; it does not say how pre-2026 overtime paid in 2026 is treated, so the open point stays open.","Follow-up 2026-12-10: newly archived legislation read: the Act of 23 March 2019 (jobsdeal-act-2019-03-23, arts. 7 and 8) and the Act of 12 December 2021 (social-agreement-act-2021-12-12, arts. 19 and 20), which confirm the dates of the temporary 180-hour paragraph taken from circular 2025/C/53 and FisconetPlus; the royal decree of 3 June 2007 (overtime-relief-royal-decree-2007-06-03, arts. 2 and 3), which set the 32.19% and 41.25% rates from 1 April 2007; the historical annex IIIbis (itc-royal-decree-annex-iiibis-historical) and the royal decree of 20 November 2026 (kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor, in force 1 January 2027). The Act of 31 July 2023 that amended arts. 154bis and 2751 (numac 2023044881, Gazette 5 September 2023) is archived as `interprofessional-agreement-2023-2024-act-2023-07-31` (arts. 7 to 9 read); the archived `various-fiscal-provisions-act-2023-07-31` (numac 2023044178, Gazette 23 August 2023) is a different Act that amends neither article. Overtime performed in 2025 and paid in 2026 stays open, narrowed: the 2026 annex IIIbis applies by its own terms to all remuneration paid from 1 January 2026 and no longer has codes 51/52/58/59, so on the declaration side no code is left for hours 131-180 performed in 2025 at an immovable-works employer, while the statute's 2026 ceilings apply only to overtime performed from 2026; no text says which ceiling or code applies. Guidance only (notice on fiche 281.10 for income 2025): the employee's fiche counts hours in the year they were performed, whenever paid, which would put 2025 hours on the income-2025 fiche; it does not address the withholding exemption and does not explain field 2.176 on the income-2026 fiche. Register note (not edited here): conflict row 20 of Q-e694eb3e reads 'Law: 24.75%'; art. 2751 indeed sets 24.75% but empowers the King to raise it, and art. 95/1 KB/WIB 92 (royal decree of 3 June 2007, legislation) raises it to 32.19% and 41.25%, so the FOD page's rates match the law and the row looks out of date.","LR5 improvement 2026-12-10: the statutory 24.75% is not the amount finally not paid over: art. 95/1 KB/WIB 92 raises it to 32.19% (20% premium) and 41.25% (50 or 100% premium), the rates actually applied. 'Art. 2751' in the extracted texts and in the claims is art. 275^1 (275/1); the superscript was lost in extraction."]}
```

## lk-ea93723f-b631-4a02-9264-1f6b881e83e5

- inputSha256: `7f32921c9cc4c7cfcda1472d0484164dd9d338a06314671e171f2f01fcf8de5f`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-013b6b182cb3b2109b2955d9 (context), fps-employment-posting-sheet-pc124-en/p-29f947f3d4087f1f112dc06d (cited), fps-employment-posting-sheet-pc124-en/p-b5ba5eeb681e0dfd6db0b8ed (context), fps-employment-posting-sheet-pc124-fr/p-8e85cc4cd1897171ba6a3cdf (context), fps-employment-posting-sheet-pc124-fr/p-48b1e17ca882709eafe39897 (cited), fps-employment-posting-sheet-pc124-fr/p-bd602421f64c118b4668de02 (cited), fps-employment-posting-sheet-pc124-fr/p-dbf3cc9ba37838441066c7d4 (context), pc124-stamps-cao-binding-2014-04-28/p-fa86859a2fb31bd71b1d652a (context), pc124-stamps-cao-binding-2014-04-28/p-726053c70b24f257cf75fc3b (cited), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (cited), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ea93723f-b631-4a02-9264-1f6b881e83e5","kind":"obligation","title":"PC 124 employers and temporary work agencies must follow OPOC's fidelity-stamp guidelines; the CLA runs from 1 September 2013","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-29f947f3d4087f1f112dc06d","quote":"Art. 24. The employers and temporary work agencies referred to in Article 1 must comply with the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-48b1e17ca882709eafe39897","quote":"Art. 24. Les employeurs et les agences d'intérim visés à l'article 1er sont tenus de se conformer aux"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-bd602421f64c118b4668de02","quote":"Art. 26. La présente convention collective de travail entre en vigueur le 1 er septembre 2013. Elle est"},{"id":"e4","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-726053c70b24f257cf75fc3b","quote":"Art. 24. De in artikel 1 bedoelde werkgevers en uitzendkantoren dienen de richtlijnen na te leven die door het in artikel 6 bedoelde inningsorganisme worden verspreid in uitvoering van deze collectieve arbeidsovereenkomst."},{"id":"e5","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-3225c4af9b6ef6a930554311","quote":"28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e6","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e7","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e8","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers and temporary work agencies within the fidelity stamps CLA.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Must comply with the guidelines issued by the collecting body OPOC/PDOK in implementation of the CLA.","evidenceIds":["e1","e2","e4"]},"timing":[{"text":"CLA in force from 1 September 2013 for an indefinite period.","evidenceIds":["e3","e7","e8"]},{"text":"The stamps agreement of 12 September 2013 (117345/CO/124) is in force from 1 September 2013 and was made generally binding by the royal decree of 28 April 2014 (Belgian Official Gazette of 19 August 2014). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 September 2013.","evidenceIds":["e5","e6","e7","e9","e10"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. The agreement text and the royal decrees that make it generally binding are archived separately (see the next limitation); amendments after 2019 were not checked.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. Both royal decrees that make these agreements generally binding are archived with the agreement text annexed: pc124-stamps-cao-binding-2014-04-28 (royal decree of 28 April 2014, Belgian Official Gazette of 19 August 2014) and pc124-stamps-cao-binding-2019-06-23 (royal decree of 23 June 2019, Belgian Official Gazette of 11 July 2019). The 2019 agreement changes only art. 1, not arts. 24 and 26. The collecting body of article 6 is OPOC/PDOK (Employers' Office for the Organisation and Control of Welfare Schemes).","The guidelines themselves are not in the archive.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."]}
```

## lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e

- inputSha256: `fc09c56e17c2558242d1525e787c101dc6ba997686b1e2ba49f75e61bc308c6b`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context), joint-committees-royal-decree-1978-07-05/p-33c70f62a610c81af3733292 (cited), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (context), joint-committees-royal-decree-1978-07-05/p-2d256f3b52ab01cb9aee596a (cited), joint-committees-royal-decree-1978-07-05/p-7261c85e9c68e6560900f98c (cited), joint-committees-royal-decree-1978-07-05/p-13e62444c095453b7a842f99 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e","kind":"definition","title":"Joint Committee for white-collar staff of the chemical industry (royal decree of 5 July 1978, art. 1, § 2, 2): undertakings that make, process, pack, trade or distribute chemical products, medicines excluded, or make and process synthetic products","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers."},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden."},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-7261c85e9c68e6560900f98c","quote":"_ verf, vernis, email, plamuur, stofverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"geneesmiddelen voor mens of dier uitgesloten"}],"actor":{"text":"Employees who mainly do intellectual work, and their employers.","evidenceIds":["e1"]},"action":{"text":"Fall under this committee where the undertaking, for its own account or for third parties, makes, processes, works, packs, trades or distributes chemical products, or makes synthetic products and processes them when no technique or skill proper to another branch is needed; related design offices are included.","evidenceIds":["e2"]},"conditions":[{"text":"The text lists sectors as examples; they include products for the construction industry, such as paint, varnish and sealants.","evidenceIds":["e3"]}],"exceptions":[{"text":"Undertakings under the Joint Committee for large retail businesses, for department stores, or for food businesses with many branches.","evidenceIds":["e4"]},{"text":"Medicines for humans or animals.","evidenceIds":["e5"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Amendments after the archived consolidation (updated to 17 March 2015) are not verified, so current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For this committee the definition names undertakings that engage in ('zich bezighouden met') the listed activities; unlike the definition of the metal committee in the same article it does not say 'mainly' (hoofdzakelijk). According to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) the main activity decides in principle, with exceptions. This text alone cannot establish the committee for a given company.","The definition excludes medicines for humans or animals, yet the example list (p-7261c85e9c68e6560900f98c) still names the production of medicines; the text does not reconcile the two and this record does not resolve it.","The manual-worker chemical committee (art. 1, § 1, 2) has other exclusions: undertakings under the committees for pharmacies and tarification services and for wholesale distributors of medicines.","Split on 23 December 2026 from lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d; this record states only the scope of the committee for white-collar staff of the chemical industry.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d","evidenceIds":["e2"],"note":"Atomic successor: the scope of the committee for white-collar staff of the chemical industry."}]}
```

## lk-fc723314-44ed-4915-8df0-a625117e7ab8

- inputSha256: `a562323db576da5f8f8435c35b1257b253f2a528bcd077f5e55e4eb263efd557`
- dependencyDigests: `{}`
- passages: joint-subcommittees-royal-decree-1985-03-13/p-bb3918a86ed5971323250df1 (context), joint-subcommittees-royal-decree-1985-03-13/p-9972530511d59e4ff1b0966e (cited), joint-subcommittees-royal-decree-1985-03-13/p-8965a4b8e62645e9a98440ca (cited), joint-subcommittees-royal-decree-1985-03-13/p-e367f87c55232d5dc054bf74 (context), joint-subcommittees-royal-decree-1985-03-13/p-ce33cd4db86655bbf47faecd (cited), joint-subcommittees-royal-decree-1985-03-13/p-2021504232c8b42fe26d2d76 (context), joint-subcommittees-royal-decree-1985-03-13/p-6ed01121a9eb340ab3b83468 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc723314-44ed-4915-8df0-a625117e7ab8","kind":"definition","title":"Joint sub-committee for bodywork: manual workers of undertakings mainly repairing or building vehicle bodies and chassis, not under the metal-construction or garage committees (royal decree of 13 March 1985, art. 1, 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers."},{"id":"e2","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-ce33cd4db86655bbf47faecd","quote":"Inwerkingtreding : 26 april 1985"},{"id":"e3","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"2. Paritair Subcomité voor het koetswerk, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw of het Paritair Comité voor het garagebedrijf, zich hoofdzakelijk bezighouden met :"},{"id":"e4","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"a) de herstelling van plaatwerk en spuitwerk van het koetswerk van motorvoertuigen;"},{"id":"e5","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"b) de ombouw, de herstelling of het rechten van chassis van al dan niet gemotoriseerde wegvoertuigen;"},{"id":"e6","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"c) de constructie en de ombouw, in beperkte serie en buiten serie, van het koetswerk van al dan niet gemotoriseerde wegvoertuigen, van cabines, aanhangwagens en opleggers; onder beperkte serie en buiten serie moet begrepen worden de vervaardiging op niet-industriële basis."},{"id":"e7","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit."},{"id":"e8","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"(1)<KB 2012-10-24/12, art. 1, 008; Inwerkingtreding : 23-12-2012>"}],"actor":{"text":"Joint Sub-committee for bodywork (Paritair Subcomité voor het koetswerk), set up by art. 1, 2 of the royal decree of 13 March 1985.","evidenceIds":["e3"]},"action":{"text":"Is competent for manual workers and their employers in undertakings that mainly carry out: a) repair of sheet-metal and paintwork of motor-vehicle bodies; b) conversion, repair or straightening of chassis of road vehicles, motorised or not; c) construction and conversion, in limited series and outside series (manufacture on a non-industrial basis), of bodies of road vehicles, cabins, trailers and semi-trailers.","evidenceIds":["e1","e3","e4","e5","e6"]},"exceptions":[{"text":"Excluded: undertakings under the Joint Committee for metal, machine and electrical construction or the Joint Committee for garages.","evidenceIds":["e3"]},{"text":"Excluded: undertakings assimilated to undertakings carrying out only logistics for third parties as defined in the scope of the Joint Committee for transport and logistics, unless those activities are an inseparable part of a trading activity (paragraph after point c) of item 2; inserted with effect from 23 December 2012).","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-10b7fb97448270846311042ef37c0929; reading of the royal decree of 13 March 1985 setting up joint sub-committees for sectors related to metal, machine and electrical construction (Gazette 16 April 1985, numac 1985012194), Justel consolidated text updated to 13 December 2012.","Archived metadata: entry into force 26 April 1985; the latest amendment included in art. 1 is in force since 23 December 2012 (royal decree of 24 October 2012, art. 1). The list of amendments on the archived page also names a royal decree of 18 April 2023 (published 11 May 2023), but only for art. 2 (number of members). Other amendments or a repeal after the archived consolidation of 13 December 2012 are not verified; current applicability is unverified. Sub-committee numbers (such as 149.0x) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For this sub-committee the text looks at what the undertaking mainly does ('hoofdzakelijk') and at the worker category, which this text alone cannot establish for a given company; other scope decrees can use another test.","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","The logistics-exclusion sentence appears identically after items 1 and 2 of art. 1 in the cited passage (and after item 4 in the next passage); e7 is the one closing item 2 (bodywork).","Relevance to construction: none known; the record is kept for completeness of the art. 1 scope boundaries next to PC 124 and the electricians' sub-committee.","LR5 improvement 2026-12-11: split from the compound record lk-5e6669cd-b650-4be2-8067-ff4f866660c9, which defined three sub-committees with different scopes and exclusions in one proposition and stated none of their exclusions. This record is based on the same archived consolidated art. 1; the original keeps its text, evidence and history.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from joint-subcommittees-royal-decree-1985-03-13 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"1985-04-26","evidenceIds":["e2"],"note":"Entry into force of the royal decree of 13 March 1985 according to the archived Justel metadata."},"applicationUntil":{"status":"UNKNOWN","note":"The archived consolidation (updated to 13 December 2012) shows no end date; later amendments or repeal were not verified."},"transitional":[{"text":"The logistics exclusion was inserted by the royal decree of 24 October 2012, art. 1, in force 23 December 2012 according to the Justel note.","evidenceIds":["e7","e8"]}],"verifiedOn":"2026-12-11"},"relationships":[{"type":"SPLIT_FROM","target":"lk-5e6669cd-b650-4be2-8067-ff4f866660c9","evidenceIds":["e3"],"note":"Atomic successor: the bodywork sub-committee (art. 1, 2), with its committee and logistics exclusions."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### labour-act-1971 p-8cbac2e29f3698bfaeef673f (context by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c)

```text
§ 7. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten gelden als arbeidsduur voor de berekening van de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus.
§ 8. De grenzen vastgesteld in paragraaf 3, 4° en 5°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel.
§ 9. Het verzoek van de werknemer bedoeld in paragraaf 1, eerste lid, kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in paragraaf 1, eerste lid, behalve om redenen die vreemd zijn aan dit verzoek.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-b58b64eeb717814fbde42e44 (cited by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c)

```text
Art. 21. <W 1989-12-22/31, art. 189, 006; Inwerkingtreding : 09-01-1990> De duur van elke werkperiode mag niet korter zijn dan drie uren. Deze duur kan gewijzigd worden door de Koning of door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
Onverminderd de bepalingen van het eerste lid, kan de Koning voorwaarden stellen aan de verdeling van prestaties in verschillende werkperiodes tijdens eenzelfde dag.
```

### labour-act-1971 p-795b506a007f075e003e403d (context by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c)

```text
Art. 22. <KBN225 07-12-1983, art. 1> De bij (de artikelen 19 en 20 en de krachtens artikel 20bis) bepaalde grenzen mogen worden overschreden : <W 1985-01-22/30, art. 77, 002>
1° wanneer (arbeid in opeenvolgende ploegen wordt verricht); <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1997>
2° voor het uitvoeren van werken die wegens hun aard niet mogen worden onderbroken;
3° voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat deze grenzen niet gedurende méér dan zeven dagen per werknemer en per kalenderjaar worden overschreden.
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073)

```text
Art. 19. De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week.
Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever.
Op verzoek van het bevoegde Paritair Comité, kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :
1° de vervoerondernemingen;
2° de werknemers tewerkgesteld aan vervoerwerken;
3° de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht.
Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen.
De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen.
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (context by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-1e61fc96-47f0-4145-9d78-6d4f291e2e8c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d30da88df3cd0277dbb441b3 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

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

### circular-2020-c-38-withholding-exemption-construction-teams p-b48bf6f85b557ca01570ac17 (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
22. Welke bewijsstukken moet de werkgever of het uitzendkantoor kunnen voorleggen?
De werkgever die of het uitzendkantoor dat aanspraak wenst te maken op de vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid, draagt de bewijslast ervan. De werkgever of het uitzendkantoor moet het bewijs kunnen leveren van de feitelijke elementen die aanleiding geven voor de vrijstelling. Registratie op de werven is daarbij een mogelijk bewijsmiddel.
De werkgever en het uitzendkantoor kunnen ook een nominatieve lijst ter beschikking van de administratie houden met daarin, voor elke werknemer, de volledige identiteit en de periode van het jaar gedurende dewelke die werknemer ploegenarbeid heeft verricht. De administratie kan steeds de juistheid van de gegevens vermeld in dit document nagaan en daartoe de nodige bewijsstukken opvragen en onderzoeken.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-32b36fa593396f42b8bf341e (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
23. Vanaf wanneer kan deze steunmaatregel worden toegepast?
Deze nieuwe steunmaatregel is van toepassing op de bezoldigingen betaald of toegekend vanaf 01.01.2018.
Interne ref.: 713.455/3
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d0fe7b2ba960b90ab893cc41 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Artikel 2755, WIB 92
```

### circular-2020-c-38-withholding-exemption-construction-teams p-6490e9c4b767e939e1318d64 (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
§ 1. De ondernemingen waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 pct. van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling voorzien in dit artikel wordt gevraagd ploegenarbeid hebben verricht tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze vrijstelling van doorstorting van de bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid zijn tewerkgesteld. Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet meegerekend in de noemer.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-4378bc5f9a5a0216fceb0c33 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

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

### itc-royal-decree-annex-iiiter-income-2026 p-46a8eda6f295537358608914 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
d) het bedrag van de betaalde bruto belastbare bezoldigingen;
e) het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing en een gedetailleerde berekening van die bedrijfsvoorheffing;
f) een gedetailleerde berekening van de in artikel 2754, tweede lid van het voormelde Wetboek bedoelde fictieve bedrijfsvoorheffing;
3° het totaal bedrag van de bezoldigingen en van de ingehouden bedrijfsvoorheffing;
4° het totaal bedrag van de forfaitaire bezoldigingen en van de fictieve bedrijfsvoorheffing;
2. wat de in een andere lidstaat van de Europese Unie geregistreerde schepen betreft:
- een afschrift van de zeebrief die voor elk van de betrokken schepen is uitgereikt of een document vergelijkbaar met die zeebrief, waaruit onomstotelijk blijkt dat het betreffende schip in een lidstaat van de Europese Unie is geregistreerd. Dit document moet steeds worden toegevoegd;
- een nominatieve lijst per schip met daarop dezelfde gegevens als vermeld onder 1, tweede streepje hiervoor.
V. De in artikel 952, § 1, derde lid, 5°, a) en c) bedoelde schuldenaars:
Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin per maand, voor elke werknemer die ploegenarbeid heeft verricht:
- de volledige identiteit;
- het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen;
- in voorkomend geval, het aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- het totaal aantal effectief gepresteerde arbeidsuren;
- in voorkomend geval, het totaal aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald;
- de overeenkomstig artikel 31, tweede lid, 1° en 2°, van het Wetboek van de inkomstenbelastingen 1992, vastgestelde belastbare bezoldigingen die aan de werknemer wordt betaald of toegekend, met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- het bedrag van de ploegenpremie die voor de geleverde prestaties van die maand werd betaald of toegekend.
V/1. De in artikel 952, § 1, derde lid, 5°, b, bedoelde schuldenaars:
Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin per maand, voor elke werknemer die nachtarbeid heeft verricht:
```

### itc-royal-decree-annex-iiiter-income-2026 p-1a304bfcedca2274bf8d636c (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
- de volledige identiteit;
- het aantal effectief in nachtarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een nachtpremie heeft verkregen;
- het aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in nachtarbeid en hiervoor eveneens een nachtpremie zou hebben verkregen;
- het totaal aantal effectief gepresteerde arbeidsuren;
- het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald;
- de overeenkomstig artikel 31, tweede lid, 1° en 2°, van het Wetboek van de inkomstenbelastingen 1992, vastgestelde belastbare bezoldigingen die aan de werknemer wordt betaald of toegekend, met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- het bedrag van de nachtpremie die voor de geleverde prestaties van die maand werd betaald of toegekend.
V/2. De in artikel 952, § 1, derde lid, 5°, d), bedoelde schuldenaars:
Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin per maand, voor elke werknemer die in de systeemvaart is tewerkgesteld:
- de volledige identiteit;
- het percentage van de werktijd waarin de werknemer in het regime van de systeemvaart is tewerkgesteld;
- de overeenkomstig artikel 31, tweede lid, 1° en 2°, van het Wetboek van de inkomstenbelastingen 1992, vastgestelde belastbare bezoldigingen die aan de werknemer wordt betaald of toegekend, met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- het bedrag van de systeemvaartpremie die voor de geleverde prestaties van die maand werd betaald of toegekend.
V/3. De in artikel 952, § 1, derde lid, 5°, e), bedoelde schuldenaars:
Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin per maand, voor elke werknemer die in ploegverband werken in onroerende staat op locatie heeft verricht:
- de volledige identiteit;
- het aantal effectief gepresteerde arbeidsuren waarin in ploegverband werken in onroerende staat op locatie werden verricht;
- in voorkomend geval, het aantal uur waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, werken in onroerende staat op locatie zou hebben verricht, en waarvoor het loon door de werkgever werd doorbetaald;
```

### itc-royal-decree-annex-iiiter-income-2026 p-b1b11550d7a851c63c68f4d2 (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
- het totaal aantal effectief gepresteerde arbeidsuren;
- in voorkomend geval het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald;
- de identificatie van de locatie of locaties waar de werknemer in ploegverband de werken in onroerende staat op locatie heeft verricht;
- de overeenkomstig artikel 31, tweede lid, 1° en 2°, van het Wetboek van de inkomstenbelastingen 1992, vastgestelde belastbare bezoldigingen die aan de werknemer wordt betaald of toegekend, met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- het bedrag van het betaalde of toegekende bruto-uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage.
Deze schuldenaars houden voor elke locatie waar in ploegverband de werken in onroerende staat worden verricht, het bewijs ter beschikking van de administratie dat:
- ofwel de aanmelding bij de Rijksdienst van Sociale Zekerheid werd gedaan overeenkomstig artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- ofwel artikel 30bis van de voormelde wet van 27 juni 1969 geen aanmelding vereist.
VI. De in artikel 952, § 1, derde lid, 6°, bedoelde schuldenaars:
Deze schuldenaars moeten ter beschikking houden van de administratie:
1° wat de sportbeoefenaars betreft die op 1 januari van het jaar dat volgt op dat waarin de vrijstelling wordt gevraagd, niet de leeftijd van 26 jaar hebben bereikt:
- de volledige identiteit;
- in voorkomend geval, het nationaal nummer;
- het bedrag van de betaalde bruto belastbare bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing en een gedetailleerde berekening van die bedrijfsvoorheffing;
- het bewijs dat gedurende de periode waarop de vrijstelling betrekking heeft, de sportbeoefenaars aan wie die bezoldigingen werden betaald of toegekend, sportprestaties hebben geleverd voor de schuldenaar van de bedrijfsvoorheffing.
- in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is;
2° wat de niet in 1° bedoelde sportbeoefenaars betreft:
- de volledige identiteit;
```

### itc-royal-decree-annex-iiiter-income-2026 p-c758c1a81aa0c8237f5b51fd (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
- in voorkomend geval, het nationaal nummer;
- het bedrag van de betaalde bruto belastbare bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing en een gedetailleerde berekening van die bedrijfsvoorheffing;
- het bewijs dat gedurende de periode waarop de vrijstelling betrekking heeft, de sportbeoefenaars aan wie die bezoldigingen werden betaald of toegekend, sportprestaties hebben geleverd voor de schuldenaar van de bedrijfsvoorheffing;
- het bewijs dat 55 % van de vrijstelling van doorstorting van bedrijfsvoorheffing werd besteed aan de opleiding van jonge sportbeoefenaars zoals omschreven in artikel 2756, tweede en derde lid, van het Wetboek van de inkomstenbelastingen 1992.
- in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is.
VII. Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin voor elke werknemer:
- de volledige identiteit;
- het nationaal nummer;
- het totaal bedrag van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal bedrag van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
In voorkomend geval moeten deze schuldenaars de nominatieve lijst opsplitsen in een lijst met de werknemers beoogd in artikel 952, § 1, tweede lid, en een lijst met de andere werknemers.
VIII. De in artikel 952, § 1, derde lid, 8° en 9°, bedoelde werkgevers, hiermee gelijkgestelde vennootschappen en ondernemingen die erkend zijn voor uitzendarbeid:
De werkgevers, de hiermee gelijkgestelde vennootschappen, evenals de ondernemingen die erkend zijn voor uitzendarbeid die in de plaats van de werkgever de tijdelijke vrijstelling van doorstorting van de bedrijfsvoorheffing verkrijgen, houden voor elke investering waarvoor een formulier als bedoeld in artikel 2758, § 5, van het Wetboek van de inkomstenbelastingen 1992 is overgelegd de volgende gegevens en documenten ter beschikking van de administratie:
a) de volledige identiteit van de werkgever of in voorkomend geval de hiermee gelijkgestelde vennootschap met vermelding van het nationaal nummer of het refertenummer als schuldenaar inzake bedrijfsvoorheffing;
b) een kopie van het geldig overgelegde formulier, bedoeld in artikel 2758, § 5, van het hetzelfde Wetboek;
c) een overzicht van het gemiddelde aantal werknemers, uitgedrukt in voltijds equivalenten, die zijn tewerkgesteld in de inrichting waar de investering is verricht, met inbegrip van de uitzendkrachten die door een onderneming die erkend is voor uitzendarbeid in deze inrichting worden tewerkgesteld, voor elk belastbaar tijdperk dat werd afgesloten vanaf de 12de maand voorafgaand aan de overlegging van het in artikel 2758, § 5, van hetzelfde Wetboek, bedoelde formulier.
De werkgevers, de hiermee gelijkgestelde vennootschappen en de ondernemingen die erkend zijn voor uitzendarbeid houden een nominatieve lijst ter beschikking van de administratie met daarin voor elke werknemer die een door hen betaalde of toegekende in artikel 952, § 1, derde lid, 8° en 9°, bedoelde bezoldiging ontvangt:
a) de volledige identiteit alsmede, in voorkomend geval, het nationaal nummer;
b) de datum van indiensttreding en in voorkomend geval de datum van uitdiensttreding zoals die in de onmiddellijke aangifte van tewerkstelling (DIMONA) zijn vermeld;
```

### kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 p-b9ddc3f78ce1c643153cad80 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
e) het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
f) in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is.";
k) in het punt VIII, derde lid, wordt de bepaling onder a) opgeheven;
l) het punt IX, eerste lid, wordt aangevuld met een streepje, luidende:
"- in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is.".
```

### kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 p-55f322ab5f93bc0494595b75 (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Art. 4. De artikelen 1, 2, b) tot d) en f) tot g) en 3, b) tot l) van dit koninklijk besluit zijn van toepassing op de vanaf 1 april 2022 betaalde of toegekende bezoldigingen.
```

### kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 p-1e5ecad694676ac0b849ae3d (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Artikel 2, a) en e) van dit koninklijk besluit zijn van toepassing op de vanaf 1 juli 2022 betaalde of toegekende bezoldigingen.
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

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

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e; excerpt; retrieve the complete passage with source.passages)

```text
[... 2676 characters before]
indejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 % van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitti
[... 527 characters after]
```

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### joint-subcommittees-royal-decree-1985-03-13 p-bb3918a86ed5971323250df1 (context by lk-2fcf194e-7b2d-4078-b3b5-d2e88fc6be19, lk-fc723314-44ed-4915-8df0-a625117e7ab8)

```text
Tekst
```

### joint-subcommittees-royal-decree-1985-03-13 p-9972530511d59e4ff1b0966e (cited by lk-2fcf194e-7b2d-4078-b3b5-d2e88fc6be19, lk-fc723314-44ed-4915-8df0-a625117e7ab8)

```text
Artikel 1.De hiernavolgende paritaire subcomités worden opgericht, bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers.
1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden : verlichting, drijfkracht, verwarming, produktiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;
b) de groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, uitgezonderd deze toestellen welke specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;
c) de radio- en teledistributie;
d) het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;
e) de installatie van veiligheidsapparaten.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
2. Paritair Subcomité voor het koetswerk, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw of het Paritair Comité voor het garagebedrijf, zich hoofdzakelijk bezighouden met :
a) de herstelling van plaatwerk en spuitwerk van het koetswerk van motorvoertuigen;
b) de ombouw, de herstelling of het rechten van chassis van al dan niet gemotoriseerde wegvoertuigen;
c) de constructie en de ombouw, in beperkte serie en buiten serie, van het koetswerk van al dan niet gemotoriseerde wegvoertuigen, van cabines, aanhangwagens en opleggers; onder beperkte serie en buiten serie moet begrepen worden de vervaardiging op niet-industriële basis.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
3. Paritair Subcomité voor de edele metalen, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, zich hoofdzakelijk bezighouden met :
a) de fabricage van en de herstelling, onderhoud en/of handel (invoer, uitvoer, groot- en/of kleinhandel) van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
b) het vergulden, verzilveren, rhodiëren van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
c) het polijsten van horlogerieartikelen, juwelen, goud- en/of zilverwerk;
d) de fabricage en de herstelling van de medailles in alle metalen;
e) het graveren op edele metalen;
f) het zetten van edelstenen.
```

### joint-subcommittees-royal-decree-1985-03-13 p-8965a4b8e62645e9a98440ca (cited by lk-2fcf194e-7b2d-4078-b3b5-d2e88fc6be19, lk-fc723314-44ed-4915-8df0-a625117e7ab8)

```text
4. Paritair Subcomité voor de metaalhandel, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de groothandel (met inbegrip van de import-export) of de kleinhandel in de hieronder vermelde ontwerpen, zelfs indien zij deze voorwerpen en/of toestellen gewoonlijk bewerken, afwerken, onderhouden, herstellen of plaatsen, voor zover deze ondernemingen niet ressorteren onder het Paritair Subcomité voor de elektriciens : installatie en distributie of onder het Paritair Subcomité voor de edele metalen :
1° materieel voor de burgerlijke bouwkunde en/of voor intern transport,
2° fietsen,
3° landbouwmateriaal, met inbegrip van de landbouwtractoren,
4° elektrische en elektronische toestellen en materieel die specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen,
5° mechanische, elektrische of elektronische kantoormachines,
6° evenals elk ander voorwerp in metaal en/of mechanisch toestel;
b) de handel in kroonluchters;
c) de handel in sanitair en centrale verwarming zonder plaatsing;
d) de exploitatie, met inbegrip van de herstelling of het onderhoud van verkoopautomaten, biljarten en andere elektrische of elektronische spelen.
e) [1 het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen voor ondernemingen die vallen onder de bevoegdheid van het Paritair Subcomité voor de metaalhandel of voor in het buitenland gevestigde ondernemingen, die een zelfde activiteit uitoefenen zoals bepaald in dit punt, op voorwaarde dat deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit. Onder het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen wordt verstaan : het opslaan, het stouwen, het verzenden, het verpakken of herverpakken in kleinere eenheden, het merken of alle andere activiteiten gericht op de bewaring, de verkoop of de levering van goederen. Het paritair subcomité is niet bevoegd wanneer de onderneming hoofdzakelijk het vervoer voor rekening van derden verricht of wanneer zij valt onder de bevoegdheid van het Paritair Comité voor het havenbedrijf.]1
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
----------
(1)<KB 2012-10-24/12, art. 1, 008; Inwerkingtreding : 23-12-2012>
```

### joint-subcommittees-royal-decree-1985-03-13 p-e367f87c55232d5dc054bf74 (context by lk-2fcf194e-7b2d-4078-b3b5-d2e88fc6be19, lk-fc723314-44ed-4915-8df0-a625117e7ab8)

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
Dossiernummer : 1985031335
Naar boven
Naar boven
```

### joint-subcommittees-royal-decree-1985-03-13 p-ce33cd4db86655bbf47faecd (cited by lk-2fcf194e-7b2d-4078-b3b5-d2e88fc6be19, lk-fc723314-44ed-4915-8df0-a625117e7ab8)

```text
Titel
1985012194
13 MAART 1985. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 05-10-1985 en tekstbijwerking tot 13-12-2012)
Bron: Tewerkstelling en Arbeid
Publicatie: 16 april 1985
Nummer: 1985012194
bladzijde: 5207
Dossiernummer: 1985-03-13/35
Inwerkingtreding : 26 april 1985
7 gearchiveerde versies
5 uitvoeringbesluiten
```

### joint-subcommittees-royal-decree-1985-03-13 p-2021504232c8b42fe26d2d76 (context by lk-2fcf194e-7b2d-4078-b3b5-d2e88fc6be19, lk-fc723314-44ed-4915-8df0-a625117e7ab8)

```text
Inhoudstafel
```

### fps-employment-posting-sheet-pc124-fr p-2d49c0ced609616351d8ab96 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 15. La présente convention collective de travail entre en vigueur le 1 er juillet 2014. Elle est conclue
pour une durée indéterminée
CP 124 11
Dernière adaptation: 13/10/2026
2.2 Primes/Indemnités
2.2.1 Timbres fidélité
CCT du 12 septembre 2013 (117345) (A.R. 28/04/2014 - M.B. 19/08/2014)
modifiée par la CCT du 14 février 2019 (151099) (A.R. 23/06/2019 –M.B. 11/07/2019)
Art.1§2 est modifié par la CCT 151099
Art.1§3 est ajouté par la CCT 151099
2.2.1.1 Champ d'application
```

### fps-employment-posting-sheet-pc124-fr p-dc807e46c9af2adbd467f22a (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Article 1er. § 1. La présente convention s'applique également aux intérimaires occupés chez une
entreprise visée à l'alinéa1er, et aux agences d'intérim qui les mettent à disposition.
Conformément à la disposition de l'article 12 de la loi du 24 juillet 1987 sur le travail temporaire, le
travail intérimaire et la mise de travailleurs à la disposition d'utilisateurs, cette convention s'applique
également aux intérimaires occupés chez une entreprise visée à l'alinéa 1, et aux agences d'intérim
qui les mettent à disposition.
La présente convention collective de travail ne s'applique pas aux occupations des personnes avec un
contrat d'occupation d'étudiants, visé au Titre VII de la loi du 3 juillet 1978 relative aux contrats de
travail.
```

### fps-employment-posting-sheet-pc124-fr p-e72561bcb6bb98560d00da61 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
§ 2. Conformément à l'article 5 de la loi du 5 mars 2002 transposant la directive 96/71/CE du
Parlement européen et du Conseil du 16 décembre 1996 concernant le détachement de travailleurs
effectué dans le cadre d'une prestation de services et instaurant un régime simplifié pour la tenue de
documents sociaux par les entreprises qui détachent des travailleurs en Belgique, les timbres fidélité
et les timbres intempéries visés par la présente convention appartiennent aux conditions de travail et
de salaire que doit respecter un employeur étranger qui occupe des travailleurs étrangers en Belgique
et dont l'activité relève de la compétence de la Commission paritaire de la construction.
Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la
valorisation des timbres fidélité ne s'appliquent toutefois pas à l'employeur étranger établi dans l'un
des Etats membres de l'Union européenne et aux ouvriers qu'il occupe temporairement en Belgique,
lorsque ces ouvriers bénéficient déjà, pour la période de leur occupation, d'avantages comparables
aux timbres fidélité.
Un régime comparable aux timbres fidélité implique que l'employeur est tenu, en application des
régimes en vigueur dans son pays, de payer en plus du salaire normal, une prime (prime de fin
d'année, prime de Noël ou 13ème mois). En général, il s'agit d'une prime qui est octroyée chaque
année et dont le montant correspond environ à un mois de salaire. Les indemnités relatives aux
vacances annuelles des travailleurs et les indemnités de détachement ne sont pas visées.
Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la
valorisation des timbres intempéries ne s'appliquent pas aux employeurs étrangers et aux ouvriers
qu'ils occupent temporairement en Belgique. L'employeur étranger reste tenu de respecter les
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### fps-employment-posting-sheet-pc124-en p-28515294c67895ae608f94b3 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Article 1. § 1. This CLA also applies to temporary workers employed by a company referred to in
paragraph 1 and to the temporary work agencies supplying them.
In accordance with the provision of Article12 of the Act of 24 July 1987 on temporary employment and
the supply of workers for a user, this agreement also applies to temporary workers employed by a
company referred to in paragraph 1 and to the temporary work agencies supplying them.
This CLA is not applicable to people employed with a student employment contract.
```

### fps-employment-posting-sheet-pc124-en p-da8e1e632877f43541dca2b3 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
§ 2. In accordance with Article 5 of the Act of 5 March 2002 implementing Directive 96/71/EC of the
European Parliament and of the Council of 16 December 1996 concerning the posting of workers in
JC 124 11
Latest modification: 13/10/2026
the framework of the provision of services and establishing a simplified system of social
documentation for undertakings posting workers to Belgium, the fidelity stamps and bad-weather
stamps referred to in this agreement are part of the salary and working conditions to be complied with
by any foreign employer posting workers to Belgium and whose activity falls within the competence of
the Joint Committee for the construction sector
The provisions of this agreement concerning the payment of the contributions and the allocation and
valuation of the fidelity stamps, however, do not apply to foreign employers located in one of the
Member States of the European Union, nor to the workers they temporarily post to Belgium if these
workers are already receiving benefits for their period of employment in Belgium, which are
comparable to the fidelity stamps.
A similar arrangement to the fidelity stamps implies that the employer, pursuant to the rules he is
subject to in his/her country, is obliged to pay a bonus on top of the normal wage (end-of-year bonus,
Christmas bonus or 13th month). Usually this bonus is granted every year and the amount
corresponds approximately to one month's salary. This does not concern allowances with regard to
the workers' annual holidays, nor secondment allowances. The provisions of this agreement
concerning the payment of the contributions and the allocation and valuation of the bad-weather
```

### pc124-stamps-cao-binding-2014-04-28 p-f9b1e9865fdddb8948c9df9f (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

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

### pc124-stamps-cao-binding-2014-04-28 p-31707deff862c801a993673a (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze overeenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt.
In overeenstemming met de bepaling van artikel 12 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, is deze overeenkomst eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt.
Deze collectieve arbeidsovereenkomst is niet van toepassing op de tewerkstellingen van personen met een arbeidsovereenkomst voor studenten, bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-stamps-cao-binding-2014-04-28 p-cbbfd004b1bb9fd6d0c72915 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
§ 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van een Richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de zegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de lidstaten van de Europese Unie, en op de arbeiders die zij tijdelijk in de periode van tewerkstelling in België reeds voordelen genieten, die vergelijkbaar zijn met de weerverlet- en de getrouwheidszegels in toepassing van de regelingen waaraan hun werkgever in zijn land van vestiging is onderworpen.
De buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bepaalde inningsorganisme via het aanmeldingsformulier beschikbaar op de Limosa-website (rubriek "andere verplichtingen waaraan moet voldaan worden") of te verkrijgen bij het voormelde inningsorganisme. De werkgever duidt in het formulier aan of een vergelijkbare regeling al dan niet van toepassing is. Hij bezorgt, in voorkomend geval, alle nodige inlichtingen aan het voormelde inningsorganisme.
Wanneer de buitenlandse werkgevers een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling aan niet vergelijkbaar is. Het deelt zijn bevindingen mee aan de buitenlandse werkgever die slechts gelden onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststelling doet waaruit zou blijken dat zijn arbeiders niet het voordeel ontvangen waarop zij recht hebben.
HOOFDSTUK II. - Bijdragen bestemd voor de toekenning van zegels
```

### pc124-stamps-cao-binding-2014-04-28 p-2adc7c8aee3ca2770448b434 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-d1b06c8e-85b5-4cce-a905-db26938379bd, lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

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

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-d1b06c8e-85b5-4cce-a905-db26938379bd, lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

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

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-d1b06c8e-85b5-4cce-a905-db26938379bd, lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-d1b06c8e-85b5-4cce-a905-db26938379bd, lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-d1b06c8e-85b5-4cce-a905-db26938379bd, lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-d1b06c8e-85b5-4cce-a905-db26938379bd, lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd, lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd, lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd, lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### chamber-55-3697-016 p-b9d640f55054b301b5e76874 (context by lk-65c5f8f4-794e-4220-9107-dac8a2359c7a)

```text
Art. 188 (ancien art. 185) Art. 188 (vroeger art. 185)
L’article 15 de la loi du 20 septembre 1948 portant Artikel 15 van de wet van 20 september 1948 houdende
organisation de l’économie, modifié en dernier lieu organisatie van het bedrijfsleven, laatstelijk gewijzigd
par la loi du 5 juin 2023, est complété par un p) rédigé bij de wet van 5 juni 2023, wordt aangevuld met een
comme suit: bepaling onder p), luidende:
“p) d’organiser chaque année une concertation entre “p) om voor elk kalenderjaar waarin flexi-jobwerknemers
l’employeur et les représentants des travailleurs sur worden tewerkgesteld een jaarlijks overleg te organiseren
l’application des flexi-jobs dans l’entreprise chaque année tussen de werkgever en de vertegenwoordigers van de
civile au cours de laquelle des travailleurs exerçant un werknemers over de toepassing van de flexi-jobs in de
flexi-job sont occupés.”. onderneming.”.
Section 4 Afdeling 4
Modification de la loi du 27 juin 1969 révisant Wijziging aan de wet van 27 juni 1969 tot herziening
l’arrêté-loi du 28 décembre 1944 concernant van de besluitwet van 28 december 1944 betreffende
la sécurité sociale des travailleurs de maatschappelijke zekerheid der arbeiders
```

### chamber-55-3697-016 p-af5fdb0a955d94ef30d35da1 (cited by lk-65c5f8f4-794e-4220-9107-dac8a2359c7a)

```text
Art. 189 (ancien art. 186) Art. 189 (vroeger art. 186)
Dans la loi du 27 juin 1969 révisant l’arrêté-loi du 28 dé- In de wet van 27 juni 1969 tot herziening van de besluit-
cembre 1944 concernant la sécurité sociale des travail- wet van 28 december 1944 betreffende de maatschap-
leurs, il est inséré un article 21/1 rédigé comme suit: pelijke zekerheid der arbeiders wordt een artikel 21/1
ingevoegd, luidende:
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
128 DOC 55 3697/016
“Art. 21/1. Les employeurs qui occupent des travail- “Art. 21/1. Werkgevers die flexijobwerknemers, zoals
leurs flexi-jobs, visés à l’article 3,3° de la loi du 16 no- bedoeld in artikel 3,3° van de wet van 16 november 2015
vembre 2015 portant des dispositions diverses en matière houdende diverse bepalingen in sociale zaken tewerk-
sociale doivent déclarer auprès de l’Office national de stellen, moeten flexiloon en -prestatiegegevens, bedoeld
sécurité sociale, le flexisalaire et les données concernant in artikel 3, 2°, van dezelfde wet, aan de Rijksdienst
les prestations, visés à l’article 3, 2°, de la même loi, au voor Sociale Zekerheid, door middel van een door deze
moyen d’un procédé électronique approuvé par l’Office, Rijksdienst goedgekeurde elektronische techniek, bin-
dans un délai déterminé par le Roi. nen een door de Koning bepaalde termijn.
Les données visées au paragraphe 1er sont les mêmes De gegevens bedoeld in lid 1 betreffen dezelfde ge-
données que celles communiquées en vertu de l’article 21 gevens die reeds in het kader van artikel 21 van deze
de la présente loi pour les travailleurs flexi-job visés à wet worden aangegeven voor de flexi-jobwerknemers
l’article 3,3° de la loi du 16 novembre 2015. bedoeld in artikel 3,3° van de wet van 16 november 2015.
Les données devront être transmises par l’employeur De gegevens zullen uiterlijk de 5e dag die volgt op de
```

### chamber-55-3697-016 p-16253c699255eddc68a4c181 (cited by lk-65c5f8f4-794e-4220-9107-dac8a2359c7a)

```text
au plus tard le 5e jour qui suit le calcul des salaires et loonberekeningen en de opmaak van de weddefiches
l’établissement des fiches de salaire afin de permettre moeten worden doorgestuurd door de werkgever, om
à l’Office national de sécurité sociale d’informer les de Rijksdienst voor sociale zekerheid toe te staan de
travailleurs en temps utile du dépassement éventuel du werknemers tijdig op de hoogte te brengen van de even-
plafond fiscal visé à l’article 38, § 1er, alinéa 1er, 29°, du tuele overschrijding van het fiscale plafond bedoeld in
Code des impôts sur les revenus 1992. artikel 38, § 1, eerste lid, 29°, van het Wetboek van de
inkomstenbelastingen 1992.
Les données sont traitées par l’Office national de sécu- De gegevens worden verwerkt door de Rijksdienst
rité sociale et sont accessibles aux mêmes personnes voor sociale zekerheid en zijn toegankelijk voor dezelfde
que les données visées à l’article 21 de la présente loi. personen als de gegevens bedoeld in artikel 21 van
deze wet.
Les données sont conservées durant la même période De gegevens worden bewaard voor dezelfde termijn
que les données visées à l’article 21 de la présente loi.” als de gegevens bedoeld in artikel 21 van deze wet.”
Section 5 Afdeling 5
Modification du Code pénal social Wijziging van het Sociaal Strafwetboek
```

### chamber-55-3697-016 p-5419ff4cef55daf78b2792d0 (context by lk-65c5f8f4-794e-4220-9107-dac8a2359c7a)

```text
Art. 190 (ancien art. 187) Art. 190 (vroeger art. 187)
Dans l’article 152/2 du Code pénal social modifié par In artikel 152/2 van het Sociaal Strafwetboek, gewij-
la loi du 7 octobre 2022, les modifications suivantes zigd bij de wet van 7 oktober 2022, worden de volgende
sont apportées: wijzigingen aangebracht:
1° le texte actuel formera le paragraphe 1er; 1° de bestaande tekst zal paragraaf 1 vormen;
2° il est complété par un paragraphe 2 rédigé comme 2° het wordt aangevuld met een paragraaf 2, luidende:
suit:
“§ 2. Est puni d’une sanction de niveau 3, l’employeur, “§ 2. Met een sanctie van niveau 3 wordt bestraft,
son préposé ou son mandataire, qui, en contravention de werkgever, zijn aangestelde of zijn lasthebber die,
à la loi du 16 novembre 2015 portant des dispositions in strijd met de wet van 16 november 2015 houdende
diverses en matière sociale ou ses arrêtés d’exécution, diverse bepalingen inzake sociale zaken of met de
a occupé un travailleur en tant que travailleur exerçant uitvoeringsbesluiten ervan, een werknemer als een
un flexi-job alors que les prestations effectuées par ce flexi-jobwerknemer heeft tewerkgesteld terwijl de door
travailleur ne rentrent pas dans le champ d’application deze werknemer uitgeoefende prestaties niet behoren
des flexi-jobs. tot het toepassingsgebied van de flexi-jobs.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 129
Cette sanction est seulement d’application dans le Deze sanctie wordt enkel toegepast voor die sectoren
cas où la délimitation est basée sur les codes NACE. waar de afbakening op basis van NACE-code gebeurt.
L’amende est multipliée par le nombre de travailleurs De geldboete wordt vermenigvuldigd met het aantal
```

### social-security-act-1969 p-8e5ec0f9518e38143ae735d1 (context by lk-65c5f8f4-794e-4220-9107-dac8a2359c7a)

```text
Art. 21. <W 2003-02-24/35, art. 5, 021; Inwerkingtreding : 01-01-2003> Iedere verzekeringsplichtige werkgever moet zich bij de Rijksdienst voor sociale zekerheid laten inschrijven en aan deze laatste een aangifte met verantwoording van het bedrag van de verschuldigde bijdragen toezenden.
Deze aangifte wordt gedaan bij middel van een door deze Rijksdienst goedgekeurde elektronische techniek.
De aangifte, behoorlijk ondertekend en vervolledigd met de gevraagde inlichtingen, moet bij de Rijksdienst toekomen binnen de termijn vastgelegd bij koninklijk besluit.
```

### social-security-act-1969 p-cef6b972d7891dd06e51c068 (cited by lk-65c5f8f4-794e-4220-9107-dac8a2359c7a)

```text
Art. 21/1. [1 Werkgevers die flexijobwerknemers, zoals bedoeld in artikel 3,3° van de wet van 16 november 2015 houdende diverse bepalingen in sociale zaken tewerkstellen, moeten flexiloon en -prestatiegegevens, bedoeld in artikel 3, 2°, van dezelfde wet, aan de Rijksdienst voor Sociale Zekerheid, door middel van een door deze Rijksdienst goedgekeurde elektronische techniek, binnen een door de Koning bepaalde termijn.
De gegevens bedoeld in het eerste lid betreffen dezelfde gegevens die reeds in het kader van artikel 21 van deze wet worden aangegeven voor de flexi-jobwerknemers bedoeld in artikel 3,3° van de wet van 16 november 2015.
De gegevens zullen uiterlijk de 5e dag die volgt op de loonberekeningen en de opmaak van de weddefiches moeten worden doorgestuurd door de werkgever, om de Rijksdienst voor sociale zekerheid toe te staan de werknemers tijdig op de hoogte te brengen van de eventuele overschrijding van het fiscale plafond bedoeld in artikel 38, § 1, eerste lid, 29°, van het Wetboek van de inkomstenbelastingen 1992.
De gegevens worden verwerkt door de Rijksdienst voor sociale zekerheid en zijn toegankelijk voor dezelfde personen als de gegevens bedoeld in artikel 21 van deze wet.
De gegevens worden bewaard voor dezelfde termijn als de gegevens bedoeld in artikel 21 van deze wet.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 189, 090; Inwerkingtreding : 01-01-2024>
```

### social-security-act-1969 p-50a41960f35e6899e3c677ae (context by lk-65c5f8f4-794e-4220-9107-dac8a2359c7a)

```text
Art. 21/2 DROIT FUTUR.
[1 Met ingang van 1 januari 2027 kan iedere werkgever, onverminderd de kwartaalaangifte in uitvoering van artikel 21, in ieder geval minstens maandelijks en uiterlijk de veertiende kalenderdag die volgt op de maand waarop de gegevensoverdracht betrekking heeft, de door de wet voorgeschreven loon- en prestatiegegevens die nodig zijn voor de toepassing van de sociale zekerheid overmaken aan de Rijksdienst voor Sociale Zekerheid door middel van een door deze Rijksdienst goedgekeurde elektronische techniek.
Met ingang van 1 januari 2028 wordt de in het eerste lid bedoelde gegevensoverdracht voor alle werkgevers verplicht.
De Koning kan de voorwaarden en nadere regels voor de in het eerste lid bedoelde gegevensoverdracht nader bepalen.]1
----------
(1)<Ingevoegd bij W 2026-05-30/01, art. 115, 094; Inwerkingtreding : 01-01-2027>
```

### programme-act-2023-12-22 p-371b5fc77e4a2bd7f7a81aac (context by lk-65c5f8f4-794e-4220-9107-dac8a2359c7a)

```text
Art. 188. Artikel 15 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, laatstelijk gewijzigd bij de wet van 5 juni 2023, wordt aangevuld met een bepaling onder p), luidende:
"p) om voor elk kalenderjaar waarin flexi-jobwerknemers worden tewerkgesteld een jaarlijks overleg te organiseren tussen de werkgever en de vertegenwoordigers van de werknemers over de toepassing van de flexi-jobs in de onderneming.".
Afdeling 4. - Wijziging aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### programme-act-2023-12-22 p-843b3760ad13883a48fe707d (cited by lk-65c5f8f4-794e-4220-9107-dac8a2359c7a)

```text
Art. 189. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders wordt een artikel 21/1 ingevoegd, luidende:
"Art. 21/1. Werkgevers die flexijobwerknemers, zoals bedoeld in artikel 3,3° van de wet van 16 november 2015 houdende diverse bepalingen in sociale zaken tewerkstellen, moeten flexiloon en -prestatiegegevens, bedoeld in artikel 3, 2°, van dezelfde wet, aan de Rijksdienst voor Sociale Zekerheid, door middel van een door deze Rijksdienst goedgekeurde elektronische techniek, binnen een door de Koning bepaalde termijn.
De gegevens bedoeld in het eerste lid betreffen dezelfde gegevens die reeds in het kader van artikel 21 van deze wet worden aangegeven voor de flexi-jobwerknemers bedoeld in artikel 3,3° van de wet van 16 november 2015.
De gegevens zullen uiterlijk de 5e dag die volgt op de loonberekeningen en de opmaak van de weddefiches moeten worden doorgestuurd door de werkgever, om de Rijksdienst voor sociale zekerheid toe te staan de werknemers tijdig op de hoogte te brengen van de eventuele overschrijding van het fiscale plafond bedoeld in artikel 38, § 1, eerste lid, 29°, van het Wetboek van de inkomstenbelastingen 1992.
De gegevens worden verwerkt door de Rijksdienst voor sociale zekerheid en zijn toegankelijk voor dezelfde personen als de gegevens bedoeld in artikel 21 van deze wet.
De gegevens worden bewaard voor dezelfde termijn als de gegevens bedoeld in artikel 21 van deze wet.".
Afdeling 5. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2023-12-22 p-8ecce75751d4aefe459ed648 (context by lk-65c5f8f4-794e-4220-9107-dac8a2359c7a)

```text
Art. 190. In artikel 152/2 van het Sociaal Strafwetboek, gewijzigd bij de wet van 7 oktober 2022, worden de volgende wijzigingen aangebracht:
1° de bestaande tekst zal paragraaf 1 vormen;
2° het wordt aangevuld met een paragraaf 2, luidende:
" § 2. Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken of met de uitvoeringsbesluiten ervan, een werknemer als een flexi-jobwerknemer heeft tewerkgesteld terwijl de door deze werknemer uitgeoefende prestaties niet behoren tot het toepassingsgebied van de flexi-jobs.
Deze sanctie wordt enkel toegepast voor die sectoren waar de afbakening op basis van NACE-code gebeurt.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.".
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (context by lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-c3741880a08baa1469c4a2ee (cited by lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8)

```text
Art. 20ter. [1 § 1. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, of het arbeidsreglement kan de invoering toelaten van een glijdend uurrooster dat de overschrijding van de bij artikel 19 vastgestelde grenzen toestaat.
Het glijdend uurrooster bevat vaste periodes waarbinnen de werknemer verplicht aanwezig en ter beschikking van de werkgever moet zijn in de zin van artikel 19 en variabele periodes waarbinnen de werknemer zelf het begin en het einde van zijn werkdag en van zijn pauzes kiest, zonder afbreuk te doen aan een effectieve arbeidsorganisatie.
§ 2. De collectieve arbeidsovereenkomst of, in voorkomend geval, het arbeidsreglement vermelden minstens :
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de referteperiode die drie kalendermaanden bedraagt tenzij de collectieve arbeidsovereenkomst of het arbeidsreglement een andere duur bepaalt zonder evenwel een jaar te mogen overschrijden;
2° de uren van verplichte aanwezigheid van de werknemer in de onderneming, hierna genoemd de stamtijd;
3° de uren van de variabele periodes, hierna genoemd glijtijd, waarbinnen de werknemer zelf zijn aankomst, vertrek en pauzes bepaalt. De dagelijkse arbeidsduur kan negen uur niet overschrijden;
4° het aantal uren dat kan worden gepresteerd onder of boven de grens van de gemiddelde wekelijkse arbeidsduur vastgelegd in de onderneming zonder dat de wekelijkse arbeidsduur 45 uren mag overschrijden;
5° het aantal uren dat meer of minder werd gepresteerd dan de gemiddelde wekelijkse arbeidsduur en dat op het einde van de referteperiode het voorwerp kan uitmaken van een overdracht, zonder dat dit aantal hoger mag zijn dan twaalf uren.
De twaalf uren bedoeld in de bepaling onder 5° kunnen worden verhoogd bij collectieve arbeidsovereenkomst.
§ 3. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gelden als arbeidsduur voor de berekening van de arbeidsduur die moet worden gerespecteerd binnen de referteperiode; deze dagen worden gelijkgesteld rekening houdend met de gemiddelde dagelijkse arbeidsduur vermeld in het arbeidsreglement;
§ 4. De grenzen vastgesteld in § 2, 3° en 4°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
Als de werknemer op het einde van de referteperiode meer of minder uren heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur als gevolg van het zich voordoen van een geval van overmacht die de werknemer verhindert om tijdens een deel van de referteperiode te werken, zal de recuperatie van deze uren kunnen gebeuren binnen de drie maanden die volgen op het einde van de referteperiode.
§ 5. Bij de toepassing van een glijdend uurrooster voorziet de werkgever in een systeem van tijdsopvolging dat voor elke betrokken werknemer volgende gegevens bevat :
- de identiteit van de werknemer;
- per dag de duur van zijn arbeidsprestaties;
- en wanneer het een deeltijdse werknemer met een vast werkrooster betreft, het begin en einde van zijn prestaties alsook zijn rustpauzes.
Het systeem van tijdsopvolging houdt deze gegevens bij gedurende de lopende referteperiode en kan worden geconsulteerd door elke werknemer die wordt tewerkgesteld op basis van een glijdend rooster, evenals door de ambtenaar aangewezen door de Koning.
De gegevens die opgetekend worden door het systeem van tijdsopvolging moeten bewaard worden gedurende een periode van vijf jaar na afloop van de dag waarop de gegevens betrekking hebben.
De werkgever zorgt ervoor dat de werknemer kennis kan nemen van het precieze aantal uren dat hij binnen de referteperiode bedoeld in § 2, 1°, op basis van een glijdend rooster, meer of minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur van het glijdend rooster.]1
----------
```

### labour-act-1971 p-1e130b79a7a83599013f3b5a (cited by lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8)

```text
(1)<Ingevoegd bij W 2017-03-05/03, art. 68, 038; Inwerkingtreding : 01-02-2017>
```

### labour-act-1971 p-ee216fdfa4c29a5937de6588 (context by lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8)

```text
Art. 20quater. [1 § 1. Het arbeidsreglement kan voorzien dat, op voorafgaandelijk schriftelijk verzoek van de voltijdse werknemer en na het sluiten van de overeenkomst, bedoeld in het tweede lid, 2°, volgens de voorschriften bepaald in paragraaf 5, een wisselend week-regime kan worden toegepast waarbij de bij artikel 19 vastgestelde grenzen worden overschreden. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Voor de toepassing van dit artikel wordt verstaan onder:
1° wisselend weekregime: een arbeidsregeling georganiseerd volgens een cyclus die is gespreid over een periode van twee opeenvolgende weken waarbij de prestaties in de eerste week worden gecompenseerd door de prestaties in de tweede week, teneinde de normale wekelijkse arbeidsduur gemiddeld na te leven. In afwijking hierop kan tijdens het 3de trimester een cyclus zich spreiden over een periode van vier opeenvolgende weken tijdens dewelke de normale wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
2° cyclus: de opeenvolging van dagelijkse werkroosters in een vaste volgorde die bepaald wordt in een schriftelijke overeenkomst tussen de werkgever en werknemer en waarvan de prestaties zich situeren binnen het kader dat voor de toepassing van het wisselend weekregime is vastgesteld in het arbeidsreglement;
3° week: een periode van zeven opeenvolgende dagen, die zich niet noodzakelijk uitstrekt van maandag tot en met zondag.
§ 2. In afwijking van paragraaf 1, tweede lid, 1°, en ten gevolge van een onvoorziene gebeurtenis in hoofde van de werknemer, kunnen de partijen overeenkomen dat de cyclus zich uitstrekt over een periode van vier opeenvolgende weken. In dergelijk geval zal de normale wekelijkse arbeidsduur gemiddeld nageleefd moeten worden tijdens deze cyclus van vier weken. Deze afwijking dient het voorwerp uit te maken van een geschreven en gemotiveerd verzoek vanwege de werknemer waarin de onvoorzienbare gebeurtenis in diens hoofde opgenomen is en van een schriftelijke overeenkomst tussen de werkgever en de werknemer die als bijlage gaat bij de overeenkomst bedoeld in paragraaf 1, tweede lid, 2°. Deze overeenkomst vermeldt de overeengekomen cyclus gespreid over een periode van vier opeenvolgende weken, alsook de periode gedurende welke deze van toepassing is en moet uiterlijk worden afgesloten op het ogenblik dat de werknemer begint te werken in het kader van deze afwijking.
§ 3. Het arbeidsreglement vermeldt minstens het volgende:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur, zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
5° de minimale en maximale wekelijkse arbeidsduur, zonder dat de arbeidsduur per week vijfenveertig uren mag overschrijden.
§ 4. De werkgever die weigert in te gaan op het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, moet deze weigering schriftelijk motiveren en binnen de maand aan de werknemer bezorgen.
§ 5. Indien de werkgever ingaat op het verzoek van de werknemer, wordt de schriftelijke overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, uiterlijk gesloten op het tijdstip waarop de werknemer de arbeidsprestaties binnen de in het kader van het wisselend weekregime overeengekomen cyclus aanvangt. Deze overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke het wisselend weekregime wordt toegepast, zonder de maximale duur van zes maanden, bedoeld in paragraaf 1, eerste lid, te overschrijden.
Bij toepassing van een wisselend weekregime moet bovendien op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint.
De werknemer heeft het recht om het wisselend weekregime vroegtijdig stop te zetten ten einde zijn oorspronkelijke arbeidsregeling te hervatten, mits hij de werkgever hiervan twee weken voor de start van een nieuwe cyclus op de hoogte brengt.
§ 6. Het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet het door de werkgever worden bewaard gedurende vijf jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft.
Een afschrift van de overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, wordt overgemaakt aan de werknemer. Wanneer het Comité voor preventie en bescherming op het werk, of, bij ontstentenis daarvan, de vakbondsafvaardiging, hierom verzoekt, wordt hen eveneens een afschrift van deze overeenkomst overgemaakt.
De overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, of een afschrift ervan, moet zich, gedurende de periode waarop zij betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende vijf jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum.
Indien de partijen overeengekomen zijn om een aangepast weekregime toe te passen als bedoeld in paragraaf 2, moet de overeenkomst bedoeld in paragraaf 2 of een afschrift ervan, zich bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd in uitvoering van artikel 15 van voormelde wet van 8 april 1965 gedurende de hele periode tijdens dewelke deze van toepassing is. Nadien moet zij gedurende een jaar worden bewaard, te rekenen vanaf de dag waarop de erin opgenomen uurroosters niet langer van toepassing zijn.
```

### labour-act-1971 p-bc84b747fc77c93d041603fe (context by lk-8626b0ce-f2c7-444a-828d-2202da3b4073)

```text
Art. 23. <KBN225 07-12-1983, art. 2> De Koning kan toestaan dat de bij (de artikelen 19 en 20 en de krachtens artikel 20bis) vastgestelde grenzen overschreden worden in de bedrijfstakken, de categorieën van ondernemingen of de takken van ondernemingen waar deze grenzen niet kunnen worden toegepast. <W 1985-01-22/30, art. 78, 002>
```

### labour-act-1971 p-b1dbc04f5151f3d565639ef7 (cited by lk-8626b0ce-f2c7-444a-828d-2202da3b4073)

```text
Art. 24. § 1. (De Koning kan toestaan dat de bij (de artikelen 19 en 20, en de krachtens artikel 20bis) vastgestelde grenzen overschreden worden : <W 1985-01-22/30, art. 79, 002>
1° voor de werknemers die voorbereidend werk of nawerk verrichten, dat noodzakelijk buiten de voor bedrijfsarbeid vastgestelde tijd moet worden uitgevoerd; de Koning bepaalt wat onder voorbereidend werk en nawerk wordt verstaan;
2° voor de werknemers tewerkgesteld aan werken van vervoer, laden en lossen.) <KBN225 07-12-1983, art. 3>
§ 2. De Koning kan hogere grenzen dan die bepaald bij (de artikelen 19 en 20, en de krachtens artikelen 20bis) vaststellen voor de werknemers die tewerkgesteld zijn in bedrijfstakken waarin : <W 1985-01-22/30,art. 79, 002>
1° de tijd nodig voor het verrichten van de arbeid, wegens de aard van het werk, niet nauwkeurig kan worden bepaald;
2° de verwerkte stoffen zeer snel kunnen ontaarden.
```

### labour-act-1971 p-aed6f064a130d2550d5d5ae8 (context by lk-8626b0ce-f2c7-444a-828d-2202da3b4073)

```text
Art. 25. <KBN225 07-12-1983, art. 4> Om het hoofd te bieden aan een buitengewone vermeerdering van werk mogen de grenzen, vastgesteld bij of krachtens de bepalingen van deze afdeling, overschreden worden ingevolge een toelating verleend door de door de Koning aangewezen ambtenaar, mits akkoord van de vakbondsafvaardiging van de onderneming wanneer er een bestaat.
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-8626b0ce-f2c7-444a-828d-2202da3b4073)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### labour-act-1971 p-02f08231cffd1fe35e64f302 (cited by lk-8626b0ce-f2c7-444a-828d-2202da3b4073)

```text
Art. 27.<W 1998-12-04/31, art. 6, 019; Inwerkingtreding : 27-12-1998> § 1. Behoudens in de bij de artikelen 22, 2°, en 26, § 1, 1° en 2°, en § 2 bedoelde gevallen mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen.
§ 2. Wanneer arbeid wordt verricht in toepassing van artikel 22, 2°, is de arbeidsduur evenwel steeds begrensd tot twaalf uren per dag en tot vijftig uren per week. De wekelijkse arbeidsduur kan op zesenvijftig uren worden gebracht wanneer de dagelijkse arbeidsduur acht uren niet overschrijdt. Deze dagelijkse en wekelijkse grenzen kunnen worden overschreden in geval van toepassing van artikel 26, § 1, 1° en 2°, en § 2.
§ 3. De Koning kan de overschrijving van de in §§ 1 en 2 voorziene grens van vijftig uren toestaan in de bedrijfstakken, de categorieën van ondernemingen of de takken van ondernemingen waarin deze grens niet kan worden toegepast, behoudens wanneer de werknemer tewerkgesteld wordt in het kader van een arbeidsregeling bedoeld in artikel 38, § 4.
§ 4. De afwijkingen bedoeld in de artikelen 22, 1° en 2°, 23 en 24 zijn niet van toepassing op de nachtarbeiders wanneer hun werk bijzondere risico's met zich meebrengt of belangrijke lichamelijke of geestelijke spanningen. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.
Deze bijzondere risico's of belangrijke lichamelijke of geestelijke spanningen worden gedefinieerd door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst of bij ontstentenis van een dergelijke collectieve arbeidsovereenkomst, door de Koning. Deze collectieve arbeidsovereenkomst of, bij ontstentenis ervan, de Koning, kan bepaalde van deze afwijkingen geheel of gedeeltelijk toepasselijk verklaren op de nachtarbeiders, bedoeld in het eerste lid.
[1 § 5. De toepassing van de toegestane afwijkingen door deze wet doet geen afbreuk aan de bepalingen van de richtlijn 2003/88/EG van het Europees Parlement en de Raad van 4 november 2003 betreffende een aantal aspecten van de organisatie van de arbeidstijd.]1
----------
(1)<W 2017-03-05/03, art. 6, 038; Inwerkingtreding : 01-02-2017>
```

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (context by lk-8626b0ce-f2c7-444a-828d-2202da3b4073)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### joint-committees-royal-decree-1978-07-05 p-99f071de0f1f3e4e2a77b531 (context by lk-957d083e-260c-4089-bbe2-5cffb2587554, lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204, lk-ac60b371-5051-41d9-8176-9572107a1d0a)

```text
Tekst
```

### joint-committees-royal-decree-1978-07-05 p-c4853f5050fa1c3503282af3 (cited by lk-957d083e-260c-4089-bbe2-5cffb2587554, lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204, lk-ac60b371-5051-41d9-8176-9572107a1d0a)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers, waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :
1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :
de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastische en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden (en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten voor rekening van ondernemingen die vallen onder de bevoegdheid van het Paritair Comité voor de metaal-, machine- en elektrische bouw of voor rekening van in het buitenland gevestigde ondernemingen die behoren tot de bedrijfstakken van de vervaardiging van producten van metaal, van machines, apparaten of werktuigen, van elektrische of elektronische apparaten of instrumenten of van transportmiddelen) (wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit). <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>
(In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten.) <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
- ijzer- en staalvormgieterijen;
- draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
- smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
- plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metale ondermatrassen en matrassen;
(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;) <KB 1982-05-10/02, art. 1, 003>
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammateriaal;
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriéele fabricages van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriëele technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken , lichte machinebouw;
```

### joint-committees-royal-decree-1978-07-05 p-ab82b7d3c741c795ad0fdce5 (cited by lk-957d083e-260c-4089-bbe2-5cffb2587554, lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204, lk-ac60b371-5051-41d9-8176-9572107a1d0a)

```text
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 1, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrisch materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing, van gloei, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf, geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, electronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen; metaalkleuren, overschilderen en verlakken in de oven; bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine- en elektrische bouw volgens technieken eigen aan de metaalverwerking;
```

### joint-committees-royal-decree-1978-07-05 p-c93f1bff823d20c04497c800 (context by lk-957d083e-260c-4089-bbe2-5cffb2587554, lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204, lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ produktie van pesticiden, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten, verglaasde brandverf;
_ verf, vernis, email, plamuur, stopverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen, produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences, additieprodukten voor de menselijke voeding en voor het veevoeder, voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwater, kosmetische produkten, produkten voor de hygiëne en toiletprodukten, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, logen, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen, kleefmiddelen;
_ kruit, springstoffen, vuurwerk, met inbegrip van de bijbenodigdheden, lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen, met inbegrip van de cellulosederivaten, doch met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden, zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en de verontreiniging;
```

### joint-committees-royal-decree-1978-07-05 p-33c70f62a610c81af3733292 (cited by lk-957d083e-260c-4089-bbe2-5cffb2587554, lk-ac60b371-5051-41d9-8176-9572107a1d0a, lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ de studiebureaus die materies behandelen welke verband houden met de chemische nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, exclusief de centrales die energie voortbrengen;
_ chemische technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-chemische en/of chemische procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
(_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage in hoofdzaak , van kunstbloemen in plastiek;) <KB 1981-06-05/02, art. 2, 002>
_ reinigen van opslagtanks door fysico-chemische en/of chemische procédés.
(_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 3, 002>
§ 2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers.
1. (Paritair Comité voor de bedienden der metaalfabrikatennijverheid, te weten: de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastisch en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden, exclusief de personen en organismen die ressorteren onder het Paritair Comité voor de erkende controleorganismen.
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden:
_ ijzer- en staalvormgieterijen;
_ draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
_ smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
_ plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metalen ondermatrassen en matrassen;
_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammaterieel;
```

### joint-committees-royal-decree-1978-07-05 p-2155914f90f631dbfe8fa142 (cited by lk-957d083e-260c-4089-bbe2-5cffb2587554, lk-ac60b371-5051-41d9-8176-9572107a1d0a, lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriële fabricage van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriële technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken, lichte machinebouw;
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 2, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrische materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing van gloei-, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, elektronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
```

### joint-committees-royal-decree-1978-07-05 p-4fce7332db1b891ec9638fa3 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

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
Dossiernummer : 1978070501
Naar boven
Naar boven
```

### joint-committees-royal-decree-1978-07-05 p-099029947e73c2df4240957d (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Titel
1978070501
5 JULI 1978. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 02-07-1981 en tekstbijwerking tot 17-03-2015)
Publicatie: 28 juli 1978
Nummer: 1978070501
bladzijde: 8608
Dossiernummer: 1978-07-05/01
Inwerkingtreding : 7 augustus 1978
12 gearchiveerde versies
7 uitvoeringbesluiten
```

### joint-committees-royal-decree-1978-07-05 p-330d24306aef1e574e5d64db (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Inhoudstafel
```

### joint-committees-royal-decree-1978-07-05 p-cd252bf94ee90b30bcd5f586 (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204, lk-ac60b371-5051-41d9-8176-9572107a1d0a)

```text
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [1 wapens en munitie]1;
_ studiebureaus betreffende voornoemde bedrijfssectors.
(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;
- het uitvoeren van allerlei hijswerken.) <KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>
(2. Paritair Comité voor de scheikundige nijverheid te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de apotheken en de tarificatiediensten of onder het Paritair Comité voor de groothandelaars-verdelers in geneesmiddelen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.) <KB 1981-06-05/02, art. 1, 002>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle chemische produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische chemie : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie, elektrothermie;
_ organische chemie en petrochemie;
_ produktie, synthese, biosynthese, cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde, met inbegrip van de produktie tegen maakloon en de verpakking;
```

### fps-employment-posting-sheet-pc124-en p-b641a094bbf258fd4fb1f27c (context by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
stamps do not apply to foreign employers, nor to the workers they temporarily post to Belgium.
```

### fps-employment-posting-sheet-pc124-en p-4881192e1ddfe08b6ea02b3c (cited by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
§3. Foreign employers are required to register with the collecting body defined in Article 6. Foreign
employers automatically satisfy the aforementioned obligation by submitting the Limosa declaration,
pursuant to Chapter 8 of Title IV of the Programme act (I) of 27 December 2006, which refers to
'construction' as the nature of the services provided as part of the secondment in Belgium and
answers the question whether the worker is paid a bonus comparable to the fidelity stamp benefit
referred to in this collective labour agreement.
When the foreign employer invokes a similar arrangement, the aforementioned collecting body will
assess whether or not this arrangement is comparable in accordance with the previous paragraph and
will report its findings to the foreign employer. If necessary, the foreign employer will provide the
aforementioned collecting body with all necessary information at the latter's request. The finding of
the aforementioned collecting body that the provisions of this agreement on the payment of the
contributions and the allocation and valuation of the fidelity stamps do not apply to a foreign
employer, is only valid provided the Inspection unit ‘Control of Social Legislation’ finds no evidence
that shows that this foreign employer does not pay a comparable bonus after all.
2.2.1.2 Contributions intended to allocate the stamps
Art.2. The companies which are competent under Article 1 and the temporary work agencies must pay
to the Welfare Fund for the Construction Workers a global contribution of 9.12 %, 9 % of which is
intended to allocate the fidelity stamps to their workers while the remaining 0.12 % is intended to
cover the management costs.
```

### fps-employment-posting-sheet-pc124-en p-b226cfbdc65b440951ee4527 (context by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
Art. 4. § 1. The contributions referred to in Article 2 are calculated on the total gross salary of the
workers and temporary staff members mentioned on the quarterly DMFA declaration.
```

### fps-employment-posting-sheet-pc124-en p-1f1a3b53cef952a953d6d721 (context by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
Art. 10. A worker who receives a mobility allowance on an annual basis (January-December) for a total
of 28 500 kilometres or more, is entitled to a "mobility day", which can be taken by mutual agreement
with the employer.
The employer pays the normal salary for the "mobility day", calculated in accordance with the R.D.of
18 April 1974, which determines the general manner of implementation of the Act of 4 January 1974
concerning public holidays.
The "mobility day" shall be taken by mutual agreement with the employer no later than 31 March
following the year to which the "mobility day" relates.
The employer shall only owe the normal salary if the "mobility day" is actually taken up. They do not
have to pay the salary for that day if the worker does not take up the “mobility day” or has not been
able to do so due to suspension or termination of the contract.
This article 10 comes into effect on 1 September 2023 for an indefinite period.
5 Welfare fund
Legal basis:
CLA of 12 September 2013 (117345), as amended by the CLA of 14 February 2019 (151099)
(R.D.28/04/2014 - B.O.G.19/08/2014)
(R.D.23/06/2019 - B.O.G.11/07/2019)
The fidelity stamps (= end-of-year bonus) are part of the salary and working conditions to be complied
with by any foreign employer posting workers to Belgium and whose activity falls within the
competence of the Joint Committee for the construction sector.
```

### fps-employment-posting-sheet-pc124-en p-e66c9dddfbcc0d09d85398a8 (cited by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
This advantage is not paid directly by the employer to his blue collar workers. It is allocated by the
Welfare fund of the sector and the employer pays a contribution to the Fund to finance the benefit.
The foreign employer located in one of the Member States of the European Union may be exempted
from this contribution if he can demonstrate that the posted blue collar workers are already receiving
benefits, for their period of employment in Belgium, which are comparable to the fidelity stamps,
pursuant to the rules which their employer is subject to in his/her country of location.
Foreign employers are required to register with the collecting body Employer’s Office for the
Organisation and Control of Welfare Schemes (abbreviated OPOC/PDOK).
Foreign employers automatically satisfy the aforementioned obligation by submitting the Limosa
declaration, pursuant to Chapter 8 of Title IV of the Programme act (I) of 27 December 2006, which
refers to 'construction' as the nature of the services provided as part of the secondment in Belgium
JC 124 33
Latest modification: 13/10/2026
and answers the question whether the worker is paid a bonus comparable to the fidelity stamp benefit
referred to in this collective labour agreement .
When a foreign employer mentions a comparable scheme, the above-mentioned collecting body
assesses whether or not the scheme is comparable.
The companies which obtained no exemption in accordance with the above procedure, must pay a
contribution of 9,12%, 9% of which is intended to allocate the fidelity stamps to their blue-collar
workers, while and 0,12% is intended to cover the management costs.
```

### fps-employment-posting-sheet-pc124-en p-7392e5363e176679151c7bd9 (context by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
More information:
• Limosa website
• Employer’s Office for the Organisation and Control of Welfare Schemes (abbreviated
OPOC/PDOK)
Rue du Lombard, 34-42
1000 BRUSSELS
Tel.: +32 (0) 2 54.55.639
Fax: +32 (0) 2 54.55.903
foreign@opoc-pdok.be
• Welfare Fund of the blue collar workers in the building sector (fbz-fse Constructiv)
Rue Royale, 132 boîte 1
1000 BRUSSELS
Tel.: +32 (0) 2 20.96.565
Fax: +32 (0) 2 20.96.500
fbz@constructiv.be
http://www.constructiv.be
JC 124 34
```

### fps-employment-posting-sheet-pc124-fr p-8ae13b3f96f9d3f73b50f4b6 (context by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
dispositions légales générales belges qui assurent l'octroi d'un salaire journalier garanti de manière
complète en cas d'interruption d'une journée de travail suite à des intempéries.
```

### fps-employment-posting-sheet-pc124-fr p-85356479ee31cc32260bbe37 (cited by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
§3. Un employeur étranger est tenu de s'inscrire auprès de l'organisme de perception visé à l'article 6.
Un employeur étranger satisfait à l'obligation précitée par le biais de la déclaration Limosa, en
application du chapitre 8 du titre IV de la loi-programme (I) du 27 décembre 2006, dans laquelle il
indique que la "construction" est la nature des services effectués dans le cadre du détachement en
Belgique et dans laquelle il répond également à la question de savoir si une prime comparable à
l'avantage du timbre fidélité visé par la présente convention collective de travail est versée à l'ouvrier.
CP 124 12
Dernière adaptation: 13/10/2026
Lorsque un employeur étranger invoque un régime comparable, l'organisme de perception
susmentionné juge si le régime est équivalent ou non conformément à l'alinéa précédent, et
communique ses constatations à l'employeur étranger. Le cas échéant, l'employeur étranger fournit
des informations nécessaires complémentaires à l'organisme de perception susmentionné, à la
demande de ce dernier.
La constatation de l'organisme de perception susmentionné que les dispositions de la présente
convention concernant le paiement des cotisations et l'émission et la valorisation des timbres fidélité
ne s'appliquent pas à un employeur étranger, vaut sous réserve que l'Inspection pour le Contrôle des
Lois Sociales n'émette pas de constatations selon lesquelles cet employeur étranger ne verse malgré
tout pas de prime comparable.
2.2.1.2 Cotisations destinées à l'octroi des timbres
```

### fps-employment-posting-sheet-pc124-fr p-56247a2ebd751fdcb452070c (context by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741)

```text
Art. 2. Les entreprises et les agences d'intérim visées à l'article 1 er sont redevables au Fonds de
sécurité d'existence des ouvriers de la construction d'une cotisation globale de 9,12% dont 9% sont
destinés à l'octroi de timbres fidélité à leurs ouvriers et 0,12% à couvrir les frais de gestion.
Art.4. § 1. Les cotisations visées à l’article 2 sont calculées sur la base des rémunérations brutes à
100% des ouvriers et intérimaires, figurant sur la déclaration DMFA trimestrielle.
```

### pc124-stamps-cao-binding-2019-06-23 p-ab1a72d8fbd8ce333f618f10 (cited by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 2. Artikel 1, § 2 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt vervangen door de volgende bepalingen :
" § 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels.
Een vergelijkbare regeling aan de getrouwheidszegels houdt in dat de werkgever, in toepassing van de regelingen van kracht in zijn land, verplicht is om bovenop het normale loon een premie te betalen (eindejaarspremie, kerstpremie of 13de maand). Gewoonlijk gaat het om een premie die jaarlijks wordt toegekend en waarvan het bedrag ongeveer overeenstemt met een maandwedde. Niet bedoeld zijn vergoedingen met betrekking tot de jaarlijkse vakantie van de werknemer en detacheringsvergoedingen.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in België tewerkstellen. De buitenlandse werkgever blijft wel gehouden de algemene Belgische wettelijke bepalingen die de toekenning van een volledig gewaarborgd dagloon garanderen bij onderbreking van de arbeidsdag wegens weerverlet te respecteren.".
```

### pc124-stamps-cao-binding-2019-06-23 p-257c643c8b6e1dc4a214595e (cited by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 3. Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :
"Een buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bedoelde inningsorganisme.
Een buitenlandse werkgever voldoet automatisch aan voormelde verplichting door het verrichten van de Limosa-aangifte, in toepassing van hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006, waarin "bouw" is aangeduid als aard van de diensten verricht in het kader van de detachering in België en de vraag beantwoord is of aan de arbeider een premie betaald wordt die vergelijkbaar is met het in deze collectieve arbeidsovereenkomst bedoelde voordeel van de getrouwheidszegel.
Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever. In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen.
De bevinding van het voormelde inningsorganisme dat de bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels niet van toepassing zijn op een buitenlandse werkgever, geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2019-06-23 p-817354f82bc777940b4e16b2 (cited by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 september 2013 die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 juni 2019.
De Minister van Werk,
K. PEETERS
```

### pc124-stamps-cao-binding-2019-06-23 p-2ecbccdeb1170620c0bd7927 (context by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 117345/CO/124) te wijzigen ten einde te bepalen dat buitenlandse werkgevers door het verrichten van de Limosa-aangifte automatisch voldoen aan hun inschrijvingsplicht bij PDOK.
HOOFDSTUK II. - Wijzigende bepaling
```

### pc124-stamps-cao-binding-2019-06-23 p-63c2236f55a7abc8e29c95ce (cited by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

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
Inhoudstafel van 11 juli 2019
Numac : 2019202458
2019202458
```

### pc124-stamps-cao-binding-2019-06-23 p-12025d501fb8151fe7cfe714 (cited by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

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

### pc124-stamps-cao-binding-2019-06-23 p-c2837441aa5b614180ada3f4 (context by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2019-06-23 p-0471cc1b388e8664578b6ceb (context by lk-a7b1bf29-4ff3-4703-aa93-8973c3d4f741, lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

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

### joint-committees-royal-decree-1978-07-05 p-2d256f3b52ab01cb9aee596a (cited by lk-ac60b371-5051-41d9-8176-9572107a1d0a, lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen, metaalkleuren, overschilderen en verlakken in de oven, bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine en elektrische bouw volgens technieken eigen aan de metaalverwerking;
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [2 wapens en munitie]2;
_ studiebureaus betreffende voornoemde bedrijfssectoren). <KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>
(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;
_ het uitvoeren van allerlei hijswerken.) <KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>
(2. Paritair Comité voor de bedienden uit de scheikundige nijverheid, te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.
De volgende bedrijfssectoren worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden;
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle scheikundige produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische scheikunde : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
```

### income-tax-code-art-154bis-income-2025 p-9a454a626b374c263eaa3d4b (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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

### income-tax-code-art-154bis-income-2027 p-35121709d459f320b5bdbdd0 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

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

### programme-act-2025-07-18 p-8f51c4d254188891ed8d1d75 (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 64. Dit hoofdstuk treedt in werking op de dag van de bekendmaking van deze wet in het Belgisch Staatsblad.
Evenwel moet de informatieverplichting bedoeld in artikel 201/9/6, § 1, tweede lid, van het Wetboek diverse rechten en taksen uiterlijk op 31 december 2025 voor het eerst worden uitgevoerd.
HOOFDSTUK 9. - VERLENGING VAN DE BESTAANDE REGELINGEN INZAKE OVERWERK
Afdeling 1. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992 inzake overwerk met overwerktoeslag
```

### programme-act-2025-07-18 p-980a8e01e7306a54855f5784 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 65. In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "2024 en 2025" worden vervangen door de woorden "2024, 2025 en 2026";
2° de woorden "en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025" worden opgeheven.
```

### programme-act-2025-07-18 p-ff31efde1626f3f3401068be (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 66. In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "31 december 2024" worden vervangen door de woorden "31 december 2025";
2° de woorden "en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd" worden opgeheven.
Afdeling 2. - Wijzigingen van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 inzake de relance-uren
```

### programme-act-2025-07-18 p-afcde47aa5ecb7c400c805c6 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 68. In artikel 9, § 1, eerste lid, van dezelfde wet, worden in de bepaling onder 3° de woorden "30 juni 2025" vervangen door de woorden "31 december 2025".
Afdeling 3. - Inwerkingtreding
```

### programme-act-2025-07-18 p-811de9cd5127e512dff09065 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 69. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
TITEL 3. - VOLKSGEZONDHEID
ENIG HOOFDSTUK. ETHISCHE COMITES
```

### programme-act-2025-07-18 p-08acbc123e5fd3613dc8e95c (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 70. In artikel 14/18, § 1, eerste lid, van de wet van 20 juli 2006 betreffende de oprichting en de werking van het Federaal Agentschap voor Geneesmiddelen en Gezondheidsproducten, ingevoegd bij de wet van 11 maart 2018, worden de woorden "en 14/14" vervangen door de woorden ", 14/14 en 14/28".
```

### overtime-annex-iii-royal-decree-2025-08-18 p-2303f7ae247ef50a738430c4 (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Tekst
```

### overtime-annex-iii-royal-decree-2025-08-18 p-668fec4074fd33185ff93162 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Artikel 1. In nummer 45.2., derde lid, van de toepassingsregels van de bijlage III van het KB/WIB 92, vervangen bij het koninklijk besluit van 12 december 2024 en gewijzigd bij het koninklijk besluit van 17 mei 2025, worden de woorden "tot en met 30 juni 2025" vervangen door de woorden "tot en met 31 december 2025".
```

### overtime-annex-iii-royal-decree-2025-08-18 p-46ae91778c1f0d43b9a1cf44 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 2. Dit besluit heeft uitwerking met ingang van 1 juli 2025.
```

### overtime-annex-iii-royal-decree-2025-08-18 p-e8c16bfe77501d07fd9d988e (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 3. De minister bevoegd voor Financiën, is belast met de uitvoering van dit besluit.
```

### overtime-annex-iii-royal-decree-2025-08-18 p-5a0f78537c8ef18cce341fa8 (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Handtekening
Gegeven te Nantes, 18 augustus 2025.
FILIP
Van Koningswege :
De Minister van Financiën
In afwezigheid van de Minister van Financiën ondertekend door,
R. BEENDERS
```

### overtime-annex-iii-royal-decree-2025-08-18 p-04f4eae0bc2ba70c50e1eb45 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het Wetboek van de inkomstenbelastingen 1992, artikel 275, §§ 1 en 2, gewijzigd bij de wet van 31 juli 2023;
Gelet op het KB/WIB 92:
- artikel 88, gewijzigd bij het koninklijk besluit van 19 december 2022;
- bijlage III, vervangen bij het koninklijk besluit van 12 december 2024 en gewijzigd bij het koninklijk besluit van 17 mei 2025;
Overwegende de programmawet van 18 juli 2025, artikelen 65 en 66;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, artikel 3, § 1;
Gelet op de dringende noodzakelijkheid;
Overwegende:
- dat bij toepassing van artikel 154bis, van het Wetboek van de inkomstenbelastingen 1992, een belastingvermindering wordt toegekend voor de bezoldigingen voor 130 uren overwerk met overwerktoeslag die in het belastbare tijdperk worden gepresteerd door werknemers in de privésector of van bepaalde overheidsbedrijven en dat dit maximum van 130 uren verhoogd wordt voor bepaalde sectoren;
- dat in het kader van het interprofessioneel akkoord het basiscontingent van 130 uren voor alle sectoren werd verhoogd tot 180 uren tot en met 30 juni 2025;
- dat de programmawet van 18 juli 2025 voorziet in de verlenging van deze regeling tot 31 december 2025;
- dat met de verhoging van het aantal uren overwerk zo snel mogelijk rekening moet kunnen worden gehouden voor de toepassing van de bedrijfsvoorheffing;
- dat dit besluit dus van toepassing moet zijn vanaf 1 juli 2025;
- dat het ten spoedigste ter kennis moet worden gebracht van de schuldenaars van de bedrijfsvoorheffing;
- dat dit besluit dus dringend moet worden getroffen;
Op de voordracht van de Minister van Financiën,
Hebben Wij besloten en besluiten Wij :
```

### overtime-annex-iii-royal-decree-2025-08-18 p-594274be144c094d750e107e (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2025/08/18/2025005810/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### withholding-tax-royal-decree-2024-12-12 p-cfb5cfa4366023ef50f94122 (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Tekst
```

### withholding-tax-royal-decree-2024-12-12 p-a5d637cd1f7eee6062f5dcbf (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Artikel 1. Bijlage III van het KB/WIB 92, vervangen bij het koninklijk besluit van 11 december 2023 en gewijzigd bij de koninklijke besluiten van 11 maart 2024 et 15 mei 2024, wordt vervangen door de bijlage bij dit besluit.
```

### withholding-tax-royal-decree-2024-12-12 p-9fb3f1f5d5fac5b4c7af032b (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 2. Dit besluit is van toepassing op de vanaf 1 januari 2025 betaalde of toegekende inkomsten.
```

### withholding-tax-royal-decree-2024-12-12 p-c83fc3f5589388ce99b2bdee (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 3. De minister die bevoegd is voor Financiën, is belast met de uitvoering van dit besluit.
BIJLAGE.
Art. N.
(Beeld niet opgenomen om technische redenen, zie B.St. van 18-12-2024, p. 135028)
```

### withholding-tax-royal-decree-2024-12-12 p-ddf9b30fa8128f7e76ddc784 (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Handtekening
Gegeven te Brussel, 12 december 2024.
FILIP
Van Koningswege :
De Minister van Financiën,
V. VAN PETEGHEM
```

### itc-royal-decree-art-63-19-income-2026 p-af2abed6f4c83e0e998ef3cb (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
​Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)
In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
```

### overtime-relief-royal-decree-2007-06-03 p-0c1bac979f2179df77bb909f (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Artikel 1. In hoofdstuk I van het KB/WIB 92 wordt een afdeling XXVduodecies ingevoegd die luidt als volgt :
" Afdeling XXVduodecies - Vermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag (Wetboek van de inkomstenbelastingen 1992, artikel 154bis )
```

### overtime-relief-royal-decree-2007-06-03 p-4e0078011b25912abfd88bcb (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 63. 19. In uitvoering van artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
```

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-7a00610c43514f7df964ca2c (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 6. In artikel 637 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 1 september 1995 en gewijzigd bij de koninklijke besluiten van 20 juli 2000 en 1 september 2006, worden de volgende wijzigingen aangebracht :
1° in paragraaf 1 worden de woorden "de twee bestuurders bedoeld in artikel 3, § 1, 8°, van het koninklijk besluit van 4 maart 1991 met betrekking tot bepaalde instellingen voor collectieve belegging" vervangen door de woorden "de leiders bedoeld in artikel 25, van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders";
2° in paragraaf 3 worden de woorden "in artikel 68, § 1, van voormeld koninklijk besluit van 4 maart 1991 en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 8 maart 1994 op de boekhouding en de jaarrekening van bepaalde instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming" vervangen door de woorden "in B van onderafdeling I, Afdeling II, Hoofdstuk 3, Titel I, Boek I, deel II van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders, in de afdelingen IV en V, van hoofdstuk II, van titel II van het koninklijk besluit van 12 november 2012 met betrekking tot bepaalde openbare instellingen voor collectieve belegging en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 10 november 2006 op de boekhouding, de jaarrekening en de periodieke verslagen van bepaalde openbare instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-16ff33c3d635299451d6792a (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden "artikel 154bis, derde lid," vervangen door de woorden "artikel 154bis, vijfde lid,".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-e8423a37abc00e5bb73bf12d (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 8. In artikel 65 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 20 mei 1997, worden de woorden "of meewerkende echtgenoot" ingevoegd tussen de woorden "bezoldigen van bedrijfsleiders" en de woorden "behalen en die voorafbetalingen".
```

### jobsdeal-act-2019-03-23 p-26242d071d76b898b7a76723 (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 5. Artikel 4 heeft uitwerking met ingang van 1 januari 2019 en is van toepassing op de bezoldigingen die vanaf 1 januari 2019 worden betaald of toegekend.
HOOFDSTUK 4. - Overwerk
```

### jobsdeal-act-2019-03-23 p-8cd3794a56b5bb88120d330f (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 6. In artikel 154bis van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de wetten van 27 december 2006, 17 mei 2007, 27 maart 2009, 7 november 2011, het koninklijk besluit van 11 december 2013, en de wetten van 26 december 2013, 8 mei 2014, 10 augustus 2015, 16 november 2015 en 25 december 2017, worden de volgende wijzigingen aangebracht:
1° tussen het tweede en het derde lid, dat het vierde lid wordt, wordt een lid ingevoegd, luidende:
"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020 en 2021. De Ministerraad evalueert de impact van deze verhoging op de arbeidsmarkt ten laatste tegen 30 juni 2020. In geval van een positieve evaluatie kan de verhoging door een besluit dat wordt vastgesteld na overleg in de Ministerraad en uiterlijk op 31 december 2020 wordt genomen voor onbepaalde duur worden verlengd.";
2° het zesde lid, dat het zevende lid is geworden, wordt vervangen als volgt:
"De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het derde en zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.".
```

### jobsdeal-act-2019-03-23 p-ac076f2346391004b686c29e (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 7. In artikel 2751 van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij de wet van 16 november 2015, worden de volgende wijzigingen aangebracht:
1° tussen het zesde en het zevende lid, dat het achtste lid wordt, wordt een lid ingevoegd luidende:
"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 worden betaald of toegekend. De Ministerraad evalueert de impact van deze verhoging op de arbeidsmarkt ten laatste tegen 30 juni 2020. In geval van een positieve evaluatie kan de verhoging bij een besluit vastgesteld na overleg in de Ministerraad voor onbepaalde duur worden verlengd.";
2° het artikel wordt aangevuld met een lid, luidende:
"De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van het ter uitvoering van het zevende lid genomen besluit. Dit besluit houdt op uitwerking te hebben indien het niet bij wet is bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn wordt het besluit geacht nooit uitwerking te hebben gehad.".
```

### social-agreement-act-2021-12-12 p-0b2ba3b985205b4e593fb1a4 (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Artikel 16 is van toepassing vanaf aanslagjaar 2022.
HOOFDSTUK 2. - Verhoging van het aantal fiscaal voordelige overuren met overwerktoeslag
```

### social-agreement-act-2021-12-12 p-68a1bc1ff81acf5fdabf13a9 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 18. In artikel 154bis, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij de wet van 23 maart 2019, worden de volgende wijzigingen aangebracht:
1° in het derde lid worden in de eerste zin de woorden "voor de aanslagjaren 2020 en 2021" vervangen door de woorden "voor de aanslagjaren 2020, 2021 en 2023";
2° in het derde lid worden de tweede en derde zin opgeheven;
3° het derde lid wordt aangevuld met een zin, luidende:
"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslag-jaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor het aanslagjaar 2024 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2023 tot en met 30 juni 2023.";
4° in het zevende lid worden de woorden "derde en" opgeheven.
```

### social-agreement-act-2021-12-12 p-d8ec13402d2675427262e47e (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 19. In artikel 275/1, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij de wet van 2 mei 2019, worden de volgende wijzigingen aangebracht:
1° in het zevende lid worden in de eerste zin de woorden "en vanaf 1 januari 2022 tot en met 31 december 2022" ingevoegd tussen de woorden "31 december 2020" en de woorden "worden betaald of toegekend";
2° in het zevende lid worden de tweede en derde zin opgeheven;
3° het zevende lid wordt aangevuld met een zin, luidende:
"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2023 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2023 tot en met 30 juni 2023 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.";
4° het laatste lid wordt opgeheven.
```

### income-tax-code-art-154bis-historical p-000a604e23270292a42cb06b (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 154bis, vierde lid (vervangen), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 65 en 67, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024 en 2025. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025.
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

### income-tax-code-art-154bis-historical p-904ed118342857aa267dceea (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 154bis, derde lid, treedt in werking op 01.07.2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend (art. 6 en 8, W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024 en 2025. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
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

### income-tax-code-art-154bis-historical p-fa294d72b998338a7615efe1 (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 154bis, vierde lid, treedt in werking op een datum door de Koning bepaald op de eerste dag van de tweede maand die volgt op de voorafgaande goedkeuring door de Europese Commissie en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (art. 29 en 31, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
[Titel 2, hoofdstuk 1, afdeling 7 van de programmawet van 27 december 2021, dat de artikelen 29 tot 31 omvat, wordt ingetrokken (art. 64, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)]
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021 en 2023. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslag-jaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor het aanslagjaar 2024 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2023 tot en met 30 juni 2023.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 220 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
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

### fisconet-notice-fiche-281-10-income-2025 p-c4a58f715d789a081de4b71c (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
de code 337 vermelde achterstallen betrekking hebben.
bij werkgevers met een geregistreerd kassasysteem
Gewone bezoldigingen (code 395)
Vermeld hier het totale bedrag van de bezoldigingen betaald of toegekend aan
werknemers voor ‘overuren in de horecasector’ gepresteerd bij werkgevers die
gebruik maken van een geregistreerd kassasysteem49.
Aantal overuren (code 396)
Vermeld hier het totale aantal ‘overuren in de horecasector’ waarop de tegenover
de code 395 vermelde bezoldigingen betrekking hebben.
Achterstallen (code 397)
Vermeld hier het totale bedrag van de afzonderlijk belastbare achterstallen van
de bezoldigingen betaald of toegekend aan werknemers voor ‘overuren in de
horecasector’ gepresteerd bij werkgevers die gebruik maken van een
geregistreerd kassasysteem50.
44 Als bedoeld in art. 26bis, § 2bis, geconsolideerde Arbeidswet 16.03.1971 (BS 30.03.1971).
45 Als bedoeld in art. 25bis, geconsolideerde Arbeidswet 16.03.1971 (BS 30.03.1971).
46 Art. 3, 5°, geconsolideerde W 16.11.2015 houdende diverse bepalingen inzake sociale zaken (BS 26.11.2015) en circulaire
2018/C/113 van 02.10.2018.
47 Geconsolideerd KB 30.12.2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd
kassasysteem in de horecasector moet voldoen (BS 31.12.2009, Ed. 3).
```

### fisconet-notice-fiche-281-10-income-2025 p-d832065191867d7d9993b566 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
48 Geconsolideerd KB 30.12.2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd
kassasysteem in de horecasector moet voldoen (BS 31.12.2009, Ed. 3).
49 Geconsolideerd KB 30.12.2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd
kassasysteem in de horecasector moet voldoen (BS 31.12.2009, Ed. 3).
50 Geconsolideerd KB 30.12.2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd
kassasysteem in de horecasector moet voldoen (BS 31.12.2009, Ed. 3).
40/65
Versie 1 – 23 januari 2026.
Aantal overuren (code 398)
Vermeld hier het totale aantal ‘overuren in de horecasector’ waarop de tegenover
code 397 vermelde achterstallen betrekking hebben.
Fracties van overuren
Druk gedeelten van overuren uit in decimalen en rond honderdsten af naargelang het
cijfer van de duizendsten al dan niet 5 overschrijdt (vb. 3 overuren en 20 minuten =
3,333 afgerond tot 3,33 en 6 overuren en 40 minuten = 6,666 afgerond tot 6,67).
Vermeld steeds de decimalen (vb. 3,33 + 6,67 = 10,00).
VAK 18
Overuren die recht geven op een overwerktoeslag
Welke overuren worden hier beoogd?
Het betreft hier enkel de tijdens het belastbaar tijdperk effectief gepresteerde overuren
```

### fisconet-notice-fiche-281-10-income-2025 p-341cfb54b8a62127c6573d6c (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
die recht geven op een wettelijke overwerktoeslag en die in aanmerking komen voor
belastingvermindering51.
Het is daarbij van geen belang of die toeslag werd betaald of toegekend dan wel in
inhaalrust werd omgezet, noch wanneer deze betaling gebeurde of de inhaalrust werd
genomen.
Welke overuren mag u hier niet vermelden?
Vermeld hier in geen geval
• de overuren waarvan de bezoldigingen waarop ze betrekking hebben,
onderworpen zijn aan een verminderde belasting in uitvoering van art. 155 of
156, WIB 92.
• de overuren in de horecasector zoals bedoeld in vak 17.
Totaal aantal werkelijk gepresteerde overuren
die in aanmerking komen voor de begrenzing tot 180 uren:
Vermeld hier het totale aantal overuren dat recht geeft op een wettelijke
overwerktoeslag en dat effectief gepresteerd werd in het belastbaar tijdperk en
dat voorheen beperkt werd tot 130 uren maar tijdelijk verhoogd is tot 180 uren52.
die in aanmerking komen voor de begrenzing tot 180 uren (bouw met
registratiesysteem)
Vermeld hier het totale aantal overuren dat recht geeft op een wettelijke
overwerktoeslag en dat effectief gepresteerd werd in het belastbaar tijdperk
```

### fisconet-notice-fiche-281-10-income-2025 p-099f1005484ad9b5a1718916 (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
voor een werkgever die werken in onroerende staat verricht en die gebruik maakt
van een elektronisch aanwezigheidsregistratiesysteem.
Totaal (code 305)
Vermeld hier de som van de hiervoor vermelde overuren.
51 Art. 154bis, WIB 92 en circulaire Ci.RH.244/573.732 (AOIF 34/2008) van 26.09.2008.
52 Art. 65 t.e.m. 68, Programmawet 18.07.2025 (BS 29.07.2025) en circulaire 2025/C/53 van 018.09.2025.
41/65
Versie 1 – 23 januari 2026.
die in aanmerking komen voor de begrenzing tot 280 uren (code 238)
Vermeld hier het totale aantal overuren dat recht geeft op een wettelijke
overwerktoeslag en dat t effectief gepresteerd werd in het belastbaar tijdperk bij
een werkgever die hoofdzakelijk wegenwerken uitvoert, met uitsluiting van het
aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor
wie de overheid oplegt om in het weekend, op feestdagen of ’s nachts te werken,
op voorwaarde dat die werkgever gebruik maakt van een elektronisch
aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat het
overwerk daadwerkelijk werd gepresteerd tijdens de hiervoor omschreven
werkzaamheden waarvoor de overheid oplegt om in het weekend, op feestdagen
of ’s nachts te werken53.
die in aanmerking komen voor de begrenzing tot 360 uren (code 317)
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-7a3b7acaa02c7313788ace5a (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04)

```text
Art. 5. Dit hoofdstuk heeft uitwerking met ingang van 1 januari 2023.
TITEL 3. - Financiën
HOOFDSTUK 1. - Verhoging van het aantal fiscaal voordelige overuren met overwerktoeslag
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-f5ff9910d58a05012d1ac260 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 6. In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wet van 12 december 2021, worden de volgende wijzigingen aangebracht:
1° in de eerste zin worden de woorden "voor de aanslagjaren 2020, 2021 en 2023" vervangen door de woorden "voor de aanslagjaren 2020, 2021, 2023, 2024 en 2025";
2° in de tweede zin worden de woorden "voor het aanslagjaar 2024" vervangen door de woorden "voor het aanslagjaar 2026";
3° in de tweede zin worden de woorden "in de periode van 1 januari 2023 tot en met 30 juni 2023" vervangen door de woorden "in de periode van 1 januari 2025 tot en met 30 juni 2025".
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-113e5a3ed9cc0ab230fba418 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 7. In artikel 2751, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wet van 12 december 2021, worden de volgende wijzigingen aangebracht:
1° in de eerste zin worden de woorden "tot en met 31 december 2022" vervangen door de woorden "tot en met 31 december 2024";
2° in de tweede zin worden de woorden "voor de bezoldigingen die in 2023 worden betaald of toegekend" vervangen door de woorden "voor de bezoldigingen die in 2025 worden betaald of toegekend";
3° in de tweede zin worden de woorden "de periode van 1 januari 2023 tot en met 30 juni 2023" vervangen door de woorden "de periode van 1 januari 2025 tot en met 30 juni 2025".
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-7642943eba86c5fd46c4ad46 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 8. Dit hoofdstuk treedt in werking op 1 juli 2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend.
HOOFDSTUK 2. - Vrijstelling van de relance-uren
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-f86e806e252acbe87f81c5ab (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 9. § 1. In afwijking van de artikelen 31, tweede lid, 1°, en 32 van het Wetboek van de inkomstenbelastingen 1992, worden vrijgesteld van inkomstenbelastingen:
1° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 juli 2023 tot en met 31 december 2023 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2025 worden betaald of toegekend;
2° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2024 tot en met 31 december 2024 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2026 worden betaald of toegekend;
3° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2025 tot en met 30 juni 2025 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2027 worden betaald of toegekend.
De in het eerste lid bedoelde vrijstelling is slechts van toepassing op voorwaarde dat de bezoldigingen voor de betrokken uren niet meer bedragen dan de bezoldigingen die overeenkomstig de arbeidsovereenkomst, het arbeidsreglement of een collectieve arbeidsovereenkomst verschuldigd zijn voor die uren wanneer ze niet als overuur zouden kwalificeren.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-287dc36de1a066891c939948 (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
§ 2. Wanneer de belastingplichtige bijkomende vrijwillige overuren heeft gepresteerd:
1° in 2023 en niet alle bezoldigingen voor die in 2023 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2023 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
2° in 2024 en niet alle bezoldigingen voor die in 2024 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2024 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
3° in 2025 en niet alle bezoldigingen voor die in 2025 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2025 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend.
Wanneer in een belastbaar tijdperk bezoldigingen worden betaald of toegekend voor meer dan het aantal voor dat belastbare tijdperk vrijstelbare bijkomende vrijwillige overuren, wordt de vrijstelling verhoudingsgewijs aangerekend op de bezoldigingen voor de respectievelijk in 2023, 2024 of 2025, gepresteerde bijkomende vrijwillige overuren.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-164afd79d7277336e2973557 (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
§ 3. De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992 en de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-a371fb6c2402026b724af2f5 (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
§ 4. De in paragraaf 1 bedoelde bezoldigingen worden vermeld op de berekeningsnota die gevoegd is bij het aanslagbiljet inzake personenbelasting van de genieter.
```

### programme-act-2025-07-18 p-a8497067759df0dfcd9fa88f (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 67. In artikel 2, §§ 1 tot 3, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, worden de woorden "30 juni 2025" telkens vervangen door de woorden "31 december 2025".
```

### various-fiscal-provisions-act-2026-02-10 p-9538f5ae2620ff4d1798990a (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 53. In artikel 2 van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, gewijzigd bij de programmawet van 18 juli 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden de woorden "en in de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", in de periode van 1 januari 2025 tot en met 31 december 2025 en in de periode van 1 januari 2026 tot en met 31 maart 2026";
2° in paragraaf 2 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026";
3° in paragraaf 3 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026".
```

### various-fiscal-provisions-act-2026-02-10 p-ce8b9af85c8cd411f28dd9ee (cited by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 54. Artikel 9, § 1, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 18 juli 2025, wordt aangevuld met een bepaling onder 4°, luidende:
"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd."
```

### various-fiscal-provisions-act-2026-02-10 p-6b41d99aff1ab9f8a49869ef (context by lk-afe1853b-9049-4d80-aa73-173dbe78ea04, lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 55. De artikelen 53 en 54 hebben uitwerking met ingang van 1 januari 2026.
TITEL 9. - AUTOFISCALITEIT
```

### labour-act-1971 p-051d7c6f27c4f5134aa12dda (cited by lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 34ter. <Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998> De tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste twaalf opeenvolgende uren rust bestaan.
Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid.
Onderafdeling 1. [1 Definitie van nachtarbeid]1
----------
(1)<W 2026-05-18/10, art. 11, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-d2468476d92d8240d8cc36be (cited by lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 35.[1 § 1. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
§ 2. In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur. Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur. Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026.
§ 3. Het bedrag van de premie voor de arbeidsprestaties verricht tussen 23 uur en 6 uur in de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedraagt minimaal het bedrag van de financiële vergoeding per uur zoals bepaald in artikel 2, § 1, van de collectieve arbeidsovereenkomst nr. 49 van 21 mei 1991 betreffende de waarborg van een specifieke financiële vergoeding ten gunste van de werknemers die zijn tewerkgesteld in het kader van ploegenarbeid met nachtprestaties of andere vormen van arbeid met nachtprestaties.
§ 4. Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing. De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming.
§ 5. Voor de toepassing van dit artikel, wordt begrepen onder:
1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2. Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;
2° distributiesector en aanverwante sectoren, met inbegrip van de elektronische handel:
a) de ondernemingen die, cumulatief:
1° al naargelang het geval, onder de bevoegdheid vallen van:
- het aanvullend paritair comité voor de werklieden;
- het paritair comité voor de handel in voedingswaren;
- het paritair subcomité voor de houthandel;
- het paritair comité voor de handel in brandstoffen;
- het paritair subcomité voor het wegvervoer en de logistiek voor rekening van derden;
- het paritair subcomité voor de elektriciens: installatie en distributie;
- het paritair subcomité voor de metaalhandel;
- het aanvullend paritair comité voor de bedienden;
- het paritair comité voor de zelfstandige kleinhandel;
- het paritair comité voor de bedienden uit de kleinhandel in voedingswaren;
- het paritair subcomité voor de middelgrote levens- middelenbedrijven;
```

### labour-act-1971 p-fdd7b7d5a130a168f1ee3102 (cited by lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
- het paritair comité voor de bedienden uit de internationale handel, het vervoer en de logistiek;
- het paritair comité voor de grote kleinhandelszaken;
- het paritair comité voor de warenhuizen, en die
2° al naargelang het geval, een van de volgende activiteiten uitoefenen:
- de kleinhandel.
Onder kleinhandel wordt verstaan: het gewoonlijk produceren of aankopen en doorverkopen van goederen onder eigen naam en voor eigen rekening aan consumenten, aan particulieren en, behalve voor wat de dagbladhandelaars, nachtwinkels en winkels in tankstations betreft, op voorwaarde dat dit geheel of gedeeltelijk online gebeurt;
- de groothandel.
Onder groothandel wordt verstaan: de aankoop en de verkoop van goederen, hetzij aan handelaars die de goederen op hun beurt gaan doorverkopen, hetzij aan beroepsgebruikers, zijnde aan natuurlijke personen of rechtspersonen die deze goederen gaan gebruiken in het kader van hun beroep, voor de uitoefening van hun activiteit;
- de logistieke activiteiten voor rekening van derden.
Onder logistieke activiteiten wordt verstaan: ontvangst, opslag, weging, verpakking, etikettering, voorbereiding van bestellingen, beheer van voorraden of verzending van grondstoffen, goederen of producten in de verschillende stadia van hun economische cyclus, zonder dat er nieuwe halfafgewerkte of afgewerkte grondstoffen, goederen of producten worden voortgebracht;
- de elektronische handel.
Onder elektronische handel wordt verstaan: de handel die behoort tot de klein- en groothandel en die verloopt via het internet;
a) bpost.
§ 6. Vanaf 1 april 2027, maar uiterlijk op 30 september 2027, bezorgen de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad op eigen initiatief een evaluatierapport aan de minister van Werk over de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°. Na ontvangst van een dergelijk evaluatierapport kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, deze definitie wijzigen.
Onverminderd het eerste lid, kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, vanaf 1 oktober 2027, de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°, eveneens wijzigen na het advies van de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad te hebben ingewonnen. De Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad bezorgen hun advies binnen de twee maanden na het verzoek, bij gebreke waarvan er niettemin zal worden doorgegaan]1.
----------
(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 2. [1 Arbeidsregeling met prestaties tussen 20 en 6 uur maar die geen arbeidsregeling met nachtprestaties is in de zin van artikel 38, § 4.]1
----------
(1)<W 2026-05-18/10, art. 13, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-68390c1a6cd21b2ae1e8f0d2 (context by lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 36.[1 Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-9e1182be0002e35ce54b3fa4 (context by lk-b06e7bf8-f75c-4a49-929a-26e0d360a567, lk-b9de5988-4bc6-458a-abab-43296e568523)

```text
Art. 34bis. <Ingevoegd bij W 1997-02-17/47, art. 4; Inwerkingtreding : 08-04-1998> § 1. Jeugdige werknemers mogen geen nachtarbeid verrichten.
Jeugdige werknemers ouder dan zestien jaar mogen evenwel in de bij artikel 26 bedoelde gevallen tot 23 uur worden tewerkgesteld. De werkgever die in toepassing van deze afwijking nachtarbeid doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
De Koning kan, zo nodig en onder de door Hem vast te stellen voorwaarden, toelaten dat er 's nachts wordt gewerkt in bepaalde bedrijfstakken, bedrijven of beroepen voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
De Koning mag deze bevoegdheid enkel uitoefenen voor de jeugdige werknemers ouder dan 16 jaar, tenzij voor een werkzaamheid bedoeld bij hoofdstuk II, afdeling I, onderafdeling 3.
§ 2. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
Deze tijdsgrenzen worden vastgesteld op hetzij 22 en 6 uur, hetzij 23 en 7 uur voor de jeugdige werknemers ouder dan 16 jaar die :
1° arbeid verrichten die wegens de aard niet mag worden onderbroken;
2° arbeid in opeenvolgende ploegen verrichten.
§ 3. Voor jeugdige werknemers en in geval van toepassing van § 1, derde lid, blijft nachtarbeid verboden tussen middernacht en vier uur.
```

### fps-employment-posting-sheet-pc124-en p-4a80187879340e4f37f259bb (cited by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 13. At the end of the year of service, the collecting body referred to in Article 6 draws up the
document mentioned in Article 10, paragraph 1 and sends it to the worker at the latest by 31 October
following the end of the year of service set out in Article 11, paragraph 2, 1° as far as fidelity stamps
are concerned.
```

### fps-employment-posting-sheet-pc124-en p-cab724112ff4b9f6383dffd9 (cited by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 14. In the event of workers being posted in Belgium by a foreign employer in the year of service,
the document referred to in Article 10, paragraph 1, is sent to the employer or his/her representative in
Belgium.
The foreign employer or his/her representatives in Belgium are required to deliver the document to the
workers concerned at the latest by the date mentioned in the previous article.
```

### fps-employment-posting-sheet-pc124-en p-83469488be2b25600f816b6d (context by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 15. If the worker has not received the document by the date stated in Article 14, he/she must
contact his union or the collecting body referred to in Article 6 as soon as possible in order to find out
what the reason might be.
```

### fps-employment-posting-sheet-pc124-en p-b134840a047fbe35e48ac8ac (cited by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 11. The term ‘year of service’ means the 12-month period from 1 July to 30 June of the next year.
2.2.1.4 Provisions concerning the sending of the stamps by the employer
```

### fps-employment-posting-sheet-pc124-en p-6e51a45a0940e34c0a9c2c08 (context by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 10. The collecting body (the non-profit making organisation called Employers’ Office for the
Organization and Supervision of the Welfare schemes (Office Patronal d'Organisation et de Contrôle
des Régimes de Sécurité d'Existence /Patronale Dienst voor Organisatie en Kontrole van de
Bestaanszekerheidsstelsels – OPOC/PDOK)) is responsible for providing the documents containing the
stamps to which workers are entitled and for which contributions were paid by their employer, in
accordance with chapter II of this agreement, for all quarters of the year of service in question. The
stamps, in accordance with Article 2, amount to 9% of the wages for the allocation of bad-weather
stamps.
```

### fps-employment-posting-sheet-pc124-fr p-b798d609ef5ad0706c7a016a (context by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 13. À la fin de l'exercice, l'organisme de perception visé à l'article 6 établit le document visé à
l'article 10, 1erralinéa et l'envoie à l'ouvrier, au plus tard : le 31 octobre suivant la fin de l'exercice fixé à
l'article 11, alinéa 2, 1°, s'il s'agit du timbre intempéries.
```

### fps-employment-posting-sheet-pc124-fr p-766ebb8aa0e562f021158495 (cited by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 14. Par dérogation à l'article précédent, pour les ouvriers qui, au cours de l'exercice, ont été
détachés en Belgique au service d'un employeur étranger, le document visé à l'article 10, 1' alinéa est
envoyé à l'employeur ou à son représentant en Belgique.
CP 124 13
Dernière adaptation: 13/10/2026
L'employeur étranger ou son représentant en Belgique sont tenus de remettre le document aux
ouvriers concernés au plus tard à la date indiquée à l'article qui précède.
Art.15. Si l'ouvrier n'a pas reçu son document à la date indiquée à l'article 14, il contacte au plus vite
son organisation syndicale ou l'organisme de perception visé à l'article 6 afin d'en connaître la raison.
```

### fps-employment-posting-sheet-pc124-fr p-5e0c15cf66661c4311f5db9b (context by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 16. Si la non-réception du document est due à la défaillance de l'employeur, l'ouvrier demande à
son employeur de régulariser immédiatement la situation et, en l'absence d'une régularisation,
introduit une plainte auprès de l'Inspection pour le Contrôle des lois sociales.
Si, malgré ces démarches, l'ouvrier n'a pas été mis, six mois après les dates fixées à l'article 14, en
possession de son document, il lui incombe d'introduire une requête au Fonds de sécurité d'existence
des ouvriers de la construction en vue d'obtenir l'intervention supplétive dudit fonds, en joignant à sa
requête toutes les indications nécessaires concernant la plainte déposée à charge de son employeur.
Si la requête est fondée, le Fonds de sécurité d'existence des ouvriers de la construction délivre à
l'ouvrier un document dit "contentieux" correspondant à la valeur du timbre mérité.
```

### pc124-stamps-cao-binding-2014-04-28 p-43d5c786f145b7d240f499d4 (cited by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 13. Op het einde van het dienstjaar maakt het in artikel 6 bedoelde inningsorganisme het in artikel 10, 1ste lid bedoelde document op en stuurt het naar de arbeider, uiterlijk op :
1° 31 oktober volgend op het einde van het in artikel 11, 2e lid, 1°, vastgestelde dienstjaar, als het de getrouwheidszegel betreft;
2° 29 april volgend op het einde van het in artikel 11, 2e lid, 2°, vastgestelde dienstjaar, als het de weerverletzegel betreft.
Het voormelde inningsorganisme stuurt tegelijk het in artikel 10, 3e lid bedoelde overzichtsdocument aan de werkgever.
```

### pc124-stamps-cao-binding-2014-04-28 p-86b0d51516299fee0733f35e (cited by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 14. Voor de arbeiders die in het dienstjaar naar België werden gedetacheerd in dienst van een buitenlandse werkgever, wordt, in afwijking op het vorige artikel, het in artikel 10, 1e lid bedoelde document aan de werkgever of diens vertegenwoordiger in België opgestuurd.
De buitenlandse werkgever of diens vertegenwoordigers in België zijn gehouden het document aan de betrokken arbeiders te overhandigen uiterlijk op het in vorig artikel vermelde data.
```

### pc124-stamps-cao-binding-2014-04-28 p-fa9133424e4ebd4d8ab067ee (context by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 15. Zo de arbeider op de in artikel 14 vermelde data zijn document niet heeft ontvangen, neemt hij zo snel mogelijk contact op met zijn vakorganisatie of het in artikel 6 bedoelde inningsorganisme, ten einde de reden te kennen.
```

### pc124-stamps-cao-binding-2014-04-28 p-c2ff1f919cfa03878d81dd12 (context by lk-d1b06c8e-85b5-4cce-a905-db26938379bd)

```text
Art. 12. De gegevens uit de DMFA-aangiften en de bijzondere aangiftestaten worden opgetekend en per bijdrageplichtige werkgever op een individuele rekening genoteerd.
Op het einde van elk halfjaar van het dienstjaar sluit het in artikel 6 bedoelde inningsorganisme de individuele rekening af en maakt een vergelijking tussen het resultaat en de gegevens uit de aangiften, bedoeld in het vorige lid.
De aldus opgemaakte verrekening wordt meegedeeld aan de werkgevers die hun verplichtingen niet zijn nagekomen.
HOOFDSTUK V. - Bepalingen betreffende de verzending van de zegels
```

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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

### personal-income-tax-reform-act-2026-07-15 p-d8667bfabf2ab633b8052b27 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 47. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 44 van deze wet, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt aangevuld met een streepje, luidende:
"- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.";
2° in het tweede lid worden de woorden "130 uren" telkens vervangen door de woorden "180 uren";
3° het derde lid wordt opgeheven;
4° het vierde lid, dat het derde lid wordt, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.";
5° in het vijfde lid, dat het vierde lid wordt, worden de woorden "130 uren" vervangen door de woorden "180 uren" en worden de woorden "voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf".
```

### personal-income-tax-reform-act-2026-07-15 p-6e409bb31c9deec5af3084c8 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 48. In artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 45 van deze wet, worden de volgende wijzigingen aangebracht:
1° in het zesde lid worden de woorden "eerste 130 uren" vervangen door de woorden "eerste 180 uren";
2° het zevende lid wordt opgeheven;
3° het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.";
4° in het negende lid, dat het achtste lid wordt, worden de woorden "maximum van 130 uren overwerk" vervangen door de woorden "maximum van 180 uren overwerk" en worden de woorden "of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf";
5° het tiende lid, dat het negende lid wordt, wordt aangevuld met de zin "De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid."
```

### personal-income-tax-reform-act-2026-07-15 p-37e6893031054149d376ced9 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 49. Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.
TITEL 8. - BEZOLDIGINGEN VAN JONGE SPORTERS
```

### personal-income-tax-reform-act-2026-07-15 p-7a782c83d8bbe0f03aaf18e5 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 50. In artikel 171, 4°, j), van hetzelfde Wetboek, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de programmawet van 27 december 2021, worden de woorden "16 jaar" vervangen door de woorden "15 jaar".
```

### welfare-act-1996 p-e8f95c7194d40eae7e49cb27 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 30.[1 ...]1
----------
(1)<Opgeheven bij W 2009-05-06/03, art. 52, 019; Inwerkingtreding : 29-05-2009>
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 2751, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 20 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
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
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### circular-2025-c-53-overtime p-5ca3ab2c55771c7ce4a503a5 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
V. PW 18.07.2025 – gecoördineerde versie van het WIB 92
16. De gecoördineerde versie van art. 154bis, WIB 92, met de wijzigingen door art. 65, PW 18.07.2025 aangeduid in vet, luidt als volgt:
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### circular-2025-c-53-overtime p-8c40651a50904483d3e73b2c (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7; excerpt; retrieve the complete passage with source.passages)

```text
[... 1748 characters before]
iek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd. De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheff
[... 508 characters after]
```

### circular-2025-c-53-overtime p-a780695f01af65c62d75ac6e (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
VI. Wetgeving
- Art. 65, 66 en 69, PW 18.07.2025 (BS 29.07.2025 – Numac: 2025005578)
- Art. 154bis, derde lid, WIB92
- Art. 2751, zevende lid, WIB 92
- KB 18.08.2025 (BS 22.08.2025, Ed. 3 – Numac: 2025005810).
Interne ref.: 745.975
```

### circular-2026-c-40-overtime-road-rail-works p-0aed704a21af0181cc9f28b5 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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

### circular-2026-c-40-overtime-road-rail-works p-649b141c8c5c9cf338028392 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
5. Onderaannemers
25. Eén van de voorwaarden voor de verhoging van het aantal overuren naar 280 uren voor wegenwerken en spoorwegwerken is dat het moet gaan om werkgevers voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken.
26. Wat de onderaannemers betreft, is het in dat verband niet vereist dat de overheid die verplichting rechtstreeks aan hen oplegt. Het volstaat dat in het kader van een aanbestedingsprocedure deze verplichting door de overheid wordt opgelegd aan de hoofdaannemer. Aangezien de hoofdaannemer aansprakelijk is voor al zijn aangestelde onderaannemers werkt deze verplichting dan ook door naar die onderaannemers (onrechtstreekse verplichting). Kortom, om te kunnen voldoen aan deze voorwaarde, moet er op de onderaannemer rechtstreeks of onrechtstreeks een door de overheid opgelegde verplichting rusten om in het weekend, op feestdagen of 's nachts te werken.
```

### circular-2026-c-40-overtime-road-rail-works p-1156b18bc7e5d201eeb89536 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
6. Uitzendarbeid
27. De verhoging van het aantal overuren naar 280 uren voor wegenwerken en spoorwegwerken is eveneens van toepassing op uitzendarbeid.
28. De specifieke voorwaarden die voor de werkgevers gelden, moeten in dat geval dan niet vervuld zijn in hoofde van het erkende uitzendkantoor maar wel in hoofde van de gebruiker aan wie het erkende uitzendkantoor de uitzendkracht ter beschikking stelt. Concreet betekent dit dat:
- de gebruiker hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen of kabels, of spoorwegwerken moet uitvoeren
- de overheid aan de gebruiker de verplichting moet hebben opgelegd om de werken in het weekend, op feestdagen of 's nachts uit te voeren
- de gebruiker gebruik moet maken van een elektronisch aanwezigheidsregistratiesysteem.
```

### circular-2026-c-40-overtime-road-rail-works p-5f0ad1f52094601c3f81fb45 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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

### circular-2026-c-40-overtime-road-rail-works p-aa00c3b5da4207dc76905d84 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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

### circular-2026-c-40-overtime-road-rail-works p-c2a7d7af22e58996220b598b (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
II. Verhoging fiscaal voordelige overuren naar 280 overuren voor werknemers tewerkgesteld bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten
```

### belcotax-on-web-brochure-income-2026 p-581af3c5ca5dec61c9a66ecf (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
e) 9. Tegen 33% belastbaar:
1) Gelegenheidswerknemer in de horecasector ................................................... 2.132
2) Gepensioneerde werkzaam in de zorgsector ................................................... 2.178
TOTAAL (2.132 + 2.178) ............................................................... 263 read-only (2.141)
f) 14. Premie van het Impulsfonds voor de huisartsengeneeskunde verkregen door een erkend
huisarts om zich te vestigen in een ‘prioritaire’ zone ...................................... 267 .................. 2.066
10. 4. Door sportbeoefenaars voor hun sportieve activiteiten verkregen:
a) Bezoldigingen ...................................................................................... 273 .................. 2.119
b) Vervroegd vakantiegeld ....................................................................... 274 .................. 2.120
c) Achterstallen ........................................................................................ 275 .................. 2.121
d) Opzeggingsvergoedingen .................................................................... 276 .................. 2.122
11. 5. Door scheidsrechters voor hun activiteiten als scheidsrechter tijdens sportwedstrijden of
door opleiders, trainers en begeleiders voor hun activiteiten ten behoeve van sportbeoefenaars
verkregen bezoldigingen:
a) Bezoldigingen ...................................................................................... 277 .................. 2.123
b) Vervroegd vakantiegeld ....................................................................... 278 .................. 2.124
c) Achterstallen ........................................................................................ 279 .................. 2.125
d) Opzeggingsvergoedingen .................................................................... 280 .................. 2.126
17. 6. Overuren die recht geven op een overwerktoeslag
a) Totaal aantal werkelijk gepresteerde overuren:
```

### belcotax-on-web-brochure-income-2026 p-c4744937c4791291d85ce7b3 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
1) - die in aanmerking komen voor de begrenzing tot 180 uren (*) ............................. 2.118
- die in aanmerking komen voor de begrenzing tot 180 uren
(bouw met registratiesysteem) (*) ........................................................................ 2.176
die in aanmerking komen voor de begrenzing van 180 uren (*)..... 305 ...... 2.142
2) die in aanmerking komen voor de begrenzing van 280 uren (*):.... 238 .................. 2.209
3) die in aanmerking komen voor de begrenzing tot 360 uren (*) ...... 317 .................. 2.110
74/241
b) Berekeningsgrondslag van de overwerktoeslag voor overuren die recht geven op een
vermindering van:
1) 66,81% ..................................................................................... 233 .................. 2.067
- Aantal uren (*) .................................................................................................... 2.095
2) 57,75% ..................................................................................... 234 .................. 2.068
- Aantal uren (*) ........................................................................... ........................ 2.097
24. 7. Werkbonus
a) Die in aanmerking komt voor het belastingkrediet van 33,14% ............ 284 .................. 2.115
b) Die in aanmerking komt voor het belastingkrediet van 63% ................. 360 .................. 2.210
8. Voor vrijstelling in aanmerking komende bezoldigingen, vergoedingen en voordelen
8. a) Niet-recurrente resultaatgebonden voordelen
a) 1) Voordelen ........................................................................................ 242 .................. 2.117
b) 2) Achterstallen ................................................................................... 243 .................. 2.127
```

### belcotax-on-web-brochure-income-2026 p-fd78dc21f837146b00ebff0c (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
13. b) Vergoedingen en voordelen voor woon-werkverkeer
a) 1) Openbaar gemeenschappelijk vervoer..................................................................... 2.086
b) 2) Georganiseerd gemeenschappelijk vervoer:
Bedrag .............................................................................................................. 2.087
Individuele overeenkomst ter beschikking gehouden ...................................... 2.040
(1 = ja, 0 = niet van toepassing)
c) 3) Ander vervoermiddel ................................................................................................. 2.088
d) 4) Verplaatsingen met een rijwiel of speed pedelec:
Bedrag .............................................................................................................. 2.207
Aantal km .......................................................................................................... 2.226
e) 5) Voordeel ontstaan uit de terbeschikkingstelling van een rijwiel of speed pedelec: . 2.208
6) Tijdelijke verhoging van de vergoedingen voor woon-werkverkeer ......................... 2.211
f) 7) TOTAAL........................................................................................... 254 read-only (2.077)
16. c) Bezoldigingen voor overuren in de horeca:
a) 1) Bij werkgevers zonder geregistreerd kassasysteem:
1) a. Gewone bezoldigingen:
Bedrag................................................................................. 335 .................. 2.061
Aantal overuren................................................................... 336 .................. 2.167
2) b. Achterstallen:
Bedrag................................................................................. 337 .................. 2.111
```

### belcotax-on-web-brochure-income-2026 p-5e937fcdbfb72eace5211a40 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
2.042 0, 1, 2 of 3
Zeeman pool/niet pool
Bezoldiging bestaat
2.045 00, 01, 02 of 03
geheel, hoofdzakelijk of
bijkomstig uit fooien
2.060, 2.062, 2.069, 2.076, 2.062 = 2.060 + 2.076 + 2.204 + 2.069 +
2.082, 2.083, 2.204 2.082 +2.083 Totaal vergoeding
2.074, 2.131, 2.133 2.074 = 2.131 + 2.133
Totaal bedrijfsvoorheffing
2.077, 2.086, 2.087, 2.088,
2.077 = 2.086 + 2.087 + 2.088 +2.207+2.208 Totaal
2.207, 2.208 verplaatsingskosten
Code dient 3 cijfers te
4.020 Binnen 4.020 moeten de zones 2.092
bevatten
telkens 3 cijfers bevatten
Rij van karakters met enkel de waarde A tot
2.099
K of Z Voordelen van alle aard
```

### belcotax-on-web-brochure-income-2026 p-68b8dea96f0711f9909810aa (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Totaal
2.118, 2.142, 2.176 2.142 = 2.118+2.176
2.130 2.130 ≤ 111000 PC privé: max bedrag per
jaar per schuldenaar
Totaal
2.132, 2.141, 2.178 2.141 = 2.132 + 2.178
2.138 2.138 <= 12000
Maximaal 120 uur
84/241
Vergoeding voor overuren
2.167, 2.168 2.167 en 2.168 ≤ 300 uur
in de horeca, beperkt tot
300 uur.
Vergoeding voor overuren
2.169, 2.170 2.169 en 2.170 ≤ 360 uur
in de horeca, beperkt tot
360 uur.
De vrijstelling bedraagt
2.180 2.180 <= 7720
maximum 7720 euro voor
```

### belcotax-on-web-brochure-income-2026 p-e0fb99b1e554fddba33d510f (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
het inkomstenjaar 2026
2.196 2.196 <= 120 uur
Maximaal 120 uur
2.198 2.198 <= 18440,00 EUR Maximum flexi-job niet
gepensioneerd
2.228 2.228<=120 uur
Maximum 120 uur
2.095 2.095 <= 2000,00
Maximumaantal uren
2.097 2.097 <= 2000,00
Maximumaantal uren
12.6.2.3 Waarschuwingen
2.082, 2.083, 4.220 Als 2.082>0 of 2.083>0, dan 4.220 niet leeg Percentage aandelenoptie
2.036, b Het nationaal nummer van de genieter b is
Het nationaal nummer is
verplicht indien verplicht bij
2.036 = 1 of 2 grensarbeiders
Waarschuwing: Voor
ALS 2.038 = 1, DAN 2.074 >= buitenlandse
seizoenarbeiders in de
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-d4746d6912de6bd21fe8499d (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen
tijdens de pre-opening van de nieuwe versie van de toepassing Belcotax-On-Web.
7. 2. Weerverletzegels ................................................................................... 271 .................. 2.116
6. 3. Afzonderlijk belastbare inkomsten
a) Vervroegd vakantiegeld (ander dan bedoeld in 10b en 11b) .............. 251 .................. 2.063
b) Achterstallen (andere dan bedoeld in 8b, 10c en 11c) ........................ 252 .................. 2.064
c) Opzeggingsvergoedingen (andere dan bedoeld in 10d en 11d)
en inschakelingsvergoedingen ............................................................ 308 .................. 2.065
d) Bezoldigingen van de maand december (Overheid) ......................... 247 .................. 2.070
e) 9. Tegen 33% belastbaar:
1) Gelegenheidswerknemer in de horecasector ................................................... 2.132
2) Gepensioneerde werkzaam in de zorgsector ................................................... 2.178
Totaal (2.132 + 2.178).................................................................... 263 read-only
(2.141)
f) 14. Premie van het Impulsfonds voor de huisartsengeneeskunde verkregen door een
erkend huisarts om zich te vestigen in een ‘prioritaire’ zone ...... 267 .................. 2.066
10. 4. Door sportbeoefenaars voor hun sportieve activiteiten verkregen:
a) Bezoldigingen ...................................................................................... 273 .................. 2.119
b) Vervroegd vakantiegeld ....................................................................... 274 .................. 2.120
c) Achterstallen ........................................................................................ 275 .................. 2.121
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-5013211c0d252f68cd16cbb2 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
d) Opzeggingsvergoedingen .................................................................... 276 .................. 2.122
11. 5. Door scheidsrechters voor hun activiteiten als scheidsrechter tijdens
sportwedstrijden of door opleiders, trainers en begeleiders voor hun activiteiten ten
behoeve van sportbeoefenaars verkregen bezoldigingen:
a) Bezoldigingen ...................................................................................... 277 .................. 2.123
b) Vervroegd vakantiegeld ....................................................................... 278 .................. 2.124
c) Achterstallen ........................................................................................ 279 .................. 2.125
d) Opzeggingsvergoedingen .................................................................... 280 .................. 2.126
17. 6. Overuren die recht geven op een overwerktoeslag
a) Totaal aantal werkelijk gepresteerde overuren:
1) - die in aanmerking komen voor de begrenzing tot 180 uren (*) ............................. 2.118
- die in aanmerking komen voor de begrenzing tot 180 uren
(bouw met registratiesysteem) (*) ........................................................................ 2.176
die in aanmerking komen voor de begrenzing van 180 uren (*)..... 305 ...... 2.142
2) die in aanmerking komen voor de begrenzing van 280 uren (*):.... 238 .................. 2.209
3) die in aanmerking komen voor de begrenzing tot 360 uren (*) ...... 317 .................. 2.110
32/170
Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen
tijdens de pre-opening van de nieuwe versie van de toepassing Belcotax-On-Web.
b) Berekeningsgrondslag van de overwerktoeslag voor overuren die recht geven op een
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-550cbdea13f890c28cadcbee (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
vermindering van:
- 66,81% ....................................................................................... 233 .................. 2.067
- Aantal uren (*) .................................................................................................... 2.095
- 57,75% ....................................................................................... 234 .................. 2.068
- Aantal uren (*) ........................................................................... ........................ 2.097
24. 7. Werkbonus
a) Die in aanmerking komt voor het belastingkrediet van 33,14% ............ 284 .................. 2.115
b) Die in aanmerking komt voor het belastingkrediet van 52,54% ............ 360 .................. 2.210
8. Voor vrijstelling in aanmerking komende bezoldigingen, vergoedingen
en voordelen
8. a) Niet-recurrente resultaatgebonden voordelen
a) 1) Voordelen ........................................................................................ 242 .................. 2.117
b) 2) Achterstallen ................................................................................... 243 .................. 2.127
13. b) Vergoedingen en voordelen voor woon-werkverkeer
a) 1) Openbaar gemeenschappelijk vervoer..................................................................... 2.086
b) 2) Georganiseerd gemeenschappelijk vervoer:
Bedrag .............................................................................................................. 2.087
Individuele overeenkomst ter beschikking gehouden ...................................... 2.040
(1 = ja, 0 = niet van toepassing)
c) 3) Ander vervoermiddel ................................................................................................. 2.088
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-a06e8cbed55152bc87a1b237 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
0.1
0.99
0.031
0.0001
2.029 = 0 of 1 Enkel opgave 325
2.031 2.031 = 0 or 1 Prestaties voor
verenigingsactiviteiten
2.036 = 0, 1 of 2 Franse grensarbeider
2.037 = 1 of 2 Vergoeding kosten
2.041 = 0 of 1 Overheidspersoneel
2.042 0, 1, 2 of 3 Zeeman pool/niet pool
Bezoldiging bestaat
2.045 00, 01, 02 of 03 geheel, hoofdzakelijk of
bijkomstig uit fooien
41/170
Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen
tijdens de pre-opening van de nieuwe versie van de toepassing Belcotax-On-Web.
2.060, 2.062, 2.069, 2.076, 2.062 = 2.060 + 2.076 + 2.204 + 2.069 +
Totaal vergoeding
2.082, 2.083, 2.204 2.082 +2.083
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-11e0e4d719a414ac3588a05c (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
2.074, 2.131, 2.133 2.074 = 2.131 + 2.133 Totaal bedrijfsvoorheffing
2.077, 2.086, 2.087, 2.088,
2.077 = 2.086 + 2.087 + 2.088 +2.207+2.208 Totaal
2.207, 2.208 verplaatsingskosten
4.020 Binnen 4.020 moeten de zones 2.092 Code dient 3 cijfers te
bevatten
telkens 3 cijfers bevatten
Rij van karakters met enkel de waarde A tot
2.099 Voordelen van alle aard
K of Z
2.118, 2.142, 2.176 2.142 = 2.118+2.176 totaal
2.130 2.130 ≤ 111000 PC privé: max bedrag per
jaar per schuldenaar
2.132, 2.141, 2.178 2.141 = 2.132 + 2.178 totaal
2.138 2.138 <= 12000 Maximaal 120 uur
Vergoeding voor overuren
2.167, 2.168 2.167 en 2.168 ≤ 300 uur in de horeca, beperkt tot
300 uur.
Vergoeding voor overuren
2.169, 2.170 2.169 en 2.170 ≤ 360 uur in de horeca, beperkt tot
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-509609b217de41d0a18b5d09 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
360 uur.
De vrijstelling bedraagt
2.180 2.180 <= 754000 maximum 7.540 euro voor
het inkomstenjaar 2026
2.196 2.196 <= 12000 Maximaal 120 uur
2.198 2.198 <= 18000,00 EUR Maximum flexi-job niet
gepensioneerd
2.228 2.228<=12000 Maximum 120u
(overtimehours2025)
42/170
Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen
tijdens de pre-opening van de nieuwe versie van de toepassing Belcotax-On-Web.
6.6.2.3 Waarschuwingen
2.082, 2.083, 4.220 Als 2.082>0 of 2.083>0, dan 4.220 niet leeg Percentage aandelenoptie
2.036, b Het nationaal nummer van de genieter b is
Het nationaal nummer is
verplicht indien verplicht bij
2.036 = 1 of 2 grensarbeiders
Waarschuwing: Voor
ALS 2.038 = 1, DAN 2.074 >= buitenlandse
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-5aac1e9053e3076afadbcfa4 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
via manuele encodage in de schermen in te voeren.
Tijdens deze pre-opening van de toepassing zullen nog niet alle functionaliteiten kunnen getest
worden.
1. Verloop van de testen tijdens de pre-opening van de toepassing
Belcotax-On-Web.
1.1 Inlog procedure
Het inloggen tijdens de pre-opening verloopt zoals in de huidige toepassing.
1) Meer informatie kan u vinden op volgende pagina: https://financien.belgium.be/nl/E-
services/Belcotaxonweb/hoe-toegang-krijgen-tot-belcotax-on-web#q1.
Eenmaal de login geslaagd is, moet u uw contactgegevens invullen alvorens u de
toepassing kan gebruiken.
Gelieve voor het GSM-nummer en vaste telefoonnummer een prefix te willen voorzien.
10/170
Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen
tijdens de pre-opening van de nieuwe versie van de toepassing Belcotax-On-Web.
1.2 Beperkingen van de testen
Tijdens de pre-opening gelden enkele belangrijke beperkingen waarmee u rekening moet houden bij
het uitvoeren van uw testen.
Het kan gebeuren dat tijdens de testperiode de applicatie tijdelijk niet beschikbaar is vanwege een
update of het verhelpen van bugs.
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-7a1c200cd6f590523eb6c7e9 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Ten slotte is de reikwijdte van de testen beperkt tot de soorten fiches die in deze documentatie worden
beschreven en deze enkel voor inkomstenjaar 2026.
1.3 Wat te doen bij vragen of problemen?
Indien u problemen ondervindt bij het gebruik van de testmodule of u heeft bijkomende vragen, dan
kan u steeds onze dienst contacteren via het e-mailadres: belcotax@minfin.fed.be
met als onderwerp: ‘NIEUWE BELCOTAX-ON-WEB – TESTFASE PRE-OPENING’ .
Op deze manier kunnen we de binnenkomende vragen of problemen beter opvolgen en sneller
behandelen.
2. Enkele nieuwigheden
2.1 Verzending
Een verzending kan worden opgedeeld in drie soorten ‘Zendingen’. Voor elke soort werd een apart
submenu voorzien.
- Een verzending dat werd ingediend via jsonlines-bestand in de toepassing of via API is
consulteerbaar in de rubriek ‘Zending per bestand’
11/170
Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen
tijdens de pre-opening van de nieuwe versie van de toepassing Belcotax-On-Web.
- Een testbestand in jsonlines-formaat dat in de toepassing wordt ingeladen, zal consulteerbaar
zijn in de rubriek ‘Zending per testbestand’.
- Een fiche dat werd aangemaakt via de schermen, zal consulteerbaar zijn via ‘Zending via
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-c1784c77592bc74a72c6741d (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
formulier’.
2.2 Structuur van een bestand
Het gebruik van de aangiftestructuur van de oude Belcotax is niet toegestaan voor zendingen per
bestand en mag dus niet worden toegepast. Deze structuur bestond uit de volgende opeenvolgende
onderdelen:
- 1. verzendingstags type ‘v’
- 2. aangiftetags type ‘a’
- 3. fichetags type ‘f’
- 4. controletags type ‘r’.
U kunt kiezen om alleen fiches van hetzelfde types te versturen of een combinatie van verschillende
typefiches.
Een verzending kan bestaan uit:
- Verzending van de preambule: Dit is een zending waarbij een pakket aan entiteiten worden
overgemaakt. Dit kan ook één entiteit zijn.
Deze entiteiten kunnen slaan op contactgegevens van de afzender, maar ook schuldenaars en
begunstigden, die op hun beurt ofwel een ‘Persoon’ of ‘Organisatie kunnen zijn.
- Verzending van de fiches: Dit is een zending waarbij de fiches (inhoudelijke zones) worden
overgemaakt, samen met de referenties van de beoogde entiteiten.
- Verzending van de preambule en de fiches: Dit is een zending waarbij een pakket aan
entiteiten en fiches worden overgemaakt.
```

### chamber-dossier-56k1243-income-tax-reform-2026 p-a219aa9f9f3b7515f2aa4ca5 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Parlementair Document 56K1243
```

### chamber-dossier-56k1243-income-tax-reform-2026 p-855b1ab689f05542785bbe94 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Wetsontwerp tot hervorming van de personenbelasting.
Volledige Fiche
AANGENOMEN KAMER
Indieningsdatum 17/12/2025
Artikel Grondwet 74 monocamerale procedure
Stemming Kamer 09/07/2026
Datum wet 29/07/2026
Staatsblad datum 15/07/2026
Staatsblad nr. 167
Hoofddocumenten 00/000-K1243/001-2025/2026-0
Document Kamer 56K1243001 3985 Kb
WETSONTWERP - KAMER
Zittingsperiode : 56 - Zitting : 2025/2026-0
Indieningsdatum 17/12/2025
Document type 02 WETSONTWERP
Datum ronddeling 13/01/2026
Verzendingsdatum 17/12/2025
Auteur(s) Gouvernement/Regering (AUTEUR)
Einddatum 09/07/2026
Status 16 AANGENOMEN
```

### chamber-dossier-56k1243-income-tax-reform-2026 p-ca4414abd44e00e733ddbaae (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Subdocumenten
002 [108 Kb] 20/05/2026 AMENDEMENT
Datum ronddeling 21/05/2026
Auteur(s) Hugues, Bayet PS (AUTEUR)
Fr�d�ric, Daerden PS (AUTEUR)
003 [473 Kb] 05/06/2026 AMENDEMENT
Datum ronddeling 10/06/2026
Auteur(s) Vincent, Van Quickenborne Anders. (AUTEUR)
004 [4969 Kb] 16/06/2026 VERSLAG
Datum ronddeling 16/06/2026
Auteur(s) Beno�t, Piedboeuf MR (AUTEUR)
Vincent, Van Quickenborne Anders. (AUTEUR)
EERSTE LEZING/PREMI�RE LECTURE
005 [537 Kb] 16/06/2026 ARTIKELEN BIJ 1E STEMMING AANGENOMEN
Datum ronddeling 16/06/2026
EERSTE LEZING/PREMI�RE LECTURE
006 [481 Kb] 23/06/2026 AMENDEMENT
Datum ronddeling 24/06/2026
Auteur(s) Vincent, Van Quickenborne Anders. (AUTEUR)
007 [64 Kb] 24/06/2026 AMENDEMENT
```

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### income-tax-code-art-275-1-historical p-328394a86a3ae9478b4af5b5 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2751, achtste lid (vervangen), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 66 en 67, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)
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
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedr
[... 614 more characters]
```

### income-tax-code-art-275-1-historical p-4123cde08d7215830c475750 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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

### income-tax-code-art-275-1-historical p-f7ae995bf492f86a549345b4 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 2751, eerste en tiende lid, is van toepassing 10 dagen na publicatie van de wet in het Belgisch Staatsblad (10.04.2022) (art. 6, W 28.03.2022 - B.S. 31.03.2022; Numac: 2022031434)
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
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2022 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2023 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2023 tot en met 30 juni 2023 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### jobsdeal-act-2019-03-23 p-4226b8ca2a4b8dce28f61eb4 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 8. Dit hoofdstuk heeft uitwerking met ingang van 1 januari 2019.
HOOFDSTUK 5. - Starterslonen voor jongeren
```

### jobsdeal-act-2019-03-23 p-151e744bdf16bb23774dcd2f (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 9. In artikel 38, § 1, eerste lid, 32°, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 26 maart 2018, worden de woorden "forfaitaire toeslag" vervangen door de woorden "compenserende toeslag".
```

### social-agreement-act-2021-12-12 p-4605cce88ad3ee651a3ec062 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 20. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2021.
HOOFDSTUK 3. - Verhoging van het maximumbedrag van de fiscale werkbonus
```

### social-agreement-act-2021-12-12 p-15e98588c3fcef1e9b8f0fda (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 21.In artikel 289ter/1, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 19 juni 2011 en laatstelijk gewijzigd bij de wet van 25 december 2017, worden de volgende wijzigingen aangebracht:
1° de woorden "500 euro" worden vervangen door de woorden "515 euro";
2° [1 ...]1
----------
(1)<W 2022-07-05/03, art. 51, 002; Inwerkingtreding : 25-07-2022>
```

### itc-royal-decree-annex-iiibis-historical p-63318b3a00eec1fbd1b23616 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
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
81 steunzone (artikel 2758, § 1, 1ste lid, WIB 92)
82 overwerk - wegen- of spoorwegwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92)
83 overwerk - wegen- of spoorwegwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92)
90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2759, § 1, zesde lid, WIB 92)
91 steunzone (artikel 2759, § 1, 1ste lid, WIB 92)
Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', of '55'.
```

### itc-royal-decree-annex-iiibis-historical p-fdf04d67218e38d0a9377643 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '51' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '51' van rechtswege omgezet in code `44'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '52' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '52' van rechtswege omgezet in code `45'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever één of meerdere in artikel 952, § 3, bedoelde aangiften heeft overgelegd met vermelding van de codes `44' of '55' die betrekking hebben op het overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt het bedrag van de vrijstelling evenals het bedrag van de belastbare grondslag waarop die vrijstelling betrekking heeft, dat verbonden is met de eerste 180 gepresteerde overuren, van rechtswege geacht te zijn aangegeven met een aangifte waarop code `44' wordt vermeld.
Bijlage IIIbis, 44, 45, 51, 52, 55, 58, 59, 82, 83 en aanvulling, treedt in werking op 10.01.2025 en is van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd (art. 2 en 4, KB 20.12.2024 - B.S. 31.12.2024; Numac: 2024011886)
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
44 overwerk - eerste 130 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)
45 overwerk - eerste 130 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)
```

### itc-royal-decree-annex-iiibis-historical p-c6f0ff5b4d0f53e88c0f72a8 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
46 algemene maatregel (Art. 2757, derde lid, b, 1° en c, WIB 92)
48 sportbeoefenaars - niet inwoner (Art. 2756, 1ste en 7de lid, WIB 92)
49 sportbeoefenaars - niet inwoner (Art. 2756, 2de en 7de lid, WIB 92)
51 overwerk - werk in onroerende staat - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, eerste streepje, WIB 92)
52 overwerk - werk in onroerende staat - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en achtste lid, eerste streepje, WIB 92)
53 volcontinu ploegenarbeid (art. 2755, § 3, WIB 92)
54 algemene maatregel (Art. 2757, derde lid, b, 2°, WIB 92)
55 overwerk - hotelbedrijf - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en negende lid, WIB 92)
56 Algemene regel (Art. 2757, derde lid, a, WIB 92)
57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)
58 overwerk - optrekking tot 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zevende lid, WIB 92)
59 overwerk - optrekking tot 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zevende lid, WIB 92)
60 starters (art. 27510, 1ste lid, WIB 92)
61 starters (art. 27510, 4de lid, WIB 92)
62 startersjobs voor jongeren (Art. 27511, WIB 92)
63 ploegenarbeid systeemvaart (art. 2755, § 4, WIB 92)
64 opleiding van werknemers (art. 27512, § 1, WIB 92)
74 ploegenarbeid (art. 2755, § 1, WIB 92)
75 nachtarbeid (art. 2755, § 2, WIB 92)
76 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)
```

### itc-royal-decree-annex-iiibis-income-2026 p-04f192827b5759a767bad39a (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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

### itc-royal-decree-annex-iiibis-income-2026 p-8663481c0926d7a1f5c35eba (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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

### itc-royal-decree-annex-iiibis-income-2026 p-3c3723f0d83080f73482911a (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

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
Dossiernummer : 2007060351
Naar boven
Naar boven
```

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Titel
2007003204
3 JUNI 2007. - Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992. (NOTA : Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12, 10).
Bron: Financiën
Publicatie: 19 juni 2007
Nummer: 2007003204
bladzijde: 33485
Dossiernummer: 2007-06-03/51
Inwerkingtreding : 29 juni 2007
```

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-160e4420d8f4ab4e68a49326 (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Tekst
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-d0d0aaaf4afae404c69d6a0b (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Artikel 1. In artikel 952, van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 22 juli 2026 worden de volgende wijzigingen aangebracht:
a) in paragraaf 1, eerste lid, worden de woorden "twee afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in §§ 2 en 3 vermelde onderscheid" vervangen door de woorden "drie afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in de paragrafen 2, 3 en 3/1 vermelde onderscheid";
b) in paragraaf 1, tweede lid, worden de woorden "drie afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de §§ 2, 3 en 3bis vermelde onderscheid" vervangen door de woorden "vier afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de paragrafen 2, 3, 3/1 en 3bis vermelde onderscheid";
c) er wordt een paragraaf 3/1 ingevoegd, luidende:
" § 3/1. De derde aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de correctie van het bedrag van de bedrijfsvoorheffing dat ten gevolge van de toepassing van de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor effectief niet in de Schatkist moet worden gestort. Deze aangifte moet de volgende specifieke vermeldingen bevatten:
a) in het vak "aard der inkomsten":
1° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2027 en 31 december 2027: code 92;
2° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2028 en 31 december 2028: code 93;
3° voor de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2029: code 94;
b) in het vak "belastbare inkomsten" een positief bedrag gelijk aan het totaal van het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat voor die periode in het vak "verschuldigde bedrijfsvoorheffing" van één of meerdere in paragraaf 3 bedoelde tweede aangiftes werd opgenomen;
c) in het vak "verschuldigde bedrijfsvoorheffing" een positief bedrag gelijk aan het bedrag dat in het vak "belastbare inkomsten" werd ingevuld, vermenigvuldigd met het percentage dat wordt bekomen door 100 pct. te verminderen met de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor.";
d) in paragraaf 3bis, enig lid, inleidende zin, worden de woorden "derde aangifte in de bedrijfsvoorheffing" vervangen door de woorden "vierde aangifte in de bedrijfsvoorheffing";
e) paragraaf 3bis, enig lid, b), wordt aangevuld met de woorden ", gereduceerd in verhouding tot de in artikel 2750/2 van hetzelfde Wetboek bedoelde correctiefactor";
f) paragraaf 3bis, enig lid, c), wordt aangevuld met de woorden ", gereduceerd in verhouding tot de in artikel 2750/2 van hetzelfde Wetboek bedoelde correctiefactor".
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-cecef2ba15bc42409d3b7211 (cited by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend.
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-2f6bf02d128c6d1fbd1d1c1d (context by lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7)

```text
Art. 3. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### fps-employment-posting-sheet-pc124-en p-013b6b182cb3b2109b2955d9 (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 23. As far as fidelity stamps are concerned, the amount of the stamps mentioned in the
documents referred to in chapter V will be paid starting on the Monday prior to 1 November following
the end of the year of service as set out in Article 11, paragraph 2, 1°.
The amount of the stamps delivered in accordance with Article 17 will be paid no later than one year
after the date of bankruptcy adjudication.
2.2.1.6 General provisions
```

### fps-employment-posting-sheet-pc124-en p-29f947f3d4087f1f112dc06d (cited by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 24. The employers and temporary work agencies referred to in Article 1 must comply with the
guidelines issued by the collecting body referred to in Article 6 in implementation of this CLA.
2.2.1.7 Validity
```

### fps-employment-posting-sheet-pc124-en p-b5ba5eeb681e0dfd6db0b8ed (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 26.This CLA comes into effect on 1 September 2013 and is concluded for an indefinite period.
2.2.2 Seniority bonus
CLA of 14 May 2009 (93291) (R.D.28/04/2010 – B.O.G.16/06/2010)
2.2.2.1 Granting of a seniority bonus
```

### fps-employment-posting-sheet-pc124-fr p-8e85cc4cd1897171ba6a3cdf (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 23. Le paiement du montant des timbres indiqué dans les documents visés au chapitre V est
effectué à partir du lundi qui précède le 1 er novembre suivant la fin de l'exercice fixé à l'article 11, 2e
alinéa, 1°, s'il s'agit des timbres fidélité.
Le paiement du montant des timbres délivrés conformément à l'article 17 se fait au plus tard un an
après la date du jugement déclaratif de la faillite.
CP 124 14
Dernière adaptation: 13/10/2026
2.2.1.6 Dispositions générales
```

### fps-employment-posting-sheet-pc124-fr p-48b1e17ca882709eafe39897 (cited by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 24. Les employeurs et les agences d'intérim visés à l'article 1er sont tenus de se conformer aux
instructions diffusées par l'organisme de perception visé à l'article 6 en exécution de la présente CCT.
2.2.1.7 Durée de validité
```

### fps-employment-posting-sheet-pc124-fr p-bd602421f64c118b4668de02 (cited by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 26. La présente convention collective de travail entre en vigueur le 1 er septembre 2013. Elle est
conclue pour une durée indéterminée.
2.2.2 Prime d'ancienneté
CCT du 19 mai 2009 (93291) (A.R. 28/04/2010 - M.B. 16/06/2010)
2.2.2.1 Octroi d'une prime d'ancienneté
```

### fps-employment-posting-sheet-pc124-fr p-dbf3cc9ba37838441066c7d4 (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 2. L'ouvrier qui atteint, à partir du 1er juillet 2009, une ancienneté ininterrompue de 25 ans dans la
même entreprise, a droit à une prime unique brute de 500 EUR.
L'ouvrier doit à cet effet avoir travaillé au moins un jour dans la période d'un an qui précède le jour où il
atteint cette ancienneté.
L'employeur est tenu de payer la prime visée le jour où le travailleur acquiert son ancienneté, ou au
plus tard, lors du prochain jour de paie.
```

### pc124-stamps-cao-binding-2014-04-28 p-fa86859a2fb31bd71b1d652a (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 23. De betaling van het bedrag van de zegels vermeld op de in hoofdstuk V bedoelde documenten gebeurt :
1° vanaf de maandag die voorafgaat aan 1 november volgend op het einde van het in artikel 11, 2e lid, 1°, vastgestelde dienstjaar, als het getrouwheidszegels betreft;
2° vanaf de maandag die voorafgaat aan 1 mei volgend op het einde van het in artikel 11, 2e lid, 2°, vastgestelde dienstjaar, als het weerverletzegels betreft.
De betaling van het bedrag van de overeenkomstig artikel 17 afgeleverde zegels gebeurt uiterlijk één jaar na de datum van de uitspraak van het faillissement.
HOOFDSTUK VII. - Algemene bepalingen
```

### pc124-stamps-cao-binding-2014-04-28 p-726053c70b24f257cf75fc3b (cited by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 24. De in artikel 1 bedoelde werkgevers en uitzendkantoren dienen de richtlijnen na te leven die door het in artikel 6 bedoelde inningsorganisme worden verspreid in uitvoering van deze collectieve arbeidsovereenkomst.
```

### joint-committees-royal-decree-1978-07-05 p-7261c85e9c68e6560900f98c (cited by lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie en elektrothermie;
_ organische scheikunde en petrochemie;
_ produktie, synthese, biosynthese en cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde met inbegrip van de produktie tegen maakloon en van de verpakking;
_ produktie van pesticiden met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten en verglaasde brandverf;
_ verf, vernis, email, plamuur, stofverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences en additieprodukten voor de menselijke voeding en voor het veevoeder voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwaters, kosmetische produkten, produkten voor de hygiëne en toiletprodukten met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, waspoeders, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen en kleefmiddelen;
_ kruit, springstoffen, vuurwerk met inbegrip van de bijbenodigdheden en lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen met inbegrip van de cellulosederivaten, maar met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
```

### joint-committees-royal-decree-1978-07-05 p-13e62444c095453b7a842f99 (context by lk-ee7d2da9-22aa-48b6-8a04-109cae3c0b8e)

```text
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en van de verontreiniging;
_ de studiebureaus die materies behandelen welke verband houden met de scheikundige nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, de centrales die energie voortbrengen uitgezonderd;
_ scheikundige technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-scheikundige en/of scheikundige procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage, in hoofdzaak, van kunstbloemen in plastiek;
_ reinigen van opslagtanks door fysico-scheikundige en/of scheikundige procédés;
_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 4, 002>
----------
(1)<KB 2014-07-21/07, art. 1, 012; Inwerkingtreding : 15-08-2014>
(2)<KB 2015-02-26/16, art. 1, 013; Inwerkingtreding : 15-08-2014>
```

### joint-subcommittees-royal-decree-1985-03-13 p-6ed01121a9eb340ab3b83468 (context by lk-fc723314-44ed-4915-8df0-a625117e7ab8)

```text
Art. 2. <KB 1985-09-05/34, art. 1, 002> Het aantal leden van de bij artikel 1 opgerichte paritaire subcomités wordt als volgt vastgesteld :
1. (het Paritair Subcomité voor de elektriciens : installatie en distributie bestaat uit achttien gewone en achttien plaatsvervangende leden;) <KB 2000-03-01/34, art. 1, 005; Inwerkingtreding : 5555-55-55>
2. het Paritair Subcomité voor het koetswerk bestaat uit veertien gewone en veertien plaatsvervangende leden;
(3. het Paritair Subcomité voor de edele metalen bestaat uit tien gewone en tien plaatsvervangende leden;) <KB 1999-06-21/49, art. 1, 004; Inwerkingtreding : 1999-09-25>
4. het Paritair Subcomité voor de metaalhandel bestaat uit achttien gewone en achttien plaatsvervangende leden.
```

