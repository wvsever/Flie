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
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 }
]
```

## lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed

- inputSha256: `7ffb89b499648453c06386f218334239aee0dd175def9630fcb523fd88eb73d4`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-a4638a866378b13ef3f9adb0 (context), chamber-55-3697-016/p-803bbc421457dcbdf128890b (cited), chamber-55-3697-016/p-02a0cc83cf995c19913263c8 (cited), chamber-55-3697-016/p-475f543cfdeadc9f3dd32a78 (cited), chamber-55-3697-016/p-ad884f30c7ba28281867e4d3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed","kind":"financial","title":"Bill text: fiscal work bonus percentages and maximum for low-wage employees","actor":{"text":"Employees receiving the social work bonus (reduction of personal social security contributions) under the Act of 20 December 1999.","evidenceIds":["e1","e2"]},"action":{"text":"The tax credit equals 33.14% of the part A reduction and 52.54% of the part B reduction actually granted on pay of the taxable period; the maximum amount rises from EUR 570 to 710 and then to 765.","evidenceIds":["e1","e2","e5","e6"]},"timing":[{"text":"The new percentages apply to reductions granted from 1 April 2024; the EUR 710 amount from assessment year 2025 and EUR 765 from assessment year 2026.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"33.14% (part A), 52.54% (part B); maximum EUR 710 then EUR 765.","evidenceIds":["e1","e2","e5","e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary document DOC 55 3697/016 (draft Programme Act, text adopted by the committees, 18 December 2023) is preparatory work, not law. Cross-check 2026-12-08: the adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its arts. 19 and 20 (p-8b65136e7210d0c3c44a10bd, p-7f80a149d93a2988465ac9ff) match the bill (33.14 and 52.54 pct., EUR 710 then 765, 1 April 2024). No later amendment of art. 289ter/1 WIB 92 was found in the archived acts of 12 May 2024, 18 December 2025 and 30 May 2026, but the Act of 15 July 2026 does amend it (see the contradiction below); two consolidated FisconetPlus versions of art. 289ter/1 are archived (see the last limitation). Current force not certified.","In practice the fiscal work bonus is granted through payroll withholding tax; that mechanism is in the withholding tax rules, not in these passages. Cross-check 2026-12-08: the preamble of withholding-rules-royal-decree-2026-07-24 (p-2c6e9e669a5b4fe02f66341f) cites the Act of 15 July 2026, art. 96, and states that the work bonus is strengthened from assessment year 2027, the very-low-wage component rising from 52.54 to 63 pct. for assessment years 2027 and 2028. Flie does not compute withholding tax; context for payroll export only.","Related: programme-act-2026 arts. 101 and 102 (p-f22df4f7e7459a81c7caffbb, p-827740c8739e22977acf1fae) change the social work bonus thresholds S2 and S1bis from 1 January 2028; the tax credit follows the reduction actually granted.","Contradiction: (later amendment) personal-income-tax-reform-act-2026-07-15 art. 96 (p-fa3fb45a8c3744853caf3d1b) amends art. 289ter/1 CIT 92: part B 52.54 pct. becomes 63 pct. and the maximum EUR 765 becomes EUR 970 from assessment year 2027 (art. 97, p-7859d7db058d7e63c7598e94); part A 33.14 pct. becomes 35 pct. and part B 63 pct. becomes 72 pct., in force 31 December 2027 and applicable from assessment year 2029 (p-c486a94a1427985de9fc7365). The bill's 52.54 pct. and EUR 765 are therefore not the figures from assessment year 2027 (income 2026) on; part A stays at 33.14 pct. until assessment year 2028 (income 2027) and becomes 35 pct. only from assessment year 2029. Current force not certified.","Cross-check 2026-12-08 (parliamentary procedure page, not law): chamber-dossier-56k1243-income-tax-reform-2026 records the government bill reforming personal income tax as Chamber document 56K1243/001, filed 17 December 2025 under the art. 74 unicameral procedure (p-855b1ab689f05542785bbe94), urgency granted 15 January 2026 and adopted in plenary on 9 July 2026 (p-b89bef2a190eac73c06201e9; adopted text 56K1243/011, p-c282f9e40e3408e25619549b), Belgian Official Gazette no. 167. Contradiction: the same page gives 'Datum wet 29/07/2026' and 'Staatsblad datum 15/07/2026' (p-855b1ab689f05542785bbe94), whereas the archived Justel text personal-income-tax-reform-act-2026-07-15 is signed on 15 July 2026 (p-861875ccb1937cf26f7383f6) and published on 29 July 2026 (p-46da0a28d6f85078fc5b1bf1); the dossier page appears to swap the two dates, and the Justel text is followed. Current force not certified.","Cross-check 2026-12-09 (administrative notice, not law): fisconet-automatic-indexation-aj-2027 (FOD Financiën notice on the automatic indexation for assessment year 2027, updated to the Act of 15 July 2026) lists art. 289ter/1, third paragraph, 'Maximumbedrag van het belastingkrediet' with base amount 970 and indexed amount 2,000 for assessment year 2027, that is income 2026 (p-a4e2b0ff2393f69ec7418336), in table III.C, indexed with the coefficient of 2.0592 that the notice names for art. 289ter/1, third paragraph (p-64929b3aa53c805c97f76268). On the administration's reading the EUR 970 of the Act of 15 July 2026, like the bill's EUR 710 and 765, is a base amount that is indexed, not a nominal maximum; 970 times 2.0592 gives 1,997.42, and the rounding to 2,000 follows from art. 178 WIB 92 (next limitation). Flie does not compute withholding tax.","Cross-check 2026-12-09: income-tax-code-art-178-income-2026 (FisconetPlus consolidated art. 178 WIB 92; administrative publication) § 2, third paragraph (p-29ce69903a2d0c7516f60a93), rounds amounts after applying the coefficient to the nearest multiple of EUR 10, except amounts it lists (arts. 21, first paragraph, 14°, 66bis, third paragraph, 145/35, sixth paragraph, the kilometre allowance of art. 38, § 1, first paragraph, 14°, a, and art. 147); art. 289ter/1 is not among them, so 970 × 2.0592 = 1,997.42 rounds to EUR 2,000, provided the art. 289ter/1, third paragraph, maximum is indexed under art. 178 as the notice states. fisconet-automatic-indexation-aj-2026 (administrative notice, not law) lists the art. 289ter/1, third paragraph, maximum with base amount 765 and indexed amount 1,540 for assessment year 2026, that is income 2025 (p-1f5eda4bbb410d10884ae809), coefficient 2.0096 (p-8a2fa6b30136cecec1f1bd5c); 765 × 2.0096 = 1,537.34, rounded to 1,540. The bill's EUR 765 was thus also a base amount, not a nominal maximum. Flie does not compute withholding tax. Current force not certified.","Cross-check 2026-12-09 (round N): art. 289ter/1 is archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text), income-tax-code-art-289ter-1-income-2026 (p-1a0398a7103f4a848e1a2c56) and income-tax-code-art-289ter-1-income-2027 (p-c3e416f82c27f37cdf49764a). Both read: tax credit for residents and non-residents taxed under art. 243/1 or 244 with low wages under the employee or merchant-seafarer social security schemes, equal to 33.14 % of part A and 63 % of part B of the reduction of personal social security contributions actually granted under art. 2, §§ 1/1 and 1/2, of the Act of 20 December 1999, at most EUR 2,000 (indexed amount) per taxable period, with arts. 174/1 and 178, § 3, first paragraph, 2°, applying to that amount; their note says the 63 % and the maximum paragraph apply from assessment year 2027 (Act of 15 July 2026, arts. 96 and 97). This confirms the contradiction line above (part B 63 pct., part A still 33.14 pct.) and the EUR 2,000 indexed maximum from the indexation notice. The income-2027 version still shows the indexed amounts headed 'Inkomsten 2026', so no indexed maximum for income 2027 is archived. Flie does not compute withholding tax. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-803bbc421457dcbdf128890b","quote":"— 33,14 p.c. du montant du volet A de la réduction des — 33,14 pct. van het bedrag van het luik A van de"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-803bbc421457dcbdf128890b","quote":"— 52,54 p.c. du montant du volet B de la réduction des — 52,54 pct. van het bedrag van het luik B van de"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-475f543cfdeadc9f3dd32a78","quote":"partir du 1er avril 2024. vanaf 1 april 2024 worden verleend."},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-475f543cfdeadc9f3dd32a78","quote":"L’article 19, 2°, est applicable à partir de l’exercice Artikel 19, 2°, is van toepassing vanaf aanslagjaar 2025.\nd’imposition 2025.\nL’article 19, 3°, est applicable à partir de l’exercice Artikel 19, 3°, is van toepassing vanaf aanslagjaar 2026."},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-02a0cc83cf995c19913263c8","quote":"par le montant “710 euros”; vangen door het bedrag “710 euro”;"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-02a0cc83cf995c19913263c8","quote":"par le montant “765 euros”. vangen door het bedrag “765 euro”."}]}
```

## lk-17304a14-eb60-4553-a00a-3ab63deb3822

