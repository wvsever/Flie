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
  "seconds": 22.6,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 }
]
```

## lk-1a8ff38e-abec-443a-af85-2af7d5816c8f

- inputSha256: `8b81d948dab514016fe1c779f156eeea39fb0ce491ab36ffc307d0e72a2d12cf`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b8f90bb5e16cc97e4971b681 (context), employment-contracts-act-1978/p-c31e1b75796fc2a909e390ed (cited), employment-contracts-act-1978/p-338c65a89b82c464c2010fef (cited), employment-contracts-act-1978/p-1f301fb5cb41c4ecdc16a91e (context), notice-periods-act-2026-06-03/p-b57cc5ba3d42dee95cfef2d1 (context), notice-periods-act-2026-06-03/p-5924b8ff13a9595089b4c1ac (cited), notice-periods-act-2026-06-03/p-a1c66ca599918dddd4a37320 (context), notice-periods-act-2026-06-03/p-8f6ddfbd2569525680e0a833 (context), notice-periods-act-2026-06-03/p-d3c8f9a36e52ed883cc9a477 (cited), notice-periods-act-2026-06-03/p-6ed6a3e11f7bc9913bb85ce6 (cited), notice-periods-act-2026-06-03/p-5e2f9c5b1f177cf11446d2bf (context), notice-periods-act-2026-06-03/p-ecd43189223350b647dbfd44 (context), notice-periods-act-2026-06-03/p-230115811614637416317aae (cited), notice-periods-act-2026-06-03/p-1da7cae447e3176d6d4514e5 (cited), unified-status-act-2013-12-26/p-cee909f21de8182fbac08cee (context), unified-status-act-2013-12-26/p-127dbfd51e6ad65aef7922ea (cited), unified-status-act-2013-12-26/p-143605cc87fbda2795384171 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), economic-growth-social-cohesion-act-2018-03-26/p-05a8188a9f5958e25e091162 (context), economic-growth-social-cohesion-act-2018-03-26/p-32fa47e567caad6a41a17bc4 (cited), economic-growth-social-cohesion-act-2018-03-26/p-6bee939b0777ada28605c66b (cited), economic-growth-social-cohesion-act-2018-03-26/p-8a3a8d9bc83da0e0a96e7d51 (cited), economic-growth-social-cohesion-act-2018-03-26/p-eb95eb4300233878edb21057 (context), economic-growth-social-cohesion-act-2018-03-26/p-9c1dd34612dd5edbcf79a246 (context), economic-growth-social-cohesion-act-2018-03-26/p-6b5533515547a569f75a1064 (cited), economic-growth-social-cohesion-act-2018-03-26/p-9e0a478e383b35ce0a15cdba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1a8ff38e-abec-443a-af85-2af7d5816c8f","kind":"threshold","title":"Statutory notice periods by seniority (employer and employee notice), capped at 52 weeks for contracts starting from 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anci"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anci"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e10","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Publicatie: 15 juni 2026"},{"id":"e11","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Inwerkingtreding : 1 augustus 2026"},{"id":"e12","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden anci"},{"id":"e13","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet."},{"id":"e14","sourceId":"notice-periods-act-2026-06-03","passageId":"p-6ed6a3e11f7bc9913bb85ce6","quote":"Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e15","sourceId":"notice-periods-act-2026-06-03","passageId":"p-230115811614637416317aae","quote":"ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:"},{"id":"e16","sourceId":"notice-periods-act-2026-06-03","passageId":"p-1da7cae447e3176d6d4514e5","quote":"ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:"},{"id":"e17","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden anci"},{"id":"e18","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anci"},{"id":"e19","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anci"},{"id":"e20","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>"},{"id":"e22","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e23","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Het eerste deel wordt berekend in functie van de ononderbroken dienstanci"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum."},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e26","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :"},{"id":"e27","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e28","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;"},{"id":"e29","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;"},{"id":"e30","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e31","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;"},{"id":"e32","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6bee939b0777ada28605c66b","quote":"Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden."},{"id":"e33","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-8a3a8d9bc83da0e0a96e7d51","quote":"Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e34","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6b5533515547a569f75a1064","quote":"Publicatie: 30 maart 2018"}],"actor":{"text":"Employer or employee giving notice.","evidenceIds":["e1","e6"]},"action":{"text":"Must observe the art. 37/2 notice period based on seniority: employer notice from one week (< 6 months) rising stepwise to 15 weeks (4-5 years), then +3 weeks per started year, +2 from 20 years, +1 from 21 years; employee notice on a shorter separate scale.","evidenceIds":["e1","e2","e3","e6"]},"exceptions":[{"text":"Workers whose employment contract began before 1 January 2014 (Act of 26 December 2013, arts. 67 to 69, as the text reads since 28 October 2023): on dismissal by the employer the notice period is the sum of two parts. Part one is calculated on the uninterrupted seniority acquired on 31 December 2013 under the statutory, regulatory and collectively agreed rules of that date; part two on the seniority acquired from 1 January 2014 under the rules in force when notice is given, that is the art. 37/2 scale.","evidenceIds":["e22","e23","e24","e25"]}],"timing":[{"text":"For contracts whose performance starts from 1 June 2026: 52 weeks for 17 or more years of seniority, without further build-up.","evidenceIds":["e4","e5","e7"]},{"text":"The employer scale of § 1 and the employee scale of § 2 as archived carry amendment markers 4 and 5: Act of 3 June 2026, arts. 2 and 3, in force 1 August 2026. § 1/1 (52-week cap) carries marker 3: Act of 18 May 2026, art. 24, in force 1 June 2026.","evidenceIds":["e8","e9","e7"]},{"text":"Transitional rule of the Act of 3 June 2026 (art. 5): the notice periods that its changes introduce for workers with less than six months of seniority apply only to employment contracts whose performance, as agreed by employer and worker, starts from the date the Act enters into force. The Act was published on 15 June 2026 and enters into force on the first day of the second month after publication (art. 6), which Justel records as 1 August 2026. For contracts whose performance started before 1 August 2026, notice with less than six months of seniority therefore still follows the wording that applied before that date, whenever the notice is given: for employer notice the wording of the Act of 26 March 2018 and for employee notice the wording of the Act of 26 December 2013 (both in the next entry).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Earlier wording below six months of seniority: art. 37/2 as inserted by art. 3 of the Act of 26 December 2013 (in force 1 January 2014) set employer notice at two weeks under three months and four weeks from three to under six months, and employee notice at one week under three months and two weeks from three to under six months. The employee scale of § 2 kept that wording until the Act of 3 June 2026 replaced it. The first paragraph of § 1 (employer scale) was replaced in between by art. 2 of the Act of 26 March 2018 on the strengthening of economic growth and social cohesion: one week under three months of seniority, three weeks from three to under four months, four weeks from four to under five months and five weeks from five to under six months; from six months upwards its rows repeat the 2013 rows (six weeks from six to under nine months, up to fifteen weeks from four to under five years). That section of the Act entered into force on the first day of the second month after the month of publication (art. 4; published 30 March 2018, so 1 May 2018, as Justel also records), and notices notified before that date keep all their effects (art. 3): the 2018 employer rows apply by the date of the notice, to notices given from 1 May 2018. They remain the employer rows below six months for contracts whose performance started before 1 August 2026. From six months of seniority upwards the 2013 rows, the 2018 rows and the rows in force from 1 August 2026 are the same.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","The employee-notice scale continues in passages outside this package (only the first rows are in p-c31e1b75796fc2a909e390ed); arts. 37/1, 37/3, 37/4 and 37/6-37/9 not read.","No executable rule; empty collections do not imply absence.","Second-reader check 2026-12-08: added the entry-into-force footnotes from neighbouring passage p-338c65a89b82c464c2010fef (same article). The scales described here are the wording in force from 1 August 2026 (one week below six months of seniority); the scales that applied before that date and the Act of 3 June 2026 with its transitional rules (which notices or contracts the new scales apply to) were not found in the archive. Do not apply these figures to notices given before 1 August 2026 without reading that Act. The Act of 18 May 2026 is archived as source labour-act-2026-05-18 (art. 24, passage p-a0babd7ba82737b2e2054fbc) and matches § 1/1. The rest of the employee scale (up to thirteen weeks from eight years) and the § 3 counter-notice are in p-338c65a89b82c464c2010fef.","Update 2026-12-09: the Act of 3 June 2026 (notice-periods-act-2026-06-03) and the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel consolidated text updated to 23 November 2023) are now archived and were read. They settle the point left open on 8 December: the Act of 3 June 2026 changes only the rows below six months of seniority (art. 37/2 § 1 first paragraph, § 2 and § 3 third paragraph: one week), and its art. 5 limits the new rows to contracts whose performance starts from 1 August 2026, not to notices given from that date. So the one-week figures in this proposition must not be applied to a contract that started before 1 August 2026. Two timing entries and one exception (two-part calculation for contracts from before 2014) were added with quotes. Still open: [settled by the second update of 2026-12-09 below] the Act of 26 March 2018 is not archived, so the employer periods below six months that apply to contracts started between 1 May 2018 and 31 July 2026 cannot be read from the archive (only the 2014 wording and the wording from 1 August 2026 can); whether art. 5 also keeps the old § 3 counter-notice rows for older contracts follows from its wording ('the changes provided by this Act') but was not tested against the parliamentary documents. Not described here: art. 68, third paragraph (white-collar workers earning more than EUR 32,254 on 31 December 2013); art. 70 of the Act of 26 December 2013, which set shorter periods until 31 December 2017 for sectors whose notice periods had been fixed by royal decree, with a § 4 for workers on temporary and mobile work sites that the Constitutional Court annulled (judgment no. 116/2015, effects kept until 31 December 2017, according to Justel's note); art. 37/3 (no derogation by sector agreement).","Update 2026-12-09 (second): the Act of 26 March 2018 on the strengthening of economic growth and social cohesion is now archived (economic-growth-social-cohesion-act-2018-03-26, Justel Dutch text updated to 10 November 2022) and its title 2, chapter 1, section 1 (arts. 2 to 4, 'Wijziging opzeggingstermijnen') was read. It settles the point left open earlier that day: art. 2 replaced only the first paragraph of art. 37/2 § 1 (employer notice) and changed only the rows below six months of seniority, to one, three, four and five weeks (under three months, three to under four, four to under five, five to under six months); the section entered into force on 1 May 2018 (art. 4, publication of 30 March 2018) and applies by the date of the notice, since art. 3 only preserves notices notified before that date. The earlier statement that these periods 'cannot be read from the archive' is superseded, and its framing by contract start date was imprecise for the 2018 change: the 2018 rows applied to every employer notice given from 1 May 2018, whatever the start date of the contract, and since 1 August 2026 they continue to apply only to contracts whose performance started before that date (art. 5 of the Act of 3 June 2026). The timing entry on the earlier wording was corrected with quotes. The header date of the Act in Justel (9 April 2018) is the general commencement, not that of this section. Still open: the two-part calculation for contracts from before 2014 and the points listed as not described in the first update of 9 December are unchanged; the other sections of the 2018 Act were not read for this proposition.","Update 2026-12-10: two PC 124 notice decrees are now archived. The royal decree of 10 December 2012 (pc124-notice-periods-royal-decree-2012-12-10, in force 1 January 2013, based on arts. 61, § 1 and 64 of the Employment Contracts Act) set employer notice for PC 124 manual workers to whom the former art. 65/1 applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more), art. 3, passage p-29227defb532b364e6fda99e. The royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02) only repeals art. 3 of the royal decree of 13 January 1982 for PC 124 from 27 June 2013; the 1982 decree itself is not archived. No claim is added: whether and how these sector periods form part one of the two-part calculation for PC 124 manual workers hired before 2014 (together with art. 70 of the Act of 26 December 2013, still not described here) is a legal judgement outside this proposition, which states the general art. 37/2 scale. Do not compute a PC 124 part one from this proposition.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from economic-growth-social-cohesion-act-2018-03-26 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd

- inputSha256: `60680ea821c3b149d992e01c7449fccda0f44f43d436a945c5e79d307c51ef2a`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (cited), construction-works-act-1960/p-975d7e2cb4a7c33ccbc7c28b (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), labour-act-2026-05-18/p-1716dd217ba265e7c67b0859 (context), labour-act-2026-05-18/p-f8b8c21d2b3ecefc6036adf2 (cited), labour-act-2026-05-18/p-133366f3c17fbe7a268d210a (context), labour-act-2026-05-18/p-1fbc7e78e4b43d985f8c49e7 (context), labour-act-2026-05-18/p-ee2ac9d30f1dd5f007cf45eb (cited), labour-act-2026-05-18/p-a0babd7ba82737b2e2054fbc (context), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd","kind":"prohibition","title":"Ban on construction works on Saturdays, Sundays and public holidays (Act of 6 April 1960, art. 4, 2° to 4°, as in force from 1 June 2026): works covered by the Act may not be carried out on Saturday (or the part of Saturday on which construction workers have rest under the law or a generally binding joint-committee agreement), on Sunday, or on a public holiday or replacement day for which the person concerned is paid under the Public Holidays Act of 4 January 1974; derogations under working-time and rest-day legislation remain possible (art. 5) and infringements are handled under the Social Penal Code (art. 6); art. 4, 1° and art. 4bis were repealed from 1 June 2026 by arts. 19 and 20 of the Act of 18 May 2026, which leave 2° to 4° unchanged","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :"},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde"},{"id":"e3","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan;"},{"id":"e4","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zondags;"},{"id":"e5","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.)"},{"id":"e6","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen."},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-66615fc5718399624c7d620f","quote":"De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek."},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e11","sourceId":"labour-act-2026-05-18","passageId":"p-f8b8c21d2b3ecefc6036adf2","quote":"Afdeling 4. - Nachtarbeid"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-ee2ac9d30f1dd5f007cf45eb","quote":"Afdeling 5. - Beperking van de maximale duur van de opzeggingstermijn"},{"id":"e13","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e14","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"}],"actor":{"text":"Anyone carrying out works covered by the Act of 6 April 1960 (see its arts. 1-3).","evidenceIds":["e1"]},"action":{"text":"Do not carry out the covered works on Saturdays (or the part of Saturday that is rest time for construction workers by law or a generally binding collective agreement), on Sundays, or on public holidays or paid replacement days.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Infringements of the Act and its implementing decrees are detected, established and punished under the Social Penal Code.","evidenceIds":["e8"]}],"exceptions":[{"text":"Derogations in the laws and decrees on working time and rest days remain applicable (art. 5; see the separate proposition on notifying them).","evidenceIds":["e7"]}],"timing":[{"text":"Art. 4, 1° was repealed by art. 19 of the Act of 18 May 2026, which repeals point 1° only, so points 2° to 4° keep their wording. Art. 19 sits in section 4 (night work) of that Act, between the headings of sections 4 and 5, and art. 27 brings section 4 into force on 1 June 2026; the Justel note under art. 4 gives the same date. Art. 19 does not touch 2° to 4°; on the saved texts their wording, last amended in 1971 and 1978, is the one in force on 10 December 2026.","evidenceIds":["e6","e9","e10","e11","e12"]},{"text":"Art. 4bis was repealed by art. 20 of the same Act, in the same section, also from 1 June 2026.","evidenceIds":["e13","e14","e10"]}],"limitations":["Research package rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960). Assigned passages p-986609faabbe7913c762783c, p-fe1d1ca5e81626ec3fc990c0; art. 6 (p-66615fc5718399624c7d620f) is neighbouring context. Added on 10 December 2026 for the repeals: art. 4bis of the 1960 Act (p-971950b6d9bd33b7075df9f9) and arts. 19, 20 and 27 and the headings of sections 4 and 5 of the Act of 18 May 2026 (labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, p-85e756603e1922d816b60b99, p-c7941fd8be18b89d8707f501, p-f8b8c21d2b3ecefc6036adf2, p-ee2ac9d30f1dd5f007cf45eb).","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026; its list of amendments ends with the Act of 18 May 2026 (arts. 4 and 4bis). The wording of art. 4, 1° and art. 4bis before 1 June 2026 is not in the copy or in the Act of 18 May 2026; that the repeals sit in that Act's section on night work does not say what they provided, so no claim is made about them. Amendments published after the copies' update date of 1 June 2026 could not be checked on 10 December 2026 (the Justel site answered this environment with a bot check); on the saved texts the quoted provisions are the version in force on 10 December 2026, so far as no later amendment exists.","The exemptions of art. 3 (owner, mutual help, household works, ancillary works, self-employed working alone) limit who the ban reaches. Joint-committee 124 agreements allow specific Saturday work (for example students and up to 96 hours a year in listed cases), already proposed from other sources; how they interact with art. 4 is outside this proposition. The level of sanction in the Social Penal Code was not read. The royal decree of 17 January 2002 (pc124-working-day-limits-royal-decree-2002), which makes binding the PC 124 agreement extending the start and end limits of the working day, cites art. 4 of this Act as its basis; since the Saturday, Sunday and holiday points remain and point 1° is gone, whether those working-day limits still rest on the Act after 1 June 2026 was not checked here.","For Flie: an office warning when work is planned, or a worker records time, on a Saturday, Sunday or public holiday on a site the administrator marked as covered. The warning must not block the worker or rewrite the record, and must say that derogations may apply.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce

- inputSha256: `330d763963d7ced380cee7bee655d12ac8ead23705a6b30dc8fbc129adc77d6a`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-b5ba5eeb681e0dfd6db0b8ed (context), fps-employment-posting-sheet-pc124-en/p-17a0e00e2a07c11c2ffd4aa1 (cited), fps-employment-posting-sheet-pc124-en/p-fe51fc7a0168ae2eeca6b039 (cited), fps-employment-posting-sheet-pc124-en/p-be2ae0162b9b289cfe4a7154 (cited), fps-employment-posting-sheet-pc124-fr/p-bd602421f64c118b4668de02 (context), fps-employment-posting-sheet-pc124-fr/p-dbf3cc9ba37838441066c7d4 (cited), fps-employment-posting-sheet-pc124-fr/p-c8f623f83f1d5245a06805c7 (cited), fps-employment-posting-sheet-pc124-fr/p-0cd4f8345d5219d98c80b822 (context), fps-employment-posting-sheet-pc124-en/p-8652a895785e61eacc4b944c (context), pc124-cao-2009-05-14-seniority-bonus/p-65492bb022086b11994603a1 (cited), pc124-cao-2009-05-14-seniority-bonus/p-5fe4f31df8c59cdd3d586dea (context), pc124-cao-2009-05-14-seniority-bonus/p-23f290a7dfdcd896193d8dae (cited), pc124-cao-2009-05-14-seniority-bonus/p-8cf5419b2a4a576b619f69dc (cited), pc124-cao-2009-05-14-seniority-bonus/p-e66941a02872e23117b53828 (cited), pc124-cao-2009-05-14-seniority-bonus/p-30d88404ec1b8f2d002a1faa (cited), pc124-cao-2009-05-14-seniority-bonus/p-8e86ee5cb1c629bb58a47c23 (cited), pc124-cao-2009-05-14-seniority-bonus/p-d7ca0d1a511dd2581bb6583d (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-4e4723f304745cdb63c1b5b6 (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-8c0080f7e38e2009273a5b8e (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-d6b4668561f7394a4a660ae8 (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-cf710d441e444ff40c8f27d2 (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-df33359e71a8302b3ffa7051 (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-0ede01a00cdd76b42b4dc58f (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-b52d1f29ace498d874086b87 (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-8fb2f6bc016743cc5ebdebc9 (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-7668d6bb12729e12bd0883ad (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-0b59ab5e154cf147d108ec0d (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-d513229099e749bcbff60d59 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce","kind":"financial","title":"PC 124 seniority bonus: gross single premium of EUR 500 at 25 years and EUR 700 at 35 years of uninterrupted seniority, paid on the day reached or the next pay day","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-17a0e00e2a07c11c2ffd4aa1","quote":"Art. 2. The blue-collar worker who, as of 1st July 2009, has achieved an uninterrupted period of 25"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-17a0e00e2a07c11c2ffd4aa1","quote":"years of seniority in the same company shall be entitled to a gross single premium of EUR 500."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-17a0e00e2a07c11c2ffd4aa1","quote":"For this purpose, the blue-collar worker must have worked at least one day during the period of one"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-17a0e00e2a07c11c2ffd4aa1","quote":"The employer is required to pay the bonus on the day on which the worker acquires his seniority or, at"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fe51fc7a0168ae2eeca6b039","quote":"Art. 3. Without prejudice to Article 2, the blue-collar worker achieving, from 1st July 2009 on, an"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dbf3cc9ba37838441066c7d4","quote":"même entreprise, a droit à une prime unique brute de 500 EUR."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c8f623f83f1d5245a06805c7","quote":"ininterrompue de 35 ans dans la même entreprise, a droit à une prime unique brute de 700 EUR."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-be2ae0162b9b289cfe4a7154","quote":"Art. 4. The present collective labour agreement is of a suppletive nature."},{"id":"e9","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-65492bb022086b11994603a1","quote":"CAO van 14mei 2009 CCTdu14mei2009"},{"id":"e10","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-23f290a7dfdcd896193d8dae","quote":"malige brutopremie van 500 €. unique brute de 500 €."},{"id":"e11","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-23f290a7dfdcd896193d8dae","quote":"L'ouvrier doit à cet effet avoir travaillé au moins un"},{"id":"e12","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-23f290a7dfdcd896193d8dae","quote":"tard, lors du prochain jour de paie."},{"id":"e13","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-8cf5419b2a4a576b619f69dc","quote":"a droit à une prime unique brute de 700 €."},{"id":"e14","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-e66941a02872e23117b53828","quote":"vail a un caractère supplétif."},{"id":"e15","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-30d88404ec1b8f2d002a1faa","quote":"ne peuvent pas prétendre à la différence entre le"},{"id":"e16","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-8e86ee5cb1c629bb58a47c23","quote":"prétendre à la différence entre le montant tel que"},{"id":"e17","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-d7ca0d1a511dd2581bb6583d","quote":"treedt in werking op 1 juli 2009 en vervangt de CAO"},{"id":"e18","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-4e4723f304745cdb63c1b5b6","quote":"28 APRIL 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e19","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-4e4723f304745cdb63c1b5b6","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 14 mei 2009,"},{"id":"e20","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-4e4723f304745cdb63c1b5b6","quote":"BELGISCH STAATSBLAD — 16.06.2010 — MONITEUR BELGE"},{"id":"e21","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-cf710d441e444ff40c8f27d2","quote":"93291/CO/124)"},{"id":"e22","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-b52d1f29ace498d874086b87","quote":"1 juli 2009 en vervangt de collectieve arbeidsovereenkomst van"},{"id":"e23","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-7668d6bb12729e12bd0883ad","quote":"recht op een éénmalige brutopremie van 500 EUR."},{"id":"e24","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-0b59ab5e154cf147d108ec0d","quote":"ming bereikt, recht op een éénmalige brutopremie van 700 EUR;"},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer of a PC 124 manual worker reaching 25 or 35 years of uninterrupted seniority in the same company from 1 July 2009.","evidenceIds":["e1","e5"]},"action":{"text":"Must pay a gross single premium of EUR 500 (25 years) and EUR 700 (35 years, without prejudice to the 25-year premium).","evidenceIds":["e2","e5","e6","e7","e10","e13"]},"conditions":[{"text":"The worker must have worked at least one day in the year before the day the seniority is reached.","evidenceIds":["e3","e11"]},{"text":"The agreement (art. 4) and the sheet state that the CLA is suppletive; neither explains what that means for companies with their own scheme.","evidenceIds":["e8","e14"]}],"exceptions":[{"text":"Transitional (agreement arts. 5 and 6): workers who already received the seniority bonus for 25 years under the agreements of 2 June 2005 and 21 June 2007, or for 35 years under the agreement of 21 June 2007, or any equivalent advantage, cannot claim the difference between that amount and the amount of art. 2 or art. 3.","evidenceIds":["e15","e16"]}],"timing":[{"text":"Payable on the day the seniority is acquired or at the latest on the next pay day.","evidenceIds":["e4","e12"]},{"text":"The agreement is dated 14 May 2009 (93291/CO/124); it enters into force on 1 July 2009 and replaces the agreement of 21 June 2007 on the seniority bonus.","evidenceIds":["e9","e17"]},{"text":"Binding force: agreement 93291/CO/124 was made generally binding by the royal decree of 28 April 2010 (Gazette of 16 June 2010), which dates the agreement 14 May 2009 and reproduces it as annex with the amounts of EUR 500 and EUR 700. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2009, less than a year before 16 June 2010, so it binds all PC 124 employers and workers from 1 July 2009.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25","e26"]}],"quantities":[{"text":"EUR 500 gross at 25 years; EUR 700 gross at 35 years.","evidenceIds":["e2","e6","e7","e10","e13"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-be2ae0162b9b289cfe4a7154.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","CLA of 14 May 2009 (93291), in effect from 1 July 2009. The French sheet dates the CLA '19 mai 2009'; that is an error on the sheet, the agreement itself is dated 14 May 2009 in both languages. The agreement and the sheet call the CLA suppletive (art. 4, EN context passage p-be2ae0162b9b289cfe4a7154); what that means for companies with their own scheme is not explained. FR passages p-dbf3cc9ba37838441066c7d4 and p-c8f623f83f1d5245a06805c7 are the assigned parallels.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Text update 2026-12-08: the deposited text of agreement 93291/CO/124 (pc124-cao-2009-05-14-seniority-bonus, Dutch and French in two columns) is now archived. It settles the date (14 May 2009, not 19 May) and confirms EUR 500 at 25 years, EUR 700 at 35 years, the one-day-worked condition, the payment moment, the suppletive character and the start on 1 July 2009; the transitional arts. 5 and 6 were added as an exception. Still open: the royal decree declaring it binding (28 April 2010, Gazette 16 June 2010, according to the FOD WASO search) is not in the copy and was not read; later agreements amending or replacing 93291 were not searched for, so the amounts are those of 2009.","Update 2026-12-09: the royal decree of 28 April 2010 is now archived as pc124-seniority-bonus-cao-binding-2010-04-28 (Gazette of 16 June 2010, Dutch and French in two columns) and was read. It settles the point left open on 8 December: agreement 93291 is generally binding from 1 July 2009; the decree itself dates the agreement 14 May 2009, which confirms that '19 mai' on the French sheet is an error; the Gazette annex has the same amounts, the one-day-worked condition and art. 4 (suppletive). The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Still open: later agreements amending or replacing 93291 were not searched for, so the amounts are those of 2009; what 'suppletive' means for companies with their own scheme is still not explained.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13

- inputSha256: `61be1abfd8f22b22cb69e0bb8c9abab02033dda353d3ffbf822d68b0ffdc5d2e`
- dependencyDigests: `{}`
- passages: nar-cao-98-binding-royal-decree-2009-06-28/p-fa0dc80aa82c0bd75bc3888c (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-390c85ab44cfae2b887dd1b0 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-9967b8fb2f8602d2ba767ce0 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-0ba72f00b8fe57a147ab554b (context), nar-cao-98bis-binding-royal-decree/p-0bf548b4b8466329d4433128 (cited), nar-cao-98bis-binding-royal-decree/p-0325a09598a7521f177c334c (context), nar-cao-98bis-binding-royal-decree/p-8f064015c3def3e5ce308fdd (cited), nar-cao-98bis-binding-royal-decree/p-76449a3798067eaa40976d30 (context), nar-cao-98bis-binding-royal-decree/p-a223af9fdb541f796edc7bd8 (context), nar-cao-98bis-binding-royal-decree/p-43b41a0812ed56aa7fc19e24 (cited), nar-cao-98bis-binding-royal-decree/p-cfff90b2af1812ffddc76f8f (context), nar-cao-98ter-binding-royal-decree/p-ce91947b877ffddd96046846 (cited), nar-cao-98ter-binding-royal-decree/p-ec5467d87fb32be996214afe (context), nar-cao-98ter-binding-royal-decree/p-7f5886f6994629f85ded33c7 (cited), nar-cao-98ter-binding-royal-decree/p-25ccd029996920cbad3327d9 (context), nar-cao-98ter-binding-royal-decree/p-586aeeb93fece27620909009 (context), nar-cao-98ter-binding-royal-decree/p-341a923af0fd8cf608887150 (cited), nar-cao-98ter-binding-royal-decree/p-bfce02d3fb30f09c2d7c0c9d (context), nar-cao-98quater-binding-royal-decree/p-c6874a2f1c7be700e57f7ae8 (cited), nar-cao-98quater-binding-royal-decree/p-bdb071551c369ae0af1abc49 (context), nar-cao-98quater-binding-royal-decree/p-86f6fc0fa8b6b25f1ef7f817 (cited), nar-cao-98quater-binding-royal-decree/p-2c0f285dbe05bef0cf6ed745 (context), nar-cao-98quater-binding-royal-decree/p-7e3341965c1cb118b008acf1 (context), nar-cao-98quater-binding-royal-decree/p-926c821dae659c6152e6c31c (cited), nar-cao-98quater-binding-royal-decree/p-aa6783e725b8a85ec11c4a07 (context), nar-cao-98quinquies-binding-royal-decree/p-c4f1df8286b13d458fc8cfa1 (cited), nar-cao-98quinquies-binding-royal-decree/p-5c6bfb61da4b6a32d7f1ee80 (context), nar-cao-98quinquies-binding-royal-decree/p-6ba58bf9edc28d94a63e89c7 (cited), nar-cao-98quinquies-binding-royal-decree/p-099fa2cd2fb1d38ed95738e2 (context), nar-cao-98quinquies-binding-royal-decree/p-4007d099463a71e141308a51 (context), nar-cao-98quinquies-binding-royal-decree/p-78bd0146e62f2e5b7f60afc4 (cited), nar-cao-98quinquies-binding-royal-decree/p-d6e112d967411fc054a14f41 (context), nar-cao-98-6-binding-royal-decree/p-7329d59733de197a87da3b3b (cited), nar-cao-98-6-binding-royal-decree/p-30b91749a4e601443abab079 (context), nar-cao-98-6-binding-royal-decree/p-1ec87aac8db70a1702e6515d (cited), nar-cao-98-6-binding-royal-decree/p-1d78937227fd389374f7a8b5 (context), nar-cao-98-6-binding-royal-decree/p-3c817461f5d9f562cd611ce3 (context), nar-cao-98-6-binding-royal-decree/p-57fdc94e2ecd497d7a3640df (cited), nar-cao-98-6-binding-royal-decree/p-f1b03c69589d5da75389bed2 (context), nar-cao-98-7-binding-royal-decree/p-9b89e84d9261eef6c534f668 (cited), nar-cao-98-7-binding-royal-decree/p-ee7ca24a0d5aee308b5ab8db (context), nar-cao-98-7-binding-royal-decree/p-3ec08ae0a8e341f42ace8295 (cited), nar-cao-98-7-binding-royal-decree/p-4b580abee8b49c8279754b3d (context), nar-cao-98-7-binding-royal-decree/p-3a4e374f69739b707e031544 (context), nar-cao-98-7-binding-royal-decree/p-00ba43d494087481825e7e35 (cited), nar-cao-98-7-binding-royal-decree/p-8bfbfc214a0bd4724bfa31bf (context), nar-cao-98-8-binding-royal-decree/p-24a821084011ec46a41e6410 (cited), nar-cao-98-8-binding-royal-decree/p-7ba63ca8ba87eef5192a2642 (context), nar-cao-98-8-binding-royal-decree/p-8b851c0eba6efc98921ef842 (cited), nar-cao-98-8-binding-royal-decree/p-5de1a33250e2ad29345bc8f3 (context), nar-cao-98-8-binding-royal-decree/p-99b3db3348407e4c3656c3d6 (context), nar-cao-98-8-binding-royal-decree/p-3d19feb0d5ffac103379c165 (cited), nar-cao-98-8-binding-royal-decree/p-2d412b7d5ee77f640d75d2b4 (context), nar-cao-98-9-binding-royal-decree/p-640c6611ae21b30ca9d0f347 (cited), nar-cao-98-9-binding-royal-decree/p-f4dba7f3c4eb500407e70e26 (context), nar-cao-98-9-binding-royal-decree/p-38feeb012ece1c5ffd12c326 (cited), nar-cao-98-9-binding-royal-decree/p-5b58962afe2f3c8648e38d42 (context), nar-cao-98-9-binding-royal-decree/p-39801ae455d5a3d3e7970e7d (context), nar-cao-98-9-binding-royal-decree/p-2d95d8de8c154837fd79c9a9 (cited), nar-cao-98-9-binding-royal-decree/p-7db2e6487c1f6fe0fbea0f28 (context), nar-cao-98-10-binding-royal-decree/p-a72c68c258597ffc3a325072 (cited), nar-cao-98-10-binding-royal-decree/p-b3e7137ad4b7debb013d3a52 (context), nar-cao-98-10-binding-royal-decree/p-387addab5ad0f1507e32e625 (cited), nar-cao-98-10-binding-royal-decree/p-fce53c01e6a31e23dcf220e6 (context), nar-cao-98-10-binding-royal-decree/p-418fdbf0a8c6a33da728fa84 (context), nar-cao-98-10-binding-royal-decree/p-d6c885cff4c687baf82e9301 (cited), nar-cao-98-10-binding-royal-decree/p-848df57996a438754b2ac912 (context), nar-cao-98-11-binding-royal-decree/p-1440328e1fe9e65e39d44fc0 (cited), nar-cao-98-11-binding-royal-decree/p-b1498b677ceb930acab0a05f (context), nar-cao-98-11-binding-royal-decree/p-79b8ae31c4163189bd011428 (cited), nar-cao-98-11-binding-royal-decree/p-ece692ae53ccbed5feed3516 (context), nar-cao-98-11-binding-royal-decree/p-4239d03e7b615ff4bed59c27 (context), nar-cao-98-11-binding-royal-decree/p-8fd3eef2de1663bf6c6a96c0 (cited), nar-cao-98-11-binding-royal-decree/p-26d0e5390e141a63ce3e1972 (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-078bc36012699945ab3a048e (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-c8c41ec594c56cff3fc5e8f4 (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-f1edbaaf037d1fddbc033c6c (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-cdd8aad6fcd5f27157c0497b (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-1fa3e03fc7828621cdb9f92b (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-72626e88560c1320dd710dba (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-15d3e96dc609065281927e5f (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-ba66c865b45a030a31288ab4 (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-3eb9b22483b791b64c14a430 (context), nar-cao-98-eco-cheques-coordinated/p-e07471d84f5cdf2657b6e287 (cited), nar-cao-98-eco-cheques-coordinated/p-2e26fec89ff4f034a7919f3b (context), nar-cao-98-eco-cheques-coordinated/p-aca41d850a24ab74d1ce55da (cited), nar-cao-98-eco-cheques-coordinated/p-3e96ce6746c054e9321c8cf1 (cited), nar-cao-98-eco-cheques-coordinated/p-87e08f1213616fdda2974ddf (context), nar-cao-98-eco-cheques-coordinated/p-639bf1442b17d71fe1f5834f (context), nar-cao-98-binding-royal-decree-2009-06-28/p-2f838152824b158e1801f9cd (context), nar-cao-98-binding-royal-decree-2009-06-28/p-7951e68d5925203bd4b7c35e (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-5195610e57855aa4aa3f4587 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-b89479c0846d006c68adc35c (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-645a626208329011953d9970 (context), nar-cao-98bis-binding-royal-decree/p-e3d9287a0b6471a1e66c35aa (context), nar-cao-98bis-binding-royal-decree/p-7a34097b7b3ca0860d51fd29 (cited), nar-cao-98bis-binding-royal-decree/p-c645a61b5706043d231463a8 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-dc6c9939733605f84981d786 (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-bc2a5fac5f75e30364fa878c (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-b37ae64fa60f9d84ede1fa20 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-cdc8f33f4240d13ce158fdce (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-107d68eb2363a61a4aa2b5d0 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-be91438f23c8d1fa263e288e (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-898ea5fba0968a5a2fc78028 (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-07bbd872c96faeae45bce516 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-1cd9d78bb596ab27043a2022 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-af60c37b19c5bd0ac48987bc (cited), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-84d3114bca0d74baaf949805 (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-abea7509a58d40820fed0cdc (context), nar-cao-98-12-binding-royal-decree-gazette-2026-04-01/p-7f0b94d174dcc178b1b2f4a3 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13","kind":"reference","title":"National CAO no. 98 on eco-cheques: every amendment from 98bis (2010) to 98/12 (2026) was made generally binding by royal decree; entry-into-force dates and differences between the NAR coordinated text and the Gazette annexes","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-fa0dc80aa82c0bd75bc3888c","quote":"Inhoudstafel van 13 juli 2009"},{"id":"e2","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-9967b8fb2f8602d2ba767ce0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009"},{"id":"e3","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-0bf548b4b8466329d4433128","quote":"Inhoudstafel van 8 april 2011"},{"id":"e4","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-8f064015c3def3e5ce308fdd","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010"},{"id":"e5","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-43b41a0812ed56aa7fc19e24","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de ecocheques die vanaf 1 januari 2011 worden afgegeven."},{"id":"e6","sourceId":"nar-cao-98ter-binding-royal-decree","passageId":"p-ce91947b877ffddd96046846","quote":"Inhoudstafel van 12 mei 2015"},{"id":"e7","sourceId":"nar-cao-98ter-binding-royal-decree","passageId":"p-7f5886f6994629f85ded33c7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015"},{"id":"e8","sourceId":"nar-cao-98ter-binding-royal-decree","passageId":"p-341a923af0fd8cf608887150","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2015."},{"id":"e9","sourceId":"nar-cao-98quater-binding-royal-decree","passageId":"p-c6874a2f1c7be700e57f7ae8","quote":"Inhoudstafel van 2 juni 2016"},{"id":"e10","sourceId":"nar-cao-98quater-binding-royal-decree","passageId":"p-86f6fc0fa8b6b25f1ef7f817","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016"},{"id":"e11","sourceId":"nar-cao-98quater-binding-royal-decree","passageId":"p-926c821dae659c6152e6c31c","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2016."},{"id":"e12","sourceId":"nar-cao-98quinquies-binding-royal-decree","passageId":"p-c4f1df8286b13d458fc8cfa1","quote":"Inhoudstafel van 21 november 2017"},{"id":"e13","sourceId":"nar-cao-98quinquies-binding-royal-decree","passageId":"p-6ba58bf9edc28d94a63e89c7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017"},{"id":"e14","sourceId":"nar-cao-98quinquies-binding-royal-decree","passageId":"p-78bd0146e62f2e5b7f60afc4","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2017."},{"id":"e15","sourceId":"nar-cao-98-6-binding-royal-decree","passageId":"p-7329d59733de197a87da3b3b","quote":"Inhoudstafel van 10 september 2019"},{"id":"e16","sourceId":"nar-cao-98-6-binding-royal-decree","passageId":"p-1ec87aac8db70a1702e6515d","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019"},{"id":"e17","sourceId":"nar-cao-98-6-binding-royal-decree","passageId":"p-57fdc94e2ecd497d7a3640df","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2019."},{"id":"e18","sourceId":"nar-cao-98-7-binding-royal-decree","passageId":"p-9b89e84d9261eef6c534f668","quote":"Inhoudstafel van 5 mei 2021"},{"id":"e19","sourceId":"nar-cao-98-7-binding-royal-decree","passageId":"p-3ec08ae0a8e341f42ace8295","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021"},{"id":"e20","sourceId":"nar-cao-98-7-binding-royal-decree","passageId":"p-00ba43d494087481825e7e35","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2021."},{"id":"e21","sourceId":"nar-cao-98-8-binding-royal-decree","passageId":"p-24a821084011ec46a41e6410","quote":"Inhoudstafel van 4 oktober 2021"},{"id":"e22","sourceId":"nar-cao-98-8-binding-royal-decree","passageId":"p-8b851c0eba6efc98921ef842","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021"},{"id":"e23","sourceId":"nar-cao-98-8-binding-royal-decree","passageId":"p-3d19feb0d5ffac103379c165","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021."},{"id":"e24","sourceId":"nar-cao-98-9-binding-royal-decree","passageId":"p-640c6611ae21b30ca9d0f347","quote":"Inhoudstafel van 5 mei 2022"},{"id":"e25","sourceId":"nar-cao-98-9-binding-royal-decree","passageId":"p-38feeb012ece1c5ffd12c326","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021"},{"id":"e26","sourceId":"nar-cao-98-9-binding-royal-decree","passageId":"p-2d95d8de8c154837fd79c9a9","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2022."},{"id":"e27","sourceId":"nar-cao-98-10-binding-royal-decree","passageId":"p-a72c68c258597ffc3a325072","quote":"Inhoudstafel van 28 juni 2023"},{"id":"e28","sourceId":"nar-cao-98-10-binding-royal-decree","passageId":"p-387addab5ad0f1507e32e625","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023"},{"id":"e29","sourceId":"nar-cao-98-10-binding-royal-decree","passageId":"p-d6c885cff4c687baf82e9301","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2023."},{"id":"e30","sourceId":"nar-cao-98-11-binding-royal-decree","passageId":"p-1440328e1fe9e65e39d44fc0","quote":"Inhoudstafel van 5 november 2025"},{"id":"e31","sourceId":"nar-cao-98-11-binding-royal-decree","passageId":"p-79b8ae31c4163189bd011428","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025"},{"id":"e32","sourceId":"nar-cao-98-11-binding-royal-decree","passageId":"p-8fd3eef2de1663bf6c6a96c0","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 15 juli 2025."},{"id":"e33","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-c8c41ec594c56cff3fc5e8f4","quote":"Publicatie: 1 april 2026"},{"id":"e34","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-1fa3e03fc7828621cdb9f92b","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026"},{"id":"e35","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-ba66c865b45a030a31288ab4","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2026."},{"id":"e36","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-e07471d84f5cdf2657b6e287","quote":"NR. 98/11 VAN 15 JULI 2025"},{"id":"e37","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-3e96ce6746c054e9321c8cf1","quote":"- cao nr. 98/11 : 15 juli 2025"},{"id":"e38","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-aca41d850a24ab74d1ce55da","quote":"dend wordt verklaard, met uitzondering van artikel 4."},{"id":"e39","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-7951e68d5925203bd4b7c35e","quote":"Art. 6. De interprofessionele organisaties die deze overeenkomst ondertekenen, verbinden zich ertoe jaarlijks na te gaan"},{"id":"e40","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-b89479c0846d006c68adc35c","quote":"Art. 8. § 1. Voor de werknemers die in de loop van het betreffende kalenderjaar in dienst zijn getreden"},{"id":"e41","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-7a34097b7b3ca0860d51fd29","quote":"Art. 2. In artikel 6, § 1, van dezelfde collectieve arbeidsovereenkomst wordt een tweede alinea ingevoegd"},{"id":"e42","sourceId":"nar-cao-98-8-binding-royal-decree","passageId":"p-3d19feb0d5ffac103379c165","quote":"Voor de raadpleging van de tabel, zie beeld"},{"id":"e43","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-ba66c865b45a030a31288ab4","quote":"Beeld niet opgenomen om technische redenen, zie B.St. van 01-04-2026, p. 19638"},{"id":"e44","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-dc6c9939733605f84981d786","quote":"BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE 19635"},{"id":"e45","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-cdc8f33f4240d13ce158fdce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e46","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-898ea5fba0968a5a2fc78028","quote":"Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e47","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-898ea5fba0968a5a2fc78028","quote":"Bijlageaandecollectievearbeidsovereenkomstnr.98/12van24februari2026,geslotenindeNationaleArbeidsraad,totwijzigingvandecollec-"},{"id":"e48","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-af60c37b19c5bd0ac48987bc","quote":"Gezienomtewordengevoegdbijhetkoninklijkbesluitvan"},{"id":"e49","sourceId":"nar-cao-98-12-binding-royal-decree-gazette-2026-04-01","passageId":"p-7f0b94d174dcc178b1b2f4a3","quote":"Vupourêtreannexeàl’arrêtéroyaldu"},{"id":"e50","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e51","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"National Labour Council (interprofessional organisations of employers and workers), with the King declaring each agreement generally binding.","evidenceIds":["e2","e4","e7","e10","e13","e16","e19","e22","e25","e28","e31","e34","e45"]},"action":{"text":"Each of the twelve agreements (98 and its amendments 98bis to 98/12) is declared generally binding by a royal decree that annexes the agreement, so it binds all employers and workers within the scope of the 1968 Act, not only members of the signing organisations.","evidenceIds":["e2","e4","e7","e10","e13","e16","e19","e22","e25","e28","e31","e34","e45"]},"timing":[{"text":"Original: national CAO no. 98 of 20 February 2009, made generally binding by royal decree of 28 June 2009 (Gazette 13 July 2009).","evidenceIds":["e1","e2"]},{"text":"Amendment 98bis (21 December 2010; royal decree of 24 March 2011, Gazette 8 April 2011; in force 1 January 2011, its arts. 2 and 3 for eco-cheques issued from 1 January 2011).","evidenceIds":["e3","e4","e5"]},{"text":"Amendment 98ter (24 March 2015; royal decree of 28 April 2015, Gazette 12 May 2015; in force 1 June 2015).","evidenceIds":["e6","e7","e8"]},{"text":"Amendment 98quater (26 January 2016; royal decree of 13 May 2016, Gazette 2 June 2016; in force 1 March 2016).","evidenceIds":["e9","e10","e11"]},{"text":"Amendment 98quinquies (23 May 2017; royal decree of 2 November 2017, Gazette 21 November 2017; in force 1 June 2017).","evidenceIds":["e12","e13","e14"]},{"text":"Amendment 98/6 (16 July 2019; royal decree of 17 August 2019, Gazette 10 September 2019; in force 1 September 2019).","evidenceIds":["e15","e16","e17"]},{"text":"Amendment 98/7 (3 March 2021; royal decree of 28 March 2021, Gazette 5 May 2021; in force 1 March 2021).","evidenceIds":["e18","e19","e20"]},{"text":"Amendment 98/8 (13 July 2021; royal decree of 16 September 2021, Gazette 4 October 2021; in force 1 September 2021).","evidenceIds":["e21","e22","e23"]},{"text":"Amendment 98/9 (21 December 2021; royal decree of 15 March 2022, Gazette 5 May 2022; in force 1 January 2022).","evidenceIds":["e24","e25","e26"]},{"text":"Amendment 98/10 (24 January 2023; royal decree of 7 April 2023, Gazette 28 June 2023; in force 1 March 2023).","evidenceIds":["e27","e28","e29"]},{"text":"Amendment 98/11 (15 July 2025; royal decree of 23 October 2025, Gazette 5 November 2025; in force 15 July 2025).","evidenceIds":["e30","e31","e32"]},{"text":"Amendment 98/12 (24 February 2026; royal decree of 22 March 2026, Gazette 1 April 2026, pp. 19635-19641, with the list as images on pp. 19638-19641; in force 1 June 2026); content recorded in lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad.","evidenceIds":["e33","e34","e35","e44","e45","e46","e47"]},{"text":"The NAR/FOD coordinated text covers amendments up to 98/11 and lists the same entry-into-force dates; it does not include 98/12.","evidenceIds":["e36","e37"]},{"text":"Text versions, documentation only. Article numbering: the 2009 Gazette annex numbers the pro rata article as art. 8 and the review clause as art. 6, whereas the amending agreements amend 'artikel 6, § 1' (pro rata) and the coordinated text numbers the review clause art. 4 and records that the NAR asked for binding force except art. 4; the Gazette annexes of the later list replacements publish the list as an image only; for 98/12 the Gazette list images (Dutch and French) were read and match the NAR list, the closing formula on the list pages leaving the decree date blank.","evidenceIds":["e38","e39","e40","e41","e42","e43","e47","e48","e49"]},{"text":"Act of 5 December 1968, art. 32: each binding decree takes effect from the date its agreement enters into force, but never more than one year before the decree's publication.","evidenceIds":["e50","e51"]}],"limitations":["Sources: Gazette/Justel pages of the eleven binding decrees (nar-cao-98-binding-royal-decree-2009-06-28, nar-cao-98bis-, -98ter-, -98quater-, -98quinquies-, -98-6- to -98-11-binding-royal-decree, nar-cao-98-12-binding-royal-decree-2026-03-22) and the Gazette of 1 April 2026 with the 98/12 agreement and list (nar-cao-98-12-binding-royal-decree-gazette-2026-04-01), all LEGISLATION, VERIFIED; the NAR text of 98/12 (nar-cao-98-12-eco-cheques) and the NAR coordinated text up to 98/11 (nar-cao-98-eco-cheques-coordinated, CAO). Read 9 December 2026. The binding decrees govern; the coordinated text is an unofficial consolidation.","What each amendment changed: 98bis inserted art. 5bis (information to a leaving worker), a second subparagraph in art. 6, § 1 (ordinary inactivity days), changed art. 6, § 3 (days of suspension), inserted chapter Vbis with art. 6bis (amount below EUR 10) and replaced the list; 98quinquies replaced art. 4 (list review every two years, in even years) and the list; 98ter, 98quater, 98/6, 98/7, 98/8, 98/9, 98/10, 98/11 and 98/12 only replaced the list of products and services. The rules on part-year workers, information and the EUR 10 alternative are recorded in lk-80e0eba0-01d0-41d6-871e-47eb74b488ea, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61 and lk-94e7144e-621f-4435-9685-b63fd5a5b392.","Differences between the coordinated text and the Gazette annexes (documentation only, no Flie behaviour depends on them): (1) the Gazette annex of 2009 numbers the articles 3 to 9 (art. 8 holds the pro rata rule), while the NAR text, the coordinated text and every amending agreement use articles 1 to 7 (art. 6 for the pro rata rule; 98bis amends 'artikel 6, § 1'); (2) the coordinated text records that the NAR asked for the agreement to be made binding except art. 4 (annual and two-yearly review of the list, a commitment of the signatories), but the 2009 Gazette annex reproduces that article (as art. 6) and the decree declares the annexed agreement binding without that exception; art. 4 was in any case replaced by 98quinquies; (3) the 2009 annex writes 'eco-cheques', later texts 'ecocheques'; (4) the coordinated text stops at 98/11 and its annex is the list in force on 15 July 2025, so it is outdated for eco-cheques used from 1 June 2026; (5) the Gazette annexes of 98quinquies to 98/11 publish the list only as an image ('zie beeld') and the Justel page of 98/12 omits it ('Beeld niet opgenomen'), so the list texts of the 98quinquies to 98/11 Gazette annexes could not be compared with the NAR versions here; for 98/12 the Gazette of 1 April 2026 (nar-cao-98-12-binding-royal-decree-gazette-2026-04-01, pp. 19638-19641) was archived and its list images read on 9 December 2026: Dutch and French lists match the NAR text of 98/12 in every entry, and the only differences are of form (the closing formula 'Gezien om te worden gevoegd bij het koninklijk besluit van' / 'Vu pour être annexé à l'arrêté royal du' is left without a date on the list pages, while it reads 22 maart / 22 mars 2026 under the articles; details in lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad); the wording of arts. 1 to 7 in the coordinated text matches the 2009 annex as amended by 98bis and 98quinquies.","The binding decrees of 98bis, 98quater, 98quinquies, 98/6, 98/7, 98/8, 98/9, 98/10 and 98/11 were published in the Gazette after the date their agreement took effect; those of 98ter (Gazette 12 May 2015, in force 1 June 2015) and 98/12 (Gazette 1 April 2026, in force 1 June 2026) were published before it; the entry into force of the original CAO 98 is tied to another royal decree and is not dated here. The agreements' own dates are used. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force but can never reach back more than one year before its publication (timing entry on art. 32); every late publication listed here falls within that year.","LR5 improvement 2026-12-11: the list of binding decrees published after their agreement's start was wrong (it named 98/12, published before its start, and omitted 98bis, 98quater, 98quinquies, 98/6, 98/9 and 98/11); it was corrected from the record's own decree evidence, and the open question on binding before publication is answered by art. 32 of the archived Act of 5 December 1968.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-510c865b-c1e9-480f-b076-0cf8d9f5900f

- inputSha256: `8764f6799b7dabe200d432a7b1786bb5971174fc1b9f02307e3d5624b693c859`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (cited), fps-employment-posting-sheet-pc124-en/p-b42c5c5e1624312c1f06590e (cited), fps-employment-posting-sheet-pc124-en/p-5667e278739321fae39d34b3 (context), fps-employment-posting-sheet-pc124-en/p-d3e6aa8505422bb9cbdec621 (context), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), fps-employment-posting-sheet-pc124-fr/p-96fb8e07d1421538dc84a3f1 (cited), fps-employment-posting-sheet-pc124-fr/p-a870c1b45e7d3a0799c769cc (context), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (cited), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-f8c1742789f3c973337305d5 (context), fps-employment-posting-sheet-pc124-nl/p-c3ae467862c992d21a3236fe (cited), fps-employment-posting-sheet-pc124-nl/p-7887b7561a443442f336a316 (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-510c865b-c1e9-480f-b076-0cf8d9f5900f","kind":"financial","title":"PC 124 team leader pay: at least 10% above the wage of his own category (or of the highest-qualified team member); the posting sheet's euro amounts are guidance and its team leader (IV) amount is below that minimum","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"The hourly wage of the Head of a team has to be at least 10% higher than the wage."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"wage paid to the head of a team may not be inferior to the conventional wage of the blue collar"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"This CLA comes into effect on 1 July 2014 for an indefinite period"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-477c493de4364d36d50e2b60","quote":"Hourly schedule (on weekly basis) 40 hours/week – (Last update: 01/10/2026)"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cat. IA (Cat. I + 5%) 19,680 €"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Chef d'équipe (III) (Cat. III + 10%) 23,379 €"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Contremaître (Cat. IV + 20%) 27,003 €"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cat. IV 22,561 €"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e13","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"l er juillet 2014 et remplace les chapitres 3, 4 et 9 de"},{"id":"e14","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"professionnelle la plus élevée, majoré de 10%."},{"id":"e15","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"Le chef d'équipe est celui qui est aidé de plusieurs"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-0b3f3f55c4cf977d0fece055","quote":"op een uurloon dat ten minste 20% hoger ligt dan het"},{"id":"e17","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"ouvriers et qui surveille un travail requérant sa parti-"},{"id":"e26","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"handenarbeid pleegt te verrichten."},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt"},{"id":"e29","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cat. III 21,254 €"},{"id":"e30","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Chef d'équipe (IV) (Cat. IV + 10%) 24,790 €"},{"id":"e31","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."}],"actor":{"text":"Employer of a PC 124 manual worker acting as team leader (\"chef d'équipe\").","evidenceIds":["e1","e5","e11"]},"action":{"text":"Must pay the team leader an hourly wage at least 10% above the wage of his own qualification; for a team of workers with different qualifications, at least the conventional wage of the highest-qualified worker plus 10%.","evidenceIds":["e1","e2","e5","e14","e28"]},"conditions":[{"text":"A team leader is a manual worker who is assisted by several workers and supervises work in which he himself takes part manually (FR: 'requérant sa participation manuelle'; NL: 'waarbij hij handenarbeid pleegt te verrichten').","evidenceIds":["e11","e15","e25","e26"]}],"timing":[{"text":"Agreement 123570 of 12 June 2014 enters into force on 1 July 2014 (art. 15) and replaces chapters 3, 4 and 9 of the agreement of 13 October 2011 on working conditions (106851); the EN and NL sheets give the same date. The FR sheet gives 1 January 2009 for the same CLA reference, which the agreement does not support.","evidenceIds":["e3","e6","e12","e13","e27"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]}],"quantities":[{"text":"Binding minimum (art. 14 of agreement 123570): the team leader's hourly wage is at least 1.10 x the wage of his own category, and in a team of workers with different qualifications at least 1.10 x the conventional wage of the highest-qualified worker. The category wages in force (for example after the indexation of 1 October 2026) are not set by an archived binding instrument, so the minimum in euro is unknown here.","evidenceIds":["e1","e2","e5","e14","e22","e28"]},{"text":"Guidance only (FPS posting sheet, 40-hour week, last update 01/10/2026; it never sets the value): cat. IA EUR 19.680, cat. III EUR 21.254, cat. IV EUR 22.561, team leader (III) EUR 23.379 (= 1.10 x 21.254), team leader (IV) EUR 24.790. On the sheet's own cat. IV figure, art. 14 requires at least 1.10 x 22.561 = EUR 24.817, so the sheet's team leader (IV) amount is EUR 0.027 below the binding minimum and conflicts with it; the binding percentage rule prevails; recorded as documentation only in Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 65.","evidenceIds":["e4","e7","e8","e10","e29","e30"]},{"text":"Context, a separate rule (foreman, art. 13, recorded in lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 and not part of this proposition): at least 20% above the category IV wage. The sheet's foreman amount EUR 27.003 is below 1.20 x 22.561 = EUR 27.073 on the sheet's own cat. IV figure and conflicts with art. 13 in the same way (same register row 65).","evidenceIds":["e9","e10","e16","e31"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-477c493de4364d36d50e2b60.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Sheet error: EN p-b42c5c5e1624312c1f06590e says the CLA of 12 June 2014 (123570) \"comes into effect on 1 July 2014\"; FR p-96fb8e07d1421538dc84a3f1 says \"entre en vigueur le 1er janvier 2009\" for the same CLA. Art. 15 of the agreement says 1 July 2014 in Dutch and French, so the French sheet is wrong on this point. Hourly amounts are indexed (index January 2026 noted on the sheet) and change; read the current wage-scale CLA and indexation rather than these figures. EN wage table passage p-477c493de4364d36d50e2b60 is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Text update 2026-12-08: checked against the deposited text of agreement 123570/CO/124 (pc124-cao-2014-06-12-worker-categories). Art. 15 settles the start date (1 July 2014); art. 14 confirms the team-leader definition and the two 10% rules, and art. 13 the foreman's 20% above category IV. Still open: the royal decree declaring 123570 binding is not in the copy; the archived 2019 amendment (pc124-cao-2019-09-30-worker-categories-amendment) changes art. 5 only; for the 2020 and 2022 amendments see the second text update. The hourly amounts come from the sheet only.","Text update 2026-12-08 (second): the 2020 and 2022 amending agreements are now archived and were read. Neither touches the subject of this proposition: The agreement of 9 January 2020 (157427/CO/124, pc124-cao-2020-01-09-worker-categories-amendment) replaces only the last indent of art. 5 (category IA, workers hired after an individual vocational training), and the agreement of 20 January 2022 (172483/CO/124, pc124-cao-2022-01-20-worker-categories-amendment) replaces only the asbestos indent of art. 6 and adds art. 11bis. Arts. 13, 14 and 15 of 123570 are unchanged by the 2019, 2020 and 2022 amendments; no claim changed. Still open: the binding royal decrees are not in the copies; amendments after 2022 were not searched for.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, Dutch and French in two columns) and was read. It settles the point left open in the text updates of 8 December ('the binding royal decree is not in the copy'): agreement 123570 is generally binding from 1 July 2014, and the Gazette annex contains art. 14 (team leader, 10%) and art. 13 (foreman, 20% above category IV) as read here. A timing entry with quotes from the decree and art. 32 of the Act of 5 December 1968 was added. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. The decrees binding the amendments of 9 January 2020 and 20 January 2022 are archived as pc124-worker-categories-amendment-cao-binding-2020-06-22 and pc124-worker-categories-amendment-cao-binding-2022-10-14; neither amendment touches the subject of this proposition. Still open: the royal decree binding the amendment of 30 September 2019 (155214; 6 March 2020 according to the posting sheet) is not archived; amendments after 2022 were not searched for.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passage p-c3ae467862c992d21a3236fe) is now archived and was read. Under the heading 'CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015' it says 'Deze CAO treedt in werking op 1 juli 2014', as the English sheet and art. 15 of the agreement do, which confirms that the French sheet's 1 January 2009 is an error of that version only; the team-leader rules and the hourly amounts read the same. The royal decree of 6 March 2020 binding the amendment of 30 September 2019 (155214) is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020) and was read: its art. 3 only adds an indent to art. 5 (category IA), so it does not touch arts. 13 to 15; the point left open on 9 December is settled. Still open: amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: quantities restated: the binding art. 14 percentage rule is the value, the posting-sheet amounts are guidance only; on the sheet's own cat. IV figure (EUR 22.561) its team leader (IV) amount (EUR 24.790 < 24.817) and foreman amount (EUR 27.003 < 27.073) fall below the binding minima of arts. 14 and 13, which prevail; the category wage in force stays unknown (no archived binding wage instrument). The foreman rule was removed from the title and kept only as context, since it is recorded in lk-97bd6450.","LR5 improvement 2026-12-11 (second): the conflict between the posting sheet's team leader (IV) and foreman amounts and the binding percentages of arts. 14 and 13 of agreement 123570 is now recorded once, as documentation only, in Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 65 (docs/open-questions-details.md), under D-047877e9-2593-41f5-8123-bc55b8264a28; the binding percentage governs and guidance never sets the value. No claim changed.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-61abf022-af54-4387-833c-667afbb277c7

- inputSha256: `8fd79872d925f5f69c3a05c8ba617bc6c50dc71f0444076913b240b5182e7480`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-9f7d8f191112eff5ba181e25 (context), fps-employment-posting-sheet-pc124-fr/p-5be6f579d881e0acb628296a (cited), fps-employment-posting-sheet-pc124-fr/p-b32f6e9e59dd2a628dce8751 (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-61abf022-af54-4387-833c-667afbb277c7","kind":"threshold","title":"PC 124 posting sheet (FR): working day between 06:00 and 19:00 by derogation from art. 4 of the 1960 Act, read as a derogation up to 31 May 2026; whether the limits bind from 1 June 2026 is unknown","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"Art. 55. § 1er. Par dérogation à l'article 4 de la loi du 6 avril 1960 concernant l'exécution des travaux de"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"construction, les limites de début et de fin de la journée de travail dans les entreprises visées à l'article"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"1er, sont fixées à 6 heures et à 19 heures."},{"id":"e4","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e5","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e6","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e9","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk"},{"id":"e10","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zondags;"}],"actor":{"text":"PC 124 undertakings covered by art. 1 of the working-time agreement 78810 (as reproduced in the sheet).","evidenceIds":["e1","e2"]},"action":{"text":"Up to 31 May 2026: may set working days within the limits of 06:00 (start) and 19:00 (end), by derogation from art. 4 of the Act of 6 April 1960 on the execution of construction works. From 1 June 2026 art. 4, 1° and art. 4bis of that Act are repealed and the remaining art. 4, 2° to 4° concern Saturdays, Sundays and public holidays; whether the agreement's 06:00-19:00 limits still bind from that date (for example as the agreement's own sectoral limits) is unknown and is not inferred either way.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"timing":[{"text":"Derogation reading only for periods up to 31 May 2026. Art. 19 of the Act of 18 May 2026 repeals art. 4, 1° of the Act of 6 April 1960 and art. 20 repeals its art. 4bis; both sit in section 4 of that Act, which art. 27 brings into force on 1 June 2026, and the consolidated 1960 Act gives the same date for both repeals.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"From 1 June 2026: whether the 06:00 and 19:00 limits still bind is unknown; no saved text settles it.","evidenceIds":["e4","e6"]}],"quantities":[{"text":"Start no earlier than 06:00; end no later than 19:00.","evidenceIds":["e3"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","The sheet's § 2 (not in this passage) widens the limits to 05:00-19:30 from 1 April to 31 October for building-materials delivery staff on request to the committee. Art. 4 of the 1960 Act and the royal decree of 30 May 1960 are not in this source.","Flie may show a note, never a block, for entries outside these limits; for dates from 1 June 2026 the note must say that whether the limits still bind is unknown.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Second-reader note 2026-12-10: art. 4, 1° of the Act of 6 April 1960, from which this article derogates, was repealed from 1 June 2026 by the Act of 18 May 2026 (arts. 19 to 21; see the source catalogue and the saved copy of the 1960 Act). Whether the agreement's 06:00-19:00 limits still bind after that date is not settled by the saved texts.","LR5 improvement 2026-12-11: both initial reviews of package lp-3f3ed7dbdf28701e7cb7a7fa (MAJOR CURRENCY) found the claim stated as a current derogation. Verified in the archive: labour-act-2026-05-18 art. 19 (p-f3bbac31fd30bbde2ace9ece), art. 20 (p-85e756603e1922d816b60b99) and art. 27 (p-c7941fd8be18b89d8707f501), and the consolidated construction-works-act-1960 art. 4 and 4bis notes (p-986609faabbe7913c762783c, p-971950b6d9bd33b7075df9f9). Title, action and timing now limit the derogation reading to 31 May 2026 and state the position from 1 June 2026 as unknown. The wording of art. 4, 1° and art. 4bis before repeal is not archived, so no claim is made about what they provided; whether the royal decree of 30 May 1960 or the binding decree of the agreement keeps the limits in force was not checked. An open-question register entry may be warranted; the company administrator, not Flie, would settle the value the company applies.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-61fd2755-c590-4499-aa69-d5eb053452ee

- inputSha256: `f3bf88a6687392e85f3b133b89aca7301ff8a37e9db79c750c3828582dd7cc98`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-caf4d4a6eeb52bebc51dfd50 (context), programme-act-2006-12-27/p-0df49b78a6cb1871f3009edd (cited), programme-act-2006-12-27/p-2a38b990d780981e521ab4a1 (context), programme-act-2006-12-27/p-58162a7a82afb4bd40b67b7e (context), programme-act-2006-12-27/p-9912590ecdf3cdf7e7c6c9c8 (cited), programme-act-2006-12-27/p-4e84af92c8e933a18cd81fc3 (context), programme-act-2006-12-27/p-9d1620120a39b1354ce7c13f (context), programme-act-2006-12-27/p-52dce2271fd71f484fe6887e (cited), programme-act-2006-12-27/p-768a0016687e84f1f369a677 (context), programme-act-2006-12-27/p-23ccee812a94e833752b33fc (context), programme-act-2006-12-27/p-cb58e1ec79060b9f94d07978 (cited), programme-act-2006-12-27/p-d8d3c239079c87437b07109d (context), programme-act-2006-12-27/p-73553fbc96b8253da6ef50e6 (context), programme-act-2006-12-27/p-e4b315befbfbf3ab1d7d950a (cited), programme-act-2006-12-27/p-3956ef9a6ee3c373def1179f (context), crb-advice-2009-251-overtime/p-ab668bfa5e54c8386748a9f4 (context), crb-advice-2009-251-overtime/p-84b6fe4fcaec6a6881cf7a8e (cited), crb-advice-2009-251-overtime/p-a590e1cac968a37981deba01 (context), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (context), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (context), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited), income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), overtime-relief-royal-decree-2007-06-03/p-ae054213380b9ec6e21b711c (context), overtime-relief-royal-decree-2007-06-03/p-0c1bac979f2179df77bb909f (cited), overtime-relief-royal-decree-2007-06-03/p-4e0078011b25912abfd88bcb (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (cited), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-86031c5a47cc1d060c36754c (cited), overtime-relief-royal-decree-2007-06-03/p-8b29dc49d17896e2b6988025 (cited), overtime-relief-royal-decree-2007-06-03/p-982e29d9f8252501730e834b (context), itc-royal-decree-art-63-19-income-2026/p-af2abed6f4c83e0e998ef3cb (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-7a00610c43514f7df964ca2c (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-16ff33c3d635299451d6792a (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-e8423a37abc00e5bb73bf12d (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-ae536d830197768ff8f54646 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-242ce678ca2c1965df7c018d (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-55c2505d86bcd254aec52d48 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-aba1c70fe273a338891fde44 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-9504e9a4b9f985a06ec1827c (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-80303f4e118cef660fda1e06 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-0c4d5b2afda4dcdb2e719987 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-3d62ced32e91da3e51776444 (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-92fc22681b94d62dee593507 (context), programme-act-2021-12-27/p-637c682ae033f739bd1e6fb7 (cited), programme-act-2021-12-27/p-a0af64248d64cfa3dad0af99 (cited), programme-act-2021-12-27/p-175f4dd429b22af85842fd88 (context), programme-act-2021-12-27/p-610517e4eca67fc1add67d90 (context), programme-act-2021-12-27/p-8be443140378026aa6df444b (cited), programme-act-2021-12-27/p-3d7b85927e176037f2c721c8 (context), programme-act-2021-12-27/p-29fcd3891b4383075a9c614c (context), programme-act-2021-12-27/p-5f85f986d4076aaa19d064ab (cited), programme-act-2021-12-27/p-f5980bc9c551900a32d95106 (context), programme-act-2021-12-27/p-9d03b8c85f28540622e675c7 (cited), programme-act-2021-12-27/p-79f7c1877baa52218983276c (context), kb-wib-92-amendment-royal-decree-2006-08-22/p-42dc782a01486f35056ebeee (context), kb-wib-92-amendment-royal-decree-2006-08-22/p-c670dd090bf980ef5c383224 (cited), kb-wib-92-amendment-royal-decree-2006-08-22/p-857c1b7e9234d5b6206593a1 (cited), kb-wib-92-amendment-royal-decree-2006-08-22/p-b99e8f917fc38605f4d2fff3 (context), kb-wib-92-amendment-royal-decree-2006-08-22/p-1b6417bc15d4a5ae474b7b52 (context), kb-wib-92-amendment-royal-decree-2006-08-22/p-173810881d834f68cfe38140 (cited), kb-wib-92-amendment-royal-decree-2006-08-22/p-3a37e4cad5885b0e91d5c042 (context), kb-wib-92-amendment-royal-decree-2006-08-22/p-1611ba7051076f482b65eccf (context), kb-wib-92-amendment-royal-decree-2006-08-22/p-0ce0492b50e592325a275b21 (cited), kb-wib-92-amendment-royal-decree-2006-08-22/p-7cf1609f412a9397b96143a3 (context), kb-wib-92-amendment-royal-decree-2007-12-20/p-5073f3d39c8137716182c962 (context), kb-wib-92-amendment-royal-decree-2007-12-20/p-faecca2eecdf8f0418df3bc2 (cited), kb-wib-92-amendment-royal-decree-2007-12-20/p-4f9d5854940a290722b73f65 (context), kb-wib-92-amendment-royal-decree-2007-12-20/p-bd2b8e477ee46cb1982ab8ba (context), kb-wib-92-amendment-royal-decree-2007-12-20/p-e2990f408795af468e62be22 (cited), kb-wib-92-amendment-royal-decree-2007-12-20/p-1ac1c333fd725d8ede375b4b (cited), kb-wib-92-amendment-royal-decree-2007-12-20/p-75a0b750a250cbb6e7bbdde8 (context), kb-wib-92-amendment-royal-decree-2007-12-20/p-89ca3ce45c2150085a4c4caa (cited), kb-wib-92-amendment-royal-decree-2007-12-20/p-4ff04951998b26b9ac6de852 (context), kb-wib-92-amendment-royal-decree-2006-12-21/p-a6e85c513d63b221849a88e7 (context), kb-wib-92-amendment-royal-decree-2006-12-21/p-c0350bf8662e3c271f27311c (cited), kb-wib-92-amendment-royal-decree-2006-12-21/p-7b7b5d80202153964728944d (context), kb-wib-92-amendment-royal-decree-2006-12-21/p-e5412347ebbc9f46c05bab40 (context), kb-wib-92-amendment-royal-decree-2006-12-21/p-4f22390be21bea1cf64145f4 (cited), kb-wib-92-amendment-royal-decree-2006-12-21/p-56a4618f82c0864ba65af116 (context), kb-wib-92-amendment-royal-decree-2006-12-21/p-f986c661bacc0905f34e1944 (context), kb-wib-92-amendment-royal-decree-2006-12-21/p-e5b251a8fd65f1583262d7d6 (cited), kb-wib-92-amendment-royal-decree-2006-12-21/p-0a0bcc61f5d9fffcef298d25 (context), kb-wib-92-amendment-royal-decree-2007-03-12/p-28ab7d1e7a3ed9bc34961445 (context), kb-wib-92-amendment-royal-decree-2007-03-12/p-5529ea169779d1b50c7bd178 (cited), kb-wib-92-amendment-royal-decree-2007-03-12/p-962f3a7457943a2a0c50ff54 (context), kb-wib-92-amendment-royal-decree-2007-03-12/p-ccf23802684a7be4c84a3ce2 (context), kb-wib-92-amendment-royal-decree-2007-03-12/p-f5640e3b5b954946ba07bab9 (cited), kb-wib-92-amendment-royal-decree-2007-03-12/p-ebcbf7daee0fc91b2655d305 (context), kb-wib-92-amendment-royal-decree-2007-03-12/p-0e31bb750c40eb7d219a8603 (context), kb-wib-92-amendment-royal-decree-2007-03-12/p-a34c140b863be9b979d4692a (cited), kb-wib-92-amendment-royal-decree-2007-03-12/p-a16c453acb71f35502c13ad7 (context), kb-wib-92-justel-amendments-table/p-befc98b646563e75c06092e6 (cited), kb-wib-92-justel-amendments-table/p-e401684a9c285542754ef96e (cited), kb-wib-92-justel-amendments-table/p-f26c6b98433a2049b5c3c717 (context), kb-wib-92-justel-amendments-table/p-761866335f2046628da10f7a (context), kb-wib-92-justel-amendments-table/p-99689e13f11c81c85addf485 (context), kb-wib-92-justel-amendments-table/p-e676f0a62fcc60558a32385b (cited), kb-wib-92-justel-amendments-table/p-e85a396702bd87098fbaa91c (context), kb-wib-92-justel-amendments-table/p-75fb8dfb1fa47b521ee9486a (context), kb-wib-92-justel-amendments-table/p-9349892d0c5273f648db08e7 (cited), kb-wib-92-justel-amendments-table/p-24e76ee6725a21f6e208f7d7 (context), kb-wib-92-justel-amendments-table/p-d690192518967edb3d9539f6 (context), kb-wib-92-justel-amendments-table/p-c125e85f7d5511e372b7b872 (cited), kb-wib-92-justel-amendments-table/p-2a12733e0d5f25a9415c364c (context), kb-wib-92-amendment-royal-decree-2009-01-27/p-784360f1e6a5e827adfc4b9e (context), kb-wib-92-amendment-royal-decree-2009-01-27/p-d5564cdd0e6f1fb3eab3f73b (cited), kb-wib-92-amendment-royal-decree-2009-01-27/p-20cf1ee2b8a5ae8cbe5d8b88 (context), kb-wib-92-amendment-royal-decree-2009-01-27/p-8349e7ccef76bc4f31bae5d9 (context), kb-wib-92-amendment-royal-decree-2009-01-27/p-d1f630c8eeeacbd6f4a9d04d (cited), kb-wib-92-amendment-royal-decree-2009-01-27/p-e0dec10e324c5ee0f3d997a4 (context), kb-wib-92-amendment-royal-decree-2009-07-31/p-89d03a8a800021245061b349 (context), kb-wib-92-amendment-royal-decree-2009-07-31/p-cb98186d7c1ead97d14ac893 (cited), kb-wib-92-amendment-royal-decree-2009-07-31/p-304e032e0a0ea1b908fcbf07 (context), kb-wib-92-amendment-royal-decree-2009-07-31/p-6fba318b7af19f482ee8f3f9 (context), kb-wib-92-amendment-royal-decree-2009-07-31/p-d1976c874f7b01da8b2d9251 (cited), kb-wib-92-amendment-royal-decree-2009-07-31/p-480168d92a0ce9bfadf8f3dc (context), kb-wib-92-amendment-royal-decree-2009-07-31/p-b2b1a04a4e8f8b7c877f18d4 (context), kb-wib-92-amendment-royal-decree-2009-07-31/p-9e3fff57ecf47f1a6bfe2c8b (cited), kb-wib-92-amendment-royal-decree-2009-07-31/p-84d8492b3cf133e0f92a2c81 (cited), kb-wib-92-amendment-royal-decree-2009-07-31/p-9a2682b40731cf875f5c93da (context), kb-wib-92-amendment-royal-decree-2013-12-15/p-8fb4a7ae03c4a5379f72d552 (context), kb-wib-92-amendment-royal-decree-2013-12-15/p-4763b365fb558cb0da1958e2 (cited), kb-wib-92-amendment-royal-decree-2013-12-15/p-e8ecace01317732f1a15d249 (context), kb-wib-92-amendment-royal-decree-2013-12-15/p-8e163917917a9b019ec42988 (context), kb-wib-92-amendment-royal-decree-2013-12-15/p-0897c7cefd32fbd04dde4cbc (cited), kb-wib-92-amendment-royal-decree-2013-12-15/p-a254ba360536125c67365536 (context), various-tax-provisions-act-2019-05-02/p-7460d3ece6238f60c905f806 (context), various-tax-provisions-act-2019-05-02/p-d129f24acb3f24d0fe739ce5 (cited), various-tax-provisions-act-2019-05-02/p-bf9322b8d0a05b9bdf47399f (context), various-tax-provisions-act-2019-05-02/p-56e5a75e53f9542cf971052a (context), various-tax-provisions-act-2019-05-02/p-27c8916ac20dee3dbaaed549 (cited), various-tax-provisions-act-2019-05-02/p-4b22df216c10b14af68241b3 (cited), various-tax-provisions-act-2019-05-02/p-8fb217376051adab7e16c6de (context), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-5641dc07f98f2b29c4951b0b (context), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-49c4a3e44e1a56a5f4626314 (cited), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-9f6d88cfc18e27fd3d4be745 (context), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-d36c9ee5ee80d9d50bb73c53 (context), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-051f55f879736a7d941eebdc (cited), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-2de193728b59a63ce0cbedde (cited), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-69d2120bf66c50dbdc5aea26 (context), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-0cb9f9b17e19f2dd95ae11ab (context), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-0af2d68189765ef562fd078b (cited), kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7/p-b8b0b9cb2c7718687cc7de22 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-61fd2755-c590-4499-aa69-d5eb053452ee","kind":"amendment","title":"Historical: Programme Act (I) 2006 arts. 16, 18 and 29, 33: the King may raise the overtime tax reduction for workers (art. 154bis ITC 1992) to at most 66.81% and the employer's partial exemption from remitting withholding tax on overtime (art. 275.1 ITC) to at most 32.19%, for overtime pay paid from 1 April 2007 (not used in this single-ceiling form; the Act of 17 May 2007 introduced two-tier maxima, which the royal decree of 3 June 2007 applied: 66.81/57.75% and 32.19/41.25%)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-0df49b78a6cb1871f3009edd","quote":"In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-0df49b78a6cb1871f3009edd","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage tot maximaal 66,81 pct. verhogen."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-9912590ecdf3cdf7e7c6c9c8","quote":"Artikel 16 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het derde en vierde lid een nieuw lid ingevoegd"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage tot maximaal 32,19 pct. verhogen."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-cb58e1ec79060b9f94d07978","quote":"Artikel 29 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"In artikel (275.1)"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-e4b315befbfbf3ab1d7d950a","quote":"Publicatie: 28 december 2006"},{"id":"e9","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"Dit koninklijk besluit werd evenwel nooit genomen."},{"id":"e10","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"De Koning heeft van deze mogelijkheid effectief gebruik gemaakt"},{"id":"e11","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"bij koninklijk besluit van 3 juni 2007 tot uitvoering van de artikelen 154bis, derde lid en 275/1 van de WIB 1992 waarbij"},{"id":"e12","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e14","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e15","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992."},{"id":"e16","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e17","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Publicatie: 19 juni 2007"},{"id":"e18","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Inwerkingtreding : 29 juni 2007"},{"id":"e19","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-0c1bac979f2179df77bb909f","quote":"In hoofdstuk I van het KB/WIB 92 wordt een afdeling XXVduodecies ingevoegd"},{"id":"e20","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"vermelde percentage van 24,75 pct. verhoogd tot"},{"id":"e21","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;"},{"id":"e22","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is."},{"id":"e23","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"In artikel 95.1 van hetzelfde koninklijk besluit"},{"id":"e24","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot"},{"id":"e25","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;"},{"id":"e26","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is."},{"id":"e27","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e28","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-86031c5a47cc1d060c36754c","quote":"154bis, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007"},{"id":"e29","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-86031c5a47cc1d060c36754c","quote":"rekening houdend met welbepaalde maxima in functie van de hoogte van de overwerktoeslag"},{"id":"e30","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-8b29dc49d17896e2b6988025","quote":"Wet van 24-07-2008 gepubliceerd op 07-08-2008"},{"id":"e31","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-8b29dc49d17896e2b6988025","quote":"GEWIJZ. ART: BEKRACHTIGD"},{"id":"e32","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)"},{"id":"e33","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e34","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e35","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e36","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)"},{"id":"e37","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e38","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e39","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e40","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-16ff33c3d635299451d6792a","quote":"Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden \"artikel 154bis, derde lid,\" vervangen door de woorden \"artikel 154bis, vijfde lid,\"."},{"id":"e41","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Publicatie: 6 juni 2017"},{"id":"e42","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Inwerkingtreding : 16 juni 2017"},{"id":"e43","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-9504e9a4b9f985a06ec1827c","quote":"Overeenkomstig dezelfde logica passen de artikelen 2, 4 en 7 respectievelijk de verwijzingen naar de artikelen 201, 1458 en 154bis van het WIB 92 aan."},{"id":"e44","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-3d62ced32e91da3e51776444","quote":"In het genoemde vierde lid komt echter geen delegatie aan de Koning voor. Er dient allicht naar het vijfde lid verwezen te worden."},{"id":"e45","sourceId":"programme-act-2021-12-27","passageId":"p-a0af64248d64cfa3dad0af99","quote":"tweede lid, van het koninklijk besluit van 27 augustus 1993 tot uitvoering van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij het koninklijk besluit van 20 december 2007, wordt opgeheven."},{"id":"e46","sourceId":"programme-act-2021-12-27","passageId":"p-8be443140378026aa6df444b","quote":"De artikelen 2 en 3 zijn van toepassing op de bezoldigingen die vanaf 1 januari 2022 worden betaald of toegekend."},{"id":"e47","sourceId":"programme-act-2021-12-27","passageId":"p-5f85f986d4076aaa19d064ab","quote":"Afdeling 1. - Hervorming van fiscale voordelen voor sportbeoefenaars en sportclubs"},{"id":"e48","sourceId":"programme-act-2021-12-27","passageId":"p-5f85f986d4076aaa19d064ab","quote":"Onderafdeling 1. - Hervorming van de bedrijfsvoorheffing"},{"id":"e49","sourceId":"programme-act-2021-12-27","passageId":"p-637c682ae033f739bd1e6fb7","quote":"In artikel 2756 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 4 mei 2007"},{"id":"e50","sourceId":"programme-act-2021-12-27","passageId":"p-9d03b8c85f28540622e675c7","quote":"Publicatie: 31 december 2021"},{"id":"e51","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007"},{"id":"e52","sourceId":"kb-wib-92-amendment-royal-decree-2006-08-22","passageId":"p-c670dd090bf980ef5c383224","quote":"Art. 2. In hoofdstuk II, van hetzelfde besluit wordt een afdeling IIbis ingevoegd, die de artikelen 95.1 en 95.2 omvat, luidende :"},{"id":"e53","sourceId":"kb-wib-92-amendment-royal-decree-2006-08-22","passageId":"p-857c1b7e9234d5b6206593a1","quote":"Art. 95.1. In uitvoering van artikel 275.3, laatste lid, van het Wetboek van de inkomstenbelastingen 1992, wordt, voor de in het eerste lid van dat artikel bedoelde universiteiten, hogescholen, het Nationaal Fonds voor Wetenschappelijk Onderzoek en het Fonds voor Wetenschappelijk Onderzoek Vlaanderen, het percentage van 50 pct. verhoogd tot 65 pct."},{"id":"e54","sourceId":"kb-wib-92-amendment-royal-decree-2006-08-22","passageId":"p-173810881d834f68cfe38140","quote":"Publicatie: 28 augustus 2006"},{"id":"e55","sourceId":"kb-wib-92-amendment-royal-decree-2006-08-22","passageId":"p-0ce0492b50e592325a275b21","quote":"Art. 7. Dit besluit is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2006"},{"id":"e56","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"het eerste lid wordt het volgende lid toegevoegd :"},{"id":"e57","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"in het tweede lid worden de woorden \" van het Wetboek van de inkomstenbelastingen 1992 \" vervangen door de woorden \" van hetzelfde Wetboek \"."},{"id":"e58","sourceId":"kb-wib-92-amendment-royal-decree-2007-12-20","passageId":"p-faecca2eecdf8f0418df3bc2","quote":"20 DECEMBER 2007. - Koninklijk besluit tot wijziging van het KB/WIB 92 in uitvoering van artikel 275.6, laatste lid, van het Wetboek van de inkomstenbelastingen 1992."},{"id":"e59","sourceId":"kb-wib-92-amendment-royal-decree-2007-12-20","passageId":"p-faecca2eecdf8f0418df3bc2","quote":"Publicatie: 31 december 2007"},{"id":"e60","sourceId":"kb-wib-92-amendment-royal-decree-2007-12-20","passageId":"p-e2990f408795af468e62be22","quote":"Artikel 1. Artikel 95.1 van het KB/WIB 92, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluiten van 21 december 2006, 12 maart 2007 en 3 juni 2007, wordt aangevuld met het volgende lid :"},{"id":"e61","sourceId":"kb-wib-92-amendment-royal-decree-2007-12-20","passageId":"p-e2990f408795af468e62be22","quote":"In uitvoering van artikel 275.6, laatste lid, van hetzelfde Wetboek, wordt het in het eerste lid van datzelfde artikel vermelde percentage van 70 pct. verhoogd tot 80 pct."},{"id":"e62","sourceId":"kb-wib-92-amendment-royal-decree-2007-12-20","passageId":"p-1ac1c333fd725d8ede375b4b","quote":"Art. 2. Dit besluit is van toepassing op de vanaf 1 januari 2008 betaalde of toegekende inkomsten."},{"id":"e63","sourceId":"kb-wib-92-amendment-royal-decree-2007-12-20","passageId":"p-89ca3ce45c2150085a4c4caa","quote":"dat de bezoldigingen die de sportclubs aan hun spelers uitbetalen in het seizoen 2007-2008 vanaf 1 januari 2008 dus reeds onder de nieuwe maatregel vallen"},{"id":"e64","sourceId":"kb-wib-92-amendment-royal-decree-2006-12-21","passageId":"p-c0350bf8662e3c271f27311c","quote":"Publicatie: 29 december 2006"},{"id":"e65","sourceId":"kb-wib-92-amendment-royal-decree-2006-12-21","passageId":"p-4f22390be21bea1cf64145f4","quote":"Artikel 1. Artikel 95.1 van het KB/WIB 92, ingevoegd bij koninklijk besluit van 22 augustus 2006, wordt aangevuld als volgt :"},{"id":"e66","sourceId":"kb-wib-92-amendment-royal-decree-2006-12-21","passageId":"p-4f22390be21bea1cf64145f4","quote":"van hetzelfde Wetboek wordt, voor de in het eerste lid van die paragraaf bedoelde ondernemingen, het percentage van 5,63 pct. verhoogd tot 10,7 pct."},{"id":"e67","sourceId":"kb-wib-92-amendment-royal-decree-2006-12-21","passageId":"p-e5b251a8fd65f1583262d7d6","quote":"Art. 6. De artikelen 1 en 2 zijn van toepassing op de vanaf 1 april 2007 betaalde of toegekende ploegen- en nachtpremies."},{"id":"e68","sourceId":"kb-wib-92-amendment-royal-decree-2007-03-12","passageId":"p-5529ea169779d1b50c7bd178","quote":"Publicatie: 20 maart 2007"},{"id":"e69","sourceId":"kb-wib-92-amendment-royal-decree-2007-03-12","passageId":"p-f5640e3b5b954946ba07bab9","quote":"Art. 6. In artikel 95.1 van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluit van 21 december 2006, worden de woorden \" artikel 275.3, laatste lid, \" vervangen door de woorden"},{"id":"e70","sourceId":"kb-wib-92-amendment-royal-decree-2007-03-12","passageId":"p-a34c140b863be9b979d4692a","quote":"Art. 10. Dit besluit is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2007."},{"id":"e71","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-e401684a9c285542754ef96e","quote":"Koninklijk Besluit van 27-01-2009 gepubliceerd op 03-02-2009"},{"id":"e72","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-e401684a9c285542754ef96e","quote":"63.13; 63.15; 63.16; 95.1; 95.2"},{"id":"e73","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-befc98b646563e75c06092e6","quote":"Koninklijk Besluit van 31-07-2009 gepubliceerd op 07-08-2009"},{"id":"e74","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-befc98b646563e75c06092e6","quote":"95.1; 95.2.N3bis; N3ter"},{"id":"e75","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-e676f0a62fcc60558a32385b","quote":"Koninklijk Besluit van 15-12-2013 gepubliceerd op 20-12-2013\nGewijzigd artikel :95.1"},{"id":"e76","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-e676f0a62fcc60558a32385b","quote":"Koninklijk Besluit van 15-12-2013 gepubliceerd op 18-12-2013\nGewijzigd artikel :N3"},{"id":"e77","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-9349892d0c5273f648db08e7","quote":"Wet van 02-05-2019 gepubliceerd op 15-05-2019\nGewijzigd artikel :951"},{"id":"e78","sourceId":"kb-wib-92-justel-amendments-table","passageId":"p-c125e85f7d5511e372b7b872","quote":"Wet van 27-12-2021 gepubliceerd op 31-12-2021\nGewijzigd artikel :95.1"},{"id":"e79","sourceId":"kb-wib-92-amendment-royal-decree-2009-01-27","passageId":"p-d5564cdd0e6f1fb3eab3f73b","quote":"Publicatie: 3 februari 2009"},{"id":"e80","sourceId":"kb-wib-92-amendment-royal-decree-2009-01-27","passageId":"p-d5564cdd0e6f1fb3eab3f73b","quote":"Inwerkingtreding : 13 februari 2009"},{"id":"e81","sourceId":"kb-wib-92-amendment-royal-decree-2009-01-27","passageId":"p-d1f630c8eeeacbd6f4a9d04d","quote":"Art. 12. In artikel 95.1, tweede lid, van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij de koninklijke besluiten van 21 december 2006, 12 maart 2007, 3 juni 2007 en 20 december 2007, worden de woorden \"het Nationaal Fonds voor Wetenschappelijk Onderzoek en het Fonds voor Wetenschappelijk Onderzoek Vlaanderen,\" vervangen door de woorden"},{"id":"e82","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-cb98186d7c1ead97d14ac893","quote":"31 JULI 2009. - Koninklijk besluit tot wijziging van het KB/WIB 92 op het stuk van de vrijstelling van doorstorting van bedrijfsvoorheffing"},{"id":"e83","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-cb98186d7c1ead97d14ac893","quote":"Publicatie: 7 augustus 2009"},{"id":"e84","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-d1976c874f7b01da8b2d9251","quote":"Artikel 1. In artikel 95.1 van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en gewijzigd bij de koninklijke besluiten van 21 december 2006, 12 maart 2007, 3 juni 2007, 20 december 2007 en 27 januari 2009, worden de volgende wijzigingen aangebracht :"},{"id":"e85","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-d1976c874f7b01da8b2d9251","quote":"het tweede lid wordt opgeheven;"},{"id":"e86","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-d1976c874f7b01da8b2d9251","quote":"het derde lid wordt opgeheven."},{"id":"e87","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-9e3fff57ecf47f1a6bfe2c8b","quote":"Artikel 1, 1°, en artikel 2, B, 6°, b, hebben uitwerking met ingang van 1 januari 2009."},{"id":"e88","sourceId":"kb-wib-92-amendment-royal-decree-2009-07-31","passageId":"p-84d8492b3cf133e0f92a2c81","quote":"Artikel 1, 2°, artikel 2, A, 2° tot 4°, B, 1°, 8°, 10°, b, en C, 1°, en artikel 4, 1° en 4°, hebben uitwerking met ingang van 1 juni 2009."},{"id":"e89","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15","passageId":"p-4763b365fb558cb0da1958e2","quote":"Publicatie: 18 december 2013"},{"id":"e90","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15","passageId":"p-0897c7cefd32fbd04dde4cbc","quote":"Artikel 1. Bijlage III van het KB/WIB 92, vervangen bij het koninklijk besluit van 11 december 2012 en gewijzigd bij de koninklijke besluiten van 4 maart 2013 en 23 mei 2013, wordt vervangen door de bijlage van dit besluit."},{"id":"e91","sourceId":"various-tax-provisions-act-2019-05-02","passageId":"p-d129f24acb3f24d0fe739ce5","quote":"Publicatie: 15 mei 2019"},{"id":"e92","sourceId":"various-tax-provisions-act-2019-05-02","passageId":"p-d129f24acb3f24d0fe739ce5","quote":"Inwerkingtreding : 25 mei 2019"},{"id":"e93","sourceId":"various-tax-provisions-act-2019-05-02","passageId":"p-27c8916ac20dee3dbaaed549","quote":"TITEL 8. - OPHEFFING VAN EEN BIJ WET BEKRACHTIGDE BEPALING IN HET KB/WIB 92"},{"id":"e94","sourceId":"various-tax-provisions-act-2019-05-02","passageId":"p-4b22df216c10b14af68241b3","quote":"wordt het derde lid, ingevoegd bij het koninklijk besluit van 15 december 2013 en bekrachtigd bij de programmawet van 19 december 2014, opgeheven."},{"id":"e95","sourceId":"various-tax-provisions-act-2019-05-02","passageId":"p-4b22df216c10b14af68241b3","quote":"(1)<W 2021-06-27/02, art. 11, 002; Inwerkingtreding : 10-07-2021>"},{"id":"e96","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-49c4a3e44e1a56a5f4626314","quote":"15 DECEMBER 2013. - Koninklijk besluit tot wijziging van het KB/WIB 92 inzake de vrijstelling van doorstorting van bedrijfsvoorheffing in toepassing van artikel 2757, vierde lid, van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e97","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-49c4a3e44e1a56a5f4626314","quote":"Publicatie: 20 december 2013"},{"id":"e98","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-49c4a3e44e1a56a5f4626314","quote":"Nummer: 2013003421"},{"id":"e99","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-49c4a3e44e1a56a5f4626314","quote":"bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2014-12-19/07, art. 63, 1"},{"id":"e100","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-051f55f879736a7d941eebdc","quote":"Artikel 1. Artikel 951 van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 28 augustus 2006 en gewijzigd bij de koninklijke besluiten van 21 december 2006, 12 maart 2007, 3 juni 2007, 8 juni 2007, 20 december 2007, 27 januari 2009 en 31 juli 2009, wordt aangevuld met een lid, luidende :"},{"id":"e101","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-051f55f879736a7d941eebdc","quote":"\"In uitvoering van artikel 2757, vierde lid, van hetzelfde Wetboek wordt het in artikel 2757, derde lid, van hetzelfde Wetboek bedoelde percentage van niet te storten bedrijfsvoorheffing gebracht op 1,12 pct. voor deze werkgevers.\""},{"id":"e102","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-2de193728b59a63ce0cbedde","quote":"Art. 2. Dit besluit treedt in werking op 1 januari 2014."},{"id":"e103","sourceId":"kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7","passageId":"p-0af2d68189765ef562fd078b","quote":"Wet van 19-12-2014 gepubliceerd op 29-12-2014"}],"actor":{"text":"The King (by decree deliberated in the Council of Ministers), with effects for workers who perform overtime and their employers.","evidenceIds":["e2","e5"]},"action":{"text":"Art. 16 inserts in art. 154bis of the Income Tax Code 1992 a power for the King to raise the percentage of its second paragraph (the tax reduction for overtime pay) to at most 66.81%; art. 29 inserts in art. 275.1 of the same Code a power to raise the percentage of its third paragraph (the part of withholding tax on overtime pay the employer need not remit) to at most 32.19%.","evidenceIds":["e1","e2","e4","e5","e7"]},"timing":[{"text":"Both changes apply to pay for hours performed as overtime that is paid or granted from 1 April 2007 (art. 18, third paragraph, and art. 33). Act published 28 December 2006.","evidenceIds":["e3","e6","e8"]},{"text":"Historical: according to the Central Economic Council (advice 2009-251), no royal decree was taken under the 2006 single-ceiling power; the Act of 17 May 2007 replaced it with two-tier maxima. The royal decree of 3 June 2007, which implements art. 154bis, third paragraph, and art. 275.1, fourth paragraph, as inserted by the Programme Act 2006 and amended by the Act of 17 May 2007, raised the 24.75% base to those maxima: worker 66.81% (20% statutory surcharge) and 57.75% (50 or 100%), employer 32.19% and 41.25%, for overtime pay paid or granted from 1 April 2007. It was published on 19 June 2007, entered into force on 29 June 2007 and was confirmed by the Act of 24 July 2008 (art. 12) with effect from its entry into force. The current Income Tax Code (version for income 2026) keeps 57.75% (worker) and 41.25% (employer) for hours with a 50 or 100% surcharge; from income 2027 the employer's non-remitted amount is reduced in proportion to a correction factor.","evidenceIds":["e9","e10","e11","e15","e16","e17","e18","e20","e21","e22","e24","e25","e26","e27","e28","e29","e12","e13","e14","e19","e23","e30","e31"]},{"text":"Current text (FisconetPlus, version for income 2026): art. 63/19 KB/WIB 92 still raises the worker's 24.75% to 66.81% (20% statutory surcharge) and 57.75% (50 or 100%), now citing art. 154bis, fifth paragraph (art. 7 of the royal decree of 22 May 2017, Gazette 6 June 2017, in force 16 June 2017, only replaced 'artikel 154bis, derde lid' by 'artikel 154bis, vijfde lid'); art. 95/1 still raises the employer's 24.75% to 32.19% and 41.25%, citing art. 275/1, fourth paragraph; its second paragraph was repealed for remuneration paid or granted from 1 January 2022 (Programme Act of 27 December 2021, arts. 3 and 12, Gazette 31 December 2021); that paragraph was the one added by the royal decree of 20 December 2007 (from 1 January 2008), which raised the non-remitted withholding tax for paid sports practitioners (art. 275/6 ITC) from 70% to 80%; it never carried the overtime rates. The 'second paragraph' that the royal decree of 3 June 2007 attributes to the decree of 22 August 2006 is a different paragraph: the original art. 95/1 on scientific research (50% raised to 65%), which became the second paragraph when the overtime paragraph was put before it; a paragraph on shift and night premiums added by the royal decree of 21 December 2006 (5.63% raised to 10.7%) then became the third, and the royal decree of 12 March 2007 only updated a cross-reference in the research paragraph. The percentages set in 2007 are unchanged; what changed since are the hour ceilings in the Code (see lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7). Later history, read 9 December 2026 from the Justel table of amending acts (kb-wib-92-justel-amendments-table) and the amending texts: the table lists for art. 95/1, after 2007, only the royal decrees of 27 January 2009 and 31 July 2009, a royal decree of 15 December 2013 published 20 December 2013, the Act of 2 May 2019 and the Act of 27 December 2021. The royal decree of 27 January 2009 (art. 12; Gazette 3 February 2009, in force 13 February 2009) only renamed the research funds in the second (research) paragraph. The royal decree of 31 July 2009 (art. 1; Gazette 7 August 2009) repealed the second (research) paragraph with effect from 1 January 2009 and the third (shift/night) paragraph with effect from 1 June 2009 (art. 5), which left overtime and sports. The royal decree of 15 December 2013 (numac 2013003421; Gazette 20 December 2013; in force 1 January 2014, art. 2; confirmed by the Act of 19 December 2014, art. 63, 1°, with effect from its entry into force), art. 1, then added a third paragraph: under art. 275/7, fourth paragraph, ITC (the general exemption from remitting withholding tax), the percentage of art. 275/7, third paragraph, was set at 1.12% for those employers. That paragraph, not overtime, is the one art. 48 of the Act of 2 May 2019 (Title 8, 'repeal of a provision of the KB/WIB 92 confirmed by law'; Gazette 15 May 2019, in force 25 May 2019) repealed, describing it as 'het derde lid, ingevoegd bij het koninklijk besluit van 15 december 2013 en bekrachtigd bij de programmawet van 19 december 2014'. Paragraph sequence: from 1 January 2006 research; from 1 April 2007 overtime, research, shift/night; from 1 January 2008 overtime, research, shift/night, sports; from 1 January 2009 overtime, (research repealed), shift/night, sports; from 1 June 2009 overtime, sports; from 1 January 2014 overtime, sports, general exemption under art. 275/7 (1.12%); from 25 May 2019 overtime, sports; from 1 January 2022 overtime only. The Programme Act's 'tweede lid, ingevoegd bij het koninklijk besluit van 20 december 2007' was therefore accurate: in 2021 the sports paragraph was the second paragraph.","evidenceIds":["e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e54","e55","e56","e57","e58","e59","e60","e61","e62","e63","e64","e65","e66","e67","e68","e69","e70","e71","e72","e73","e74","e75","e77","e78","e79","e80","e81","e82","e83","e84","e85","e86","e87","e88","e91","e92","e93","e94","e76","e89","e90","e95","e96","e97","e98","e99","e100","e101","e102","e103"]}],"quantities":[{"text":"Ceilings: 66.81% (art. 154bis, worker's tax reduction) and 32.19% (art. 275.1, employer's non-remittance).","evidenceIds":["e2","e5"]}],"limitations":["Research package rq-fca341f97a988aecb432fc237dd789b0 (arts. 16 and 18) and rq-925921b940429a637779fcc659b1ccbc (arts. 29 and 33). The index labels p-9912590ecdf3cdf7e7c6c9c8 'Art. 16'; it is the third paragraph of art. 18 (application rule for art. 16). The royal decree of 3 June 2007 confirms that the percentage in art. 154bis, second paragraph (worker's tax reduction), and in art. 275.1, third paragraph (employer's non-remittance), was 24.75% in 2007; the 2006 wording of the amended articles themselves was not read.","Instrument: Programme Act (I) of 27 December 2006 (federal statute), consolidated Justel text updated to 4 June 2024; published 28 December 2006, general entry into force 7 January 2007 per the Justel title block (p-e4b315befbfbf3ab1d7d950a), erratum Gazette 24 January 2007. The cited articles are amending provisions: the operative text sits in the amended code or decree, which may have been changed many times since 2006; the current wording of the amended provisions was not read.","Historical provision. The 2006 power was not used in its single-ceiling form (CRB advice no. 1.671, doc. CRB 2009-251, footnote 3, archived as crb-advice-2009-251-overtime; the advice misdates the Programme Act as '27 december 2007'). Arts. 25-26 of the Act of 17 May 2007 replaced it with two-tier maxima. The royal decree of 3 June 2007 (overtime-relief-royal-decree-2007-06-03, Justel consolidation) confirms the CRB: its art. 1 inserts section XXVduodecies with art. 63^19 in the royal decree implementing the ITC 1992 (worker 66.81% / 57.75%) and its art. 2 adds a first paragraph to the existing art. 95^1 (employer 32.19% / 41.25%), for hours with a 20% and with a 50 or 100% statutory surcharge, applying to overtime pay paid or granted from 1 April 2007; its preamble cites arts. 154bis and 275.1 as amended by the Programme Act (I) 2006 and the Act of 17 May 2007, and the interprofessional agreement 2007-2008 that set the rates at the legal maxima. The CRB's 'arts. 63/19 and 95/1' is correct, except that art. 95^1 was amended, not inserted. Justel lists no amendment of the 2007 decree itself, only its confirmation by the Act of 24 July 2008 (art. 12) with effect from its entry into force on 29 June 2007; the current arts. 63^19 and 95^1 were read on 9 December 2026 in their FisconetPlus versions for income 2026 (itc-royal-decree-art-63-19-income-2026, itc-royal-decree-art-95-1-income-2026): the four percentages are unchanged since 2007; art. 63^19 now cites art. 154bis, fifth paragraph (from 16 June 2017, art. 7 of the royal decree of 22 May 2017, archived as kb-wib-92-amendment-royal-decree-2017-05-22: a cross-reference update only), and art. 95^1's second paragraph was repealed from 1 January 2022 (arts. 3 and 12 of the Programme Act of 27 December 2021, archived as programme-act-2021-12-27). Settled from the two decrees, read 9 December 2026 (kb-wib-92-amendment-royal-decree-2006-08-22, kb-wib-92-amendment-royal-decree-2007-12-20, both Justel, LEGISLATION, VERIFIED): the royal decree of 22 August 2006 (art. 2; Gazette 28 August 2006; remuneration paid or granted from 1 January 2006) inserted art. 95/1 with a single paragraph that raised, under art. 275/3, last paragraph, ITC, the non-remitted withholding tax of universities, colleges, the FNRS and the FWO from 50% to 65% (scientific research). The royal decree of 3 June 2007 (art. 2) put the overtime paragraph before it and edited 'het tweede lid', so that research paragraph became the second paragraph: that is the paragraph the 2007 overtime decree attributes to the decree of 22 August 2006. The royal decree of 20 December 2007 (art. 1; Gazette 31 December 2007; income paid or granted from 1 January 2008) then added a further paragraph raising, under art. 275/6, last paragraph, ITC (paid sports practitioners; the preamble speaks of the wages sports clubs pay their players), the non-remitted 70% to 80%. That sports paragraph is the one art. 3 of the Programme Act of 27 December 2021 calls 'tweede lid ... ingevoegd bij het koninklijk besluit van 20 december 2007' and repealed for remuneration paid or granted from 1 January 2022, in the subsection reforming withholding tax for sports practitioners. The two sources therefore describe different paragraphs and do not contradict each other; the 2022 repeal did not concern overtime, and the first paragraph with the overtime rates (32.19% / 41.25%) was not touched. The two intermediate decrees, now archived and read (kb-wib-92-amendment-royal-decree-2006-12-21, kb-wib-92-amendment-royal-decree-2007-03-12, Justel, LEGISLATION), remove nothing: the royal decree of 21 December 2006 (art. 1; Gazette 29 December 2006; shift and night premiums paid or granted from 1 April 2007) added a paragraph raising, under art. 275/5, § 1, last paragraph, ITC, the non-remitted withholding tax on shift and night premiums from 5.63% to 10.7%; the royal decree of 12 March 2007 (art. 6; Gazette 20 March 2007; remuneration from 1 January 2007) only replaced 'artikel 275.3, laatste lid' by 'artikel 275.3, § 1, laatste lid' in the research paragraph. Paragraph order therefore was: August 2006 research; December 2006 research, shift/night; June 2007 overtime, research (the 'tweede lid' the June 2007 decree edits, the only one still reading 'van het Wetboek van de inkomstenbelastingen 1992'), shift/night; from 2008 overtime, research, shift/night, sports. Answered (read 9 December 2026; kb-wib-92-justel-amendments-table, kb-wib-92-amendment-royal-decree-2009-01-27, kb-wib-92-amendment-royal-decree-2009-07-31, various-tax-provisions-act-2019-05-02, all Justel, LEGISLATION): the research and shift/night paragraphs were both repealed by art. 1 of the royal decree of 31 July 2009 (Gazette 7 August 2009), the research paragraph ('het tweede lid') with effect from 1 January 2009 and the shift/night paragraph ('het derde lid') with effect from 1 June 2009 (art. 5); the royal decree of 27 January 2009 (art. 12, in force 13 February 2009) had just renamed the research funds in that second paragraph, so its change was overtaken retroactively. Between the two repeals the decree speaks of the paragraphs by their numbers at the time it was made; the two-paragraph article that remained (overtime, sports) is consistent with what followed: a royal decree of 15 December 2013 inserted a 'derde lid', and art. 48 of the Act of 2 May 2019 (in force 25 May 2019) repealed that third paragraph by that name. In 2021 the sports paragraph was therefore the second paragraph, and the Programme Act's 'tweede lid' was accurate, not a miscount. The third paragraph came from the royal decree of 15 December 2013 published 20 December 2013 (kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7, Justel, LEGISLATION, read 9 December 2026): art. 1 added it ('wordt aangevuld met een lid'), setting the non-remitted percentage of art. 275/7, third paragraph, ITC at 1.12% under art. 275/7, fourth paragraph; it applied from 1 January 2014 (art. 2). Its amending formula says art. 95/1 was inserted by a decree of '28 augustus 2006' (the publication date of the decree of 22 August 2006) and lists a decree of 8 June 2007 that the Justel table does not show for art. 95/1; neither point changes the sequence. The other royal decree of that date (kb-wib-92-amendment-royal-decree-2013-12-15, published 18 December 2013) only replaces Annex III (the withholding-tax scales) and does not touch art. 95/1. Remaining gaps: The wording of art. 48 of the 2019 Act before its correction by art. 11 of the Act of 27 June 2021 (in force 10 July 2021) was not read; the corrected text names art. 95/1 of the KB/WIB 92. The FisconetPlus version for income 2026 shows the overtime paragraph followed by '(...)' and a note only on the second paragraph's repeal; it does not show the 2019 repeal. The current rule is recorded in lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7. The current ITC (income-tax-code-art-154bis-income-2026, income-tax-code-art-275-1-income-2026) keeps the 24.75% base, these maxima and the rule that a raising decree lapses unless confirmed by law within 12 months; from 1 January 2027 the employer's non-remittance is reduced by the correction factor of art. 275^0/2 (income-tax-code-art-275-1-income-2027; inserted by the Programme Act of 30 May 2026, arts. 20 and 33). The yearly hour caps have changed several times (180, 280 or 360 hours in the version for income 2026). These are tax rules, not employment-law rules; they do not change the overtime premium owed under the Labour Act of 16 March 1971.","Some quotes were cut short where an earlier extraction had decoded characters wrongly.","For Flie, overtime hours recorded in time entries feed payroll; the tax relief is computed by the payroll provider, not by Flie.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from kb-wib-92-amendment-royal-decree-2009-07-31 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73

- inputSha256: `ae7f250a51acefe5f10dfdc2d0f2bf4b1849b3ecd938cc894c497b748860e907`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-676237caa4f6d0aa10833fab (context), construction-works-act-1960/p-65c89598b89d2464a4f3e90a (cited), construction-works-act-1960/p-fee80bd5b667f5d08508ac73 (context), construction-works-act-1960/p-1cf998ca07adf6d29e91b4d9 (context), construction-works-act-1960/p-429078831b051d27fa3e9ae8 (cited), construction-works-act-1960/p-2c69dabf6c1f15420fa59e66 (cited), construction-works-act-1960/p-4a521767c701965a47644925 (cited), construction-works-act-1960/p-0c102377645fc933f9e8f671 (cited), construction-works-act-1960/p-986609faabbe7913c762783c (context), construction-works-royal-decree-1960-05-30/p-2d45b8b46753ec4f7c5cbf22 (context), construction-works-royal-decree-1960-05-30/p-7f5d2994b4b36454c4b1b754 (cited), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73","kind":"definition","title":"Scope of the Act of 6 April 1960 on the execution of construction works (arts. 1-3; royal decree of 30 May 1960 art. 1): the Act covers the listed works, from ground, foundation, road, masonry and concrete, demolition, roofing, carpentry, glazing, painting, heating, ventilation and sanitary works, scaffolding and underground pipes to electrical installations and metal construction in the building industry, and the King may change the list; it does not apply to works by the owner alone or with spouse or relatives up to the fourth degree, unpaid mutual help or social service, occasional household works within royal maxima (four days a year per owner), ancillary works by own staff of a non-construction business not for third parties, and self-employed persons working alone or with family helpers who are registered or present themselves as contractors","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-65c89598b89d2464a4f3e90a","quote":"6 APRIL 1960. - Wet betreffende de uitvoering van bouwwerken."},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"Artikel 1. Deze wet is van toepassing op de hierna opgesomde werken :"},{"id":"e3","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De grondwerken, daaronder begrepen de werken voor het boren, diepboren, uitgraven van putten en draineren;"},{"id":"e4","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De werken voor het aanleggen van verwarming, verluchting en luchtverversing;"},{"id":"e5","sourceId":"construction-works-act-1960","passageId":"p-2c69dabf6c1f15420fa59e66","quote":"De werken voor het aanleggen en herstellen van elektrische leidingen en installaties in het bouwbedrijf.(25° De metaalbouwwerken in het bouwbedrijf.)"},{"id":"e6","sourceId":"construction-works-act-1960","passageId":"p-4a521767c701965a47644925","quote":"kan de Koning sommige werken van de in artikel 1 vermelde lijst weglaten of die lijst aanvullen met andere werken"},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"Art. 3. Deze wet is niet van toepassing op :"},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4"},{"id":"e9","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;"},{"id":"e10","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;"},{"id":"e11","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;)"},{"id":"e12","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze."},{"id":"e13","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-7f5d2994b4b36454c4b1b754","quote":"mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden."}],"actor":{"text":"Anyone carrying out the construction works listed in art. 1 of the Act of 6 April 1960.","evidenceIds":["e1","e2"]},"action":{"text":"The Act applies to the works listed in art. 1, 1° to 25° (for example ground works, heating and ventilation works, electrical installations and metal construction in the building industry).","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The King may remove works from the list or add other works within the competence of the joint committee for construction, after the proposal or advice of the listed bodies.","evidenceIds":["e6"]}],"exceptions":[{"text":"Works by the owner (meester van het werk) alone or helped only by spouse or relatives up to the fourth degree.","evidenceIds":["e7","e8"]},{"text":"Occasional works with unpaid help as mutual aid for one's own home or as social service.","evidenceIds":["e9"]},{"text":"Occasional household works within the maxima set by the King: four days a year per owner (royal decree of 30 May 1960, art. 1).","evidenceIds":["e10","e13"]},{"text":"Ancillary works in a business whose main activity is not listed construction works, carried out by its own staff and not for third parties.","evidenceIds":["e11"]},{"text":"Work by a self-employed person alone or with family helpers, if registered as contractor or presenting itself as such to the public.","evidenceIds":["e12"]}],"limitations":["Research packages rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960; assigned passages p-65c89598b89d2464a4f3e90a, p-4a521767c701965a47644925, p-0c102377645fc933f9e8f671) and rq-087de8588abbbcafc57e68d4e6f68d0e (construction-works-royal-decree-1960-05-30). Art. 1 (p-429078831b051d27fa3e9ae8, p-2c69dabf6c1f15420fa59e66) and the decree's art. 1 (p-7f5d2994b4b36454c4b1b754) are neighbouring context.","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026. Art. 4, 1° and art. 4bis were repealed by the Act of 18 May 2026 from 1 June 2026; their earlier wording is not in the copy. Force on 9 December 2026 and later amendments were not verified.","Only some of the 25 listed works are quoted; the full list is in art. 1. The reference to the 'handels- of ambachtsregister' is historic (now the Crossroads Bank for Enterprises); how that maps today was not verified. Wording '(en het geen werken betreft voor rekening van derden;)' was inserted by royal decree no. 5 of 23 October 1978.","For Flie: the company administrator could mark which work types or sites fall under the Act, as the company's own value, so that Flie can warn (never block) when work is planned or recorded on a Saturday, Sunday or public holiday.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-works-act-1960 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-80abac44-1556-497d-8a44-b0268160292a

- inputSha256: `81ccee4c057a13db5bd74bedf417eef43b0e5a789e9f912dffa96fa81df09c4a`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e5dea6e057fdb7de714848e5 (cited), fps-employment-posting-sheet-pc124-en/p-05aefb71ec58ed02c94b975c (context), fps-employment-posting-sheet-pc124-fr/p-dd61114ab1988eb647552089 (cited), fps-employment-posting-sheet-pc124-fr/p-c1449039ae2819a1b117a7c8 (cited), fps-employment-posting-sheet-pc124-fr/p-42bfffb6c627a48ed5c92ca3 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (cited), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-80abac44-1556-497d-8a44-b0268160292a","kind":"reference","title":"PC 124 posting sheet: listed wages and conditions are minimums; a joint-committee CLA binds member employers from its entry into force and, for its individual clauses, all other employers in the committee's remit from 15 days after its Gazette notice (Act of 5 December 1968, arts. 19, 25, 26); the sheet applies them to posted workers once the CLA is declared generally binding (the decree takes effect from the CLA's entry into force, never more than one year before the decree's publication)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5dea6e057fdb7de714848e5","quote":"This information sheet lists the wages and other terms of employment as concluded by collective labour"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5dea6e057fdb7de714848e5","quote":"These wages and other provisions also apply to posted workers, when this CLA has been declared"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5dea6e057fdb7de714848e5","quote":"Royal Decree in the Belgian Official Gazette, with retroactive effect (up to a maximum of one year before"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dd61114ab1988eb647552089","quote":"Ces salaires et autres dispositions s'appliquent également aux travailleurs détachés, lorsque cette"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dd61114ab1988eb647552089","quote":"vigueur 10 jours après la publication de l'arrêté royal au Moniteur belge, avec effet rétroactif (jusqu'à"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dd61114ab1988eb647552089","quote":"Cette fiche est régulièrement mise à jour. Il est recommandé aux travailleurs détachés et à leurs"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c1449039ae2819a1b117a7c8","quote":"Concertation sociale ne peut pas être rendu responsable pour d'éventuelles imperfections."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-7e368a41bca44b22b1a24544","quote":"Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad."}],"actor":{"text":"Employers of workers employed in Belgium in joint committee 124, including foreign employers posting workers to Belgium.","evidenceIds":["e1","e2","e4"]},"action":{"text":"According to the sheet, employers must pay at least the wages and apply the terms of employment fixed by the committee's CLAs to workers employed in Belgium, according to the position performed, and for posted workers these apply when the CLA has been declared generally binding by royal decree. Under the Act of 5 December 1968: a CLA concluded in the joint committee binds of itself the signatory organisations and the employers that are their members or signed it (art. 19); its clauses on individual relations between employer and worker also bind all other employers and workers within the joint committee's remit and the agreement's scope (art. 26), so an employer in the committee's remit that is not a member of a signatory organisation is bound by those clauses without a royal decree; and a CLA declared generally binding binds all employers and workers within the committee's remit and the agreement's scope (art. 31).","evidenceIds":["e1","e2","e4","e10","e11","e12"]},"conditions":[{"text":"Whether and when a CLA was declared binding can be checked in the Gazette or FOD WASO's CLA search; the sheet is updated regularly and posted workers and employers are advised to consult it throughout the posting. FOD WASO disclaims responsibility for possible imperfections in the sheet, so the sheet is a pointer to the CLA and decree, not a substitute for them.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Art. 26: the binding effect on employers and workers other than those of art. 19 does not arise where the individual employment contract contains a written clause contrary to the agreement. Art. 31 on a CLA declared generally binding contains no such reservation.","evidenceIds":["e13","e10"]}],"timing":[{"text":"Act of 5 December 1968: members of signatory organisations and signatory employers are bound from the CLA's entry into force (art. 19); the binding effect of art. 26 on all other employers in the committee's remit applies fifteen days after the notice in the Belgian Official Gazette under art. 25, first paragraph (subject, date, duration, scope and place of filing of the CLA). The notice dates of the PC 124 CLAs summarised in the sheet were not checked and are unknown here.","evidenceIds":["e11","e14","e15"]},{"text":"Art. 32 of the Act of 5 December 1968: the royal decree declaring a CLA generally binding takes effect from the date on which the CLA enters into force, but can never reach back more than one year before the decree's publication.","evidenceIds":["e8","e9"]},{"text":"Guidance wording only (FOD WASO sheet, not law): the sheet says the provisions enter into force 10 days after the royal decree's publication in the Belgian Official Gazette, with retroactive effect of up to one year before publication. Art. 32 of the archived Act contains no 10-day rule; the legal basis of the sheet's 10-day wording was not checked and it is not used as the effective date.","evidenceIds":["e3","e5"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The sheet also states that it meets the information requirements of Directive (EU) 2020/1057 for posting of road-transport drivers; that claim was not examined. The table of contents of the French version (passage p-42bfffb6c627a48ed5c92ca3) is navigation only and was not turned into claims.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-10: timing and title restated from art. 32 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-0bdd4ed71d11f396d4bbc92d); the sheet's '10 days after publication' wording is kept only as attributed guidance (AUTHORITY, GUIDANCE_AS_LAW).","LR5 improvement 2026-12-10: the sheet's disclaimer is a statement about the source's reliability, not an exception to the employer's obligation; moved from exceptions to the condition on consulting the sheet, and exceptions are now empty.","LR5 improvement 2026-12-10: action attributed to the sheet and completed with the binding basis in arts. 19 and 31 of the Act of 5 December 1968 (passages p-384076158ee5caffb9ca3388, p-577d811dd337a771f8867700). The Posting Act's own reference to generally binding CLAs was not re-read here.","LR5 improvement 2026-12-10: two independent reviews found that the record implied a PC 124 employer that is not a member of a signatory organisation is bound only after a declaration of general binding force. Art. 26 of the Act of 5 December 1968 (passage p-a697d61c3b1144682431b98f), with the art. 25 notice (p-7e368a41bca44b22b1a24544), was added to title, action, exceptions and timing. Not determined here: which clauses of each PC 124 CLA are clauses on individual relations in the sense of art. 26, whether art. 26 reaches an employer established abroad that posts workers (the sheet ties posted workers to general binding force; the Posting Act was not re-read), and how a written contrary clause relates to a generally binding CLA beyond the wording of arts. 26 and 31.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8c17c6ec-6ecd-452f-be3b-7c299b071967

- inputSha256: `ca292a1520da35c63fda8d9e829a2434f402bf4064890698bccabf150c385d9a`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e5eb778782f9f6537dd20f24 (context), fps-employment-posting-sheet-pc124-en/p-96761786145ddd590996d53a (cited), fps-employment-posting-sheet-pc124-en/p-3a6513328c3023e00887e720 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-318f15c2c591bb2944aeaac9 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-95cd9b9b689649b799717308 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-b10caa8321cf65c9dc05d677 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-c6c651850356167400f464b5 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-f7faffa0818c72c16c5b05ed (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-0178bdc94528152dbf02c0da (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-3ec6d27e945fa42b04d9c14e (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-7f56deffafe90406ae35edb6 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-f966896ab3450af27f52254d (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-2aaae3f22063c3e25ab8f03e (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-b80b0175dcfeb138466ecbfc (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7947a0d752725f55200be318 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-54423ad7d0d7bd67227941da (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-8c17c6ec-6ecd-452f-be3b-7c299b071967","kind":"definition","title":"PC 124 category IA: above-average category I workers, diploma starters and recruits after IBO/FPI/PFI/IBU training; category II wage after 6 months and category IIA within 24 months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"• the blue collar workers referred to in Article 4, who demonstrate in the opinion of the employer"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"• the blue collar workers who begin their working life and who have obtained a construction"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"diploma at the end of their full time education. After 6 months their wage amounts minimum"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"to that of the category II. Within a period of maximum 24 months from the recruitment, they"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"• The blue collar workers recruited after completion of an \"individuele beroepsopleiding\""},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"After six months their wage amounts minimum to that of the category II. Within a maximum period of"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-96761786145ddd590996d53a","quote":"employer, the period of 24 months can be reduced."},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-95cd9b9b689649b799717308","quote":"22 JUNI 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-95cd9b9b689649b799717308","quote":"9 januari 2020, gesloten in het Paritair Comité voor het bouwbe-"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-c6c651850356167400f464b5","quote":"BELGISCH STAATSBLAD — 03.08.2020 — MONITEUR BELGE"},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-0178bdc94528152dbf02c0da","quote":"3 maart 2020 onder het nummer 157427/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-f966896ab3450af27f52254d","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. Cette convention collective de travail entre en vigueur le\n1 september 2019."},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"Berufsausbilding im Unternehmen″ (IBU via ADG). Na 6 maanden"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"van maximum 24 maanden vanaf de aanwerving, gaan zij over naar"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e20","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-ba8afcf862e55dadc8dc80f5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e21","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-ba8afcf862e55dadc8dc80f5","quote":"33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE"},{"id":"e22","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e23","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"(PFI via FOREM). Na 6 maanden"},{"id":"e24","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e25","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."}],"actor":{"text":"Employer of a PC 124 manual worker in category IA.","evidenceIds":["e1"]},"action":{"text":"Category IA covers category I workers with more than average ability in the employer's opinion, starters with a construction diploma from full-time education, and workers recruited after an individual vocational training (IBO via VDAB, FPI via Bruxelles Formation, PFI via FOREM, IBU via ADG).","evidenceIds":["e1","e2","e5"]},"timing":[{"text":"Diploma starters and recruits after these trainings earn at least the category II wage after 6 months and move to category IIA within at most 24 months of recruitment with the same employer; the employer may shorten the 24 months.","evidenceIds":["e3","e4","e6","e7"]},{"text":"Art. 5 of agreement 123570/CO/124 (generally binding by the royal decree of 10 April 2015, from 1 July 2014) has the rule for diploma starters; its last indent, on workers recruited after an individual vocational training (IBO, FPIe, PFI, IBU), reads as replaced by art. 3 of agreement 157427/CO/124 of 9 January 2020, in force from 1 September 2019. That agreement was made generally binding by the royal decree of 22 June 2020 (Gazette of 3 August 2020). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; 1 September 2019 is less than a year before 3 August 2020, so the replaced indent binds generally from 1 September 2019.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"History of the indent: it was first added to art. 5 by art. 3 of agreement 155214/CO/124 of 30 September 2019 (workers recruited after an IBO via VDAB, FPIe via Bruxelles Formation or PFI via FOREM, without IBU), in force from 1 September 2019 and made generally binding by the royal decree of 6 March 2020 (Gazette of 13 May 2020); under art. 32 of the Act of 5 December 1968 that binding force runs from 1 September 2019, less than a year before publication. Agreement 157427 then replaced the indent from the same date and added IBU via ADG.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e17","e18"]}],"limitations":["Research package rq-71b508a05695838280846127844d2d4f (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Art. 5 was amended by CLAs 155214 and 157427 according to the sheet; check the current consolidated text.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the royal decrees binding agreement 123570 (10 April 2015, pc124-worker-categories-cao-binding-2015-04-10) and the amending agreement 157427 (22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) are now archived and were read. They settle what the sheet only asserted: art. 5 gives diploma starters at least the category II wage after 6 months and category IIA within at most 24 months from recruitment with the same employer (the employer may shorten the 24 months), and art. 3 of 157427 gives the same rule to workers recruited after an IBO (VDAB), FPIe (Bruxelles Formation; the sheet says FPI), PFI (FOREM) or IBU (ADG), in force 1 September 2019 and generally binding from that date. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Still open: the amendment of 30 September 2019 (155214), which first added this indent, and its binding decree (6 March 2020 according to the sheet) were not read here; amendments after 2022 were not searched for.","Update 2026-12-10: the royal decree of 6 March 2020 binding agreement 155214 is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020, annex in Dutch and French) and was read. It settles the point left open on 9 December: art. 3 of 155214 added the indent on workers recruited after an IBO (VDAB), FPIe (Bruxelles Formation) or PFI (FOREM), with the category II wage after 6 months and category IIA within at most 24 months (same employer, shortening at the employer's discretion), in force 1 September 2019 and generally binding from that date; IBU (ADG) came only with 157427, which replaced the indent from the same date. A timing entry was added. The Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passage p-b8ff7699fdc5c328b72e33e7) reads as here and also spells the Brussels route 'FPle'. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Still open: amendments after 2022 were not searched for.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-a781b8a8-0acb-4a8c-8d11-03890337b73b

- inputSha256: `5b4d042ceca416f5e93362845d35b4e9e6efcf7535db67ce444c9a2daaa50d08`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-f2ad57b0bf83df9a11db3621 (context), fps-employment-posting-sheet-pc124-en/p-ab2d696b6c32661e6a9302ee (cited), fps-employment-posting-sheet-pc124-en/p-a8658bb3b52b325ce5f9e703 (cited), fps-employment-posting-sheet-pc124-en/p-3efeb48d26eea251dd724289 (cited), fps-employment-posting-sheet-pc124-en/p-ba26a39cd2bad151751ca144 (cited), fps-employment-posting-sheet-pc124-en/p-26408cc76ead80c6c0ca28d1 (context), fps-employment-posting-sheet-pc124-fr/p-54741bc3473ecff206aaf3a2 (context), fps-employment-posting-sheet-pc124-fr/p-ce7cd897d75a9acef860a983 (cited), fps-employment-posting-sheet-pc124-fr/p-d6131614100eced0f8c37f81 (cited), fps-employment-posting-sheet-pc124-fr/p-603d29b491623098dd2334a8 (cited), fps-employment-posting-sheet-pc124-fr/p-deae41a2d0d4ff9a29aada56 (cited), fps-employment-posting-sheet-pc124-fr/p-4d789a9db4cc7ab79bd51a0e (context), fps-employment-posting-sheet-pc124-nl/p-efbf655ea85b73a369b7dbd2 (context), fps-employment-posting-sheet-pc124-nl/p-0865510d3a91bc31d6fbe19a (cited), fps-employment-posting-sheet-pc124-nl/p-131ff526bc2f37fdd94c22c3 (cited), pc124-cao-2011-10-13-conditions/p-260fefe7b37975f05dfcb867 (context), pc124-cao-2011-10-13-conditions/p-dbdbf67a4dc461a13f79b000 (cited), pc124-cao-2011-10-13-conditions/p-5e7c493c57440a8a6299238d (context), fps-employment-posting-sheet-pc124-nl/p-13a197a1644c7280389ed4e3 (cited), fps-employment-posting-sheet-pc124-nl/p-73664ef86c0f47714baa8148 (context), pc124-cao-2011-10-13-conditions/p-e52c3f4d3317dfed09b0e9f1 (cited), pc124-cao-2011-10-13-conditions/p-bf37263c5a070647126622bd (cited), pc124-cao-2011-10-13-conditions/p-857149795cfe569f168147c7 (cited), pc124-cao-2011-10-13-conditions/p-d839e7c2edddee3bafef8f7d (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-f28ab27064dec2a14d508d13 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b5a540f7fc67f963490559fc (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a781b8a8-0acb-4a8c-8d11-03890337b73b","kind":"financial","title":"PC 124 wage allowances for work at height or in tense circumstances (10% to 100%), only for the hours actually spent on that work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"Art. 2 Due to the particular circumstances in which certain tasks have to be performed, it is justified to"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"These wage allowances are consequently only payable for the period during which the blue collar"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Painting metal skeletons and pylons at a height of min of 15 meters: 10%"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Sewerage and other pipes work executed in close slots with a depth of at least 1,70 meters:"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Demolition work to unstable buildings: 25%"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"because of danger and work in the hot zones of nuclear power plants: 25%"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"allowance should never be inferior to 15%. In the absence of a local agreement on the interpretation"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"• Building of factory chimneys: 40%"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"• Repairs of factory chimneys: 50%"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3efeb48d26eea251dd724289","quote":"• Positioning, removing and maintaining tower roosters: 100%"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3efeb48d26eea251dd724289","quote":"The height is always calculated off the foundation plate."},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3efeb48d26eea251dd724289","quote":"o 80 meters and higher: 40%"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3efeb48d26eea251dd724289","quote":"o more than 15 meters in space: 25%"},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"The wage allowances for erecting and dismantling of scaffolding at an altitude of over 15 meters in"},{"id":"e15","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"The indicated rates should be calculated on the basis of the arranged wage and need to be paid only"},{"id":"e16","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ce7cd897d75a9acef860a983","quote":"En conséquence, ces suppléments de salaires sont uniquement dus pour le temps pendant lequel les"},{"id":"e17","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-d6131614100eced0f8c37f81","quote":"• Travaux de démolition des immeubles dont la stabilité est compromise : 25%"},{"id":"e18","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-deae41a2d0d4ff9a29aada56","quote":"Les pourcentages indiqués doivent être calculés sur le salaire conventionnel et ne doivent être payés"},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ce7cd897d75a9acef860a983","quote":"• Travail à la toupie : 15%"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Work on the top machine: 15%"},{"id":"e21","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-0865510d3a91bc31d6fbe19a","quote":"Het werk aan de topmachine: 15%"},{"id":"e22","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"Het werk aan de topmachine 15 Travail à la toupie 15"},{"id":"e23","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Working in galleries: at boring work until the completion of the provisional lighting and"},{"id":"e24","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Operators of rock-rip machines if the work is to be performed in difficult circumstances (rocky"},{"id":"e25","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"• Activities carried out with \"rock combers\" as from a height of 15 meters in space: 25%"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"This wage allowance is allocated to the blue collar workers who specialize in the construction of"},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"factory chimneys with exception of those workers who are employed on the ground."},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"• Repairs performed to the coating of spires and dome roofs: 50%"},{"id":"e29","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"• Renewal of roof coverings of spires and domes roofs, when the cornices are missing: 50%"},{"id":"e30","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"This wage allowance is allocated to the blue collar workers who specialize in restoring factory"},{"id":"e31","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"chimneys with the exception of those workers who are employed on the ground."},{"id":"e32","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-d6131614100eced0f8c37f81","quote":"Ce supplément de salaire est accordé aux ouvriers dont la spécialité est la construction de cheminées"},{"id":"e33","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-603d29b491623098dd2334a8","quote":"Ce supplément de salaire est accordé aux ouvriers dont la spécialité est la réparation de cheminées"},{"id":"e34","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-131ff526bc2f37fdd94c22c3","quote":"fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn."},{"id":"e35","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-13a197a1644c7280389ed4e3","quote":"Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in het herstellen van"},{"id":"e36","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"dont la spécialité est la construction de cheminées"},{"id":"e37","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"dont la spécialité est la réparation de cheminées"},{"id":"e38","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3efeb48d26eea251dd724289","quote":"• Plastering work: working on cornices, on suspended ladders, suspended gangways,"},{"id":"e39","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"• For painters: work to cornices using hooked ladders, called \"cornice ladders\" whereby the"},{"id":"e40","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"cornices are at least 15 meters above the ground: 10%"},{"id":"e41","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"• Plumbers-zinc processors: working on cornices in space at an altitude of over 15 meters"},{"id":"e42","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"insofar the blue collar workers are working from suspended ladders, suspended gangways,"},{"id":"e43","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ba26a39cd2bad151751ca144","quote":"Activities in the cornices are excluded."},{"id":"e44","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-deae41a2d0d4ff9a29aada56","quote":"• Métier de plafonnage: travail aux corniches, sur échelles, passerelles, ponts et échafaudages"},{"id":"e45","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-deae41a2d0d4ff9a29aada56","quote":"corniche se trouvant à minimum 15 mètres du sol : 10%"},{"id":"e46","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-deae41a2d0d4ff9a29aada56","quote":"• Plombiers-zingueurs seulement : travaux aux corniches au-dessus du vide et à plus de 15"},{"id":"e47","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"Pour le métier de plafonnage seulement: travail aux"},{"id":"e48","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"Pour les plombiers-zingueurs seulement: travaux aux"},{"id":"e49","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Building and restoring of spires: 25%"},{"id":"e50","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• New roof coverings of spires and dome roofs: 25%"},{"id":"e51","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3efeb48d26eea251dd724289","quote":"• Positioning, and repairing of roofing coverings on rolling windows: 100%"},{"id":"e52","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Repairing slate roofs (natural or artificial) or tile roofs on normal roofing situated at a height of"},{"id":"e53","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-ab2d696b6c32661e6a9302ee","quote":"• Working with continuously sliding formwork at a height of less than 25 meters: 10%"},{"id":"e54","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e55","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e56","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e57","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e58","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e59","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e60","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e61","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e62","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e63","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Réparation de couvertures en ardoises (naturelles ou artificielles) ou Herstelling van leidaken (natuurlijke of kunstmatige) of pannen-"},{"id":"e64","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"20 mètres au-dessus du sol, quand il n’y a pas de corniche de er kroonlijsten ontbreken ........................................................................... 10"},{"id":"e65","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Peinture de charpentes métalliques et de pylônes à une hauteur de 15 Schilderen van metalen gebinten en pylonen op een minimum van"},{"id":"e66","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"mètres au minimum ................................................................................... 10 15 m hoogte ................................................................................................. 10"},{"id":"e67","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Travaux avec coffrage glissant continu à moins de 25 mètres de Werken met continu glijbekisting op minder dan 25 m hoogte .... 10"},{"id":"e68","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Revêtements neufs de flèches de tours et dômes ............................. 25 Nieuwe bekledingen van torenspitsen en koepeldaken ................ 25"},{"id":"e69","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Réparations en recherche effectuées aux revêtements de flèches de Herstellingen in opzoeking uitgevoerd aan de bekleding van toren-"},{"id":"e70","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"tours et dômes ............................................................................................. 50 spitsen en koepels ....................................................................................... 50"},{"id":"e71","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Renouvellement des couvertures de flèches de tours et dômes, Vernieuwing van dakbedekkingen van torenspitsen en koepels,"},{"id":"e72","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"lorsqu’il n’y a pas de corniche de base .................................................. 50 wanneer er kroonlijsten ontbreken .......................................................... 50"},{"id":"e73","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a8658bb3b52b325ce5f9e703","quote":"The allowance of 25% should be regarded as a maximum."},{"id":"e74","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour le métier de plafonnage seulement : travail aux corniches, sur Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders,"},{"id":"e75","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour les peintres : le travail aux corniches à l’aide de l’échelle à Voor de schilders : het werk aan dakgoten met behulp van de"},{"id":"e76","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour les plombiers-zingueurs seulement : travaux aux corniches Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in"},{"id":"e77","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten."}],"actor":{"text":"Employer of PC 124 manual workers performing the listed tasks.","evidenceIds":["e1","e16"]},"action":{"text":"Must pay a wage allowance, as a percentage of the agreed (conventional) wage, only to the workers doing the listed work and only for the hours spent on it.","evidenceIds":["e2","e15","e16","e18"]},"conditions":[{"text":"Listed tasks and rates (the allowance is due only for this work): repairing slate or tile roofs at 20 m or more when the cornices are missing, painting metal structures and pylons at 15 m or more, continuously sliding formwork below 25 m, sewer and other pipe work in narrow trenches at least 1.70 m deep, boring work in galleries until the provisional lighting and ventilation are complete and safety is ensured, operators of rock-rip machines in difficult circumstances (10%); spindle-moulder ('top machine') work (15%); new roof coverings of spires and domes, building and restoring spires, demolition of unstable buildings, work in operating petroleum refineries and nuclear hot zones, 'rock combers' from 15 m in space (25%); repairs to the coating of spires and domes and renewal of their roof coverings when the cornices are missing (50%); tower roosters and roof coverings on rolling windows (100%); cooling towers in monolithic concrete and structural work directly in space at altitude (10% at 25-40 m up to 40% at 80 m or more; for cooling towers the height is measured from the foundation plate); erecting and dismantling scaffolding more than 10 m in space (10%) or more than 15 m (25%).","evidenceIds":["e3","e4","e5","e6","e10","e11","e12","e13","e17","e19","e20","e21","e22","e23","e24","e25","e28","e29","e49","e50","e51","e52","e53","e63","e64","e65","e66","e67","e68","e69","e70","e71","e72"]},{"text":"Factory chimneys: building 40%, repairs 50%; these allowances go only to workers specialised in building or repairing factory chimneys, not to workers employed on the ground.","evidenceIds":["e8","e9","e26","e27","e30","e31","e32","e33","e34","e35","e36","e37"]},{"text":"Plastering trade only: work at gutters ('dakgoten'; French text and sheet: 'corniches', 'cornices') from suspended ladders, gangways, bridges or scaffolding (10%).","evidenceIds":["e38","e44","e47","e74"]},{"text":"Painters: work at gutters ('dakgoten'; French text and sheet: 'corniches', 'cornices') using hooked 'gutter ladders' ('dakgootladder'; sheet: 'cornice ladders'), the gutter being at least 15 m above the ground (10%).","evidenceIds":["e39","e40","e45","e75"]},{"text":"Plumbers-zinc workers only: work at gutters ('dakgoten'; French text and sheet: 'corniches', 'cornices') over the void at more than 15 m, only while working from suspended ladders, gangways, bridges or scaffolding (10%).","evidenceIds":["e41","e42","e46","e48","e76"]}],"exceptions":[{"text":"The refinery/nuclear allowance of 25% should be regarded as a maximum, as the parties request, and is never less than 15%; possible interpretations are examined jointly by the local worker and employer organisations, and failing a local agreement the normal conciliation proceedings apply at the request of the most diligent party.","evidenceIds":["e6","e7","e73"]},{"text":"The allowances for erecting and dismantling scaffolding more than 15 m in space and for gutter work from suspended equipment do not apply to work by roofers; work inside the gutters ('in de dakgoten'; French 'dans les corniches') is excluded.","evidenceIds":["e14","e43","e77"]}],"timing":[{"text":"The posting sheet places this list under the agreement of 12 June 2014 (123049/CO/124). The binding text confirms it: art. 8 of that agreement puts it in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the agreement of 13 October 2011, whose art. 22 carried the same list before; art. 2 of the 2014 agreement has the same items, rates and conditions. The agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition); under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e54","e55","e56","e57","e58","e59","e60","e61","e62"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Special-work allowances CLA of 13 October 2011 (106851) and the later CLA of 12 June 2014 (123049) as summarised on the sheet (the sheet places a validity line \"1 July 2014\" at the end of the section).","EN \"Work on the top machine\" corresponds to FR \"Travail à la toupie\" (spindle moulder) and NL \"Het werk aan de topmachine\"; see the update of 10 December 2026. The list is summarised: read the full passages (EN p-ab2d696b6c32661e6a9302ee, p-a8658bb3b52b325ce5f9e703, p-3efeb48d26eea251dd724289, p-ba26a39cd2bad151751ca144; FR p-ce7cd897d75a9acef860a983, p-d6131614100eced0f8c37f81, p-deae41a2d0d4ff9a29aada56) before mapping any task.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","[Statements that agreement 123049/CO/124 is not archived or was not read are superseded by the LR5 improvement of 2026-12-11 (second); the rest stands.] Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passage p-0865510d3a91bc31d6fbe19a) is now archived and was read. It says 'Het werk aan de topmachine: 15%', so the English 'top machine' renders the Dutch word literally and is not a separate machine; the bilingual deposited agreement of 13 October 2011 (pc124-cao-2011-10-13-conditions, passage p-dbdbf67a4dc461a13f79b000) pairs 'Het werk aan de topmachine 15' with 'Travail à la toupie 15', which settles that both mean work on the spindle moulder. The earlier wording 'a translation issue; the FR term is more precise' was replaced. The other items and percentages read the same in Dutch. Still open: the sheet places this list under the agreement of 12 June 2014 (123049), which was not read in this update.","[Statements that agreement 123049/CO/124 is not archived or was not read are superseded by the LR5 improvement of 2026-12-11 (second); the rest stands.] LR5 improvement 2026-12-11: the per-item eligibility conditions were restored after two independent reviews (package lp-f81bf31a3c3471a1617eaa29): the factory-chimney allowances go only to specialised workers, not to those on the ground; the former summary 'plastering, painting and plumbing at cornices on suspended equipment (10%)' misstated the painters' rule (hooked cornice ladders, cornice at least 15 m above ground) and the plumbers' rule (over 15 m, suspended equipment only), so each is now a separate condition; the omitted items (galleries, rock-rip machines, rock combers, spire and dome coatings and roof coverings) are added. The conditions are read from the sheet (EN, FR, NL) and the deposited CLA of 13 October 2011 (106851, pc124-cao-2011-10-13-conditions), which has the same items. The sheet places the list under the CLA of 12 June 2014 (123049), which is not archived: whether 123049 words these items and conditions the same is unknown. The rule on combining allowances (sheet art. 4: not within the same section, never above 50% of the normal wage) is not part of this record.","LR5 improvement 2026-12-11: (second) agreement 123049/CO/124 and its binding royal decree of 10 April 2015 (pc124-wage-supplements-cao-binding-2015-04-10, Gazette of 6 May 2015, second edition) are now archived and were read. Art. 2 of the agreement has every item, rate and condition recorded here, as the sheet summarises them, and art. 8 puts it in force on 1 July 2014 for an indefinite period, replacing chapter X of the 2011 agreement; a timing entry and legalValidity (from 1 July 2014, open-ended; schema 1.2.0) were added. Binding quotations were added only for the rows no other record quotes from the 2014 text (slate or tile roofs, metal structures and pylons, sliding formwork, new spire and dome coverings, spire and dome coating repairs and roof renewal); the binding 2014 wording of the other rows is quoted in lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490 and lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09 and of the general rules (time only, conventional wage) in lk-ee114bef-2619-46df-b06d-c72364bead7c, and is not repeated. The refinery/nuclear exception said the 25% 'is a maximum'; the binding text only asks that it be regarded as a maximum ('Gevraagd wordt'), as the sheet says, and leaves interpretation to the local organisations, so the exception now says that. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application. No later amendment of agreement 123049 was found in the archive.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): 'cornice' rendered two different Dutch terms. The binding Dutch text of art. 2 of agreement 123049/CO/124 says 'kroonlijsten' (cornices) for slate or tile roofs and spire and dome coverings 'wanneer er kroonlijsten ontbreken', but 'dakgoten' (gutters) for the plasterers', painters' and plumbers-zinc workers' rows and the exclusion 'Werken in de dakgoten zijn uitgesloten'; the French text and the sheet use 'corniche(s)' / 'cornices' for both. The three trade rows and the exclusion now say 'gutters', with binding quotations, as lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09 does; 'cornices' is kept only for 'kroonlijsten'.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): unresolved related instrument. The posting sheet (guidance, section 2.2.9, passages p-fa9b2c03d4f202f9baf36b5f, p-e2eec1abb943ba98d0b5dc51, p-978a8636a5bbd65fa3ba785a and p-c4d553fb5bbca9df40fa5cb1) lists a separate PC 124 agreement of 10 May 1990 (25432, amended by agreement 59961) granting an indexed hourly wage supplement for work within the confines of petrochemical installations in operation, recorded from the sheet in lk-bbdec8aa-fa38-4271-9582-bb7bdac79f16. That agreement is not archived and was not read; whether it and the 25% refinery supplement recorded here can both be due for the same work is unknown.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e59","e54","e57","e61","e62"],"note":"Entry into force of agreement 123049/CO/124 (art. 8), the agreement the sheet summarises; the same list was art. 22 of the agreement of 13 October 2011 from 1 January 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period (art. 8); no amending or replacing agreement found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"The sheet summarises art. 2 of agreement 123049/CO/124, in force from 1 July 2014 and generally binding by the royal decree of 10 April 2015; the binding text was read and agrees with the record as corrected."}}
```

## lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb

- inputSha256: `16e00f3b0ff92a914eee2446dcad5cc3e4b8abac68a322951c6ad04b9246738f`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (context), construction-works-royal-decree-1960-05-30/p-c474b06adb60ed23f2a2ad83 (context), construction-works-royal-decree-1960-05-30/p-a53ac31fc13dec29f4f3b1f5 (cited), construction-works-royal-decree-1960-05-30/p-f35ed04b5c8416c6b4d1eb87 (context), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (cited), construction-works-royal-decree-1960-05-30/p-786add300069e82447109033 (cited), construction-works-royal-decree-1960-05-30/p-df5fbebc44bc66b44d5a9b63 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (cited), labour-act-2026-05-18/p-1fbc7e78e4b43d985f8c49e7 (context), construction-works-royal-decree-1960-05-30/p-7f5d2994b4b36454c4b1b754 (context), construction-works-royal-decree-1960-05-30/p-a8ec6fa2ded1b9f9630fcd8f (context), construction-works-royal-decree-1960-05-30/p-0b8d738afd672004d74faf9d (cited), construction-works-royal-decree-1960-05-30/p-00683501716cb6211dd8b5f2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb","kind":"obligation","title":"Notice of construction work on Saturdays, Sundays or public holidays under a working-time derogation (Act of 6 April 1960, art. 5; royal decree of 30 May 1960, art. 2): when a derogation from working-time and rest-day rules is used to work outside the limits of art. 4, the Minister of Labour is informed by a letter to the social inspector of the district where the works take place, at the latest the day before the derogation is used, or within 24 hours after the works start when that was not possible; no notice is needed for a regime provided in the work rules, and an employer without work rules available at the place of the works cannot rely on the derogations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."},{"id":"e3","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-a53ac31fc13dec29f4f3b1f5","quote":"30 MEI 1960. - Koninklijk besluit getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken"},{"id":"e4","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid op de hoogte gebracht worden bij een aan de sociale inspecteur van het distrikt, waar de werken worden uitgevoerd, gericht schrijven ten laatste de dag voor deze waarop van de afwijkende bepalingen, bedoeld in de wetten en besluiten betreffende de arbeidsduur en de rustdagen, gebruik gemaakt wordt."},{"id":"e5","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"Wanneer het niet mogelijk is geweest zich te houden aan het bepaalde in vorig lid"},{"id":"e6","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid verwittigd worden binnen de vierentwintig uren welke volgen op het begin van uitvoering der werken."},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-76ba830dd18525c1bbaad57c","quote":"Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven."},{"id":"e11","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-9c57da9b23a6f8e43487692d","quote":"<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>"},{"id":"e12","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-0b8d738afd672004d74faf9d","quote":"Gewijzigd artikel :1bis"}],"actor":{"text":"An employer carrying out covered construction works outside the limits of art. 4 under a working-time or rest-day derogation.","evidenceIds":["e1","e2"]},"action":{"text":"Inform the Minister of Labour by a letter addressed to the social inspector of the district where the works are carried out.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Applies when, under the derogating working-time or rest-day provisions, work is carried out outside the limits of art. 4. From 1 June 2026 those limits are only Saturdays, Sundays and public holidays (art. 4, 2° to 4°), because art. 19 of the Act of 18 May 2026 repealed art. 4, 1°.","evidenceIds":["e1","e7","e8"]},{"text":"An employer without work rules available at the place of the works cannot rely on the derogations.","evidenceIds":["e2"]}],"exceptions":[{"text":"No notice is required where the working arrangement is provided for in the work rules (arbeidsreglement).","evidenceIds":["e1"]}],"timing":[{"text":"At the latest the day before the day on which the derogation is used.","evidenceIds":["e4"]},{"text":"Where that was not possible (notably in the cases of Labour Act arts. 24 § 1, 1° and 25), within 24 hours after the works start.","evidenceIds":["e5","e6"]},{"text":"The limits of art. 4 that trigger the notice are 2° to 4° only from 1 June 2026, the date on which art. 27 of the Act of 18 May 2026 brings art. 19 (section 4) into force; before that date work outside art. 4, 1° also counted. Art. 1bis of the royal decree was repealed by art. 21 of the same Act from the same date; arts. 2 to 5 of the decree, including the notice rule, were not amended by it (the decree's list of amendments names the Act of 18 May 2026 for art. 1bis only).","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Research packages rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960; assigned passage p-fe1d1ca5e81626ec3fc990c0) and rq-087de8588abbbcafc57e68d4e6f68d0e (construction-works-royal-decree-1960-05-30; assigned passages p-a53ac31fc13dec29f4f3b1f5, p-786add300069e82447109033). Added on 10 December 2026 for the repeals: art. 4 of the Act (p-986609faabbe7913c762783c), art. 1bis and the list of amendments of the decree (p-9c57da9b23a6f8e43487692d, p-0b8d738afd672004d74faf9d) and arts. 19, 21 and 27 of the Act of 18 May 2026 (labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, p-76ba830dd18525c1bbaad57c, p-c7941fd8be18b89d8707f501); that arts. 19 and 21 sit in section 4 was read in its headings (see lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd).","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026. Art. 4, 1° and art. 4bis were repealed by the Act of 18 May 2026 from 1 June 2026; their earlier wording is not in the copy. Amendments published after the copies' update date of 1 June 2026 could not be checked on 10 December 2026 (the Justel site answered this environment with a bot check); on the saved texts the quoted provisions are the version in force on 10 December 2026, so far as no later amendment exists.","Source: Justel consolidated Dutch text of the royal decree of 30 May 1960 implementing the Act of 6 April 1960, updated to 1 June 2026; its only listed amendment is the repeal of art. 1bis by the Act of 18 May 2026, whose earlier wording is not in the copy. The Act of 18 May 2026 does not amend Labour Act arts. 24 or 25, to which art. 2 refers. Which office is 'de sociale inspecteur van het distrikt' today and whether e-mail counts as a letter are not stated in the text.","The cases of Labour Act arts. 24 § 1, 1° and 25 are quoted only by reference; the decree's text in brackets was inserted by the royal decree of 20 May 1980. Which derogations exist and whether a joint-committee agreement counts as 'provided in the work rules' were not verified.","For Flie: when the office plans weekend or holiday work on a covered site, Flie could remind it of the notice deadline (day before, or 24 hours after start) and keep a dated copy of the letter. Flie sends nothing to the inspectorate and never claims the notice was received.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-d22cf733-6e6a-4910-9623-c402562fd82d

- inputSha256: `ef4f679c363c0600bd450639a4acfe345a2d9e2a53ba24c94fc6314ccaf95108`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-ac0faafb8a5de6bd4f7f48a5 (context), pc124-cao-2011-10-13-conditions/p-7668530130a39db10013edce (cited), pc124-cao-2011-10-13-conditions/p-eff2cf0878af2d4201320838 (cited), pc124-cao-2011-10-13-conditions/p-8067b2b2f3dadbe5e6c624b2 (context), pc124-cao-2014-06-12-worker-categories/p-cdf6e9aff1e7d964f9ae0119 (context), pc124-cao-2014-06-12-worker-categories/p-97667117f5b89efadaa3cc46 (cited), pc124-cao-2014-06-12-worker-categories/p-962be97e12d8f45b9f0182ed (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-18eebf43e349d77f253fba54 (context), fps-employment-posting-sheet-pc124-nl/p-96d4ca69b9258b6768cb1cc8 (cited), fps-employment-posting-sheet-pc124-nl/p-efbf655ea85b73a369b7dbd2 (context), fps-employment-posting-sheet-pc124-en/p-7dea1eff90987b8f87f8804f (context), fps-employment-posting-sheet-pc124-en/p-f2ad57b0bf83df9a11db3621 (cited), fps-employment-posting-sheet-pc124-en/p-ab2d696b6c32661e6a9302ee (context), fps-employment-posting-sheet-pc124-fr/p-f7b9c11f4cdc795d4be71d6b (context), fps-employment-posting-sheet-pc124-fr/p-787f9032cfdcf1d377d914ac (cited), fps-employment-posting-sheet-pc124-fr/p-54741bc3473ecff206aaf3a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d22cf733-6e6a-4910-9623-c402562fd82d","kind":"financial","title":"PC 124 skilled workers in joinery, marble and stone cutting, painting: wage supplement on the category III wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"Dans les entreprises de menuiserie et de charpentes"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"ciation de l'employeur, obtenir un supplément de sa-"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"recht hebben op een loonbijslag van tén minste 10%"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"pierre bleue et blanche, les ouvriers qualifiés ont droit"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-eff2cf0878af2d4201320838","quote":"Dans les entreprises de peinture et décor, les ou-"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"ling van de werkgever een loonbijslag bekomen."},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"recht hebben op een loonbijslag van ten minste 10%"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"berekend op basis van het loon van de arbeider van"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"Dans les entreprises de peinture et décor, les ou-"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"à un supplément de salaire. Ce supplément est cal-"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-96d4ca69b9258b6768cb1cc8","quote":"beoordeling van de werkgever een loonbijslag bekomen."},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-96d4ca69b9258b6768cb1cc8","quote":"kunnen evenwel recht hebben op een loonbijslag van tenminste 10%"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"Art. 11. In carpentry and joinery companies, the skilled blue collar workers are entitled to a wage"},{"id":"e21","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-787f9032cfdcf1d377d914ac","quote":"Toutefois, les ouvriers dénommés \"premiers toupieurs\" peuvent avoir droit à un supplément de salaire"}],"actor":{"text":"Skilled (geschoolde/qualifiés) blue-collar workers in PC 124 joinery and carpentry, marble and blue/white stone cutting, and painting and decoration companies.","evidenceIds":["e1","e4","e5","e9"]},"action":{"text":"May receive (joinery, painting) or are entitled to (marble and stone cutting) a wage supplement calculated on the category III wage, with the amount set by the employer; 'first moulders' (eerste frezers/premiers toupilleurs) in joinery can be entitled to a supplement of at least 10% of the category III wage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Joinery and painting: supplement at the employer's discretion; marble and stone cutting: entitlement, amount at the employer's discretion.","evidenceIds":["e2","e4","e6","e10"]}],"timing":[{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"quantities":[{"text":"First moulders: at least 10% of the category III wage.","evidenceIds":["e3","e7"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period; it replaced chapters 3, 4 and 9 of the 2011 agreement. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","2011 Art. 11 and 2014 Art. 10 have the same wording; the remaining sentences were read in neighbouring passages (2011 p-eff2cf0878af2d4201320838, 2014 p-962be97e12d8f45b9f0182ed).","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The effective date (1 July 2014) is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. Still open: the royal decree binding the amendment of 30 September 2019 (155214; 6 March 2020 according to the posting sheet) is not archived; amendments after 2022 were not searched for.","Merged from lk-2dcfed51-34cc-4c25-b9a4-a6b398bff6ec (FPS Employment posting sheets, guidance, not law): the sheets print this text as art. 11 of the agreement of 13 October 2011 (106851), whose chapter 3 was replaced from 1 July 2014 by the worker-categories agreement of 12 June 2014 (123570, art. 15 of that agreement); the rule now stands in the same words in art. 10 of 123570. The Dutch sheet says skilled workers 'kunnen' obtain a supplement 'volgens de beoordeling van de werkgever' and the 'eerste frezers' (EN 'first millers', FR 'premiers toupieurs'; called first moulders in this record) 'kunnen evenwel recht hebben' (may be entitled) to at least 10%; the French sheet says 'peuvent avoir droit'. The English sheet's 'are entitled' for skilled workers is a translation looseness. The sheets' 'carpentry and joinery' entry is the joinery case recorded here.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"MERGED_FROM","target":"lk-2dcfed51-34cc-4c25-b9a4-a6b398bff6ec","evidenceIds":["e1","e3","e6","e7","e18","e19","e20","e21"],"note":"The duplicate stated the same joinery rule (employer-set discretionary supplement on the category III wage; first millers/moulders may be entitled to at least 10%) from the FPS Employment posting sheets (English, French, Dutch), as art. 11 of agreement 106851; this record states it from the deposited agreements and the binding decree. The duplicate adds only the comparison of the three sheet versions."}]}
```

## lk-d942da52-c3f2-494c-b5a4-cb5241019c29

- inputSha256: `c940d83a1a7ba4321d09ed1ef043355ef75aa939135cc3ee7bf1eb2fcaa031db`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-c4d553fb5bbca9df40fa5cb1 (cited), fps-employment-posting-sheet-pc124-en/p-251ed14753465ac73626eff0 (cited), fps-employment-posting-sheet-pc124-en/p-39503ec3858501d21cafc093 (cited), fps-employment-posting-sheet-pc124-en/p-c159ab0b42f9f54164fee580 (context), fps-employment-posting-sheet-pc124-en/p-978a8636a5bbd65fa3ba785a (context), fps-employment-posting-sheet-pc124-fr/p-ac99cfdccdfe9ea8d0499e3b (cited), fps-employment-posting-sheet-pc124-fr/p-b34c658e79da1f0b87cb66b1 (cited), fps-employment-posting-sheet-pc124-fr/p-1eff2d88249700b155883a44 (cited), fps-employment-posting-sheet-pc124-fr/p-a51072880fcf1d19696f7960 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-62a424969c50b5880c737b80 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3a91be3ac39eb5894fabed00 (context), fps-employment-posting-sheet-pc124-fr/p-274536de03295477ba07d998 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d942da52-c3f2-494c-b5a4-cb5241019c29","kind":"financial","title":"PC 124 board and lodging: employer provides proper board and lodging when daily return home is impossible, or pays allowances per working day (EUR 12.47 / 26.11 at 1 July 2014, indexed quarterly; EUR 16.95 / 35.48 in 10/2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-251ed14753465ac73626eff0","quote":"Art. 4. When the blue collar worker is employed on a building site that is far away from his place of"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"Art. 5. The employer may discharge himself of his obligations provided for in art.4 by paying a"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• Housing allowance: EUROS 12.47;"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• Boarding Reimbursement: EUROS 26.11."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"These amounts are adapted at the beginning of each quarter to the evolution of the consumer price"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• The starting index: 100.355."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"a. increase or decrease with EUROS 0.02 for the housing allowance;"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"indexed housing allowance: EURO 16.95 (10/2026)"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"indexed boarding reimbursement: EURO 35.48 (10/ 2026)"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-b34c658e79da1f0b87cb66b1","quote":"Art. 4. Lorsque l'ouvrier est occupé sur un lieu de travail situé à une telle distance de son domicile qu'il"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ac99cfdccdfe9ea8d0499e3b","quote":"Indemnité de logement indexée : 16,95 EUR (10/2026)"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• The new index: the average of the indices of consumer prices for the first two months of the"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"b. increase or decrease with EUROS 0.05 for the boarding allowance."},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-0da968be700c53621d3c56b2","quote":"23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e15","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2885f53596d5e439543c582","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e16","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e17","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e18","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-24a1683fb97071a42659221f","quote":"huis kan terugkeren, moet de werkgever hem naar behoren kost en"},{"id":"e22","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- huisvestingsvergoeding : 12,47 EUR;"},{"id":"e23","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- kostvergoeding : 26,11 EUR."},{"id":"e24","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"l’article 4, moyennant paiement, par jour ouvrable, d’une indemnité de"},{"id":"e25","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"voor kost en huisvesting per werkdag, van de verplichting voorzien bij"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-1eff2d88249700b155883a44","quote":"ouvrable, d'une indemnité de logement et d'une indemnité de nourriture."}],"actor":{"text":"Employer of a PC 124 manual worker working on a site so far from home that daily return is impossible.","evidenceIds":["e1","e10"]},"action":{"text":"Must provide proper board and lodging, or discharge this obligation by paying, per working day, a housing allowance and a board allowance.","evidenceIds":["e1","e2","e10","e21","e24","e25","e26"]},"timing":[{"text":"Adjusted at the start of each quarter: base amount x new index (average CPI of the first two months of the preceding quarter) / starting index 100.355, only when the change reaches EUR 0.02 (housing) or EUR 0.05 (boarding).","evidenceIds":["e5","e6","e7","e12","e13"]},{"text":"Binding force: agreement 123026/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces arts. 4 and 5 as summarised here. The agreement enters into force on 1 July 2014 (art. 8); under art. 32 of the Act of 5 December 1968 the decree takes effect from that date, less than a year before publication, so the rules and base amounts bind all PC 124 employers and manual workers from 1 July 2014.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]}],"quantities":[{"text":"Base amounts from 1 July 2014: housing EUR 12.47, board EUR 26.11 per working day ('par jour ouvrable' / 'per werkdag'); indexed amounts shown for 10/2026: EUR 16.95 and EUR 35.48.","evidenceIds":["e3","e4","e8","e9","e11","e22","e23","e24","e25","e26"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","CLA of 12 June 2014 (123026), in effect from 1 July 2014. For posted workers see the separate proposition on the 30 July 2020 limitation.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-10: the royal decree of 10 April 2015 is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, French and Dutch in two columns) and was read. It settles what the sheet only asserted: the annex has art. 4 (proper board and lodging when the worker cannot return home daily), art. 5 (discharge by a daily housing allowance of EUR 12.47 and a board allowance of EUR 26.11 from 1 July 2014, quarterly indexation on starting index 100.355, thresholds of EUR 0.02 and 0.05) and art. 8 (in force 1 July 2014; replaces chapters XI, XIV, XVI and XVII of agreement 106851). A timing entry was added; the effective date is this reader's application of art. 32, for the reviewer to confirm. Sheet error: all three language versions cite the decree as 'R.D. 21/04/2015 - B.O.G. 08/05/2015' (NL 'K.B. 21/04/2015 - B.S. 08/05/2015', FR 'A.R. 21/04/2015 - M.B. 08/05/2015'); the archived Gazette shows a decree of 10 April 2015 published on 29 April 2015. The Dutch sheet (fps-employment-posting-sheet-pc124-nl, passages p-55ce9773d77d610e34e938b9 and p-3b80ce948f736d44c8224c8d) otherwise reads as here. The amendment of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214) adds only a chapter Vbis on code 95 training costs and does not touch arts. 4 and 5. Still open: the indexed amounts for 10/2026 (EUR 16.95 and 35.48) come from the sheet only.","LR5 improvement 2026-12-11: the allowances are due per working day, not per calendar day. The binding text annexed to the royal decree of 10 April 2015 (art. 5) reads 'par jour ouvrable' / 'per werkdag', and the French sheet (p-1eff2d88249700b155883a44) agrees; the English sheet's 'compensation for boarding and housing per day' (e2 passage p-39503ec3858501d21cafc093) is a translation error. Title, action and quantities now say 'per working day' (review lp-5fb7257d64b50d4cba5d322f, finding QUANTITY). Which days count as working days is not defined in the passage read.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-f4103216-c5dc-43c5-94a2-ad609f9d6423

- inputSha256: `eeba3efb4468203e3c66fed2f6b1a72aab1a36493efdb61f10dea8d54e28c7eb`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f4103216-c5dc-43c5-94a2-ad609f9d6423","kind":"reference","title":"Hierarchy of sources in employment relations (art. 51)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"4. de geschreven individuele overeenkomst;"},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"6. het arbeidsreglement;"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"9. het gebruik."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"7. de aanvullende bepalingen van de wet;"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"8. de mondelinge individuele overeenkomst;"}],"actor":{"text":"Employers and employees determining which source governs a term of employment.","evidenceIds":["e1"]},"action":{"text":"Apply the order: mandatory law; generally binding agreements (National Labour Council, joint committee, subcommittee); non-generally-binding agreements signed by the employer or its organisation; written individual agreement; non-generally-binding joint-body agreement for unaffiliated employers in the remit; work rules; supplementary law; oral individual agreement; custom.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified.","Neighbouring passage p-920f95048c6992602c4a3b16 (art. 51) read to resolve art. 26; it is not in the assigned package. Hierarchy alone does not resolve favourability questions between sources.","No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978 p-b8f90bb5e16cc97e4971b681 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/1.[1 De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 2, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-c31e1b75796fc2a909e390ed (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/2.[1 � 1. [2 [4 Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- ��n week wat de werknemers betreft die minder dan zes maanden anci�nniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anci�nniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anci�nniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anci�nniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anci�nniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anci�nniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anci�nniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anci�nniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anci�nniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci�nniteit tellen.]4]2
Vanaf vijf jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anci�nniteit.
Vanaf twintig jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anci�nniteit.
Vanaf eenentwintig jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met ��n week per begonnen jaar anci�nniteit.
[3 � 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anci�nniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.]3
� 2. [5 Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- ��n week wat de werknemers betreft die minder dan zes maanden anci�nniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anci�nniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anci�nniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anci�nniteit tellen;
```

### employment-contracts-act-1978 p-338c65a89b82c464c2010fef (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anci�nniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci�nniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anci�nniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anci�nniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anci�nniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anci�nniteit tellen.]5
� 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, � 1, tweede tot derde lid.
[6 De opzeggingstermijn wordt vastgesteld op:
- ��n week wat de werknemer betreft die minder dan zes maanden anci�nniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anci�nniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anci�nniteit telt.]6
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 3, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>
(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>
(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>
(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>
(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>
```

### employment-contracts-act-1978 p-1f301fb5cb41c4ecdc16a91e (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/3. [1 Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair comit� of paritair subcomit�.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 4, 080; Inwerkingtreding : 01-01-2014>
```

### notice-periods-act-2026-06-03 p-b57cc5ba3d42dee95cfef2d1 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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
Dossiernummer : 2026060304
Naar boven
Naar boven
```

### notice-periods-act-2026-06-03 p-5924b8ff13a9595089b4c1ac (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Titel
2026201577
3 JUNI 2026. - Wet tot wijziging van artikel 37/2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de opzeggingstermijnen betreft wanneer de werknemer niet meer dan zes maanden anciënniteit telt
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 15 juni 2026
Nummer: 2026201577
bladzijde: 31986
Dossiernummer: 2026-06-03/04
Inwerkingtreding : 1 augustus 2026
Deze tekst wijzigt de volgende tekst:
1978070303
```

### notice-periods-act-2026-06-03 p-a1c66ca599918dddd4a37320 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### notice-periods-act-2026-06-03 p-8f6ddfbd2569525680e0a833 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. In artikel 37/2, § 3, van dezelfde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt het derde lid vervangen als volgt:
"De opzeggingstermijn wordt vastgesteld op:
- één week wat de werknemer betreft die minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.".
HOOFDSTUK 3. - Overgangsbepaling
```

### notice-periods-act-2026-06-03 p-d3c8f9a36e52ed883cc9a477 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 5. De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden anciënniteit telt, zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet.
HOOFDSTUK 4. - Inwerkingtreding
```

### notice-periods-act-2026-06-03 p-6ed6a3e11f7bc9913bb85ce6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 6. Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### notice-periods-act-2026-06-03 p-5e2f9c5b1f177cf11446d2bf (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be): Stukken: Doc 56 1346/ (2025/2026): 001: Wetsontwerp. 002: Verslag van de eerste lezing. 003: Artikelen aangenomen in eerste lezing. 004: Verslag van de tweede lezing. 005: Tekst aangenomen in tweede lezing. 006: Tekst aangenomen door de plenaire vergadering en aan de Koning ter bekrachtiging voorgelegd. Integraal verslag: 21 mei 2026.
```

### notice-periods-act-2026-06-03 p-ecd43189223350b647dbfd44 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de opzeggingstermijnen
```

### notice-periods-act-2026-06-03 p-230115811614637416317aae (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.".
```

### notice-periods-act-2026-06-03 p-1da7cae447e3176d6d4514e5 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. Artikel 37/2, § 2, van dezelfde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:
" § 2. Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.".
```

### unified-status-act-2013-12-26 p-cee909f21de8182fbac08cee (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. In de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt een artikel 37/1 ingevoegd, luidende :
"Art. 37/1. De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.".
```

### unified-status-act-2013-12-26 p-127dbfd51e6ad65aef7922ea (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. In dezelfde wet wordt een artikel 37/2 ingevoegd, luidende :
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.
Vanaf vijf jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anciënniteit.
Vanaf twintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anciënniteit.
Vanaf eenentwintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met één week per begonnen jaar anciënniteit.
§ 2. Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op :
- één week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
```

### unified-status-act-2013-12-26 p-143605cc87fbda2795384171 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.
§ 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, § 1, tweede tot derde lid.
De opzeggingstermijn wordt vastgelegd op :
- één week wat de werknemer betreft die minder dan drie maanden anciënniteit telt;
- twee weken wat de werknemer betreft die tussen drie maanden en minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.".
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-259cbe16b268befac66c9bd3 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 66. In artikel 4 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen wordt paragraaf 1 opgeheven.
HOOFDSTUK 4. - Overgangsbepalingen van toepassing in geval van ontslag door de werkgever of ontslag door de werknemer en bijzondere bepalingen
Afdeling 1. - Berekening van de duur van de opzeggingstermijnen en vergoedingen
```

### unified-status-act-2013-12-26 p-121cac168b882ef0e255ed53 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 67.De na te leven opzeggingstermijn in geval van ontslag door de werkgever [1 ...]1 van werknemers wier arbeidsovereenkomst een aanvang heeft genomen vóór 1 januari 2014, wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen.
----------
(1)<W 2023-03-20/07, art. 2, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-685c522352731d4143c80b7f (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 68.Het eerste deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven op 31 december 2013.
Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum.
[2 Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar anci&#1099;nniteit bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule.]2
----------
(1)<W 2023-03-20/07, art. 3, 003; Inwerkingtreding : 28-10-2023>
(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-4d493570f69d3307b88bc988 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 69.Het tweede deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven vanaf 1 januari 2014.
De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging.
[1 ...]1
----------
(1)<W 2023-03-20/07, art. 4, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-550aad9ed9b25c6984267dea (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 70.§ 1. In afwijking van artikel 37/2, §§ 1 en 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en artikel 67, moeten, voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017, de opzeggingstermijnen bepaald in paragraaf 2 worden nageleefd, indien de opzeggingstermijn, in geval van opzegging gegeven door de werkgever, op 31 december 2013 werd vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en op die datum lager was dan de termijn bepaald in paragraaf 2, eerste lid.
Het eerste lid is niet van toepassing wanneer de opzeggingstermijn, vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en lager dan paragraaf 2, eerste lid, slechts betrekking heeft op een anciënniteit beperkt tot één jaar.
Dit artikel is evenwel niet van toepassing op de bij koninklijk besluit vastgestelde opzeggingstermijnen in het kader van een herstructurering, met het oog op een rustpensioen of in het kader van een stelsel van werkloosheid met bedrijfstoeslag.
§ 2. De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werkgever in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan vijf jaar anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
§ 3. Bij collectieve arbeidsovereenkomst gesloten in een paritair comité of een paritair subcomité kunnen de bij paragraaf 2 bepaalde opzeggingstermijnen sneller evolueren in de richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet van 3 juli 1978.
§ 4. In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :
```

### economic-growth-social-cohesion-act-2018-03-26 p-05a8188a9f5958e25e091162 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
TITEL 2. - Werk
HOOFDSTUK 1. - Competitiviteit en Werk
Afdeling 1. - Wijziging opzeggingstermijnen
```

### economic-growth-social-cohesion-act-2018-03-26 p-32fa47e567caad6a41a17bc4 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.".
```

### economic-growth-social-cohesion-act-2018-03-26 p-6bee939b0777ada28605c66b (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden.
```

### economic-growth-social-cohesion-act-2018-03-26 p-8a3a8d9bc83da0e0a96e7d51 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad.
Afdeling 2. - Opheffing van de bestaande sectorale verboden op de inzet van uitzendkrachten
```

### economic-growth-social-cohesion-act-2018-03-26 p-eb95eb4300233878edb21057 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 5. Artikel 23 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers wordt vervangen als volgt :
"Art. 23. Verboden zijn de bepalingen in collectieve arbeidsovereenkomsten die voor bepaalde bedrijfstakken een algemeen verbod op de tewerkstelling van uitzendkrachten instellen.".
Afdeling 3. - Wijziging referteperiode waarborg Sluitingsfonds
```

### economic-growth-social-cohesion-act-2018-03-26 p-9c1dd34612dd5edbcf79a246 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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
Dossiernummer : 2018032601
Naar boven
Naar boven
```

### economic-growth-social-cohesion-act-2018-03-26 p-6b5533515547a569f75a1064 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Titel
2018011490
26 MAART 2018. - Wet betreffende de versterking van de economische groei en de sociale cohesie(NOTA : Raadpleging van vroegere versies vanaf 30-03-2018 en tekstbijwerking tot 10-11-2022)
Bron: Kanselarij van de Eerste Minister
Publicatie: 30 maart 2018
Nummer: 2018011490
bladzijde: 31620
Dossiernummer: 2018-03-26/01
Inwerkingtreding : 9 april 2018
Deze tekst heeft de volgende teksten gewijzigd:
1999012230 2012003119 1938092952 2017011012 2008003450 2003003146 2002012847 1965112350 2000012029 1936033102 1939113002 2005011238 1987022077 1987012597 1978070303 2006021363 1927030350 1969070305 2014003229
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### economic-growth-social-cohesion-act-2018-03-26 p-9e0a478e383b35ce0a15cdba (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### construction-works-act-1960 p-66615fc5718399624c7d620f (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 6.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 42, 004; Inwerkingtreding : 01-07-2011>
```

### construction-works-act-1960 p-975d7e2cb4a7c33ccbc7c28b (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 7.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 15°, 004; Inwerkingtreding : 01-07-2011>
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### labour-act-2026-05-18 p-1716dd217ba265e7c67b0859 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 9. Bij besluit vastgesteld na overleg in de Ministerraad kan de Koning de bij artikel 8 gewijzigde bepaling opheffen, aanvullen, wijzigen of vervangen.
Afdeling 3. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### labour-act-2026-05-18 p-f8b8c21d2b3ecefc6036adf2 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 10. In artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, tweede lid, worden de woorden "op het loon" opgeheven;
2° in paragraaf 2, tweede lid, wordt in de Franse tekst het woord "déduites" vervangen door het woord "retenues";
3° in paragraaf 5 worden de woorden "binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan" vervangen door de woorden "voor 1 juni 2026".
Afdeling 4. - Nachtarbeid
Onderafdeling 1. - Wijzigingen van de Arbeidswet van 16 maart 1971
```

### labour-act-2026-05-18 p-133366f3c17fbe7a268d210a (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 11. In hoofdstuk III, afdeling 4, van de arbeidswet van 16 maart 1971, wordt het opschrift van onderafdeling 1, ingevoegd bij de wet van 17 februari 1997, vervangen als volgt:
"Onderafdeling 1. Definitie van nachtarbeid".
```

### labour-act-2026-05-18 p-1fbc7e78e4b43d985f8c49e7 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 22. In artikel 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen, laatstelijk gewijzigd bij de wet van 15 januari 2018, wordt de bepaling onder 2° opgeheven.
Onderafdeling 7. - Evaluatie
```

### labour-act-2026-05-18 p-ee2ac9d30f1dd5f007cf45eb (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 23. De bepalingen van deze afdeling maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door de Centrale Raad voor het Bedrijfsleven voor 30 juni 2027.
Afdeling 5. - Beperking van de maximale duur van de opzeggingstermijn
```

### labour-act-2026-05-18 p-a0babd7ba82737b2e2054fbc (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 24. In artikel 37/2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en gewijzigd bij de wet van 26 maart 2018, wordt een paragraaf 1/1 ingevoegd, luidende:
" § 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anciënniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.".
```

### labour-act-2026-05-18 p-76ba830dd18525c1bbaad57c (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven.
Onderafdeling 6. - Wijziging van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### fps-employment-posting-sheet-pc124-en p-b5ba5eeb681e0dfd6db0b8ed (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 26.This CLA comes into effect on 1 September 2013 and is concluded for an indefinite period.
2.2.2 Seniority bonus
CLA of 14 May 2009 (93291) (R.D.28/04/2010 – B.O.G.16/06/2010)
2.2.2.1 Granting of a seniority bonus
```

### fps-employment-posting-sheet-pc124-en p-17a0e00e2a07c11c2ffd4aa1 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 2. The blue-collar worker who, as of 1st July 2009, has achieved an uninterrupted period of 25
years of seniority in the same company shall be entitled to a gross single premium of EUR 500.
For this purpose, the blue-collar worker must have worked at least one day during the period of one
year preceding the day on which he reaches that seniority.
The employer is required to pay the bonus on the day on which the worker acquires his seniority or, at
the latest, on the next pay day.
```

### fps-employment-posting-sheet-pc124-en p-fe51fc7a0168ae2eeca6b039 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 3. Without prejudice to Article 2, the blue-collar worker achieving, from 1st July 2009 on, an
uninterrupted period of 35 years in the same company, is entitled to a gross single premium of EUR
700.
For this purpose, the blue-collar worker must have worked at least one day during the period of one
year preceding the day on which he reaches that seniority.
The employer is required to pay the bonus on the day on which the worker acquires his seniority or, at
the latest, on the next pay day.
2.2.2.2 Suppletive regime
```

### fps-employment-posting-sheet-pc124-en p-be2ae0162b9b289cfe4a7154 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 4. The present collective labour agreement is of a suppletive nature.
JC 124 14
Latest modification: 13/10/2026
2.2.2.3 Validity
```

### fps-employment-posting-sheet-pc124-fr p-bd602421f64c118b4668de02 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 26. La présente convention collective de travail entre en vigueur le 1 er septembre 2013. Elle est
conclue pour une durée indéterminée.
2.2.2 Prime d'ancienneté
CCT du 19 mai 2009 (93291) (A.R. 28/04/2010 - M.B. 16/06/2010)
2.2.2.1 Octroi d'une prime d'ancienneté
```

### fps-employment-posting-sheet-pc124-fr p-dbf3cc9ba37838441066c7d4 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 2. L'ouvrier qui atteint, à partir du 1er juillet 2009, une ancienneté ininterrompue de 25 ans dans la
même entreprise, a droit à une prime unique brute de 500 EUR.
L'ouvrier doit à cet effet avoir travaillé au moins un jour dans la période d'un an qui précède le jour où il
atteint cette ancienneté.
L'employeur est tenu de payer la prime visée le jour où le travailleur acquiert son ancienneté, ou au
plus tard, lors du prochain jour de paie.
```

### fps-employment-posting-sheet-pc124-fr p-c8f623f83f1d5245a06805c7 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 3. Sans préjudice de l'article 2, l'ouvrier qui atteint, à partir du 1er juillet 2009, une ancienneté
ininterrompue de 35 ans dans la même entreprise, a droit à une prime unique brute de 700 EUR.
L'ouvrier doit à cet effet avoir travaillé au moins un jour dans la période d'un an qui précède le jour où il
atteint cette ancienneté.
L'employeur est tenu de payer la prime visée le jour où le travailleur acquiert son ancienneté, ou au
plus tard, lors du prochain jour de paie.
2.2.2.2 Régime supplétif
```

### fps-employment-posting-sheet-pc124-fr p-0cd4f8345d5219d98c80b822 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 4. La présente convention collective de travail a un caractère supplétif.
2.2.2.3 Durée de validité
```

### fps-employment-posting-sheet-pc124-en p-8652a895785e61eacc4b944c (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 7. This CLA comes into effect on 1 July 2009 and is concluded for an indefinite period
2.2.3 Work in successive shifts
CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)
2.2.3.1 Work in successive shifts
```

### pc124-cao-2009-05-14-seniority-bonus p-65492bb022086b11994603a1 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Neerlegging-Dépôt: 25/05/2009
Regist.-Enregistr.: 03/08/2009
N°: 93291/CO/124
PARITAIR COMITÉ VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 14mei 2009 CCTdu14mei2009
Anciënniteitspremie Prime d'ancienneté
Hoofdstuk 1 - Toepassingsgebied Chapitre 1 e r - Champ d'application
```

### pc124-cao-2009-05-14-seniority-bonus p-5fe4f31df8c59cdd3d586dea (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondernemingen die onder de bevoegdheid des entreprises ressortissant à la Commission
van het Paritair Comité voor het Bouwbedrijf ressor- Paritaire de la Construction.
teren.
Onder "arbeiders" wordt verstaan, de arbeiders en L'on entend par "ouvriers", les ouvriers et les
de arbeidsters. ouvrières.
Hoofdstuk 2 - Toekenning van een Chapitre 2 - Octroi d'une prime
anciënniteitspremie d'ancienneté
```

### pc124-cao-2009-05-14-seniority-bonus p-23f290a7dfdcd896193d8dae (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 2. Een arbeider, die vanaf 1 juli 2009 een Article 2. L'ouvrier qui atteint, à partir du 1erjuillet
ononderbroken anciënniteit van 25 jaar binnen de- 2009, une ancienneté ininterrompue de 25 ans
zelfde onderneming bereikt, heeft recht op een één- dans la même entreprise, a droit à une prime
malige brutopremie van 500 €. unique brute de 500 €.
Hiertoe is vereist dat de arbeider minstens één dag L'ouvrier doit à cet effet avoir travaillé au moins un
gewerkt heeft in een période van één jaar die voor- jour dans la période d'un an qui précède le jour où il
afgaat aan de dag waarop hij betreffende anciënni- atteint cette ancienneté.
teit bereikt.
De werkgever is gehouden de bedoelde premie te L'employeur est tenu de payer la prime visée le jour
betalen op de dag dat de werknemer zijn anciën- où le travailleur acquiert son ancienneté, ou au plus
niteit verwerft, of ten laatste, op de eerstvolgende tard, lors du prochain jour de paie.
betaaldag.
```

### pc124-cao-2009-05-14-seniority-bonus p-8cf5419b2a4a576b619f69dc (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 3. Onverminderd artikel 2, heeft een arbei- Article 3. Sans préjudice de l'article 2, l'ouvrier qui
der die vanaf 1 juli 2009 een ononderbroken atteint, à partir du 1 e r juillet 2009, une ancienneté
anciënniteit van 35 jaar binnen dezelfde ininterrompue de 35 ans dans la même entreprise,
onderneming bereikt, recht op een éénmalige a droit à une prime unique brute de 700 €.
brutopremie van 700 €.
Hiertoe is vereist dat de arbeider minstens één dag L'ouvrier doit à cet effet avoir travaillé au moins un
gewerkt heeft in een période van één jaar die jour dans la période d'un an qui précède le jour où il
voorafgaat aan de dag waarop hij betreffende atteint cette ancienneté.
anciënniteit bereikt.
De werkgever is gehouden de bedoelde premie te L'employeur est tenu de payer la prime visée le jour
betalen op de dag dat de werknemer zijn où le travailleur acquiert son ancienneté, ou au plus
anciënniteit verwerft, of ten laatste, op de tard, lors du prochain jour de paie.
eerstvolgende betaaldag.
Anciënniteitspremie - CAO - 14/05/2009 - CCT - Prime d'ancienneté - 1
Hoofdstuk 3 - Suppletieve regeling Chapitre 3 - Régime supplétif
```

### pc124-cao-2009-05-14-seniority-bonus p-e66941a02872e23117b53828 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 4. Deze collectieve arbeidsovereenkomst is Article 4. La présente convention collective de tra-
suppletief. vail a un caractère supplétif.
Hoofdstuk 4 - Overgangsbepalingen Chapitre 4 - Dispositions transitoires
```

### pc124-cao-2009-05-14-seniority-bonus p-30d88404ec1b8f2d002a1faa (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 5. De arbeiders die de anciënniteitspremie Article 5. Les ouvriers qui ont bénéficié de la prime
genoten hebben voor 25 jaar anciënniteit binnen d'ancienneté pour une ancienneté ininterrompue de
dezelfde onderneming, bepaald in de CAO's van 2 25 dans la même entreprise, fixée dans les CCT
juni 2005 en 21 juni 2007 betreffende de des 2 juin 2005 et 21 juin 2007 concernant la prime
anciënniteitspremie, of elk ander équivalent d'ancienneté, ou de tout autre avantage équivalent,
voordeel, hebben geen recht op het verschil tussen ne peuvent pas prétendre à la différence entre le
het bedrag bepaald in de voormelde CAO's en het montant tel que défini par les CCT précitées et le
bedrag bepaald in artikel 2 van deze overeenkomst. montant déterminé par l'article 2 de la présente
convention.
```

### pc124-cao-2009-05-14-seniority-bonus p-8e86ee5cb1c629bb58a47c23 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 6. De arbeiders die de anciënniteitspremie Article 6. Les ouvriers qui ont bénéficié de la prime
genoten hebben voor 35 jaar anciënniteit binnen d'ancienneté pour une ancienneté ininterrompue de
dezelfde onderneming, bepaald in de CAO van 21 35 dans la même entreprise, fixée dans la CCT du
juni betreffende de anciënniteitspremie, of elk ander 21 juin 2007 concernant la prime d'ancienneté, ou
équivalent voordeel, hebben geen recht op het de tout autre avantage équivalent, ne peuvent pas
verschil tussen het bedrag bepaald in de voormelde prétendre à la différence entre le montant tel que
CAO en het bedrag bepaald in artikel 3 van deze défini par la CCT précitée et le montant déterminé
overeenkomst. par l'article 3 de la présente convention.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2009-05-14-seniority-bonus p-d7ca0d1a511dd2581bb6583d (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 7. Deze collectieve arbeidsovereenkomst Article 7. La présente convention collective de
treedt in werking op 1 juli 2009 en vervangt de CAO travail entre en vigueur le 1 e r juillet 2009 et
van 21 juni 2007 betreffende de remplace la CCT du 21 juin 2007 concernant la
anciënniteitspremie. prime d'ancienneté .
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée, étant
dien verstande dat ze te allen tijde kan worden aan- entendu qu'elle peut, en tout temps, être mise en
gepast aan bepalingen van andere in het Paritair concordance avec les dispositions d'autres conven-
Comité voor het Bouwbedrijf gesloten collectieve tions collectives de travail conclues au sein de la
arbeidsovereenkomsten. Commission Paritaire de la Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par l'une des parties,
in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois, signifié par let-
maanden. De opzegging wordt betekend bij aange- tre recommandée au Président de la Commission
tekend schrijven, gericht aan de Voorzitter van het Paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Anciënniteitspremie - CAO - 14/05/2009 - CCT - Prime d'ancienneté - 2
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-4e4723f304745cdb63c1b5b6 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
37534 BELGISCH STAATSBLAD — 16.06.2010 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 1932 [2010/202190] F. 2010 — 1932 [2010/202190]
28 APRIL 2010. — Koninklijk besluit waarbij algemeen verbindend 28 AVRIL 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 14 mei 2009, collective de travail du 14 mai 2009, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende Commission paritaire de la construction, relative à la prime
de anciënniteitspremie (1) d’ancienneté (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-8c0080f7e38e2009273a5b8e (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-d6b4668561f7394a4a660ae8 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 14 mei 2009, geslo- du 14 mai 2009, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, betreffende de paritaire de la construction, relative à la prime d’ancienneté.
anciënniteitspremie.
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-cf710d441e444ff40c8f27d2 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. La Ministre qui a l’Emploi dans ses attributions est chargée
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 28 april 2010. Donné à Bruxelles, le 28 avril 2010.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 14 mei 2009 Convention collective de travail du 14 mai 2009
Anciënniteitspremie Prime d’ancienneté
(Overeenkomst geregistreerd op 3 augustus 2009 onder het nummer (Convention enregistrée le 3 août 2009
93291/CO/124) sous le numéro 93291/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-df33359e71a8302b3ffa7051 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. La présente convention collective de travail s’applique
op de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises ressortissant à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. compétence de la Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. L’on entend par ″ouvriers″ : les ouvriers et les ouvrières.
HOOFDSTUK II. - Toekenning van een anciënniteitspremie CHAPITRE II. — Octroi d’une prime d’ancienneté
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-0ede01a00cdd76b42b4dc58f (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 6. De arbeiders die de anciënniteitspremie genoten hebben voor Art. 6. Les ouvriers qui ont bénéficié de la prime d’ancienneté pour
35 jaar anciënniteit binnen dezelfde onderneming, bepaald in de une ancienneté ininterrompue de 35 ans dans la même entreprise, fixée
collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de dans la convention collective de travail du 21 juin 2007 concernant la
anciënniteitspremie, of elk ander equivalent voordeel, hebben geen prime d’ancienneté, ou de tout autre avantage équivalent, ne peuvent
recht op het verschil tussen het bedrag bepaalde in de voormelde pas prétendre à la différence entre le montant tel que défini par la
collectieve arbeidsovereenkomst en het bedrag in artikel 3 van deze convention collective de travail précitée et le montant déterminé par
overeenkomst. l’article 3 de la présente convention.
HOOFDSTUK V. — Geldigheidsduur CHAPITRE V. — Durée de validité
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-b52d1f29ace498d874086b87 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 7. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 7. La présente convention collective de travail entre en vigueur
1 juli 2009 en vervangt de collectieve arbeidsovereenkomst van le 1er juillet 2009 et remplace la convention collective de travail du
21 juni 2007 betreffende de anciënniteitspremie. 21 juin 2007 concernant la prime d’ancienneté.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat Elle est conclue pour une durée indéterminée, étant entendu qu’elle
ze ten allen tijde kan worden aangepast aan bepalingen van andere in peut, en tout temps, être mise en concordance avec les dispositions
het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids- d’autres conventions collectives de travail conclues au sein de la
overeenkomsten. Commission paritaire de la construction.
Zij kan door één van de partijen worden opgezegd met in achtne- Elle peut être dénoncée par l’une des parties, moyennant un préavis
ming van een opzeggingstermijn van zes maanden. De opzegging de six mois, signifié par lettre recommandée adressée au président de la
wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van Commission paritaire de la construction.
het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 28 avril 2010.
28 april 2010.
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-8fb2f6bc016743cc5ebdebc9 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
N. 2010 — 1933 [C − 2010/12112] F. 2010 — 1933 [C − 2010/12112]
28 APRIL 2010. — Koninklijk besluit waarbij algemeen verbindend 28 AVRIL 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 16 decem- collective de travail du 16 décembre 2008, conclue au sein de la
ber 2008, gesloten in het Paritair Comité voor de bewakings- en/of Commission paritaire pour les services de gardiennage et/ou de
toezichtsdiensten, betreffende de barema’s van toepassing in de surveillance, relative aux barèmes en vigueur dans le secteur (1)
sector (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-7668d6bb12729e12bd0883ad (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 2. Een arbeider, die vanaf 1 juli 2009 een ononderbroken Art. 2. L’ouvrier qui atteint, à partir du 1er juillet 2009, une
anciënniteit van 25 jaar binnen dezelfde onderneming bereikt, heeft ancienneté ininterrompue de 25 ans dans la même entreprise, a droit à
recht op een éénmalige brutopremie van 500 EUR. une prime unique brute de 500 EUR.
Hiertoe is vereist dat de arbeider minstens één dag gewerkt heeft in L’ouvrier doit à cet effet avoir travaillé au moins un jour dans la
een periode van één jaar die voorafgaat aan de dag waarop hij période d’un an qui précède le jour où il atteint cette ancienneté.
betreffende anciënniteit bereikt.
De werkgever is gehouden de bedoelde premie te betalen op de dag L’employeur est tenu de payer la prime visée le jour où le travailleur
dat de werknemer zijn anciënniteit verwerft, of ten laatste, op de acquiert son ancienneté, ou au plus tard, lors du prochain jour de paie.
eerstvolgende betaaldag.
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-0b59ab5e154cf147d108ec0d (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 3. Onverminderd artikel 2, heeft een arbeider die vanaf 1 juli 2009 Art. 3. Sans préjudice de l’article 2, l’ouvrier qui atteint, à partir du
een ononderbroken anciënniteit van 35 jaar binnen dezelfde onderne- 1er juillet 2009, une ancienneté ininterrompue de 35 ans dans la même
ming bereikt, recht op een éénmalige brutopremie van 700 EUR; entreprise, a droit à une prime unique brute de 700 EUR.
BELGISCH STAATSBLAD — 16.06.2010 — MONITEUR BELGE 37535
Hiertoe is vereist dat de arbeider minstens één dag gewerkt heeft in L’ouvrier doit à cet effet avoir travaillé au moins un jour dans la
een periode van één jaar die voorafgaat aan de dag waarop hij période d’un an qui précède le jour où il atteint cette ancienneté.
betreffende anciënniteit bereikt.
De werkgever is gehouden de bedoelde premie te betalen op de dag L’employeur est tenu de payer la prime visée le jour où le travailleur
dat de werknemer zijn anciënniteit verwerft, of ten laatste, op de acquiert son ancienneté, ou au plus tard, lors du prochain jour de paie.
eerstvolgende betaaldag.
HOOFDSTUK III. — Suppletieve regeling CHAPITRE III. — Régime supplétif
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-d513229099e749bcbff60d59 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 4. Deze collectieve arbeidsovereenkomst is suppletief. Art. 4. La présente convention collective de travail a un caractère
supplétif.
HOOFDSTUK IV. — Overgangsbepalingen CHAPITRE IV. — Dispositions transitoires
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce, lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13, lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-80abac44-1556-497d-8a44-b0268160292a, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce, lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13, lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-80abac44-1556-497d-8a44-b0268160292a, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce, lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13, lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-80abac44-1556-497d-8a44-b0268160292a, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-a781b8a8-0acb-4a8c-8d11-03890337b73b, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-fa0dc80aa82c0bd75bc3888c (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Inhoudstafel van 13 juli 2009
Numac : 2009202707
2009202707
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-390c85ab44cfae2b887dd1b0 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 JUNI 2009. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-9967b8fb2f8602d2ba767ce0 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-0ba72f00b8fe57a147ab554b (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 juni 2009.
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009
Eco-cheques (Overeenkomst geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op het interprofessioneel akkoord van 22 december 2008 voor de onderhandelingen op sector- en ondernemingsvlak in de periode 2009-2010 - Bijdrage tot het herstel van het vertrouwen, meer bepaald de akkoorden van de sociale partners met betrekking tot de koopkracht van de werknemers;
Overwegende dat het interprofessioneel akkoord voorziet in de uitwerking van een regeling van vrijstelling, voor werkgever en werknemer, van belastingen en sociale bijdragen bij de toekenning van "groene cheques" (de zogenaamde eco-cheques) bestemd voor de aankoop van ecologische producten en diensten;
Overwegende dat de ecologische producten en diensten die met eco-cheques kunnen worden aangekocht, de informatieverstrekking aan de werknemers en de wijze van berekening van het aantal aan de werknemers toe te kennen ecocheques precies moeten worden vastgesteld;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers :
- het Verbond van Belgische Ondernemingen;
```

### nar-cao-98bis-binding-royal-decree p-0bf548b4b8466329d4433128 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Inhoudstafel van 8 april 2011
Numac : 2011200818
2011200818
```

### nar-cao-98bis-binding-royal-decree p-0325a09598a7521f177c334c (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
24 MAART 2011. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98bis-binding-royal-decree p-8f064015c3def3e5ce308fdd (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98bis-binding-royal-decree p-76449a3798067eaa40976d30 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 24 maart 2011.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
(Overeenkomst geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques;
Overwegende dat een aantal punten van de voornoemde collectieve arbeidsovereenkomst nr. 98 moeten worden verduidelijkt;
Overwegende dat daarnaast de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, bevestigd dient te worden en dat er een aantal verduidelijkingen in aangebracht moeten worden om ervoor te zorgen dat die lijst in de praktijk wordt nageleefd;
```

### nar-cao-98bis-binding-royal-decree p-a223af9fdb541f796edc7bd8 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 5. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98bis-binding-royal-decree p-43b41a0812ed56aa7fc19e24 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de ecocheques die vanaf 1 januari 2011 worden afgegeven.
Zij heeft dezelfde geldigheidsduur en kan volgens dezelfde termijnen en nadere regels worden opgezegd als de collectieve arbeidsovereenkomst die ze wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 1 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
LIJST VAN ECOLOGISCHE PRODUCTEN EN DIENSTEN DIE MET ECOCHEQUES AANGEKOCHT KUNNEN WORDEN
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24°, van het Wetboek Inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Producten en diensten die in een van de Gewesten op 30 september 2010 of later in aanmerking komen voor regionale subsidies in het kader van het beleid inzake rationeel energiegebruik, met inbegrip van de regionale subsidies voor de aankoop van energiezuinige elektrische apparaten;
C. Aankoop van producten die specifiek zijn bestemd voor de isolatie van woningen;
D. Aankoop van spaarlampen, tl-lampen en led-verlichting;
E. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
F. Aankoop en plaatsing van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwinning).
II. Waterbesparing
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop.
III. Bevordering duurzame mobiliteit
```

### nar-cao-98bis-binding-royal-decree p-cfff90b2af1812ffddc76f8f (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing LPG-installatie in personenwagens;
C. Vervoersbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren; aankoop en onderhoud van elektrische scooters;
E. Cursussen ecodriving;
F. Verplaatsingen met de autocar.
IV. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Compostvat of compostbak;
C. Producten die volledig bestaan uit composteerbaar of biologisch afbreekbaar materiaal, die voldoen aan de norm NBN EN 13432, alsook wasbare luiers;
D. Papier dat voor 100 pct. gerecycleerd is en dat ongebleekt of TCF-gebleekt is.
V. Bevordering van ecodesign : producten en diensten met het Europese ecolabel of het EU-logo voor biologische productie
VI. Bevordering van de aandacht voor de natuur
A. Aankoop van duurzaam geëxploiteerd hout (FSC of PEFC) of houtproducten gemaakt uit duurzaam geëxploiteerd hout, alsook papier dat geproduceerd is met gerecycleerde vezels of met verse vezels afkomstig van duurzaam geëxploiteerd hout;
B. Aankoop van bomen en buitenplanten, bloembollen en zaden voor buiten, niet gemotoriseerde tuingereedschappen, potgrond, teelaarde en compost die voldoet aan de door de Gewesten gestelde voorwaarden, alsook meststoffen met biogarantie.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 2 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
WIJZIGING VAN DE COMMENTAAR BIJ DE COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE ECOCHEQUES
```

### nar-cao-98ter-binding-royal-decree p-ce91947b877ffddd96046846 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Inhoudstafel van 12 mei 2015
Numac : 2015201872
2015201872
```

### nar-cao-98ter-binding-royal-decree p-ec5467d87fb32be996214afe (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98ter-binding-royal-decree p-7f5886f6994629f85ded33c7 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98ter-binding-royal-decree p-25ccd029996920cbad3327d9 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlagen
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 2 april 2015 onder het nummer 126264/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300;
Overwegende dat de sociale gesprekspartners zich overeenkomstig artikel 4 van de collectieve arbeidsovereenkomst nr. 98 ertoe verbinden om de twee jaar te evalueren of de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden inhoudelijk moet worden bijgewerkt;
Overwegende dat bij die evaluatie rekening moet worden gehouden met de nieuwe ecologische inzichten en beleidsontwikkelingen, maar ook met de nood aan stabiliteit van het stelsel van de ecocheques;
```

### nar-cao-98ter-binding-royal-decree p-586aeeb93fece27620909009 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98ter-binding-royal-decree p-341a923af0fd8cf608887150 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2015.
Zij is gesloten voor onbepaalde tijd. Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden er zich toe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2015.
De Minister van Werk,
K. PEETERS
Bijlage aan de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Lijst van producten en diensten die met ecocheques aangekocht kunnen worden
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24° van het Wetboek Inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Aankoop en plaatsing van de volgende producten met het Europese energielabel vanaf de klasse :
- A++ : * huishoudelijke afwasmachines;
* koelkasten, diepvriezers en combinaties daarvan;
* huishoudelijke wasmachines, droogtrommels en combinaties daarvan;
- A+ : televisies, ovens en afzuigkappen, ruimteverwarmingstoestellen en warmwatertoestellen;
- B : stofzuigers en elektrische lampen, verlichtingsarmaturen en ledverlichting;
C. Aankoop van producten die specifiek bestemd zijn voor de isolatie van woningen;
D. Bouw en renovatie van woningen met een energienorm die voldoet aan de Europese criteria voor bijna-energieneutrale gebouwen of passiefwoningen;
E. Aankoop van producten en diensten die zorgen voor energiebesparing in woningen, namelijk hoogrendementsketels, systemen voor warmteregeling en thermostatische kranen, hoogrendementsglas (U-waarde van maximum 0,8), energie-audits, audits via infraroodthermografie en luchtdichtheidstests;
F. Aankoop van apparaten die consumenten bewust maken van hun energieverbruik en apparaten die de energie registreren en meten;
G. Aankoop en plaatsing van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwinning).
```

### nar-cao-98ter-binding-royal-decree p-bfce02d3fb30f09c2d7c0c9d (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
II. Hernieuwbare energie
A. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
B. Aankoop en plaatsing van producten voor huishoudelijk gebruik waarmee hernieuwbare energie kan worden opgewekt, namelijk fotovoltaïsche panelen, zonneboilers, zonnecollectoren, warmtepompen en windturbines, inclusief meters en omvormers om die producten aan het elektriciteitsnet te koppelen.
III. Waterbesparing en -beheer
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop;
E. Aankoop en plaatsing van grastegels (met honingraatstructuur) en waterdoorlatende tegels.
IV. Bevordering duurzame mobiliteit
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing van een lpg-installatie in personenwagens;
C. Vervoerbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Huur, aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren. Huur, aankoop en onderhoud van elektrische scooters;
E. Diensten voor de terbeschikkingstelling van - al dan niet elektrische - deelfietsen en -auto's zonder chauffeur;
F. Cursussen ecodriving;
G. Verplaatsingen met de autocar;
H. Aankoop en plaatsing van herlaadpalen om een elektrisch voertuig op te laden.
V. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
```

### nar-cao-98quater-binding-royal-decree p-c6874a2f1c7be700e57f7ae8 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Inhoudstafel van 2 juni 2016
Numac : 2016201848
2016201848
```

### nar-cao-98quater-binding-royal-decree p-bdb071551c369ae0af1abc49 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
13 MEI 2016. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98quater-binding-royal-decree p-86f6fc0fa8b6b25f1ef7f817 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98quater-binding-royal-decree p-2c0f285dbe05bef0cf6ed745 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 13 mei 2016.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlagen
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, en nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300;
Overwegende dat de sociale gesprekspartners zich overeenkomstig artikel 4 van de collectieve arbeidsovereenkomst nr. 98 ertoe verbinden om de twee jaar te evalueren of de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden inhoudelijk moet worden bijgewerkt;
Overwegende dat bij die evaluatie rekening moet worden gehouden met de nieuwe ecologische inzichten en beleidsontwikkelingen, maar ook met de nood aan stabiliteit van het stelsel van de ecocheques;
```

### nar-cao-98quater-binding-royal-decree p-7e3341965c1cb118b008acf1 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98quater-binding-royal-decree p-926c821dae659c6152e6c31c (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2016.
Zij is gesloten voor onbepaalde tijd. Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden er zich toe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 13 mei 2016.
De Minister van Werk,
K. PEETERS
Bijlage aan de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Lijst van producten en diensten die met ecocheques aangekocht kunnen worden.
I. Energiebesparing
A. Aankoop, plaatsing en herstelling van de volgende producten met het Europese energielabel vanaf de klasse :
- A++ : * huishoudelijke afwasmachines;
* koelkasten, diepvriezers en combinaties daarvan;
* huishoudelijke wasmachines, droogtrommels en combinaties daarvan;
- A+ : televisies, ovens en afzuigkappen, ruimteverwarmingstoestellen en warmwatertoestellen;
- B : stofzuigers en elektrische lampen, verlichtingsarmaturen en ledverlichting;
B. Aankoop en plaatsing van producten die specifiek bestemd zijn voor de isolatie van woningen;
C. Bouw en renovatie van woningen met een energienorm die voldoet aan de Europese criteria voor bijna-energieneutrale gebouwen of passiefwoningen;
D. Aankoop van diensten en aankoop, plaatsing, herstelling en onderhoud van producten die zorgen voor energiebesparing in woningen, namelijk hoogrendementsketels, systemen voor warmteregeling en thermostatische kranen, hoogrendementsglas (U-waarde van maximum 0,8), energie-audits, audits via infraroodthermografie en luchtdichtheidstests;
E. Aankoop, plaatsing, herstelling en onderhoud van apparaten die consumenten bewust maken van hun energieverbruik en apparaten die de energie registreren en meten;
F. Aankoop, plaatsing, herstelling en onderhoud van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwin-ning).
II. Hernieuwbare energie
```

### nar-cao-98quater-binding-royal-decree p-aa6783e725b8a85ec11c4a07 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
A. Aankoop, plaatsing, herstelling en onderhoud van elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
B. Aankoop en plaatsing van producten voor huishoudelijk gebruik waarmee hernieuwbare energie kan worden opgewekt, namelijk fotovoltaïsche panelen, zonneboilers, zonnecollectoren, warmtepompen en windturbines, inclusief meters en omvormers om die producten aan het elektriciteitsnet te koppelen.
III. Waterbesparing en -beheer
A. Aankoop en plaatsing van spaardouchekoppen;
B. Aankoop, plaatsing, herstelling en onderhoud van recuperatietanks voor regenwater;
C. Aankoop, plaatsing en herstelling van hulpstukken voor waterbesparing op kranen;
D. Aankoop, plaatsing en herstelling van spoelbakken voor toiletten met spaarknop;
E. Aankoop en plaatsing van grastegels (met honingraatstructuur) en waterdoorlatende tegels.
IV. Bevordering duurzame mobiliteit
A. Aankoop, plaatsing, herstelling en onderhoud van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Aankoop, plaatsing, herstelling en onderhoud van een LPG-installatie in personenwagens;
C. Aankoop van vervoerbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Huur, aankoop, herstelling en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, aankoop van fietsonderdelen en fietstoebehoren. Huur, aankoop, herstelling en onderhoud van elektrische scooters;
E. Diensten voor de terbeschikkingstelling van - al dan niet elektrische - deelfietsen en -auto's zonder chauffeur;
F. Cursussen ecodriving;
G. Verplaatsingen met de autocar;
H. Aankoop, plaatsing en herstelling van herlaadpalen om een elektrisch voertuig op te laden, met inbegrip van de aankoop van kabels die specifiek bestemd zijn voor aansluiting op die palen en van abonnementen die uitsluitend bestemd zijn voor aansluiting op die palen, met uitsluiting van de kosten van het elektrisch verbruik.
V. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Aankoop van compostvaten of compostbakken;
```

### nar-cao-98quinquies-binding-royal-decree p-c4f1df8286b13d458fc8cfa1 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Inhoudstafel van 21 november 2017
Numac : 2017205666
2017205666
```

### nar-cao-98quinquies-binding-royal-decree p-5c6bfb61da4b6a32d7f1ee80 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
2 NOVEMBER 2017. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98quinquies-binding-royal-decree p-6ba58bf9edc28d94a63e89c7 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98quinquies-binding-royal-decree p-099fa2cd2fb1d38ed95738e2 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Ciergnon, 2 november 2017.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300 en de collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300;
Overwegende het advies nr. 2.029 van 24 maart 2017 en het advies nr. 2.033 van 23 mei 2017 van de Nationale Arbeidsraad;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van het stelsel van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98quinquies-binding-royal-decree p-4007d099463a71e141308a51 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98quinquies-binding-royal-decree p-78bd0146e62f2e5b7f60afc4 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 3. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2017.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 2 december2017.
De Minister van Werk,
K. PEETERS
Bijlage aan de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
WIJZIGING VAN DE COMMENTAAR VAN DE COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE ECOCHEQUES
Op 23 mei 2017 hebben de in de Nationale Arbeidsraad vertegenwoordigde werkgevers- en werknemersorganisaties een collectieve arbeidsovereenkomst gesloten tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
Die wijziging heeft meer bepaald tot doel de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden te verbeteren en te vereenvoudigen. Met de eventueel aangepaste lijst zal zo rekening kunnen worden gehouden tijdens de tweejaarlijkse sectorale onderhandelingscycli.
De in de Nationale Arbeidsraad vertegenwoordigde werkgevers- en werknemersorganisaties hebben het dan ook noodzakelijk geacht de commentaar bij artikel 4 van de collectieve arbeidsovereenkomst nr. 98 te vervangen door de volgende commentaar :
"Commnetaar
De producten en diensten die zijn opgenomen in de in artikel 3 van deze overeenkomst genoemde lijst beantwoorden aan de huidige milieu-uitdagingen. Die lijst kan worden aangepast in het licht van eventuele ontwikkelingen.
Zo zullen de sociale gesprekspartners een discussie ten gronde voeren over een eventuele aanpassing van de lijst aan de nieuwe ecologische inzichten en de beleidsontwikkelingen inzake ecologische innovatie.
Met het oog op verbetering van de lijst, zal die evaluatie om de twee jaar, in de even jaren, plaatsvinden. Met de eventueel aangepaste lijst zal zo rekening kunnen worden gehouden tijdens de tweejaarlijkse sectorale onderhandelingscycli.
Die evaluatie kan gebeuren op basis van voorstellen van de bevoegde overheden en andere concrete aanpassingsvoorstellen die voldoen aan de door de Nationale Arbeidsraad vastgestelde criteria en die rechtstreeks aan de Nationale Arbeidsraad worden bezorgd uiterlijk op 30 juni van het jaar waarin de betreffende evaluatie plaatsvindt, meer bepaald op 30 juni van elk even jaar."
Gezien om te worden gevoegd bij het koninklijk besluit van 2 november 2017.
De Minister van Werk,
K. PEETERS
Voor de raadpleging van de tabel, zie beeld
```

### nar-cao-98quinquies-binding-royal-decree p-d6e112d967411fc054a14f41 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2017/11/02/2017205666/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 21 november 2017
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-6-binding-royal-decree p-7329d59733de197a87da3b3b (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Inhoudstafel van 10 september 2019
Numac : 2019203597
2019203597
```

### nar-cao-98-6-binding-royal-decree p-30b91749a4e601443abab079 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
17 AUGUSTUS 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-6-binding-royal-decree p-1ec87aac8db70a1702e6515d (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-6-binding-royal-decree p-1d78937227fd389374f7a8b5 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 17 augustus 2019.
FILIP
Van Koningswege :
De Minister van Werk,
W. BEKE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300 en de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017 geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.096 van 25 september 2018 en het advies nr. 2.136 van 16 juli 2019;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van het stelsel van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-6-binding-royal-decree p-3c817461f5d9f562cd611ce3 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-6-binding-royal-decree p-57fdc94e2ecd497d7a3640df (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2019.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 17 augustus 2019.
De Minister van Werk,
W. BEKE
Voor de raadpleging van de tabel, zie beeld
```

### nar-cao-98-6-binding-royal-decree p-f1b03c69589d5da75389bed2 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2019/08/17/2019203597/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 10 september 2019
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-7-binding-royal-decree p-9b89e84d9261eef6c534f668 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Inhoudstafel van 5 mei 2021
Numac : 2021040985
2021040985
```

### nar-cao-98-7-binding-royal-decree p-ee7ca24a0d5aee308b5ab8db (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 MAART 2021. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-7-binding-royal-decree p-3ec08ae0a8e341f42ace8295 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-7-binding-royal-decree p-4b580abee8b49c8279754b3d (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 maart 2021.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017 geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300 en de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019 geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019 en het advies nr. 2.200 van 3 maart 2021;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van het stelsel van de eco-cheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-7-binding-royal-decree p-3a4e374f69739b707e031544 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-7-binding-royal-decree p-00ba43d494087481825e7e35 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2021.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Overeenkomstig artikel 14 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, wat de ondertekening van deze collectieve arbeidsovereenkomst betreft, worden de handtekeningen van de personen die ze sluiten in naam van de werknemersorganisaties enerzijds en in naam van de werkgeversorganisaties anderzijds, vervangen door de notulen van de vergadering die zijn goedgekeurd door de leden en ondertekend door de voorzitter en de secretaris.
Gezien om te worden gevoegd bij het koninklijk besluit van28 maart 2021.
De Minister van Werk,
P.-Y. DERMAGNE
Voor de raadpleging van de tabel, zie beeld
Gezien om te worden gevoegd bij het koninklijk besluit van 28 maart 2021.
De Minister van Werk,
P.-Y. DERMAGNE
```

### nar-cao-98-7-binding-royal-decree p-8bfbfc214a0bd4724bfa31bf (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2021/03/28/2021040985/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 5 mei 2021
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-8-binding-royal-decree p-24a821084011ec46a41e6410 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Inhoudstafel van 4 oktober 2021
Numac : 2021032799
2021032799
```

### nar-cao-98-8-binding-royal-decree p-7ba63ca8ba87eef5192a2642 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
16 SEPTEMBER 2021. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-8-binding-royal-decree p-8b851c0eba6efc98921ef842 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-8-binding-royal-decree p-5de1a33250e2ad29345bc8f3 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 16 september 2021.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300 en de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300 en de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021 en nr. 2.232 van 13 juli 2021;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-8-binding-royal-decree p-99b3db3348407e4c3656c3d6 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-8-binding-royal-decree p-3d19feb0d5ffac103379c165 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Overeenkomstig artikel 14 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, wat de ondertekening van deze collectieve arbeidsovereenkomst betreft, worden de handtekeningen van de personen die ze sluiten in naam van de werknemersorganisaties enerzijds en in naam van de werkgeversorganisaties anderzijds, vervangen door de notulen van de vergadering die zijn goedgekeurd door de leden en ondertekend door de voorzitter en de secretaris.
Gezien om te worden gevoegd bij het koninklijk besluit van 16 september 2021.
De Minister van Werk,
P.-Y. DERMAGNE
Bijlage aan de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Voor de raadpleging van de tabel, zie beeld
Gezien om te worden gevoegd bij het koninklijk besluit van 16 september 2021.
De Minister van Werk,
P.-Y. DERMAGNE
```

### nar-cao-98-8-binding-royal-decree p-2d412b7d5ee77f640d75d2b4 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2021/09/16/2021032799/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 4 oktober 2021
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-9-binding-royal-decree p-640c6611ae21b30ca9d0f347 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Inhoudstafel van 5 mei 2022
Numac : 2022040424
2022040424
```

### nar-cao-98-9-binding-royal-decree p-f4dba7f3c4eb500407e70e26 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
15 MAART 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-9-binding-royal-decree p-38feeb012ece1c5ffd12c326 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-9-binding-royal-decree p-5b58962afe2f3c8648e38d42 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 mars 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
(Overeenkomst geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98 ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98 quinquies van 23 mei 2017 geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019 geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021 geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300 en de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021 geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021 en nr. 2.260 van 21 december 2021;
```

### nar-cao-98-9-binding-royal-decree p-39801ae455d5a3d3e7970e7d (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-9-binding-royal-decree p-2d95d8de8c154837fd79c9a9 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2022.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Overeenkomstig artikel 14 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, wat de ondertekening van deze collectieve arbeidsovereenkomst betreft, worden de handtekeningen van de personen die ze sluiten in naam van de werknemersorganisaties enerzijds en in naam van de werkgeversorganisaties anderzijds, vervangen door de notulen van de vergadering die zijn goedgekeurd door de leden en ondertekend door de voorzitter en de secretaris.
Gezien om te worden gevoegd bij het koninklijk besluit van 15 maart 2022.
De Minister van Werk,
P.-Y. DERMAGNE
Voor de raadpleging van de tabel, zie beeld
Gezien om te worden gevoegd bij het koninklijk besluit van 15 maart 2022.
De Minister van Werk,
P.-Y. DERMAGNE
```

### nar-cao-98-9-binding-royal-decree p-7db2e6487c1f6fe0fbea0f28 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2022/03/15/2022040424/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 5 mei 2022
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-10-binding-royal-decree p-a72c68c258597ffc3a325072 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Inhoudstafel van 28 juni 2023
Numac : 2023041347
2023041347
```

### nar-cao-98-10-binding-royal-decree p-b3e7137ad4b7debb013d3a52 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 APRIL 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-10-binding-royal-decree p-387addab5ad0f1507e32e625 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-10-binding-royal-decree p-fce53c01e6a31e23dcf220e6 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 april 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 9 februari 2023 onder het nummer 178037/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betref-fende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300, de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300 en de collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021, geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021, nr. 2.260 van 21 december 2021 en nr. 2.302 van 28 juni 2022;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-10-binding-royal-decree p-418fdbf0a8c6a33da728fa84 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-10-binding-royal-decree p-d6c885cff4c687baf82e9301 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 maart 2023.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 7 april 2023.
De Minister van Werk,
P.-Y. DERMAGNE
Voor de raadpleging van de tabel, zie beeld
```

### nar-cao-98-10-binding-royal-decree p-848df57996a438754b2ac912 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2023/04/07/2023041347/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 28 juni 2023
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-11-binding-royal-decree p-1440328e1fe9e65e39d44fc0 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Inhoudstafel van 5 november 2025
Numac : 2025006046
2025006046
```

### nar-cao-98-11-binding-royal-decree p-b1498b677ceb930acab0a05f (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
23 OKTOBER 2025. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-11-binding-royal-decree p-79b8ae31c4163189bd011428 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-11-binding-royal-decree p-ece692ae53ccbed5feed3516 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 23 oktober 2025.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 28 juli 2025 onder het nummer 194641/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98 ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98 quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98 quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300, de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300, de collectieve arbeidsovereenkomst nr. 98/9 van 21 december 2021, geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300 en de collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, geregistreerd op 9 februari 2023 onder het nummer 178037/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021, nr. 2.260 van 21 december 2021, nr. 2.302 van 28 juni 2022, nr. 2.344 van 24 januari 2023, nr. 2.436 van 17 december 2024 en nr. 2.452 van 15 juli 2025;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
```

### nar-cao-98-11-binding-royal-decree p-4239d03e7b615ff4bed59c27 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. . De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-11-binding-royal-decree p-8fd3eef2de1663bf6c6a96c0 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 15 juli 2025.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 oktober 2025.
De Minister van Werk,
D. CLARINVAL
Voor de raadpleging van de tabel, zie beeld
Gezien om te worden gevoegd bij het koninklijk besluit van 23 oktober 2025.
De Minister van Werk,
D. CLARINVAL
```

### nar-cao-98-11-binding-royal-decree p-26d0e5390e141a63ce3e1972 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2025/10/23/2025006046/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 5 november 2025
JUSTEL - Geconsolideerde wetgeving
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-078bc36012699945ab3a048e (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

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
Dossiernummer : 2026032203
Naar boven
Naar boven
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-c8c41ec594c56cff3fc5e8f4 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Titel
2026002149
22 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 april 2026
Nummer: 2026002149
bladzijde: 19635
Dossiernummer: 2026-03-22/03
Inwerkingtreding : 1 juni 2026
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-f1edbaaf037d1fddbc033c6c (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Inhoudstafel
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-cdd8aad6fcd5f27157c0497b (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Tekst
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-1fa3e03fc7828621cdb9f92b (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-72626e88560c1320dd710dba (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
BIJLAGE.
Art. N. Bijlage.
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 12 maart 2026 onder het nummer 198462/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300, de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300, de collectieve arbeidsovereenkomst arbeidsovereenkomst nr. 98/9 van 21 december 2021, geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300, de collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, geregistreerd op 9 februari 2023 onder het nummer 178037/CO/300 en de collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025, geregistreerd op 28 juli 2025 onder het nummer 194641/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021, nr. 2.260 van 21 december 2021, nr. 2.302 van 28 juni 2022, nr. 2.344 van 24 januari 2023, nr. 2.436 van 17 december 2024, nr. 2.452 van 15 juli 2025 en nr. 2.479 van 24 februari 2026;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
Overwegende dat de lijst van de producten en diensten die met ecocheques aangekocht kunnen worden, exhaustief en limitatief is en transparant, duidelijk en makkelijk toepasbaar moet zijn;
Overwegende dat de stabiliteit van de lijst, die voortaan in principe om de twee jaar in de even jaren wordt geëvalueerd, moet worden gewaarborgd;
Overwegende dat de sociale gesprekspartners evenwel zijn overeengekomen dat toekomstige evaluaties van de lijst, als daar reden toe is, op kortere termijn kunnen worden opgestart;
Overwegende dat de sociale gesprekspartners zich er in het advies nr. 2.452 van 15 juli 2025 toe hebben verbonden de rubriek "Energievriendelijke elektro" van de lijst te herzien, op basis van de resultaten van een grondige analyse van de gegevens over de beschikbaarheid op de Belgische markt, per energieklasse, van elektrische apparaten met het Europese energielabel;
Overwegende dat bij die analyse rekening werd gehouden met zowel de EPREL-gegevens van de FOD Economie als met de resultaten van een grondig onderzoek door de Nationale Arbeidsraad naar zowel de beschikbaarheid in een aantal winkels (aantal modellen) als de prijzen van bepaalde elektrische apparaten, uitgesplitst per energieklasse;
Overwegende dat de sociale gesprekspartners de lijst bovendien evalueren rekening houdend met opvallende evoluties van bepaalde ecologische opvattingen, met name op het gebied van duurzame consumptie en productie;
Overwegende de evaluatiecriteria die door de sociale gesprekspartners zijn ontwikkeld in het advies nr. 1.928 van 24 maart 2015 en in hun daaropvolgende adviezen, waaronder het advies nr. 2.479 van 24 februari 2026, voor het al dan niet opnemen van labels in de lijst;
Hebben de navolgende interprofessionele organisaties van werkgevers en werknemers :
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-15d3e96dc609065281927e5f (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-ba66c865b45a030a31288ab4 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2026.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
(Beeld niet opgenomen om technische redenen, zie B.St. van 01-04-2026, p. 19638)(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-3eb9b22483b791b64c14a430 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Handtekening
Gegeven te Brussel, 22 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### nar-cao-98-eco-cheques-coordinated p-e07471d84f5cdf2657b6e287 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
GECOÖRDINEERDE VERSIE
COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE
ECOCHEQUES, GEWIJZIGD DOOR DE COLLECTIEVE ARBEIDSOVEREENKOMSTEN NR. 98 BIS
VAN 21 DECEMBER 2010, NR. 98 TER VAN 24 MAART 2015, NR. 98 QUATER VAN 26 JANUARI
2016, NR. 98 QUINQUIES VAN 23 MEI 2017, NR. 98/6 VAN 16 JULI 2019, NR. 98/7 VAN 3 MAART 2021,
NR. 98/8 VAN 13 JULI 2021, NR. 98/9 VAN 21 DECEMBER 2021, NR. 98/10 VAN 24 JANUARI 2023 EN
NR. 98/11 VAN 15 JULI 2025
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van
de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op het interprofessioneel akkoord van 22 december 2008 voor de onderhandelingen op sector- en onderne-
mingsvlak in de periode 2009-2010 - Bijdrage tot het herstel van het vertrouwen, meer bepaald de akkoorden van
de sociale partners met betrekking tot de koopkracht van de werknemers;
Overwegende dat het interprofessioneel akkoord voorziet in de uitwerking van een regeling van vrijstelling, voor
werkgever en werknemer, van belastingen en sociale bijdragen bij de toekenning van "groene cheques" (de zoge-
naamde ecocheques) bestemd voor de aankoop van ecologische producten en diensten;
Overwegende dat de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, de infor-
matieverstrekking aan de werknemers en de wijze van berekening van het aantal aan de werknemers toe te kennen
ecocheques precies moeten worden vastgesteld;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers …
```

### nar-cao-98-eco-cheques-coordinated p-2e26fec89ff4f034a7919f3b (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
op 20 februari 2009 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst gesloten.
HOOFDSTUK I - ONDERWERP EN TOEPASSINGSGEBIED
```

### nar-cao-98-eco-cheques-coordinated p-aca41d850a24ab74d1ce55da (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 7
Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd. Zij treedt in werking op dezelfde dag als
de bepalingen van het koninklijk besluit tot invoeging van een artikel 19 quater in het koninklijk besluit van 28
november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van
een opzeggingstermijn van twaalf maanden.
Bij een opzegging blijft de in artikel 3 van deze overeenkomst genoemde lijst na de opzegging in ieder geval
gelden voor de ecocheques die al aan de werknemers werden toegekend.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amende-
mentsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan
in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op twintig februari tweeduizend en negen.
***
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen verbin-
dend wordt verklaard, met uitzondering van artikel 4.
***
Inwerkingtreding van de collectieve arbeidsovereenkomsten tot wijziging van de cao nr. 98 :
- cao nr. 98 bis : 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de
```

### nar-cao-98-eco-cheques-coordinated p-3e96ce6746c054e9321c8cf1 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
ecocheques die vanaf 1 januari 2011 worden afgegeven.
- cao nr. 98 ter: 1 juni 2015.
- cao nr. 98 quater: 1 maart 2016
- cao nr. 98 quinquies: 1 juni 2017
- cao nr. 98/6: 1 september 2019
- cao nr. 98/7: 1 maart 2021
- cao nr. 98/8 : 1 september 2021
- cao nr. 98/9 : 1 januari 2022
- cao nr. 98/10 : 1 maart 2023
- cao nr. 98/11 : 15 juli 2025
7 Ingevoegd door collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010 (artikel 4).
cao 98/4. 15.07.2025
Bijlage: Lijst van de producten en diensten die met ecocheques aangekocht kunnen worden. In werking op 15 juli 2025 ©
ECOLOGISCHE PRODUCTEN & DIENSTEN
Duurzaam omgaan met energie en water Biologische producten
• Alle producten en diensten die er specifiek op gericht zijn om water en energie te besparen Biologische landbouw – Voedingsproducten
• Alle producten en diensten om woningen te isoleren (thermisch en akoestisch)
• Alle producten die uitsluitend werken op hernieuwbare energie of die hernieuwbare • Alle producten met het EU-logo voor biologische productie
energie kunnen opwekken
• Alle producten met het Biogarantie-label
```

### nar-cao-98-eco-cheques-coordinated p-87e08f1213616fdda2974ddf (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
• Alle producten gekocht in een Biogarantie-winkel
• Alle producten van de zee met het MSC-label
Energievriendelijke elektro
• Koelapparaten voor huishoudelijk gebruik
Cosmetica-, hygiëne- en verzorgings-, onderhoudsproducten
van klassen A, B, C of D
• Huishoudelijke vaatwassers van klassen
• Alle producten met het Ecogarantie-label
A, B of C
• Huishoudelijke wasmachines en huishoudelijke
• Alle producten met het COSMEBIO-label die over een “bio”-logo beschikken
was-droogcombinaties van klasse A
• Droogtrommels van klassen A of B
• Smartphones en slatecomputers (tablets)
van klasse A
• Elektronische beeldschermen, met inbegrip
Textielproducten
van televisies en schermen van klassen
A, B, C, D of E
• Alle textielproducten met het GOTS-label
```

### nar-cao-98-eco-cheques-coordinated p-639bf1442b17d71fe1f5834f (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 6 bis
Wanneer voor de referteperiode waarvoor ecocheques worden toegekend, het totale bedrag van die ecocheques
minder dan 10 euro bedraagt, kan de werkgever naar keuze die ecocheques effectief afgeven of dat bedrag, ver-
hoogd met 50 %, toevoegen aan het loon.] 7
HOOFDSTUK VI - SLOTBEPALINGEN
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-2f838152824b158e1801f9cd (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 5. De werknemers kunnen met eco-cheques alleen de producten of diensten van ecologische aard aankopen die expliciet opgenomen zijn in de bij deze overeenkomst gevoegde lijst.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-7951e68d5925203bd4b7c35e (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 6. De interprofessionele organisaties die deze overeenkomst ondertekenen, verbinden zich ertoe jaarlijks na te gaan of de in artikel 3 van deze overeenkomst genoemde lijst met diensten en producten van ecologische aard moet worden aangevuld. Ze verbinden zich ertoe om de twee jaar te evalueren of die lijst inhoudelijk moet worden bijgewerkt.
Commentaar : de producten en diensten die zijn opgenomen in de in artikel 3 van deze overeenkomst genoemde lijst beantwoorden aan de huidige milieu-uitdagingen. Die lijst kan worden aangepast in het licht van eventuele ontwikkelingen. Zo zullen de sociale partners ieder jaar nagaan of er ecologische diensten en producten aan de lijst moeten worden toegevoegd. Verder zullen zij om de twee jaar een discussie ten gronde voeren over een eventuele aanpassing van de lijst aan nieuwe ecologische inzichten en beleidsontwikkelingen inzake ecologische innovatie.
Die evaluaties kunnen gebeuren onder meer op basis van voorstellen gedaan door de bevoegde overheden.
HOOFDSTUK IV. - Informatieverstrekking aan de werknemers
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-5195610e57855aa4aa3f4587 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 7. Als de eco-cheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met alle dienstige middelen over de inhoud van de in artikel 3 van deze overeenkomst genoemde lijst.
HOOFDSTUK V. - Wijze van berekening van het aantal aan de werknemers toe te kennen eco-cheques
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-b89479c0846d006c68adc35c (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 8. § 1. Voor de werknemers die in de loop van het betreffende kalenderjaar in dienst zijn getreden van de werkgever of hem hebben verlaten, gebeurt de berekening van het aantal aan hen toe te kennen eco-cheques op zijn minst pro rata temporis van de periodes gedurende welke zij op basis van een arbeidsovereenkomst bij die werkgever waren tewerkgesteld tijdens het betreffende kalenderjaar.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-645a626208329011953d9970 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
§ 2. De in § 1 van dit artikel vastgestelde regel geldt ook bij een verandering van personeelscategorie.
```

### nar-cao-98bis-binding-royal-decree p-e3d9287a0b6471a1e66c35aa (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. In de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques wordt een artikel 5bis ingevoegd, luidende :
"Art. 5bis. Tegelijk met de hem bezorgde informatie wordt de werknemer die de werkgever verlaat in kennis gesteld van het aantal ecocheques die hem moeten worden toegekend en van het ogenblik waarop die ecocheques hem effectief zullen worden afgegeven.".
```

### nar-cao-98bis-binding-royal-decree p-7a34097b7b3ca0860d51fd29 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. In artikel 6, § 1, van dezelfde collectieve arbeidsovereenkomst wordt een tweede alinea ingevoegd, luidende :
"De gewone inactiviteitsdagen vormen geen onderbreking van de in de vorige alinea bedoelde periodes voor zover ze tussen twee van die periodes liggen. Die dagen moeten in aanmerking worden genomen voor de vaststelling van de duur van de tewerkstellingsperiode."
```

### nar-cao-98bis-binding-royal-decree p-c645a61b5706043d231463a8 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 3. In artikel 6, § 3, eerste alinea van dezelfde collectieve arbeidsovereenkomst worden de woorden "of vakantiegeld" opgeheven en wordt de zin verder aangevuld als volgt : "of het aantal dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"
Commentaar
De dagen tijdens welke de uitvoering van de arbeidsovereenkomst is geschorst ingevolge artikel 28, 1°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden geacht de periodes te omvatten die gedekt zijn door een jeugdvakantie-uitkering of een seniorvakantie-uitkering.
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-dc6c9939733605f84981d786 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE 19635
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-bc2a5fac5f75e30364fa878c (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden “als Art. 63. Dans l’article 17, 2°, de la même loi, les mots “qu’auteur,
dader, mededader of medeplichtige, in België of in het buitenland, tot coauteur ou complice, en Belgique ou à l’étranger, à une peine
een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit principale correctionnelle ou criminelle, même assortie d’un sursis,
een gevangenisstraf, een geldboete, een werkstraf, een elektronisch consistant en un emprisonnement, une amende, une peine de travail,
toezicht of een autonome probatie” vervangen door de woorden “als une surveillance électronique ou une probation autonome” sont
dader of deelnemer, in België of in het buitenland, tot een in remplacés par les mots “qu’auteur ou participant à une peine principale
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-b37ae64fa60f9d84ede1fa20 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad; Vu la demande du Conseil national du Travail;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij: Nous avons arrêté et arrêtons :
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-cdc8f33f4240d13ce158fdce (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst nr. 98/12 van n° 98/12 du 24 février 2026, reprise en annexe, conclue au sein du
24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging Conseil national du Travail, modifiant la convention collective de
van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betref- travail n° 98 du 20 février 2009 concernant les éco-chèques.
fende de ecocheques.
19636 BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-107d68eb2363a61a4aa2b5d0 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 22 maart 2026. Donné à Bruxelles, le 22 mars 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Nationale Arbeidsraad Conseil national du Travail
Collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026 Convention collective de travail n° 98/12 du 24 février 2026
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van Modification de la convention collective de travail n° 98 du
20 februari 2009 betreffende de ecocheques (Overeenkomst geregis- 20 février 2009 concernant les éco-chèques (Convention enregistrée le
treerd op 12 maart 2026 onder het nummer 198462/CO/300) 12 mars 2026 sous le numéro 198462/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités; et les commissions paritaires;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering Vu l’arrêté royal du 28 novembre 1969 pris en exécution de la loi du
van de wet van 27 juni 1969 tot herziening van de besluitwet van 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-be91438f23c8d1fa263e288e (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van Article 1er. La liste des produits et services écologiques pouvant être
20 februari 2009 betreffende de ecocheques gevoegde lijst van de acquis avec des éco-chèques annexée à la convention collective de
ecologische producten en diensten die met ecocheques kunnen worden travail n° 98 du 20 février 2009 concernant les éco-chèques est
aangekocht, wordt vervangen door de bij deze collectieve arbeidsover- remplacée par la liste annexée à la présente convention collective de
eenkomst gevoegde lijst. travail.
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-898ea5fba0968a5a2fc78028 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 2. La présente convention collective de travail entre en vigueur
1 juni 2026. le 1er juin 2026.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest Elle est conclue pour une durée indéterminée. Elle pourra être révisée
gerede ondertekenende partij worden herzien of opgezegd, met ou dénoncée à la demande de la partie signataire le plus diligente,
inachtneming van een opzeggingstermijn van zes maanden. De orga- moyennant un préavis de six mois. L’organisation qui prend l’initiative
nisatie die het initiatief tot herziening of opzegging neemt, moet in een de la révision ou de la dénonciation doit indiquer, par lettre ordinaire
gewone brief aan de voorzitter van de Nationale Arbeidsraad de adressée au président du Conseil national du Travail, les motifs et
redenen ervan aangeven en amendementsvoorstellen indienen; de déposer des propositions d’amendements que les autres organisations
andere organisaties verbinden zich ertoe die binnen een maand na s’engagent à discuter au sein du Conseil national du Travail dans le
ontvangst ervan, in de Nationale Arbeidsraad te bespreken. délai d’un mois de leur réception.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 mars 2026.
22 maart 2026.
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
19638
Bijlageaandecollectievearbeidsovereenkomstnr.98/12van24februari2026,geslotenindeNationaleArbeidsraad,totwijzigingvandecollec-
tievearbeidsovereenkomstnr.98van20februari2009betreffendedeecocheques
  
           

```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-07bbd872c96faeae45bce516 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
  

"&))*+&,"!'-) .&/"0!1! "0+/"0
!!!!!  
            
        
         #(
(
 
      ! 
  !  
#!  !!!2 3(
"  !  
)"% 
#!  !!!!!!!!#+&3(

 
   !#$!!%!& 


```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-1cd9d78bb596ab27043a2022 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
  


 
%(
  





 
 
 


 "
'


```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-af60c37b19c5bd0ac48987bc (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text

+ 3 ' 
        
BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE
Gezienomtewordengevoegdbijhetkoninklijkbesluitvan
DeMinistervanWerk,
D.CLARINVAL
19639
19640
Annexeàlac
conventioncollectivedetravailn°9
°98/12du24février2026,conclueauseinduConseilnationalduTravail,modifiantlaconvention
collectivedetravailn°98du20février2009concernantleséco-chèques
      
  
 

()*+!,-.$-$.)/,'.$0'**1,2!.
!""  #   $ ( # 
       
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-84d3114bca0d74baaf949805 (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text


   
     
   
                     *+(

          " 
       "   
- $$ $$$#3 
               ,-&

  - $$ $$$4$$$5  $$$#$.'
 $$%$& '


     
 

  
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-abea7509a58d40820fed0cdc (context by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
      "    
  $
%    !    '# ( ")$ * ")$ *
      ")$ ( ")$
    !   '# ( #4
    !"   # 2$  ( # # 

&&
     !#
! '#" !   
   !      "
()    !"  3      %
! '     3  *  


 #
*  !+   !   #" !  
 %   
- , #  
          
```

### nar-cao-98-12-binding-royal-decree-gazette-2026-04-01 p-7f0b94d174dcc178b1b2f4a3 (cited by lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13)

```text
     
BELGISCH STAATSBLAD — 01.04.2026 — MONITEUR BELGE
Vupourêtreannexeàl’arrêtéroyaldu
LeMinistredel’Emploi,
D.CLARINVAL
19641
```

### fps-employment-posting-sheet-pc124-en p-477c493de4364d36d50e2b60 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
January 2026: indexation%: 0.2185875
For companies where the payment periods do not begin to run on the first day of the month, the rule is
that wage adjustments resulting from the linking to the index apply with effect from the next payment
period onwards after the change.
CLA of 12 June 2014 (123 027) (R.D. 10/04/2015 – B.O.G. 06/05/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period.
CLA of 1 December 2021 (170263) R.D. 26/06/2022 – B.O.G. 23/11/2022
This CLA comes into effect on 1 December 2021 for an indefinite period
2.1.1 Adults
Hourly schedule (on weekly basis) 40 hours/week – (Last update: 01/10/2026)
Category Hourly wage
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Head of team (III) (Cat. III + 10%) 23,379 €
Head of team (IV) (Cat. IV + 10%) 24,790 €
Foreman (Cat. IV + 20%) 27,003 €
```

### fps-employment-posting-sheet-pc124-en p-b42c5c5e1624312c1f06590e (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
The hourly wage of the Head of a team has to be at least 10% higher than the wage.
For the head of a team consisting of blue collar workers with different professional qualifications, the
wage paid to the head of a team may not be inferior to the conventional wage of the blue collar
workers with the highest professional qualifications, plus 10 %.
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 – B.O.G. 29/04/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period
The seniority of a manual worker who, after a fixed-term contract or a replacement contract, is hired
by the same employer with an open-ended contract, is taken into account for the determination of the
salary scale and the notice period.
No new probationary period can be agreed upon if, after several fixed-term or replacement contracts
of at least 6 months, a manual worker is hired for the same job with an open-ended contract.
CLA of 13 September 2007 (85650) R.D. 18/05/2008 – B.O.G. 03/07/2008
This CLA comes into effect on 1 November 2007 for an indefinite period.
JC 124 7
Latest modification: 13/10/2026
2.1.2 Job classification
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 - B.O.G.29/04/2015)
amended by CLA of 30 September 2019 (155 214) (R.D. 06/03/2020 - B.O.G.13/05/2020)
amended by CLA of 9 January 2020 (157.427) (R.D. 22/06/2020 - B.O.G.03/08/2020)
amended by CLA of 20 January 2022 (172.483) (R.D.14/10/2022 - B.O.G.22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-5667e278739321fae39d34b3 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
art.5 is amended by CLA 155214 et CLA 157427
Art.6, 3rd paragraph, 3rd indent is amended by CLA 172483
Art.11bis added by CLA 172483
2.1.2.1 Scope
```

### fps-employment-posting-sheet-pc124-en p-d3e6aa8505422bb9cbdec621 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
necessary chemical products and their subsequent application provided that the application
of these products requires a particular knowledge of chemical processes or techniques;
• Soil remediation works, which do not imply the use of specific chemical processes, including
ex situ and in situ cleaning, the storage and/or treatment of the removed and transported
earth;
• Treatment of inert and non-hazardous waste in plants especially used for the treatment of
waste resulting from construction works;
b) Enterprises whose activity is the manufacture and installation or the installation only of all
kinds of wooden objects and products meant to become immovable by their intended use.
Also fall within the scope of this joint committee: the enterprises (in other words, natural or legal
persons or individuals) which usually do not perform any activity in the construction sector but
occasionally carry out construction works for their own account, by appealing to construction workers
specially hired for that purpose, in order to sell the building, in full or in part. The competence of the
joint committee is restricted to the duration of the works and to the aforementioned workers.
This joint committee is not responsible for the seagoing personnel of enterprises performing activities
of dredging at sea.
JC 124 6
Latest modification: 13/10/2026
2 Remuneration
2.1 Wage scale (gross)
```

### fps-employment-posting-sheet-pc124-fr p-9465024ee3ca76d85f4b172c (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
leur propre compte avec des ouvriers du bâtiment spécialement engagés à cet effet et en vue de
CP 124 6
Dernière adaptation: 13/10/2026
vendre cette construction en tout ou en partie. La compétence de la commission paritaire se limite à
la durée de ces travaux de construction et aux ouvriers précités.
La commission paritaire n’est pas compétente pour le personnel navigant des entreprises qui
effectuent des travaux de dragage sur mer.
2 Rémunération
2.1 Barème salarial (brut)
Pour les entreprises où les périodes de paiement ne prennent pas cours le premier jour du mois, les
adaptations salariales découlant de la liaison à l’index prennent cours à la première période de
paiement suivant la modification.
CCT du 12 juin 2014 (123027) (A.R. 10/04/2015 – M.B. 06/05/2015)
Cette CCT entre en vigueur le 1er juillet 2014 pour une durée indéterminée.
CCT du 1er décembre 2021 (170263) (A.R. 26/06/2022 – M.B. 23/11/2022)
Cette CCT entre en vigueur le 1er décembre 2021 pour une durée indéterminée
2.1.1 Majeurs
Régime (sur base hebdomadaire) 40 heures/semaine – (Dernière indexation : 01/10/2026)
Catégorie Salaire horaire
Cat. I 18,747 €
```

### fps-employment-posting-sheet-pc124-fr p-96fb8e07d1421538dc84a3f1 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Chef d'équipe (III) (Cat. III + 10%) 23,379 €
Chef d'équipe (IV) (Cat. IV + 10%) 24,790 €
Contremaître (Cat. IV + 20%) 27,003 €
Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa
propre qualification professionnelle.
Dans le cas du chef d'une équipe composée d'ouvriers de qualifications professionnelles différentes,
le salaire dû à ce chef d'équipe ne peut être inférieur au salaire conventionnel de l'ouvrier de la
qualification professionnelle la plus élevée, majoré de 10%.
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 – M.B. 29/04/2015)
Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée.
CP 124 7
Dernière adaptation: 13/10/2026
L'ancienneté d'un ouvrier qui, à l'issue d'un contrat à durée déterminée ou d'un contrat de
remplacement, est engagé chez le même employeur dans le cadre d'un contrat à durée indéterminée,
est prise en considération pour la fixation du barème salarial et du délai de préavis.
```

### fps-employment-posting-sheet-pc124-fr p-a870c1b45e7d3a0799c769cc (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Une nouvelle période d'essai ne peut être convenue, si à l'issue de plusieurs contrats à durée
déterminée ou de remplacement de 6 mois au moins, un ouvrier est engagé pour la même fonction
avec un contrat à durée indéterminée.
CCT du 13 septembre 2007 (85650) (A.R. 18/05/2008 – M.B. 03/07/2008)
Cette CCT entre en vigueur le 1er novembre 2007 pour une durée indéterminée
2.1.2 Classification des fonctions
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 - M.B. 29/04/2015)
modifiée par la CCT du 30 septembre 2019 (155214) (A.R. 06/03/2020 - M.B. 13/05/2020)
modifiée par la CCT du 9 janvier 2020 (157427) (A.R 22/06/2020 – M.B. 03/08/2020)
modifiée par la CCT du 20 janvier 2022 (172483) (A.R.14/10/2022 – M.B. 22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 13. The blue collar worker demonstrating his competence and executing his function as a
foreman.
This competence will be assessed in the light of the qualities that may normally be expected of a
worker who has been designated as a "foreman", in particular:
• technical and practical knowledge necessary for organizing, conducting and co-ordinating the
activities of various working teams;
• taking into account the guidelines received from his superior and being capable to solve
personally the thereof resulting implementation difficulties;
• taking the responsibility for the appropriate execution of the work carried out by the personnel
under his authority.
2.1.4.2 The team-leaders
```

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various
workers and who supervises the activities, which normally shall be pursued manually.
2.1.5 Validity
Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period.
2.2 Bonuses/Allocations
2.2.1 Fidelity stamps
CLA of 12 September 2013 (117345), (R.D.28/04/2014 - B.O.G.19/08/2014)
amended by the CLA of 14 February 2019 (151099) (R.D.23/06/2019 – B.O.G.11/07/2019)
Art.1§2 is amended by CLA 151099
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 13. De meestergasten Article 13. Les contremaîtres
De arbeider die blijk geeft van zijn vakbekwaamheid L'ouvrier qui justifie de sa capacité professionnelle et
en de functie van meestergast uitoefent, heeft recht exerce la fonction de contremaître a droit à un salaire
op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-
loon van de arbeider van de categorie IV. vrier de la catégorie IV.
Deze vakbekwaamheid wordt beoordeeld in het licht Cette capacité professionnelle est appréciée par ré-
van de kwaliteiten die normaliter van een ais "mees- férence aux qualités pouvant être normalement at-
tergast" aangeduide arbeider mogen yen/vacht wor- tendues de l'ouvrier dénommé "contremaître", et no-
den, inzonderheid: tamment:
- technische en praktische kennis nodig voor het - connaissances techniques et pratiques nécessai-
organiseren, het leiden en coôrdineren van het res pour organiser, diriger et coordonner le travail
werk van verschillende arbeidersploegen; de plusieurs équipes d'ouvriers;
rekening houdend met de vanwege zijn chef ont- compte tenu des directives reçues de son supé-
vangen richtlijnen in staat zijn om persoonlijk de rieur, être en mesure de résoudre personnelle-
daaruit voortvloeiende uitvoeringsmoeilijkheden ment les difficultés d'exécution qui en résultent;
op te lossen;
de verantwoordelijkheid op zich nemen voor de assumer la responsabilité de la bonne exécution
goede uitvoering van de werken die door het on- des ouvrages réalisés par le personnel placé sous
der zijn gezag gestelde personeel worden ver- son autorité.
richt.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-8c17c6ec-6ecd-452f-be3b-7c299b071967, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### fps-employment-posting-sheet-pc124-nl p-f8c1742789f3c973337305d5 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
PC 124 6
Laatste aanpassing: 13/10/2026
of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die
bouwwerken en tot voormelde werklieden.
Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die
baggerwerken op zee uitvoeren.
2 Beloning
2.1 Loonbarema (bruto)
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te
lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van
kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
CAO van 12 juni 2014 (123027) (K.B. 10/04/2015 – B.S. 06/05/2015)
Deze CAO treedt in werking op 1 juli 2014 voor onbepaalde duur.
CAO van 1 december 2021 (170263) (K.B. 26/06/2022 – B.S. 23/11/2022)
Deze CAO treedt in werking op 1 december 2021 voor onbepaalde duur.
2.1.1 Meerderjarigen
Uurstelsel (op weekbasis) 40 uur/week (Laatste indexering: 01/10/2026)
Categorie Uurloon
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
```

### fps-employment-posting-sheet-pc124-nl p-c3ae467862c992d21a3236fe (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Ploegbaas (III) (Cat. III + 10%) 23,379 €
Ploegbaas (IV) (Cat. IV + 10%) 24,790 €
Meestergast (Cat. IV + 20%) 27,003 €
De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt
met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met
verschillende beroepsbekwaamheden, dan mag het aan deze ploegbaas verschuldigde loon niet lager
liggen dan het conventioneel loon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd
met 10%.
CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015
Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur
PC 124 7
Laatste aanpassing: 13/10/2026
De anciënniteit van een arbeider die bij eenzelfde werkgever, na afloop van een contract van bepaalde
duur of een vervangingsovereenkomst, wordt aangeworven met een contract van onbepaalde duur,
wordt mee in rekening genomen voor de vaststelling van het loonbarema.
```

### fps-employment-posting-sheet-pc124-nl p-7887b7561a443442f336a316 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Er kan geen nieuwe proefperiode worden overeengekomen indien een arbeider na afloop van
opeenvolgende contracten van bepaalde duur of vervangingsovereenkomsten van telkens minstens 6
maanden, voor dezelfde functie wordt aangeworven in een contract van onbepaalde duur.
CAO van 13 september 2007 (85650) (K.B. 18/05/2008 - B.S. 03/07/2008)
Deze CAO treedt in werking op 1 november 2007 voor een onbepaalde duur
2.1.2 Functieclassificatie
CAO van 12 juni 2014 (123570) (K.B. 10/04/2015 - B.S. 29/04/2015)
gewijzigd door CAO van 30 september 2019 (155.214) (K.B. 06/03/2020 - B.S 13/05/2020)
gewijzigd door CAO van 9 januari 2020 (157.427) (K.B. 22/06/2020 - B.S. 03/08/2020)
gewijzigd door CAO van 20 januari 2022 (172.483) (K.B.14/10/2022 - B.S 22/12/2022)
Art.5. is gewijzigd door CAO 155214 en door CAO 157427
Art.6 3de lid 3de streepje is gewijzigd door CAO 172483
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### fps-employment-posting-sheet-pc124-fr p-9f7d8f191112eff5ba181e25 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 54. Avec l'accord de l'ouvrier et moyennant l'autorisation de la Commission paritaire de la
construction, il peut être dérogé au repos obligatoire du samedi pour l'ouvrier au service de la clientèle
ce jour dans les entreprises de négoce de matériaux de construction
L'ouvrier occupé le samedi a droit à un repos compensatoire d'une durée équivalente aux heures
prestées le samedi.
4.4.8 Elargissement des limites de début et de fin de la journée de travail
```

### fps-employment-posting-sheet-pc124-fr p-5be6f579d881e0acb628296a (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 55. § 1er. Par dérogation à l'article 4 de la loi du 6 avril 1960 concernant l'exécution des travaux de
construction, les limites de début et de fin de la journée de travail dans les entreprises visées à l'article
1er, sont fixées à 6 heures et à 19 heures.
```

### fps-employment-posting-sheet-pc124-fr p-b32f6e9e59dd2a628dce8751 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
§ 2. Par dérogation au § 1er, les limites de début et de fin de la journée de travail dans les entreprises
du négoce des matériaux de construction, sont fixées, pendant la période allant du 1er avril au 31
octobre inclus, à 5 heures et 19 heures 30 pour les ouvriers préposés à la livraison des matériaux de
construction. Ce régime ne peut cependant être appliqué que si l'employeur en a introduit la demande
auprès de la Commission paritaire124.
4.4.9 Dispositions finales
```

### programme-act-2006-12-27 p-caf4d4a6eeb52bebc51dfd50 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 145.31. Een belastingvermindering wordt verleend voor de uitgaven die tijdens het belastbare tijdperk werkelijk zijn betaald voor de beveiliging van een woning tegen inbraak of brand waarvan de belastingplichtige eigenaar, bezitter, erfpachter, opstalhouder, vruchtgebruiker of huurder is.
De belastingvermindering is niet van toepassing op uitgaven die :
a) genomen zijn als werkelijke beroepskosten;
b) recht geven op de in artikel 69 bedoelde investeringsaftrek;
c) in aanmerking komen voor de toepassing van de artikelen 104, 8�, 145/24, 145/25 of 145/30.
De belastingvermindering is gelijk aan 50 pct. van de in het eerste lid bedoelde uitgaven.
Het totaal van de belastingvermindering mag per belastbaar tijdperk niet meer dan 130 EUR per woning bedragen.
Wanneer een gemeenschappelijke aanslag wordt gevestigd, wordt de belastingvermindering voor de uitgaven met betrekking tot de in het eerste lid bedoelde woning evenredig omgedeeld in functie van :
- het aandeel van elk der echtgenoten in het kadastraal inkomen van die woning, voor de echtgenoten die eigenaar, bezitter, erfpachter, opstalhouder of vruchtgebruiker zijn;
- het belastbaar inkomen van elk der echtgenoten ten opzichte van de som van de belastbare inkomsten van de beide echtgenoten, voor echtgenoten die huurder zijn.
De Koning bepaalt de voorwaarden waaraan de werken met betrekking tot de uitgaven bedoeld in het eerste lid moeten voldoen.
Hij zal bij de wetgevende kamers, onmiddellijk indien ze in zitting zijn, zoniet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten.
De Koning bepaalt tevens de toepassingsmodaliteiten van de vermindering. "
```

### programme-act-2006-12-27 p-0df49b78a6cb1871f3009edd (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 16. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het tweede en derde lid, een nieuw lid ingevoegd, luidende :
" De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage tot maximaal 66,81 pct. verhogen. "
```

### programme-act-2006-12-27 p-2a38b990d780981e521ab4a1 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 17. Artikel 494, � 6, van hetzelfde Wetboek, ingevoegd bij de wet van 8 april 2003, wordt vervangen als volgt :
" � 6. In afwijking van � 5 hebben, voor de toepassing van dit Wetboek, met uitzondering van de bepalingen van titel VI, hoofdstuk I, afdeling II, de uit een herschatting voortspruitende verhoging van de kadastrale inkomens slechts uitwerking :
- vanaf de eerste dag van het zesde jaar dat volgt op het feit waarvan de aangifte bij artikel 473 is voorgeschreven, wat de onroerende goederen betreft die volledig zijn gelegen in een zone voor positief grootstedelijk beleid in de zin van artikel 145.25;
- vanaf de eerste dag van het negende jaar dat volgt op het feit waarvan de aangifte bij artikel 473 is voorgeschreven, wat de onroerende goederen bedoeld in artikel 145.30.
Het eerste lid is slechts van toepassing op de herschattingen bedoeld in � 1, 2� en 3�.
Aan de periodes van 6 en 9 jaar komt een einde bij de eerstvolgende algemene perequatie. "
```

### programme-act-2006-12-27 p-58162a7a82afb4bd40b67b7e (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 18. De artikelen 12 en 13 zijn van toepassing op de uitgaven gedaan vanaf 1 januari 2007 tot 31 december van het jaar voorafgaand aan het jaar in hetwelk de Europese Commissie de verplichting invoert dat alle voertuigen standaard moeten worden uitgerust met een roetfilter.
De artikelen 11, 14 en 15 zijn van toepassing vanaf aanslagjaar 2008.
```

### programme-act-2006-12-27 p-9912590ecdf3cdf7e7c6c9c8 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 16 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### programme-act-2006-12-27 p-4e84af92c8e933a18cd81fc3 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 17 treedt in werking op 1 januari 2007.
Afdeling 2. - Vennootschapsbelasting.
```

### programme-act-2006-12-27 p-9d1620120a39b1354ce7c13f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 28. In artikel 67 van het Wetboek van de inkomstenbelastingen 1992, gewijzigd bij de wet van 27 oktober 1997 en bij de koninklijke besluiten van 20 juli 2000 en 13 juli 2001, worden de volgende wijzigingen aangebracht :
1� de � 1, 1�, en � 3 worden opgeheven;
2� � 5 wordt vervangen als volgt :
" � 5. De Koning regelt de wijze van uitvoering van dit artikel. ";
3� in � 6 worden de woorden " de in de �� 1 tot 3 vermelde bedragen " vervangen door de woorden " de in �� 1 en 2 vermelde bedragen ".
```

### programme-act-2006-12-27 p-52dce2271fd71f484fe6887e (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 29. In artikel (275.1) van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het derde en vierde lid een nieuw lid ingevoegd, luidende : <Erratum, zie B.St. 24-01-2007, p. 3067>
" De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage tot maximaal 32,19 pct. verhogen. "
```

### programme-act-2006-12-27 p-768a0016687e84f1f369a677 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 30. In artikel (275.3) van hetzelfde Wetboek, ingevoegd en gewijzigd bij de wet van 23 december 2005, worden de volgende wijzigingen aangebracht : <Erratum, zie B.St. 24-01-2007, p. 3067>
1� in de huidige tekst die � 1 wordt, wordt het derde lid, 3�, vervangen als volgt :
" 3� met dien verstande dat het percentage van 50 pct. wordt verminderd tot 25 pct., aan ondernemingen die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in � 2 bedoeld diploma hebben. ";
2� � 1 wordt aangevuld als volgt :
" Eenzelfde bezoldiging of eenzelfde deel ervan kan slechts in aanmerking komen voor ��n van de in deze paragraaf bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing. ";
3� het artikel wordt aangevuld met een � 2, luidende :
" � 2. De in � 1, derde lid, 3�, bedoelde diploma's zijn :
1� ofwel, een diploma van doctor in de toegepaste wetenschappen, in de exacte wetenschappen, in de geneeskunde, in de diergeneeskunde of in de farmaceutische wetenschappen, of van burgerlijk ingenieur;
2� ofwel, een diploma van master of een gelijkwaardig diploma in de studiegebieden of combinaties van studiegebieden van :
a) voor de Vlaamse gemeenschap
- wetenschappen;
- toegepaste wetenschappen;
- toegepaste biologische wetenschappen;
- geneeskunde;
- diergeneeskunde;
- farmaceutische wetenschappen;
- biomedische wetenschappen;
- industri�le wetenschappen, technologie en nautische wetenschappen;
- biotechniek;
- architectuur;
```

### programme-act-2006-12-27 p-23ccee812a94e833752b33fc (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 32. De artikelen 28 en 31 zijn van toepassing vanaf aanslagjaar 2008.
Elke wijziging die vanaf 17 oktober 2006 aan de afsluitingsdatum van de jaarrekening wordt aangebracht, is zonder uitwerking op de toepassing van de in het eerste lid vermelde bepalingen.
```

### programme-act-2006-12-27 p-cb58e1ec79060b9f94d07978 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 33. Artikel 29 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### programme-act-2006-12-27 p-d8d3c239079c87437b07109d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 34. Artikel 30 is van toepassing op de bezoldigingen die vanaf 1 januari 2007 worden betaald of toegekend.
Afdeling 4. - Diverse bepalingen.
```

### programme-act-2006-12-27 p-73553fbc96b8253da6ef50e6 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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

### programme-act-2006-12-27 p-e4b315befbfbf3ab1d7d950a (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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

### programme-act-2006-12-27 p-3956ef9a6ee3c373def1179f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
TITEL I. - Algemene bepaling.
```

### crb-advice-2009-251-overtime p-ab668bfa5e54c8386748a9f4 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
worpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 voor de toe-
passing van de structurele vermindering van de RSZ-werkgeversbijdragen;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking
stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten
worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij
overwerk presteren.
De niet te storten bedrijfsvoorheffing bedraagt een percentage van het bruto bedrag van de
bezoldigingen dat als berekeningsgrondslag heeft gediend voor de overwerktoeslag voor de
uren die als overuren gepresteerd werden (sociaal bruto). De berekeningsgrondslag voor de
overwerktoeslag omvat alle overuren, d.w.z. ook de uren die niet uitbetaald worden, maar wor-
den omgezet in inhaalrust.
Dat percentage bedraagt thans3 :
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van
toepassing is (bouwsector);
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 %.
van toepassing is.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 65 uren die hij als over-
werk presteert.
3 Oorspronkelijk bedroeg het percentage 24,75 %. De programmawet van 27 december 2007 liet de Koning toe om vanaf
1 april 2007 het voordeel te verhogen voor de werknemer tot maximaal 66,81 % en voor de werkgever tot maximaal
```

### crb-advice-2009-251-overtime p-84b6fe4fcaec6a6881cf7a8e (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
32,19 %. Dit koninklijk besluit werd evenwel nooit genomen. De artikelen 25 en 26 van de wet van 17 mei 2007 hou-
dende de uitvoering van het interprofessioneel akkoord voor de periode 2007-2008 past de artikelen 154bis, derde lid
en 275/1 van de WIB 1992 zoals gewijzigd door de programmawet aan en machtigt de Koning om vanaf 1 april 2007
het percentage voor de vrijstelling van de doorstortingsverplichting in hoofde van de werkgever te verhogen tot 32,19
% voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is en 41,25 % voor een
gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is en het percentage van de
belastingvermindering in hoofde van de werknemer te verhogen tot 66,81 % voor een gepresteerd uur waarop een
wettelijke overwerktoeslag van 20 % van toepassing is en 57,75 % voor een gepresteerd uur waarop een wettelijke
overwerktoeslag van 50 of 100 % van toepassing is. De Koning heeft van deze mogelijkheid effectief gebruik gemaakt
bij koninklijk besluit van 3 juni 2007 tot uitvoering van de artikelen 154bis, derde lid en 275/1 van de WIB 1992 waarbij
voormelde percentages werden ingeschreven in de artikelen 63/19 en 95/1 van het koninklijk besluit ter uitvoering van
de WIB 1992.
Advies nr. 1.671
- 12 - CRB 2009-251 DEF
CCR 10
Om de bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werk-
gever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de
werknemers voor wie de vrijstelling wordt gevraagd, overwerk hebben gepresteerd tijdens de
periode waarop die aangifte betrekking heeft.
De schuldenaar van de bedrijfsvoorheffing moet een nominatieve lijst ter beschikking van de
```

### crb-advice-2009-251-overtime p-a590e1cac968a37981deba01 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
administratie houden met daarin, voor elke werknemer, de volledige identiteit, het aantal uren
overwerk, de berekeningsgrondslag van de overwerktoeslag en de periode van het jaar gedu-
rende dewelke die werknemer overwerk heeft gepresteerd.
De werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op de door de
werknemer gepresteerd overwerk moeten twee aangiften in de bedrijfsvoorheffing indienen:
Een eerste aangifte die betrekking heeft op de aan al de werknemers betaalde of toegekende
bezoldigingen. Deze aangifte moet volgende vermeldingen bevatten:
- in het vak “belastbare inkomsten”: het bruto belastbaar inkomen;
- in het vak “verschuldigde bedrijfsvoorheffing”: de uiteindelijk verschuldigde bedrijfsvoorhef-
fing.
Een tweede aangifte heeft uitsluitend betrekking op bezoldigingen van werknemers waarvoor
vrijstelling van storting van de bedrijfsvoorheffing gevraagd wordt. Deze aangifte moet volgen-
de specifieke vermeldingen bevatten:
- in het vak “aard van de inkomsten”: een code 08 voor overuren van toepassing tot en met 31
maart 2007 en voor overuren van toepassing vanaf 1 april 2007 een code 44 als de vermin-
dering 41,25% bedraagt en een code 45 als de vermindering 32,19 % bedraagt;
- in het vak “belastbare inkomsten”: de berekeningsgrondslag die heeft gediend voor de bere-
kening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode. Hier
mogen enkel de eerste 65 uren overwerk van iedere werknemer worden vermeld;
- in het vak “verschuldigde bedrijfsvoorheffing”: een negatief bedrag gelijk aan 24,75 %, 32,19
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### overtime-relief-royal-decree-2007-06-03 p-ae054213380b9ec6e21b711c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### overtime-relief-royal-decree-2007-06-03 p-0c1bac979f2179df77bb909f (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. In hoofdstuk I van het KB/WIB 92 wordt een afdeling XXVduodecies ingevoegd die luidt als volgt :
" Afdeling XXVduodecies - Vermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag (Wetboek van de inkomstenbelastingen 1992, artikel 154bis )
```

### overtime-relief-royal-decree-2007-06-03 p-4e0078011b25912abfd88bcb (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 63. 19. In uitvoering van artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
```

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### overtime-relief-royal-decree-2007-06-03 p-86031c5a47cc1d060c36754c (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het Wetboek van de inkomstenbelastingen 1992, inzonderheid op de artikelen :
- 154bis, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007;
- 275.1, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007;
Gelet op het KB/WIB 92, inzonderheid op artikel 95.1, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluit van 21 december 2006 en 12 maart 2007;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 17 april 2007;
Gelet op de akkoordbevinding van Onze Minister van Begroting van 20 april 2007;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende :
- dat de wet van 17 mei 2007 houdende uitvoering van het interprofessioneel akkoord voor de periode 2007-2008 bepaalt dat in het kader van de fiscale voordelen die worden verleend voor de uren die als overwerk worden gepresteerd, de Koning bij in Ministerraad overlegd besluit het percentage van de belastingvermindering voor de bezoldigingen van werknemers en het percentage van de vrijstelling inzake doorstorting van bedrijfsvoorheffing voor bepaalde werkgevers kan verhogen, rekening houdend met welbepaalde maxima in functie van de hoogte van de overwerktoeslag;
- dat in het interprofessioneel akkoord werd overeengekomen om deze percentages vast te stellen op de in de voormelde wet bepaalde maxima voor de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd;
- dat dit besluit louter het sluitstuk vormt op reglementair vlak van de omzetting in wettelijke bepalingen, zoals gewild door de wetgever, van wat werd overeengekomen in het interprofessioneel akkoord 2007-2008;
- dat dit besluit dus dringend moet worden getroffen;
Op de voordracht van Onze Vice-Eerste Minister en Minister van Financiën en op het advies van Onze in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### overtime-relief-royal-decree-2007-06-03 p-8b29dc49d17896e2b6988025 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Wijziging(en)
Wet van 24-07-2008 gepubliceerd op 07-08-2008
GEWIJZ. ART: BEKRACHTIGD
```

### overtime-relief-royal-decree-2007-06-03 p-982e29d9f8252501730e834b (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2007/06/03/2007003204/justel Link kopiëren
Beeld van de officiële publicatie
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### itc-royal-decree-art-63-19-income-2026 p-af2abed6f4c83e0e998ef3cb (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
​Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)
In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
```

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-7a00610c43514f7df964ca2c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 6. In artikel 637 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 1 september 1995 en gewijzigd bij de koninklijke besluiten van 20 juli 2000 en 1 september 2006, worden de volgende wijzigingen aangebracht :
1° in paragraaf 1 worden de woorden "de twee bestuurders bedoeld in artikel 3, § 1, 8°, van het koninklijk besluit van 4 maart 1991 met betrekking tot bepaalde instellingen voor collectieve belegging" vervangen door de woorden "de leiders bedoeld in artikel 25, van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders";
2° in paragraaf 3 worden de woorden "in artikel 68, § 1, van voormeld koninklijk besluit van 4 maart 1991 en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 8 maart 1994 op de boekhouding en de jaarrekening van bepaalde instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming" vervangen door de woorden "in B van onderafdeling I, Afdeling II, Hoofdstuk 3, Titel I, Boek I, deel II van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders, in de afdelingen IV en V, van hoofdstuk II, van titel II van het koninklijk besluit van 12 november 2012 met betrekking tot bepaalde openbare instellingen voor collectieve belegging en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 10 november 2006 op de boekhouding, de jaarrekening en de periodieke verslagen van bepaalde openbare instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-16ff33c3d635299451d6792a (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden "artikel 154bis, derde lid," vervangen door de woorden "artikel 154bis, vijfde lid,".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-e8423a37abc00e5bb73bf12d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 8. In artikel 65 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 20 mei 1997, worden de woorden "of meewerkende echtgenoot" ingevoegd tussen de woorden "bezoldigen van bedrijfsleiders" en de woorden "behalen en die voorafbetalingen".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-ae536d830197768ff8f54646 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2017052210
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-242ce678ca2c1965df7c018d (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2017030371
22 MEI 2017. - Koninklijk besluit houdende diverse bepalingen tot wijziging van het KB/WIB 92
Bron: Financiën
Publicatie: 6 juni 2017
Nummer: 2017030371
bladzijde: 62026
Dossiernummer: 2017-05-22/10
Inwerkingtreding : 16 juni 2017
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-55c2505d86bcd254aec52d48 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-aba1c70fe273a338891fde44 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Gelet op de akkoordbevinding van de Minister voor Begroting, gegeven op 23 januari 2017;
Gelet op het advies nr. 61.165/3 van de Raad van State, gegeven op 18 april 2017, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973
Op de voordracht van de Minister van Financiën,
Hebben Wij besloten en besluiten Wij :
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-9504e9a4b9f985a06ec1827c (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het besluit dat ter ondertekening aan Uwe Majesteit wordt voorgelegd, strekt ertoe :
- verwijzingen naar artikelen van het Wetboek van de Inkomstenbelastingen 1992 (WIB 92) aan te passen ingevolge recente wijzigingen;
- verwijzingen naar bepaalde recent gewijzigde financiële wetgeving aan te passen;
- een technische wijziging aan te brengen die noodzakelijk is ingevolge de aanpassing van de terminologie in het WIB 92 en in het KB/WIB 92, en die sindsdien niet is gedaan.
In die zin voegen de artikelen 3, 11 tot 14, 15 tot 17, 19 tot 22 en 25 tot 26 in het KB/WIB 92 nieuwe verwijzingen naar artikel 90 van het WIB 92 in. Sinds de wet van 26 december 2015 houdende maatregelen inzake versterking van jobcreatie en koopkracht (wet op "Tax Shift") in artikel 90 van het WIB 92 immers onderverdeeld in leden. Het paste dus om de verwijzingen naar dit bestaand artikel in het KB/WIB 92 te herzien.
Overeenkomstig dezelfde logica passen de artikelen 2, 4 en 7 respectievelijk de verwijzingen naar de artikelen 201, 1458 en 154bis van het WIB 92 aan.
De artikelen 5, 6, 18, 23 en 24 vervangen de verwijzingen naar de wet van 4 december 1990 op de financiële transacties en de financiële markten en de verwijzingen naar het koninklijk besluit van 4 maart 1991 met betrekking tot bepaalde instellingen voor collectieve belegging door verwijzingen naar de nieuwe wetten van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders en van 3 augustus 2012 betreffende de instellingen voor collectieve belegging die voldoen aan de voorwaarden van Richtlijn 2009/65/EG en de instellingen voor belegging in schuldvorderingen.
Ingevolge de recente staatshervormingen heft artikel 1 de verwijzing naar het Instituut tot aanmoediging van het wetenschappelijk onderzoek in nijverheid en landbouw op en vervangt het door verwijzingen naar het Agentschap Innoveren en Ondernemen voor het Vlaamse Gewest en naar de Direction générale opérationnelle de l'Economie, de l'Emploi et de la Recherche (DGO6) voor het Waalse Gewest.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-80303f4e118cef660fda1e06 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 8 bevat enkel aanpassing van de terminologie ingevolge gelijkaardige aanpassingen in het WIB 92 en in het KB/WIB 92.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-0c4d5b2afda4dcdb2e719987 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 2
5. Het in artikel 2 van het ontwerp vermelde te vervangen zinsdeel in artikel 49bis van het KB/WIB 92 ("in artikel 69, § 2") komt niet voor in de eerste paragraaf van dat artikel (daarin komt het zinsdeel "van artikel 69, § 2" voor). Doch ook in die paragraaf zou de verwijzing naar artikel 69, § 2, dat is opgeheven, vervangen moeten worden door een verwijzing naar artikel 201, § 2.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-3d62ced32e91da3e51776444 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 7
6. Artikel 7 van het ontwerp strekt ertoe om in artikel 6319 van het KB/WIB 92 het zinsdeel "artikel 154bis, derde lid" te vervangen door het zinsdeel "artikel 154bis, vierde lid". In het genoemde vierde lid komt echter geen delegatie aan de Koning voor. Er dient allicht naar het vijfde lid verwezen te worden.
De griffier,
A. Goossens
De voorzitter,
J. Baert
----------
(1) Wet van 3 augustus 2012 "betreffende de instellingen voor collectieve belegging die voldoen aan de voorwaarden van Richtlijn 2009/65/EG en de instellingen voor belegging in schuldvorderingen".
(2) Wet van 19 april 2014 "betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-92fc22681b94d62dee593507 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2017/05/22/2017030371/justel Link kopiëren
Beeld van de officiële publicatie
```

### programme-act-2021-12-27 p-637c682ae033f739bd1e6fb7 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 2756 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de wet van 11 februari 2019, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "70 pct." vervangen door de woorden "75 pct.";
b) het eerste lid wordt aangevuld met de woorden ", op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.";
c) in het tweede lid worden de woorden "de helft van deze vrijstelling" vervangen door de woorden "55 pct. van deze vrijstelling";
d) tussen het derde en het vierde lid wordt een lid ingevoegd, luidende:
"De in het eerste en tweede lid bedoelde bezoldigingen komen enkel in aanmerking in de mate dat gedurende de periode waarop de vrijstelling betrekking heeft, de sportbeoefenaars aan wie deze bezoldigingen werden betaald of toegekend sportprestaties hebben geleverd voor de in het eerste lid bedoelde schuldenaar.";
e) het zesde lid wordt opgeheven.
```

### programme-act-2021-12-27 p-a0af64248d64cfa3dad0af99 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. Artikel 951, tweede lid, van het koninklijk besluit van 27 augustus 1993 tot uitvoering van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij het koninklijk besluit van 20 december 2007, wordt opgeheven.
Onderafdeling 2. - Harmonisatie van het begrip "jonge sportbeoefenaar"
```

### programme-act-2021-12-27 p-175f4dd429b22af85842fd88 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 4. In artikel 171 van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 24 december 2020, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 1°, i), eerste streepje, worden de woorden "26 jaar" vervangen door de woorden "23 jaar";
2° in de bepaling onder 4°, j), worden de woorden "26 jaar" vervangen door de woorden "23 jaar".
Onderafdeling 3. - Beperking van de sportmakelaarsvergoedingen
```

### programme-act-2021-12-27 p-610517e4eca67fc1add67d90 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 11. In artikel 171, 3° bis, b), tweede streepje, van hetzelfde Wetboek, vervangen bij de wet van 24 december 2020, worden de woorden "zoals en voor zover het krachtens artikel 94, tweede en derde lid, van de programmawet van 27 december 2021 van kracht blijft," ingevoegd tussen de woorden "in artikel 27, § 3, van de wet van 28 april 2003 betreffende de aanvullende pensioenen en het belastingstelsel van die pensioenen en van sommige aanvullende voordelen inzake Sociale Zekerheid," en de woorden "vóór het bereiken van de leeftijd van 61 jaar".
Onderafdeling 5. - Inwerkingtreding
```

### programme-act-2021-12-27 p-8be443140378026aa6df444b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 12.Deze afdeling is van toepassing vanaf 1 januari 2022.
De artikelen 2 en 3 zijn van toepassing op de bezoldigingen die vanaf 1 januari 2022 worden betaald of toegekend.
In afwijking van het eerste lid blijft voor de sportbeoefenaars die op [1 1 januari 2023]1 de leeftijd van 23 jaar hebben bereikt doch jonger zijn dan 26 jaar en die bezoldigingen ontvangen als bedoeld in artikel 30, 1°, WIB 92, artikel 171, 4°, j), WIB 92 van toepassing zoals het bestond vooraleer het door artikel 4 werd gewijzigd.
----------
(1)<W 2022-07-05/03, art. 52, 003; Inwerkingtreding : 01-01-2022>
Afdeling 2. - Regeling houdende invoering van een bijzonder belastingstelsel voor ingekomen belastingplichtigen en ingekomen onderzoekers
```

### programme-act-2021-12-27 p-3d7b85927e176037f2c721c8 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee; excerpt; retrieve the complete passage with source.passages)

```text
Art. 13. In titel II, hoofdstuk II, afdeling IV, onderafdeling I, onderdeel F, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 32/1 ingevoegd, luidende:
"Art. 32/1. § 1. In hoofde van ingekomen belastingplichtigen die in artikel 30, 1° of 2°, bedoelde bezoldigingen verkrijgen, wordt het ten laste nemen van bepaalde kosten door de werkgever of de vennootschap beschouwd als een terugbetaling van eigen kosten van de werkgever binnen de voorwaarden en binnen de grenzen voorzien in dit artikel.
Voor de toepassing van dit artikel wordt onder "eigen kosten van de werkgever" verstaan, in het geval van een werknemer, de eigen kosten van de werkgever en, in het geval van een bedrijfsleider, de eigen kosten van de vennootschap waarbinnen een mandaat of soortgelijke functies worden uitgeoefend.
Voor de toepassing van dit artikel wordt onder "bedrijfsleider" een natuurlijke persoon verstaan, die een mandaat of soortgelijke functies zoals bedoeld in artikel 32, eerste lid, 1°, uitoefent en belast is met het dagelijks bestuur van de onderneming of in de onderneming een functie of werkzaamheid als bedoeld in artikel 32, eerste lid, 2° uitoefent, uitgezonderd een natuurlijke persoon die een dergelijk mandaat, functie of werkzaamheid uitoefent in de eigen onderneming waarvan hij oprichter of medeoprichter is of waarin hij aandelen bezit die 30 pct. of meer van het kapitaal van die vennootschap vertegenwoordigen.
§ 2. Voor de toepassing van dit artikel wordt onder "ingekomen belastingplichtige", verstaan:
1° de werknemer of bedrijfsleider die rechtstreeks wordt aangeworven in het buitenland door een binnenlandse vennootschap, door een Belgische inrichting van een buitenlandse vennootschap of door een in artikel 1:6, § 2, van het Wetboek van vennootschappen en verenigingen bedoelde vereniging met rechtspersoonlijkheid, met het doel er een in België belastbare bezoldigde activiteit uit te oefenen;
2° de werknemer of bedrijfsleider die door een buitenlandse onderneming die deel uitmaakt van een multinationale groep ter beschikking wordt gesteld van één of meer binnenlandse vennootschappen, van één of meer Belgische inrichtingen van een buitenlandse vennootschap die tot dezelfde multinationale groep behoren, of van een in artikel 1:6, § 2, van het Wetboek van vennootschappen en verenigingen bedoelde vereniging met rechtspersoonlijkheid, teneinde een bezoldigde activiteit in België uit te oefenen.
Voor de toepassing van dit artikel wordt onder "multinationale groep", elke groep verstaan die twee of meer ondernemingen omvat die inwoner zijn van verschillende rechtsgebieden, of die een onderneming omvat die inwoner is van het ene rechtsgebied en in een ander rechtsgebied aan belasting onderworpen is ter zake van de werkzaamheden die met behulp van een Belgische of buitenlandse inrichting worden uitgeoefend.
§ 3. De volgende voorwaarden moeten bovendien cumulatief worden vervuld in hoofde van de in paragraaf 2 bedoelde belastingplichtige:
1° in de loop van de 60 maanden voorafgaand aan de indiensttreding in België, geen rijksinwoner zijn geweest, noch gewoond hebben binnen een afstand van 150 kilometer van de grens, noch onderworpen zijn geweest aan de belasting van niet-inwoners voor beroepsinkomsten in België;
2° van de in paragraaf 2, eerste lid, 1° of 2°, bedoelde werkgever of vennootschap, een bezoldiging ontvangen voor de in België geleverde prestaties die meer bedraagt dan 75 000 euro per kalenderjaar;
3° het akkoord verkrijgen van de administratie in het kader van de bij paragraaf 8 bepaalde procedure.
De in het eerste lid, 2°, bedoelde bezoldiging omvat de brutobezoldiging, vóór aftrek van sociale zekerheidsbijdragen, met uitsluiting van de opzeggingsvergoedingen, de vergoedingen tot herstel van een tijdelijke derving van bezoldigingen en de bij toepassing van artikel 38 vrijgestelde bezoldigingen en met uitsluiting van de terugbetalingen van de in paragraaf 5 bedoelde terugkerende uitgaven.
Voor het jaar van aankomst in België, alsook voor het jaar van vertrek uit België of het jaar waarin dit stelsel overeenkomstig paragraaf 7 een einde neemt, wordt het in het eerste lid, 2°, bedoelde bedrag pro rata berekend op basis van het aantal dagen dat de arbeidsverhouding in België dat jaar heeft bestaan en aan de voorwaarden van dit artikel is voldaan.
In het geval dat de ingekomen belastingplichtige zijn werkzaamheid moet onderbreken en zijn bezoldiging niet wordt doorbetaald, wordt het in het eerste lid, 2°, bedoelde bedrag pro rata berekend op basis van het aantal dagen waarop de ingekomen belastingplichtige zijn beroepswerkzaamheid wel kon uitoefenen.
Onverminderd de toepassing van paragraaf 4, wordt het voldoen aan de in het eerste lid, 2°, bedoelde voorwaarde beoordeeld op het moment van de indiening van de in paragraaf 8 bedoelde aanvraag.
De Koning kan het in het eerste lid, 2°, vermelde bedrag om de drie jaar en voor het eerst voor het inkomstenjaar 2024 aanpassen aan de stijging van de afgevlakte gezondheidsindex bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen. Hiertoe wordt het in het eerste lid, 2°, vermelde bedrag vermenigvuldigd met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarvoor het nieuwe bedrag voor het eerst van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2020 (107,85). Het aldus bekomen bedrag wordt afgerond tot het hogere of lagere honderdtal naargelang het cijfer van de tientallen al dan niet 5 bereikt.
Ten laatste op 31 januari van elk kalenderjaar deelt de werkgever of de vennootschap een nominatieve lijst van de werknemers en bedrijfsleiders, die in de loop van het voorafgaande jaar dit stelsel genoten, mee aan de administratie die belast is met de ves
[... 765 more characters]
```

### programme-act-2021-12-27 p-29fcd3891b4383075a9c614c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
TITEL 1. - Algemene bepaling
```

### programme-act-2021-12-27 p-5f85f986d4076aaa19d064ab (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
TITEL 2. - Financiën
HOOFDSTUK 1. - Inkomstenbelastingen
Afdeling 1. - Hervorming van fiscale voordelen voor sportbeoefenaars en sportclubs
Onderafdeling 1. - Hervorming van de bedrijfsvoorheffing
```

### programme-act-2021-12-27 p-f5980bc9c551900a32d95106 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2021122701
Naar boven
Naar boven
```

### programme-act-2021-12-27 p-9d03b8c85f28540622e675c7 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2021043625
27 DECEMBER 2021. - Programmawet(NOTA : Raadpleging van vroegere versies vanaf 31-12-2021 en tekstbijwerking tot 26-01-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 31 december 2021
Nummer: 2021043625
bladzijde: 126438
Dossiernummer: 2021-12-27/01
Inwerkingtreding :
1 oktober 2021 (Art.106) (Art.106-Art.108) (Art.109) (Art.111-Art.112) (Art.113) (Art.113-Art.115)
31 december 2021 (Art.151) (Art.151-Art.153) (Art.152) (Art.24) (Art.26-Art.28) (Art.32) (Art.37) (Art.56-Art.63) (Art.62)
1 januari 2022 (Art.118-Art.120) (Art.121) (Art.121-Art.123) (Art.122) (Art.124) (Art.124-Art.130) (Art.125) (Art.126) (Art.127) (Art.128) (Art.129) (Art.13-Art.16) (Art.131) (Art.131-Art.138) (Art.132) (Art.134) (Art.135) (Art.136) (Art.139-Art.148) (Art.149) (Art.154) (Art.154-Art.155) (Art.2-Art.12) (Art.20-Art.22) (Art.34-Art.35) (Art.36) (Art.38) (Art.38-Art.43) (Art.39) (Art.40) (Art.41) (Art.42) (Art.43) (Art.45-Art.47) (Art.48-Art.51) (Art.52-Art.55) (Art.64) (Art.64-Art.66) (Art.65) (Art.72) (Art.72-Art.73) (Art.74-Art.79) (Art.75) (Art.80) (Art.80-Art.94) (Art.81) (Art.82) (Art.83) (Art.84) (Art.85) (Art.87) (Art.88) (Art.89) (Art.90) (Art.91) (Art.95) (Art.95-Art.96) (Art.98-Art.102)
10 januari 2022 (Art.104) (Art.105) (Art.116) (Art.117) (Art.67) (Art.68) (Art.69) (Art.70) (Art.71) (Art.97)
1 juli 2022 (Art.110)
onbepaald (Art.29-Art.31)
Erratum :Publicatie van 24 januari 2022, nummer 2022200302, bladzijde 3008, Rechtzetting beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1969110710 1977030302 2020043771 2021040211 2020044510 2020020937 1967102410 1971041001 2003022481 2021033910 2006021362 2000022052 1969062710 1984022160 1997022010 1965041214 1967111030 1999011160 2002021488 1969070305 2004021170 1967072702
12 gearchiveerde versies
17 uitvoeringbesluiten
```

### programme-act-2021-12-27 p-79f7c1877baa52218983276c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-42dc782a01486f35056ebeee (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. In artikel 90, § 1, KB/WIB 92, gewijzigd bij de koninklijke besluiten van 3 januari 1995, 10 januari 1997, 3 mei 1999, 5 december 2000, 3 april 2003, 28 september 2003, 16 juni 2004, 11 maart 2005, 4 augustus 2005 en 8 januari 2006 worden het vierde tot het achtste lid, opgeheven.
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-c670dd090bf980ef5c383224 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In hoofdstuk II, van hetzelfde besluit wordt een afdeling IIbis ingevoegd, die de artikelen 95.1 en 95.2 omvat, luidende :
"Afdeling IIbis
Vrijstelling van doorstorting van bedrijfsvoorheffing
(Wetboek van de inkomstenbelastingen 1992, artikelen 2751 tot 2755)
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-857c1b7e9234d5b6206593a1 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 95.1. In uitvoering van artikel 275.3, laatste lid, van het Wetboek van de inkomstenbelastingen 1992, wordt, voor de in het eerste lid van dat artikel bedoelde universiteiten, hogescholen, het Nationaal Fonds voor Wetenschappelijk Onderzoek en het Fonds voor Wetenschappelijk Onderzoek Vlaanderen, het percentage van 50 pct. verhoogd tot 65 pct.
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-b99e8f917fc38605f4d2fff3 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 95.2. § 1. De in het tweede lid vermelde schuldenaars van bedrijfsvoorheffing moeten voor de periode waarin zij bezoldigingen hebben toegekend waarvoor zij een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moeten storten, twee afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in §§ 2 en 3 vermelde onderscheid.
De in het eerste lid bedoelde schuldenaars zijn :
1° de werkgevers beoogd in artikel 275.1 van het Wetboek van de inkomstenbelastingen 1992 die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die :
- ofwel onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- ofwel erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voor zover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voor zover zij overwerk presteren;
2° de werkgevers beoogd in artikel 275.2 van hetzelfde wetboek die behoren tot de koopvaardij, de bagger- en de sleepvaartsector;
3° a) de universiteiten en hogescholen beoogd in artikel 275.3, eerste lid, van hetzelfde wetboek, die bezoldigingen uitbetalen of toekennen aan assistentonderzoekers en het Nationaal Fonds voor Wetenschappelijk Onderzoek alsmede het "Fonds voor Wetenschappelijk Onderzoek-Vlaanderen" die bezoldigingen uitbetalen of toekennen aan postdoctorale onderzoekers;
b) de wetenschappelijke instellingen beoogd in artikel 275.3, tweede lid, van hetzelfde wetboek, die daartoe worden erkend bij een besluit vastgesteld na overleg in de Ministerraad en die bezoldigingen uitbetalen of toekennen ofwel aan assistent-onderzoekers ofwel aan postdoctorale onderzoekers;
c) de ondernemingen beoogd in artikel 275.3, derde lid, 1°, van hetzelfde wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die aan onderzoeksprojecten werken ter uitvoering van samenwerkingsovereenkomsten afgesloten met in a) en b) bedoelde universiteiten of hogescholen, gevestigd in de Europese Economische Ruimte, of erkende wetenschappelijke instellingen;
d) de vennootschappen beoogd in artikel 275.3, derde lid, 2°, van hetzelfde wetboek, die onder de definitie van "Young Innovative Company" vallen en die bezoldigingen uitbetalen of toekennen aan wetenschappelijk personeel dat als werknemer door deze vennootschap wordt tewerkgesteld;
e) de ondernemingen beoogd in artikel 275.3, derde lid, 3°, van hetzelfde wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die een diploma hebben van doctor in de toegepaste wetenschappen, in de exacte wetenschappen, in de geneeskunde of in de diergeneeskunde of van burgerlijk ingenieur en die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's;
4° de werkgevers beoogd in artikel 275.4 van hetzelfde wetboek, die behoren tot de sector van de zeevisserij;
5° de ondernemingen beoogd in artikel 275.5 van hetzelfde wetboek, waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie betalen of toekennen.
§ 2. De eerste aangifte in de bedrijfsvoorheffing heeft betrekking op de aan al de werknemers betaalde of toegekende bezoldigingen en moet de volgende specifieke vermeldingen bevatten :
a) in het vak "belastbare inkomsten" : de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
b) in het vak "verschuldigde bedrijfsvoorheffing" : de ingehouden bedrijfsvoorheffing.
§ 3. De tweede aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de bezoldigingen van werknemers waarvoor een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moet worden gestort en moet, afhankelijk van de schuldenaars, de volgende specifieke vermeldingen bevatten :
a) in het vak "aard der inkomsten" : de code die is opgenomen in bijlage IIIbis ;
b) in het vak "belastbare inkomsten" :
1° voor de in § 1, tweede lid, 1° en 3° tot 5°, bedoelde schuldenaars : de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-1b6417bc15d4a5ae474b7b52 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2006082234
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-173810881d834f68cfe38140 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2006003400
22 AUGUSTUS 2006. - Koninklijk besluit tot wijziging van het KB/WIB 92 op het stuk van de aangifte in de bedrijfsvoorheffing. (NOTA : raadpleging van vroegere versies vanaf 28-08-2006 en tekstbijwerking tot 18-12-2006)
Bron: Financiën
Publicatie: 28 augustus 2006
Nummer: 2006003400
bladzijde: 42566
Dossiernummer: 2006-08-22/34
Inwerkingtreding :
1 januari 2006 (ART. (7))
1 juli 2006 (ART. (7))
Deze tekst heeft de volgende teksten gewijzigd:
2003003224 2003003497 2004003259 2005003086 2005003625 2005003847 2004021065 2000003746
1 gearchiveerde versie
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-3a37e4cad5885b0e91d5c042 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-1611ba7051076f482b65eccf (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 6. Worden opgeheven :
- het koninklijk besluit van 5 december 2000;
- het koninklijk besluit van 3 april 2003;
- het koninklijk besluit van 28 september 2003;
- het koninklijk besluit van 4 mei 2004;
- het koninklijk besluit van 16 juni 2004;
- het koninklijk besluit van 4 juli 2004;
- het koninklijk besluit van 11 maart 2005;
- het koninklijk besluit van 4 augustus 2005;
- het koninklijk besluit van 24 augustus 2005;
- het koninklijk besluit van 8 december 2005;
- het koninklijk besluit van 8 januari 2006.
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-0ce0492b50e592325a275b21 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 7. Dit besluit is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2006 behalve de bepalingen betreffende de in (artikel 275.3, derde lid, 2°), van het Wetboek van de inkomstenbelastingen 1992 bedoelde Young Innovative Companies die uitwerking hebben vanaf 1 juli 2006. <KB 2006-12-11/31, art. 25, 002; Inwerkingtreding : 01-01-2006 en 01-07-2006>
```

### kb-wib-92-amendment-royal-decree-2006-08-22 p-7cf1609f412a9397b96143a3 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 8. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 22 augustus 2006.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-5073f3d39c8137716182c962 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2007122034
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-faecca2eecdf8f0418df3bc2 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2007003618
20 DECEMBER 2007. - Koninklijk besluit tot wijziging van het KB/WIB 92 in uitvoering van artikel 275.6, laatste lid, van het Wetboek van de inkomstenbelastingen 1992.
Bron: Financiën
Publicatie: 31 december 2007
Nummer: 2007003618
bladzijde: 66271
Dossiernummer: 2007-12-20/34
Inwerkingtreding :
1 januari 2008 (ART. (2))
10 januari 2008
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-4f9d5854940a290722b73f65 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-bd2b8e477ee46cb1982ab8ba (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-e2990f408795af468e62be22 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. Artikel 95.1 van het KB/WIB 92, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluiten van 21 december 2006, 12 maart 2007 en 3 juni 2007, wordt aangevuld met het volgende lid :
" In uitvoering van artikel 275.6, laatste lid, van hetzelfde Wetboek, wordt het in het eerste lid van datzelfde artikel vermelde percentage van 70 pct. verhoogd tot 80 pct. "
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-1ac1c333fd725d8ede375b4b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. Dit besluit is van toepassing op de vanaf 1 januari 2008 betaalde of toegekende inkomsten.
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-75a0b750a250cbb6e7bbdde8 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 20 december 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-89ca3ce45c2150085a4c4caa (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het Wetboek van de inkomstenbelastingen 1992, inzonderheid op artikel 275.6, ingevoegd bij de wet van 4 mei 2007;
Gelet op het KB/WIB 92, inzonderheid op artikel 95.1, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluit van 21 december 2006, 12 maart 2007 en 3 juni 2007;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 16 juli 2007;
Gelet op de akkoordbevinding van Onze Minister van Begroting van 3 augustus 2007;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende :
- dat de verhoging van het percentage inzake vrijstelling van doorstorten van bedrijfsvoorheffing zoals voorzien in dit besluit van toepassing is op de vanaf 1 januari 2008 betaalde of toegekende bezoldigingen;
- dat de bezoldigingen die de sportclubs aan hun spelers uitbetalen in het seizoen 2007-2008 vanaf 1 januari 2008 dus reeds onder de nieuwe maatregel vallen;
- dat de sportclubs zich aan deze nieuwe maatregel moeten aanpassen en hun bestaande contracten erop moeten afstemmen of ermee moeten kunnen rekening houden bij het afsluiten van nieuwe contracten;
- dat de spelerscontracten voor het volgende seizoen zo snel mogelijk moeten kunnen worden afgesloten of aangepast;
- dat dit besluit dus dringend moet worden getroffen;
Op de voordracht van Onze Vice-Eerste Minister en Minister van Financiën en op het advies van Onze in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### kb-wib-92-amendment-royal-decree-2007-12-20 p-4ff04951998b26b9ac6de852 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2007/12/20/2007003618/justel Link kopiëren
Beeld van de officiële publicatie
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-a6e85c513d63b221849a88e7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2006122140
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-c0350bf8662e3c271f27311c (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2006003599
21 DECEMBER 2006. - Koninklijk besluit tot wijziging van het KB/WIB 92 op het vlak van de bedrijfsvoorheffing, de roerende voorheffing en het minimum van de belastbare winst of baten van ondernemingen of beoefenaars van een vrij beroep.
Bron: Financiën
Publicatie: 29 december 2006
Nummer: 2006003599
bladzijde: 76357
Dossiernummer: 2006-12-21/40
Inwerkingtreding :
1 januari 2006 (ART. 5)
1 januari 2007 (ART. 3 - ART. 4)
8 januari 2007 (ART. (6))
1 april 2007 (ART. 1 - ART. 2)
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-7b7b5d80202153964728944d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
HOOFDSTUK I. - Wijzigingen inzake vrijstelling van doorstorting van bedrijfsvoorheffing.
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-e5412347ebbc9f46c05bab40 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
HOOFDSTUK I. - Wijzigingen inzake vrijstelling van doorstorting van bedrijfsvoorheffing.
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-4f22390be21bea1cf64145f4 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. Artikel 95.1 van het KB/WIB 92, ingevoegd bij koninklijk besluit van 22 augustus 2006, wordt aangevuld als volgt :
"In uitvoering van artikel 275.5, § 1, laatste lid, van hetzelfde Wetboek wordt, voor de in het eerste lid van die paragraaf bedoelde ondernemingen, het percentage van 5,63 pct. verhoogd tot 10,7 pct.".
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-56a4618f82c0864ba65af116 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 95.2, § 3, c, 7°, van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006, worden de woorden "gelijk aan 5,63 pct." vervangen door de woorden "gelijk aan 10,7 pct.".
HOOFDSTUK II. - Wijzigingen inzake de inning van de roerende voorheffing op de dividenden.
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-f986c661bacc0905f34e1944 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 5. In artikel 182, § 2, van het KB/WIB 92, gewijzigd bij de koninklijke besluiten van 20 mei 1997, 20 juli 2000, 13 juli 2001 en 2 september 2005, worden de woorden "9.500 EUR" vervangen door de woorden "19.000 EUR".
HOOFDSTUK IV. - Inwerkingtreding.
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-e5b251a8fd65f1583262d7d6 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 6. De artikelen 1 en 2 zijn van toepassing op de vanaf 1 april 2007 betaalde of toegekende ploegen- en nachtpremies.
De artikelen 3 en 4 zijn van toepassing op dividenden die zijn toegekend of betaalbaar gesteld vanaf 1 januari 2007.
```

### kb-wib-92-amendment-royal-decree-2006-12-21 p-0a0bcc61f5d9fffcef298d25 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 5 is van toepassing met ingang van aanslagjaar 2007.
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-28ab7d1e7a3ed9bc34961445 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2007031230
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-5529ea169779d1b50c7bd178 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2007003134
12 MAART 2007. - Koninklijk besluit tot wijziging van het KB/WIB 92 inzake de vrijstelling van doorstorting van bedrijfsvoorheffing en houdende diverse bepalingen.
Bron: Financiën
Publicatie: 20 maart 2007
Nummer: 2007003134
bladzijde: 15070
Dossiernummer: 2007-03-12/30
Inwerkingtreding : 1 januari 2007
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-962f3a7457943a2a0c50ff54 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-ccf23802684a7be4c84a3ce2 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 5. In artikel 76, eerste lid, 2°, van hetzelfde besluit, laatst gewijzigd bij het koninklijk besluit van 11 december 2006, worden de volgende wijzigingen aangebracht :
1° in het punt a worden de woorden " wegens zijn aanwending voor bijkomend personeel voor wetenschappelijk onderzoek " geschrapt;
2° in het punt abis worden de woorden " wegens zijn aanwending voor personeel waarvoor de werkgever een stagebonus verkrijgt " geschrapt.
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-f5640e3b5b954946ba07bab9 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 6. In artikel 95.1 van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluit van 21 december 2006, worden de woorden " artikel 275.3, laatste lid, " vervangen door de woorden " artikel 275.3, § 1, laatste lid ".
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-ebcbf7daee0fc91b2655d305 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 7. Aan artikel 95.2 van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 11 en 21 december 2006, worden de volgende wijzigingen aangebracht :
1° in § 1, tweede lid, 3°, a tot d worden de woorden " artikel 275.3, " telkens vervangen door de woorden " 275.3, § 1, ";
2° § 1, tweede lid, 3°, e, wordt vervangen als volgt :
" e) de ondernemingen beoogd in artikel 275.3, § 1, derde lid, 3°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 275.3, § 2, vermeld diploma hebben. ";
3° in § 5 worden de woorden " artikel 275.3, " vervangen door de woorden " 275.3, § 1, ".
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-0e31bb750c40eb7d219a8603 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 9. Bijlage IIIter, III, f, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006, wordt vervangen als volgt :
" f) voor elke in artikel 95.2, § 1, tweede lid, 3°, e, bedoelde werknemer :
- het bewijs dat de betrokken werknemer, onderzoeker is die een diploma heeft als voorzien in artikel 275.3, § 2, 1° of 2°, WIB 92;
- het bewijs dat hij tewerkgesteld is in onderzoeks- en ontwikkelingsprogramma's; ".
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-a34c140b863be9b979d4692a (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 10. Dit besluit is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2007.
```

### kb-wib-92-amendment-royal-decree-2007-03-12 p-a16c453acb71f35502c13ad7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 11. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 12 maart 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### kb-wib-92-justel-amendments-table p-befc98b646563e75c06092e6 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 10-08-2009 gepubliceerd op 18-08-2009
Gewijzigd artikel :63.11bis
Koninklijk Besluit van 31-07-2009 gepubliceerd op 07-08-2009
Gewijzigde artikelen :
95.1; 95.2.N3bis; N3ter
Koninklijk Besluit van 12-07-2009 gepubliceerd op 17-07-2009
Gewijzigde artikelen :
63.11ter; N2bis
Koninklijk Besluit van 22-06-2009 gepubliceerd op 26-06-2009
Gewijzigd artikel :N3
Koninklijk Besluit van 15-06-2009 gepubliceerd op 22-06-2009
Gewijzigd artikel :73.4ter
Koninklijk Besluit van 12-06-2009 gepubliceerd op 18-06-2009
Gewijzigd artikel :63.14
Koninklijk Besluit van 10-06-2009 gepubliceerd op 18-06-2009
Gewijzigd artikel :207
Koninklijk Besluit van 13-05-2009 gepubliceerd op 02-06-2009
Gewijzigd artikel :N3quater
Koninklijk Besluit van 14-04-2009 gepubliceerd op 20-04-2009
Gewijzigde artikelen :
```

### kb-wib-92-justel-amendments-table p-e401684a9c285542754ef96e (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
87; N3
Koninklijk Besluit van 06-04-2009 gepubliceerd op 10-04-2009
Gewijzigd artikel :N3
Koninklijk Besluit van 03-02-2009 gepubliceerd op 10-02-2009
Gewijzigde artikelen :
18; N1
Koninklijk Besluit van 02-02-2009 gepubliceerd op 06-02-2009
Gewijzigd artikel :N3
Koninklijk Besluit van 27-01-2009 gepubliceerd op 03-02-2009
Gewijzigde artikelen :
19; 46; 57; 58; 63.3; 63.11; 63.12
Gewijzigde artikelen :
63.13; 63.15; 63.16; 95.1; 95.2
Gewijzigde artikelen :
204; 256; N2QUATER
Koninklijk Besluit van 20-01-2009 gepubliceerd op 26-01-2009
Gewijzigd artikel :N1
Koninklijk Besluit van 11-01-2009 gepubliceerd op 15-01-2009
Gewijzigde artikelen :
77/1; 77BIS
```

### kb-wib-92-justel-amendments-table p-f26c6b98433a2049b5c3c717 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 10-12-2008 gepubliceerd op 30-12-2008
Gewijzigd artikel :N3QUATER
Koninklijk Besluit van 07-12-2008 gepubliceerd op 22-12-2008
Gewijzigd artikel :2
Koninklijk Besluit van 07-12-2008 gepubliceerd op 12-12-2008
Gewijzigd artikel :35
Koninklijk Besluit van 05-12-2008 gepubliceerd op 09-12-2008
Gewijzigd artikel :N3
Koninklijk Besluit van 28-11-2008 gepubliceerd op 04-12-2008
Gewijzigd artikel :63.11BIS
Koninklijk Besluit van 09-09-2008 gepubliceerd op 15-09-2008
Gewijzigd artikel :N3
Koninklijk Besluit van 30-07-2008 gepubliceerd op 05-08-2008
Gewijzigd artikel :2
Wet van 16-07-2008 gepubliceerd op 30-07-2008
Gewijzigde artikelen :
3; 4; 5
Koninklijk Besluit van 18-06-2008 gepubliceerd op 23-06-2008
Gewijzigd artikel :N3
Koninklijk Besluit van 11-03-2008 gepubliceerd op 18-03-2008
```

### kb-wib-92-justel-amendments-table p-761866335f2046628da10f7a (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
18; N1
Koninklijk Besluit van 11-02-2010 gepubliceerd op 19-02-2010
Gewijzigd artikel :1
Koninklijk Besluit van 08-02-2010 gepubliceerd op 12-02-2010
Gewijzigd artikel :63.11
Koninklijk Besluit van 01-02-2010 gepubliceerd op 12-02-2010
Gewijzigde artikelen :
139; 142
Koninklijk Besluit van 10-01-2010 gepubliceerd op 15-01-2010
Gewijzigd artikel :N3
Koninklijk Besluit van 10-01-2010 gepubliceerd op 15-01-2010
Gewijzigde artikelen :
18; N1
Koninklijk Besluit van 03-12-2009 gepubliceerd op 11-12-2009
Gewijzigd artikel :N3
Koninklijk Besluit van 03-12-2009 gepubliceerd op 10-12-2009
Gewijzigd artikel :18
Koninklijk Besluit van 31-07-2009 gepubliceerd op 21-08-2009
Gewijzigde artikelen :
106; 107
```

### kb-wib-92-justel-amendments-table p-99689e13f11c81c85addf485 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 25-04-2014 gepubliceerd op 02-06-2014
Gewijzigd artikel :N3quater
Koninklijk Besluit van 19-05-2014 gepubliceerd op 26-05-2014
Gewijzigd artikel :1
Koninklijk Besluit van 25-04-2014 gepubliceerd op 14-05-2014
Gewijzigd artikel :46quater
Koninklijk Besluit van 25-04-2014 gepubliceerd op 14-05-2014
Gewijzigd artikel :46ter
Koninklijk Besluit van 04-04-2014 gepubliceerd op 14-04-2014
Gewijzigde artikelen :
144/2; 144/6
Koninklijk Besluit van 26-03-2014 gepubliceerd op 11-04-2014
Gewijzigd artikel :53
Koninklijk Besluit van 23-03-2014 gepubliceerd op 31-03-2014
Gewijzigde artikelen :
95.3; 95.4; N3ter
Koninklijk Besluit van 24-02-2014 gepubliceerd op 27-02-2014
Gewijzigd artikel :64
Koninklijk Besluit van 21-02-2014 gepubliceerd op 26-02-2014
Gewijzigd artikel :178
```

### kb-wib-92-justel-amendments-table p-e676f0a62fcc60558a32385b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 21-02-2014 gepubliceerd op 26-02-2014
Gewijzigde artikelen :
95.2; N3; N3bis
Koninklijk Besluit van 21-02-2014 gepubliceerd op 26-02-2014
Gewijzigde artikelen :
18; N1
Koninklijk Besluit van 07-02-2014 gepubliceerd op 14-02-2014
Gewijzigde artikelen :
127/1; 127/2
Koninklijk Besluit van 24-01-2014 gepubliceerd op 29-01-2014
Gewijzigd artikel :18
Besluit Vlaamse Regering van 20-12-2013 gepubliceerd op 31-12-2013
Gewijzigd artikel :OPHEFFING
Koninklijk Besluit van 26-12-2013 gepubliceerd op 31-12-2013
Gewijzigde artikelen :
56/1; 60
Koninklijk Besluit van 15-12-2013 gepubliceerd op 20-12-2013
Gewijzigd artikel :95.1
Koninklijk Besluit van 15-12-2013 gepubliceerd op 18-12-2013
Gewijzigd artikel :N3
```

### kb-wib-92-justel-amendments-table p-e85a396702bd87098fbaa91c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 07-11-2013 gepubliceerd op 14-11-2013
Gewijzigde artikelen :
164; 165
Koninklijk Besluit van 24-10-2013 gepubliceerd op 31-10-2013
Gewijzigd artikel :53
Koninklijk Besluit van 24-09-2013 gepubliceerd op 30-09-2013
Gewijzigd artikel :229/1-229/4
Koninklijk Besluit van 21-09-2013 gepubliceerd op 27-09-2013
Gewijzigd artikel :2
Koninklijk Besluit van 18-07-2013 gepubliceerd op 24-07-2013
Gewijzigd artikel :1
Koninklijk Besluit van 23-05-2013 gepubliceerd op 30-05-2013
Gewijzigd artikel :N3
Koninklijk Besluit van 30-04-2013 gepubliceerd op 08-05-2013
Gewijzigd artikel :106
Besluit Vlaamse Regering van 15-03-2013 gepubliceerd op 06-05-2013
Gewijzigde artikelen :
133; 139; 142; 145; 160; 164; 165
Koninklijk Besluit van 19-04-2013 gepubliceerd op 26-04-2013
Gewijzigde artikelen :
```

### kb-wib-92-justel-amendments-table p-75fb8dfb1fa47b521ee9486a (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
73.4quater/1; 73.4quater/2
Koninklijk Besluit van 11-09-2019 gepubliceerd op 25-09-2019
Gewijzigde artikelen :
136/1; 136/2
Koninklijk Besluit van 23-06-2019 gepubliceerd op 25-09-2019
Gewijzigde artikelen :
136/1; 136/2
Koninklijk Besluit van 05-09-2019 gepubliceerd op 17-09-2019
Gewijzigd artikel :19
Koninklijk Besluit van 29-08-2019 gepubliceerd op 16-09-2019
Gewijzigd artikel :N3
Koninklijk Besluit van 29-08-2019 gepubliceerd op 13-09-2019
Gewijzigde artikelen :
3; 12; 15; 16; 35; 53; 63.6; 73.4/2; 73.4septies; 73.7; 74; 87; 95.2; 101bis; 106; ; 107; 111bis; 117; 180; 220; N3. N3ter
Koninklijk Besluit van 29-07-2019 gepubliceerd op 26-08-2019
Gewijzigd artikel :182
Koninklijk Besluit van 16-07-2019 gepubliceerd op 29-07-2019
Gewijzigd artikel :63.18/17
Koninklijk Besluit van 28-06-2019 gepubliceerd op 12-07-2019
Gewijzigd artikel :63.18/18
```

### kb-wib-92-justel-amendments-table p-9349892d0c5273f648db08e7 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 03-07-2019 gepubliceerd op 12-07-2019
Gewijzigde artikelen :
53/2; 53/3; 86; 87; 92/1
Koninklijk Besluit van 28-06-2019 gepubliceerd op 08-07-2019
Gewijzigde artikelen :
2bis; 63.5; 63.12/1; 63.12/2; 63.12/3
Koninklijk Besluit van 13-06-2019 gepubliceerd op 04-07-2019
Gewijzigd artikel :46quater
Koninklijk Besluit van 06-06-2019 gepubliceerd op 19-06-2019
Gewijzigd artikel :N3
Koninklijk Besluit van 06-06-2019 gepubliceerd op 14-06-2019
Gewijzigd artikel :79/1-79/2
Wet van 02-05-2019 gepubliceerd op 15-05-2019
Gewijzigd artikel :951
Koninklijk Besluit van 02-05-2019 gepubliceerd op 14-05-2019
Gewijzigd artikel :63/18/16
Koninklijk Besluit van 02-05-2019 gepubliceerd op 13-05-2019
Gewijzigd artikel :63.1/1
Koninklijk Besluit van 28-04-2019 gepubliceerd op 09-05-2019
Gewijzigd artikel :204
```

### kb-wib-92-justel-amendments-table p-24e76ee6725a21f6e208f7d7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 13-04-2019 gepubliceerd op 09-05-2019
Gewijzigde artikelen :
90; 95.2; 95.5; 95.6; N3
Koninklijk Besluit van 28-04-2019 gepubliceerd op 09-05-2019
Gewijzigde artikelen :
123; 178/2; 206/1
Koninklijk Besluit van 22-04-2019 gepubliceerd op 07-05-2019
Gewijzigde artikelen :
1bis; 105; 107
Koninklijk Besluit van 13-04-2019 gepubliceerd op 03-05-2019
Gewijzigde artikelen :
95.2; N3bis; N3TER
Wet van 13-04-2019 gepubliceerd op 30-04-2019
Gewijzigde artikelen :
164-166; 211-219; 220-224
Koninklijk Besluit van 07-04-2019 gepubliceerd op 29-04-2019
Gewijzigde artikelen :
63.18/1; 63.18/5
Koninklijk Besluit van 03-04-2019 gepubliceerd op 19-04-2019
Gewijzigd artikel :1
```

### kb-wib-92-justel-amendments-table p-d690192518967edb3d9539f6 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 19-05-2022 gepubliceerd op 30-05-2022
Gewijzigde artikelen :
95.2; N3bis; N3ter
Koninklijk Besluit van 10-04-2022 gepubliceerd op 26-04-2022
Gewijzigd artikel :30
Koninklijk Besluit van 28-03-2022 gepubliceerd op 31-03-2022
Gewijzigd artikel :N3
Koninklijk Besluit van 23-03-2022 gepubliceerd op 31-03-2022
Gewijzigd artikel :N3
Koninklijk Besluit van 21-02-2022 gepubliceerd op 11-03-2022
Gewijzigd artikel :53
Koninklijk Besluit van 16-02-2022 gepubliceerd op 11-03-2022
Gewijzigde artikelen :
95²; IIIter
Koninklijk Besluit van 01-02-2022 gepubliceerd op 01-03-2022
Gewijzigde artikelen :
8; 9; 10; 63
Koninklijk Besluit van 01-02-2022 gepubliceerd op 21-02-2022
Gewijzigde artikelen :
53/2; 204
```

### kb-wib-92-justel-amendments-table p-c125e85f7d5511e372b7b872 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Koninklijk Besluit van 06-02-2022 gepubliceerd op 14-02-2022
Gewijzigde artikelen :
18; N1
Koninklijk Besluit van 23-12-2021 gepubliceerd op 31-12-2021
Gewijzigd artikel :N3
Wet van 27-12-2021 gepubliceerd op 31-12-2021
Gewijzigd artikel :95.1
Koninklijk Besluit van 23-12-2021 gepubliceerd op 31-12-2021
Gewijzigd artikel :63.18/3
Koninklijk Besluit van 23-12-2021 gepubliceerd op 30-12-2021
Gewijzigd artikel :53/3
Koninklijk Besluit van 17-12-2021 gepubliceerd op 28-12-2021
Gewijzigd artikel :N3
Koninklijk Besluit van 19-12-2021 gepubliceerd op 27-12-2021
Gewijzigd artikel :18
Koninklijk Besluit van 19-12-2021 gepubliceerd op 27-12-2021
Gewijzigd artikel :N3
Koninklijk Besluit van 17-12-2021 gepubliceerd op 24-12-2021
Gewijzigd artikel :N3bis
Koninklijk Besluit van 09-12-2021 gepubliceerd op 23-12-2021
```

### kb-wib-92-justel-amendments-table p-2a12733e0d5f25a9415c364c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Gewijzigd artikel :N3
Koninklijk Besluit van 12-12-2021 gepubliceerd op 21-12-2021
Gewijzigd artikel :133
Koninklijk Besluit van 07-12-2021 gepubliceerd op 13-12-2021
Gewijzigd artikel :18
Koninklijk Besluit van 29-09-2021 gepubliceerd op 01-10-2021
Gewijzigd artikel :N3
Koninklijk Besluit van 24-07-2021 gepubliceerd op 03-08-2021
Gewijzigd artikel :N3
Koninklijk Besluit van 18-07-2021 gepubliceerd op 23-07-2021
Gewijzigd artikel :1
Wet van 27-06-2021 gepubliceerd op 30-06-2021
Gewijzigd artikel :74-79
Koninklijk Besluit van 20-06-2021 gepubliceerd op 23-06-2021
Gewijzigd artikel :N3
Koninklijk Besluit van 07-06-2021 gepubliceerd op 17-06-2021
Gewijzigde artikelen :
73.4/9; 73.4/10; 73.4/11
Koninklijk Besluit van 02-05-2021 gepubliceerd op 07-05-2021
Gewijzigd artikel :63.18/18
```

### kb-wib-92-amendment-royal-decree-2009-01-27 p-784360f1e6a5e827adfc4b9e (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2009012730
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2009-01-27 p-d5564cdd0e6f1fb3eab3f73b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2009003049
27 JANUARI 2009. - Koninklijk besluit houdende wijziging van sommige bepalingen van het KB/WIB 92.
Bron: Financiën
Publicatie: 3 februari 2009
Nummer: 2009003049
bladzijde: 7627
Dossiernummer: 2009-01-27/30
Inwerkingtreding : 13 februari 2009
```

### kb-wib-92-amendment-royal-decree-2009-01-27 p-20cf1ee2b8a5ae8cbe5d8b88 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2009-01-27 p-8349e7ccef76bc4f31bae5d9 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 11. In de artikelen 63.15 en 63.16 van hetzelfde besluit, ingevoegd bij koninklijk besluit van 25 februari 2007 wordt het woord "privé-woningen" vervangen door het woord "woningen".
```

### kb-wib-92-amendment-royal-decree-2009-01-27 p-d1f630c8eeeacbd6f4a9d04d (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 12. In artikel 95.1, tweede lid, van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij de koninklijke besluiten van 21 december 2006, 12 maart 2007, 3 juni 2007 en 20 december 2007, worden de woorden "het Nationaal Fonds voor Wetenschappelijk Onderzoek en het Fonds voor Wetenschappelijk Onderzoek Vlaanderen," vervangen door de woorden "het Federaal Fonds voor Wetenschappelijk Onderzoek - het Fonds fédéral de la Recherche scientifique - FFWO/FFRS, het Fonds voor Wetenschappelijk Onderzoek-Vlaanderen - FWO en het Fonds de la Recherche scientifique - FNRS - FRS-FNRS".
```

### kb-wib-92-amendment-royal-decree-2009-01-27 p-e0dec10e324c5ee0f3d997a4 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 13. In artikel 95.2, § 1, tweede lid, van hetzelfde besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij de koninklijke besluiten van 11 december 2006, 21 december 2006 en 12 maart 2007, worden de volgende wijzigingen aangebracht:
a) in de bepaling onder 3°, a, worden de woorden "het Nationaal Fonds voor Wetenschappelijk Onderzoek en het Fonds voor Wetenschappelijk Onderzoek Vlaanderen," vervangen door de woorden "het Federaal Fonds voor Wetenschappelijk Onderzoek - het Fonds fédéral de la Recherche scientifique - FFWO/FFRS, het Fonds voor Wetenschappelijk Onderzoek-Vlaanderen - FWO en het Fonds de la Recherche scientifique - FNRS - FRS-FNRS".
b) in de bepaling onder 3°, e, wordt in de Franse tekst de woorden "des programmes de recherche ou de développement" vervangen door de woorden "des programmes de recherche et de développement".
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-89d03a8a800021245061b349 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2009073104
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-cb98186d7c1ead97d14ac893 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2009003292
31 JULI 2009. - Koninklijk besluit tot wijziging van het KB/WIB 92 op het stuk van de vrijstelling van doorstorting van bedrijfsvoorheffing
Bron: Financiën
Publicatie: 7 augustus 2009
Nummer: 2009003292
bladzijde: 52513
Dossiernummer: 2009-07-31/04
Inwerkingtreding : 17 augustus 2009
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-304e032e0a0ea1b908fcbf07 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-6fba318b7af19f482ee8f3f9 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-d1976c874f7b01da8b2d9251 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. In artikel 95.1 van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en gewijzigd bij de koninklijke besluiten van 21 december 2006, 12 maart 2007, 3 juni 2007, 20 december 2007 en 27 januari 2009, worden de volgende wijzigingen aangebracht :
1° het tweede lid wordt opgeheven;
2° het derde lid wordt opgeheven.
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-480168d92a0ce9bfadf8f3dc (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 95.2 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en gewijzigd bij de koninklijke besluiten van 11 december 2006, 21 december 2006, 12 maart 2007, 8 juni 2007 en 27 januari 2009, worden de volgende wijzigingen aangebracht :
A. in § 1 worden de volgende wijzigingen aangebracht :
1° het woord "wetboek" wordt telkens vervangen door het woord "Wetboek";
2° in het eerste lid, worden de woorden "het tweede lid" vervangen door de woorden "het derde lid";
3° tussen het eerste en het tweede lid wordt een lid ingevoegd, luidende :
"De in artikel 275.7 van het Wetboek van de inkomstenbelastingen 1992 beoogde werkgevers van werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector, die een deel van de vrijstelling van doorstorting van bedrijfsvoorheffing onmiddellijk moeten besteden aan de financiering van de Sociale Maribelfondsen, zijn er evenwel toe gehouden drie afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de §§ 2, 3 en 3bis vermelde onderscheid.";
4° in het tweede lid, 1°, dat het derde lid, 1°, wordt, worden de woorden "van het Wetboek van de inkomstenbelastingen 1992" vervangen door de woorden "van hetzelfde Wetboek";
5° in het tweede lid, 2°, dat het derde lid, 2°, wordt, worden de woorden "de koopvaardij, de bagger- en de sleepvaartsector" vervangen door de woorden "de koopvaardij-, de bagger- en de sleepvaartsector";
6° in het tweede lid, 6°, dat het derde lid, 6°, wordt, worden de woorden "beoogd in artikel 171, 1°, i en 4°, j, van dat Wetboek" opgeheven;
7° het tweede lid, 7°, dat het derde lid, 7°, wordt, wordt vervangen als volgt :
"7° de werkgevers beoogd in artikel 275.7 van hetzelfde Wetboek die bezoldigingen betalen of toekennen en die :
- ofwel onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- ofwel erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen;";
8° het tweede lid, 8°, dat het derde lid, 8°, wordt, wordt geschrapt;
B. in § 3 worden de volgende wijzigingen aangebracht :
1° de woorden "voor de in § 1, tweede lid," en het woord "wetboek" worden telkens respectievelijk vervangen door de woorden "voor de in § 1, derde lid," en door het woord "Wetboek";
2° in de Franse tekst van de bepaling opgenomen onder b, 2°, worden de woorden "muni d'une lettre de mer" vervangen door de woorden "pour lesquels une lettre de mer est produite";
3° in de bepaling opgenomen onder b, 3°, worden de woorden "3° tot 8° vervangen door de woorden "3° tot 6°";
4° de bepaling opgenomen onder b, wordt aangevuld als volgt :
"4° voor de schuldenaars bedoeld in § 1, derde lid, 7° :
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-b2b1a04a4e8f8b7c877f18d4 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 2, B, 6°, a, en 7° heeft uitwerking met ingang van 1 juli 2008.
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-9e3fff57ecf47f1a6bfe2c8b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1, 1°, en artikel 2, B, 6°, b, hebben uitwerking met ingang van 1 januari 2009.
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-84d8492b3cf133e0f92a2c81 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1, 2°, artikel 2, A, 2° tot 4°, B, 1°, 8°, 10°, b, en C, 1°, en artikel 4, 1° en 4°, hebben uitwerking met ingang van 1 juni 2009.
```

### kb-wib-92-amendment-royal-decree-2009-07-31 p-9a2682b40731cf875f5c93da (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 2, B, 10°, c, en C, 2°, treedt in werking op 1 januari 2010.
```

### kb-wib-92-amendment-royal-decree-2013-12-15 p-8fb4a7ae03c4a5379f72d552 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2013121501
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2013-12-15 p-4763b365fb558cb0da1958e2 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2013003416
15 DECEMBER 2013. - Koninklijk besluit tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing (NOTA : Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2014-05-15/02, art. 54)
Bron: Financiën
Publicatie: 18 december 2013
Nummer: 2013003416
bladzijde: 99254
Dossiernummer: 2013-12-15/01
Inwerkingtreding : 1 januari 2014
Deze tekst wijzigt de volgende tekst:
2012A03367
```

### kb-wib-92-amendment-royal-decree-2013-12-15 p-e8ecace01317732f1a15d249 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2013-12-15 p-8e163917917a9b019ec42988 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### kb-wib-92-amendment-royal-decree-2013-12-15 p-0897c7cefd32fbd04dde4cbc (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. Bijlage III van het KB/WIB 92, vervangen bij het koninklijk besluit van 11 december 2012 en gewijzigd bij de koninklijke besluiten van 4 maart 2013 en 23 mei 2013, wordt vervangen door de bijlage van dit besluit.
```

### kb-wib-92-amendment-royal-decree-2013-12-15 p-a254ba360536125c67365536 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. Dit besluit is van toepassing op de vanaf 1 januari 2014 betaalde of toegekende inkomsten.
```

### various-tax-provisions-act-2019-05-02 p-7460d3ece6238f60c905f806 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2019050210
Naar boven
Naar boven
```

### various-tax-provisions-act-2019-05-02 p-d129f24acb3f24d0fe739ce5 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2019012436
2 MEI 2019. - Wet houdende diverse fiscale bepalingen 2019-I(NOTA : Raadpleging van vroegere versies vanaf 15-05-2019 en tekstbijwerking tot 30-06-2021)
Bron: Financiën
Publicatie: 15 mei 2019
Nummer: 2019012436
bladzijde: 46579
Dossiernummer: 2019-05-02/10
Inwerkingtreding : 25 mei 2019
Deze tekst heeft de volgende teksten gewijzigd:
2017014414 1936033102 1969070305
1 gearchiveerde versie
3 uitvoeringbesluiten
```

### various-tax-provisions-act-2019-05-02 p-bf9322b8d0a05b9bdf47399f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
TITEL 1. - ALGEMENE BEPALING
```

### various-tax-provisions-act-2019-05-02 p-56e5a75e53f9542cf971052a (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 46. In artikel 84, c, 5°, van dezelfde wet, vervangen bij de wet van 30 juli 2018, worden de woorden ",zoals het bestond voor het is opgeheven bij artikel 31, 2°, van de wet van 25 december 2017 tot hervorming van de vennootschapsbelasting," opgeheven.
```

### various-tax-provisions-act-2019-05-02 p-27c8916ac20dee3dbaaed549 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 47. In artikel 86, B2, van dezelfde wet, gewijzigd bij de wetten van 30 juli 2018 en 11 februari 2019, worden de woorden "5, 2°, 6, 2°, " en de woorden "31, 2°, " opgeheven.
TITEL 8. - OPHEFFING VAN EEN BIJ WET BEKRACHTIGDE BEPALING IN HET KB/WIB 92
```

### various-tax-provisions-act-2019-05-02 p-4b22df216c10b14af68241b3 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 48.[1 In artikel 95', KB/WIB 92]1 wordt het derde lid, ingevoegd bij het koninklijk besluit van 15 december 2013 en bekrachtigd bij de programmawet van 19 december 2014, opgeheven.
----------
(1)<W 2021-06-27/02, art. 11, 002; Inwerkingtreding : 10-07-2021>
```

### various-tax-provisions-act-2019-05-02 p-8fb217376051adab7e16c6de (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 49. De Koning kan artikel 952, § 3, c, 7° en 9°, van het KB/WIB 92 zoals gewijzigd bij het koninklijk besluit van 21 februari 2014 tot wijziging van het KB/WIB 92 op het stuk van de bedrijfsvoorheffing, dat met uitwerking op de datum van zijn inwerkingtreding werd bekrachtigd bij de wet van 19 december 2014, evenals de onderdelen 51, 52, 53 en 54 van de bijlage IIIbis bij het KB/WIB 92, ingevoegd bij het voormelde besluit van 21 februari 2014, wijzigen. Deze wijzigingen kunnen uitwerking hebben vanaf een datum voorafgaand aan de inwerkingtreding van deze bepaling.
TITEL 9. - BTW-VRIJSTELLING MET BETREKKING TOT DIPLOMATIEK EN CONSULAIR PERSONEEL
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-5641dc07f98f2b29c4951b0b (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2013121508
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-49c4a3e44e1a56a5f4626314 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2013003421
15 DECEMBER 2013. - Koninklijk besluit tot wijziging van het KB/WIB 92 inzake de vrijstelling van doorstorting van bedrijfsvoorheffing in toepassing van artikel 2757, vierde lid, van het Wetboek van de inkomstenbelastingen 1992 (NOTA : bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2014-12-19/07, art. 63, 1°)
Bron: Financiën
Publicatie: 20 december 2013
Nummer: 2013003421
bladzijde: 101282
Dossiernummer: 2013-12-15/08
Inwerkingtreding : 1 januari 2014
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-9f6d88cfc18e27fd3d4be745 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-d36c9ee5ee80d9d50bb73c53 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-051f55f879736a7d941eebdc (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. Artikel 951 van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 28 augustus 2006 en gewijzigd bij de koninklijke besluiten van 21 december 2006, 12 maart 2007, 3 juni 2007, 8 juni 2007, 20 december 2007, 27 januari 2009 en 31 juli 2009, wordt aangevuld met een lid, luidende :
"In uitvoering van artikel 2757, vierde lid, van hetzelfde Wetboek wordt het in artikel 2757, derde lid, van hetzelfde Wetboek bedoelde percentage van niet te storten bedrijfsvoorheffing gebracht op 1,12 pct. voor deze werkgevers.".
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-2de193728b59a63ce0cbedde (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2014.
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-69d2120bf66c50dbdc5aea26 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. De minister die bevoegd is voor Financiën, is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 december 2013.
FILIP
Van Koningswege :
De Minister van Financiën,
K. GEENS
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-0cb9f9b17e19f2dd95ae11ab (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het Wetboek van de inkomstenbelastingen 1992, artikel 2757, vierde lid, ingevoegd bij de wet van 30 juli 2013;
Gelet op het KB/WIB 92;
Gelet op het advies van de Inspecteur van Financiën gegeven op 12 november 2013;
Gelet op de akkoordbevinding van de Minister van Begroting, gegeven op 20 november 2013;
Gelet op het verzoek om spoedbehandeling gemotiveerd door de omstandigheid :
- dat de bepalingen van dit ontwerp uitvoering geeft aan de beslissingen genomen in het kader van de Begrotingscontrole 2013, de Begroting 2014 en het Relanceplan;
- dat de uitvoering van deze begrotingsmaatregel vanaf 1 januari 2014 dient van kracht te worden;
- dat met het oog op het tijdig kunnen toepassen van het voorgestelde percentage in de aangiften van de bedrijfsvoorheffing voor de maand januari 2014, de belastingplichtigen zo snel mogelijk dienen ingelicht te worden;
- dat tevens rechtszekerheid over de effectieve toepassing van het bepaalde tarief dient gegeven te kunnen worden door een publicatie in het Belgisch Staatsblad voor 31 december 2013;
- dat het overleg met en de informatie naar de organisaties betrokken bij het stelsel van de bedrijfsvoorheffing nog dit jaar en zo spoedig mogelijk na de publicatie dient opgestart te worden;
- dat dit besluit dus dringend moet worden getroffen;
Gelet op advies nr. 54.591/3 van de Raad van State, gegeven op 2 december 2013, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Financiën en op het advies van de in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-0af2d68189765ef562fd078b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Wijziging(en)
Wet van 19-12-2014 gepubliceerd op 29-12-2014
Gewijzigd artikel :BEVESTIGING
```

### kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7 p-b8b0b9cb2c7718687cc7de22 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2013/12/15/2013003421/justel Link kopiëren
Beeld van de officiële publicatie
```

### construction-works-act-1960 p-676237caa4f6d0aa10833fab (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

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
Dossiernummer : 1960040601
Naar boven
Naar boven
```

### construction-works-act-1960 p-65c89598b89d2464a4f3e90a (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Titel
1960040602
6 APRIL 1960. - Wet betreffende de uitvoering van bouwwerken. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Publicatie: 7 mei 1960
Nummer: 1960040602
bladzijde: 3394
Dossiernummer: 1960-04-06/01
Inwerkingtreding : 17 mei 1960
Erratum :Publicatie van 25 mei 1960, nummer 1960040603, ERRATUM
4 gearchiveerde versies
3 uitvoeringbesluiten
```

### construction-works-act-1960 p-fee80bd5b667f5d08508ac73 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Inhoudstafel
```

### construction-works-act-1960 p-1cf998ca07adf6d29e91b4d9 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Tekst
```

### construction-works-act-1960 p-429078831b051d27fa3e9ae8 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Artikel 1. Deze wet is van toepassing op de hierna opgesomde werken :
1° De grondwerken, daaronder begrepen de werken voor het boren, diepboren, uitgraven van putten en draineren;
2° De funderingswerken, daaronder begrepen heipalen, paalplanken en werken tot versteviging van de grond door alle stelsels;
3° De werken aan wegen, fietspaden, voeging van bestrating en aanlegging van verkeerssignalen;
4° De metsel- en betonwerken, daaronder begrepen het metselen van ketels, nijverheidsovens en ander dergelijke werken, het aanleggen van riolen en bouwen van fabrieksschoorstenen en het plaatsen van geprefabriceerde elementen;
5° De slopings- en effeningswerken;
6° De werken voor het bestrijken met asfalt en aardpek;
7° De tegel- en mozaïekvloering en alle andere werken voor muur- en grondbedekking, hout uitgezonderd;
8° Het stukadoors- en pleisterwerk;
9° Het voegwerk;
10° Het stuc- en staffwerk;
11° De thermische en acoustische isoleringswerken;
12° De werken voor het bedekken van gebouwen;
13° De timmerwerken, uitgezonderd het monteren van metalen gebinten;
14° De glazenmakerij, het plaatsen van spiegels en van gebrande glasramen;
15° Het schilder-, decoratie- en behangerswerk;
16° De marmerbewerking, voor zover zij niet ressorteert onder het Nationaal Paritair Comité van de groefbedrijven en voor zover het geen bewerkingen in groeven en fabrieken geldt;
17° De werken voor het aanleggen van verwarming, verluchting en luchtverversing;
18° De werken voor sanitaire inrichtingen, de inrichtingen voor waterzuivering inbegrepen;
19° De werken voor het plaatsen van stellingen;
```

### construction-works-act-1960 p-2c69dabf6c1f15420fa59e66 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
(20° De werken voor het aanleggen, inplanten en onderhouden van wegbermen, speel- en sportpleinen, vliegpleinen, parken en tuinen;) <KBN5 23-10-1978, art. 19.>
21° De werken voor het aanleggen van allerlei ondergrondse leidingen en inzonderheid van watervoorziening, elektrische kabels, enz.;
22° Het plaatsen van alle houten voorwerpen;
23° De werken voor het houwen van steen, uitgenomen die welke onder de bevoegdheid van het Nationaal Paritair Comité van de groefbedrijven vallen;
24° De werken voor het aanleggen en herstellen van elektrische leidingen en installaties in het bouwbedrijf.(25° De metaalbouwwerken in het bouwbedrijf.) <KBN5 23-10-1978, art. 20.>
```

### construction-works-act-1960 p-4a521767c701965a47644925 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 2. Op voorstel of na advies van de Centrale Raad voor het bedrijfsleven van het Nationaal Paritair Comité van het bouwbedrijf en van de Bedrijfsraad van het bouwbedrijf, kan de Koning sommige werken van de in artikel 1 vermelde lijst weglaten of die lijst aanvullen met andere werken die onder de bevoegdheid van het Nationaal Paritair Comité van het bouwbedrijf vallen.
Het besluit moet met redenen omkleed zijn, wanneer van die voorstellen of adviezen afgeweken wordt.
De geraadpleegde organismen beschikken over een termijn van twee maanden om hun advies uit te brengen. Na het verstrijken van die termijn, is het advies niet meer vereist.
```

### construction-works-royal-decree-1960-05-30 p-2d45b8b46753ec4f7c5cbf22 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Tekst
```

### construction-works-royal-decree-1960-05-30 p-7f5d2994b4b36454c4b1b754 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Artikel 1. De gelegenheidswerken van huishoudelijke aard bedoeld in artikel 3, 3°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden.
```

### construction-works-royal-decree-1960-05-30 p-9c57da9b23a6f8e43487692d (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73, lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Artikel 1bis.
<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>
```

### fps-employment-posting-sheet-pc124-en p-e5dea6e057fdb7de714848e5 (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Latest modification: 13/10/2026
Joint Committee for construction (JC 124)
This information sheet lists the wages and other terms of employment as concluded by collective labour
agreement (CLA) in the joint committee and must therefore be paid at least as remuneration to workers
employed in Belgium according to the position performed, as the terms and conditions of employment
apply to them.
These wages and other provisions also apply to posted workers, when this CLA has been declared
binding by Royal Decree. The provisions of such a CLA come into force 10 days after publication of the
Royal Decree in the Belgian Official Gazette, with retroactive effect (up to a maximum of one year before
publication in the Belgian Official Gazette).
You can check whether the CLA has been declared binding and when (date of publication) by
consulting the CLA in the Belgian Official Gazette or by checking the relevant information on the
website of the FPS Employment Labour and Social Dialogue in the section CLA search ("CAO zoeken"
in Dutch or Recherche CCT in French )
With this wage data, this document meets the conditions for information in accordance with the
Directive (EU) 2020/1057 of the European Parliament and of the Council of 15 July 2020 laying down
specific rules with respect to Directive 96/71/EC and Directive 2014/67/EU for posting drivers in the
road transport sector and amending Directive 2006/22/EC as regards enforcement requirements and
Regulation (EU) No 1024/2012.
This sheet is regularly updated. Posted workers and their employers are advised to consult the sheets
```

### fps-employment-posting-sheet-pc124-en p-05aefb71ec58ed02c94b975c (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
regularly during the period of posting. The date of the last update is indicated in the top right-hand
corner.
The information given concerns complex matters. The FPS Employment, Labour and Social Dialogue
cannot be held responsible for any imperfections. Corrections, adaptations and suggestions are
always welcome at the following address: rct@emploi.belgique.be
More general information about posting can be found on our website section Posting
JC 124 1
Latest modification: 13/10/2026
Contents
1 Scope of application .............................................................................................................. 4
2 Remuneration ........................................................................................................................ 7
2.1 Wage scale (gross) ........................................................................................................................... 7
2.1.1 Adults ............................................................................................................................................. 7
2.1.2 Job classification .......................................................................................................................... 8
2.1.3 Assessment of professional competence ................................................................................. 11
2.1.4 Lower managerial staff ............................................................................................................... 11
2.1.5 Validity ......................................................................................................................................... 11
2.2 Bonuses/Allocations ...................................................................................................................... 11
2.2.1 Fidelity stamps ............................................................................................................................ 11
2.2.2 Seniority bonus ............................................................................................................................ 14
```

### fps-employment-posting-sheet-pc124-fr p-dd61114ab1988eb647552089 (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Dernière adaptation: 13/10/2026
Commission paritaire de la construction (CP 124)
Dans cette fiche d'information, les salaires et autres conditions de travail sont mentionnés tels qu'ils
ont été fixés par une convention collective de travail (CCT) dans la commission paritaire et doivent
donc être payés au minimum aux travailleurs employés en Belgique, conformément à la fonction
exercée et aux conditions de travail qui leur sont applicables.
Ces salaires et autres dispositions s'appliquent également aux travailleurs détachés, lorsque cette
CCT a été déclarée rendue obligatoire par arrêté royal. Les dispositions d'une telle CCT entrent en
vigueur 10 jours après la publication de l'arrêté royal au Moniteur belge, avec effet rétroactif (jusqu'à
un maximum d'un an avant la publication au Moniteur belge).
Vous pouvez vérifier si la CCT a été déclarée rendue obligatoire et quand (date de publication) en
consultant la CCT au Moniteur belge ou en vérifiant les informations pertinentes sur le site internet du
SPF ETCS – rubrique Recherche CCT
Avec ces données salariales, ce document remplit les conditions d’information conformément à la
Directive (UE) 2020/1057 du Parlement européen et du Conseil du 15 juillet 2020 établissant des
règles spécifiques en ce qui concerne la directive 96/71/CE et la directive 2014/67/UE pour le
détachement de conducteurs dans le secteur du transport routier et modifiant la directive 2006/22/CE
quant aux exigences en matière de contrôle et le règlement (UE) no 1024/2012.
Cette fiche est régulièrement mise à jour. Il est recommandé aux travailleurs détachés et à leurs
employeurs de consulter régulièrement les fiches pendant la durée du détachement. La date de la
```

### fps-employment-posting-sheet-pc124-fr p-c1449039ae2819a1b117a7c8 (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
dernière mise à jour est indiquée en haut à droite.
Les informations données concernent des matières complexes. Le SPF Emploi, Travail et
Concertation sociale ne peut pas être rendu responsable pour d'éventuelles imperfections. Toutes
corrections, adaptations et suggestions sont toujours les bienvenues à l'adresse suivante :
rct@emploi.belgique.be
Vous trouverez plus d’informations générales sur le détachement dans la section Detachement de
notre site Web
CP 124 1
Dernière adaptation: 13/10/2026
Table des matières
1 Champ de compétence .......................................................................................................... 4
2 Rémunération ........................................................................................................................ 7
2.1 Barème salarial (brut) ............................................................................................................ 7
2.1.1 Majeurs .......................................................................................................................................... 7
2.1.2 Classification des fonctions ......................................................................................................... 8
2.1.3 Appréciation du degré de qualification ...................................................................................... 11
2.1.4 Personnel subalterne de maîtrise .............................................................................................. 11
2.1.5 Durée de validité .......................................................................................................................... 11
2.2 Primes/Indemnités .............................................................................................................. 12
2.2.1 Timbres fidélité ........................................................................................................................... 12
```

### fps-employment-posting-sheet-pc124-fr p-42bfffb6c627a48ed5c92ca3 (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
2.2.2 Prime d'ancienneté...................................................................................................................... 15
2.2.3 Travail en équipes successives.................................................................................................. 15
2.2.4 Prestations en dehors des limites journalières normales ........................................................ 16
2.2.5 Heures supplémentaires et travail du samedi ........................................................................... 16
2.2.6 Intempéries .................................................................................................................................. 17
2.2.7 Suppléments pour travaux spéciaux .......................................................................................... 18
2.2.8 Indemnités spécifiques dans les entreprises qui produisent et/ou fournissent du béton prêt
à l’emploi ............................................................................................................................................... 23
2.2.9 Supplément de salaire pour des travaux dans l'enceinte des entreprises pétrochimiques en
activité ................................................................................................................................................... 24
3 Remboursement des dépenses de Voyage, de Logement et de Nourriture .......................... 24
3.1 Nourriture et logement ........................................................................................................ 25
3.1.1 Logement et nourriture ............................................................................................................... 25
3.1.2 Durée de validité .......................................................................................................................... 25
3.2 Frais de déplacement .......................................................................................................... 26
4 Durée du travail ................................................................................................................... 28
4.1 Durée du travail ................................................................................................................... 28
4.2 10 Jours fériés légaux ......................................................................................................... 29
4.3 20 Jours de vacances légaux .............................................................................................. 29
4.4 Organisation du temps de travail ......................................................................................... 30
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (context by lk-80abac44-1556-497d-8a44-b0268160292a)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### fps-employment-posting-sheet-pc124-en p-e5eb778782f9f6537dd20f24 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 4: Belong to the category I:
• the workers responsible for the implementation of very simple work, such as cleaning-up the
construction site, cleaning the buildings and of the site hut, as well as activities for which no
specialization is required, such as for moving equipment and materials;
• the workers who begin their working life without having obtained a construction diploma after
full-time education, as well as those who have completed training successfully within the
framework of an industrial apprenticeship or an alternating work-linked training. For these
workers, the employer shall assess and report after nine months, the degree of
professionalism and increase, in case of positive evaluation, the wage to at least those of
Class I A.
2.1.2.3 Category I A
```

### fps-employment-posting-sheet-pc124-en p-96761786145ddd590996d53a (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 5. Belong to the category I A:
• the blue collar workers referred to in Article 4, who demonstrate in the opinion of the employer
more than average ability;
• the blue collar workers who begin their working life and who have obtained a construction
diploma at the end of their full time education. After 6 months their wage amounts minimum
to that of the category II. Within a period of maximum 24 months from the recruitment, they
pass over to the category II A (same employer).The period of 24 months may be reduced by
the employer if the blue collar worker deserves so in his opinion.
JC 124 8
Latest modification: 13/10/2026
• The blue collar workers recruited after completion of an "individuele beroepsopleiding"
(vocational training - IBO via VDAB), a "formation professionnelle individuelle en entreprise"
(individual vocational training in companies - FPle via Bruxelles Formation) and a "Plan
Formation-Insertion" (PFI via FOREM) or an “Individuelle Berufsausbildung im Unternehmen”
(IBU via ADG).
After six months their wage amounts minimum to that of the category II. Within a maximum period of
24 months from recruitment, they shall move to category II A (same employer). At the discretion of the
employer, the period of 24 months can be reduced.
2.1.2.4 Category II
```

### fps-employment-posting-sheet-pc124-en p-3a6513328c3023e00887e720 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 6. The category II includes blue collar workers who are not completely familiar with one of
professions listed in the Articles 8 and 9.
Also belong to this category: the blue collar workers who demonstrate a certain degree of ability in the
performance of their ordinary work.
Category II workers perform the following functions in particular:
• General construction work: Refractory bricklayer's assistant; bricklayer's assistant; miner's
assistant; plasterer's assistant; ordinary concreter; paving tamper; sandblaster; wrecker; sealer
behind the tamper (road works); gasworker; tarmacker; box leveler and preparer (road works);
ordinary concrete polisher; mastic asphalt preparer; concrete mixer operator; marble polisher;
rail installer; navvy;
• Working in compressed air: Bolt fixer; lead maker; cement projector;
• Demolition and/or removal of asbestos or materials containing asbestos: workers who use
specific protective gear and are exposed to asbestos.
Their salary is increased to at least that of category II A provided they have obtained the person's
certificate after a basic training of 32 hours and after 2 positive evaluations with the same employer (a
first evaluation 6 months after the training, a second 1 year after the training). After a positive
evaluation, they move to category III after 2 years. The evaluation must be carried out according to the
criteria for a positive evaluation defined in the standard evaluation form drawn up by Constructiv, the
welfare fund established for the construction sector.
New entrants who, within one year of employment, have not been enrolled in a training course to
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-318f15c2c591bb2944aeaac9 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 9. De arbeiders en arbeidsters die in uitvoering van deze Art. 9. Les ouvriers et ouvrières qui perçoivent du chômage avec
collectieve arbeidsovereenkomst een bedrijfstoeslag ontvangen, moeten complément d’entreprise doivent être remplacés dans l’entreprise par
in de onderneming bij voorkeur vervangen worden door werknemers des travailleurs provenant de préférence des ″groupes à risque″ comme
uit de risicogroepen, zoals voorzien in de wet van 29 december 1990 prévu dans la loi du 29 décembre 1990 portant des dispositions sociales,
houdende sociale bepalingen, hoofdstuk XI : ″Bepalingen betreffende chapitre XI : ″Dispositions concernant l’accord interprofessionnel″.
het interprofessioneel akkoord″.
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-95cd9b9b689649b799717308 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 10. De arbeid(st)ers kunnen in toepassing van artikel 22, § 3 van Art. 10. En application de l’article 22, § 3 de l’arrêté royal du
het koninklijk besluit tot regeling van het stelsel van werkloosheid met 3 mai 2007 fixant le régime de chômage avec complément d’entreprise,
bedrijfstoeslag van 3 mei 2007 op hun vraag vrijgesteld worden van de les ouvriers(ères) peuvent être dispensé(e)s à leur demande de
verplichting aangepast beschikbaar te zijn. l’obligation de disponibilité adaptée.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 juin 2020.
22 juni 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/202345] [2020/202345]
22 JUNI 2020. — Koninklijk besluit waarbij algemeen verbindend 22 JUIN 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 9 janvier 2020, conclue au sein de la
9 januari 2020, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-b10caa8321cf65c9dc05d677 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-c6c651850356167400f464b5 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
57006 BELGISCH STAATSBLAD — 03.08.2020 — MONITEUR BELGE
Buiten de gevallen, bedoeld in de voornoemde collectieve arbeids- Hormis les cas visés dans la convention collective de travail no 17
overeenkomst nr. 17, zoals in geval van het opnemen van een activiteit précitée, tels que la reprise d’une activité ou du travail pour le compte
bij of het werken voor rekening van de werkgever die de persoon in de l’employeur qui a licencié la personne en chômage avec complément
werkloosheid met bedrijfstoeslag heeft ontslagen, is er geen aanvul- d’entreprise, aucune indemnité complémentaire n’est due, sachant que
lende vergoeding verschuldigd, wetende dat deze als loon zou celle-ci serait considérée en tant que salaire et ne serait donc pas
beschouwd worden, gelet op artikel 124, § 6 van de wet van considérée comme un complément à une allocation sociale, vu l’article
27 december 2006 houdende diverse bepalingen (I), en dus niet zou 124, § 6 de la loi du 27 décembre 2006 portant des dispositions diverses
beschouwd worden als een aanvulling bij een sociale uitkering. (I).
Zowel de persoon in werkloosheid met bedrijfstoeslag als de Par conséquent, aussi bien la personne en chômage avec complément
werkgever zijn er derhalve toe gehouden dergelijke bijzondere gevallen d’entreprise que l’employeur sont tenus de signaler immédiatement de
van werkhervatting onmiddellijk te melden aan het ″Gemeenschappe- tels cas particuliers de reprise du travail au ″Fonds commun de
lijk Fonds van de textielverzorging″. Zij zijn tevens aansprakelijk voor l’entretien du textile″. Ils sont d’ailleurs responsables des conséquences
de gevolgen van enige nalatigheid op dit stuk. de toute négligence à ce sujet.
De persoon in werkloosheid met bedrijfstoeslag is ertoe gehouden La personne en chômage avec complément d’entreprise est tenue de
elke tussenkomende wijziging in zijn situatie onmiddellijk mee te delen communiquer immédiatement tout changement intervenu dans sa
aan het ″Gemeenschappelijk Fonds van de textielverzorging″. situation au ″Fonds commun de l’entretien du textile″.
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-f7faffa0818c72c16c5b05ed (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 9 januari 2020, du 9 janvier 2020, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-0178bdc94528152dbf02c0da (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 22 juni 2020. Donné à Bruxelles, le 22 juin 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
BELGISCH STAATSBLAD — 03.08.2020 — MONITEUR BELGE 57007
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 9 januari 2020 Convention collective de travail du 9 janvier 2020
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscatego-rieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le
3 maart 2020 onder het nummer 157427/CO/124) 3 mars 2020 sous le numéro 157427/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-3ec6d27e945fa42b04d9c14e (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-7f56deffafe90406ae35edb6 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 3. In artikel 5 (categorie IA) van de voormelde collectieve Art. 3. Dans l’article 5 (catégorie IA) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, zoals aangevuld door de travail précitée du 12 juin 2014, complétée par la convention collective
voormelde collectieve arbeidsovereenkomst van 30 september 2019, de travail précitée du 30 septembre 2019, le dernier tiret est remplacé
wordt het laatste streepje vervangen door de volgende bepaling : par la disposition suivante :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé un ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation), duelle en entreprise″ (FPIe via Bruxelles Formation), un ″Plan Formation-
een ″Plan Formation-Insertion″ (PFI via FOREM) en een ″Individuelle Insertion″ (PFI via le FOREM) et un ″Individuelle Berufsausbilding im
Berufsausbilding im Unternehmen″ (IBU via ADG). Na 6 maanden Unternehmen″ (IBU via le ADG). Après 6 mois, leur salaire s’élève à au
bedraagt hun loon minimaal dat van categorie II. Binnen een periode moins celui de la catégorie II. Dans une période de maximum 24 mois
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar à compter de l’embauche, ils passent à la catégorie IIA (même
categorie IIA (zelfde werkgever). Naar het oordeel van de werkgever employeur). Cette période de 24 mois peut être réduite à l’appréciation
kan de periode van 24 maanden verminderd worden.″. de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-f966896ab3450af27f52254d (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. Cette convention collective de travail entre en vigueur le
1 september 2019. 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 juin 2020.
22 juni 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/202322] [2020/202322]
22 JUNI 2020. — Koninklijk besluit waarbij algemeen verbindend 22 JUIN 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 12 decem- collective de travail du 12 décembre 2019, conclue au sein de la
ber 2019, gesloten in het Paritair Comité voor de zeevisserij, Commission paritaire de la pêche maritime, relative à la concréti-
betreffende de invulling van de loonnorm 2019-2020 voor de sation de la norme salariale 2019-2020 pour les marins pêcheurs (1)
zeevissers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-2aaae3f22063c3e25ab8f03e (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-b80b0175dcfeb138466ecbfc (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124). Elle
gen. Zij vult de wijzigende bepaling aan, ingevoegd bij de collectieve complète la disposition modificative, insérée par la convention collec-
arbeidsovereenkomst van 30 september 2019 (registratienum- tive de travail du 30 septembre 2019 (numéro d’enregistre-
mer : 155214/CO/124), met de regeling van individuele beroepsoplei- ment : 155214/CO/124), par le régime de formation professionnelle
ding van toepassing voor de Duitstalige Gemeenschap. individuelle applicable pour la Communauté germanophone.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3dfae0d117c38193d269bd3f (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 4. Catégorie I. Art. 4. Categorie I.
Appartiennent à la catégorie I : Tot de categorie I behoren :
- les ouvriers qui sont chargés de l’exécution de travaux très simples, - de arbeiders die instaan voor de uitvoering van zeer eenvoudige
tels que le déblai du chantier, le nettoyage des bâtiments et des werken, zoals de opruiming van de bouwplaats, het reinigen van de
baraques, ainsi que de l’exécution de travaux ne nécessitant aucune gebouwen en van de keet, alsmede de uitvoering van werken waarvoor
spécialisation, tels que la manutention du matériel et des matériaux; geen enkele specialisatie vereist is, zoals voor het verplaatsen van
materieel en materialen;
- les ouvriers qui entament leur carrière professionnelle et qui ne - de arbeiders die hun beroepsloopbaan beginnen en die geen
disposent pas d’un diplôme construction après avoir suivi l’enseigne- bouwdiploma na voltijds onderwijs hebben behaald, alsook diegenen
ment à temps plein, ainsi que ceux qui ont suivi avec fruit une die een opleiding gevolgd hebben met vrucht in het kader van het
formation dans le cadre de l’apprentissage industriel et l’apprentissage industrieel leerlingenwezen en de alternerende bouwopleiding. Voor
construction. Après 9 mois tout au plus, l’employeur évalue le degré de deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad
compétence professionnelle qu’ont atteint ces ouvriers et augmente leur van beroepsbekwaamheid en verhoogt, in geval van gunstige evaluatie,
salaire dans le cas d’une évaluation positive, jusqu’au moins celui de la het loon tot minimaal dat van categorie I A.
catégorie I A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 5. Catégorie I A. Art. 5. Categorie I A.
Appartiennent à la catégorie I A : Tot de categorie I A behoren :
- les ouvriers visés à l’article 4 qui selon l’appréciation de l’employeur - de arbeiders bedoeld in artikel 4 die naar het oordeel van de
ont une aptitude supérieure à la moyenne; werkgever blijk geven van een meer dan gemiddelde bekwaamheid;
- les ouvriers qui entament leur carrière professionnelle et qui ont - de arbeiders die hun beroepsloopbaan beginnen en die een
décroché un diplôme construction après avoir suivi l’enseignement à bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden
temps plein. Après 6 mois, leur salaire s’élève à au moins celui de la bedraagt hun loon minimaal dat van categorie II. Binnen een periode
catégorie II. Dans une période de maximum 24 mois à compter de van maximum 24 maanden vanaf de aanwerving, gaan zij over naar
l’embauche, ils passent à la catégorie II A (même employeur). Cette categorie II A (zelfde werkgever). Naar het oordeel van de werkgever
période de 24 mois peut être réduite à l’appréciation de l’employeur. kan de periode van 24 maanden verminderd worden.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7947a0d752725f55200be318 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 6. Catégorie II. Art. 6. Categorie II.
Appartiennent à la catégorie II, les ouvriers qui ne possèdent pas la Tot de categorie II behoren de arbeiders die niet volledig vertrouwd
connaissance complète d’un des métiers énumérés aux articles 8 et 9. zijn met één der in de artikelen 8 en 9 opgesomde beroepen.
Appartiennent également à la présente catégorie : les ouvriers qui, Behoren verder tot deze categorie : de arbeiders die bij de uitvoering
dans l’exécution de leur travail coutumier, font preuve d’une certaine van hun gewoon werk enige vaardigheid aan de dag leggen.
habileté.
23730 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Sont notamment exercées par des ouvriers de la catégorie II les Onder meer worden volgende taken door de arbeiders van
fonctions suivantes : categorie II uitgeoefend :
- Travaux généraux de construction : aide-fumistes; aide-maçons; - Algemene bouwwerken : aanstampers van kasseiwerken; bestuur-
aide-mineurs; aide-plafonneurs; bétonneurs ordinaires; dameurs de ders van betonmengmachines; dekapeerders met zandstraal; gasfitters;
pavage; décapeurs au jet de sable; démolisseurs; dresseurs de joints gewone betonwerkers; gewone polijsters van beton; grondwerkers;
derrière la dameuse (travaux routiers); gaziers; goudronneurs; nive- helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-
leurs et préparateurs du coffre (travaux routiers); polisseurs de béton plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekis-
ordinaires; préparateurs d’asphalte coulé; préposés à la conduite de la ting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij
bétonnière; polisseurs de marbre; poseurs de rails; terrassiers; stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Travaux dans l’air comprimé : fixeurs de boulons; mateurs de - Werken in samengeperste lucht : boutenklinkers; cementspuiters;
plomb; projecteurs de ciment; loodmateerders;
- Démolition et/ou retrait d’asbeste ou de matériaux contenant de - Afbraak en/of verwijdering van asbest of van asbesthoudende
l’asbeste : les ouvriers qui utilisent des moyens de protection spécifi- materialen : arbeiders die specifieke beschermingsmiddelen gebruiken
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-96e003066a128ab2a4de4261 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-627ec4fcdbb885d3c86f02c3 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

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

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-9a63ae6a49cbc3c1df1ce297 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-54423ad7d0d7bd67227941da (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ba8afcf862e55dadc8dc80f5 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van Commission paritaire de la construction, modifiant la convention
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de collective de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-13d771029f473ad6c454af37 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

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
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscatego-rieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 14 novem-
14 november 2019 onder het nummer 155214/CO/124) bre 2019 sous le numéro 155214/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-a76bfce169f3edcfbba54941 (context by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Elle a pour but de modifier la convention collective de travail
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de du 12 juin 2014 relative aux catégories d’ouvriers (numéro d’enregis-
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- trement : 123570/CO/124).
gen.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-97e942f67aa2d19acfc56197 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve Art. 3. L’article 5 (catégorie I A) de la convention collective de travail
arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiderscatego- précitée du 12 juin 2014 relative aux catégories d’ouvriers, est complété
rieën wordt aangevuld met het volgende streepje : par le tiret suivant :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé une ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation) duelle en entreprise″ (FPIe via Bruxelles Formation) et un ″Plan
en een ″Plan Formation-Insertion″ (PFI via FOREM). Na 6 maanden Formation-Insertion″ (PFI via le FOREM). Après 6 mois, leur salaire
bedraagt hun loon minimaal dat van categorie II. Binnen een periode s’élève à au moins celui de la catégorie II. Dans une période de
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar maximum 24 mois à compter de l’embauche, ils passent à la catégorie
categorie II A (zelfde werkgever). Naar het oordeel van de werkgever II A (même employeur). Cette période de 24 mois peut être réduite à
kan de periode van 24 maanden verminderd worden.″. l’appréciation de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-0fea81d1ee1ffa7ef86d4108 (cited by lk-8c17c6ec-6ecd-452f-be3b-7c299b071967)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. le 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
```

### fps-employment-posting-sheet-pc124-en p-f2ad57b0bf83df9a11db3621 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 11. In carpentry and joinery companies, the skilled blue collar workers are entitled to a wage
supplement, according to the appreciation of the employer. This allowance is calculated based on the
wages of a blue collar worker of the category III and the employer determines the amount of the wage
allowance.
The so-called "first millers" however, may be entitled to allowances of at least 10% that are calculated
based on the wage of the worker of category III.
2.2.7.3 Validity
Art.35. This CLA comes into effect on 1 January 2011 and is concluded for an indefinite period
CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)
2.2.7.4 Wage allowances for special work
Activities during the execution of which the blue collar workers may experience feelings of uncertainty,
fear, unrest, in spite of the affected security measures
```

### fps-employment-posting-sheet-pc124-en p-ab2d696b6c32661e6a9302ee (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 2 Due to the particular circumstances in which certain tasks have to be performed, it is justified to
pay a wage allowance for this, since the blue collar workers are confronted to tensions or emotions
linked to extraordinary circumstances.
These wage allowances are consequently only payable for the period during which the blue collar
workers perform the further defined tasks:
• Repairing slate roofs (natural or artificial) or tile roofs on normal roofing situated at a height of
min. 20 meters when the cornices are missing: 10%
• Painting metal skeletons and pylons at a height of min of 15 meters: 10%
• Working with continuously sliding formwork at a height of less than 25 meters: 10%
• Sewerage and other pipes work executed in close slots with a depth of at least 1,70 meters:
10%
• Working in galleries: at boring work until the completion of the provisional lighting and
ventilation-installations and until the safety is guaranteed, in accordance to the general
regulations for labour protection: 10%
• Operators of rock-rip machines if the work is to be performed in difficult circumstances (rocky
embankment and dangerous working conditions): 10%
• Work on the top machine: 15%
• New roof coverings of spires and dome roofs: 25%
• Building and restoring of spires: 25%
• Demolition work to unstable buildings: 25%
```

### fps-employment-posting-sheet-pc124-en p-a8658bb3b52b325ce5f9e703 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Working inside the confines or to buildings of operating petroleum refineries (confines of
petroleum refineries = place where danger exists or where special precautions are imposed
because of danger and work in the hot zones of nuclear power plants: 25%
JC 124 18
Latest modification: 13/10/2026
Given the fact that the installations of the petroleum refineries and of nuclear power plants differ from
region to region, it is agreed upon that the various possible interpretations, that might possibly emerge
between the local blue collar workers and the employers organizations, shall be examined by them in
common consultation The allowance of 25% should be regarded as a maximum. In any case the
allowance should never be inferior to 15%. In the absence of a local agreement on the interpretation
the normal reconciliation proceedings shall be applied at the request of the most diligent party.
• Activities carried out with "rock combers" as from a height of 15 meters in space: 25%
• Building of factory chimneys: 40%
This wage allowance is allocated to the blue collar workers who specialize in the construction of
factory chimneys with exception of those workers who are employed on the ground.
• Repairs performed to the coating of spires and dome roofs: 50%
• Renewal of roof coverings of spires and domes roofs, when the cornices are missing: 50%
• Repairs of factory chimneys: 50%
This wage allowance is allocated to the blue collar workers who specialize in restoring factory
chimneys with the exception of those workers who are employed on the ground.
```

### fps-employment-posting-sheet-pc124-en p-3efeb48d26eea251dd724289 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Positioning, removing and maintaining tower roosters: 100%
• Positioning, and repairing of roofing coverings on rolling windows: 100%
• Building of cooling towers in monolithic concrete. Working at an altitude of
o 25 to 40 meters: 10%
o 40 to 60 meters: 20%
o 60 to 80 meters: 30%
o 80 meters and higher: 40%
The height is always calculated off the foundation plate.
• Structural building work carried out at an altitude (towers and apartment buildings), when the
person who performs these activities is located himself directly in space and is working at an
altitude of:
o 25 to 40 meters: 10%
o 40 to 60 meters: 20%
o 60 to 80 meters: 30%
o 80 meters and higher: 40%
• Erecting and dismantling of scaffolding:
o more than 10 meters in space: 10%
o more than 15 meters in space: 25%
• Plastering work: working on cornices, on suspended ladders, suspended gangways,
suspended bridges and suspended scaffolding: 10%
```

### fps-employment-posting-sheet-pc124-en p-ba26a39cd2bad151751ca144 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• For painters: work to cornices using hooked ladders, called "cornice ladders" whereby the
cornices are at least 15 meters above the ground: 10%
• Plumbers-zinc processors: working on cornices in space at an altitude of over 15 meters
insofar the blue collar workers are working from suspended ladders, suspended gangways,
suspended bridges or suspended scaffolding: 10%
JC 124 19
Latest modification: 13/10/2026
Activities in the cornices are excluded.
The wage allowances for erecting and dismantling of scaffolding at an altitude of over 15 meters in
space and activities to cornices on suspended ladders, suspended gangways, suspended bridges and
suspended scaffolding do not apply for the work performed by the roofers.
The indicated rates should be calculated on the basis of the arranged wage and need to be paid only
to the blue collar workers working on the different heights and for the hours spent on these activities.
2.2.7.5 Unhealthy, harmful or difficult activities
```

### fps-employment-posting-sheet-pc124-en p-26408cc76ead80c6c0ca28d1 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 3. As for Art.2, the indicated wage allowances are, due to the particular nature of these activities,
only payable for the time during which the activities referred to are performed.
A. List of the unhealthy activities
• Working with a gas blowtorch or with electric arc flame on painted, galvanized or lead-covered
metals: 10%
• Pistol painting work and atomisation activities: 10%
• Pistol work in the plasterer branch: 10%
• Cleaning with sandblasting: 10%
• Work executed by blue collar workers spreading with a syringe liquid pressurised hydrocarbon
containing products (tar or bitumen), or who are directly in contact with these products: 10%
• Working with a cutting disk for at least 1 hour uninterruptedly: 10%
• Pouring out bags of cement in the concrete mixer: 12,5%
• Operations with loose cement when there are no special installations and the worker is
seriously exposed to gushing cement: 12,5%
• Important scrape work on stucco by blue collar workers plasterers: 12,5%
• Impregnation of wood by moistening it with harmful products and / or processing of the thus
treated wood surfaces: 15%
• This wage allowance is not applicable to the roofers.
• Repairing of boilers (refractory stones): 25%
• Digging wells and tunnels with the pick hammer: 25%
```

### fps-employment-posting-sheet-pc124-fr p-54741bc3473ecff206aaf3a2 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 35. La présente convention collective de travail entre en vigueur le 1er janvier 2011 Elle est
conclue pour une durée indéterminée
CCT du 12 juin 2014 (123049) (A.R. 10/04/2015 – M.B. 06/05/2015)
2.2.7.4 Suppléments de salaire pour travaux spéciaux
I. Travaux pour l'exécution desquels les ouvriers sont exposés à éprouver des sentiments d'insécurité,
d'appréhension, d'inquiétude, en dépit des mesures de sécurité prises.
```

### fps-employment-posting-sheet-pc124-fr p-ce7cd897d75a9acef860a983 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 2. Il n'en reste pas moins qu'en raison des caractéristiques propres à l'exécution de certaines
tâches, il soit justifié d'y attacher un supplément de salaire parce que les ouvriers ont à compter avec
des contraintes ou des émotions résultant de circonstances sortant de l'ordinaire.
En conséquence, ces suppléments de salaires sont uniquement dus pour le temps pendant lequel les
ouvriers sont occupés à des travaux tels qu'ils se trouvent détaillés ci-après :
• Réparation de couvertures en ardoises (naturelles ou artificielles) ou en tuiles sur des toitures
normales situées à un niveau minimum de 20 mètres au-dessus du sol, quand il n'y a pas de
corniche de base : 10%
• Peinture de charpentes métalliques et de pylônes à une hauteur de 15 mètres au minimum :
10%
• Travaux avec coffrage glissant continu à moins de 25 mètres de hauteur : 10%
• Travaux d'égouts et autres canalisations exécutés en tranchées étroites d'au moins 1,70
mètres de profond : 10%
• Travaux en galeries : travaux de percement jusqu'à l'achèvement des installations provisoires
d'éclairage et de ventilation et que soit assurée la sécurité conformément au Règlement
Général pour la Protection du Travail : 10%
• Préposés aux machines enripant des roches lorsque le travail doit être exécuté dans des
conditions difficiles (talus rocheux et conditions d'exécution dangereuses) : 10%
• Travail à la toupie : 15%
• Revêtements neufs de flèches de tours et dômes : : 25%
```

### fps-employment-posting-sheet-pc124-fr p-d6131614100eced0f8c37f81 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Construction et réparation de flèches de tours : 25%
• Travaux de démolition des immeubles dont la stabilité est compromise : 25%
• Travaux dans l'enceinte ou aux bâtiments des raffineries de pétrole en activité (on entend par
"enceinte des raffineries de pétrole" le lieu où il y a danger et où des précautions spéciales
sont imposées en raison de ce danger) et travaux dans la zone chaude d'une centrale
nucléaire : 25%
CP 124 19
Dernière adaptation: 13/10/2026
Etant donné que les installations des raffineries de pétrole et des centrales nucléaires sont différentes
de région à région, il est convenu que les différentes possibilités d'interprétation susceptibles de
surgir entre les organisations locales de travailleurs et des employeurs devront être examinées en
commun par celles-ci. Il est demandé de considérer ce supplément de 25% comme un maximum. En
aucun cas, le supplément ne pourra être inférieur à 15%. A défaut d'un accord d'interprétation sur le
plan local, la procédure de conciliation normale est instaurée à la demande de la partie la plus
diligente.
• Travaux effectués par les "peigneurs de rochers" à partir de 15 mètres de vide : 25%
• Construction de cheminées d'usine : 40%
Ce supplément de salaire est accordé aux ouvriers dont la spécialité est la construction de cheminées
d'usine, à l'exclusion de ceux travaillant au sol.
• Réparations en recherche effectuées aux revêtements de flèches de tours et dômes : 50%
```

### fps-employment-posting-sheet-pc124-fr p-603d29b491623098dd2334a8 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Renouvellement des couvertures de flèches de tours et dômes, lorsqu'il n'y a pas de corniche
de base : 50%
• Réparations de cheminées d'usine : 50%
Ce supplément de salaire est accordé aux ouvriers dont la spécialité est la réparation de cheminées
d'usine, à l'exclusion de ceux travaillant au sol.
• Pose, enlèvement et entretien de coqs d'église : 100%
• Pose et réparations de couvertures sur châssis à molettes : 100%
• Construction de réfrigérants en béton monolithe : travaux à hauteur de
o de 25 à 40 mètres 10%
o de 40 à 60 mètres 20%
o 60 à 80 mètres : 30%
o 80 mètres et plus : 40%
La hauteur est toujours calculée à partir du radier.
• Travaux de gros œuvre (immeubles-tours et buildings) effectués en hauteur, si celui qui les
exécute se trouve directement au-dessus du vide : travaux à hauteur de
o de 25 à 40 mètres : 10%
o de 40 à 60 mètres 20%
o de 60 à 80 mètres 30%
o de 80 mètres et plus : 40%
• Le placement et l'enlèvement d’échafaudages :
```

### fps-employment-posting-sheet-pc124-fr p-deae41a2d0d4ff9a29aada56 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
o au-dessus de 10 mètres de vide : 10%
o au-dessus de 15 mètres de vide : 25%
• Métier de plafonnage: travail aux corniches, sur échelles, passerelles, ponts et échafaudages
suspendus : 10%.
• Peintres : le travail aux corniches à l'aide de l'échelle à crochet dite "échelle à corniche", la dite
corniche se trouvant à minimum 15 mètres du sol : 10%
CP 124 20
Dernière adaptation: 13/10/2026
• Plombiers-zingueurs seulement : travaux aux corniches au-dessus du vide et à plus de 15
mètres de hauteur pour autant que les ouvriers se trouvent sur des échelles suspendues, des
passerelles suspendues, des ponts suspendus ou des échafaudages suspendus : 10%
Les travaux exécutés dans les corniches sont exclus.
Les suppléments de salaires pour le placement et l'enlèvement d'échafaudages au-dessus de 15
mètres de vide et pour le travail aux corniches, sur échelles, passerelles, ponts et échafaudages
suspendus ne sont pas applicables aux travaux exécutés par des ouvriers couvreurs.
Les pourcentages indiqués doivent être calculés sur le salaire conventionnel et ne doivent être payés
qu'aux seuls ouvriers travaillant aux diverses hauteurs citées et pour les heures consacrées à ces
travaux.
2.2.7.5 Travaux insalubres, incommodes ou pénibles
```

### fps-employment-posting-sheet-pc124-fr p-4d789a9db4cc7ab79bd51a0e (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 3. Comme pour l'article 2, c'est en raison de la nature spéciale de ce genre de prestations que les
suppléments de salaires indiqués ne sont dus que pour le temps pendant lequel les travaux en cause
sont réellement effectués.
A. Liste des travaux insalubres
• Travail au chalumeau à gaz ou à l'arc électrique sur métaux ayant été peint, galvanisés ou
plombés : 10%
• Travaux de peinture au pistolet et de vaporisation : 10%
• Travail au pistolet dans les travaux de plafonnage : 10%
• Nettoyage au jet de sable : 10%
• Travail effectué par les ouvriers affectés à l'épandage à la lance de produits hydrocarbonés
(goudron ou bitume) sous forme liquide et sous pression ou qui sont en contact direct avec
ces produits : 10%
• Travail à la disqueuse si le travail est fait de manière continue pendant au moins 1 heure
d'affilée : 10%
• Vidage des sacs de ciment dans la bétonnière : 12,5%
• Manipulation du ciment en vrac lorsqu'il n'y a pas d'installations spéciales et que l'ouvrier est
sérieusement exposé aux poussières de ciment : 12,5%
• Travaux importants de décapage de plafonnage effectués par des ouvriers plafonneurs :
12,5%
• Imprégnation des bois par trempage avec des produits nocifs et/ou façonnage des bois ainsi
```

### fps-employment-posting-sheet-pc124-nl p-efbf655ea85b73a369b7dbd2 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011. Zij wordt gesloten
voor een onbepaalde tijd
CAO van 12 juni 2014 (123049) (K.B. 10/04/2015 - B.S. 06/05/2015)
2.2.7.4 Loonbijslagen voor bijzondere werken
I. Werken bij de uitvoering waarvan de arbeiders gevoelens van onzekerheid, vrees, onrust, kunnen
ondervinden, in weerwil van de getroffen veiligheidsmaatregelen
```

### fps-employment-posting-sheet-pc124-nl p-0865510d3a91bc31d6fbe19a (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 2. Het blijft niettemin waar dat het, wegens de bijzondere omstandigheden waarin bepaalde taken
moeten uitgevoerd worden, gerechtvaardigd is hiervoor een loonbijslag uit te keren aangezien de
arbeiders af te rekenen hebben met spanningen of emoties verbonden aan buitengewone
omstandigheden.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de
hierna nader omschreven werken:
• Herstelling van leidaken (natuurlijke of kunstmatige) of pannendaken op normaal dakwerk
gelegen op min. 20 meter hoogte wanneer er kroonlijsten ontbreken: 10%
• Schilderen van metalen gebinten en pylonen op een min. van 15 meter hoogte: 10%
• Werken met continu glijbekisting op minder dan 25 meter hoogte: 10%
• Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van
tenminste 1,70 meter: 10%
• Werken in galerijen: doorboringswerken tot bij de voltooiing van de voorlopige verlichtings- en
ventilatie-installaties en tot dat de veiligheid, overeenkomstig het algemeen reglement voor de
arbeidsbescherming, is gewaarborgd: 10%
• Bedienaars van rots-ripmachines als het werk in moeilijke omstandigheden moet worden
uitgevoerd (rotsachtig talud en gevaarlijke werkomstandigheden): 10%
• Het werk aan de topmachine: 15%
• Nieuwe bekledingen van torenspitsen en koepeldaken: 25%
• Bouwen en herstellen van torenspitsen: 25%
```

### fps-employment-posting-sheet-pc124-nl p-131ff526bc2f37fdd94c22c3 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Slopingswerken aan gebouwen die in wankele toestand verkeren :25%
• Werken in de omheining of aan gebouwen van in werking zijnde petroleumraffinaderijen
(omheining van petroleumraffinaderijen = plaats waar gevaar bestaat of waar speciale
voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de warmtezone van
kerncentrales: 25%
PC 124 19
Laatste aanpassing: 13/10/2026
Gezien de installaties van de petroleumraffinaderijen en kerncentrales verschillen van streek tot
streek, wordt overeengekomen dat de verschillende interpretatiemogelijkheden, die eventueel kunnen
oprijzen tussen de plaatselijke werknemers en werkgeversorganisaties, samen door dezen dienen
onderzocht. Gevraagd wordt de bijslag van 25% als een maximum te beschouwen. In ieder geval kan
deze bijslag nooit minder dan 15% bedragen. Bij ontstentenis van een plaatselijk interpretatievergelijk
wordt de normale verzoeningsprocedure ingesteld op verzoek van de meest gerede partij.
• Werken uitgevoerd door de "rotskammers" vanaf 15 meter hoogte in de ruimte: 25%
• Bouwen van fabrieksschoorstenen: 40%
Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in de bouw van
fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn.
• Herstellingen in opzoeking uitgevoerd aan de bekleding van torenspitsen en koepels: 50%
• Vernieuwing van dakbedekkingen van torenspitsen en koepels, wanneer er kroonlijsten
ontbreken: 50%
```

### pc124-cao-2011-10-13-conditions p-260fefe7b37975f05dfcb867 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Het blijft niettemin waar dat het, wegens de bijzon- Il n'en reste pas moins qu'en raison des caractéris-
dere omstandigheden waarin bepaalde taken moeten tiques propres à l'exécution de certaines tâches, il
uitgevoerd worden, gerechtvaardigd is hiervoor een soit justifié d'y attacher un supplément de salaire par-
loonbijslag uit te keren aangezien de arbeiders af te ce que les ouvriers ont à compter avec des contrain-
rekenen hebben met spanningen of emoties verbon- tes ou des émotions résultant de circonstances sor-
den aan buitengewone omstandigheden. tant de l'ordinaire.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd En conséquence, ces suppléments de salaires sont
over de tijd waarin de arbeiders bezig zijn met de uniquement dus pour le temps pendant lequel les ou-
hierna nader omschreven werken: vriers sont occupés à des travaux tels qu'ils se trou-
vent détaillés ci-après:
Toe te kennen loonbijslag Supplément de salaire à accorder
Herstelling van leidaken (natuurlijke of kunstmatige) Réparation de couvertures en ardoises (naturelles ou
of pannendaken op normaal dakwerk gelegen op artificielles) ou en tuiles sur des toitures normales si-
minimum 20 m hoogte wanneer er kroonlijsten ont- tuées à un niveau minimum de 20 mètres au-dessus
breken 10 du sol, quand il n'y a pas de corniche de base 10
Schilderen van metalen gebinten en pylonen op een Peinture de charpentes métalliques et de pylônes à
minimum van 15 m hoogte 10 une hauteur de 15 mètres au minimum 10
Werken met continu glijbekisting op m'inder dan 25 m Travaux avec coffrage glissant continu à moins de 25
hoogte 10 mètres de hauteur 10
Rioleringswerken en andere leidingen uitgevoerd in Travaux d'égouts et autres canalisations exécutés en
```

### pc124-cao-2011-10-13-conditions p-dbdbf67a4dc461a13f79b000 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
nauwe sleuven met een diepte van ten minste 1,70 m tranchées étroites d'au moins 1,70 mètres de profon-
10 deur 10
Werken in galerijen: doorboringswerken tot bij de vol- Travaux en galeries: travaux de percement jusqu'à
tooiing van de voorlopige verlichtings- en ventilatie- l'achèvement des installations provisoires d'éclairage
installaties en tot dat de veiligheid, overeenkomstig et de ventilation et que soit assurée la sécurité con-
het algemeen reglement voor de arbeidsbescher- formément au Règlement Général pour la Protection
ming, is gewaarborgd 10 du Travail 10
Bedienaars van rots-ripmachines ais het werk in Préposés aux machines enripant des roches lorsque
moeilijke omstandigheden moet worden uitgevoerd le travail doit être exécuté dans des conditions diffi-
(rotsachtig talud en gevaarlijke werkomstandigheden) ciles (talus rocheux et conditions d'exécution dange-
10 reuses) 10
Het werk aan de topmachine 15 Travail à la toupie 15
Nieuwe bekledingen van torenspitsen en koepelda- Revêtements neufs de flèches de tours et dômes . 25
ken 25
Bouwen en herstellen van torenspitsen 25 Construction et réparation de flèches de tours 25
Slopingswerken aan gebouwen die in wankele toe- Travaux de démolition des immeubles dont la stabi-
stand verkeren 25 lité est compromise 25
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 15
Werken in de omheining of aan gebouwen van in Travaux dans l'enceinte ou aux bâtiments des raffi-
werking zijnde petroleumraffinaderijen (onder "om- neries de pétrole en activité (on entend par "enceinte
```

### pc124-cao-2011-10-13-conditions p-5e7c493c57440a8a6299238d (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
heining van petroleumraffinaderijen" wordt verstaan des raffineries de pétrole" le lieu où il y a danger et
de plaats waar gevaar bestaat of waar speciale voor- où des précautions spéciales sont imposées en rai-
zorgsmaatregelen wegens gevaar opgelegd zijn), en son de ce danger) et travaux dans la zone chaude
werken in de warme zone van kerncentrales 25 d'une centrale nucléaire 25
Gezien de installaties van de petroleumraffinaderijen Etant donné que les installations des raffineries de
en kemcentrales verschillen van streek tot streek, pétrole et des centrales nucléaires sont différentes
wordt overeengekomen dat de verschillende interpre- de région à région, il est convenu que les différentes
tatiemogelijkheden, die eventueel kunnen opreen possibilités d'interprétation susceptibles de surgir en-
tussen de plaatselijke werknemers- en werkgeversor- tre les organisations locales de travailleurs et des
ganisaties, samen door dezen dienen onderzocht. employeurs devront être examinées en commun par
Gevraagd wordt de bijslag van 25% als een maxi- celles-ci Il est demandé de considérer ce supplé-
mum te beschouwen. ln ieder geval kan deze bijslag ment de 25% comme un maximum. En aucun cas, le
nooit minder dan 15% bedragen. Bij ontstentenis van supplément ne pourra être inférieur à 15%. A défaut
een plaatselijk interpretatievergelijk wordt de normale d'un accord d'interprétation sur le plan local, la procé-
verzoeningsprocedure ingesteld op verzoek van de dure de conciliation normale est instaurée à la de-
meest gerede partij. mande de la partie la plus diligente.
Werken uitgevoerd door de "rotskammers" vanaf 15 Travaux effectués par les "peigneurs de rochers" à
m hoogte in de ruimte 25 partir de 15 mètres de vide 25
Bouwen van fabrieksschoorstenen 40 Construction de cheminées d'usine 40
Deze loonbijslag is toegekend aan de arbeiders die Ce supplément de salaire est accordé aux ouvriers
```

### fps-employment-posting-sheet-pc124-nl p-13a197a1644c7280389ed4e3 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Herstellingen van fabrieksschoorstenen: 50%
Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in het herstellen van
fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn.
• Plaatsen, wegnemen en onderhouden van torenhanen: 100%
• Plaatsen en herstellingen van dakbekledingen op rollend raam: 100%
• Bouwen van koeltorens in monolietbeton: Werken op een hoogte van
o 25 tot 40 meter: 10%
o 40 tot 60 meter: 20%
o 60 tot 80 meter: 30%
o 80 meter en hoger: 40%
De hoogte wordt altijd berekend van de funderingsplaat af.
• In de hoogte uitgevoerde ruwbouwwerken (toren- en flatgebouwen), wanneer degene die deze
werken uitvoert zich rechtstreeks in de ruimte bevindt: Werken op een hoogte van
o 25 tot 40 meter: 10%
o 40 tot 60 meter: 20%
o 60 tot 80 meter: 30%
o 80 meter en hoger: 40%
• Het oprichten en het afbreken van steigers:
o meer dan 10 meter in de ruimte :10%
o meer dan 15 meter in de ruimte : 25%
```

### fps-employment-posting-sheet-pc124-nl p-73664ef86c0f47714baa8148 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
• Stukadoorswerk: werken aan dakgoten, op hangladders, hangende loopplanken, hangbruggen
en hangsteigers: 10%
• Schilders: het werk aan dakgoten met behulp van de haakladders, "dakgootladder" genaamd
waarbij genoemde dakgoot zich tenminste 15 meter boven de grond bevindt: 10%
PC 124 20
Laatste aanpassing: 13/10/2026
• Loodgieters-zinkbewerkers: werken aan dakgoten in de ruimte en meer dan 15 meter hoog
voorzover de arbeiders zich bevinden op hangladders, hangende loopplanken, hangbruggen of
hangsteigers: 10%
Werken in de dakgoten zijn uitgesloten.
De loonbijslagen voor het oprichten en het afbreken van steigers meer dan 15 meter in de ruimte en
voor werken aan dakgoten op hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn
niet van toepassing voor de werken uitgevoerd door de dakdekkers.
De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts
uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de
uren die aan deze werken besteed worden.
2.2.7.5 Ongezonde, hinderlijke of lastige werken
```

### pc124-cao-2011-10-13-conditions p-e52c3f4d3317dfed09b0e9f1 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
gespecialiseerd zijn in de bouw van fabrieksschoor- dont la spécialité est la construction de cheminées
stenen met uitzondering van hen die op de grond te- d'usine, à l'exclusion de ceux travaillant au soL
werkgesteld zijn.
Herstellingen in opzoeking uitgevoerd aan de bekle- Réparations en recherche effectuées aux revête-
ding van torenspitsen en koepels 50 ments de flèches de tours et dômes 50
Vernieuwing van dakbedekkingen van torenspitsen Renouvellement des couvertures de flèches de tours
en koepels, wanneer er kroonlijsten ontbreken 50 et dômes, lorsqu'il n'y a pas de corniche de base . 50
Herstellingen van fabrieksschoorstenen 50 Réparations de cheminées d'usine 50
Deze loonbijslag is toegekend aan de arbeiders die Ce supplément de salaire est accordé aux ouvriers
gespecialiseerd zijn in het herstellen van fabrieks- dont la spécialité est la réparation de cheminées
schoorstenen met uitzondering van hen die op de d'usine, à l'exclusion de ceux travaillant au soL
grond tewerkgesteld zijn.
Plaatsen, wegnemen en onderhouden van torenha- Pose, enlèvement et entretien de coqs d'église .. 100
nen 100
Plaatsen en herstellingen van dakbekledingen op ro- Pose et réparations de couvertures sur châssis à mo-
lend raam 100 lettes 100
Bouwen van koeltorens in monolietbeton: Construction de réfrigérants en béton monolithe:
- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10
- werken op een hoogte van 40 tot 60 m 20 - travaux à hauteur de 40 à 60 mètres 20
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 16
```

### pc124-cao-2011-10-13-conditions p-bf37263c5a070647126622bd (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
d
- werken op een hoogte van 60 tot 80 m 30 - travaux à hauteur de 60 à 80 mètres 30
- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40
De hoogte wordt altijd berekend van de funderings- La hauteur est toujours calculée à partir du radier
plaat at
In de hoogte uitgevoerde ruwbouvvvverken (toren- en Travaux de gros oeuvre (immeubles-tours et buil-
flatgebouwen), wanneer degene die deze werken uit- dings) effectués en hauteur, si celui qui les exécute
voert zich rechtstreeks in de ruimte bevindt: se trouve directement au-dessus du vide:
- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10
- werken op een hoogte van 40 tot 60 m 20 - travaux à hauteur de 40 à 60 mètres 20
- werken op een hoogte van 60 tot 80 m 30 - travaux à hauteur de 60 à 80 mètres 30
- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40
Het oprichten en het afbreken van steigers: Le placement et l'enlèvement d'échafaudages:
- meer dan 10m in de ruimte 10 - au-dessus de 10 mètres de vide 10
- meer dan 15 m in de ruimte 25 - au-dessus de 15 mètres de vide 25
Alleen voor stukadoorswerk: werken aan dakgoten, Pour le métier de plafonnage seulement: travail aux
op hangladders, hangende loopplanken, hangbrug- corniches, sur échelles, passerelles, ponts et écha-
gen en hangsteigers 10 faudages suspendus 10
Voor de schilders: het werk aan dakgoten met behulp Pour les peintres: le travail aux corniches à l'aide
van de haakladders, "dakgootladder" genaamd waar- de l'échelle à crochet dite "échelle à corniche", la
```

### pc124-cao-2011-10-13-conditions p-857149795cfe569f168147c7 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
bij genoemde dakgoot zich ten minste 15 m boven de dite corniche se trouvant à minimum 15 mètres du
grond bevindt 10 sol . 10
Voor de loodgieters-zinkbewerkers alleen: werken Pour les plombiers-zingueurs seulement: travaux aux
aan dakgoten in de ruimte en meer dan 15 m hoog corniches au-dessus du vide et à plus de 15 mètres
voorzover de arbeiders zich bevinden op hanglad- de hauteur pour autant que les ouvriers se trouvent
ders, hangende loopplanken, hangbruggen of hang- sur des échelles suspendues, des passerelles sus-
steigers 10 pendues, des ponts suspendus ou des échafaudages
suspendus 10
Werken in de dakgoten zijn uitgesloten. Les travaux exécutés dans les corniches sont exclus.
De loonbijslagen voor het oprichten en het afbreken Les suppléments de salaires pour le placement et
van steigers nneer dan 15 m in de ruimte en voor l'enlèvement d'échafaudages au-dessus de 15 mè-
werken aan dakgoten op hangladders, hangende tres de vide et pour le travail aux corniches, sur
loopplanken, hangbruggen en hangsteigers zijn niet échelles, passerelles, ponts et échafaudages sus-
van toepassing voor de werken uitgevoerd door de pendus ne sont pas applicables aux travaux exé-
dakdekkers. cutés par des ouvriers couvreurs.
De aangeduide percentages moeten berekend wor- Les pourcentages indiqués doivent être calculés sur
den op het regelingsloon en hoeven slechts uitbe- le salaire conventionnel et ne doivent être payés
taald te worden aan de arbeiders die werken op de qu'aux seuls ouvriers travaillant aux diverses hau-
verschillende aangeduide hoogten en voor de uren teurs citées et pour les heures consacrées à ces tra-
die aan deze werken besteed worden. vaux.
```

### pc124-cao-2011-10-13-conditions p-d839e7c2edddee3bafef8f7d (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 17
cf
Ongezonde, hinderlijke of lastige werken Il. Travaux insalubres, incommodes ou pénibles
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-ae0c654c1f1a29d990439f52 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 10. A l’article 14 de la convention collective de travail du Art. 10. In artikel 14 van de collectieve arbeidsovereenkomst van
25 juin 2009 - Octroi d’une prime à la formation, la date du 25 juni 2009 - Toekenning van een opleidingspremie, wordt datum
31 décembre 2013 est remplacée par ″31 décembre 2017″. 31 december 2013 door ″31 december 2017″ vervangen.
CHAPITRE V. — Dispositions finales HOOFDSTUK V. — Slotbepalingen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-aad22f4b428cc007967513b0 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 11. Cette convention collective de travail est conclue pour une Art. 11. Deze collectieve arbeidsovereenkomst wordt gesloten voor
durée déterminée. Elle entre en vigueur le 1er janvier 2014 et expire le een bepaalde duur. Ze treedt in werking op 1 januari 2014 en verstrijkt
31 décembre 2017. op 31 december 2017.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/200998] [2015/200998]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux suppléments gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
de salaires (1) de loontoeslagen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-903b1e9eb15ce8d0a59f77f6 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-99bd15ab06a6e7227a7487f4 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699
CHAPITRE IV. — Convention collective de travail du 25 juin 2009 HOOFDSTUK IV. — Collectieve arbeidsovereenkomst van 25 juni 2009
Octroi d’une prime à la formation Toekenning van een opleidingspremie
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Suppléments de salaires Loontoeslagen
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123049/CO/124) onder het nummer 123049/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
24700 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
CHAPITRE II. — Suppléments de salaire pour travaux spéciaux HOOFDSTUK II. — Loonbijslagen voor bijzondere werken
I. Travaux pour l’exécution desquels les ouvriers sont exposés à I. Werken bij de uitvoering waarvan de arbeiders gevoelens van
éprouver des sentiments d’insécurité, d’appréhension, d’inquiétude, onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de
en dépit des mesures de sécurité prises getroffen veiligheidsmaatregelen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 7. Les heures prestées la nuit entre 22 et 6 heures sont payées à Art. 7. ’s Nachts gepresteerde uren tussen 22 en 6 uur worden
raison de 125 p.c. du salaire. betaald tegen 125 pct. van het loon.
Dans ce cas également, il est accordé une demi-heure d’interruption In dit geval wordt er eveneens een half uur dienstonderbreking voor
du travail sans perte de rémunération, destinée à la prise d’un repas. schafttijd toegekend, zonder loonverlies.
Pour les travaux subissant l’influence des marées (tels que les travaux Voor de werken die de invloed van de getijden ondergaan (zoals
aux digues et aux brise-lames), les heures prestées le matin entre 6 et werken aan dijken en golfbrekers), worden de ’s ochtends tussen 6 en
7 heures et les heures prestées le soir, entre 18 et 22 heures sont payées 7 uur en ’s avonds tussen 18 en 22 uur gepresteerde uren betaald tegen
à raison de 115 p.c. du salaire. 115 pct. van het loon.
Cette disposition ne peut toutefois pas entraîner la réduction de ce Deze bepaling mag echter niet tot gevolg hebben dat het bedrag
que l’employeur octroyait jusqu’ici en application de dispositions vermindert van hetgeen de werkgever tot hiertoe in het kader van de
propres à l’entreprise. beschikkingen eigen aan de onderneming, toekende.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres X, XII et XIII de la convention 1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer: 106851/CO/124).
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
[C − 2015/12066] [C − 2015/12066]
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à la modernisa- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tion du droit du travail et la modification de différentes conven- de modernisering van het arbeidsrecht en wijziging van verschil-
tions collectives de travail relatives à l’organisation du temps de lende collectieve arbeidsovereenkomsten over arbeidstijdorganisa-
travail dans les entreprises qui ressortissent à la Commission tie in de ondernemingen die ressorteren onder het Paritair Comité
paritaire de la construction (1) voor het bouwbedrijf (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-33a8a433b17da8ccb8efe4e3 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 2. Sans préjudice des dispositions impératives du Règlement Art. 2. Onverminderd de dwingende bepalingen van het Algemeen
Général pour la Protection du Travail, du Codex sur le bien-être au Reglement voor de Arbeidsbescherming, de codex over het welzijn op
travail et de la loi du 4 août 1996 sur le bien-être et ses arrêtés het werk en de welzijnswet van 4 augustus 1996 en haar uitvoerings-
d’exécution, qui imposent des obligations aux ouvriers, la responsabi- besluiten, die verplichtingen opleggen aan de arbeiders, is de werkge-
lité d’assurer la sécurité du travail incombe à l’employeur. ver verantwoordelijk voor de arbeidsveiligheid.
En cela il est aidé par le service de prévention et de protection au Hierbij wordt hij bijgestaan door de dienst voor bescherming en
travail et, s’il y en a une, par la délégation syndicale. preventie op het werk en door de vakbondsafvaardiging, indien er
één is.
Les suppléments de salaires prévus au présent article ne sont pas De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot
destinés à compenser le danger qu’il y aurait à effectuer les prestations compenseren van het gevaar dat eventueel bestaat bij de uitvoering van
en cause. de betrokken prestaties.
En effet, toutes précautions et mesures appropriées doivent toujours Alle voorzorgsmaatregelen en aangepaste maatregelen moeten immers
être prises pour que le travail puisse s’effectuer dans les conditions de steeds getroffen zijn om de uitvoering van het werk mogelijk te maken
sécurité et de protection suffisante. in omstandigheden die voldoende veiligheid en bescherming waar-
borgen.
Il n’en reste pas moins qu’en raison des caractéristiques propres à Het blijft niettemin waar dat het, wegens de bijzondere omstandig-
l’exécution de certaines tâches, il soit justifié d’y attacher un supplé- heden waarin bepaalde taken moeten uitgevoerd worden, gerechtvaar-
ment de salaire parce que les ouvriers ont à compter avec des digd is hiervoor een loonbijslag uit te keren aangezien de arbeiders af
contraintes ou des émotions résultant de circonstances sortant de te rekenen hebben met spanningen of emoties verbonden aan buiten-
l’ordinaire. gewone omstandigheden.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b43fada2203d1ffa2198c653 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
En conséquence, ces suppléments de salaires sont uniquement dus Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd
pour le temps pendant lequel les ouvriers sont occupés à des travaux waarin de arbeiders bezig zijn met de hierna nader omschreven
tels qu’ils se trouvent détaillés ci-après : werken :
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Réparation de couvertures en ardoises (naturelles ou artificielles) ou Herstelling van leidaken (natuurlijke of kunstmatige) of pannen-
en tuiles sur des toitures normales situées à un niveau minimum de daken op normaal dakwerk gelegen op minimum 20 m hoogte wanneer
20 mètres au-dessus du sol, quand il n’y a pas de corniche de er kroonlijsten ontbreken ........................................................................... 10
base .............................................................................................................. 10
Peinture de charpentes métalliques et de pylônes à une hauteur de 15 Schilderen van metalen gebinten en pylonen op een minimum van
mètres au minimum ................................................................................... 10 15 m hoogte ................................................................................................. 10
Travaux avec coffrage glissant continu à moins de 25 mètres de Werken met continu glijbekisting op minder dan 25 m hoogte .... 10
hauteur .......................................................................................................... 10
Travaux d’égouts et autres canalisations exécutés en tranchées Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven
étroites d’au moins 1,70 mètres de profondeur .................................... 10 met een diepte van ten minste 1,70 m .................................................... 10
Travaux en galeries : travaux de percement jusqu’à l’achèvement des Werken in galerijen: doorboringswerken tot bij de voltooiing van de
installations provisoires d’éclairage et de ventilation et que soit assurée voorlopige verlichtings- en ventilatieinstallaties en tot dat de veilig-
la sécurité conformément au Règlement général pour la Protection du heid, overeenkomstig het algemeen reglement voor de arbeidsbescher-
Travail ........................................................................................................... 10 ming, is gewaarborgd ................................................................................ 10
Préposés aux machines enripant des roches lorsque le travail doit être Bedienaars van rots-ripmachines als het werk in moeilijke omstan-
exécuté dans des conditions difficiles (talus rocheux et conditions digheden moet worden uitgevoerd (rotsachtig talud en gevaarlijke
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-f28ab27064dec2a14d508d13 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
d’exécution dangereuses) .......................................................................... 10 werkomstandigheden) ............................................................................... 10
Travail à la toupie ................................................................................... 15 Het werk aan de topmachine ............................................................... 15
Revêtements neufs de flèches de tours et dômes ............................. 25 Nieuwe bekledingen van torenspitsen en koepeldaken ................ 25
Construction et réparation de flèches de tours ................................. 25 Bouwen en herstellen van torenspitsen .............................................. 25
Travaux de démolition des immeubles dont la stabilité est compro- Slopingswerken aan gebouwen die in wankele toestand
mise ............................................................................................................... 25 verkeren ....................................................................................................... 25
Travaux dans l’enceinte ou aux bâtiments des raffineries de pétrole en Werken in de omheining of aan gebouwen van in werking zijnde
activité (on entend par ″enceinte des raffineries de pétrole″ le lieu où il petroleumraffinaderijen (onder ″omheining van petroleumraffinade-
y a danger et où des précautions spéciales sont imposées en raison de rijen″ wordt verstaan de plaats waar gevaar bestaat of waar speciale
ce danger) et travaux dans la zone chaud d’une centrale voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de
nucléaire ....................................................................................................... 25 warme zone van kerncentrales ................................................................ 25
Etant donné que les installations des raffineries de pétrole et des Gezien de installaties van de petroleumraffinaderijen en kerncentra-
centrales nucléaires sont différentes de région à région, il est convenu les verschillen van streek tot streek, wordt overeengekomen dat de
que les différentes possibilités d’interprétation susceptibles de surgir verschillende interpretatiemogelijkheden, die eventueel kunnen oprij-
entre les organisations locales de travailleurs et des employeurs zen tussen de plaatselijke werknemers- en werkgeversorganisaties,
devront être examinées en commun par celles-ci. Il est demandé de samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van
considérer ce supplément de 25 p.c. comme un maximum. En aucun 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag
cas, le supplément ne pourra être inférieur à 15 p.c. A défaut d’un nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk
accord d’interprétation sur le plan local, la procédure de conciliation interpretatievergelijk wordt de normale verzoeningsprocedure inge-
normale est instaurée à la demande de la partie la plus diligente. steld op verzoek van de meest gerede partij.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b5a540f7fc67f963490559fc (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Travaux effectués par les ″peigneurs de rochers″ à partir de 15 mètres Werken uitgevoerd door de ″rotskammers″ vanaf 15 meter hoogte in
de vide .......................................................................................................... 25 de ruimte ...................................................................................................... 25
Construction de cheminées d’usine .................................................... 40 Bouwen van fabrieksschoorstenen ...................................................... 40
Ce supplément de salaire est accordé aux ouvriers dont la spécialité Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd
est la construction de cheminées d’usine, à l’exclusion de ceux zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die
travaillant au sol. op de grond tewerkgesteld zijn.
Réparations en recherche effectuées aux revêtements de flèches de Herstellingen in opzoeking uitgevoerd aan de bekleding van toren-
tours et dômes ............................................................................................. 50 spitsen en koepels ....................................................................................... 50
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24701
Renouvellement des couvertures de flèches de tours et dômes, Vernieuwing van dakbedekkingen van torenspitsen en koepels,
lorsqu’il n’y a pas de corniche de base .................................................. 50 wanneer er kroonlijsten ontbreken .......................................................... 50
Réparations de cheminées d’usine ...................................................... 50 Herstellingen van fabrieksschoorstenen ............................................. 50
Ce supplément de salaire est accordé aux ouvriers dont la spécialité Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd
est la réparation de cheminées d’usine, à l’exclusion de ceux travaillant zijn in het herstellen van fabrieksschoorstenen met uitzondering van
au sol. hen die op de grond tewerkgesteld zijn.
Pose, enlèvement et entretien de coqs d’église ............................... 100 Plaatsen, wegnemen en onderhouden van torenhanen ............... 100
Pose et réparations de couvertures sur châssis à molettes ........... 100 Plaatsen en herstellingen van dakbekledingen op rollend
raam ........................................................................................................... 100
Construction de réfrigérants en béton monolithe : Bouwen van koeltorens in monolietbeton :
- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c08e612312e2041214b4815 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20
- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30
- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40
La hauteur est toujours calculée à partir du radier. De hoogte wordt altijd berekend van de funderingsplaat af.
Travaux de gros œuvre (immeubles-tours et buildings) effectués en In de hoogte uitgevoerde ruwbouwwerken (toren- en flatgebouwen),
hauteur, si celui qui les exécute se trouve directement au-dessus du wanneer degene die deze werken uitvoert zich rechtstreeks in de
vide : ruimte bevindt :
- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10
- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20
- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30
- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40
Le placement et l’enlèvement d’échafaudages : Het oprichten en het afbreken van steigers:
- au-dessus de 10 mètres de vide ........................................................ 10 - meer dan 10 meter in de ruimte ....................................................... 10
- au-dessus de 15 mètres de vide ........................................................ 25 - meer dan 15 meter in de ruimte ....................................................... 25
Pour le métier de plafonnage seulement : travail aux corniches, sur Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders,
échelles, passerelles, ponts et échafaudages suspendus ...................... 10 hangende loopplanken, hangbruggen en hangsteigers ....................... 10
Pour les peintres : le travail aux corniches à l’aide de l’échelle à Voor de schilders : het werk aan dakgoten met behulp van de
crochet dite ″échelle à corniche″, la dite corniche se trouvant à haakladders, ″dakgootladder″ genaamd waarbij genoemde dakgoot
minimum 15 mètres du sol ....................................................................... 10 zich ten minste 15 meter boven de grond bevindt .............................. 10
Pour les plombiers-zingueurs seulement : travaux aux corniches Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-167b1a9f743ac0ebbba20037 (cited by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
au-dessus du vide et à plus de 15 mètres de hauteur pour autant de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich
que les ouvriers se trouvent sur des échelles suspendues, bevinden op hangladders, hangende loopplanken, hangbruggen of
des passerelles suspendues, des ponts suspendus ou des échafaudages hangsteigers ................................................................................................. 10
suspendus ..................................................................................................... 10
Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten.
Les suppléments de salaires pour le placement et l’enlèvement De loonbijslagen voor het oprichten en het afbreken van steigers
d’échafaudages au-dessus de 15 mètres de vide et pour le travail aux meer dan 15 meter in de ruimte en voor werken aan dakgoten op
corniches, sur échelles, passerelles, ponts et échafaudages suspendus ne hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn
sont pas applicables aux travaux exécutés par des ouvriers couvreurs. niet van toepassing voor de werken uitgevoerd door de dakdekkers.
Les pourcentages indiqués doivent être calculés sur le salaire De aangeduide percentages moeten berekend worden op het rege-
conventionnel et ne doivent être payés qu’aux seuls ouvriers travaillant lingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die
aux diverses hauteurs citées et pour les heures consacrées à ces travaux. werken op de verschillende aangeduide hoogten en voor de uren die
aan deze werken besteed worden.
II. Travaux insalubres, incommodes ou pénibles II. Ongezonde, hinderlijke of lastige werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-66bcf6b3bc44746783360b19 (context by lk-a781b8a8-0acb-4a8c-8d11-03890337b73b)

```text
Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens
de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de
sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd.
réellement effectués.
A. Liste des travaux insalubres A. Lijst der ongezonde werken
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Travail au chalumeau à gaz ou à l’arc électrique sur métaux ayant été Werken met de steekvlam met gas of met elektrische boogvlam op
peints, galvanisés ou plombés .................................................................. 10 geschilderde, gegalvaniseerde of verloodde metalen .......................... 10
Travaux de peinture au pistolet et de vaporisation ......................... 10 Pistoolschilderwerken en verstuivingwerken .................................. 10
Travail au pistolet dans les travaux de plafonnage ......................... 10 Het werk met pistool in de stukadoorwerken ................................. 10
Nettoyage au jet de sable ...................................................................... 10 Reinigen met zandstralen ...................................................................... 10
Travail effectué par les ouvriers affectés à l’épandage à la lance de Werk uitgeoefend door arbeiders die met de spuit koolwaterstof-
produits hydrocarbonés (goudron ou bitume) sous forme liquide et houdende producten (teer of bitumen) in de vorm van vloeistof en
sous pression ou qui sont en contact direct avec ces produits .......... 10 onder druk spreiden, of die rechtstreeks in contact komen met die
producten ..................................................................................................... 10
Travail à la disqueuse si le travail est fait de manière continue Het werken met een snijschijf als tenminste 1 uur lang ononder-
pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10
Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5
Manipulation du ciment en vrac lorsqu’il n’y a pas d’installations Behandeling van los cement wanneer er geen speciale installaties zijn
spéciales et que l’ouvrier est sérieusement exposé aux poussières de en de arbeider ernstig blootgesteld is aan stuivend cement ........... 12,5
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

### pc124-cao-2011-10-13-conditions p-ac0faafb8a5de6bd4f7f48a5 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
-leidingen: al de monteerders-lassers; les: tous les monteurs-soudeurs;
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 7
f) in de ondernemingen voor stukadoors-, cernent- en f) dans les entreprises s'occupant de plafonnage, ci-
voegwerk en in die waar ornemanisten en stafwer- mentage, rejointoyage et dans celles occupant des
kers tewerkgesteld zijn: de geschoolde arbeiders ornemanistes et staffeurs: les ouvriers qualifiés dé-
"stukadoorsafschrijvers van lijstwerk" en "similistuk- nommés "plafonneurs-traceurs de moulures" et "pla-
adoors" genaamd. fonneurs de simili".
Onder "afschrijver van lijstvverk" wordt verstaan de Par "traceur de moulures" on entend l'ouvrier capable
arbeider die de nodige bekwaamheid bezit om zelf de prendre toutes les dispositions nécessaires pour
het lijstwerk af te schrijven en uit te voeren en hiertoe tracer et exécuter lui-même des moulures.
al het nodige te doen.
g) in de ondernemingen voor afbraak en/of verwij- g) dans les entreprises de démolition et/ou de retrait
dering van asbest of van asbesthoudende materi- d'asbeste ou de matériaux contenant de l'asbeste:
alen: de arbeiders die zelfstandig de werkplaats kun- les ouvriers qui peuvent préparer le chantier d'une
nen klaarmaken. manière indépendante.
```

### pc124-cao-2011-10-13-conditions p-7668530130a39db10013edce (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Artikel 11. Graad van beroepsbekwaamheid van ge- Article 11. Degré de qualification professionnelle
schoolde arbeiders die tewerkgesteld zijn in de on- pour les ouvriers qualifiés occupés par les entrepri-
dernemingen van schrijn- en timmerwerk, steenhou- ses de menuiserie et charpentes, de taille de pierre,
werij, marmerbewerking, schilder- en decorwerk. de marbrerie, de peinture et décor.
In de ondernemingen van schrijn- en timmerwerk ku- Dans les entreprises de menuiserie et de charpentes
nen de geschoolde arbeiders, volgens de beoorde- en bois, les ouvriers qualifiés peuvent, selon l'appré-
ling van de werkgever een loonbijslag bekomen. ciation de l'employeur, obtenir un supplément de sa-
Deze bijslag wordt berekend op basis van het loon laire. Ce supplément est calculé sur la base du salai-
van de arbeider van de categorie III en de werkgever re de l'ouvrier de la catégorie III et le montant est
bepaalt het bedrag van deze loonbijslag. laissé à l'appréciation de l'employeur.
De zogenaannde "eerste frezers" kunnen evenwel Toutefois, les ouvriers dénommés "premiers tou-
recht hebben op een loonbijslag van tén minste 10% pieurs" peuvent avoir droit à un supplément de salai-
berekend op basis van het loon van de arbeider van re d'au moins 10% calculé sur la base du salaire de
de categorie l'ouvrier de la catégorie III.
In de ondernemingen van marmerbewerking en in Dans les entreprises de marbrerie et de taille de
diegene waar witte en blauwe steen wordt gehou- pierre bleue et blanche, les ouvriers qualifiés ont droit
wen, hebben de geschoolde arbeiders recht op een à un supplément de salaire. Ce supplément est cal-
loonbijslag. Deze bijslag wordt berekend op basis culé sur la base du salaire de l'ouvrier de la catégorie
van het loon van de arbeider van de categorie III en III et le montant est laissé à l'appréciation de l'em-
de werkgever bepaalt het bedrag van deze loonbij- ployeur.
```

### pc124-cao-2011-10-13-conditions p-eff2cf0878af2d4201320838 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
slag.
ln de ondernemingen van schilder- en decorwerk, Dans les entreprises de peinture et décor, les ou-
kunnen de geschoolde arbeiders naar de beoordeling vriers qualifiés peuvent obtenir, selon l'appréciation
van de werkgever een loonbijslag ontvangen. Deze de l'employeur, un supplément de salaire. Ce supplé-
bijslag wordt berekend op het loon van arbeider van ment est calculé sur la base du salaire de l'ouvrier de
de categorie III en de werkgever bepaalt het bedrag la catégorie III et le montant est laissé à l'apprécia-
van deze loonbijslag. tion de l'employeur.
```

### pc124-cao-2011-10-13-conditions p-8067b2b2f3dadbe5e6c624b2 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Artikel 12. Graad van beroepsbekwaamheid van de Article 12. Degré de qualification professionnelle
arbeiders die zekere taken of functies eigen aan het pour les ouvriers exerçant certaines tâches ou fonc-
werk van stortklaar beton uitvoeren. tions inhérentes au travail du béton préparé.
De taken en functies van de arbeiders die zich bezig- Les tâches et fonctions des ouvriers qui s'occupent
houden met de bereiding of het vervoer van stort- de la fabrication et/ou du transport du béton préparé
klaar beton en met het onderhoud worden beloond ainsi que de l'entretien sont rémunérées au niveau
aan het niveau dat tegenover hun kwalificatie staat: de la qualification figurant en regard de chacune d'el-
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 8
les:
a) arbeiders die zich bezighouden met de bereiding a) ouvriers occupés à la fabrication et/ou au transport
en/of vervoer van stortklaar beton: du béton préparé:
categorie I: werklui belast met het schoonmaken - catégorie I: préposés au nettoyage des cours, lo-
van binnenplaatsen, lokalen, eetzalen, sanitair, caux, réfectoires, sanitaires, passerelles et gara-
transportbanden en garages; ges;
- categorie II: laders, lossers; - catégorie II: chargeurs, déchargeurs;
- categorie III: hulp bij de productie, hulp bij de catégorie III: aide à la production, aide aux pom-
pomp, hulplaborant, nieuwkomers in het beroep pes, aide laborantin, nouveaux entrants dans le
van betonmixerchauffeur en pompbedienaar; métier de chauffeur camion-mixer et de préposé
aux pompes;
categorie IV: betonmixerchauffeur en pompbe- - catégorie IV: chauffeur camions-mixer et préposé
```

### pc124-cao-2014-06-12-worker-categories p-cdf6e9aff1e7d964f9ae0119 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
-leidingen: al de monteerders-lassers; les: tous les monteurs-soudeurs;
f) in de ondernemingen voor stukadoors-, cernent- en f) dans les entreprises s'occupant de plafonnage, ci-
voegwerk en in die waar ornemanisten en stafwer- mentage, rejointoyage et dans celles occupant des
kers tewerkgesteld zijn: de geschoolde arbeiders ornemanistes et staffeurs: les ouvriers qualifiés dé-
"stukadoorsafschrijvers van lijstwerk" en "similistuk- nommés "plafonneurs-traceurs de moulures" et "pla-
adoors" genaamd. fonneurs de simili".
Onder "afschrijver van lijstwerk" wordt verstaan de Par "traceur de moulures" on entend l'ouvrier capable
arbeider die de nodige bekwaamheid bezit om zelf de prendre toutes les dispositions nécessaires pour
het lijstwerk af te schrijven en uit te voeren en hiertoe tracer et exécuter lui-même des moulures.
al het nodige te doen.
g) in de ondernemingen voor afbraak en/of verwij- g) dans les entreprises de démolition et/ou de retrait
dering van asbest of van asbesthoudende materi- d'asbeste ou de matériaux contenant de l'asbeste:
alen: de arbeiders die zelfstandig de werkplaats kun- les ouvriers qui peuvent préparer le chantier d'une
nen klaarmaken. manière indépendante.
Àrlikel 10. Graad van beroepsbekwaamheid van ge- Article 10. Degré de qualification professionnelle
schoolde arbeiders die tewerkgesteld zijn in de on- pour les ouvriers qualifiés occupés par les entrepri-
dernemingen van schrijn- en timmerwerk, steenhou- ses de menuiserie et charpentes, de taille de pierre,
werij, marmerbewerking, schilder- en decorwerk. de marbrerie, de peinture et décor.
In de ondernemingen van schrijn- en timmerwerk ku- Dans les entreprises de menuiserie et de charpentes
nen de geschoolde arbeiders, volgens de beoorde- en bois, les ouvriers qualifiés peuvent, selon l'appré-
```

### pc124-cao-2014-06-12-worker-categories p-97667117f5b89efadaa3cc46 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
ling van de werkgever een loonbijslag bekomen. ciation de l'employeur, obtenir un supplément de sa-
Deze bijslag wordt berekend op basis van het loon laire. Ce supplément est calculé sur la base du salai-
van de arbeider van de categorie III en de werkgever re de l'ouvrier de la catégorie III et le montant est
bepaalt het bedrag van deze loonbijslag. laissé à l'appréciation de l'employeur.
De zogenaamde "eerste frezers" kunnen evenwel Toutefois, les ouvriers dénommés "premiers tou-
recht hebben op een loonbijslag van ten minste 10% pleurs" peuvent avoir droit à un supplément de salai-
berekend op basis van het loon van de arbeider van re d'au moins 10% calculé sur la base du salaire de
de categorie III. l'ouvrier de la catégorie III.
In de ondernemingen van marmerbewerking en in Dans les entreprises de marbrerie et de taille de
diegene waar witte en blauwe steen wordt gehou- pierre bleue et blanche, les ouvriers qualifiés ont droit
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 7
wen, hebben de geschoolde arbeiders recht op een à un supplément de salaire. Ce supplément est cal-
loonbijslag. Deze bijslag wordt berekend op basis culé sur la base du salaire de l'ouvrier de la catégorie
van het bon van de arbeider van de categorie III en Ill et le montant est laissé à l'appréciation de l'em-
de werkgever bepaalt het bedrag van deze loonbij- ployeur.
slag.
In de ondernemingen van schilder- en decorwerk, Dans les entreprises de peinture et décor, les ou-
kunnen de geschoolde arbeiders naar de beoordeling vriers qualifiée peuvent obtenir, selon l'appréciation
van de werkgever een loonbijslag ontvangen. Deze de l'employeur, un supplément de salaire. Ce supplé-
bijslag wordt berekend op het bon van arbeider van ment est calculé sur la base du salaire de l'ouvrier de
```

### pc124-cao-2014-06-12-worker-categories p-962be97e12d8f45b9f0182ed (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
de categorie III en de werkgever bepaalt het bedrag la catégorie III et le montant est laissé à l'apprécia-
van deze loonbijslag. tion de l'employeur.
```

### fps-employment-posting-sheet-pc124-nl p-18eebf43e349d77f253fba54 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het
baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de
dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de
voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders
tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
PC 124 18
Laatste aanpassing: 13/10/2026
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige CAO
2.2.7.2 Categorieën van arbeiders
```

### fps-employment-posting-sheet-pc124-nl p-96d4ca69b9258b6768cb1cc8 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 11. In de ondernemingen van schrijn- en timmerwerk kunnen de geschoolde arbeiders, volgens de
beoordeling van de werkgever een loonbijslag bekomen. Deze bijslag wordt berekend op basis van het
loon van de arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
De zogenaamde "eerste frezers" kunnen evenwel recht hebben op een loonbijslag van tenminste 10%
berekend op basis van het loon van de arbeider van de categorie III.
2.2.7.3 Geldigheidsduur
```

### fps-employment-posting-sheet-pc124-en p-7dea1eff90987b8f87f8804f (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
JC 124 17
Latest modification: 13/10/2026
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies
2.2.7.2 Categories of blue collar workers
```

### fps-employment-posting-sheet-pc124-fr p-f7b9c11f4cdc795d4be71d6b (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 3. Une convention complémentaire régit certaines des conditions de travail des ouvriers occupés
à bord du matériel de dragage, ainsi que des ouvriers occupés à la déverse après confection des
digues, à l'exclusion de ceux occupés à la préparation de la déverse et au surhaussement des digues.
Une autre convention complémentaire régit certaines des conditions de travail des ouvriers occupés
dans les centrales à béton qui produisent et fournissent du béton préparé à des tiers.
CP 124 18
Dernière adaptation: 13/10/2026
Les cas non visés par ces conventions complémentaires tombent sous l'application de la présente
CCT.
2.2.7.2 Catégories d’ouvriers
```

### fps-employment-posting-sheet-pc124-fr p-787f9032cfdcf1d377d914ac (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 11. Dans les entreprises de menuiserie et de charpentes en bois, les ouvriers qualifiés peuvent,
selon l'appréciation de l'employeur, obtenir un supplément de salaire. Ce supplément est calculé sur la
base du salaire de l'ouvrier de la catégorie III et le montant est laissé à l'appréciation de l'employeur.
Toutefois, les ouvriers dénommés "premiers toupieurs" peuvent avoir droit à un supplément de salaire
d'au moins 10% calculé sur la base du salaire de l'ouvrier de la catégorie III.
2.2.7.3 Durée de validité
```

### fps-employment-posting-sheet-pc124-en p-c4d553fb5bbca9df40fa5cb1 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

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

### fps-employment-posting-sheet-pc124-en p-251ed14753465ac73626eff0 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 4. When the blue collar worker is employed on a building site that is far away from his place of
residence and returning home daily is impossible, the employer shall provide him proper boarding and
housing.
```

### fps-employment-posting-sheet-pc124-en p-39503ec3858501d21cafc093 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 5. The employer may discharge himself of his obligations provided for in art.4 by paying a
compensation for boarding and housing per day.
The compensations applicable from 1 July 2014 onwards are:
• Housing allowance: EUROS 12.47;
• Boarding Reimbursement: EUROS 26.11.
JC 124 23
Latest modification: 13/10/2026
These amounts are adapted at the beginning of each quarter to the evolution of the consumer price
index. The new rates of the allowances equal to the basic amounts multiplied by the new index and
divided by the initial index.
For the purposes of the 3rd paragraph shall apply:
• Basic amounts: the amount valid on 1 July 2014;
• The new index: the average of the indices of consumer prices for the first two months of the
quarter preceding the quarter in which the adjustment is made;
• The starting index: 100.355.
The amount of such compensations shall, however, be adjusted only when the linkage to the index has
the following repercussions:
a. increase or decrease with EUROS 0.02 for the housing allowance;
b. increase or decrease with EUROS 0.05 for the boarding allowance.
3.1.2 Validity
```

### fps-employment-posting-sheet-pc124-en p-c159ab0b42f9f54164fee580 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art.8. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period
3.2 Intervention in the travel expenses
CLA of 30 September 2019 (156421) (R.D. 06/09/2020 – B.O.G. 07/10/2020)
amended by the CLA of 5 February 2026 (198496) (The binding force has been requested.)
amended by CLA of 26 June 2023 (181686) (R.D. 01/09/2024 B.O.G. 07/01/2025)
art5§4 and art6 of CLA 156421 are amended by CLA 181686
```

### fps-employment-posting-sheet-pc124-en p-978a8636a5bbd65fa3ba785a (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 2. For work within the confines of petrochemical installations in operation, an indexed wage
supplement shall be paid. This wage supplement is fixed per 1 October 2001 at 0.466 EUR per hour.
```

### fps-employment-posting-sheet-pc124-fr p-ac99cfdccdfe9ea8d0499e3b (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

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

### fps-employment-posting-sheet-pc124-fr p-b34c658e79da1f0b87cb66b1 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 4. Lorsque l'ouvrier est occupé sur un lieu de travail situé à une telle distance de son domicile qu'il
ne peut rentrer journellement chez lui, l'employeur est tenu de lui fournir un logis et une nourriture
convenables
```

### fps-employment-posting-sheet-pc124-fr p-1eff2d88249700b155883a44 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 5. L'employeur peut se soustraire à l'obligation prévue à l'article 4, moyennant paiement, par jour
ouvrable, d'une indemnité de logement et d'une indemnité de nourriture.
Le montant des indemnités valables à partir du 1er juillet 2014 s'élève à :
• Indemnité de logement : 12,47 EUR ;
• Indemnité de nourriture : 26,11 EUR.
Ces montants sont adaptés au début de chaque trimestre à l'évolution de l’indice des prix à la
consommation. Les nouveaux montants des indemnités sont égaux aux montants de base, multipliés
par le nouvel indice et divisés par l’indice de départ
Pour l'application de l'alinéa 3, il faut entendre par :
• montants de base : les montants en vigueur au 1er juillet 2014 ;
• le nouvel indice : la moyenne des indices des prix à la consommation des deux premiers mois
du trimestre qui précède le trimestre au cours duquel l'adaptation a lieu;
• l'indice de départ : 100,355.
Toutefois, le montant de ces indemnités n'est modifié que lorsque l'incidence de la liaison à l'indice
implique les changements suivants :
a. une augmentation ou diminution de 0,02 EUR pour l'indemnité de logement ;
b. une augmentation ou diminution de 0,05 EUR pour l'indemnité de nourriture.
3.1.2 Durée de validité
```

### fps-employment-posting-sheet-pc124-fr p-a51072880fcf1d19696f7960 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 3. Ce supplément de salaire n’est octroyé que pour le temps consacré aux travaux exécutés sur
les lieux concernés.
2.2.9.2 Entrée en vigueur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2c0ae38e398888d86f59aae (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er janvier 2013 et cesse de produire ses effets le 31 décembre 2014. 1 januari 2013 en houdt op van kracht te zijn op 31 december 2014.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201112] [2015/201112]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014 conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à diverses condi- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tions de travail (1) diverse arbeidsvoorwaarden (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-0da968be700c53621d3c56b2 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
artikel 28;
23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2885f53596d5e439543c582 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à diverses conditions de travail. ten in het Paritair Comité voor het bouwbedrijf, betreffende diverse
arbeidsvoorwaarden.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-98757d8e8c1759f5d686f794 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Diverses conditions de travail Diverse arbeidsvoorwaarden
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123026/CO/124) onder het nummer 123026/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-690f3e0d762ca1fef3c8bb73 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
du 3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
CHAPITRE II. — Vêtements de protection HOOFDSTUK II. — Beschermingskleding
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-d7cb1aed208936c2a13a36d8 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-13894706699c67e8ae12d0c3 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
bre 1963 (Moniteur belge du 21 septembre 1963). verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad
van 21 september 1963).
Le paiement de l’indemnité pour usure d’outils est subordonné à la De betaling van de vergoeding wegens slijtage aan gereedschap
possession de la totalité des outils indiqués dans la liste. wordt afhankelijk gesteld van het bezitten van alle in de lijst
opgenomen werktuigen.
L’absence occasionnelle de certains outils non nécessaires à l’exécu- Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodza-
tion du travail du jour, ne peut être un motif de non-paiement de kelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag
l’indemnité. geen reden betekenen om de vergoeding niet te betalen.
Les indemnités doivent être payées deux fois par an, soit respective- De vergoedingen moeten tweemaal per jaar worden uitgekeerd, dit
ment au 15 avril et au 15 octobre (lorsque l’ouvrier cesse d’appartenir wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de
à l’entreprise, il faut lui payer la somme due en même temps que le arbeider niet meer tot het bedrijf behoort, dient men hem het
décompte final de salaire). verschuldigde bedrag uit te betalen tegelijk met de eindloon-
afrekening).
B. Fourniture d’outils B. Verlening van gereedschap
Les entreprises de gros œuvre sont tenues de fournir la totalité des De ruwbouwondernemingen zijn verplicht aan de grondwerkers en
outils dont les ouvriers terrassiers et ferrailleurs ont besoin pour ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun
effectuer leur travail. werk nodig hebben.
CHAPITRE IV. — Logement et nourriture HOOFDSTUK IV. — Kost en huisvesting
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-24a1683fb97071a42659221f (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 4. Lorsque l’ouvrier est occupé sur un lieu de travail situé à une Art. 4. Wanneer de arbeider werkzaam is op een werkplaats die zo
telle distance de son domicile qu’il ne peut rentrer journellement chez ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar
lui, l’employeur est tenu de lui fournir un logis et une nourriture huis kan terugkeren, moet de werkgever hem naar behoren kost en
convenables. huisvesting verstrekken.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-62a424969c50b5880c737b80 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 5. L’employeur peut se soustraire à l’obligation prévue à Art. 5. De werkgever kan zich door uitkering van een vergoeding
l’article 4, moyennant paiement, par jour ouvrable, d’une indemnité de voor kost en huisvesting per werkdag, van de verplichting voorzien bij
logement et d’une indemnité de nourriture. artikel 4 kwijten.
Le montant des indemnités valables à partir du 1er juillet 2014 s’élève De vergoedingen geldig vanaf 1 juli 2014 bedragen :
à:
- indemnité de logement : 12,47 EUR; - huisvestingsvergoeding : 12,47 EUR;
- indemnité de nourriture : 26,11 EUR. - kostvergoeding : 26,11 EUR.
Ces montants sont adaptés chaque trimestre à l’évolution de l’indice Deze bedragen worden bij het begin van elk kwartaal aangepast aan
des prix à la consommation. Les nouveaux montants des indemnités de evolutie van het indexcijfer der consumptieprijzen. De nieuwe
sont égaux aux montants de base, multipliés par le nouvel indice et bedragen van de vergoedingen zijn gelijk aan de basisbedragen
divisés par l’indice de départ. vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het
aanvangsindexcijfer.
Pour l’application de l’alinéa 3, il faut entendre par : Voor de toepassing van het 3de lid wordt verstaan onder :
- ″montants de base″ : les montants en vigueur au 1 juillet 2014;
er
- ″basisbedragen″ : de bedragen geldig op 1 juli 2014;
- ″le nouvel indice″ : la moyenne des indices des prix à la - ″het nieuwe indexcijfer″ : het gemiddelde van de indexcijfers van de
consommation des 2 premiers mois du trimestre qui précède le consumptieprijzen voor de eerste 2 maanden van het kwartaal
trimestre au cours duquel l’adaptation a lieu; voorgaand aan het kwartaal waarin de aanpassing gebeurt;
- ″l’indice de départ″ : 100,355. - ″het aanvangsindexcijfer″ : 100,355.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3a91be3ac39eb5894fabed00 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Toutefois, le montant de ces indemnités n’est modifié que lorsque Het bedrag van die vergoedingen wordt evenwel slechts aangepast
l’incidence de la liaison à l’indice implique les changements suivants : wanneer de koppeling aan het indexcijfer volgende weerslag heeft :
a) une augmentation ou diminution de 0,02 EUR pour l’indemnité de a) verhoging of verlaging met 0,02 EUR voor de huisvestings-
logement; vergoeding;
b) une augmentation ou diminution de 0,05 EUR pour l’indemnité de b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding.
nourriture.
CHAPITRE V. — Frais liés à la sélection médicale et au tachygraphe HOOFDSTUK V. — Kosten verbonden aan medische schifting en tachograaf
```

### fps-employment-posting-sheet-pc124-fr p-274536de03295477ba07d998 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 8. La présente convention collective de travail entre en vigueur le 1er juillet 2014. Elle est conclue
pour une durée indéterminée.
CP 124 25
Dernière adaptation: 13/10/2026
3.2 Frais de déplacement
CCT du 30 septembre 2019 (156421) (A.R. 06/09/2020 -M.B. 07/10/2020)
modifié par la CCT du 5 février 2026 (198496) (La force obligatoire est demandée.)
modifiée par la CCT du 26 juin 2023 (181686) (A.R. 01/09/2024 – M.B. 07/01/2025
(Art5§4 et art6 sont modifiés par la CCT 181686)
(Art6 est modifié par la CCT 198496)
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