- inputSha256: `bffcbc8da377b3b937b96215fb21d7f9a31904e827454415df8dc76b08aec678`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-fbf832bc071a218a617506dc (context), annual-holidays-laws-1971/p-3d97215a073559b56563ca16 (cited), annual-holidays-laws-1971/p-6ee590dbec949f5451d6fd3c (context), annual-holidays-laws-1971/p-f74582756d59661f5b26cf04 (context), annual-holidays-laws-1971/p-d156190044495989f6b7546f (cited), annual-holidays-laws-1971/p-0cdeada9c0b69d8bc7c95f07 (context), annual-holidays-laws-1971/p-79149387101701d4544feb11 (context), annual-holidays-laws-1971/p-f1fa640e9528b2542b5f049e (cited), annual-holidays-laws-1971/p-cb49f6570902d07fba1f17bf (context), flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (context), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (cited), flexi-job-act-2015-11-16/p-e120ea10299a8aedf7039e1f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17304a14-eb60-4553-a00a-3ab63deb3822","kind":"financial","title":"Annual holidays laws art. 18, para. 1: holiday pay (except for white-collar workers, including flexi-job workers deemed white-collar by art. 2ter, and seafaring officers) is financed by employer social security contributions; the fund also receives interest and other income after deduction of the management costs of the RJV and special holiday funds","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-3d97215a073559b56563ca16","quote":"gefinancierd door werkgeversbijdragen in het raam van de sociale zekerheid, behalve voor hoofdarbeiders"},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-3d97215a073559b56563ca16","quote":"insgelijks gespijsd door de intresten van de met bijdragen gevormde kapitalen en de intekeningspremies en/of commissies, na aftrek van de beheerskosten van de Rijksdienst voor jaarlijkse vakantie en van de bijzondere vakantiefondsen"},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-d156190044495989f6b7546f","quote":"is de financiering van het vakantiegeld met betrekking tot de gelijkgestelde inactiviteitsdagen ten laste van de werkgever bij wie de belanghebbende werkzaam is op het tijdstip van de gebeurtenis welke de inactiviteit ten gevolge heeft."},{"id":"e4","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"Voor de toepassing van deze wet wordt de flexi-jobwerknemer als bedoeld in artikel 3"},{"id":"e5","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider"},{"id":"e6","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"en dient samen met het flexiloon te worden uitbetaald aan de werknemer."}],"actor":{"text":"Employers of workers other than white-collar workers (hoofdarbeiders) and seafaring officers, e.g. employers of manual (blue-collar) workers employed other than under a flexi-job contract; a flexi-job worker is deemed a hoofdarbeider for these laws (art. 2ter) and falls outside this financing whatever the work done.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Holiday pay is financed by employer contributions within the social security system; the fund is also fed by interest and other income after deduction of management costs of the National Annual Holiday Office (RJV) and the special holiday funds.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Not for white-collar workers (hoofdarbeiders, other than artists covered by the workers' scheme) and seafaring officers; for them art. 21 places the cost of assimilated days on the employer (separate proposition).","evidenceIds":["e1","e3"]},{"text":"Flexi-job workers within art. 3, 3°, of the Act of 16 November 2015 are deemed hoofdarbeiders for these laws (art. 2ter, inserted by the Act of 16 November 2015, in force 1 December 2015), so the art. 18 § 1 financing by employer contributions does not cover them, including manual flexi-job workers. Their flexi-holiday pay is paid together with the flexi-wage (art. 5 § 3 of that Act: 7.67% of the flexi-wage; no separate proposition records that rule yet).","evidenceIds":["e4","e5","e6"]}],"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Read with art. 12 (archived, passage p-d73ac4397e4e0c80ead390c0: 'wordt het vakantiegeld uitgekeerd door de Rijksdienst voor jaarlijkse vakantie of door de bijzondere vakantiefondsen'): for manual workers holiday pay is paid by the RJV or by the special holiday funds, not by the employer. For construction blue-collar workers the special fund is understood to be the construction holiday fund; its identity and organic decree were not verified in this archive. Flie's payroll export therefore should not compute blue-collar holiday pay as an employer payment, except for flexi-job workers, who count as hoofdarbeiders (art. 2ter, e4-e5) and receive flexi-holiday pay with the flexi-wage (e6); that is a product inference.","Art. 18 §§ 2 to 4 (same passage p-3d97215a073559b56563ca16) also feed the fund: a contribution of the RVA or the Ministry of Social Affairs for certain workers in activation schemes (§ 2), an RVA contribution for assimilated days under art. 51 of the Act of 3 July 1978, set at 10% of the unemployment benefits paid to workers whose contract was suspended under arts. 49, 50 or 51 of that Act, as amended by the Act of 11 February 2026 in force on 1 January 2026 (§ 3; 'Deze bijdrage bedraagt 10 %', footnote '(3)<W 2026-02-11/05, art. 2, 036; Inwerkingtreding : 01-01-2026>'), and an allocation from the Global Management of social security (§ 4). This proposition covers § 1 only.","LR5 improvement 2026-12-11: art. 21 is now cited from the archived text (e3, passage p-d156190044495989f6b7546f) for the exception, and art. 12 is quoted from the archived text in the limitation instead of 'Flie's legal-sources notes'; the title no longer says the fund is 'managed by' the RJV and special holiday funds, since art. 18 § 1 only deducts their management costs; a limitation names art. 18 §§ 2 to 4 with the 10% rate in force on 1 January 2026. Other claims unchanged.","Flexi-jobs in construction: the Act of 28 June 2026 (flexi-job-amendment-act-2026-06-28, art. 5, in force 1 July 2026) replaced art. 2 of the Act of 16 November 2015 so that flexi-jobs apply to all employers and workers under the Act of 27 June 1969 unless excluded by royal decree on a joint committee's unanimous request. The royal decree of 30 August 2026 (in force 1 July 2026) and its amendment of 29 November 2026 (PC 121 added from 1 January 2027), as archived, do not list PC 124. The PC 124 collective agreement of 15 October 2026 (pc124-cao-2026-10-15-flexi-jobs, replacing that of 16 July 2026, valid 1 July 2026 to 30 June 2027) excludes flexi-job work as a manual worker only for work to realise the structure on a temporary or mobile site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training (art. 3, first paragraph), with a derogation for pensioners who meet the basic safety training conditions (art. 4), and allows flexi-job contracts for all other activities (art. 3, second paragraph). Whether that agreement has been made generally binding or included in a royal decree was not verified. Example: an ordinary manual worker of a PC 124 company remains within art. 18 § 1; a manual flexi-job worker in the same company's workshop or warehouse does not.","Art. 23 (passage p-6b3303aa3cb9a6bc43d6b855) lets the King, on a joint committee's proposal and after consulting the National Labour Council, grant some industries derogations from arts. 18 and 22; whether any such derogation covers construction was not checked.","LR5 improvement 2026-12-11: flexi-job workers added as an exception and removed from the actor, citing art. 2ter (e4-e5) and art. 5 § 3 of the Act of 16 November 2015 (e6); the art. 12 product inference no longer covers flexi-job workers; limitations added on the 2026 flexi-job scope reform and PC 124's partial exclusion, and on art. 23 derogations; title states the flexi-job and seafaring-officer exclusions."]}
```

## lk-1b7354a2-db77-4b8c-ab44-2eb0514bba00

- inputSha256: `78ef696231dec8f0dfb8176bf84ae1ec25bb219c8a0adbcb0e5dddc5d8571463`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-c4ed2da57cb0153f1f146da6 (context), cao-deposit-notice-2026-04-23/p-6d2c84fc3e7501fffe8a074b (cited), cao-deposit-notice-2026-04-23/p-304f2149250b39257009546a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1b7354a2-db77-4b8c-ab44-2eb0514bba00","kind":"reference","title":"PC 124 deposit notice (2026) identifies agreement 199091 amending the 2006 new-work-arrangements agreement for ready-mix concrete undertakings","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.\n- toepassingsgebied :\n- Ondernemingen die stortklaar beton produceren en/of leveren\n- onderwerp : Wijziging van de cao van 22 juni 2006 tot uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorteren onder het PC voor het bouwbedrijf\n- wijziging van overeenkomst nummer 080435 van 22/06/2006\n- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen\n- registratienummer : 199091/CO/1240000."}],"actor":{"text":"PC 124 joint committee, for undertakings producing and/or delivering ready-mix concrete.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199091 of 19 March 2026 amending agreement 080435 of 22 June 2006 on new work arrangements for certain PC 124 undertakings.","evidenceIds":["e1"]},"conditions":[{"text":"Scope limited to undertakings that produce and/or deliver ready-mix concrete.","evidenceIds":["e1"]}],"timing":[{"text":"Indefinite validity from 1 April 2026, save contrary provisions.","evidenceIds":["e1"]}],"limitations":["Research package rq-eb5b667d2ebdf53f20b3d1865a908e75; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","The validity dates in the notice are a summary; the agreement text is archived (pc124-cao-2026-03-19-ready-mixed-amendment). No royal decree making 199091 generally binding was found in the archive; the FPS Employment information sheet on PC 124 (fps-employment-posting-sheet-pc124-nl, guidance, latest modification 13 October 2026) says that binding force has been requested. Later amendments are unverified. Under art. 26 of the 1968 Act (p-a697d61c3b1144682431b98f) the clauses of a joint-committee agreement on individual employment relations also bind the other employers and workers in its scope, 15 days after the notice, unless the individual contract contains a contrary written clause.","Ready-mix concrete undertakings only. Agreement 199091 changes only the meal allowances in art. 11 of agreement 80435, not its working-time arrangements: from 1 April 2026 EUR 6.00 when working time plus availability time exceeds 9 hours, rest periods not included, and a further EUR 3.25 when it exceeds 11 hours (art. 3, p-a8b019ec8bb31274bada1a60); from 1 April 2027 EUR 6.50 and EUR 3.75 (arts. 4 and 5, p-aa493a0d36f8041619027106 and p-7992372b030b85a5940e165f). The notice itself does not state these amounts.","No executable rule; empty collections do not imply absence."]}
```

## lk-2c4fa429-644c-4c9a-b6f1-ab4a39aa997e

- inputSha256: `5b3bfcf14f5e2364c1259715d6306f646220d8c46f7eab5539995fc751d274d3`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-268e4e7c606331d718fdd231 (context), brussels-air-climate-energy-code-2013/p-1588274c9dfc7eaff091b962 (cited), brussels-air-climate-energy-code-2013/p-bab55cdd9b7b09caa372ba17 (cited), brussels-air-climate-energy-code-2013/p-a39805c3a99a35483090cead (context), brussels-air-climate-energy-code-2013/p-74e31cb2e473c6167c8e9559 (cited), brussels-air-climate-energy-code-2013/p-f60d37d51281f983ec1ccac5 (context), brussels-air-climate-energy-code-2013-fr/p-67b274a79659e7259c2a3d43 (context), brussels-air-climate-energy-code-2013-fr/p-d2876293bbfec0f391d8ee2a (cited), brussels-air-climate-energy-code-2013-fr/p-a77c94a8b4c2384eca80ac42 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2c4fa429-644c-4c9a-b6f1-ab4a39aa997e","kind":"obligation","title":"COBRACE arts. 2.3.22 to 2.3.25: a company employing more than one hundred workers on one and the same site must draw up a company transport plan (diagnosis and action plan); companies on one site each with over one hundred workers, or in one building each under but together over one hundred, may draw up a joint plan; the diagnosis also counts workers under another's authority and self-employed persons performing works for the company or supplying it with services or goods who are on the site more than ten days a month; before sending, the plan is submitted for advice to the works council (or union delegation), and the contact person sends it to Brussels Environment and completes it if found incomplete","jurisdiction":"BE-BRU","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-1588274c9dfc7eaff091b962","quote":"Deze afdeling is van toepassing op het bedrijf dat meer dan honderd werknemers op een zelfde site tewerkstelt."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-1588274c9dfc7eaff091b962","quote":"Indien op eenzelfde site meerdere bedrijven gevestigd zijn die elk meer dan honderd werknemers tewerkstellen, dan kunnen zij een gemeenschappelijk vervoerplan opstellen."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-1588274c9dfc7eaff091b962","quote":"Indien in eenzelfde gebouw meerdere bedrijven gevestigd zijn die elk minder dan honderd werknemers, maar samen meer dan honderd werknemers tewerkstellen, dan kunnen zij een gemeenschappelijk vervoerplan opstellen."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-bab55cdd9b7b09caa372ba17","quote":"of van zelfstandigen die werken uitvoeren voor en diensten of goederen leveren aan het bedrijf, voor zover zij meer dan tien dagen per maand op de site aanwezig zijn;"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-74e31cb2e473c6167c8e9559","quote":"De contactpersoon stuurt het bedrijfsvervoerplan naar [1 Leefmilieu Brussel]1."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-74e31cb2e473c6167c8e9559","quote":"Voorafgaand aan de verzending, wordt het bedrijfsvervoerplan voor advies voorgelegd aan:"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-74e31cb2e473c6167c8e9559","quote":"de ondernemingsraad, of bij ontstentenis daarvan, de vakbondsafvaardiging"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-74e31cb2e473c6167c8e9559","quote":"Indien [1 Leefmilieu Brussel]1 oordeelt dat het bedrijfsvervoerplan onvolledig is, dan wordt aan de contactpersoon gevraagd om het te laten aanvullen door het bedrijf."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-1588274c9dfc7eaff091b962","quote":"Het gemiddeld aantal tewerkgestelde werknemers waarmee rekening moet worden gehouden voor de toepassing van deze afdeling wordt op dezelfde wijze berekend als die welke wordt gebruikt voor het verzamelen van de gegevens betreffende het woon-werkverkeer van de werknemers door de federale overheid."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-bab55cdd9b7b09caa372ba17","quote":"Het bedrijf maakt een diagnose die het volgende omvat :"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-1588274c9dfc7eaff091b962","quote":"De scholen die naar behoren hebben voldaan aan de verplichtingen van het schoolvervoerplan in de betekenis van de artikelen 2.3.4 tot 2.3.20, zijn vrijgesteld van de verplichting om een bedrijfsvervoerplan op te stellen."},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-bab55cdd9b7b09caa372ba17","quote":"het aantal bezoldigde werknemers die onder het gezag staan van een andere persoon dan het bedrijf"},{"id":"e13","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-d2876293bbfec0f391d8ee2a","quote":"le nombre de travailleurs salariés placés sous l'autorité d'une autre personne que l'entreprise ou de travailleurs indépendants, exécutant des travaux, prestant des services ou fournissant des biens à l'entreprise, pour autant que ceux-ci soient présents sur le site plus de dix jours par mois;"}],"actor":{"text":"A company employing more than one hundred workers on one and the same Brussels site, through its contact person.","evidenceIds":["e1","e5"]},"action":{"text":"Draw up a company transport plan, submit it for advice to the works council or union delegation, send it to Brussels Environment and complete it on request.","evidenceIds":["e10","e5","e6","e7","e8"]},"conditions":[{"text":"Joint plans are possible for several companies on one site (each over one hundred) or in one building (together over one hundred).","evidenceIds":["e2","e3"]},{"text":"Worker count: average calculated as for the federal home-work travel survey.","evidenceIds":["e9"]},{"text":"The diagnosis counts self-employed persons and others' workers who perform works for the company or supply it with services or goods and are on site more than ten days a month.","evidenceIds":["e4","e12","e13"]}],"exceptions":[{"text":"Schools that have duly met the school transport plan obligations of arts. 2.3.4 to 2.3.20 are exempt from drawing up a company transport plan.","evidenceIds":["e11"]}],"quantities":[{"text":"More than one hundred workers on one site; more than ten days a month on site for third-party workers in the diagnosis.","evidenceIds":["e1","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.3.22 § 1-4, 2.3.23 § 1 2° and 2.3.25. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; of the equally authentic French text (brussels-air-climate-energy-code-2013-fr) only arts. 2.3.22 and 2.3.23 § 1 were compared; it lists works, services and goods in art. 2.3.23 § 1, 2° as alternatives.","Justel amendment markers such as '[1 … ]1' are part of the quoted text.","Art. 2.3.23 (p-bab55cdd9b7b09caa372ba17) is a context passage outside the assigned packages.","Art. 2.3.1 (read, not cited) defines 'site' as a building and its appurtenances, a zone of several buildings whose entrances are less than 500 m apart on foot, or the public space; 'bedrijf' as any public- or private-law legal person employing workers; and 'werknemers' as the staff under the company's authority, excluding workers under another person's authority and self-employed persons. Whether a temporary construction site counts as a 'site' is not answered by that definition. Art. 2.3.24 (action plan with mandatory actions) and art. 2.3.26 (implementation) were read but are not covered here.","For a contractor, the more likely effect is that its workers are counted in a client's diagnosis when present more than ten days a month; Flie's presence records could support such a count only if the company chooses to provide it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3c4cda48-264d-4540-9200-07570b9f7052

- inputSha256: `2059eda4d79737c25eb65cbc867da2ab18f36ac9597a60c095a543c7bdc71aa5`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-936e0c5bb5e3dd7f9fde7d2c (context), annual-holidays-laws-1971/p-567b0b5bb6ff7c0d176ee65a (cited), annual-holidays-laws-1971/p-6d0d6f6dd9798d7c19cdc3a6 (context), flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (context), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (cited), flexi-job-act-2015-11-16/p-e120ea10299a8aedf7039e1f (context), annual-holidays-laws-1971/p-79149387101701d4544feb11 (context), annual-holidays-laws-1971/p-f1fa640e9528b2542b5f049e (cited), annual-holidays-laws-1971/p-cb49f6570902d07fba1f17bf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3c4cda48-264d-4540-9200-07570b9f7052","kind":"financial","title":"Annual holidays laws art. 9, para. 1: holiday pay amount fixed by the King as a percentage of the service-year wages used as the contribution base (para. 2 sets flexi-holiday pay and hotel occasional workers' holiday pay otherwise)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"Het bedrag van het vakantiegeld wordt door de Koning vastgelegd, na advies van de Nationale Arbeidsraad en van het bevoegde Beheerscomit"},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"onder de vorm van een percentage van de bezoldigingen van het vakantiedienstjaar, die als basis gediend hebben voor de berekening van de verschuldigde bijdrage voor de samenstelling van bedoeld vakantiegeld, eventueel vermeerderd door een fictieve bezoldiging voor de inactiviteitsdagen die met (dagen normale werkelijke arbeid) gelijkgesteld zijn."},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"Voor de hoofdarbeiders,"},{"id":"e4","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"en wordt het flexivakantiegeld als bedoeld in artikel 3, 6"},{"id":"e5","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, bepaald overeenkomstig artikel 5"},{"id":"e6","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2"},{"id":"e7","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider"},{"id":"e8","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"berekend overeenkomstig artikel 41bis van het voornoemd koninklijk besluit van 28 november 1969"}],"actor":{"text":"The King, after advice from the National Labour Council and the competent management committee.","evidenceIds":["e1"]},"action":{"text":"Fixes the amount of holiday pay as a percentage of the remuneration of the holiday service year that served as the basis for the holiday-pay contribution, possibly increased by a fictitious remuneration for inactivity days assimilated to normal actual work days.","evidenceIds":["e2"]},"exceptions":[{"text":"For white-collar workers (hoofdarbeiders, other than artists under the workers' social security scheme) and seafaring officers and assimilated persons, the King may prescribe another basis or method of calculation.","evidenceIds":["e3"]},{"text":"§ 2, in derogation from § 1 (flexi-job wording inserted by the Act of 16 November 2015, in force 1 December 2015): the flexi-holiday pay of art. 3, 6°, of the Act of 16 November 2015 is determined under art. 5 § 3 of that Act, i.e. 7.67% of the flexi-wage, not as the percentage fixed by the King under § 1. Flexi-job workers are also deemed hoofdarbeiders for these laws (art. 2ter).","evidenceIds":["e4","e5","e6","e7"]},{"text":"§ 2 also calculates the holiday pay of occasional workers (art. 31ter, second paragraph, of the royal decree of 28 November 1969) of employers in the joint committee for the hotel industry, or of temporary-work agencies whose user is in that committee, under art. 41bis of that royal decree.","evidenceIds":["e8"]}],"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The percentage itself is set in the royal decree of 30 March 1967 (art. 14 for manual workers, 15.38% in the archived text; see the separate proposition); that percentage does not apply to flexi-holiday pay (exception 2). The heirs' right to immediate payment for deceased white-collar workers (third paragraph of § 1) is not analysed.","Flexi-jobs in construction: since the Act of 28 June 2026 (flexi-job-amendment-act-2026-06-28, art. 5, in force 1 July 2026) flexi-jobs apply to all employers and workers under the Act of 27 June 1969 unless excluded by royal decree; the archived royal decrees of 30 August 2026 and 29 November 2026 do not list PC 124. The PC 124 collective agreement of 15 October 2026 (pc124-cao-2026-10-15-flexi-jobs, valid 1 July 2026 to 30 June 2027) excludes flexi-job work as a manual worker only for work to realise the structure on a temporary or mobile site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training (art. 3), except for pensioners meeting the basic safety training conditions (art. 4), and allows flexi-job contracts for all other activities; whether it has been made generally binding was not verified. Example: a PC 124 manual worker on an ordinary contract gets holiday pay at the § 1 percentage; a manual flexi-job worker in the same company's warehouse gets 7.67% flexi-holiday pay with the flexi-wage. No separate proposition records art. 5 § 3 of the Act of 16 November 2015 yet.","LR5 improvement 2026-12-11: § 2 is now recorded as exceptions (flexi-holiday pay under art. 5 § 3 of the Act of 16 November 2015, citing e4-e7, and hotel occasional workers, e8) instead of being dismissed as 'not relevant to construction', since flexi-jobs are possible in PC 124 from 1 July 2026 for all activities outside that exclusion; the white-collar exception now names the artists' carve-out and seafaring officers; title mentions § 2."]}
```

## lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9

- inputSha256: `c2007d18d6c7e26a090859cbf5c0018daf56f96dc5f943494c418239dd2a2dde`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-e7f5ea724aa03a6d17323d7a (context), chamber-55-3697-016/p-a0846ef8020a4e561844be32 (cited), chamber-55-3697-016/p-23dac052335ede67c085d41b (cited), chamber-55-3697-016/p-8b7bcf3d62f8ae60c4ff1c70 (cited), chamber-55-3697-016/p-451c348a1f7073d375a8f6b1 (context), chamber-55-3697-016/p-5082c6731aa72a61a5334151 (context), chamber-55-3697-016/p-004840144c13de2c4bedc28a (cited), chamber-55-3697-016/p-1a20cdb9e0c92f55c534680d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9","kind":"financial","title":"Bill text sets a flexi-wage floor from the CAO wage scale and caps the flexi-wage at 150 percent of the minimum base wage","actor":{"text":"Employer paying a flexi-job worker.","evidenceIds":["e1","e3"]},"action":{"text":"Pay a base flexi-wage at least equal to the hourly wage derived from the CAO wage scale for the function exercised, and not exceeding 150 % of that minimum base wage unless a different ceiling is set by a CAO declared generally binding by the King.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Where no wage scale has been set, the floor is the hourly wage derived from the guaranteed average minimum monthly income of national CAO no. 43; for workers outside the 1968 law, the floor follows the wage scale under their statutory rules.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"For activities in the hotel and catering joint committee (PC 302), the minimum base wage is 10.97 euros per hour, linked to the consumer price index.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Bill text states the flexi-job chapter enters into force on 1 January 2024.","evidenceIds":["e10"]}],"quantities":[{"text":"Ceiling 150 % of the minimum base wage; PC 302 minimum 10.97 euros per hour (indexed).","evidenceIds":["e1","e7"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is DOC 55 3697/016, the draft Programme Act text (2023-2024 session), i.e. preparatory works, not the act itself. Cross-check 2026-12-08: the adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its art. 184 (p-c8b92979e91abdcd0887f4cd) has the bill's wording (CAO wage-scale floor, 150 pct. ceiling, PC 302 EUR 10.97 indexed), in force 1 January 2024 (art. 194, p-16aab71845c2bb6471a5eab9). Current force not certified.","Indexed amounts and any later change to the ceiling are not verified. The PC 302 amount is outside Flie's construction scope and recorded only as an exception. Applicability to construction: on the archived texts PC 124 is within the flexi-job scope from 1 July 2026 (flexi-job-act-2015-11-16 art. 2, p-c1e140d997c865da3fc9c4f9; flexi-job-scope-royal-decree-2026-08-30 art. 1, p-00a79072881f01be5483358c, which does not exclude PC 124). Cross-check 2026-12-08: the PC 124 agreement of 15 October 2026 excludes flexi-job work as a manual worker only for work to realise the structure on a temporary or mobile site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training, except for pensioners meeting the basic safety training conditions; flexi-job contracts for all other activities remain possible. It denies flexi-job workers sector meal vouchers and subsistence-fund benefits (pc124-cao-2026-10-15-flexi-jobs arts. 3 to 6, p-6f96d149865dec9f0607a729, p-7298866a6eadbe7abb337dc1, p-fd31282f00801ccb013ac038, p-8b0f6ed37977fcfbed76c1f2, p-d4e3db47c08c1d863046aa36, p-7fba6b603f381e55e7e74f7c, p-aa28c3572e19e38f7dad0588); it sets no flexi-wage of its own. Whether that agreement has been made generally binding was not verified.","Contradiction: (timing) the Justel note under programme-act-2023-12-22 art. 194 (p-16aab71845c2bb6471a5eab9) records that Constitutional Court judgment 8/2025 of 30 January 2025 annulled art. 194 insofar as it makes art. 184 apply to flexi-job contracts concluded before the Act's publication (29 December 2023). The judgment itself is not archived.","Contradiction: (later amendment) flexi-job-act-2015-11-16 art. 5 (text updated to 2 July 2026, p-f8eae5c28d960c8654cbb1c3) keeps the CAO wage-scale floor, the CAO no. 43 fallback and the 150 pct. ceiling, but from 1 July 2026 (Act of 28 June 2026 art. 7, now archived as flexi-job-amendment-act-2026-06-28, p-fdfbf393a43e7a6c6593fb10, which confirms the new § 1 and indexes the § 2 minimum from January 2024) the ceiling is measured on the flexi-wage excluding allowances, premiums and benefits granted by law, regulation or CAO, the archived text no longer mentions a different ceiling set by a generally binding CAO, and PC 302 gets its own ceiling of EUR 21 per hour (indexed). The PC 302 floor reads EUR 11.19 per hour (Act of 21 March 2024 art. 31, from 1 January 2024), indexed from January 2024, not EUR 10.97.","Cross-check 2026-12-08 (guidance, not law): fod-waso-flexi-job-contract confirms the archived art. 5 as amended from 1 July 2026: the basic wage is at least the hourly wage from the CAO or statutory wage scale for the function, or failing a scale, the hourly wage based on the guaranteed average minimum monthly income (p-3a45de8b31b14fddee31590d); the flexi-wage, excluding allowances, premiums and benefits granted by law, regulation or CAO, may not exceed 150 pct. of that minimum basic wage, while allowances granted under other sources (individual agreement or company policy) count toward the ceiling, and the ceiling is checked per pay period at each payment (p-bf97967a34eb7c838903f092). It gives the PC 302 floor as EUR 11.87 per hour from 1 March 2026 and the PC 302 ceiling, including allowances, as EUR 21 per hour from 1 July 2026, both indexed, which settles the indexed PC 302 floor only as guidance; flexi holiday pay is 7.67 pct. of the flexi-wage, paid with it (p-1d76f262cc08fadc971732e4). The guidance gives no PC 124 amount; a PC 124 floor would follow from the PC 124 wage scale for the function. Current force not certified.","Cross-check 2026-12-08 (parliamentary procedure page, not law): chamber-dossier-56k1526-flexi-jobs-act-2026 records the government bill on various flexi-job provisions as Chamber document 56K1526/001, filed 8 May 2026 under the art. 74 unicameral procedure (p-278dc5ace3cc1fd22fd571e4), urgency granted 13 May 2026 and adopted in plenary on 18 June 2026 (p-368910e35beffac6bab3f6af; adopted text 56K1526/009, p-307e6574642d962e9335739c), with the law dated 28 June 2026 and published in the Belgian Official Gazette of 2 July 2026, no. 144 (p-278dc5ace3cc1fd22fd571e4). This matches the archived Justel header of flexi-job-amendment-act-2026-06-28 (publication 2 July 2026, entry into force 1 July 2026, p-340eec42def611541c272f09). Current force not certified.","Cross-check 2026-12-09 (explanatory memorandum, not law; chamber-doc-56-1526-001-flexi-job-bill p-56bca15d94c0116030ebdfa8, p-95b3d10a7c74936c51f2ca9c; -006-flexi-job-second-report p-a56f0d9388c45e72385b57c3): the bill's art. 7 has the content of art. 7 of the Act of 28 June 2026 (the bill wrote '150 procent', the Act '150 %'); amendment 3 to art. 7 was rejected. The memorandum confirms the later-amendment line above and gives examples of what falls outside the ceiling when granted by law, regulation or CAO: overtime pay, premiums for night work or work on public holidays, and the year-end premium. Allowances, premiums and benefits granted individually on top of the basic wage stay under the 150 pct. ceiling, and the ceiling applies in the private and the public sector. The summary describes the ceiling as applying to the basic wage within the flexi-wage, whereas the Act's wording caps the flexi-wage excluding those allowances; the Act's wording governs. No PC 124 amount is given. Current force not certified.","Cross-check 2026-12-10 (Chamber documents, not law, and the French Justel text): chamber-doc-56-1526-008-flexi-job-plenary-amendment holds plenary amendments nos. 5 to 13 (e.g. no. 5 on art. 7, passage p-2c66aab763b6653acfce34c7), and chamber-doc-56-1526-009-flexi-job-text-plenary (passage p-0e1ad64bc585d4ec8cc1dd22) states that the text adopted by the plenary on 18 June 2026 'is dezelfde als de artikelen aangenomen in eerste lezing door de commissie (DOC 56 1526/004)', so none of those amendments changed the adopted text (an inference: 009 does not mention the amendments). This agrees with the 2026-12-09 line above, which found art. 7 of the bill to be art. 7 of the Act of 28 June 2026; the comparison of the Dutch text of 004 with the Act is recorded in lk-da1ed738-1dc5-438b-9676-17b76ec29844, not in this file. The French text of the Act (flexi-job-amendment-act-2026-06-28-fr) has the same art. 9 ('électronique', passage p-210a60781a586bdcc912e095), art. 14 ('sur la base trimestrielle', passage p-d273d0aadd11f816970ce730) and art. 17 (in force on 1 July 2026, passage p-4a7a012a6f054270c79469b0). Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-a0846ef8020a4e561844be32","quote":"“Il ne peut excéder 150 pourcents du salaire minimum"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-a0846ef8020a4e561844be32","quote":"est fixé par une convention collective de travail rendue"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-a0846ef8020a4e561844be32","quote":"moins égal au salaire horaire déterminé sur base du"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-a0846ef8020a4e561844be32","quote":"salaire barémique applicable à la fonction exercée par le"},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-23dac052335ede67c085d41b","quote":"aucun salaire barémique n’a été établi, le salaire de"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-23dac052335ede67c085d41b","quote":"règles du statut légal qui lui sont applicables."},{"id":"e7","sourceId":"chamber-55-3697-016","passageId":"p-23dac052335ede67c085d41b","quote":"minimaal 10,97 euro per uur"},{"id":"e8","sourceId":"chamber-55-3697-016","passageId":"p-23dac052335ede67c085d41b","quote":"mission paritaire de l’industrie hôtelière (CP 302). Ce"},{"id":"e9","sourceId":"chamber-55-3697-016","passageId":"p-8b7bcf3d62f8ae60c4ff1c70","quote":"de consumptieprijzen worden gekoppeld.”."},{"id":"e10","sourceId":"chamber-55-3697-016","passageId":"p-004840144c13de2c4bedc28a","quote":"Ce chapitre entre en vigueur le 1er janvier 2024."}]}
```

## lk-60f82e7a-466e-4130-808b-d53e7b2c1840

- inputSha256: `ab0111df3d9793e875c55d23db1137f44aae8bd9e992cd6542e2d797a221adfc`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-43f4dc9d875626f8c4b75e87 (context), annual-holidays-royal-decree-1967/p-1e9a709e494e9fef14afc885 (cited), annual-holidays-royal-decree-1967/p-4001b1c613d01c71646293f3 (context), annual-holidays-royal-decree-1967/p-eba856fa8160e154d0de8ee3 (cited), annual-holidays-royal-decree-1967/p-7744cbff5037a04a46fdcf6a (context), programme-act-2006-12-27/p-ae015b05e67ae1587cd732cb (context), programme-act-2006-12-27/p-25bc857620e632a8490f3651 (cited), programme-act-2006-12-27/p-e288770ea066c995a51ac26e (cited), programme-act-2006-12-27/p-d9384db6978a1ffaa695e515 (context), annual-holidays-royal-decree-1967/p-713efade2b2108166422b111 (context), annual-holidays-royal-decree-1967/p-4be42df2de7fbf5dae671720 (cited), annual-holidays-royal-decree-1967/p-b91f1a86835650338c6caeba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-60f82e7a-466e-4130-808b-d53e7b2c1840","kind":"obligation","title":"Royal decree of 30 March 1967 arts. 41, 17° and 42 (inserted by Programme Act (I) 2006 arts. 177-178): holiday days already covered by single departure holiday pay count as days of normal actual work for the next year's holiday pay (from 1 January 2007)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1e9a709e494e9fef14afc885","quote":"de vakantiedagen die reeds gedekt worden door het enkel vertrekvakantiegeld met toepassing van artikel 46 op het ogenblik dat die vakantiedagen opgenomen worden."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-eba856fa8160e154d0de8ee3","quote":"In afwijking van het vorige lid, worden de in artikel 41, 17"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-eba856fa8160e154d0de8ee3","quote":"bedoelde dagen van arbeidsonderbreking als dagen van normale werkelijke arbeid behandeld voor de berekening van het bedrag van het vakantiegeld."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-25bc857620e632a8490f3651","quote":"Artikel 41 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-e288770ea066c995a51ac26e","quote":"Artikel 42 van hetzelfde besluit, vervangen bij het koninklijk besluit van 10 juni 2001, bekrachtigd bij de wet van 23 februari 2003, wordt aangevuld met het volgende lid"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-eba856fa8160e154d0de8ee3","quote":"Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1e9a709e494e9fef14afc885","quote":"Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4be42df2de7fbf5dae671720","quote":"De werkgever betaalt aan de bediende (en aan de leerling-bediende) die vakantie neemt :"}],"actor":{"text":"The employer calculating the holiday pay of a white-collar worker who, at a new employer, takes holiday days already covered by single departure holiday pay from the former employer.","evidenceIds":["e1","e7","e8"]},"action":{"text":"Counts those holiday days as days of normal actual work, not merely as assimilated days, when calculating the amount of holiday pay.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Inserted by arts. 177 and 178 of the Programme Act (I) 2006; in force 1 January 2007 for departure holiday pay paid after 31 December 2006.","evidenceIds":["e4","e5","e6"]}],"limitations":["Research package rq-961af47ce79863919bdd4fd6384f98d6. Real articles: Programme Act arts. 177 and 178, amending arts. 41 and 42 of the royal decree of 30 March 1967; the current decree text (consolidated to 18 October 2023) shows item 17° and the second paragraph of art. 42 unchanged.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved. The royal decree of 30 March 1967 is a regulation implementing the coordinated Annual Holidays Acts.","Existing proposition lk-9a89874f covers art. 41 items 19°-23° and art. 42 first paragraph; it does not cover item 17°.","Arts. 38, 41 and 42 stand in title III of the royal decree of 30 March 1967 (white-collar workers and white-collar apprentices), where the employer pays the holiday pay; the holiday funds pay manual workers (title II).","For Flie: an absence calendar or payroll export should keep holiday days covered by departure holiday pay distinguishable from ordinary paid holiday, so the payroll provider can treat them as worked days. Flie does not calculate holiday pay.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f

- inputSha256: `302856c9e6f4fc7db628fee9af7fd0b08397b51e34aee5334c65337b81e7a61f`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-84e7a997708db3c0f5b5373e (context), cao-deposit-notice-2026-04-23/p-c4ed2da57cb0153f1f146da6 (cited), cao-deposit-notice-2026-04-23/p-6d2c84fc3e7501fffe8a074b (cited), cao-deposit-notice-2026-04-23/p-304f2149250b39257009546a (context), pc124-safety-cao-binding-2026-09-03/p-580f556e467b26436cc9acf9 (context), pc124-safety-cao-binding-2026-09-03/p-0ab7eb48116467c2e3840ec6 (cited), pc124-safety-cao-binding-2026-09-03/p-a794b47587c4b1359a0ba1e0 (context), pc124-safety-cao-binding-2026-09-03/p-09950557de83032859c83924 (cited), pc124-safety-cao-binding-2026-09-03/p-5dabd3bbccf46c2a792afb9f (context), pc124-safety-cao-binding-2026-09-03/p-c5490138f5b76d2b59951341 (cited), pc124-safety-cao-binding-2026-09-03/p-49ad5a807ce57d98bbe5bb28 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f","kind":"reference","title":"PC 124 deposit notice (2026) identifies agreement 199090 amending the 2022 basic-safety-training agreement from 1 April 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-c4ed2da57cb0153f1f146da6","quote":"- onderwerp : Wijziging van de cao van 12 mei 2022 over de basisveiligheidsopleidingen\n- wijziging van overeenkomst nummer 174204 van 12/05/2022\n- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur"},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- registratienummer : 199090/CO/1240000."},{"id":"e3","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-0ab7eb48116467c2e3840ec6","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e4","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-09950557de83032859c83924","quote":"Publicatie van 28 september 2026"},{"id":"e5","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-c5490138f5b76d2b59951341","quote":"Zij treedt in werking op 1 april 2026."},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 joint committee for the construction industry.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199090 of 19 March 2026 amending agreement 174204 of 12 May 2022 on basic safety training.","evidenceIds":["e1","e2"]},"timing":[{"text":"Indefinite validity from 1 April 2026.","evidenceIds":["e1"]},{"text":"Agreement 199090 is generally binding from 1 April 2026: the royal decree of 3 September 2026 (Official Gazette of 28 September 2026) declares the agreement generally binding, and under art. 32 of the Act of 5 December 1968 such a decree takes effect from the date the agreement enters into force (1 April 2026), at most one year before its publication.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Research package rq-eb5b667d2ebdf53f20b3d1865a908e75; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","The validity dates in the notice are a summary; the content is in the text annexed to the royal decree of 3 September 2026 (pc124-safety-cao-binding-2026-09-03). The agreement adds arts. 11/1 to 11/3 to agreement 174204: from 1 April 2026 a compulsory refresher of the (basic) safety training every 10 years, of at least 8 hours (p-0f84b284984551228da10b1c), the first time 10 years after the date on the certificate of the basic safety training (p-693d7e6daeccf45c7d3a2e20). Workers who meet the training duty through art. 6 of agreement 174204 must take the first refresher by 31 December 2035 if they entered the sector before 1 April 2026, and within 10 years of entry if they enter it after 31 March 2026 (p-b9c84aa992d9260f69a765e1). A new VCA diploma counts as an alternative (p-dab67a6a51066f89995ea90e). The deposit notice itself states neither this content nor the royal decree, which came later. Later amendments are unverified. Under art. 26 of the 1968 Act (p-a697d61c3b1144682431b98f) the clauses of a joint-committee agreement on individual employment relations also bind the other employers and workers in its scope, 15 days after the notice, unless the individual contract contains a contrary written clause; for this agreement that matters only apart from the general binding force.","174204 was earlier amended by 183496 (notice of 15 December 2023, from 15 April 2023). The training obligations themselves are in the agreements, not in the notices.","No executable rule; empty collections do not imply absence."]}
```

## lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3

- inputSha256: `57f529a49d5775ff565a0acd73974bdd6549d75157a80089ff7af9e57657daa4`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-607c66e2f1ee24230d5f0e01 (context), accidents-at-work-act-1971/p-73cc1a51b5debd01730d8e59 (cited), accidents-at-work-act-1971/p-8e159b3478147580a51c6efd (cited), accidents-at-work-act-1971/p-d5a44eb328160807ebc2bb94 (cited), accidents-at-work-act-1971/p-b25f2eb5860e2a40288fe31a (context), fedris-terminology-accidents-at-work/p-a245fe8636442d9884cf80fe (context), fedris-terminology-accidents-at-work/p-b7d56900a2caa83712689200 (cited), fedris-terminology-accidents-at-work/p-0a4edefe6c0a4fb39cb28fc0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3","kind":"threshold","title":"For compensation, the annual wage is taken into account only up to a statutory ceiling (base amount EUR 36,841.97 at index 102.10, base 2004=100, from 1 January 2024, index-linked; minimum base amount EUR 5,496.09 for minors temporarily unable to work), using the amounts in force on the date of the accident (Accidents at Work Act art. 39)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-73cc1a51b5debd01730d8e59","quote":"Overschrijdt het jaarloon het bedrag dat hierna wordt vermeld, dan komt het, voor de vaststelling van de vergoedingen en renten, slechts ten belope van dat bedrag in aanmerking"},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-73cc1a51b5debd01730d8e59","quote":"vanaf 1 januari 2024: 36.841,97 EUR (index 102,10; basis 2004=100)."},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-73cc1a51b5debd01730d8e59","quote":"(NOTA : vanaf 1 januari 2018 : 43.460,34 EUR; zie <VARIA 2018-01-15/01, art. M, 091; Inwerkingtreding : 01-01-2018> )"},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-8e159b3478147580a51c6efd","quote":"Deze loonbedragen worden gekoppeld aan de schommelingen van het indexcijfer van de consumptieprijzen op de wijze bepaald door de Koning."},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-8e159b3478147580a51c6efd","quote":"zijn uitsluitend deze die van kracht zijn op de datum van het ongeval."},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-73cc1a51b5debd01730d8e59","quote":"de minderjarige werknemers die tijdelijk arbeidsongeschikt zijn, kan het in aanmerking te nemen loon niet lager zijn dan 5 496,09 EUR (index 102,10; basis 2004 = 100)."},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-8e159b3478147580a51c6efd","quote":"(7)<W 2024-03-21/22, art. 9, 104; Inwerkingtreding : 01-01-2024>"},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-d5a44eb328160807ebc2bb94","quote":"is het grensloon waarvan de vergoedingen en renten door de verzekeringsondernemingen worden ten laste genomen vastgesteld op 26 410 EUR."},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-d5a44eb328160807ebc2bb94","quote":"wordt ten laste genomen door"},{"id":"e10","sourceId":"accidents-at-work-act-1971","passageId":"p-8e159b3478147580a51c6efd","quote":"(NOTA : vanaf 1 januari 2018 : 6.699,73 EUR; zie <VARIA 2018-01-15/01, art. M, 091; Inwerkingtreding : 01-01-2018> )"},{"id":"e11","sourceId":"fedris-terminology-accidents-at-work","passageId":"p-b7d56900a2caa83712689200","quote":"Voor arbeidsongevallen en beroepsziekten vanaf maximumbasisloon minimumbasisloon\n01.01.2026 58 096,10 € 8 666,78 €\n01.01.2025 55 841,37 € 8 330,42 €"}],"actor":{"text":"Accident-at-work insurer or Fedris determining compensation and annuities: under art. 39bis the insurers bear compensation up to a limit wage (EUR 26,410 in the archived text, which the King may raise; not verified as current) and Fedris bears the difference between the compensation under art. 39 first paragraph and that limit wage; the employer is relevant as the source of the wage data on the accident declaration (the author's inference, not stated in art. 39).","evidenceIds":["e1","e8","e9"]},"action":{"text":"Takes the annual wage into account only up to the statutory ceiling when setting compensation and annuities.","evidenceIds":["e1"]},"conditions":[{"text":"The wage amounts used are exclusively those in force on the date of the accident.","evidenceIds":["e5"]}],"timing":[{"text":"The ceiling of EUR 36,841.97 (index 102.10, base 2004=100) applies from 1 January 2024, inserted by the law of 21 March 2024.","evidenceIds":["e2","e7"]}],"quantities":[{"text":"Base ceiling EUR 36,841.97 at index 102.10 (base 2004=100), linked to the consumer price index in the manner set by the King; the archived notes to the Act show indexed amounts only up to 2018 (EUR 43,460.34 from 1 January 2018), while Fedris guidance (not law) gives EUR 58,096.10 for accidents from 1 January 2026 (EUR 55,841.37 from 1 January 2025).","evidenceIds":["e2","e3","e4","e11"]},{"text":"For minors temporarily unable to work, the wage taken into account is at least EUR 5,496.09 (index 102.10, base 2004=100); this minimum is also linked to the consumer price index through the paragraph on 'these wage amounts', and the archived notes to the Act show indexed values only up to 2018 (EUR 6,699.73 from 1 January 2018), while Fedris guidance (not law) gives EUR 8,666.78 as the minimum basic wage for accidents from 1 January 2026 (EUR 8,330.42 from 1 January 2025).","evidenceIds":["e6","e4","e10","e11"]}],"limitations":["Source: Accidents at Work Act of 10 April 1971 (accidents-at-work-act-1971), Justel consolidated Dutch text as archived. The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","The indexed amounts for 2025 and 2026 are not in the archived text of the Act; they come from Fedris guidance (fedris-terminology-accidents-at-work, INSTRUCTION, not law, p-b7d56900a2caa83712689200). The base amount of EUR 36,841.97 must not be used as the current figure. The Fedris table calls the second amount the minimum basic wage in general, whereas art. 39 sets it for minors temporarily unable to work. The notice publishing the 2025 and 2026 amounts in the Belgian Official Gazette is not archived.","Art. 38/1 (basic wage for apprentices and the persons of art. 1/1) and the definition of the basic wage (arts. 34-38) were not read for this proposition.","Art. 39 refers for the accident-date rule to the wage amounts 'bedoeld in het (eerste en) derde lid'; the minimum for minors stands in the second paragraph and is reached through the index paragraph ('deze loonbedragen'). Applying the accident-date rule to both amounts is the natural reading (the title does so) but it is a reading, not the literal text.","Flie does not calculate accident compensation; the ceiling is context for the wage fields of the declaration form.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d

- inputSha256: `675c82c3108015f92ce752cc2192c69c8d100d18815be06711d38db27090bc29`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-a7470766299776fe83ff3631 (context), cao-deposit-notice-2023-12-15/p-223ef70bab11ccc32e565a7d (cited), cao-deposit-notice-2023-12-15/p-d028f9ec1a4b05b54823d619 (context), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-d13538fb6b5353aab8733a47 (context), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-3833e3947f79f9c9e9719cb8 (cited), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-d4fdb13e4eedfb931cc94e47 (context), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-cabee284364d6197ad7eb094 (cited), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-29180ce57df58fd2a13d715f (context), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-c54e833660d0eab8670a2941 (context), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-b654c649156885eaf5e92b74 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d","kind":"reference","title":"PC 124 deposit notice (2023) identifies agreement 183494 on exemption from adapted availability 2025-2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-223ef70bab11ccc32e565a7d","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.\n- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026"},{"id":"e2","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-223ef70bab11ccc32e565a7d","quote":"- vervanging van overeenkomst nummer 181693 van 26/06/2023\n- geldigheidsduur : van 01/01/2025 tot 31/12/2026\n- registratienummer : 183494/CO/1240000."},{"id":"e3","sourceId":"pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24","passageId":"p-3833e3947f79f9c9e9719cb8","quote":"overgenomen collectieve arbeidsovereenkomst van 12 oktober 2023, du 12 octobre 2023, reprise en annexe, conclue au sein de la\ngesloten in het Paritair Comité voor het bouwbedrijf, tot vaststelling, Commission paritaire de la construction, fixant, pour la période allant\nvoor de periode van 1 januari 2025 tot 31 december 2026, van de du 1er janvier 2025 au 31 décembre 2026, les conditions d’octroi de la"},{"id":"e4","sourceId":"pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24","passageId":"p-3833e3947f79f9c9e9719cb8","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e5","sourceId":"pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24","passageId":"p-cabee284364d6197ad7eb094","quote":"BELGISCH STAATSBLAD — 19.04.2024 — MONITEUR BELGE"},{"id":"e6","sourceId":"pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24","passageId":"p-b654c649156885eaf5e92b74","quote":"een bepaalde duur. Ze treedt in werking op 1 januari 2025 en houdt op"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."}],"actor":{"text":"PC 124 joint committee for the construction industry, as identified by the deposit notice.","evidenceIds":["e1"]},"action":{"text":"The notice identifies an agreement of 12 October 2023 on exemption from the obligation of adapted availability for 2025-2026, replacing agreement 181693 of 26 June 2023.","evidenceIds":["e1","e2"]},"timing":[{"text":"Concluded 12/10/2023, deposited 18/10/2023, registered 31/10/2023; stated validity 1 January 2025 to 31 December 2026.","evidenceIds":["e1","e2"]},{"text":"Agreement 183494 is generally binding from 1 January 2025: the royal decree of 24 March 2024 (Official Gazette of 19 April 2024) declares the agreement generally binding, and under art. 32 of the Act of 5 December 1968 such a decree takes effect from the date the agreement enters into force (1 January 2025). It stops having effect when the agreement expires on 31 December 2026.","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"limitations":["Research package rq-9a4d8e79db252956a8b302383079fe47; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","The validity dates in the notice are a summary; the agreement text is archived (pc124-cao-2023-10-12-adapted-availability-exemption) and is annexed to the royal decree of 24 March 2024 (pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24). Under its art. 3 (annex, p-17d94199319056eae6112edb and p-c54e833660d0eab8670a2941) the workers referred to in art. 3, §§ 1, 3 and 7, of the royal decree of 3 May 2007 can ask for the exemption from 1 January 2025 to 31 December 2026 only if they are dismissed by 30 June 2025 at the latest and were aged 60 or more by that date and at the end of the contract, and only if at the time of the request they are 62 or can show 42 years of career. The deposit notice itself states neither these conditions nor the royal decree, which came later. Later amendments are unverified. Under art. 26 of the 1968 Act (p-a697d61c3b1144682431b98f) the clauses of a joint-committee agreement on individual employment relations also bind the other employers and workers in its scope, 15 days after the notice, unless the individual contract contains a contrary written clause; for this agreement that matters only apart from the general binding force.","Concerns unemployment with company supplement / older workers' availability (SWT) rules, not time recording. The stated validity ends on 31 December 2026; check for a successor agreement.","No executable rule; empty collections do not imply absence."]}
```

## lk-7e31c352-99f5-4c33-b5fa-30fb9d494e71

- inputSha256: `701d38104568e2a2fd203544ac0338c2e9b07e3a085944b9b3580555da05d5cc`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-223ef70bab11ccc32e565a7d (context), cao-deposit-notice-2023-12-15/p-d028f9ec1a4b05b54823d619 (cited), cao-deposit-notice-2023-12-15/p-10de4f8baeabfc96ab093ef3 (cited), cao-deposit-notice-2023-12-15/p-2a374b4baa71645bd9ce41de (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7e31c352-99f5-4c33-b5fa-30fb9d494e71","kind":"reference","title":"Deposit notice (2023) identifies PC 111 agreements for bridge and metal-frame assembly: national agreement 2023-2024 and purchasing-power premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-d028f9ec1a4b05b54823d619","quote":"PARITAIR COMITE VOOR DE METAAL-, MACHINE- EN ELEKTRISCHE BOUW\nCollectieve arbeidsovereenkomst gesloten op 09/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.\n- toepassingsgebied :\n- Ondernemingen welke bruggen en metalen gebinten monteren\n- niet van toepassing op :\n- Ondernemingen die tot de sector van de metaalverwerking behoren"},{"id":"e2","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-d028f9ec1a4b05b54823d619","quote":"- onderwerp : Nationaal akkoord 2023-2024"},{"id":"e3","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-10de4f8baeabfc96ab093ef3","quote":"- verlenging van overeenkomst nummer 173795 van 21/02/2022\n- verlenging van overeenkomst nummer 174554 van 16/05/2022\n- geldigheidsduur : van 01/07/2023 tot 31/12/2024\n- registratienummer : 183497/CO/1110000."},{"id":"e4","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-10de4f8baeabfc96ab093ef3","quote":"PARITAIR COMITE VOOR DE METAAL-, MACHINE- EN ELEKTRISCHE BOUW\nCollectieve arbeidsovereenkomst gesloten op 09/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.\n- toepassingsgebied :\n- Ondernemingen welke bruggen en metalen gebinten monteren\n- niet van toepassing op :\n- Sector van de ondernemingen der metaalverwerking\n- onderwerp : Koopkrachtpremie\n- geldigheidsduur : van 31/08/2023 tot 31/12/2023\n- registratienummer : 183498/CO/1110000."}],"actor":{"text":"PC 111 joint committee for metal, machine and electrical construction, for undertakings assembling bridges and metal frames (not metal processing).","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 183497 (national agreement 2023-2024, extending 173795 and 174554) and 183498 (purchasing-power premium), both of 9 October 2023.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Scope excludes undertakings of the metal-processing sector.","evidenceIds":["e1","e4"]}],"timing":[{"text":"183497 valid 1 July 2023 to 31 December 2024; 183498 valid 31 August 2023 to 31 December 2023 (both expired).","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-9a4d8e79db252956a8b302383079fe47; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Construction-adjacent (steel structure erection) only; Flie's construction audience is mainly PC 124. Both agreements have expired per the stated validity.","No executable rule; empty collections do not imply absence."]}
```

## lk-9b7519fb-0ca3-4803-9a2d-834b0406800b

- inputSha256: `aa9669b0d350da039e0f6664ccba034cce9117a9d62290379eb643398d4502c8`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-288761481dea5a42ace13bdb (context), chamber-doc-53-3053-001/p-1c2191cd7f824baff8e07e48 (cited), chamber-doc-53-3053-001/p-523d48ea031aefb9daa79f4f (cited), chamber-doc-53-3053-001/p-1a5e3ba4d8413c9ec7228e8e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9b7519fb-0ca3-4803-9a2d-834b0406800b","kind":"threshold","title":"Explanatory memorandum: site-opening and safety declarations that the bill aimed to integrate into the article 30bis declaration","actor":{"text":"Persons who had to notify site openings or specific risky activities under the Welfare Act and its decrees.","evidenceIds":["e1"]},"action":{"text":"The memorandum describes the prior site-opening notice of article 45 of the Royal Decree of 25 January 2001 as covering (a) sites with dangerous works lasting more than five working days and (b) sites where either the presumed duration exceeds thirty working days with more than twenty workers simultaneously at some point, or the presumed volume exceeds 500 person-days; a second type covers declarations of specific activities such as diving, ionising radiation, hydrogen cyanide, asbestos and biological agents.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"quantities":[{"text":"More than 5 working days (dangerous works); more than 30 working days with more than 20 workers simultaneously; or more than 500 person-days.","evidenceIds":["e2","e3","e4","e5","e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary preparatory document (Chamber DOC 53 3053/001, bill and explanatory memorandum of 8 October 2013), not law. The adopted Act of 8 December 2013, any amendments during the parliamentary procedure, implementing royal decrees and the current consolidated text must be checked before relying on this statement.","Cross-check 2026-12-08: royal-decree-2001-01-25 art. 45 (passage p-b8ea87726c4f20cd0f5d49b5) and art. 26 § 2 (passage p-dd0c419931ba278b48d23e00), archived as consolidated to amendments published by 14 April 2023, contain the same criteria (more than five working days for listed dangerous works; more than thirty working days with more than twenty workers at the same time, or more than 500 person-days); art. 46 requires the notice at least fifteen calendar days before the works. The decree remains separate from the Codex on well-being at work (wellbeing-at-work-code-2017 refers to it). Later amendments not verified. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-catena-chain-declaration-faq (passage p-85f26ca7ca897d3fea272a0f) says the declaration must be made before the works start and, for works on a temporary or mobile construction site or asbestos removal, at least 15 calendar days before; passage p-b6db50a680cb8d09b84670a7 says that for temporary or mobile sites the design and control directorates, and where more than one contractor works the safety and health coordinators, are reported under 'Bouwdirecties'. The 15-day period matches royal-decree-2001-01-25 art. 46 for the prior notice, not the consolidated art. 30bis § 7 of social-security-act-1969, which shows no fifteen-day period (passage p-d256381376ae461ceb970f84). Current force not certified.","The title states the integration of the site-opening and safety declarations into the art. 30bis declaration as the bill's aim, as the cited memorandum does (the notices 'sont intégrés dans l'article 30 bis', `chamber-doc-53-3053-001` `p-1c2191cd7f824baff8e07e48`), while the archived royal-decree-2001-01-25 still words a separate prior notice: art. 45 'De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving vóór de opening van de bouwplaats' (`royal-decree-2001-01-25` `p-b8ea87726c4f20cd0f5d49b5`) and art. 46, at least fifteen calendar days before the works, to the official supervising safety at work (`royal-decree-2001-01-25` `p-ebbae33986fe27251a586b60`). welfare-act-1996 art. 6ter (`welfare-act-1996` `p-d3b004e1ab151490adc1c667`) makes the art. 30bis works subject to a prior declaration with an authority designated by the King. No archived text states that the art. 30bis declaration discharges the art. 45 notice; whether one declaration discharges both is unsettled."],"jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-1c2191cd7f824baff8e07e48","quote":"Ces déclarations concernent d’une part la notifica-"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-523d48ea031aefb9daa79f4f","quote":"avec] travaux dangereux dont la durée totale excède"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-523d48ea031aefb9daa79f4f","quote":"cinq jours de travail et d’autre part les travaux sur un"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-523d48ea031aefb9daa79f4f","quote":"soit, la durée présumée des activités excède trente"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-523d48ea031aefb9daa79f4f","quote":"plus de vingt travailleurs sont occupés simultanément,"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-523d48ea031aefb9daa79f4f","quote":"500 hommes-jour. Le deuxième type de déclaration"},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-523d48ea031aefb9daa79f4f","quote":"déclaration des travaux de plongée visées dans l’arrêté"}]}
```

## lk-a6a40b74-29b6-44c2-9ec8-530090aa4c19

- inputSha256: `23f21795c9b74b7a6d59b6ceb12c9fb94e69692e6383c720219f55f3e104b083`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-08-17/p-d7775e56fefc91e4569c3343 (context), cao-deposit-notice-2026-08-17/p-bec96b88cca92a836bde5ec1 (cited), cao-deposit-notice-2026-08-17/p-bfc834ff94f5e3060579e364 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a6a40b74-29b6-44c2-9ec8-530090aa4c19","kind":"reference","title":"PC 124 deposit notice identifies Constructiv quarterly contribution agreement 200905","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-08-17","passageId":"p-bec96b88cca92a836bde5ec1","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 02/07/2026, neergelegd op 09/07/2026 en geregistreerd op 16/07/2026.\n- toepassingsgebied :\n- uitzendkantoren inbegrepen\n- onderwerp : Vaststelling van het kwartaalbedrag van de forfaitaire bijdrage aan het fonds voor bestaanszekerheid Constructiv\n- uitvoering van overeenkomst nummer 072150 van 03/06/2004\n- geldigheidsduur : van 01/10/2026 tot 31/12/2026\n- registratienummer : 200905/CO/1240000."}],"actor":{"text":"PC 124 joint committee for the construction industry, as identified by the deposit notice.","evidenceIds":["e1"]},"action":{"text":"The notice identifies an agreement fixing the quarterly flat-rate contribution to Constructiv and implementing agreement 072150.","evidenceIds":["e1"]},"conditions":[{"text":"Notice expressly includes temporary employment agencies.","evidenceIds":["e1"]}],"timing":[{"text":"The notice lists validity from 1 October through 31 December 2026.","evidenceIds":["e1"]}],"limitations":["Research package rq-5a16b5661c36c3121f7633fbfb34aa37. Gazette notice of 17 August 2026, NUMAC 2026202088. The notice records registration, subject and stated validity; it is not the text of the collective agreement.","The notice does not specify the contribution amount or calculation basis. The agreement text is archived (pc124-cao-2026-07-02-constructiv-quarterly-contribution): for the fourth quarter of 2026 EUR 644.00 (category A), EUR 633.00 (B), EUR 633.00 (C) and EUR 553.00 (D) (art. 2, p-9ff6ca824a03ef8812c10586); for workers hired after 30 June 2007 who were not yet 25 when first hired by the employer concerned, EUR 444.00, EUR 433.00, EUR 433.00 and EUR 353.00 in the quarter of that first hiring and the 7 quarters that follow (art. 3, p-10a9a851e82505ae44d8c3c3). No royal decree making 200905 generally binding was found in the archive; verify applicability and binding status before financial implementation.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-a8c03d1f-31c9-4c12-8d35-af3754bce2cc

- inputSha256: `8016ddea0ea23731398241df6fbfe27e3ab518dc55f8900f18dea6b711849c6f`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-08-17/p-f7d165ce44d538b48e9cf3da (context), cao-deposit-notice-2026-08-17/p-d7775e56fefc91e4569c3343 (cited), cao-deposit-notice-2026-08-17/p-bec96b88cca92a836bde5ec1 (cited), cao-deposit-notice-2026-08-17/p-bfc834ff94f5e3060579e364 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a8c03d1f-31c9-4c12-8d35-af3754bce2cc","kind":"reference","title":"PC 124 deposit notice identifies meal and eco-voucher agreement 200904","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-08-17","passageId":"p-d7775e56fefc91e4569c3343","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 02/07/2026, neergelegd op 09/07/2026 en geregistreerd op 16/07/2026.\n- niet van toepassing op :\n- studenten en werknemers tewerkgesteld in het Kader van een flexi-jobarbeidsovereenkomst\n- onderwerp : Toekenning van maaltijdcheques en opheffing van de sectorale ecocheques"},{"id":"e2","sourceId":"cao-deposit-notice-2026-08-17","passageId":"p-bec96b88cca92a836bde5ec1","quote":"- uitvoering van overeenkomst nummer 199088 van 19/03/2026\n- geldigheidsduur : m.i.v. 01/07/2026, voor onbepaalde duur\n- registratienummer : 200904/CO/1240000."}],"actor":{"text":"PC 124 joint committee for the construction industry, as identified by the deposit notice.","evidenceIds":["e1"]},"action":{"text":"The notice identifies an agreement on meal vouchers and repeal of sectoral eco-vouchers, implementing agreement 199088.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The notice lists students and flexi-job workers as outside this agreement's scope.","evidenceIds":["e1"]}],"timing":[{"text":"The notice lists indefinite validity from 1 July 2026.","evidenceIds":["e2"]}],"limitations":["Research package rq-5a16b5661c36c3121f7633fbfb34aa37. Gazette notice of 17 August 2026, NUMAC 2026202088. The notice records registration, subject and stated validity; it is not the text of the collective agreement.","Both agreement texts are now archived and read (pc124-cao-2026-03-19-meal-vouchers, pc124-cao-2026-07-02-meal-vouchers, 9 December 2026). Agreement 200904 itself does not repeal anything: the notice's subject repeats the title of 199088; 200904 only sets 1 July 2026 as the date of the EUR 0.50 increase of the employer's meal-voucher share foreseen in arts. 5 and 7 of 199088 (lk-ed9c1317-4a97-4e9a-b129-df522db1d617). For employers bound by agreement 199088/CO/124 of 19 March 2026, the PC 124 sector eco-cheques ended on 31 March 2026, with a last grant in May 2026 (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa); for other PC 124 employers the end is unknown, because the 2023 agreement is generally binding by royal decree of 12 September 2024 and no repeal of that decree is archived. No royal decree making 199088 or 200904 generally binding was found in the archive.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-abe0e395-7735-4f33-80c0-8308ea63866e

- inputSha256: `2804288f3bbf6e4f15edeec02010907e286ea19bf293d83eeb2d3373eda83ed3`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-e7f62625578fea8ae7a1b4e5 (context), annual-holidays-royal-decree-1967/p-b563d7be23efc5f483a5a830 (cited), annual-holidays-royal-decree-1967/p-e72a9447833bca47e7aa0279 (context), annual-holidays-royal-decree-1967/p-b3b345445c098451124d5f48 (context), annual-holidays-royal-decree-1967/p-b1c7894082b53cdb63c9edbd (cited), annual-holidays-royal-decree-1967/p-1667f3c115106c9eb61dc4d0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-abe0e395-7735-4f33-80c0-8308ea63866e","kind":"threshold","title":"Royal decree 30 March 1967 art. 19: conditions for a manual worker to obtain assimilation (contract on the day before the period; no unpaid leave during the whole part of the quarter before the period, or during the whole preceding quarter if the period starts in the first month of a quarter)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"Om gelijkstelling te bekomen moet de arbeider aan de volgende voorwaarden voldoen :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"verbonden zijn door een arbeids- of leerovereenkomst op de dag waarop geacht wordt normale werkelijke arbeid te verrichten die de eerste dag der gelijkstelbare periode voorafgaat."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"De arbeiders worden geacht aan deze voorwaarde te voldoen, zo zij op de bij deze bepaling vastgestelde dag een vergoeding voor bestaanszekerheid"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"niet in verlof zonder wedde geweest zijn gedurende het volledig gedeelte van het kwartaal voorafgaand aan de gelijk te stellen periode"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"De in § 1 bepaalde voorwaarden zijn niet vereist voor de in artikel 16, 1°, bedoelde werknemer, wanneer een nieuwe volledige tijdelijke ongeschiktheid zich voordoet na een periode van gedeeltelijke tijdelijke ongeschiktheid tijdens welke de werknemer geen arbeid heeft kunnen verrichten."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b1c7894082b53cdb63c9edbd","quote":"1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"en indien deze gelijk te stellen periode aanvangt in de loop van de eerste maand, niet in verlof zonder wedde geweest zijn gedurende het volledige kwartaal voorafgaand aan de gelijk te stellen periode."}],"actor":{"text":"A manual worker seeking assimilation of interruption days.","evidenceIds":["e1"]},"action":{"text":"Must meet the listed conditions to obtain assimilation.","evidenceIds":["e1"]},"conditions":[{"text":"Bound by an employment or apprenticeship contract on the day of presumed normal work preceding the first day of the assimilable period (also met if receiving a subsistence-security allowance that day).","evidenceIds":["e2","e3"]},{"text":"Not on unpaid leave during the whole part of the quarter preceding the period to be assimilated (or, if the period starts in the first month of the quarter, not on unpaid leave during the whole preceding quarter).","evidenceIds":["e4","e7"]}],"exceptions":[{"text":"The conditions do not apply to a worker referred to in art. 16, 1° (accident at work or occupational disease giving rise to compensation) when a new full temporary incapacity follows a period of partial temporary incapacity during which the worker could not work.","evidenceIds":["e5","e6"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The subsistence-security allowance mentioned is relevant to construction (sector fund allowances), but the fund was not identified here. Military-duty variant (30-day rule) not summarised.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from annual-holidays-royal-decree-1967 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the exception now covers occupational disease as well as accidents at work, with the text of art. 16, 1°."]}
```

## lk-b22b6eff-cefa-4e3f-b884-259556661389

- inputSha256: `d37c93f8eafc82eb2e7d626532134eec8d68a13ef49d263a8498afb0bb8389ed`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-7b6e36923be69ce5e564b658 (context), chamber-doc-53-3053-001/p-952b56f6c6975de8ab80b15a (cited), chamber-doc-53-3053-001/p-e0feaf5ee280b23672ece7f2 (context), chamber-doc-53-3053-001/p-a737d603da2feb68ec895ec6 (context), chamber-doc-53-3053-001/p-50979f4bb1bd747bfff41914 (cited), chamber-doc-53-3053-001/p-6c74bc426594fc00257ceb62 (cited), chamber-doc-53-3053-001/p-85c2dba64e4410dc3f6f2e86 (context), chamber-doc-53-3053-001/p-140e9d47a03416ebbec2e0e2 (context), chamber-doc-53-3053-001/p-07885e2068cc65c96076895c (cited), chamber-doc-53-3053-001/p-45c3ee7d2b490adc58304418 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-47634b600e5998c07f35c260 (cited), welfare-act-1996/p-759e811ed8ffedaf490a8bdf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b22b6eff-cefa-4e3f-b884-259556661389","kind":"obligation","title":"Bill text: who must provide compatible registration means to workers and self-employed persons","actor":{"text":"Employer; execution manager, contractor or subcontractor engaging a self-employed person (proposed art. 31sexies § 2).","evidenceIds":["e1","e2"]},"action":{"text":"The bill text makes the employer responsible for providing its workers with a registration means compatible with the device used on site, and the execution manager, contractor or subcontractor that engages a self-employed person responsible for providing that person with a compatible means.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"For other persons, the responsible provider and the meaning of compatibility are to be set by royal decree after the Privacy Commission's opinion.","evidenceIds":["e5"]}],"exceptions":[{"text":"For temporary agency workers, the presence-registration obligations that the section places on the employer, including providing a compatible registration means, are borne by the user undertaking, in accordance with art. 19 of the Act of 24 July 1987 on temporary work, and not by the temporary-work agency (proposed art. 31octies; the adopted art. 31octies of the Welfare Act has the same rule).","evidenceIds":["e7"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary preparatory document (Chamber DOC 53 3053/001, bill and explanatory memorandum of 8 October 2013), not law. The adopted Act of 8 December 2013, any amendments during the parliamentary procedure, implementing royal decrees and the current consolidated text must be checked before relying on this statement.","Flie note: presence registration later became the Checkinatwork (CIAW) registration; the scope, threshold, data and actors stated here are the 2013 bill's proposal, not the current regime. Use as background only.","Cross-check 2026-12-08: welfare-act-1996 art. 31sexies § 2 (passage p-8e9bd7ac6be1801242e271d9) keeps the employer's and engaging party's duty to supply a compatible means; from 1 January 2027 (Programme Act of 30 May 2026, art. 127) each person must have his own means where the means used on site is the social-security online application. royal-decree-2014-02-11 arts. 15 and 16 (passages p-f912da2f754f71af75f9143b, p-2e8ae3f48a88e0b23afd6aae) set the notifying contractor's duty for the client, designers, controllers and coordinator, and the contractual information on accepted means. Current force not certified.","Cross-check 2026-12-08 (round I; guidance, not law): the RSZ leaflet rsz-ciao-leaflet-construction (passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) lists two ways to register: by smartphone, through the employer's own app, through a QR code or web link from the employer leading to the 'Check in and out at work' online service, or directly in that service (sign-in with itsme or the MyGov app, for non-Belgians eIDAS or e-mail TOTP, with geolocation switched on); or automatically with a badge or another means chosen by the employer. hrpbw-advice-281-check-out-construction (passage p-d84646e9001b33a9e79f8fb3; opinion, not law) notes that, without advance registration, foreign workers may be unable to register when no registration device is on site because the mobile app was then technically not usable for them, and asks for formally fixed solutions. Whether each listed means meets the legal 'own means' and equivalent-method rules is not settled by these texts.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-f4204a25ab33f47b40264dd8) tells employers, contractors and undertakings with a contract with a client to make a registration system available to the subcontractors they engage, or agree by mutual consent that the contractor and any subcontractors apply an alternative registration method; to ensure that the data for their undertaking are actually and correctly registered and sent to the database; to give their workers a registration means compatible with the registration device at the workplace; and to inform their staff of the procedure. Passage p-1a5c618601d342f94901b74c adds that self-employed persons who engage subcontractors are bound by the same rules as employers. This restates the chain, transmission and compatible-means duties of welfare-act-1996 arts. 31quater to 31sexies and settles nothing beyond them. Current force not certified.","LR5 improvement 2026-12-10: added the agency-worker exception. The bill inserts art. 31octies (Chamber DOC 53 3053/001, passages p-e1bc45f5fb209a93cc74c21b and, in the memorandum, p-515e119f883aea33f7932606); the adopted welfare-act-1996 art. 31octies (passage p-47634b600e5998c07f35c260, inserted by the Act of 8 December 2013, in force 1 April 2014) reads: the obligations relating to presence registration that under this section rest on the employer are, in accordance with art. 19 of the Act of 24 July 1987, borne by the user. The evidence quotes the adopted text. Art. 19 of the 1987 Act (temporary-work-act-1987, passage p-fc06f506f0299ed63b7d6473) makes the user, while the agency worker works for it, answerable for the application of the legislation on the regulation and protection of labour that applies at the place of work; its second paragraph counts the provisions on the health and safety of workers among these."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-952b56f6c6975de8ab80b15a","quote":"§ 2. L’employeur est responsable de la remise du"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-952b56f6c6975de8ab80b15a","quote":"neur ou le sous-traitant qui fait appel à un indépendant"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-50979f4bb1bd747bfff41914","quote":"L’employeur est responsable de la remise de badges"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-6c74bc426594fc00257ceb62","quote":"sonnes qui sollicitent ces indépendants doivent leur four-"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-6c74bc426594fc00257ceb62","quote":"la personne qui doit leur fournir le moyen"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-07885e2068cc65c96076895c","quote":"ployeur veille à ce que ses travailleurs disposent de ce"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"ten laste van de gebruiker."}]}
```

## lk-b381ba07-d1af-448c-9fe0-e15c7f169a14

- inputSha256: `f5a5d501ec8123986a063e16391fda2e31d6f4dce6e3548173afd6f523c0d315`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-fd9a290e39acb66cf66f57fe (context), annual-holidays-royal-decree-1967/p-56987bf24b6df849c53404e2 (cited), annual-holidays-royal-decree-1967/p-095f7ad0064a182bc2470f9f (context), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (context), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (cited), holiday-royal-decree-2023-09-28/p-ccb139501b9d650fe25c7ac1 (context), annual-holidays-royal-decree-1967/p-72b21b0eedad62f37b63d4b0 (context), annual-holidays-royal-decree-1967/p-b3b345445c098451124d5f48 (cited), annual-holidays-royal-decree-1967/p-b1c7894082b53cdb63c9edbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b381ba07-d1af-448c-9fe0-e15c7f169a14","kind":"financial","title":"Royal decree 30 March 1967 art. 49: a manual worker who became white-collar in the service year: employer pays simple holiday pay less a flat 90% of the gross daily wage of the holiday month (or an actual deduction per holiday day) and double holiday pay less the gross double holiday pay the holiday fund paid","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers."},{"id":"e9","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bfcf92a98e2e2a957f464807","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-56987bf24b6df849c53404e2","quote":"De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag."},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b3b345445c098451124d5f48","quote":"Het bedrag van de inhouding bedoeld in artikel 19, § 1, eerste lid, 1°, van de gecoördineerde wetten is op 1 pct. vastgesteld."}],"actor":{"text":"The employer of a white-collar worker who worked as a manual worker during the holiday service year.","evidenceIds":["e1"]},"action":{"text":"Pays simple holiday pay less a flat amount of 90% of the gross daily wage of the month in which the white-collar worker takes the holiday, and double holiday pay computed under arts. 38 or 39 less the gross double holiday pay already paid by the holiday fund; both after the art. 15 withholding.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The deduction may not exceed what the employer would have owed if the work had been done as a white-collar worker in its service.","evidenceIds":["e3"]},{"text":"At the white-collar worker's request, the employer explains in detail, in an understandable overview through the most suitable channel, the calculation method applied and the settlement rules.","evidenceIds":["e6"]},{"text":"Simple holiday pay overpaid by the employer is treated as an advance in money within the meaning of art. 23 of the Act of 12 April 1965 on the protection of workers' pay.","evidenceIds":["e7"]}],"exceptions":[{"text":"The flat calculation does not affect the employer's right to apply an actual deduction per holiday day instead (art. 49, fifth paragraph).","evidenceIds":["e5"]}],"timing":[{"text":"Corrections in December of the holiday year or at the earliest at the end of the contract; the employer informs the worker of the amount withheld or paid as a result through the payslip.","evidenceIds":["e4","e10"]}],"quantities":[{"text":"The art. 15 withholding is 1% in the archived text (updated to 18 October 2023).","evidenceIds":["e11"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Relevant to construction when a manual worker becomes a foreman or site manager under a white-collar contract during a year. The art. 15 withholding referred to stands outside the passage of art. 49. Reported by secondary sources, not verified in the archive: a royal decree of 9 December 2026 (Official Gazette of 16 December 2026) raises the withholding from 1% to 1.16% from 1 January 2027 to 31 December 2033. The present wording replaced the earlier art. 49 by art. 3 of the royal decree of 28 September 2023, in force 1 January 2023 (Justel annotation; amending decree archived as holiday-royal-decree-2023-09-28). Flie should record the date of a change of worker category so payroll can apply this (product inference).","Art. 49 was not inserted in 2023: art. 3 of the archived amending decree of 28 September 2023 says the article 'wordt vervangen' (is replaced). Both deductions apply 'after the withholding of art. 15'.","LR5 improvement 2026-12-11: art. 49 (as replaced by the royal decree of 28 September 2023) read in full; its seven paragraphs are simple pay, double pay, cap, December corrections with notice through the payslip, actual per-day deduction, explanation on request and overpayment as advance. The title no longer says simple pay is reduced by what the holiday fund paid: the first paragraph sets a flat 90% of the gross daily wage of the holiday month, and only double pay is net of what the fund paid. The fifth paragraph's option of an actual deduction per holiday day was added as an exception, and the sixth and seventh paragraphs as conditions (evidence e5 to e7). The art. 15 withholding is now named in the action; its rate stands in art. 15, outside this passage. Which method the employer uses is its own choice; the decree states no default between them."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e9"],"note":"First day of holiday year 2024. The amending royal decree of 28 September 2023 has effect from 1 January 2023, but it applies for the first time to holiday year 2024 (holiday service year 2023). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c53a394b-c673-48db-abbd-352eef4d81d3

- inputSha256: `3687895cc4826439890a9cf46b644db27815057f22d3f3a909eed5ced11b082c`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-223ef70bab11ccc32e565a7d (context), cao-deposit-notice-2023-12-15/p-d028f9ec1a4b05b54823d619 (cited), cao-deposit-notice-2023-12-15/p-10de4f8baeabfc96ab093ef3 (context), pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26/p-7016f27d2a72432fc33ec5b7 (context), pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26/p-f1ae2f069529a56d436275b4 (cited), pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26/p-cccd41c7071e51b3dc6ffae4 (context), pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26/p-636bcc417893d212870a7c6e (context), pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26/p-facccf0d5e534693f7175814 (cited), pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26/p-c7ef5e9eae94f2b1517792fd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-basic-safety-cao-binding-2024-02-21/p-cbf01bad75754215a5b5da84 (context), pc124-basic-safety-cao-binding-2024-02-21/p-f0e70de9983ded90a29997a0 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-e8e6fbefd4eaab90e1499abd (context), pc124-basic-safety-cao-binding-2024-02-21/p-d44663b779870467cbc263ea (cited), pc124-basic-safety-cao-binding-2024-02-21/p-dad394501340f0f18b9483f7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-bc4991cfb8ef381c0eb2008e (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6fe461a171376d6f6283c0a6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c53a394b-c673-48db-abbd-352eef4d81d3","kind":"reference","title":"PC 124 deposit notice (2023) identifies agreements 183495 (promotion allowance) and 183496 (basic safety training)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-d028f9ec1a4b05b54823d619","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 14/09/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.\n- onderwerp : Toekenning van een promotievergoeding voor het bouwbedrijf\n- uitvoering van overeenkomst nummer 072150 van 03/06/2004\n- vervanging van overeenkomst nummer 155203 van 30/09/2019\n- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur\n- registratienummer : 183495/CO/1240000."},{"id":"e2","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-d028f9ec1a4b05b54823d619","quote":"- onderwerp : Basisveiligheidsopleidingen\n- wijziging van overeenkomst nummer 174204 van 12/05/2022\n- geldigheidsduur : m.i.v. 15/04/2023, voor onbepaalde duur\n- registratienummer : 183496/CO/1240000."},{"id":"e3","sourceId":"pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26","passageId":"p-f1ae2f069529a56d436275b4","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 14 september 2023, du 14 septembre 2023, reprise en annexe, conclue au sein de la\ngesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’octroi d’une\ntoekenning van een promotievergoeding voor het bouwbedrijf. indemnité de promotion à la construction."},{"id":"e4","sourceId":"pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26","passageId":"p-f1ae2f069529a56d436275b4","quote":"BELGISCH STAATSBLAD — 02.05.2024 — MONITEUR BELGE"},{"id":"e5","sourceId":"pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26","passageId":"p-facccf0d5e534693f7175814","quote":"Ze treedt in werking op 1 januari 2023."},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e7","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-f0e70de9983ded90a29997a0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e8","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-d44663b779870467cbc263ea","quote":"Publicatie van 6 maart 2024"},{"id":"e9","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-bc4991cfb8ef381c0eb2008e","quote":"Zij treedt in werking op 15 april 2023."}],"actor":{"text":"PC 124 joint committee for the construction industry, as identified by the deposit notice.","evidenceIds":["e1","e2"]},"action":{"text":"The notice identifies two agreements of 14 September 2023: 183495 granting a promotion allowance for the construction industry (implementing 072150, replacing 155203) and 183496 amending agreement 174204 of 12 May 2022 on basic safety training.","evidenceIds":["e1","e2"]},"timing":[{"text":"183495: indefinite validity from 1 January 2023. 183496: indefinite validity from 15 April 2023. Both concluded 14/09/2023, deposited 18/10/2023, registered 31/10/2023.","evidenceIds":["e1","e2"]},{"text":"Agreement 183495 is generally binding from 2 May 2023: the royal decree of 26 March 2024 (Official Gazette of 2 May 2024) declares the agreement generally binding, and under art. 32 of the Act of 5 December 1968 such a decree takes effect from the date the agreement enters into force (1 January 2023), but at most one year before its publication.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Agreement 183496 is generally binding from 15 April 2023: the royal decree of 21 February 2024 (Official Gazette of 6 March 2024) declares the agreement generally binding, and under art. 32 of the Act of 5 December 1968 such a decree takes effect from the date the agreement enters into force (15 April 2023), at most one year before its publication.","evidenceIds":["e7","e8","e9","e6"]}],"limitations":["Research package rq-9a4d8e79db252956a8b302383079fe47; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","The validity dates in the notice are a summary; both agreement texts are archived, annexed to the royal decrees that make them generally binding (pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 and pc124-basic-safety-cao-binding-2024-02-21). The promotion allowance is a contribution by Constructiv, not by the employer, to the repayment of a mortgage, green or energy loan that a worker of the sector took out for the main residence (183495, art. 2, p-de4ebca0ce588c79459eff09). The deposit notice itself states neither this nor the royal decrees, which came later. Later amendments are unverified, except agreement 199090 mentioned below. Under art. 26 of the 1968 Act (p-a697d61c3b1144682431b98f) the clauses of a joint-committee agreement on individual employment relations also bind the other employers and workers in its scope, 15 days after the notice, unless the individual contract contains a contrary written clause; for these agreements that matters only apart from the general binding force.","The 2026 notice (cao-deposit-notice-2026-04-23) lists a further amendment of 174204 (agreement 199090, from 1 April 2026), made generally binding by royal decree of 3 September 2026 (Official Gazette of 28 September 2026, pc124-safety-cao-binding-2026-09-03); it adds a compulsory refresher of the basic safety training every 10 years. Verify the consolidated basic-safety-training obligations (who, which trainings, deadlines) from the agreement texts before any qualification feature.","No executable rule; empty collections do not imply absence."]}
```

## lk-f03b1fce-9a65-45ad-9750-6da2b02b4870

- inputSha256: `7476982605a2b3c068914ab95086bc29973f9f018022baeb45988befcb7b3565`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-08-17/p-f7d165ce44d538b48e9cf3da (context), cao-deposit-notice-2026-08-17/p-d7775e56fefc91e4569c3343 (cited), cao-deposit-notice-2026-08-17/p-bec96b88cca92a836bde5ec1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f03b1fce-9a65-45ad-9750-6da2b02b4870","kind":"reference","title":"PC 124 deposit notice identifies working-time reduction agreement 200903","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-08-17","passageId":"p-d7775e56fefc91e4569c3343","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 02/07/2026, neergelegd op 09/07/2026 en geregistreerd op 16/07/2026.\n- onderwerp : Arbeidsduurvermindering\n- geldigheidsduur : van 01/11/2026 tot 31/12/2028\n- registratienummer : 200903/CO/1240000."}],"actor":{"text":"PC 124 joint committee for the construction industry, as identified by the deposit notice.","evidenceIds":["e1"]},"action":{"text":"The Gazette notice identifies agreement 200903/CO/1240000 as concerning working-time reduction.","evidenceIds":["e1"]},"timing":[{"text":"The notice lists the validity period as 1 November 2026 through 31 December 2028.","evidenceIds":["e1"]}],"limitations":["Research package rq-5a16b5661c36c3121f7633fbfb34aa37. Gazette notice of 17 August 2026, NUMAC 2026202088. The notice records registration, subject and stated validity; it is not the text of the collective agreement.","The notice establishes no number of reduction days, holiday calendar or payment obligation. The agreement text is archived (pc124-cao-2026-07-02-rest-days, with erratum of 24 November 2026): 6 rest days in each of 2027 and 2028, on top of the rest days under art. 2 of royal decree no. 213 (art. 2, p-050ea9750804db43f089030d and p-765ef5c26c137eee7503429b), on fixed dates (arts. 3 and 6; for 2027 regime A or B by region, chosen by the undertaking in Brussels under art. 5 and open to a different choice elsewhere under art. 4). A daily flat-rate allowance is charged to Constructiv (art. 9, p-4ac674d93e127c7d50961746 and p-e2a944e169d37944f68e92c7); Constructiv recovers EUR 60 per compensated rest day from the employer or employers of a worker with at least 50 days of economic unemployment in the reference period (arts. 16 to 18, p-cbe1b8ae40c4ec86349a2d3b). No royal decree making 200903 generally binding was found in the archive.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41

- inputSha256: `1e137284f1327ff94e6f9824ea39ac0d36079617dd521900981b83fc9e061330`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-4eb1c4824bccd0468c942afe (context), annual-holidays-royal-decree-1967/p-fd9a290e39acb66cf66f57fe (cited), annual-holidays-royal-decree-1967/p-56987bf24b6df849c53404e2 (context), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (context), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (cited), holiday-royal-decree-2023-09-28/p-ccb139501b9d650fe25c7ac1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41","kind":"financial","title":"Royal decree 30 March 1967 art. 48: new employer pays a white-collar worker's holiday taken on a previous employer's certificate, deducting 90% of the gross daily wage, with December correction","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965"},{"id":"e8","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bfcf92a98e2e2a957f464807","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-fd9a290e39acb66cf66f57fe","quote":"De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag."}],"actor":{"text":"A white-collar worker taking holiday earned with a previous employer, and the employer employing them at that time.","evidenceIds":["e1","e2"]},"action":{"text":"The worker hands over the holiday certificates; the employer pays simple holiday pay with a flat deduction of 90% of the gross daily wage of the month of the holiday, and explains the calculation on request.","evidenceIds":["e1","e2","e5"]},"exceptions":[{"text":"The employer may instead apply an actual deduction per holiday day.","evidenceIds":["e4"]}],"timing":[{"text":"Corrections in December of the holiday year or at the earliest at the end of the contract, after which the employer informs the worker of the amount withheld or paid through the payslip; overpaid simple holiday pay is treated as a cash advance under the Wage Protection Act, art. 23.","evidenceIds":["e3","e6","e9"]}],"quantities":[{"text":"Flat deduction of 90% of the gross daily wage.","evidenceIds":["e2"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.","The present wording replaced the earlier art. 48 by art. 2 of the royal decree of 28 September 2023, in force 1 January 2023 (Justel annotation; amending decree archived as holiday-royal-decree-2023-09-28). Double holiday pay rules in the third paragraph and the cap in the fifth not summarised.","Art. 48 was not inserted in 2023: art. 2 of the archived amending decree of 28 September 2023 says the article 'wordt vervangen' (is replaced)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e8"],"note":"First day of holiday year 2024. The amending royal decree of 28 September 2023 has effect from 1 January 2023, but it applies for the first time to holiday year 2024 (holiday service year 2023). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### chamber-55-3697-016 p-a4638a866378b13ef3f9adb0 (context by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 18 Art. 18
L’article 17 s’applique aux heures prestées en tant que Artikel 17 is van toepassing op de uren die vanaf
travailleur occasionnel dans la fruiticulture ou la culture 1 januari 2024 als gelegenheidsarbeider in de fruit- of
maraîchère à partir du 1er janvier 2024. groenteteelt worden gepresteerd.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 11
Section 5 Afdeling 5
Bonus fiscal à l’emploi Fiscale werkbonus
```

### chamber-55-3697-016 p-803bbc421457dcbdf128890b (cited by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 19 Art. 19
À l’article 289ter/1 du Code des impôts sur les reve- In artikel 289ter/1 van Wetboek van de inkomstenbe-
nus 1992, inséré par la loi du 19 juin 2011 et modifié en lastingen 1992, ingevoegd bij de wet van 19 juni 2011 en
dernier lieu par la loi du 31 juillet 2023, les modifications laatstelijk gewijzigd bij de wet van 31 juli 2023, worden
suivantes sont apportées: de volgende wijzigingen aangebracht:
1° l’alinéa 2 est remplacé comme suit: 1° het tweede lid wordt als volgt vervangen:
“Le crédit d’impôt est égal à: “Het belastingkrediet is gelijk aan:
— 33,14 p.c. du montant du volet A de la réduction des — 33,14 pct. van het bedrag van het luik A van de
cotisations personnelles de sécurité sociale réellement vermindering van de persoonlijke bijdragen van sociale
accordée sur les rémunérations obtenues pendant la zekerheid op de tijdens het belastbaar tijdperk verkregen
période imposable, en application de l’article 2, § 1/1, de bezoldigingen die daadwerkelijk is verleend met toepas-
la loi du 20 décembre 1999 visant à octroyer un bonus sing van artikel 2, § 1/1, van de wet van 20 december
à l’emploi aux travailleurs salariés ayant un bas salaire 1999 tot toekenning van een werkbonus aan werknemers
et d’autres réductions des cotisations personnelles de met lage lonen en van andere verminderingen van de
sécurité sociale; et persoonlijke bijdragen van sociale zekerheid; en
— 52,54 p.c. du montant du volet B de la réduction des — 52,54 pct. van het bedrag van het luik B van de
cotisations personnelles de sécurité sociale réellement vermindering van de persoonlijke bijdragen van sociale
accordée sur les rémunérations obtenues pendant la zekerheid op de tijdens het belastbaar tijdperk verkre-
période imposable, en application de l’article 2, § 1/2 gen bezoldigingen die daadwerkelijk is verleend met
de la loi du 20 décembre 1999 précitée.”; toepassing van artikel 2, § 1/2 van de voormelde wet
```

### chamber-55-3697-016 p-02a0cc83cf995c19913263c8 (cited by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
van 20 december 1999.”;
2° à l’alinéa 3, le montant “570 euros” est remplacé 2° in het derde lid wordt het bedrag “570 euro” ver-
par le montant “710 euros”; vangen door het bedrag “710 euro”;
3° à l’alinéa 3, le montant “710 euros” est remplacé 3° in het derde lid wordt het bedrag “710 euro” ver-
par le montant “765 euros”. vangen door het bedrag “765 euro”.
```

### chamber-55-3697-016 p-475f543cfdeadc9f3dd32a78 (cited by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 20 Art. 20
L’article 19, 1°, est applicable aux réductions de coti- Artikel 19, 1°, is van toepassing op de verminderingen
sations personnelles de sécurité sociale accordées à van de persoonlijke bijdragen van sociale zekerheid die
partir du 1er avril 2024. vanaf 1 april 2024 worden verleend.
L’article 19, 2°, est applicable à partir de l’exercice Artikel 19, 2°, is van toepassing vanaf aanslagjaar 2025.
d’imposition 2025.
L’article 19, 3°, est applicable à partir de l’exercice Artikel 19, 3°, is van toepassing vanaf aanslagjaar 2026.
d’imposition 2026.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
12 DOC 55 3697/016
Section 6 Afdeling 6
CFC CFC
```

### chamber-55-3697-016 p-ad884f30c7ba28281867e4d3 (context by lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed)

```text
Art. 21 Art. 21
La présente section a pour objet de transposer les Deze afdeling heeft de omzetting tot doel van de ar-
articles 7 et 8 de la directive (UE) 2016/1164 du Conseil tikelen 7 en 8 van Richtlijn (EU) 2016/1164 van de Raad
du 12 juillet 2016 établissant des règles pour lutter contre van 12 juli 2016 tot vaststelling van regels ter bestrijding
les pratiques d’évasion fiscale qui ont une incidence van belastingontwijkingspraktijken welke rechtstreeks
directe sur le fonctionnement du marché intérieur. van invloed zijn op de werking van de interne markt.
```

### annual-holidays-laws-1971 p-fbf832bc071a218a617506dc (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822)

```text
Art. 17bis.[1 Per periode van drie maanden activiteit [2 gedurende de periode van begin of van hervatting van een activiteit]2, kan de werknemer aanspraak maken op een week aanvullende vakantie vanaf de laatste week van de betreffende periode van drie maanden. De werknemer heeft recht op een bedrag gelijk aan zijn normale loon tijdens deze week vakantie. Het vakantiegeld, toegekend aan het begin of bij de hervatting van de activiteit, wordt gefinancierd door een aftrek, uitgevoerd op het gedeelte van het wettelijk vakantiegeld dat niet overeenstemt met het normale loon voor de vakantiedagen. De Koning bepaalt wanneer de aftrek gebeurt, het bedrag en de duur ervan.
Hij bepaalt de voorwaarden en de toepassingsmodaliteiten van deze bepaling.]1
[2 Hij bepaalt wat moet worden verstaan onder 'begin van een activiteit' en 'hervatting van een activiteit'.]2
----------
(1)<Ingevoegd bij W 2012-03-29/01, art. 58, 030; Inwerkingtreding : 09-04-2012>
(2)<W 2014-04-25/77, art. 30, 032; Inwerkingtreding : 01-04-2012>
HOOFDSTUK IV- Financiering.
```

### annual-holidays-laws-1971 p-3d97215a073559b56563ca16 (cited by lk-17304a14-eb60-4553-a00a-3ab63deb3822)

```text
Art. 18.<W 2001-05-22/36, art. 7, 019; Inwerkingtreding : 01-01-2001> § 1. Het vakantiegeld wordt, onverminderd de bijzondere bijdragen die mochten voortvloeien uit de toepassing van de artikelen 6 en 14, gefinancierd door werkgeversbijdragen in het raam van de sociale zekerheid, behalve voor hoofdarbeiders (met uitzondering van de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken,) en voor zeevarende officieren en daarmede gelijkgestelde personen. <W 2002-12-24/31, art. 178, 023; Inwerkingtreding : 01-07-2003>
Onverminderd de toepassing van de artikelen 35 en 45 wordt het fonds gevormd met de bijdragen bepaald in het eerste lid, insgelijks gespijsd door de intresten van de met bijdragen gevormde kapitalen en de intekeningspremies en/of commissies, na aftrek van de beheerskosten van de Rijksdienst voor jaarlijkse vakantie en van de bijzondere vakantiefondsen als bepaald bij koninklijk besluit.
§ 2. Het in de § 1, tweede lid, bedoelde fonds wordt eveneens gespijsd door een tegemoetkoming van de Rijksdienst voor Arbeidsvoorziening of van het Ministerie van Sociale Zaken, Volksgezondheid en Leefmilieu, Bestuur van Maatschappelijke Integratie, teneinde bij te dragen tot de financiering van het vakantiegeld van bepaalde arbeiders, tewerkgesteld in een stelsel van activering van werkloosheidsuitkeringen, respectievelijk betaansminimum.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag en de wijze van betaling van deze tegemoetkoming.
§ 3. Het in de § 1, tweede lid, bedoelde fonds wordt eveneens gespijsd door een bijdrage van de Rijksdienst voor Arbeidsvoorziening, teneinde bij te dragen tot de financiering van het vakantiegeld van de arbeiders voor de gelijkgestelde dagen bedoeld bij artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
[3 Deze bijdrage bedraagt 10 %]3 van het bedrag van de werkloosheidsuitkeringen die door de Rijksdienst voor Arbeidsvoorziening betaald worden aan de werknemers van wie de arbeidsovereenkomst werd geschorst met toepassing van de artikelen 49, 50 of 51 van bovengenoemde wet van 3 juli 1978.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, de betalingsmodaliteiten van deze bijdragen.
[1 § 4. [2 Het fonds bedoeld in § 1 wordt eveneens gespijsd door de tegemoetkoming van de financiële middelen van het Globaal Beheer, bedoeld in artikel 22, § 2, a), van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, als bijzondere toewijzing ter compensatie van de verminderde driemaandelijkse vakantiebijdrage.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag en de wijze van betaling van deze tegemoetkoming.]2 ]1
----------
(1)<W 2013-12-26/08, art. 106, 031; Inwerkingtreding : 01-01-2014>
(2)<W 2015-04-23/01, art. 16, 033; Inwerkingtreding : 01-04-2015>
(3)<W 2026-02-11/05, art. 2, 036; Inwerkingtreding : 01-01-2026>
```

### annual-holidays-laws-1971 p-6ee590dbec949f5451d6fd3c (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822)

```text
Art. 19. <W. 13-5-1976, art. 1> § 1er. Het vakantiegeld voor gelijkgestelde dagen wordt gefinancierd :
1° door een fonds gestijfd door een inhouding op het brutobedrag van de vakantiegelden (...) die worden uitbetaald door de Rijksdienst voor jaarlijkse vakantie, de bijzondere vakantiefondsen of door de Compensatiedienst voor betaald verlof der zeelieden; de Koning stelt het bedrag van deze inhouding vast; <W 1999-05-03/32, art. 1, 017; Inwerkingtreding : 01-01-1999>
2° door het fonds bedoeld bij artikel 18.
(De bij het eerste lid, 1°, bedoelde inhouding is bestemd voor de financiering van de vakantiegelden voor (voor de gelijkgestelde dagen ingevolge staking en militieverplichtingen). <KB 2001-06-10/58, art. 17, 020; Inwerkingtreding : 01-01-2003>
De vakantiegelden voor de overige gelijkgestelde dagen worden gefinancierd uit het bij het eerste lid, 2°, bedoelde fonds.) <KB409 1986-04-18/35, art. 1, 004>
(De bijkomende uitgaven, die het gevolg zijn van de wijziging aangebracht in de berekeningswijze van het fictief loon voor gelijkgestelde dagen (voortvloeiend uit de interprofessionele akkoorden 1993-1994 en 1995-1996) zullen gedragen worden door de in het eerste lid, 1° en 2°, bedoelde fondsen, in evenredigheid met hun reserves op het einde van het vakantiedienstjaar.) <W 1993-06-10/32, art. 17, 009; Inwerkingtreding : 01-01-1993> <W 1995-04-03/35, art. 25, 010; Inwerkingtreding : 01-04-1995>
(Lid 5 opgeheven) <W 1999-01-25/32, art. 158, 014; Inwerkingtreding : 01-01-1999>
§ 2. Behalve wat de Compensatiedienst voor betaald verlof der zeelieden betreft maken de in § 1, eerste lid, 1°, bedoelde inhoudingen en de door de werkgevers in het raam van de sociale zekerheid overeenkomstig artikel 18 verschuldigde bijdragen respectievelijk het voorwerp uit van een nationale verevening door toedoen van de Rijksdienst voor jaarlijkse vakantie die van elke der voornoemde inkomsten afzonderlijk boekhoudt.
De Rijksdienst houdt tevens afzonderlijk boek van de vakantiegelden voor gelijkgestelde dagen naargelang het gaat om degene die gefinancierd worden door het in § 1, eerste lid, 1° of 2°, bedoelde fonds.
§ 3. Tot dekking van de uitgaven verbonden aan het in aanmerking nemenn gelijkgestelde dagen, bedoeld bij § 1, derde lid, kan de Koning bij een in Ministerraad overlegd besluit :
(1° de bijdrage voor de jaarlijkse vakantie, vastgesteld bij de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, wijzigen; in dat geval past Hij de nog van kracht zijnde bepalingen van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, betreffende deze bijdrage, aan;) <W 1999-03-26/30, art. 116, 015; Inwerkingtreding : 01-01-1999>
2° de bijdrage voor de jaarlijkse vakantie, vastgesteld bij de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij wijzigen.
```

### annual-holidays-laws-1971 p-f74582756d59661f5b26cf04 (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822)

```text
Art. 20. Op voorstel van het betrokken paritair orgaan en na raadpleging van de Nationale Arbeidsraad, kan de Koning aan sommige nijverheidstakken afwijkingen toestaan van de bepalingen van artikel 19.
```

### annual-holidays-laws-1971 p-d156190044495989f6b7546f (cited by lk-17304a14-eb60-4553-a00a-3ab63deb3822)

```text
Art. 21. Voor de hoofdarbeiders (, met uitzondering van de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken,) en voor de zeevarende officieren en daarmede gelijkgestelde personen is de financiering van het vakantiegeld met betrekking tot de gelijkgestelde inactiviteitsdagen ten laste van de werkgever bij wie de belanghebbende werkzaam is op het tijdstip van de gebeurtenis welke de inactiviteit ten gevolge heeft. <W 2002-12-24/31, art. 179, 023; Inwerkingtreding : 01-07-2003>
```

### annual-holidays-laws-1971 p-0cdeada9c0b69d8bc7c95f07 (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822)

```text
Art. 22. (Opgeheven) <W 2001-05-22/36, art. 18, 019; Inwerkingtreding : 01-01-2001>
```

### annual-holidays-laws-1971 p-79149387101701d4544feb11 (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 2bis. <ingevoegd bij KB 2001-06-10/58, art. 11; Inwerkingtreding : 01-01-2003> Voor de toepassing van deze gecoördineerde wetten en de uitvoeringsbesluiten ervan gelden de definities van de arbeidstijdgegevens zoals vastgesteld bij koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
```

### annual-holidays-laws-1971 p-f1fa640e9528b2542b5f049e (cited by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 2ter. [1 Voor de toepassing van deze wet wordt de flexi-jobwerknemer als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 21, 034; Inwerkingtreding : 01-12-2015>
HOOFDSTUK II_ Duur en tijdstip van de vakantie.
```

### annual-holidays-laws-1971 p-cb49f6570902d07fba1f17bf (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 3. De duur van de vakantie wordt bepaald per vakantiedienstjaar op basis van de duur van de in de loop van dit dienstjaar verrichte prestaties. De Koning mag nochtans voor sommige bedrijfstakken of voor sommige categorieën werknemers waarop deze berekeningsbasis van de duur van de vakantie niet toepasselijk is, de berekening toelaten volgens het tijdens het vakantiedienstjaar verdiende loon.
De vakantieduur moet ten minste (vierentwintig) dagen bedragen voor twaalf maanden arbeid, met inbegrip van de inactiviteitsdagen die bij koninklijk besluit met (de dagen normale werkelijke arbeid) zijn gelijkgesteld. Wordt als dienstjaar beschouwd voor de berekening van deze duur het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient toegekend. <W. 28-3-1975, art. 1> <KB 2001-06-10/58, art. 12, 020; Inwerkingtreding : 01-01-2003>
(Ten aanzien van de werknemers die zijn overgegaan van het stelsel van deeltijdse arbeid naar dat van voltijdse of omgekeerd, kan de Koning, in de gevallen en voorwaarden die Hij bepaalt, vaststellen in welke mate deze overgang een weerslag heeft op de berekeningswijze van de duurtijd van de vakantie.)<KB4 1982-02-15/02,art. 2, 003> (Nota : artikel 3 van KB4 1982-02-15/02 bepaalt : "Dit besluit is van toepassing op de vakanties die moeten genomen worden vanaf 1983")
```

### flexi-job-act-2015-11-16 p-f6d788e72396472b37b7e3fc (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
(2)<W 2022-04-01/09, art. 2, 009; Inwerkingtreding : 07-05-2022>
(3)<W 2023-12-22/06, art. 183, 014; Inwerkingtreding : 01-01-2024>
(4)<W 2026-06-28/03, art. 6, 019; Inwerkingtreding : 01-07-2026>
```

### flexi-job-act-2015-11-16 p-f8eae5c28d960c8654cbb1c3 (cited by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 5.§ 1. [6 Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2.
In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld. Het aanvangsindexcijfer is dat van de maand van inwerkingtreding van deze bepaling]6.
§ 2. [4 Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst.
Voor de flexi-jobwerknemers die niet onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is.
Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimum maandinkomen.
In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal [5 11,19]5 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302). [6 Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de voormelde wet van 2 augustus 1971. Het aanvangsindexcijfer is dat van de maand januari 2024]6.]4
§ 3. Het flexivakantiegeld als bedoeld in artikel 3, 6°, bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2°, en dient samen met het flexiloon te worden uitbetaald aan de werknemer.
----------
(1)<W 2015-12-26/03, art. 91, 002; Inwerkingtreding : 01-12-2015>
(2)<W 2022-12-26/01, art. 147, 011; Inwerkingtreding : 01-01-2023>
(3)<W 2023-10-16/03, art. 17, 013; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-22/06, art. 184, 014; Inwerkingtreding : 01-01-2024>
(5)<W 2024-03-21/22, art. 31, 015; Inwerkingtreding : 01-01-2024>
(6)<W 2026-06-28/03, art. 7, 019; Inwerkingtreding : 01-07-2026>
Afdeling 2/1. [1 - Toezicht van het toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 148, 011; Inwerkingtreding : 01-01-2023>
```

### flexi-job-act-2015-11-16 p-e120ea10299a8aedf7039e1f (context by lk-17304a14-eb60-4553-a00a-3ab63deb3822, lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 5/1. [1 De Rijksdienst voor Sociale Zekerheid controleert of de werknemer, aangeworven in het kader van een flexi-job, niet wordt aangeworven bij een werkgever of voor functies die vallen buiten het toepassingsgebied zoals bepaald in artikel 2.
Daartoe kan de Rijksdienst voor Sociale Zekerheid de databanken raadplegen van de werknemers die een artistieke, artistiek-technische of artistiek-ondersteunende functie uitoefenen of een activiteit die onder het materiële toepassingsgebied van de gecoördineerde wet van 10 mei 2015 betreffende de uitoefening van de gezondheidszorgberoepen valt.
De Rijksdienst voor Sociale Zekerheid verwerkt de volgende persoonsgegevens en categorieën van persoonsgegevens van de werknemer:
- de naam;
- de voornaam;
- het geslacht;
- de geboortedatum;
- de taal;
- het identificatienummer van de sociale zekerheid INSZ (rijksregisternummer of nummer in het BIS-register);
- het adres;
- het e-mailadres;
- het telefoonnummer;
- de categorieën van gegevens betreffende de uitgevoerde activiteit binnen het paritair comité voor het vermakelijkheidsbedrijf (PC 304) of het paritair comité voor gezondheidsinrichtingen en diensten (PC 330) en van de publieke zorgsector.
De verwerking van deze gegevens is noodzakelijk voor de adequate uitoefening van de wettelijke opdrachten van de Rijksdienst van Sociale Zekerheid.
Deze persoonsgegevens evenals de categorieën van persoonsgegevens worden bewaard gedurende een periode die niet langer is dan de verjaringstermijn voor de erkenning van de rechten van de flexi-jobwerknemer of voor de vorderingen tot terugvordering van onverschuldigde betalingen.
De in het derde lid vermelde persoonsgegevens en categorieën van persoonsgegevens worden geschrapt na het verstrijken van de verjaringstermijn, bedoeld in het vijfde lid.
De Rijksdienst voor Sociale Zekerheid is verantwoordelijk voor de naleving van het in artikel 2 bepaalde materiële toepassingsgebied.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 149, 011; Inwerkingtreding : 01-01-2023>
Afdeling 3. - Wijzigingen inzake het arbeidsrecht [1 betreffende de uitoefening van een flexi-job]1
```

### cao-deposit-notice-2026-04-23 p-c4ed2da57cb0153f1f146da6 (cited by lk-1b7354a2-db77-4b8c-ab44-2eb0514bba00, lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
- registratienummer : 199087/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- Studenten en arbeiders tewerkgesteld in het kader van een flexi-jobarbeidsovereenkomst
- onderwerp : Toekenning van maaltijdcheques en opheffing van de sectorale ecocheques
- opheffing van overeenkomst nummer 181687 van 26/06/2023
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199088/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 juni 2014 betreffende de sectorale loonschalen
- wijziging van overeenkomst nummer 123027 van 12/06/2014
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199089/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 mei 2022 over de basisveiligheidsopleidingen
- wijziging van overeenkomst nummer 174204 van 12/05/2022
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### cao-deposit-notice-2026-04-23 p-6d2c84fc3e7501fffe8a074b (cited by lk-1b7354a2-db77-4b8c-ab44-2eb0514bba00, lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
- registratienummer : 199090/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Ondernemingen die stortklaar beton produceren en/of leveren
- onderwerp : Wijziging van de cao van 22 juni 2006 tot uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorteren onder het PC voor het bouwbedrijf
- wijziging van overeenkomst nummer 080435 van 22/06/2006
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199091/CO/1240000.
PARITAIR COMITE VOOR HET DRUKKERIJ-, GRAFISCHE KUNST- EN DAGBLADBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- ondernemingen die onder de toepassing vallen van de cao van 18/10/2007 (ondernemingen van de dagbladpers)
- onderwerp : Tijdskrediet voor zorgmotieven
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2026 tot 31/12/2026, met opzeggingsbeding
- registratienummer : 199092/CO/1300000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : anciënniteitsverlof
```

### cao-deposit-notice-2026-04-23 p-304f2149250b39257009546a (context by lk-1b7354a2-db77-4b8c-ab44-2eb0514bba00, lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199093/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Vorming van de syndicale mandatarissen
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199094/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Arbeidsduur en arbeidsregelingen
- wijziging van overeenkomst nummer 094391 van 15/06/2009
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 199095/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Vervoer tussen woonplaats en werkplaats
- wijziging van overeenkomst nummer 186595 van 13/02/2024
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 199096/CO/3330000.
PARITAIR COMITE VOOR DE BEDIENDEN VAN HET KLEDING- EN CONFECTIEBEDRIJF
```

### brussels-air-climate-energy-code-2013 p-268e4e7c606331d718fdd231 (context by lk-2c4fa429-644c-4c9a-b6f1-ab4a39aa997e)

```text
Art. 2.3.21. Het bedrijfsvervoerplan heeft tot doel een langetermijnstrategie te creëren binnen de bedrijven door een reeks concrete maatregelen geleidelijk in te voeren om een juist evenwicht te garanderen tussen het algemene mobiliteitsbelang, de kwaliteit van het leefmilieu waaronder de luchtkwaliteit en de sociaal-economische belangen van de bedrijven. Het bedrijf zal doelstellingen bepalen voor een verdeling van de vervoerswijzen.
Het plan wil de verplaatsingsgewoontes van de werknemers en de bezoekers van het bedrijf veranderen ten gunste van vervoerswijzen die aansluiten bij een duurzaam mobiliteitsbeheer en die milieuvriendelijk zijn.
```

### brussels-air-climate-energy-code-2013 p-1588274c9dfc7eaff091b962 (cited by lk-2c4fa429-644c-4c9a-b6f1-ab4a39aa997e)

```text
Art. 2.3.22.§ 1. Deze afdeling is van toepassing op het bedrijf dat meer dan honderd werknemers op een zelfde site tewerkstelt.
§ 2. Het gemiddeld aantal tewerkgestelde werknemers waarmee rekening moet worden gehouden voor de toepassing van deze afdeling wordt op dezelfde wijze berekend als die welke wordt gebruikt voor het verzamelen van de gegevens betreffende het woon-werkverkeer van de werknemers door de federale overheid.
§ 3. Indien op eenzelfde site meerdere bedrijven gevestigd zijn die elk meer dan honderd werknemers tewerkstellen, dan kunnen zij een gemeenschappelijk vervoerplan opstellen.
§ 4. Indien in eenzelfde gebouw meerdere bedrijven gevestigd zijn die elk minder dan honderd werknemers, maar samen meer dan honderd werknemers tewerkstellen, dan kunnen zij een gemeenschappelijk vervoerplan opstellen.
[1 § 5. De scholen die naar behoren hebben voldaan aan de verplichtingen van het schoolvervoerplan in de betekenis van de artikelen 2.3.4 tot 2.3.20, zijn vrijgesteld van de verplichting om een bedrijfsvervoerplan op te stellen.]1
----------
(1)<ORD 2018-07-23/10, art. 19, 007; Inwerkingtreding : 01-11-2018>
```

### brussels-air-climate-energy-code-2013 p-bab55cdd9b7b09caa372ba17 (cited by lk-2c4fa429-644c-4c9a-b6f1-ab4a39aa997e)

```text
Art. 2.3.23.§ 1. Het bedrijf maakt een diagnose die het volgende omvat :
1° de inventaris en de analyse van de verplaatsingen van de werknemers, zowel hun woon-werkverplaatsingen als hun beroepsverplaatsingen en van de goederen die door de werking van het bedrijf gegenereerd worden, alsook een schatting van het aantal bezoekers;
2° het aantal bezoldigde werknemers die onder het gezag staan van een andere persoon dan het bedrijf of van zelfstandigen die werken uitvoeren voor en diensten of goederen leveren aan het bedrijf, voor zover zij meer dan tien dagen per maand op de site aanwezig zijn;
3° de gegevens met aanduiding van de gemeente waar de werknemers bedoeld in punt 1° wonen, alsook hun vervoermiddel;
4° de werkroosters van de in punt 1° bedoelde werknemers;
5° de analyse van het wagenpark van het bedrijf : dienstwagens, bedrijfswagens, bestelwagens, vrachtwagens en al dan niet gemotoriseerde tweewielers;
6° de analyse van het parkeeraanbod in en in de omgeving van het bedrijf;
7° de analyse van de bereikbaarheid van het bedrijf met het openbaar vervoer, te voet, per fiets en met de wagen;
8° de beschrijving van de reeds door het bedrijf ondernomen acties om de mobiliteit en de bereikbaarheid van het bedrijf te verbeteren;
9° de lijst van bedrijven op eenzelfde of nabijgelegen site, waarmee een gemeenschappelijk vervoerplan of gemeenschappelijke acties voordelen zouden kunnen opleveren;
10° de analyse van de in de voorgaande punten bedoelde inlichtingen.
De Regering kan beslissen om de gevraagde informatie in de diagnose uit te breiden indien dit nodig zou zijn voor de uitvoering van het actieplan.
§ 2. Het bedrijf stelt deze diagnose op aan de hand van een formulier dat het invult en verstuurt naar [1 Leefmilieu Brussel]1.
Wanneer [1 Leefmilieu Brussel]1 oordeelt dat de diagnose onvolledig is, vraagt het aan het bedrijf om ze aan te vullen.
Het bedrijf verstuurt de bijkomende informatie naar [1 Leefmilieu Brussel]1 binnen een door de Regering vastgelegde termijn.
De volledige diagnose wordt dan door [1 Leefmilieu Brussel]1 bezorgd aan het Bestuur.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
```

### brussels-air-climate-energy-code-2013 p-a39805c3a99a35483090cead (context by lk-2c4fa429-644c-4c9a-b6f1-ab4a39aa997e)

```text
Art. 2.3.24.§ 1. Op basis van de diagnose bedoeld in artikel 2.3.23, maakt het bedrijf een actieplan op.
Het actieplan bevat de volgende verplichte acties :
1° de doelstellingen inzake de verdeling van de vervoerswijzen die overeenstemmen met een raming van de impact van het bedrijfsactieplan op het gewijzigde gedrag van de werknemers voor hun verplaatsingen;
2° de aanstelling van een contactpersoon binnen het bedrijf, van wie de identiteit aan de werknemers wordt bekendgemaakt;
3° de informatie en communicatie over het volledige bedrijfsvervoerplan aan de werknemers en hun vakbondsafgevaardigden;
4° de terbeschikkingstelling van een bereikbaarheidsplan van de site aan de werknemers en bezoekers van het bedrijf;
5° de terbeschikkingstelling van een fietsenstalling aan de werknemers van het bedrijf; de Regering kan de kenmerken van de fietsenstalling bepalen;
6° de specifieke en operationele acties om een vervuilingspiek aan te pakken en de toepassing van de dringende maatregelen te garanderen om luchtvervuilingspieken te voorkomen;
7° andere acties die overeenstemmen met alle middelen die het bedrijf wil inzetten om de in artikel 2.3.21 bedoelde doelstellingen te bereiken.
De Regering kan andere verplichte acties bepalen die tegemoetkomen aan de in artikel 2.3.21 bedoelde doelstellingen.
§ 2. Het bedrijf stelt het actieplan op aan de hand van een formulier dat het invult. Het ingevulde formulier wordt aan [1 Leefmilieu Brussel]1 bezorgd binnen de door de Regering voorgeschreven termijn. Op basis van dit formulier, beslist [1 Leefmilieu Brussel]1 om een audit uit te voeren.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
```

### brussels-air-climate-energy-code-2013 p-74e31cb2e473c6167c8e9559 (cited by lk-2c4fa429-644c-4c9a-b6f1-ab4a39aa997e)

```text
Art. 2.3.25.§ 1. De contactpersoon stuurt het bedrijfsvervoerplan naar [1 Leefmilieu Brussel]1.
[2 Voorafgaand aan de verzending, wordt het bedrijfsvervoerplan voor advies voorgelegd aan:
1° de ondernemingsraad, of bij ontstentenis daarvan, de vakbondsafvaardiging overeenkomstig artikel 15, a) van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven;
2° het bevoegde overlegcomité, binnen de overheidsdiensten waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel van toepassing is, of aan het bevoegde overlegorgaan binnen de besturen, diensten en instellingen waarop deze laatste wet niet van toepassing is.]2
§ 2. Indien [1 Leefmilieu Brussel]1 oordeelt dat het bedrijfsvervoerplan onvolledig is, dan wordt aan de contactpersoon gevraagd om het te laten aanvullen door het bedrijf.
De contactpersoon stuurt de aanvulling op het bedrijfsvervoerplan naar [1 Leefmilieu Brussel]1.
[1 Leefmilieu Brussel]1 stuurt het aangevulde plan naar het Bestuur.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 46, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-f60d37d51281f983ec1ccac5 (context by lk-2c4fa429-644c-4c9a-b6f1-ab4a39aa997e)

```text
Art. 2.3.26. Het bedrijf implementeert op zijn minst de verplichte acties bedoeld in artikel 2.3.24.
```

### brussels-air-climate-energy-code-2013-fr p-67b274a79659e7259c2a3d43 (context by lk-2c4fa429-644c-4c9a-b6f1-ab4a39aa997e)

```text
Art. 2.3.22.§ 1er. La présente section est applicable à l'entreprise occupant plus de cent travailleurs sur un même site.
§ 2. La moyenne des travailleurs occupés, à prendre en compte pour l'application de la présente section, est calculée de la même manière que celle adoptée pour la collecte, par l'autorité fédérale, de données concernant les déplacements des travailleurs entre leur domicile et leur lieu de travail.
§ 3. Si plusieurs entreprises, occupant chacune plus de cent travailleurs, sont établies sur un même site, elles peuvent établir un plan de déplacements commun.
§ 4. Si plusieurs entreprises occupent chacune moins de cent travailleurs mais ensemble plus de cent travailleurs dans un même bâtiment, elles peuvent établir un plan de déplacements commun.
[1 § 5. Les écoles ayant dûment satisfait aux obligations du plan de déplacements scolaires au sens des articles 2.3.4 à 2.3.20 sont dispensées de l'obligation de réaliser un plan de déplacements d'entreprise.]1
----------
(1)<ORD 2018-07-23/10, art. 19, 007; En vigueur : 01-11-2018>
```

### brussels-air-climate-energy-code-2013-fr p-d2876293bbfec0f391d8ee2a (cited by lk-2c4fa429-644c-4c9a-b6f1-ab4a39aa997e)

```text
Art. 2.3.23.§ 1er. L'entreprise établit un diagnostic qui contient :
1° l'inventaire et l'analyse des déplacements des travailleurs, tant dans leurs déplacements domicile-travail que professionnels, et des biens générés par le fonctionnement de l'entreprise ainsi qu'une estimation du nombre de visiteurs;
2° le nombre de travailleurs salariés placés sous l'autorité d'une autre personne que l'entreprise ou de travailleurs indépendants, exécutant des travaux, prestant des services ou fournissant des biens à l'entreprise, pour autant que ceux-ci soient présents sur le site plus de dix jours par mois;
3° l'établissement des données de localisation de la commune d'origine des travailleurs visés au 1°, liées à leur mode de déplacement;
4° les horaires de travail des travailleurs visés au 1° ;
5° l'analyse du parc automobile de l'entreprise : voitures de service, de société, camionnettes, camions et véhicules deux-roues motorisés ou non;
6° l'analyse du stationnement dans et aux abords de l'entreprise;
7° l'analyse de l'accessibilité de l'entreprise en transports en commun, à pied, à vélo et en voiture;
8° la description des actions déjà menées par l'entreprise pour améliorer la mobilité et l'accessibilité de l'entreprise;
9° la liste des entreprises présentes sur le même site ou à proximité, avec lesquelles il serait avantageux d'établir un plan de déplacements commun ou des actions communes;
10° l'analyse des informations visées aux points précédents.
Le Gouvernement peut décider d'étendre les informations demandées dans le diagnostic si cela s'avère nécessaire à la mise en oeuvre du plan d'action.
§ 2. L'entreprise établit ce diagnostic au moyen d'un formulaire qu'elle remplit et envoie à [1 Bruxelles Environnement]1.
Lorsque [1 Bruxelles Environnement]1 estime que le diagnostic est incomplet, il demande à l'entreprise de le compléter.
L'entreprise envoie à [1 Bruxelles Environnement]1 les compléments dans un délai déterminé par le Gouvernement.
Le diagnostic complet est adressé par [1 Bruxelles Environnement]1 à l'Administration.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; En vigueur : 24-05-2018>
```

### brussels-air-climate-energy-code-2013-fr p-a77c94a8b4c2384eca80ac42 (context by lk-2c4fa429-644c-4c9a-b6f1-ab4a39aa997e)

```text
Art. 2.3.24.§ 1er. Sur la base du diagnostic visé à l'article 2.3.23, l'entreprise établit un plan d'actions.
Celui-ci contient les actions obligatoires suivantes :
1° les objectifs relatifs à la répartition modale qui correspondent à une estimation de l'impact du plan d'actions de l'entreprise sur le changement de comportement des travailleurs en matière de déplacements;
2° la désignation d'une personne de contact au sein de l'entreprise, dont l'identité est portée à la connaissance des travailleurs;
3° l'information et la communication à propos de l'ensemble du plan de déplacements d'entreprise, auprès des travailleurs et de leurs représentants syndicaux;
4° la mise à disposition des travailleurs et des visiteurs de l'entreprise d'un plan d'accès du site;
5° la mise à disposition des travailleurs de l'entreprise d'un parking vélos; le Gouvernement peut déterminer les caractéristiques du parking vélos;
6° les actions spécifiques et opérationnelles pour faire face à une situation de pic de pollution et garantissant l'application des mesures d'urgence en vue de prévenir les pics de pollution atmosphérique;
7° d'autres actions qui correspondent à l'ensemble des moyens que l'entreprise décide de mettre en oeuvre pour atteindre les objectifs visés à l'article 2.3.21.
Le Gouvernement peut définir d'autres actions obligatoires rencontrant les objectifs visés à l'article 2.3.21.
§ 2. L'entreprise établit le plan d'actions au moyen d'un formulaire qu'elle remplit. Le formulaire complété est adressé à [1 Bruxelles Environnement]1 dans un délai fixé par le Gouvernement. C'est sur la base de ce formulaire que [1 Bruxelles Environnement]1 décide d'effectuer un audit.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; En vigueur : 24-05-2018>
```

### annual-holidays-laws-1971 p-936e0c5bb5e3dd7f9fde7d2c (context by lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 8. De algemene toepassingsmodaliteiten van bovenstaande bepalingen worden bij koninklijk besluit bepaald.
De Koning kan de beslissingen algemeen verbindend verklaren die door een paritair orgaan getroffen zijn en waarbij worden aangenomen hetzij modaliteiten voor de verdeling van de vakantie hetzij een periode of data van de vakantie die afwijken van deze, op grond van voorgaand lid, vastgesteld.
HOOFDSTUK III- Vakantiegeld.
```

### annual-holidays-laws-1971 p-567b0b5bb6ff7c0d176ee65a (cited by lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 9.[1 § 1.]1 (Het bedrag van het vakantiegeld wordt door de Koning vastgelegd, na advies van de Nationale Arbeidsraad en van het bevoegde Beheerscomité, onder de vorm van een percentage van de bezoldigingen van het vakantiedienstjaar, die als basis gediend hebben voor de berekening van de verschuldigde bijdrage voor de samenstelling van bedoeld vakantiegeld, eventueel vermeerderd door een fictieve bezoldiging voor de inactiviteitsdagen die met (dagen normale werkelijke arbeid) gelijkgesteld zijn.) <W 2001-05-22/36, art. 5, 019; Inwerkingtreding : 01-01-2001> <KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>
Voor de hoofdarbeiders, (met uitzondering van de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken,) de zeevarende officieren en daarmede gelijkgestelde personen (...), mag de Koning in de door Hem bepaalde gevallen en onder de door Hem vastgestelde voorwaarden een andere basis of wijze van berekening voorschrijven dan deze welke bepaald zijn bij het vorig lid. <W 2001-05-22/36, art. 5, 019; Inwerkingtreding : 01-01-2001> <W 2002-12-24/31, art. 176, 023; Inwerkingtreding : 01-07-2003>
De rechthebbenden van een overleden (hoofdarbeider) (,behalve wanneer het gaat om een persoon onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hem geleverde artistieke prestaties en/of de door hem geproduceerde artistieke werken,) kunnen onmiddellijk betaling vragen van elk vakantiegeld verworven gedurende het lopend dienstjaar en van dat verworven gedurende het verlopen dienstjaar, indien ze hem nog niet werden uitbetaald. <W 1998-02-22/43, art. 187, 013; Inwerkingtreding : 13-03-1998> <W 2002-12-24/31, art. 176, 023; Inwerkingtreding : 01-07-2003>
[1 § 2. In afwijking van § 1, wordt het vakantiegeld van de gelegenheidsarbeiders, in de zin van artikel 31ter, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot her-ziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, van de werkgevers die onder het paritair comité voor het hotelbedrijf ressorteren of die onder het paritair comité voor de uitzendarbeid ressorteren, wanneer de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf, berekend overeenkomstig artikel 41bis van het voornoemd koninklijk besluit van 28 november 1969 [2 en wordt het flexivakantiegeld als bedoeld in artikel 3, 6°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, bepaald overeenkomstig artikel 5, § 3, van dezelfde wet]2.]1
----------
(1)<W 2014-04-25/77, art. 33, 032; Inwerkingtreding : 01-10-2013>
(2)<W 2015-11-16/05, art. 22, 034; Inwerkingtreding : 01-12-2015>
```

### annual-holidays-laws-1971 p-6d0d6f6dd9798d7c19cdc3a6 (context by lk-3c4cda48-264d-4540-9200-07570b9f7052)

```text
Art. 9bis. <W 2002-12-24/31, art. 169, 023; Inwerkingtreding : 10-01-2003> De Koning bepaalt de personen aan wie het vakantiegeld van een overleden arbeider of leerling-arbeider wordt uitbetaald, de volgorde waarin die personen dat voordeel kunnen genieten, alsmede de na te leven vormvereisten voor het verkrijgen van kwestieuze betaling en de termijn waarin de eventuele aanvraag moet worden ingediend.
```

### chamber-55-3697-016 p-e7f5ea724aa03a6d17323d7a (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
comme suit:
“Les personnes qui ont occupé les 4/5es d’un emploi “Personen die in T-3 4/5de van een voltijdse job van
à temps plein en T-3 d’une personne de référence du een referentiepersoon van de sector waarin de 4/5de te-
secteur dans lequel sont effectués les 4/5es de l’emploi werkstelling wordt gepresteerd werkten en in T-4 voltijds
et ont travaillé à temps plein en T-4 ne peuvent pas werkten, kunnen geen flexi-job uitoefenen in T en T+1.”.
exercer un flexi-job en T et T+1.”.
```

### chamber-55-3697-016 p-a0846ef8020a4e561844be32 (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 184 (ancien art. 181) Art. 184 (vroeger art. 181)
À l’article 5 de la même loi, modifié en dernier lieu par In artikel 5 van dezelfde wet, laatstelijk gewijzigd
la loi du 16 octobre 2023, les modifications suivantes bij de wet van 16 oktober 2023, worden de volgende
sont apportées: wijzigingen aangebracht:
1° le paragraphe 1er est complété par la phrase suivante: 1° paragraaf 1 wordt aangevuld met de volgende zin:
“Il ne peut excéder 150 pourcents du salaire minimum “Het mag niet meer bedragen dan 150 procent van
de base visé au paragraphe 2, sauf si un plafond différent het minimale basisloon zoals bepaald in paragraaf 2,
est fixé par une convention collective de travail rendue tenzij een ander maximum is vastgesteld bij een door
obligatoire par le Roi.”; de Koning algemeen verbindend verklaarde collectieve
arbeidsovereenkomst.”;
2° le paragraphe 2 est remplacé par ce qui suit: 2° paragraaf 2 wordt vervangen als volgt:
“§ 2. Le salaire de base visé à l’article 3, 2°, est au “§ 2. Het basisloon als bedoeld in artikel 3, 2°, is
moins égal au salaire horaire déterminé sur base du minimaal gelijk aan het uurloon bepaald op basis van
salaire barémique applicable à la fonction exercée par le het baremieke loon dat geldt voor de door de flexi-
travailleur exerçant un flexi-job et fixé par une convention jobwerknemer uitgeoefende functie en dat is bepaald
collective de travail. door een collectieve arbeidsovereenkomst.
Pour les travailleurs exerçant un flexi-job qui ne sont Voor de flexi-jobwerknemers die niet onderworpen zijn
pas soumis à la loi du 5 décembre 1968 sur les conven- aan de wet van 5 december 1968 betreffende de col-
tions collectives de travail et les commissions paritaires, lectieve arbeidsovereenkomsten en de paritaire comités
le salaire de base est au moins égal au salaire horaire is het basisloon minimaal gelijk aan het uurloon bepaald
```

### chamber-55-3697-016 p-23dac052335ede67c085d41b (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
déterminé sur base du salaire barémique applicable à op basis van het baremieke loon dat geldt voor de door
la fonction exercée par le travailleur, conformément aux de werknemer uitgeoefende functie overeenkomstig
règles du statut légal qui lui sont applicables. de rechtspositieregeling die op hem van toepassing is.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
126 DOC 55 3697/016
Pour les travailleurs exerçant un flexi-job pour lesquels Voor de flexi-jobwerknemers waarvoor geen baremiek
aucun salaire barémique n’a été établi, le salaire de loon is vastgesteld, is het basisloon minimaal gelijk aan
base est au moins égal au salaire horaire déterminé sur het uurloon bepaald op basis van het gewaarborgd
la base du revenu minimum mensuel moyen garanti tel gemiddeld minimum maandinkomen zoals bepaald in
que prévu par la convention collective de travail n° 43 de collectieve arbeidsovereenkomst nr. 43 van 2 mei
du 2 mai 1988 relative à la garantie d’un revenu minimum 1988 betreffende de waarborg van een gemiddeld
mensuel moyen. minimum maandinkomen.
Par dérogation à l’alinéa 1er, le salaire de base visé In afwijking van het eerste lid bedraagt het basisloon
à l’article 3, 2°, s’élève au minimum à 10,97 euros par als bedoeld in artikel 3, 2°, minimaal 10,97 euro per uur
heure pour les activités exercées au sein de la com- voor activiteiten uitgevoerd binnen het paritair comité
mission paritaire de l’industrie hôtelière (CP 302). Ce voor het hotelbedrijf (PC 302). Dit minimaal bedrag
montant minimum est adapté à l’indice des prix à la wordt aangepast aan het indexcijfer der consumptie-
consommation, conformément aux dispositions de la prijzen, overeenkomstig de bepalingen van de wet van
loi du 2 août 1971 organisant un régime de liaison à 2 augustus 1971 houdende inrichting van een stelsel
l’indice des prix à la consommation, des traitements, waarbij de wedden, lonen, pensioenen, toelagen en
```

### chamber-55-3697-016 p-8b7bcf3d62f8ae60c4ff1c70 (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
salaires, pensions, allocations et subventions à charge tegemoetkomingen ten laste van de Openbare Schatkist,
du trésor public, de certaines prestations sociales, des sommige sociale uitkeringen, de bezoldigingsgrenzen
limites de rémunération à prendre en considération pour waarmede rekening dient gehouden bij de berekening
le calcul de certaines cotisations de sécurité sociale van sommige bijdragen van de sociale zekerheid der
des travailleurs, ainsi que des obligations imposées en arbeiders, alsmede de verplichtingen op sociaal gebied
matière sociale aux travailleurs indépendants.”. opgelegd aan de zelfstandigen, aan het indexcijfer van
de consumptieprijzen worden gekoppeld.”.
```

### chamber-55-3697-016 p-451c348a1f7073d375a8f6b1 (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 185 (ancien art. 182) Art. 185 (vroeger art. 182)
Dans le chapitre 2 de la même loi, il est inséré une In hoofdstuk 2 van dezelfde wet wordt een afdeling 3/1
section 3/1 intitulée “Concertation sur l’application des ingevoegd, luidende “Overleg over de toepassing van
flexi-jobs”. de flexi-jobs”.
```

### chamber-55-3697-016 p-5082c6731aa72a61a5334151 (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 193 (ancien art. 190) Art. 193 (vroeger art. 190)
En 2024, une autorisation (ou exclusion) totale ou Voor het jaar 2024 is een gehele of gedeeltelijke toela-
partielle des secteurs est possible sur base trimestrielle. ting (of uitsluiting) van sectoren mogelijk op kwartaalbasis.
Section 8 Afdeling 8
Entrée en vigueur Inwerkingtreding
```

### chamber-55-3697-016 p-004840144c13de2c4bedc28a (cited by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 194 (ancien art. 191) Art. 194 (vroeger art. 191)
Ce chapitre entre en vigueur le 1er janvier 2024. Dit hoofdstuk treedt in werking op 1 januari 2024.
TITRE 11 TITEL 11
Justice Justitie
CHAPITRE UNIQUE ENIG HOOFDSTUK
Modification de la loi du 3 avril 1953 Wijziging van de wet van 3 april 1953
d’organisation judiciaire betreffende de rechterlijke inrichting
```

### chamber-55-3697-016 p-1a20cdb9e0c92f55c534680d (context by lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9)

```text
Art. 195 (ancien art. 192) Art. 195 (vroeger art. 192)
Dans le tableau “III. Tribunaux de première instance” In de tabel “III. Rechtbanken van eerste aanleg” ge-
annexé à la loi du 3 avril 1953 d’organisation judiciaire, voegd bij de wet van 3 april 1953 betreffende de rech-
remplacé par la loi du 1er décembre 2013 et modifié par terlijke inrichting, vervangen bij de wet van 1 december
les lois des 6 janvier 2014, 25 avril 2014 et 1er juillet 2016, 2013 en gewijzigd bij de wetten van 6 januari 2014,
les modifications suivantes sont apportées à la colonne 25 april 2014 en 1 juli 2016, worden in de kolom met
intitulée “Cadre parquet Substituts”: als opschrift “Kader Parket Substituten” de volgende
wijzigingen aangebracht:
1° le chiffre “21” en regard de “Bruxelles néerlando- 1° het cijfer “21” dat voorkomt tegenover “Brussel
phone” est remplacé par le chiffre “22”; Nederlandstalig” wordt vervangen door het cijfer “22”;
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 131
2° le chiffre “98” en regard de “Bruxelles francophone” 2° het cijfer “98” dat voorkomt tegenover “Brussel
est remplacé par le chiffre “102”. Franstalig” wordt vervangen door het cijfer “102”.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
132 DOC 55 3697/016
ANNEXES AU PROJET DE LOI
Annexe I – Modification de l’Annexe VII, Titre 1, Chapitre 9 de la loi du 20 juillet 2006
relative à la création et au fonctionnement de l'Agence fédérale des médicaments et des
produits de santé
```

### annual-holidays-royal-decree-1967 p-43f4dc9d875626f8c4b75e87 (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 40. Op advies van het bevoegd paritair comité, kunnen voor sommige bedienden wier wedde hetzij geheel, hetzij voor een deel veranderlijk is, andere wijzen van berekening van het vakantiegeld dan in de artikelen 38 en 39 bepaald is, door Ons worden toegestaan.
```

### annual-holidays-royal-decree-1967 p-1e9a709e494e9fef14afc885 (cited by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 41.<KB 2004-06-22/31, art. 6, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge :
1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;
2° een ongeval of ziekte niet bedoeld sub 1°;
3° de moederschapsrust;
4° het vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971;
5° het vervullen van militieverplichtingen.
Het voordeel van de gelijkstelling wordt ook toegekend aan de werknemer van vreemde nationaliteit, onderdaan van één der Lid-Staten van de Europese Unie, die in zijn land opgeroepen wordt in vredestijd;
6° het vervullen van burgerplichten zonder behoud van loon;
7° het vervullen van een openbaar mandaat;
8° de uitoefening van de functie van rechter in sociale zaken;
9° het vervullen van een syndicale opdracht;
10° de deelneming aan cursussen of studiedagen gewijd aan sociale promotie;
11° de deelname aan een staking die zich voordoet in de schoot van de onderneming;
12° een lock-out;
13° een profylactisch verlof;
14° de volledige werkverwijdering als maatregel van moederschapsbescherming;
15° een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6 (...); <KB 2006-02-14/39, art. 5, 1°, 041; Inwerkingtreding : 25-07-2004>
(16° een adoptieverlof.) <KB 2006-02-14/39, art. 5, 2°, 041; Inwerkingtreding : 25-07-2004>
(17° de vakantiedagen die reeds gedekt worden door het enkel vertrekvakantiegeld met toepassing van artikel 46 op het ogenblik dat die vakantiedagen opgenomen worden.) <W 2006-12-27/30, art. 177, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187>
[1 18° de periodes van tijdelijke aanpassing van de arbeidsduur met een vierde of een vijfde, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
```

### annual-holidays-royal-decree-1967 p-4001b1c613d01c71646293f3 (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
19° de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis;
20° de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, bedoeld in artikel 23 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[3 20°bis de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4;]3
[2 21° het verlof voor pleegzorg en bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]2
[5 22° het gecumuleerde totaal van de borstvoedingspauzes zoals voorzien bij de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad en bindend verklaard bij koninklijk besluit van 21 januari 2002, die een recht op borstvoedingspauzes invoert;]5
[7 23° pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]7
----------
(1)<KB 2009-12-30/06, art. 7, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 9, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2012-03-04/15, art. 1, 047; Inwerkingtreding : 01-02-2011>
(4)<KB 2013-08-30/31, art. 5,1°, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-08-30/31, art. 5,2°, 051; Inwerkingtreding : 01-01-2013>
(6)<KB 2015-10-12/04, art. 3, 053; Inwerkingtreding : 11-08-2013>
(7)<KB 2019-12-20/31, art. 5, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-eba856fa8160e154d0de8ee3 (cited by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 42. <KB 2001-06-10/60, art. 23, 034; Inwerkingtreding : 01-01-2003> De in artikel 41 opgesomde dagen van arbeidsonderbreking worden, voor de berekening van het bedrag van het vakantiegeld, niet als gelijkgestelde doch als dagen normale werkelijke arbeid behandeld, zo de werkgever verplicht is hun bezoldiging aan te geven voor de berekening van de bijdragen.
(In afwijking van het vorige lid, worden de in artikel 41, 17°, bedoelde dagen van arbeidsonderbreking als dagen van normale werkelijke arbeid behandeld voor de berekening van het bedrag van het vakantiegeld.) <W 2006-12-27/30, art. 178, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187>
```

### annual-holidays-royal-decree-1967 p-7744cbff5037a04a46fdcf6a (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 43.<KB 2004-06-22/31, art. 7, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> De duur van de gelijkstelling wordt beperkt :
1° bij arbeidsongeval of beroepsziekte aanleiding gevend tot schadeloosstelling;
a) tot de periode van tijdelijke algehele ongeschiktheid;
b) tot de eerste twaalf maanden der periode van tijdelijke gedeeltelijke ongeschiktheid volgend op een tijdelijke algehele ongeschiktheid op voorwaarde dat het erkende percentage van tijdelijke gedeeltelijke ongeschiktheid minstens 66 pct. weze [7 in geval van toepassing van artikel 34 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, gecoördineerd op 3 juni 1970 voor wat betreft de beroepsziekten en van artikel 23 van de Arbeidsongevallenwet van 10 april 1971 voor wat betreft de arbeidsongevallen is de voorwaarde van het percentage van tijdelijke gedeeltelijke ongeschiktheid van 66 % niet van toepassing]7;
2° bij ongeval niet bedoeld sub 1° : tot de eerste twaalf maanden van de arbeidsonderbreking.
Elke nieuwe arbeidsonderbreking welke zich wegens ongeval voordoet, na een werkhervatting waarvan de duur geen veertien dagen bereikt, wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;
3° bij ziekte niet bedoeld sub 1° : tot de eerste twaalf maanden van de arbeidsonderbreking.
Elke nieuwe arbeidsonderbreking welke zich wegens ziekte voordoet, na een werkhervatting waarvan de duur geen veertien dagen bereikt, wordt aangezien als de voortzetting van de vorige arbeidsonderbreking;
4° bij moederschapsrust of vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971 : tot de periodes van arbeidsonderbreking bij toepassing van artikel 39 van de arbeidswet van 16 maart 1971;
5° in het geval voorzien bij artikel 41, 5° : tot de laatste twaalf maanden van de arbeidsonderbreking. Wat echter de werknemers betreft wier normale diensttijd minder dan twaalf maanden beloopt en die, wegens tuchtredenen, voor een langere termijn onder de wapens worden gehouden, wordt de gelijkstelling beperkt tot de periode die de terugzending naar hun haardstede voorafgaat en die overeenstemt met de normale duur van hun diensttijd;
6° in geval van borstvoeding zoals voorzien bij artikel 41, 14° : tot de periode waarover de gerechtigde die borstvoeding geeft kan aanspraak maken op de moederschapsuitkering, bedoeld in artikel 219bis, tweede lid van het koninklijk besluit van 3 juli 1996 tot uitvoering van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994;
7° in geval van vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6 (...) : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30, § 2 (...) van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6; <KB 2006-02-14/39, art. 6, 1°, 041; Inwerkingtreding : 25-07-2004>
(8° in geval van adoptieverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6 : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30ter, § 1, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [6 ...]6.) <KB 2006-02-14/39, art. 6, 2°, 041; Inwerkingtreding : 25-07-2004>
[1 9° tot de periodes van tijdelijke aanpassing van de arbeidsduur met een vierde of een vijfde, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
10° tot de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis;
11° tot de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, bedoeld in artikel 23 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis;]1
[3 11°bis tot de periodes van gehele of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst, [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4;]3
[2 12° in geval van verlof voor pleegzorg bedoeld bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30quater van de voormelde wet van 3 juli 1978;]2
[5 13° in geval van borstvoedingspauze zoals voorzien bij artikel 41, 22° : tot de periode voorzien in artikel 6 van de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, die een recht op borstvoedingspauzes invoert;]5
[8 14° in geval van pleegouderverlof bedoeld bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten : tot de periodes van arbeidsonderbreking bij toepassing van artikel 30sexies van de voormelde wet van 3 juli 1978.]8
```

### programme-act-2006-12-27 p-ae015b05e67ae1587cd732cb (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 176. In de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, zoals laatst gewijzigd bij de wet van 28 juli 2006, wordt een artikel 23bis ingevoegd, luidende :
" Art. 23bis. - � 1. Voor de toepassing van dit artikel dient te worden verstaan onder :
1� bediende : de hoofdarbeider bedoeld in artikel 9 van de wetten betreffende de jaarlijkse vakantie van de werknemers, geco�rdineerd op 28 juni 1971;
2� vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
3� enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46 van het voornoemd koninklijk besluit van 30 maart 1967;
4� dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die wedden zijn bedoeld bij artikel 46 van voormeld koninklijk besluit van 30 maart 1967.
� 2. In afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald, met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Wanner de bij voormelde wet van 24 juli 1987 bedoelde bediende zijn vakantie neemt, wordt het normaal loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon.
� 3. Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld, onder de voorwaarden bedoeld in artikel 21 van wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
� 4. Zonder afbreuk te doen aan de toepassing van artikel 2, eerste lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers geco�rdineerd op 28 juni 1971, wat de bedienden betreft voor wie de aftrek werd verricht bedoeld bij de artikelen 48 of 49 van het voornoemd koninklijk besluit van 30 maart 1967, zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met :
1� het bedrag van het enkel vertrekvakantiegeld dat hierop in mindering werd gebracht;
2� het bedrag waarop reeds bijdragen zijn betaald bij toepassing van artikel 19, � 1, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het vorig lid zijn niet van toepassing op werknemers bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
� 5. De in artikel 39 bedoelde inhouding is eveneens van toepassing op het in � 1, 4�, bedoelde deel van het vakantiegeld, met uitzondering van het deel dat overeenstemt met het dubbel vertrekvakantiegeld vanaf de derde dag van de vierde week.
� 6. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de bepalingen van dit artikel wijzigen, aanvullen en opheffen. ".
Afdeling 2. - Wijziging van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers.
```

### programme-act-2006-12-27 p-25bc857620e632a8490f3651 (cited by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 177. Artikel 41 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers, vervangen bij het koninklijk besluit van 22 juni 2004 en gewijzigd bij het koninklijk besluit van 14 februari 2006, wordt aangevuld als volgt :
" 17� de vakantiedagen die reeds gedekt worden door het enkel vertrekvakantiegeld met toepassing van artikel 46 op het ogenblik dat die vakantiedagen opgenomen worden. "
```

### programme-act-2006-12-27 p-e288770ea066c995a51ac26e (cited by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 178. Artikel 42 van hetzelfde besluit, vervangen bij het koninklijk besluit van 10 juni 2001, bekrachtigd bij de wet van 23 februari 2003, wordt aangevuld met het volgende lid :
" In afwijking van het vorige lid, worden de in artikel 41, 17�, bedoelde dagen van arbeidsonderbreking als dagen van normale werkelijke arbeid behandeld voor de berekening van het bedrag van het vakantiegeld. "
```

### programme-act-2006-12-27 p-d9384db6978a1ffaa695e515 (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 179. Artikel 46 van hetzelfde besluit, zoals laatst gewijzigd door het koninklijk besluit van 21 januari 2003, wordt vervangen door de volgende bepaling :
" Art. 46. - � 1. Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, � 1, 1�, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001 in vervanging van de collectieve arbeidsovereenkomst nr 77 van 14 februari 2001 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse betrekking, zoals beoogd in artikel 103bis van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
� 2. In de in � 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :
1� de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;
2� de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in � 3;
3� de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;
4� de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
5� in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen.
Wat de bediende interimaris betreft bedoeld bij artikel 3, 3�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar; indien zijn laatste tewerkstelling in hoedanigheid van interimaris echter voorkomt voor het einde van het vakantiedienstjaar, dient het attest hem afgeleverd bij het einde van deze tewerkstelling.
� 3. Wanneer een werkgever met een bij hem tewerkgestelde bediende een nieuwe arbeidsovereenkomst sluit die als gevolg heeft dat het gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het jaar waarin deze vermindering plaatsgevonden heeft, de betaling van het vakantiegeld zoals vermeld in � 1.
De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt. ".
```

### annual-holidays-royal-decree-1967 p-713efade2b2108166422b111 (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 37duodecies. [1 Voor de berekening van de duur van de aanvullende vakantie worden als arbeidsdagen beschouwd :
1° de dagen arbeidsonderbreking bedoeld in artikel 16 volgens de modaliteiten bedoeld in artikelen 17 tot en met 21;
2° de vakantiedagen bedoeld in artikel 35 alsook de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>
TITEL III- BEDIENDEN EN LEERLING-BEDIENDEN. <KB 1995-05-15/48, art. 3, 019; Inwerkingtreding : 10-12-1995>
HOOFDSTUK I- Vakantiegeld.
Afdeling I- Gewone vakantie.
```

### annual-holidays-royal-decree-1967 p-4be42df2de7fbf5dae671720 (cited by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 38. De werkgever betaalt aan de bediende (en aan de leerling-bediende) die vakantie neemt : <KB 1995-05-15/48, art. 4, 019; Inwerkingtreding : 10-12-1995>
1° de normale bezoldiging in overeenkomst met de vakantiedagen;
2° per maand in de loop van het vakantiedienstjaar gepresteerde of daarmede gelijkgestelde dienst, een toeslag die gelijk is aan (1/12 van 92 pct.) van de brutowedde der maand waarin de vakantie ingaat. <KB 2001-06-13/32, art. 4, 032; Inwerkingtreding : 01-01-2001>
```

### annual-holidays-royal-decree-1967 p-b91f1a86835650338c6caeba (context by lk-60f82e7a-466e-4130-808b-d53e7b2c1840)

```text
Art. 38bis.<ingevoegd bij KB 2003-02-18/35, art. 1 ; Inwerkingtreding : 16-03-2003> Voor de toepassing van deze afdeling wordt het deel van de bezoldiging dat niet als basis dient voor de berekening van de sociale zekerheidsbijdragen bedoeld in artikel 38, § 2 of § 3, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers niet in aanmerking genomen voor het berekenen van het bedrag van het vakantiegeld [1 evenals de loontoeslag voorzien bij de collectieve arbeidsovereenkomst gesloten krachtens artikel 353bis /4 van de programmawet van 24 december 2002 gedurende de periodes van tijdelijke aanpassing van de crisisarbeidsduur]1.
----------
(1)<KB 2009-12-30/06, art. 6, 044; Inwerkingtreding : 01-07-2009>
```

### cao-deposit-notice-2026-04-23 p-84e7a997708db3c0f5b5373e (context by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 199084/CO/1020600.
PARITAIR SUBCOMITE VOOR HET WEGVERVOER EN DE LOGISTIEK VOOR REKENING VAN DERDEN
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Arbeiders en arbeidsters met uitzondering van de studenten aangegeven onder de werknemerscode 840, behorende tot het niet-rijdend personeel, met inbegrip van het garagepersoneel
- onderwerp : Invoering en verhoging van een maaltijdcheque en omzetting van de ecocheques
- vervanging van overeenkomst nummer 171618 van 20/01/2022
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199085/CO/1400300.
PARITAIR SUBCOMITE VOOR DE VERHUIZING
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Sectorale invoering of verhoging van de maaltijdcheque
- vervanging van overeenkomst nummer 197104 van 18/12/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199086/CO/1400500.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Aanvullende vergoeding ten laste van Constructiv bij een landingsbaan met 1/5de tijdskrediet
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
```

### pc124-safety-cao-binding-2026-09-03 p-580f556e467b26436cc9acf9 (context by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-safety-cao-binding-2026-09-03 p-0ab7eb48116467c2e3840ec6 (cited by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-safety-cao-binding-2026-09-03 p-a794b47587c4b1359a0ba1e0 (context by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 september 2026.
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
Wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199090/CO/124)
```

### pc124-safety-cao-binding-2026-09-03 p-09950557de83032859c83924 (cited by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2026202192
Publicatie van 28 september 2026
2026202192
```

### pc124-safety-cao-binding-2026-09-03 p-5dabd3bbccf46c2a792afb9f (context by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Art. 11/3. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is belast met de taak om te analyseren hoe gedetacheerde werknemers kunnen worden geïntegreerd in deze verplichte bijscholings- of opfrissingscursus.".
```

### pc124-safety-cao-binding-2026-09-03 p-c5490138f5b76d2b59951341 (cited by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Art. 5. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april 2026. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-safety-cao-binding-2026-09-03 p-49ad5a807ce57d98bbe5bb28 (context by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-09-28&lg_txt=N&numac_search=2026202192 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 28 september 2026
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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f, lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d, lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f, lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d, lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-68d0262e-0b4f-4687-9cd2-fa43f84d682f, lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d, lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### accidents-at-work-act-1971 p-607c66e2f1ee24230d5f0e01 (context by lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3)

```text
Art. 38/1.[1 Voor de leerlingen en de bij artikel 1/1, behoudens de uitzonderingen bepaald op grond van het vierde lid ervan, bedoelde personen wordt het basisloon voor de berekening van de vergoedingen voor tijdelijke arbeidsongeschiktheid vastgesteld op 12 maal het gewaarborgd gemiddeld minimum maandinkomen, zoals het op het ogenblik van het ongeval is vastgesteld bij een collectieve arbeidsovereenkomst die afgesloten is in de Nationale Arbeidsraad [2 ...]2.
In afwijking van het eerste lid wordt het basisloon voor de berekening van de vergoedingen voor tijdelijke arbeidsongeschiktheid vastgesteld op het minimumbedrag vastgesteld in artikel 39, tweede lid, zolang de getroffene minderjarig is en de vorming of het leercontract geen einde neemt.
Wanneer het ongeval een blijvende arbeidsongeschiktheid of het overlijden van de getroffene veroorzaakt, wordt het basisloon voor de berekening van de vergoedingen vastgesteld op 18 maal het gewaarborgd gemiddeld minimum maandinkomen, zoals het op het ogenblik van het ongeval is vastgesteld bij een collectieve arbeidsovereenkomst die afgesloten is in de Nationale Arbeidsraad [2 ...]2.]1
----------
(1)<Ingevoegd bij W 2018-12-21/49, art. 6, 095; Inwerkingtreding : 01-01-2020>
(2)<W 2024-03-21/22, art. 8, 104; Inwerkingtreding : 01-04-2022>
```

### accidents-at-work-act-1971 p-73cc1a51b5debd01730d8e59 (cited by lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3)

```text
Art. 39.[1 Overschrijdt het jaarloon het bedrag dat hierna wordt vermeld, dan komt het, voor de vaststelling van de vergoedingen en renten, slechts ten belope van dat bedrag in aanmerking dat als volgt wordt bepaald :
1° vóór 1 september 2004 : 24 400,16 EUR (index 103,14; basis 1996 = 100)
2° vanaf 1 september 2004 : 31 578 EUR (index 111,64; basis 1996 = 100)
3° vanaf 1 januari 2005 : 32 106,79 EUR (index 111,64; basis 1996 = 100)
4° vanaf 1 januari 2007 : 33 737,51 EUR (index 102,10; basis 2004 = 100)
5° vanaf 1 januari 2009 : 34 008,45 EUR (index 102,10; basis 2004 = 100)
6° vanaf 1 januari 2012 : 34 247,87 EUR (index 102,10; basis 2004 = 100)
7° vanaf 1 januari 2013 : 34 932,83 EUR (index 102,10; basis 2004 = 100);
[2 8° vanaf 1 januari 2016: 35 369,49 EUR (index 102,10; basis 2004 = 100);]2
[3 9° vanaf 1 januari 2018 : 35.652,45 EUR (index 102,10; basis 2004 = 100);]3
[4 10° vanaf 1 januari 2020 : 36 044,63 EUR (index 102,10; basis 2004 = 100);]4
[6 11° vanaf 1 januari 2022: 36 441,12 EUR (index 102,10; basis 2004=100);]6
[7 12° vanaf 1 januari 2024: 36.841,97 EUR (index 102,10; basis 2004=100).]7
(NOTA : vanaf 1 januari 2013 : 40.927,18 EUR; zie <VARIA 2013-07-25/01, art. M, 074; Inwerkingtreding : 01-01-2013>)
(NOTA : vanaf 1 januari 2014 : 40.927,18 EUR; zie <VARIA 2014-01-22/01, art. M, 076; Inwerkingtreding : 01-01-2014>)
(NOTA : vanaf 1 januari 2015 : 40.927,18 EUR; zie <VARIA 2015-01-15/02, art. M, 079; Inwerkingtreding : 01-01-2015>)
(NOTA : vanaf 1 januari 2016 : 41.442,43 EUR; zie <VARIA 2016-02-12/03, art. M, 087; Inwerkingtreding : 01-01-2016>)
(NOTA : vanaf 1 januari 2017 : 42.270,08 EUR; zie <VARIA 2017-02-02/01, art. M, 088; Inwerkingtreding : 01-01-2017>)
(NOTA : vanaf 1 januari 2018 : 43.460,34 EUR; zie <VARIA 2018-01-15/01, art. M, 091; Inwerkingtreding : 01-01-2018> )
Voor [5 ...]5 de minderjarige werknemers die tijdelijk arbeidsongeschikt zijn, kan het in aanmerking te nemen loon niet lager zijn dan 5 496,09 EUR (index 102,10; basis 2004 = 100).]1
```

### accidents-at-work-act-1971 p-8e159b3478147580a51c6efd (cited by lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3)

```text
(NOTA : vanaf 1 januari 2013 : 6.439,20 EUR; zie <VARIA 2013-07-25/01, art. M, 074; Inwerkingtreding : 01-01-2013>)
(NOTA : vanaf 1 januari 2014 : 6.439,20 EUR; zie <VARIA 2014-01-22/01, art. M, 076; Inwerkingtreding : 01-01-2014>)
(NOTA : vanaf 1 januari 2015 : 6.439,20 EUR; zie <VARIA 2015-01-15/02, art. M, 079; Inwerkingtreding : 01-01-2015>)
(NOTA : vanaf 1 januari 2016 : 6.439,20 EUR; zie <VARIA 2016-02-12/03, art. M, 087; Inwerkingtreding : 01-01-2016>)
(NOTA : vanaf 1 januari 2017 : 6.568,38 EUR; zie <VARIA 2017-02-02/01, art. M, 088; Inwerkingtreding : 01-01-2017>)
(NOTA : vanaf 1 januari 2018 : 6.699,73 EUR; zie <VARIA 2018-01-15/01, art. M, 091; Inwerkingtreding : 01-01-2018> )
Deze loonbedragen worden gekoppeld aan de schommelingen van het indexcijfer van de consumptieprijzen op de wijze bepaald door de Koning.
De Koning kan deze bedragen wijzigen na advies van de Nationale Arbeidsraad.
(De loonbedragen, bedoeld in het (eerste en) derde lid, die in aanmerking genomen worden voor de vaststelling van de vergoedingen en renten, zijn uitsluitend deze die van kracht zijn op de datum van het ongeval.) <W 1993-08-06/30, art. 30, 021; Inwerkingtreding : 01-07-1993> <W 2005-07-11/30, art. 4, 049; Inwerkingtreding : 01-09-2004>
----------
(1)<W 2013-06-28/04, art. 38, 073; Inwerkingtreding : 01-01-2013>
(2)<W 2015-04-23/01, art. 8, 080; Inwerkingtreding : 01-01-2016>
(3)<W 2017-09-30/01, art. 26, 089; Inwerkingtreding : 01-01-2018>
(4)<W 2019-05-26/09, art. 7, 096; Inwerkingtreding : 27-06-2019>
(5)<W 2018-12-21/49, art. 7, 095; Inwerkingtreding : 01-01-2020>
(6)<W 2021-12-27/01, art. 149, 099; Inwerkingtreding : 01-01-2022>
(7)<W 2024-03-21/22, art. 9, 104; Inwerkingtreding : 01-01-2024>
```

### accidents-at-work-act-1971 p-d5a44eb328160807ebc2bb94 (cited by lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3)

```text
Art. 39bis.<Ingevoegd bij W 2004-07-09/30, art. 279; Inwerkingtreding : 25-07-2004> Onverminderd de toepassing van artikel 39, eerste (en derde) lid, is het grensloon waarvan de vergoedingen en renten door de verzekeringsondernemingen worden ten laste genomen vastgesteld op 26 410 EUR. De Koning verhoogt voormeld bedrag, desgevallend trapsgewijs, bij een besluit vastgesteld na overleg in de Ministerraad, mits de kosten voor de werkgevers, veroorzaakt door deze verhoging, gecompenseerd worden. <W 2005-07-11/30, art. 5, 049; Inwerkingtreding : 01-09-2004>
Het verschil tussen de vergoedingen en renten vastgesteld overeenkomstig artikel 39, eerste lid, en het vorig lid wordt ten laste genomen door [1 Fedris]1 onder de voorwaarden en volgens de financieringstechnieken bepaald door de Koning, bij besluit vastgesteld na overleg in de Ministerraad.
----------
(1)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
```

### accidents-at-work-act-1971 p-b25f2eb5860e2a40288fe31a (context by lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3)

```text
Art. 40. Het (gemiddeld dagbedrag) is gelijk aan het basisloon gedeeld door 365. <KB 2002-11-05/43, art. 11, 042; Inwerkingtreding : 01-01-2003>
(Wanneer het quotiënt van de deling een gedeelte van een eurocent bedraagt, komt dit gedeelte niet in aanmerking wanneer het geen halve eurocent bereikt, en wordt het voor één eurocent aangerekend wanneer het de halve eurocent bereikt of overtreft.) <KB 2000-07-20/69, art. 5, 035; Inwerkingtreding : 01-01-2002>
Afdeling 5- Betaling.
```

### fedris-terminology-accidents-at-work p-a245fe8636442d9884cf80fe (context by lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3)

```text
Zie ook
Arbeidsongevallenwet van 10.04.1971 (pdf ), art. 35 en volgende voor meer uitleg over het begrip loon
Rechtspraak in verband met het basisloon
```

### fedris-terminology-accidents-at-work p-b7d56900a2caa83712689200 (cited by lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3)

```text
Minimum- en maximumbedrag van het basisloon
De arbeidsongevallenwet bepaalt een minimumbasisloon en een maximumbasisloon.
Deze grenzen hebben betrekking op het loon dat als basis dient voor de berekening van vergoedingen en renten.
Het maximumbasisloon bepaalt het hoogste loonbedrag dat in aanmerking wordt genomen voor de berekening. Het gedeelte van het loon dat boven deze grens ligt, wordt niet meegerekend.
Het minimumbasisloon is een technische ondergrens binnen de arbeidsongevallenwet. Het bepaalt hoe laag het loon mag zijn dat als berekeningsbasis dient, maar staat niet los van andere geldende minimumlonen.
In de praktijk mag het basisloon:
niet hoger zijn dan het wettelijk vastgelegde maximumbasisloon;
niet lager zijn dan de geldende minimumlonen die voortvloeien uit collectieve arbeidsovereenkomsten (CAO’s);
en in geen geval lager zijn dan het gewaarborgd gemiddeld minimummaandinkomen (GGMMI), dat de absolute ondergrens vormt.
De bedragen van het minimum- en maximumbasisloon zijn gekoppeld aan het indexcijfer van de consumptieprijzen en worden automatisch aangepast.
Voor arbeidsongevallen en beroepsziekten vanaf maximumbasisloon minimumbasisloon
01.01.2026 58 096,10 € 8 666,78 €
01.01.2025 55 841,37 € 8 330,42 €
01.01.2024 54 743,48 € 8 166,64 €
01.01.2023 53 087,42 € 8 006,70 €
01.01.2022 48 084,06 € 7 252,09 €
01.01.2021 45 711,80 € 6 970,14 €
01.01.2020 44 817,89 € 6 833,84 €
01.01.2019 44 330,26 € 6 833,84 €
01.01.2018 43 460,34 € 6 699,73 €
```

### fedris-terminology-accidents-at-work p-0a4edefe6c0a4fb39cb28fc0 (context by lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3)

```text
01.01.2017 42 270,08 € 6 568,38 €
01.01.2016 41 442,43 € 6 439,20 €
01.01.2015 40 927,18 € 6 439,20 €
01.01.2014 40 927,18 € 6 439,20 €
01.01.2013 40 927,18 € 6 439,20 €
01.01.2012 38 564,91 € 6 188,85 €
01.01.2011 (Arbeidsongevallen) 37 545,92 € 6 067,83 €
01.01.2011 (Beroepsziekten) 37.808,74 € 6 067,83 €
01.01.2010 36 809,73 € 5 948,76 €
01.01.2009 36 809,73 € 5 948,76 €
01.01.2008 35 099,83 € 5 717,93 €
01.01.2007 34 411,60 € 5 605,69 €
01.01.2006 33 403,08 € 5 495,89 €
01.01.2005 32 748,12 € 5 388,04 €
01.09.2004 31 578,00 € 5 282,14 €
01.01.2004 26 410,73 € 5 282,14 €
01.01.2003 25 893,45 € 5 178,69 €
01.01.2002 25 386,29 € 5 077,25 €
01.01.2001 24 888,76 € 4 977,75 €
01.01.2000 24 400,16 € 4 880,03 €
```

### cao-deposit-notice-2023-12-15 p-a7470766299776fe83ff3631 (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
- registratienummer : 183479/CO/1020400.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : m.i.v. 01/07/2023, voor onbepaalde duur
- registratienummer : 183488/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183489/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183490/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 33/20
```

### cao-deposit-notice-2023-12-15 p-223ef70bab11ccc32e565a7d (cited by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d, lk-7e31c352-99f5-4c33-b5fa-30fb9d494e71, lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183491/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Landingsbanen
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183492/CO/1020100.
PARITAIR SUBCOMITE VOOR DE DIENSTEN VOOR GEZINS- EN BEJAARDENHULP VAN DE VLAAMSE GEMEENSCHAP
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183493/CO/3180200.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- vervanging van overeenkomst nummer 181693 van 26/06/2023
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183494/CO/1240000.
```

### cao-deposit-notice-2023-12-15 p-d028f9ec1a4b05b54823d619 (cited by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d, lk-7e31c352-99f5-4c33-b5fa-30fb9d494e71, lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 14/09/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Toekenning van een promotievergoeding voor het bouwbedrijf
- uitvoering van overeenkomst nummer 072150 van 03/06/2004
- vervanging van overeenkomst nummer 155203 van 30/09/2019
- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur
- registratienummer : 183495/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 14/09/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Basisveiligheidsopleidingen
- wijziging van overeenkomst nummer 174204 van 12/05/2022
- geldigheidsduur : m.i.v. 15/04/2023, voor onbepaalde duur
- registratienummer : 183496/CO/1240000.
PARITAIR COMITE VOOR DE METAAL-, MACHINE- EN ELEKTRISCHE BOUW
Collectieve arbeidsovereenkomst gesloten op 09/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- toepassingsgebied :
- Ondernemingen welke bruggen en metalen gebinten monteren
- niet van toepassing op :
- Ondernemingen die tot de sector van de metaalverwerking behoren
- onderwerp : Nationaal akkoord 2023-2024
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-d13538fb6b5353aab8733a47 (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-3833e3947f79f9c9e9719cb8 (cited by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 12 oktober 2023, du 12 octobre 2023, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot vaststelling, Commission paritaire de la construction, fixant, pour la période allant
voor de periode van 1 januari 2025 tot 31 december 2026, van de du 1er janvier 2025 au 31 décembre 2026, les conditions d’octroi de la
voorwaarden voor de toekenning van de vrijstelling van de verplich- dispense de l’obligation de disponibilité adaptée pour les ouvriers âgés
ting van aangepaste beschikbaarheid voor oudere arbeiders die worden licenciés dans le cadre d’un régime de chômage avec complément
ontslagen in het raam van een stelsel van werkloosheid met bedrijfs- d’entreprise.
toeslag.
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-d4fdb13e4eedfb931cc94e47 (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 24 maart 2024. Donné à Bruxelles, le 24 mars 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
44406 BELGISCH STAATSBLAD — 19.04.2024 — MONITEUR BELGE
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 12 oktober 2023 Convention collective de travail du 12 octobre 2023
Vaststelling, voor de periode van 1 januari 2025 tot 31 december 2026, Fixation, pour la période allant du 1er janvier 2025 au 31 décembre 2026,
van de voorwaarden voor de toekenning van de vrijstelling van de des conditions d’octroi de la dispense de l’obligation de disponibilité
verplichting van aangepaste beschikbaarheid voor oudere arbeiders adaptée pour les ouvriers âgés licenciés dans le cadre d’un régime de
die worden ontslagen in het raam van een stelsel van werkloosheid chômage avec complément d’entreprise (Convention enregistrée le
met bedrijfstoeslag (Overeenkomst geregistreerd op 31 oktober 2023 31 octobre 2023 sous le numéro 183494/CO/124)
onder het nummer 183494/CO/124)
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-cabee284364d6197ad7eb094 (cited by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
BELGISCH STAATSBLAD — 19.04.2024 — MONITEUR BELGE 44405
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-29180ce57df58fd2a13d715f (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Art. 7. De Minister van Economie, de Minister van Justitie en de Art. 7. Le Ministre de l’Economie, le Ministre de la Justice et le
Minister bevoegd voor het Wegverkeer zijn belast met de uitvoering Ministre qui a la Circulation routière dans ses attributions sont chargés
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, op 14 april 2024. Donné à Bruxelles, le 14 avril 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Economie, Le Ministre de l’Economie,
P.-Y. DERMAGNE P.-Y. DERMAGNE
De Minister van Mobiliteit, Le Ministre de la Mobilité,
G. GILKINET G. GILKINET
De Minister van Justitie, Le Ministre de la Justice,
P. VAN TIGCHELT P. VAN TIGCHELT
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2024/201179] [2024/201179]
24 MAART 2024. — Koninklijk besluit waarbij algemeen verbindend 24 MARS 2024. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 12 okto- collective de travail du 12 octobre 2023, conclue au sein de la
ber 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot Commission paritaire de la construction, fixant, pour la période
vaststelling, voor de periode van 1 januari 2025 tot 31 decem- allant du 1er janvier 2025 au 31 décembre 2026, les conditions
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-c54e833660d0eab8670a2941 (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
§ 2. Tijdens de periode van 1 januari 2025 tot 31 december 2026 § 2. Pendant la période allant du 1er janvier 2025 au 31 décem-
kunnen de arbeiders bedoeld in § 1, vragen vrijgesteld te worden van bre 2026, les ouvriers visés au § 1er peuvent demander la dispense de
de verplichting van aangepaste beschikbaarheid voor de arbeidsmarkt, l’obligation de disponibilité adaptée pour le marché de l’emploi, pour
voor zover ze op het ogenblik van hun aanvraag ofwel de leeftijd van autant qu’au moment de leur demande soit ils aient atteint l’âge de
62 jaar hebben bereikt, ofwel 42 jaar beroepsverleden kunnen aantonen. 62 ans, soit ils justifient de 42 ans de passé professionnel.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-b654c649156885eaf5e92b74 (cited by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 4. La présente convention collective de travail est conclue pour
een bepaalde duur. Ze treedt in werking op 1 januari 2025 en houdt op une durée déterminée. Elle entre en vigueur le 1er janvier 2025 et expire
van kracht te zijn op 31 december 2026. le 31 décembre 2026.
Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeids- Cette convention collective de travail remplace la convention collec-
overeenkomst van 26 juni 2023 tot vaststelling, voor de periode van tive de travail du 26 juin 2023 fixant, pour la période allant du
1 januari 2025 tot 31 december 2026, van de voorwaarden voor de 1er janvier 2025 au 31 décembre 2026, les conditions d’octroi de la
toekenning van de vrijstelling van de verplichting van aangepaste dispense de l’obligation de disponibilité adaptée pour les ouvriers âgés
beschikbaarheid voor oudere arbeiders die worden ontslagen in het licenciés dans le cadre d’un régime de chômage avec complément
raam van een stelsel van werkloosheid met bedrijfstoeslag (registratienum- d’entreprise (numéro d’enregistrement : 181693/CO/124).
mer : 181693/CO/124).
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 24 mars 2024.
24 maart 2024.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### cao-deposit-notice-2023-12-15 p-10de4f8baeabfc96ab093ef3 (cited by lk-7e31c352-99f5-4c33-b5fa-30fb9d494e71, lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
- verlenging van overeenkomst nummer 173795 van 21/02/2022
- verlenging van overeenkomst nummer 174554 van 16/05/2022
- geldigheidsduur : van 01/07/2023 tot 31/12/2024
- registratienummer : 183497/CO/1110000.
PARITAIR COMITE VOOR DE METAAL-, MACHINE- EN ELEKTRISCHE BOUW
Collectieve arbeidsovereenkomst gesloten op 09/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- toepassingsgebied :
- Ondernemingen welke bruggen en metalen gebinten monteren
- niet van toepassing op :
- Sector van de ondernemingen der metaalverwerking
- onderwerp : Koopkrachtpremie
- geldigheidsduur : van 31/08/2023 tot 31/12/2023
- registratienummer : 183498/CO/1110000.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN METALEN
Collectieve arbeidsovereenkomst gesloten op 14/09/2023, neergelegd op 26/09/2023 en geregistreerd op 07/11/2023.
- onderwerp : Vorming en opleiding/ingroeibanen
- vervanging van overeenkomst nummer 172493 van 20/01/2022
- uitvoering van overeenkomst nummer 183189 van 14/09/2023
- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 183581/CO/1420100.
```

### cao-deposit-notice-2023-12-15 p-2a374b4baa71645bd9ce41de (context by lk-7e31c352-99f5-4c33-b5fa-30fb9d494e71)

```text
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Koopkrachtpremie
- geldigheidsduur : van 01/10/2023 tot 31/12/2024
- registratienummer : 183582/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Overuren
- uitvoering van overeenkomst nummer 151393 van 23/04/2019
- vervanging van overeenkomst nummer 181238 van 03/07/2023
- geldigheidsduur : van 01/01/2024 tot 30/06/2025
- registratienummer : 183583/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Outplacement, sectorale tewerkstellingscel en informatie / oriëntatie
- uitvoering van overeenkomst nummer 063401 van 10/07/2002
- vervanging van overeenkomst nummer 172508 van 21/01/2022
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183584/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
```

### chamber-doc-53-3053-001 p-288761481dea5a42ace13bdb (context by lk-9b7519fb-0ca3-4803-9a2d-834b0406800b)

```text
de la sous-traitance et une seconde dès lors qu’il y a gedaan wordt op onderaanneming en een tweede omdat
recours à un et un seul sous-traitant. L’expérience a en er slechts op één enkele onderaannemer een beroep
effet démontré que de nombreux travaux d’un très petit gedaan wordt. Uit de ervaring blijkt immers dat een
montant (parfoismoins de 150 euros) faisaient l’objet groot aantal werken met een zeer laag bedrag (soms
d’une déclaration au motif qu’il y avait intervention minder dan 150 euro) werden aangegeven omdat er
d’un sous-traitant. Il en allait ainsi d’un chauffagiste een interventie was van een onderaannemer. Dit was
employant quatre ouvriers et qui,ne pouvant répondre bijvoorbeeld het geval voor een verwarmingsinstallateur
à toute la demande avec son propre personnel, devait die vier werknemers in dienst had en die, omdat hij met
parfois faire appel à un sous-traitant indépendant afin de zijn eigen personeel niet aan alle vragen kon beantwoor-
réaliser des entretiens de chaudière à l’arrivée de l’hiver. den, soms een beroep moest doen op een zelfstandige
onderaannemer, opdat hij het onderhoud van de ketels
bij het begin van de winter zou kunnen uitvoeren.
L’alinéa 3 prévoit que les limites en questions ne Het derde lid bepaalt dat deze grensbedragen niet
seront pas applicables aux travaux devant faire l’objet van toepassing zijn op werken waarvoor in toepas-
d’une déclaration préalable en vue de protéger la sécu- sing van de voormelde wet van 4 augustus 1996 een
rité et la santé des travailleurs en vertu de la loi précitée voorafgaande aangifte vereist is, met het oog op de
du 4 août 1996. bescherming van de veiligheid en de gezondheid van
de werknemers.
```

### chamber-doc-53-3053-001 p-1c2191cd7f824baff8e07e48 (cited by lk-9b7519fb-0ca3-4803-9a2d-834b0406800b)

```text
Article 3 Artikel 3
Cette disposition insère un nouvel article dans le Deze bepaling voert, in hoofdstuk IIbis van de wet van
chapitre IIbis de la loi du 4 août 1996 relative au bien- 4 augustus 1996 betreffende het welzijn van de werkne-
être des travailleurs lors de l’exécution de leur travail. mers bij de uitvoering van hun werk, een nieuw artikel
Elle a pour but de simplifier et d’harmoniser les avis in. Zij heeft tot doel de voorafgaande kennisgevingen
préalables qui en application de la loi bien-être doivent die in toepassing van de welzijnswet moeten gebeuren
être communiqués à la direction générale du contrôle bij de algemene directie toezicht welzijn op het werk te
du bien-être au travail. À cet effet, ces avis — qui doré- vereenvoudigen en te harmoniseren. Hiertoe worden
navant seront appelés déclarations — sont intégrés deze kennisgevingen — die voortaan aangifte wordt
dans l’article 30 bis de la loi du 27 juin 1969 révisant genoemd — geïntegreerd in artikel 30bis van de wet
l’arrêté-loi du 28 décembre 1944 concernant la sécurité van 27 juni 1969 tot herziening van de besluitwet van
sociale des travailleurs. 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders.
Ces déclarations concernent d’une part la notifica- Deze aangiftes hebben enerzijds betrekking op
tion des activités de chantier temporaire ou mobile qui de kennisgeving die voor de opening van de bouw-
doit être communiquée préalablement à l’ouverture du plaats moet gebeuren van de werkzaamheden op
chantier et d’autre part les notifications qui, en vue de tijdelijke of mobiele bouwplaatsen en anderzijds op
la sécurité et de la santé des travailleurs, doivent être de kennisgevingen die met het oog op de veiligheid
communiquées en application de la loi bien-être des tra- en gezondheid van de werknemers moet gebeuren
vailleurs du 4 août 1996. Le premier type de déclaration in toepassing van de welzijnswet werknemers van
```

### chamber-doc-53-3053-001 p-523d48ea031aefb9daa79f4f (cited by lk-9b7519fb-0ca3-4803-9a2d-834b0406800b)

```text
est explicitement réglé à l’article 45 de l’arrêté royal du 4 augustus 1996. Het eerste type van aangifte wordt
25 janvier 2001 concernant les chantiers temporaires uitdrukkelijk geregeld in artikel 45 van het koninklijk
ou mobiles. Cela concerne d’une part les [chantiers besluit van 25 januari 2001 betreffende de tijdelijke of
avec] travaux dangereux dont la durée totale excède mobiele bouwplaatsen. Het gaat enerzijds om (werven
cinq jours de travail et d’autre part les travaux sur un met) gevaarlijke werken waarvan de totale duur vijf
chantier dont l’importance des travaux est telle que werkdagen overschrijdt en anderzijds om werken op
soit, la durée présumée des activités excède trente een bouwplaats waarvan de omvang van die aard is dat
jours ouvrables et où, à un ou plusieurs moments, hetzij, de vermoedelijke duur van de werkzaamheden
plus de vingt travailleurs sont occupés simultanément, langer is dan dertig werkdagen en waar op één of meer-
soit le volume présumé des travaux est supérieur à dere ogenblikken meer dan twintig werknemers aan het
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
12 DOC 53 3053/001
500 hommes-jour. Le deuxième type de déclaration werk zijn, hetzij dat het vermoedelijk werkvolume groter
est réglé dans plusieurs arrêtés d’exécution de la loi is dan 500 mandagen. Het tweede type van aangifte
bien-être-travailleurs: cela concerne par exemple la wordt geregeld in meerdere uitvoeringsbesluiten van
déclaration des travaux de plongée visées dans l’arrêté de welzijnswet-werknemers: het gaat bijvoorbeeld om
royal du 23 décembre 2003 relatif à la protection des de aangifte van duikwerkzaamheden bedoeld in het
travailleurs contre les risques liés aux travaux en milieu koninklijk besluit van 23 december 2003 betreffende
hyperbare et, la déclaration préalable des activités en de bescherming van de werknemers tegen de risico’s
zone contrôlée d’un exploitant chez qui des travailleurs bij werkzaamheden in een hyperbare omgeving, de
```

### chamber-doc-53-3053-001 p-1a5e3ba4d8413c9ec7228e8e (context by lk-9b7519fb-0ca3-4803-9a2d-834b0406800b)

```text
d’une entreprise extérieure sont expossés aux radiations aangifte van activiteiten in een gecontroleerde zone
ionisantes (arrêté royal du 25 avril 1997), l’utilisation de van een exploitant waarbij werknemers van een externe
certains agents chimiques tels que l’acide cyanhy- onderneming worden blootgesteld aan ioniserende stra-
drique et l’amiante (arrêtés royaux des 11 mars 2002 et lingen (koninklijk besluit van 25 april 1997), het gebruik
16 mars 2006) ainsi que l’utilisation de certains agents van bepaalde chemische stoffen zoals waterstofcyanide
biologiques (arrêté royal du 4 août 1996). en asbest (koninklijke besluiten van 11 maart 2002 en
16 maart 2006) en het gebruik van bepaalde biologische
agentia (koninklijk besluit van 4 augustus 1996)
Ces déclarations seront dorénavant faites via l’ap- Deze aangiftes zullen voortaan gebeuren via de
plication informatique qui est mise à disposition par informatica-applicatie die wordt ter beschikking gesteld
l’ONSS, dans laquelle un certain nombre d’éléments door de RSZ, waarin een aantal specifieke elementen
spécifiques concernant ces travaux peuvent être enre- betreffende deze werken kunnen worden opgenomen.
gistrés. L’inspection contrôle du bien-être au travail De inspectie toezicht welzijn op het werk zal toegang
aura accès à cette application, de sorte qu’elle pourra hebben tot deze applicatie, zodat ze de gegevens die
consulter les données qui sont importantes pour elle. voor haar belangrijk zijn kan raadplegen.
Par la mise à disposition d’une seule application aux Door één enkele applicatie ter beschikking te stellen
entrepreneurs qui ont une obligation de déclaration van de aannemers die een plicht tot aangifte hebben
ainsi qu’aux personnes y assimilées, comme le maître evenals van de daarmee gelijkgestelde personen, zoals
d’oeuvre chargé de l’exécution ou l’employeur, la décla- de bouwdirectie belast met de uitvoering of de werk-
ration de ces travaux est considérablement simplifiée. gever, wordt de aangifte van deze werken aanzienlijk
```

### cao-deposit-notice-2026-08-17 p-d7775e56fefc91e4569c3343 (cited by lk-a6a40b74-29b6-44c2-9ec8-530090aa4c19, lk-a8c03d1f-31c9-4c12-8d35-af3754bce2cc, lk-f03b1fce-9a65-45ad-9750-6da2b02b4870)

```text
- geldigheidsduur : m.i.v. 29/06/2026, voor onbepaalde duur
- registratienummer : 200901/CO/3300000.
PARITAIR COMITE VOOR DE GEZONDHEIDSINRICHTINGEN EN -DIENSTEN
Collectieve arbeidsovereenkomst gesloten op 29/06/2026, neergelegd op 02/07/2026 en geregistreerd op 16/07/2026.
- niet van toepassing op :
- sector van de tandprothese
- onderwerp : Vormingsproject #kiesvoordezorg
- vervanging van overeenkomst nummer 195821 van 08/09/2025
- geldigheidsduur : van 01/01/2026 tot 31/12/2029
- registratienummer : 200902/CO/3300000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 02/07/2026, neergelegd op 09/07/2026 en geregistreerd op 16/07/2026.
- onderwerp : Arbeidsduurvermindering
- geldigheidsduur : van 01/11/2026 tot 31/12/2028
- registratienummer : 200903/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 02/07/2026, neergelegd op 09/07/2026 en geregistreerd op 16/07/2026.
- niet van toepassing op :
- studenten en werknemers tewerkgesteld in het Kader van een flexi-jobarbeidsovereenkomst
- onderwerp : Toekenning van maaltijdcheques en opheffing van de sectorale ecocheques
```

### cao-deposit-notice-2026-08-17 p-bec96b88cca92a836bde5ec1 (cited by lk-a6a40b74-29b6-44c2-9ec8-530090aa4c19, lk-a8c03d1f-31c9-4c12-8d35-af3754bce2cc, lk-f03b1fce-9a65-45ad-9750-6da2b02b4870)

```text
- uitvoering van overeenkomst nummer 199088 van 19/03/2026
- geldigheidsduur : m.i.v. 01/07/2026, voor onbepaalde duur
- registratienummer : 200904/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 02/07/2026, neergelegd op 09/07/2026 en geregistreerd op 16/07/2026.
- toepassingsgebied :
- uitzendkantoren inbegrepen
- onderwerp : Vaststelling van het kwartaalbedrag van de forfaitaire bijdrage aan het fonds voor bestaanszekerheid Constructiv
- uitvoering van overeenkomst nummer 072150 van 03/06/2004
- geldigheidsduur : van 01/10/2026 tot 31/12/2026
- registratienummer : 200905/CO/1240000.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN METALEN
Collectieve arbeidsovereenkomst gesloten op 09/06/2026, neergelegd op 06/07/2026 en geregistreerd op 27/07/2026.
- onderwerp : Nationaal akkoord 2025-2026
- vervanging van overeenkomst nummer 200411 van 17/03/2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 200958/CO/1420100.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN METALEN
Collectieve arbeidsovereenkomst gesloten op 09/06/2026, neergelegd op 06/07/2026 en geregistreerd op 27/07/2026.
- onderwerp : Recht op tijdskrediet, loopbaanvermindering en landingsbanen
```

### cao-deposit-notice-2026-08-17 p-bfc834ff94f5e3060579e364 (context by lk-a6a40b74-29b6-44c2-9ec8-530090aa4c19, lk-a8c03d1f-31c9-4c12-8d35-af3754bce2cc)

```text
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- vervanging van overeenkomst nummer 199466 van 17/03/2026
- geldigheidsduur : m.i.v. 01/06/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 200959/CO/1420100.
PARITAIR COMITE VOOR HET TABAKSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 23/06/2026, neergelegd op 09/07/2026 en geregistreerd op 27/07/2026.
- toepassingsgebied :
- ondernemingen die hoofdzakelijk rook-, pruim- en snuiftabak vervaardigen
- onderwerp : Toevoeging van een bijlage aan de cao van 21 januari 2026 tot vaststelling van arbeidsvoorwaarden in de ondernemingen van rook- pruim- en snuiftabak
- wijziging van overeenkomst nummer 197759 van 21/01/2026
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 200960/CO/1330000.
PARITAIR COMITE VOOR HET TABAKSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 23/06/2026, neergelegd op 09/07/2026 en geregistreerd op 27/07/2026.
- toepassingsgebied :
- ondernemingen die sigaren en cigarillo's vervaardigen
- onderwerp : Toevoeging van een bijlage aan de cao van 21 januari 2026 tot vaststelling van arbeidsvoorwaarden in de ondernemingen die sigaren en cigarillo's vervaardigen
- wijziging van overeenkomst nummer 198674 van 21/01/2026
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 200961/CO/1330000.
```

### cao-deposit-notice-2026-08-17 p-f7d165ce44d538b48e9cf3da (context by lk-a8c03d1f-31c9-4c12-8d35-af3754bce2cc, lk-f03b1fce-9a65-45ad-9750-6da2b02b4870)

```text
- registratienummer : 200898/CO/2010000.
PARITAIR SUBCOMITE VOOR DE PANNENBAKKERIJEN
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 11/02/2026 en geregistreerd op 16/07/2026.
- onderwerp : arbeidsvoorwaarden
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 200899/CO/1130400.
PARITAIR COMITE VOOR DE GEZONDHEIDSINRICHTINGEN EN -DIENSTEN
Collectieve arbeidsovereenkomst gesloten op 29/06/2026, neergelegd op 02/07/2026 en geregistreerd op 16/07/2026.
- toepassingsgebied :
- werknemers in het bezit van een diploma bachelor medische technologie van de ondernemingen in de bedrijfstak van de tandprothese
- onderwerp : Wijziging van de cao van 8 november 2021 tot vaststelling van de arbeids- en beloningsvoorwaarden voor de ondernemingen in de bedrijfstak van de tandprothesen
- wijziging van overeenkomst nummer 171601 van 08/11/2021
- geldigheidsduur : m.i.v. 01/07/2026, voor onbepaalde duur
- registratienummer : 200900/CO/3300000.
PARITAIR COMITE VOOR DE GEZONDHEIDSINRICHTINGEN EN -DIENSTEN
Collectieve arbeidsovereenkomst gesloten op 29/06/2026, neergelegd op 02/07/2026 en geregistreerd op 16/07/2026.
- toepassingsgebied :
- ondernemingen uit de bedrijfstak van de tandprothese
- onderwerp : Overplaatsing van de zetel van het fonds voor bestaanszekerheid genaamd 'Sociaal Fonds voor de dentaaltechniek'
- wijziging van overeenkomst nummer 122626 van 12/05/2014
```

### annual-holidays-royal-decree-1967 p-e7f62625578fea8ae7a1b4e5 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
----------
(1)<KB 2009-12-30/06, art. 3, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 6, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 2, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 2, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2018-06-07/05, art. 2, 056; Inwerkingtreding : 01-01-2018>
(6)<KB 2019-12-20/31, art. 2, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-b563d7be23efc5f483a5a830 (cited by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 19. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003> § 1.Om gelijkstelling te bekomen moet de arbeider aan de volgende voorwaarden voldoen :
a) verbonden zijn door een arbeids- of leerovereenkomst op de dag waarop geacht wordt normale werkelijke arbeid te verrichten die de eerste dag der gelijkstelbare periode voorafgaat.
De arbeiders worden geacht aan deze voorwaarde te voldoen, zo zij op de bij deze bepaling vastgestelde dag een vergoeding voor bestaanszekerheid of door de Pool der zeelieden ter koopvaardij uitgekeerde wachtgelden genieten.
In de bij artikel 16, 5° bedoelde gevallen, tewerkgesteld zijn onder de binding van een arbeidsovereenkomst of een leercontract tenminste één dag gedurende de periode van 30 dagen voorafgaand aan de gelijkstelbare periode.
b) niet in verlof zonder wedde geweest zijn gedurende het volledig gedeelte van het kwartaal voorafgaand aan de gelijk te stellen periode, en indien deze gelijk te stellen periode aanvangt in de loop van de eerste maand, niet in verlof zonder wedde geweest zijn gedurende het volledige kwartaal voorafgaand aan de gelijk te stellen periode. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
(NOTA : Voor de wijziging gebracht door artikel 1 van KB 2003-01-22/35, Inwerkingtreding : 01-01-2002 en deze is voor het eerst van toepassing voor het vakantiedienstjaar 2002, vakantiejaar 2003, zie versie 033 van archiefverwerking)
(Lid 2 opgeheven) <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
§ 2. De in § 1 bepaalde voorwaarden zijn niet vereist voor de in artikel 16, 1°, bedoelde werknemer, wanneer een nieuwe volledige tijdelijke ongeschiktheid zich voordoet na een periode van gedeeltelijke tijdelijke ongeschiktheid tijdens welke de werknemer geen arbeid heeft kunnen verrichten.
```

### annual-holidays-royal-decree-1967 p-e72a9447833bca47e7aa0279 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 20.<KB 2004-06-22/31, art. 3, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> De juistheid van het aantal dagen van arbeidsonderbreking wordt bevestigd :
1° door de verzekeringsinstelling of door de werkgever al naar gelang een verzekeringscontract aangegaan werd of niet voor de in artikel 16, 1°, bedoelde arbeidsonderbrekingen;
2° door de verzekeringsinstelling of door de werkgever naargelang de arbeider een schadeloosstelling geniet of niet krachtens een bepaling van de wetgeving op de sociale zekerheid, voor de in artikel 16, 2°, 3°, 4°, 15°, 16° (, 18° [3 , 19°, [4 23° en 24°]4]3) bedoelde arbeidsonderbrekingen; <KB 2006-02-14/39, art. 3, 041; Inwerkingtreding : 25-07-2004>
3° voor de arbeidsonderbrekingen bedoeld bij artikel 16, 5°, door de bevoegde overheid, en desnoods door het gemeentebestuur;
4° door het secretariaat of de griffie van het organisme, de instelling, het rechtscollege of de betrokken vakvereniging voor de in artikel 16, 6° tot 11°, bedoelde arbeidsonderbrekingen;
5° (door de werkgever, voor de in artikel 16, 12° en 14° bedoelde arbeidsonderbrekingen.
De bevestiging wat artikel 16, 14° betreft, bedoeld in het eerste lid, geschiedt overeenkomstig het bepaalde bij artikel 21, § 3. De Rijksdienst voor jaarlijkse vakantie evenals de Bijzondere vakantiefondsen verifiëren en beoordelen op een zelfstandige manier de overeenstemming van de aangifte van deze dagen arbeidsonderbreking met de uit onderhavig besluit voortvloeiende regels;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
6° door de Rijksdienst voor arbeidsvoorziening voor de arbeidsonderbrekingen bedoeld bij artikel 16, 13°.
[1 7° voor de in artikel 16, 20° bedoelde arbeidsonderbrekingen, door de werkgever (voor de periodes van tijdelijke aanpassing van de crisisarbeidsduur voorzien in artikel 353bis /3 van de programmawet van 24 december 2002);
8° voor de in artikel 16, 21°, bedoelde arbeidsonderbrekingen, door de Rijksdienst voor arbeidsvoorziening (voor de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis);]1
[2 9° door de Rijksdienst voor Arbeidsvoorziening of door de werkgever naar gelang de werknemer een uitkering geniet of niet, voor de in artikel 16, 22°, bedoelde arbeidsonderbrekingen.]2
----------
(1)<KB 2009-12-30/06, art. 4, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 7, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 3, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2019-12-20/31, art. 3, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-b3b345445c098451124d5f48 (cited by lk-abe0e395-7735-4f33-80c0-8308ea63866e, lk-b381ba07-d1af-448c-9fe0-e15c7f169a14)

```text
Art. 15. <KB 2001-06-13/32, art. 3, 032; Inwerkingtreding : 01-01-2001> Het bedrag van de inhouding bedoeld in artikel 19, § 1, eerste lid, 1°, van de gecoördineerde wetten is op 1 pct. vastgesteld.
```

### annual-holidays-royal-decree-1967 p-b1c7894082b53cdb63c9edbd (cited by lk-abe0e395-7735-4f33-80c0-8308ea63866e, lk-b381ba07-d1af-448c-9fe0-e15c7f169a14)

```text
Art. 16.<KB 2004-06-22/31, art. 1, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge :
1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;
2° een ongeval of ziekte niet bedoeld sub 1°;
3° de moederschapsrust;
4° het vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971;
5° het vervullen van militieverplichtingen.
Het voordeel van de gelijkstelling wordt beperkt tot de werknemer van vreemde nationaliteit, onderdaan van één der Lid-Staten van de Europese Unie, die in zijn land opgeroepen wordt in vredestijd;
6° het vervullen van burgerplichten zonder behoud van loon;
7° het vervullen van een openbaar mandaat;
8° de uitoefening van de functie van rechter in sociale zaken;
9° het vervullen van een syndicale opdracht;
10° de deelneming aan cursussen of studiedagen gewijd aan sociale promotie;
11° de deelname aan een staking die zich voordoet in de schoot van de onderneming voor de werknemers die er aan hebben deelgenomen, op voorwaarde dat deze staking de instemming of de steun van een der interprofessionele syndicale organisaties, vertegenwoordigd bij de Nationale arbeidsraad, bekomen heeft;
12° een lock-out;
13° de tijdelijke werkloosheid ingevolge staking voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend ingevolge artikel 73 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering en mits toestemming van het Beheerscomité van de Rijksdienst voor Jaarlijkse Vakantie;
14° (een schorsing van de arbeidsovereenkomst of van het leercontract [5 van de leerling bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders]5 wegens tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische oorzaken.
De gelijkstelling in het eerste lid, wordt evenwel geweigerd wanneer blijkt dat de schorsing van de arbeidsovereenkomst hetzij is ingevoerd zonder dat de verplichtingen inzake notificatie of werkhervatting werden nageleefd, hetzij een deeltijds werk, een vooropzegperiode of tijdelijke werkloosheid wegens andere oorzaken maskeert, hetzij voortvloeit uit het seizoensgebonden karakter van de onderneming, hetzij het gevolg is van een gebrekkige organisatie of van slecht beheer van de onderneming, hetzij van structurele aard is.
Kan namelijk worden beschouwd als van structurele aard, het gebrek aan werk dat eigen is aan de aard van de werkzaamheid van het bedrijf of van de sector of dat ertoe strekt permanent te worden doordat het over meerdere dienstjaren quasi ononderbroken aanhoudt of een onevenwicht vertoont ten opzichte van de arbeidsprestaties van dezelfde werknemers;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
15° een profylactisch verlof;
16° de volledige werkverwijdering als maatregel van moederschapsbescherming;
```

### annual-holidays-royal-decree-1967 p-1667f3c115106c9eb61dc4d0 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
17° de feestdagen en vervangingsdagen tijdens een periode van tijdelijke werkloosheid, bedoeld in artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen;
18° een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4 (...); <KB 2006-02-14/39, art. 1, 1°, 041; Inwerkingtreding : 25-07-2004>
(19° een adoptieverlof.) <KB 2006-02-14/39, art. 1, 2°, 041; Inwerkingtreding : 25-07-2004>
[1 20° de periodes van tijdelijke aanpassing van de arbeidsduur, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
21° de periodes van vermindering van de arbeidsprestaties, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[2 22° het verlof voor pleegzorg bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]2
[3 23° het gecumuleerde totaal van de borstvoedingspauzes zoals voorzien bij de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad en bindend verklaard bij koninklijk besluit van 21 januari 2002, die een recht op borstvoedingspauzes invoert;]3
[6 24° pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]6
----------
(1)<KB 2009-12-30/06, art. 2, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 5, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 1, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 1, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2017-02-09/18, art. 1, 054; Inwerkingtreding : 01-07-2015>
(6)<KB 2019-12-20/31, art. 1, 058; Inwerkingtreding : 01-01-2020>
```

### chamber-doc-53-3053-001 p-7b6e36923be69ce5e564b658 (context by lk-b22b6eff-cefa-4e3f-b884-259556661389)

```text
Art. 11 Art. 11
Dans la même section 4, il est inséré un article In dezelfde afdeling 4, wordt een artikel 31sexies
31sexies rédigé comme suit: ingevoegd, luidende:
“Art. 31sexies. § 1er. Toute personne visée à l’article “Art. 31sexies. § 1. Elke persoon bedoeld in artikel
31bis, § 1er, alinéa 1er, qui se présente sur un chantier 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke
temporaire ou mobile est tenue d’enregistrer immédia- of mobiele bouwplaats is ertoe gehouden onmiddellijk
tement et quotidiennement sa présence sur le chantier. en dagelijks zijn aanwezigheid op de bouwplaats te
registreren.
```

### chamber-doc-53-3053-001 p-952b56f6c6975de8ab80b15a (cited by lk-b22b6eff-cefa-4e3f-b884-259556661389)

```text
§ 2. L’employeur est responsable de la remise du § 2. De werkgever is verantwoordelijk voor de afle-
moyen d’enregistrement à ses travailleurs, qui est vering van het registratiemiddel aan zijn werknemers,
compatible avec l’appareil d’enregistrement utilisé sur dat compatibel is met het op de bouwplaats gebruikte
le chantier. registratieapparaat.
Le maître d’œuvre chargé de l’exécution, l’entrepre- De bouwdirectie belast met de uitvoering, de aan-
neur ou le sous-traitant qui fait appel à un indépendant nemer of de onderaannemer die een beroep doet op
est responsable de la remise du moyen d’enregistre- een zelfstandige is verantwoordelijk voor de aflevering
ment à l’indépendant, qui est compatible avec l’appareil van het registratiemiddel aan deze zelfstandige, dat
d’enregistrement utilisé sur le chantier. compatibel is met het op de bouwplaats gebruikte
registratieapparaat.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
38 DOC 53 3053/001
Le Roi détermine par arrêté délibéré en Conseil des De Koning bepaalt, na advies van de Commissie voor
ministres, après avis de la Commission de la protection de bescherming van de persoonlijke levenssfeer, bij een
de la vie privée, qui est responsable de la remise du besluit vastgesteld na overleg in de Ministerraad, voor
moyen d’enregistrement pour les autres personnes. de andere personen, wie verantwoordelijk is voor de
aflevering van het registratiemiddel.
Le Roi détermine également par arrêté délibéré en De Koning bepaalt ook, na advies van de Commissie
Conseil des ministres, après avis de la Commission de voor de bescherming van de persoonlijke levenssfeer,
la protection de la vie privée, ce qu’il faut entendre par bij een besluit vastgesteld na overleg in de Ministerraad,
```

### chamber-doc-53-3053-001 p-e0feaf5ee280b23672ece7f2 (context by lk-b22b6eff-cefa-4e3f-b884-259556661389)

```text
cette compatibilité. wat er onder deze compatibiliteit wordt verstaan.
```

### chamber-doc-53-3053-001 p-a737d603da2feb68ec895ec6 (context by lk-b22b6eff-cefa-4e3f-b884-259556661389)

```text
données. A cet effet des clauses spécifiques peuvent kunnen in de overeenkomsten specifieke clausules
être reprises dans les contrats. worden opgenomen.
Enfin tout entrepreneur ou sous-traitant a l’obligation Tenslotte heeft elke aannemer, respectievelijk on-
de veiller à ce que des personnes qui seront présentes deraannemer de verplichting er voor te zorgen dat
pour leur compte sur le chantier soient enregistrées personen die in zijn opdracht zullen aanwezig zijn op
avant d’accéder au chantier. de bouwplaats, geregistreerd worden, vooraleer zij de
bouwplaats betreden.
```

### chamber-doc-53-3053-001 p-50979f4bb1bd747bfff41914 (cited by lk-b22b6eff-cefa-4e3f-b884-259556661389)

```text
Article 11 Artikel 11
L’article 31sexies stipule que toute personne qui Artikel 31sexies bepaalt dat elke persoon die zich
se présente sur un chantier temporaire ou mobile doit aanbiedt op een tijdelijke of mobiele bouwplaats on-
immédiatement être enregistrée. Pour ce faire, elles middellijk moet geregistreerd worden. Hiertoe moeten
doivent pouvoir disposer d’un moyen d’enregistrement zij beschikken over een met het systeem compatibel
compatible avec le système. Il est précisé dans le texte registratiemiddel. Er wordt gepreciseerd in de tekst dat
qu’il sagit des personnes visées à l’article 31bis, § 1er, het gaat om de personen bedoeld in artikel 31bis, § 1,
alinéa 1er. Il s’agit donc de toute personne qui pénètre eerste lid. Het gaat dus om alle personen die de bouw-
sur le chantier et qui y exécutera certaines tâches. plaats betreden en daar bepaalde opdrachten zullen
Cette précision est nécessaire pour éviter qu’un visiteur uitvoeren. Deze precisering is noodzakelijk om te ver-
occasionnel ou que le maître d’ouvrage (qui ne serait mijden dat een toevallige bezoeker of de opdrachtgever
pas entrepreneur pour son chantier) doive enregistrer (die geen aannemer voor zijn bouwplaats zou zijn) zijn
sa présence. aanwezigheid zou moeten registreren.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 19
L’employeur est responsable de la remise de badges De werkgever is verantwoordelijk voor de aflevering
ou d’autres moyens d’enregistrement à ses travailleurs. van de badges of andere registratiemiddelen aan zijn
Ceux-ci doivent être compatibles avec le système werknemers. Deze dienen compatibel te zijn met het op
d’enregistrement utilisé sur le chantier. de bouwplaats gebruikte registratiesysteem.
Lorsqu’il est fait appel à des indépendants, les per- Wanneer een beroep gedaan wordt op zelfstandigen
```

### chamber-doc-53-3053-001 p-6c74bc426594fc00257ceb62 (cited by lk-b22b6eff-cefa-4e3f-b884-259556661389)

```text
sonnes qui sollicitent ces indépendants doivent leur four- moeten de personen die op deze zelfstandigen een
nir des moyens d’enregistrement compatibles. Il s’agit, beroep doen hen compatibele registratiemiddelen be-
selon le cas, du maître d’œuvre chargé de l’exécution, zorgen. Het gaat hier, al naargelang het geval, om de
de l’entrepreneur ou du sous-traitant, qui a conclu un bouwdirectie belast met de uitvoering, de aannemer
contrat avec cet indépendant. of de onderaannemer die met deze zelfstandige een
overeenkomst heeft gesloten.
Lorsque d ’autres personnes que les personnes Wanneer ook andere personen dan de voormelde
mentionnées ci-dessus sont obligées d’enregistrer leur verplicht worden om hun aanwezigheid te registreren,
présence, la personne qui doit leur fournir le moyen zal de persoon die hen de registratiemiddelen moet
d’enregistrement sera désignée par arrêté royal délibéré bezorgen worden aangeduid bij in Ministerraad overlegd
en Conseil des ministres. Un même arrêté fixera les koninklijk besluit. Bij eenzelfde besluit worden de regels
règles de compatibilité avec le système. inzake de compatibiliteit met het systeem vastgesteld.
```

### chamber-doc-53-3053-001 p-85c2dba64e4410dc3f6f2e86 (context by lk-b22b6eff-cefa-4e3f-b884-259556661389)

```text
Article 12 Artikel 12
L’article 31septies énumère un certain nombre de Artikel 31septies somt een aantal rechten op voor de
droits pour les inspecteurs sociaux et les institutions de sociale inspecteurs en instellingen voor sociale zeker-
sécurité sociale. Étant donné que les données qui sont heid. Aangezien de gegevens die opgenomen zijn in het
reprises dans le système d’enregistrement sont des registratiesysteem persoonsgegevens zijn, is het van
données personnelles, il est important que la possibilité belang dat de mogelijkheid voor de sociaal inspecteurs
pour les inspecteurs sociaux de consulter ces données, om deze gegevens te raadplegen, uit te wisselen en te
de les échanger et de les utiliser soit reprise dans la loi gebruiken in de wet zelf wordt opgenomen. Uiteraard
même. Ce droit est bien sûr lié aux missions qu’ils ont is dit recht gebonden aan de opdrachten die zij hebben
lors de l’exercice de leur fonction en tant que fonction- bij de uitoefening van hun functie als met het toezicht
naire chargé de la surveillance. En outre, l’échange de belaste ambtenaar. Daarnaast wordt eveneens voor-
données avec des services d’inspection étrangers est zien in de uitwisseling van gegevens met buitenlandse
également prévu. inspectiediensten.
La consultation des données par les personnes De consultatie van de gegevens door personen die
impliquées dans les activités sur le chantier sera réglée betrokken zijn bij de activiteiten op de bouwplaats zal
par arrêté délibéré en Conseil des ministres. Chaque geregeld worden bij in Ministerraad overlegd besluit.
acteur doit en effet pouvoir avoir accès aux données Elke actor moet immers toegang hebben tot gegevens
qui sont importantes pour lui permettre de respecter die van belang zijn voor de uitvoering van zijn eigen
ses propres obligations. verplichtingen.
D’une part, les personnes mentionnées à l’article Enerzijds moeten de personen zoals opgesomd in
```

### chamber-doc-53-3053-001 p-140e9d47a03416ebbec2e0e2 (context by lk-b22b6eff-cefa-4e3f-b884-259556661389)

```text
tard être étendue à d’autres chantiers. dan 800 000 €, maar die later kan uitgebreid worden
naar andere bouwplaatsen.
Ce système permet d’avoir une image claire des Dit systeem maakt het mogelijk een duidelijk beeld
personnes qui sont, à un moment donné, présentes sur te krijgen van de personen die op een bepaald mo-
un chantier, si elles travaillent en tant que travailleur ou ment aanwezig zijn op een bouwplaats, of zij werken
indépendant et pour qui elles exécutent des travaux. als werknemer of zelfstandige en voor wie zij werken
Ces données sont reprises dans une base de données. uitvoeren. Deze gegevens worden opgenomen in een
Outre cette base de données, le système d’enregis- gegevensbank. Naast deze gegevensbank bestaat
trement comprend un appareil d’enregistrement et un het registratiesysteem uit een registratieapparaat en
moyen d’enregistrement. een registratiemiddel.
Le maître d’œuvre chargé de l’exécution met De bouwdirectie belast met de uitvoering stelt het
l’appareil d’enregistrement à disposition de l’entre- registratieapparaat ter beschikking van de aannemer
preneur à qui ce maître d’œuvre fait appel. À leur op wie deze bouwdirectie een beroep doet. Op hun
tour, l’entrepreneur et chaque sous-traitant suivant met beurt stellen de aannemer en elke volgende aan-
l’appareil d’enregistrement à disposition de leurs sous- nemer het registratieapparaat ter beschikking van
traitants. De la sorte, l’appareil d’enregistrement est hun eigen onderaannemers op wie ze een beroep
mis à disposition de toute la chaîne de sous-traitance doen. Zo is het registratieapparaat ter beschikking
du maître d’oeuvre chargé de l’exécution. gesteld van de hele onderaannemingsketen van de
bouwdirectie belast met de uitvoering.
Le moyen d’enregistrement permet à chaque per- Het registratiemiddel laat toe dat elke persoon die
```

### chamber-doc-53-3053-001 p-07885e2068cc65c96076895c (cited by lk-b22b6eff-cefa-4e3f-b884-259556661389)

```text
sonne qui se trouve sur le chantier et qui est visée dans zich op de bouwplaats bevindt en die bedoeld wordt
le projet de loi d’enregistrer sa présence. Chaque em- in het wetsontwerp, zijn aanwezigheid registreert. Elke
ployeur veille à ce que ses travailleurs disposent de ce werkgever zorgt er voor dat zijn werknemers over dit
moyen d’enregistre-ment. Le maître d’œuvre chargé registratiemiddel beschikken. De bouwdirectie belast
de l’exécution, l’entrepreneur ou le sous-traitant qui met de uitvoering, de aannemer of onderaannemer
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 5
fait appel à un indépendant veille à ce que ce moyen die een beroep doet op een zelfstandige zorgt er
d’enregistrement soit fourni à cet indépendant. voor dat dit registratiemiddel wordt bezorgd aan deze
zelfstandige.
Le projet de loi permet l’utilisation d’un autre sys- Het wetsontwerp laat toe een ander registratiesys-
tème d’enregistrement, pour autant que ce système teem te gebruiken, voor zover dit systeem gelijkwaar-
offre des garanties équivalentes. dige waarborgen biedt.
Une nouvelle disposition de ce projet de loi précise Een nieuwe bepaling in dit wetsontwerp preciseert
à qui incombe les obligations en relation avec l’enre- bij wie de verplichtingen in verband met de aanwe-
gistrement des présences, en ce qui concerne les zigheidsregistratie berusten, wat de uitzendkrachten
travailleurs intérimaires présents sur le chantier. betreft die aanwezig zijn op de bouwwerf.
L’élaboration concrète du système se fera par De concrete uitwerking van het systeem zal ge-
arrêté royal. beuren bij koninklijk besluit.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
```

### chamber-doc-53-3053-001 p-45c3ee7d2b490adc58304418 (context by lk-b22b6eff-cefa-4e3f-b884-259556661389)

```text
6 DOC 53 3053/001
EXPOSÉ DES MOTIFS MEMORIE VAN TOELICHTING
MESDAMES, MESSIEURS, DAMES EN HEREN,
Le présent projet de loi a pour objectif de simpli- Dit ontwerp van wet heeft tot doel de verschillende
fier et d’harmoniser les différentes déclarations qui aangiftes die in toepassing van verschillende wetge-
doivent être effectuées en vertu de différentes légis- vingen (sociale zekerheid en welzijn op het werk), bij
lations (sécurité sociale et bien-être au travail), auprès verschillende instanties (RSZ, algemene directie toe-
d’instances différentes (l’ONSS, la direction générale zicht welzijn op het werk van de FOD Werkgelegenheid,
contrôle du bien-être au travail du SPF Emploi, Travail Arbeid en Sociaal overleg en het Nationaal Actiecomité
et Concertation sociale et le Comité National d’Action voor Veiligheid en hygiëne in het bouwbedrijf) moeten
pour la sécurité et l’hygiène dans la Construction). A cet gebeuren te harmoniseren en te vereenvoudigen.
effet, un certain nombre de modifications sont apportées Hiertoe worden een aantal wijzigingen aangebracht in
dans plusieurs lois. meerdere wetten.
Ce projet a, de plus, pour objectif d’introduire un sys- Dit ontwerp heeft bovendien tot doel een elektronisch
tème électronique d’enregistrement des personnes qui systeem voor de registratie van personen die aanwezig
sont présentes sur les chantiers temporaires ou mobiles. zijn op tijdelijke of mobiele bouwplaatsen in te voeren.
Un pareil système d’enregistrement électronique Een dergelijk systeem van elektronische registra-
des présences a déjà été inséré par la loi du 27 dé- tie van aanwezigheden werd eerder reeds ingevoerd
cembre 2012 établissant l’enregistrement électronique door de wet van 27 december 2012 tot invoering van
des présences sur les chantiers temporaires ou mobiles. de elektronische registratie van aanwezigheden op
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (context by lk-b22b6eff-cefa-4e3f-b884-259556661389)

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

### welfare-act-1996 p-47634b600e5998c07f35c260 (cited by lk-b22b6eff-cefa-4e3f-b884-259556661389)

```text
Art. 31octies. [1 De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014>
Afdeling 5. [1 - Coördinatiestructuur]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 14, 026; Inwerkingtreding : 01-04-2014>
```

### welfare-act-1996 p-759e811ed8ffedaf490a8bdf (context by lk-b22b6eff-cefa-4e3f-b884-259556661389)

```text
Art. 32. De Koning bepaalt vanaf welke omvang van de bouwplaats, een coördinatiestructuur op de bouwplaats wordt opgericht.
Hij bepaalt eveneens, rekening houdend met de omvang van de bouwplaats en de risicograad, de voorwaarden en de nadere regelen betreffende de instelling van deze coördinatiestructuur op de bouwplaats.
HOOFDSTUK Vbis.[1 - Bijzondere bepalingen betreffende de preventie van psychosociale risico's op het werk, waaronder stress, geweld, pesterijen en ongewenst seksueel gedrag op het werk.]1
----------
(1)<W 2014-02-28/21, art. 4, 029; Inwerkingtreding : 01-09-2014>
Afdeling 1. [1 - Algemeenheden.]1
----------
(1)<W 2014-02-28/21, art. 5, 029; Inwerkingtreding : 01-09-2014>
Onderafdeling 1. [1 - Definitie van psychosociale risico's op het werk.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 6, 029; Inwerkingtreding : 01-09-2014>
```

### annual-holidays-royal-decree-1967 p-fd9a290e39acb66cf66f57fe (cited by lk-b381ba07-d1af-448c-9fe0-e15c7f169a14, lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 48.[1 Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verworven vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt.
Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt.
De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2023-09-28/06, art. 2, 064; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-56987bf24b6df849c53404e2 (cited by lk-b381ba07-d1af-448c-9fe0-e15c7f169a14, lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 49.[1 De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij het vakantiefonds verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken en na de inhouding voorzien bij artikel 15 te hebben gedaan. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2023-09-28/06, art. 3, 064; Inwerkingtreding : 01-01-2023>
Afdeling II- Aanvullende vakantie der jeugdige bedienden.
```

### annual-holidays-royal-decree-1967 p-095f7ad0064a182bc2470f9f (context by lk-b381ba07-d1af-448c-9fe0-e15c7f169a14)

```text
Art. 50. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
```

### holiday-royal-decree-2023-09-28 p-c63f90f97839e0e02b7b7316 (context by lk-b381ba07-d1af-448c-9fe0-e15c7f169a14, lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 3. Artikel 49 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 15 mei 1995, wordt vervangen als volgt:
"De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij het vakantiefonds verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken en na de inhouding voorzien bij artikel 15 te hebben gedaan. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### holiday-royal-decree-2023-09-28 p-bfcf92a98e2e2a957f464807 (cited by lk-b381ba07-d1af-448c-9fe0-e15c7f169a14, lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 4. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-09-28 p-ccb139501b9d650fe25c7ac1 (context by lk-b381ba07-d1af-448c-9fe0-e15c7f169a14, lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 5. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### annual-holidays-royal-decree-1967 p-72b21b0eedad62f37b63d4b0 (context by lk-b381ba07-d1af-448c-9fe0-e15c7f169a14)

```text
Art. 14.(Het bedrag van het vakantiegeld van de arbeider is gelijk aan (15,38 pct.) van de lonen van het vakantiedienstjaar die tot basis hebben gediend voor de berekening van de bijdrage verschuldigd voor de samenstelling van dit vakantiegeld, eventueel vermeerderd met een fictief loon voor met (dagen normale werkelijke arbeid) gelijkgestelde inactiviteitsdagen.) <KB 20-7-1970, art. 4> <KB 2001-06-13/32, art. 2, 032; Inwerkingtreding : 01-01-2001> <KB 2001-06-10/60, art. 11, 034; Inwerkingtreding : 01-01-2003>
Onverminderd de bepalingen van artikel 33 is het vakantiegeld verschuldigd zelfs bij ontstentenis van het recht op vakantie bij toepassing van artikel 35.
[1 In afwijking van het eerste lid wordt de loontoeslag voorzien bij de collectieve arbeidsovereenkomst gesloten krachtens artikel 353bis /4 van de programmawet van 24 december 2002 gedurende de periodes van tijdelijke aanpassing van de crisisarbeidsduur niet in aanmerking genomen voor de berekening van het vakantiegeld van de werknemer.]1
----------
(1)<KB 2009-12-30/06, art. 1, 044; Inwerkingtreding : 01-07-2009>
```

### pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 p-7016f27d2a72432fc33ec5b7 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 p-f1ae2f069529a56d436275b4 (cited by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 14 september 2023, du 14 septembre 2023, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’octroi d’une
toekenning van een promotievergoeding voor het bouwbedrijf. indemnité de promotion à la construction.
BELGISCH STAATSBLAD — 02.05.2024 — MONITEUR BELGE 48943
```

### pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 p-cccd41c7071e51b3dc6ffae4 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 26 maart 2024. Donné à Bruxelles, le 26 mars 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 14 september 2023 Convention collective de travail du 14 septembre 2023
Toekenning van een promotievergoeding voor het bouwbedrijf Octroi d’une indemnité de promotion à la construction (Convention
(Overeenkomst geregistreerd op 31 oktober 2023 onder het nummer enregistrée le 31 octobre 2023 sous le numéro 183495/CO/124)
183495/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 p-636bcc417893d212870a7c6e (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 18. De promotievergoeding wordt gefinancierd door de for- Art. 18. L’indemnité de promotion est financée par la cotisation
faitaire bijdrage verschuldigd aan Constructiv (collectieve arbeidsover- forfaitaire due à Constructiv (convention collective de travail du
eenkomst van 3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan 3 juin 2004 fixant la cotisation forfaitaire due à Constructiv; numéro
het Constructiv; registratienummer: 72150/CO/124). d’enregistrement 72150/CO/124).
HOOFDSTUK VIII. — Geldigheidsduur CHAPITRE VIII. — Durée de validité
```

### pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 p-facccf0d5e534693f7175814 (cited by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 19. Deze collectieve arbeidsovereenkomst vervangt de collec- Art. 19. Cette convention collective de travail remplace la conven-
tieve arbeidsovereenkomst van 30 september 2019 betreffende de tion collective de travail du 30 septembre 2019 relative à l’octroi d’une
toekenning van een promotievergoeding voor het bouwbedrijf (regis- indemnité de promotion à la construction (numéro d’enregistrement :
tratienummer: 155203/CO/124). Ze treedt in werking op 1 januari 2023. 155203/CO/124). Elle entre en vigueur le 1er janvier 2023. Cela veut
Dit betekent concreet dat de aanpassing van het maximumbedrag van dire concrètement que l’adaptation du montant maximal de l’indemnité
de vergoeding en de nieuwe toekenningsvoorwaarden voor een groene et les nouvelles conditions d’octroi pour un prêts vert ou énergie fixées
en energielening bepaald bij deze collectieve arbeidsovereenkomst par cette convention collective de travail s’appliquent à l’octroi de
gelden voor de toekenning van de promotievergoeding voor de l’indemnité de promotion pour les exercices 2022 (payable en 2023) et
ultérieurs.
dienstjaren 2022 (betaalbaar in 2023) en later.
Zij wordt gesloten voor een onbepaalde tijd en kan bij eenparig Elle est conclue pour une durée indéterminée et peut être dénoncée
akkoord van de partijen worden opgezegd met in achtneming van een de l’accord unanime des parties moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée, adressée au prési-
aangetekende schrijven, gericht aan de voorzitter van het Paritair dent de la Commission paritaire de la construction.
Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit Vu pour être annexé à l’arrêté royal du 26 mars 2024.
van 26 maart 2024.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
```

### pc124-cao-2023-09-14-promotion-allowance-binding-royal-decree-2024-03-26 p-c7ef5e9eae94f2b1517792fd (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2024/201538] [2024/201538]
26 MAART 2024. — Koninklijk besluit waarbij algemeen verbindend 26 MARS 2024. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 16 okto- collective de travail du 16 octobre 2023, conclue au sein de la
ber 2023, gesloten in het Paritair Subcomité voor de terugwinning Sous-commission paritaire pour la récupération de chiffons, rela-
van lompen, betreffende SWT- zwaar beroep en nachtarbeid (1) tive au RCC - métier lourd et travail de nuit (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-basic-safety-cao-binding-2024-02-21 p-cbf01bad75754215a5b5da84 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
21 FEBRUARI 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-basic-safety-cao-binding-2024-02-21 p-f0e70de9983ded90a29997a0 (cited by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e8e6fbefd4eaab90e1499abd (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 21 februari 2024.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 14 september 2023
Wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (Overeenkomst geregistreerd op 31 oktober 2023 onder het nummer 183496/CO/124)
```

### pc124-basic-safety-cao-binding-2024-02-21 p-d44663b779870467cbc263ea (cited by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2024200697
Publicatie van 6 maart 2024
2024200697
```

### pc124-basic-safety-cao-binding-2024-02-21 p-dad394501340f0f18b9483f7 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 6. Artikel 14 van de voormelde collectieve arbeidsovereenkomst van 12 mei 2002 wordt vervangen door de volgende bepaling :
"Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv wordt belast met een evaluatie om de 2 jaar van de toepassing van deze overeenkomst en van de opleidingen die door deze overeenkomst worden georganiseerd.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-bc4991cfb8ef381c0eb2008e (cited by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Art. 7. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 15 april 2023. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 21 februari 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-basic-safety-cao-binding-2024-02-21 p-6fe461a171376d6f6283c0a6 (context by lk-c53a394b-c673-48db-abbd-352eef4d81d3)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-03-06&lg_txt=N&numac_search=2024200697 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 6 maart 2024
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

### annual-holidays-royal-decree-1967 p-4eb1c4824bccd0468c942afe (context by lk-f4987886-0d4d-4282-a8bd-4dd360b6ad41)

```text
Art. 47. Het dagelijks bedrag der fictieve wedde voor met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking is gelijk aan de aan de bediende (of aan de leerling-bediende) verschuldigde dagelijkse wedde op het ogenblik dat de tot gelijkstelling aanleiding gevende gebeurtenis zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995> <KB 2001-06-10/60, art. 27, 034; Inwerkingtreding : 01-01-2003>
Voor de bedienden wier wedde evenwel volledig veranderlijk is (provisies, premiën, percenten, kortingen, enz.), is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde die effectief verdiend werd in de loop der twaalf maanden die voorafgaan aan de maand waarin de gebeurtenis die tot gelijkstelling aanleiding geeft, zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995>
Is de bediende minder dan twaalf maanden werkzaam geweest bij de werkgever die hem op het ogenblik van de tot gelijkstelling aanleiding gevende gebeurtenis in dienst heeft, dan is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde bij deze werkgever verdiend gedurende de maanden die de maand voorafgaan waarin de tot gelijkstelling aanleiding gevende gebeurtenis zich voorgedaan heeft.
Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van het eerste lid van dit artikel toegepast en voor het veranderlijk gedeelte de bepalingen van het tweede en het derde lid, onder voorbehoud van andere bepalingen die bij collectieve overeenkomst worden getroffen.
```

