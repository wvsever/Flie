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
  "seconds": 14.9,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 }
]
```

## lk-05454704-4d1f-4ba7-94f5-080ba88ab062

- inputSha256: `ed546c90ca8c4236620c92674309aa0bd3f4de0edd5007dceae85507a3bd9f60`
- dependencyDigests: `{}`
- passages: economic-growth-social-cohesion-act-2018-03-26/p-25fe60fca0642f935065d107 (context), economic-growth-social-cohesion-act-2018-03-26/p-2a1735492197e926af86c112 (cited), economic-growth-social-cohesion-act-2018-03-26/p-3e5318dd317914cb8317a67e (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-32c278e0d843876193942920 (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-909115e5d634a1c6f3e64552 (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-351c763d0ae49de5e5ecd4ec (context), circular-2020-c-38-withholding-exemption-construction-teams/p-fb6c49377876ce144a0ee430 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-b1e112499b5cb78b3bdeef2a (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-be9a75684acc2399f2128642 (context), itc-royal-decree-art-95-2-historical/p-157ff5b71537d1cbf0310091 (context), itc-royal-decree-art-95-2-historical/p-b832327fcc19f06f342dfb7a (cited), itc-royal-decree-art-95-2-historical/p-0fbe1d2f2e62ce3b7003b6db (context), itc-royal-decree-art-95-2-historical/p-32066e4eb1ef9733b390d30f (context), itc-royal-decree-art-95-2-historical/p-e79243d24847a147c2edd324 (cited), itc-royal-decree-art-95-2-historical/p-97ee3b20d507fdb3b1c1fca5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05454704-4d1f-4ba7-94f5-080ba88ab062","kind":"financial","title":"Historical, 1 January 2020 to 31 March 2022: construction team-work exemption of 18% of the eligible taxable remuneration (art. 275/5, § 5 WIB 92)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-2a1735492197e926af86c112","quote":"Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct."},{"id":"e2","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-2a1735492197e926af86c112","quote":"Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen."},{"id":"e3","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-909115e5d634a1c6f3e64552","quote":"a. 3 % van de bezoldigingen betaald of toegekend vanaf 01.01.2018;\nb. 6 % van de bezoldigingen betaald of toegekend vanaf 01.01.2019;\nc. 18 % van de bezoldigingen betaald of toegekend vanaf 01.01.2020."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b1e112499b5cb78b3bdeef2a","quote":"Het bedrag van de vrijstelling is beperkt tot de bedrijfsvoorheffing die op de in aanmerking te nemen bezoldigingen (FAQ 18) werkelijk werd ingehouden."},{"id":"e5","sourceId":"itc-royal-decree-art-95-2-historical","passageId":"p-b832327fcc19f06f342dfb7a","quote":"voor de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde ondernemingen, aan 18 % van de overeenkomstig artikel 31"},{"id":"e6","sourceId":"itc-royal-decree-art-95-2-historical","passageId":"p-e79243d24847a147c2edd324","quote":"is van toepassing op de vanaf 01.04.2022 betaalde of toegekende bezoldigingen"}],"actor":{"text":"Qualifying employer in construction team work (art. 275/5, § 5 WIB 92).","evidenceIds":["e2"]},"action":{"text":"Need not pay over to the Treasury an amount of withheld withholding tax equal to 18 per cent of the total taxable remuneration of all the employees concerned together.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Guidance (circular 2020/C/38, FAQ 19): the exemption is limited to the withholding tax actually withheld on the eligible remuneration. The archived law of this period does not state that limit. The return rule of that time (art. 95/2, § 3, c, 7° KB/WIB 92) showed 18 per cent of the base without such a limit.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"18 per cent.","evidenceIds":["e1","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-f9606072-baa0-40f5-bc8b-616f45a5b745, which joined rules with different periods. This record holds the 18 per cent from 1 January 2020 to 31 March 2022. The original keeps its text and history.","Other periods: 3 per cent in 2018 (lk-3117214e-6aa6-4ecf-9145-dca406be4374), 6 per cent in 2019 (lk-527d4839-b4d6-4135-ad4f-080da99733ce), 18 per cent from 1 January 2020 (lk-05454704-4d1f-4ba7-94f5-080ba88ab062), from 1 April 2022 (lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4) and from 1 January 2027 with a correction factor (lk-6b67c2de-1de1-4267-b035-744c7577f464). This record is one of them.","The calculation base is in lk-af28442c-efe7-45ce-b7b3-15ea6f595905 and the conditions are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b. The 2018 and 2022 Acts are read as Justel texts, art. 275/5 and art. 95/2 KB/WIB 92 as FisconetPlus versions, not as authentic Gazette images.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f9606072-baa0-40f5-bc8b-616f45a5b745","evidenceIds":["e1","e2"],"note":"This record holds the 18 per cent from 1 January 2020 to 31 March 2022."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e1"],"note":"18 per cent from 1 January 2020."},"applicationUntil":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e6"],"note":"Exclusive: for remuneration paid or granted from 1 April 2022 the return shows the lower of 18 per cent and the tax withheld."},"verifiedOn":"2026-12-25"}}
```

## lk-057a7bdd-6eee-439e-a260-082dacbcd041

- inputSha256: `e5130062acd5193b5f0afacf8f4e5ce7683114b4a9460b44aa1e4bf3da7d44d5`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-ea7c083b2db29a66dfed7fe5 (context), employment-contracts-act-1978/p-20783b362f9a378287671cab (cited), employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-057a7bdd-6eee-439e-a260-082dacbcd041","kind":"financial","title":"FOD WASO guidance (not law): the employability budget of art. 39ter of the Employment Contracts Act is EUR 1,840 from 1 January to 31 December 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"evenals het budget bepaald door of krachtens artikel 39ter"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e6","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht"},{"id":"e7","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025)."}],"actor":{"text":"Worker dismissed by the employer with a theoretical notice of at least 30 weeks.","evidenceIds":["e1"]},"action":{"text":"Can use a one-off budget of EUR 1,840 for employability measures according to FOD WASO, instead of the base amount of EUR 1,800.","evidenceIds":["e6","e1"]},"conditions":[{"text":"The conditions and exceptions of art. 39ter apply: dismissal by the employer with a theoretical notice of at least 30 weeks, and no dismissal in a restructuring under the Generation Pact Act (see lk-92a95cf9-b547-4644-a79b-cd465c07e596).","evidenceIds":["e1","e2"]}],"timing":[{"text":"The budget is adjusted every year to the index of conventional wages of white-collar workers of the third quarter; new amounts apply from 1 January of the following year (art. 131). The 2026 amount therefore ends on 31 December 2026.","evidenceIds":["e3","e4","e5"]}],"quantities":[{"text":"EUR 1,840.","evidenceIds":["e6"]}],"limitations":["FOD WASO refers to the Belgian Official Gazette of 13 November 2025; that notice is not archived, so the amount rests on guidance only.","The amount from 1 January 2027 is not archived and is unknown here.","Neither text says which date decides which yearly amount applies (dismissal, request or use of the budget).","Split on 25 December 2026 from lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2; this record states only the indexed amount for 2026.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e6","e7"],"note":"Date given by FOD WASO."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3","e5"],"note":"Exclusive: art. 131 sets a new amount from 1 January of each following year."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2","evidenceIds":["e6"],"note":"Successor for the indexed amount for 2026."}]}
```

## lk-0ba184ee-a28e-4e2f-9bfa-3fde7490b8e8

- inputSha256: `d279c3a5b29d27c991d57ebe63afc96ca94fc734719d2efba3a7c20d4f55412d`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-664e6f1c5e1c55e1c0fab0b9 (context), cao-deposit-notice-2026-04-23/p-9320b1da518dc0c7b8915b98 (cited), cao-deposit-notice-2026-04-23/p-a231cf63d9211762fbeb98bd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ba184ee-a28e-4e2f-9bfa-3fde7490b8e8","kind":"reference","title":"PC 124 deposit notice (2026) identifies agreement 199118: Constructiv special supplementary frost allowance, 1 October 2025 to 30 September 2027","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-9320b1da518dc0c7b8915b98","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.\n- onderwerp : Toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding\n- opheffing van overeenkomst nummer 181716 van 26/06/2023\n- geldigheidsduur : van 01/10/2025 tot 30/09/2027\n- registratienummer : 199118/CO/1240000."}],"actor":{"text":"PC 124 joint committee for the construction industry; Constructiv as paying fund.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199118 of 5 February 2026 on the grant by Constructiv of a special supplementary frost allowance, repealing 181716 of 26 June 2023.","evidenceIds":["e1"]},"timing":[{"text":"Term of the agreement according to the notice: 1 October 2025 to 30 September 2027. The notice does not show for which winters the allowance is paid.","evidenceIds":["e1"]}],"limitations":["Research package rq-8cc5dd3e200b6facd4a75d2139e8c229; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding and its content are no longer open: the agreement is archived (pc124-cao-2026-02-05-special-frost-allowance) and the royal decree of 22 October 2026 (Official Gazette of 12 November 2026, pc124-frost-allowance-cao-binding-2026-10-22, art. 1, passage p-e1b317f43f114b740cfd560b) makes it generally binding with the text annexed; annex art. 7 (p-ce04b1587e2c6c7ba1095a3a) confirms the term 1 October 2025 to 30 September 2027 and the repeal of 181716/CO/124 from 1 October 2025. The content (EUR 6.00 gross a day for bad-weather temporary unemployment with frost allowances in 1 October 2024 to 30 April 2025 and 1 October 2025 to 30 April 2026; payment in June 2026 and June 2027 from EUR 15) is recorded in lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5 and the binding decree in lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1; this record stays the deposit-notice reference. Under art. 26 of the 1968 Act, the clauses on individual relations of a joint-committee agreement bind non-signatory employers and workers within the committee's scope from 15 days after the art. 25 notice, unless a contrary clause is written into the individual employment contract; the royal decree now makes it generally binding.","Linked to temporary unemployment for frost (see Constructiv statutes art. 4, § 1, 2°). Conditions and amounts are in the agreement, not the notice; do not derive frost allowances from weather data.","No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-25: the term of the agreement is not the period in which frost days count: the allowance covers days until 30 April 2026 and gives no right for the winter of 2026-2027 (lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5). The binding decree is in lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1. An older change note was removed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-10-01","evidenceIds":["e1"],"note":"Start of the term in the deposit notice."},"applicationUntil":{"status":"KNOWN","value":"2027-10-01","evidenceIds":["e1"],"note":"Exclusive: the notice gives a term until 30 September 2027."},"verifiedOn":"2026-12-25"}}
```

## lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6

- inputSha256: `c366eaafc699f642cf4f77057440406ddb5463c408b8fc208682beb6798f405b`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-8f26bf312dffedcfcfff0e7f (context), cao-deposit-notice-2026-04-23/p-84e7a997708db3c0f5b5373e (cited), cao-deposit-notice-2026-04-23/p-c4ed2da57cb0153f1f146da6 (cited), cao-deposit-notice-2026-04-23/p-6d2c84fc3e7501fffe8a074b (context), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-05dd64ab29af16815a973541 (cited), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-3fb00dcb7bcb3def0e21ee98 (context), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-bba252cf242b79ed7c9b257b (cited), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-4541c1598ca6038525bb5fe3 (cited), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-c5681e1166909a0a8ba46ce3 (cited), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-581fe0c809601c7e856dc98e (cited), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-e4fabfbe5608ffb3d3521b58 (cited), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-7f9d6812116ab9dca89620bf (cited), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-bf8ea7a779f3003752e9b19d (context), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-9b7572772e515d8ae97ba001 (context), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-67ac9282e9a8a8bfb5e90464 (cited), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-b0a17ac7c210afae74db9eb2 (cited), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-8d69036945eba4341c118a9a (context), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-4224c4b9f32f64da8442746c (cited), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-625f66062a6b8aa853bb4423 (cited), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-a9f767263e28c9ba3a9078f0 (cited), pc124-cao-2026-03-19-landing-job-supplementary-allowance/p-5f4cdcb705a17aaa2371d341 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6","kind":"reference","title":"PC 124 agreement 199087, valid from 1 January 2026 to 31 December 2027: supplementary allowance from Constructiv of EUR 92.45 gross a month for a landing job with 1/5 time credit (deposit notice of 23 April 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-84e7a997708db3c0f5b5373e","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.\n- onderwerp : Aanvullende vergoeding ten laste van Constructiv bij een landingsbaan met 1/5de tijdskrediet\n- geldigheidsduur : van 01/01/2026 tot 31/12/2027"},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-c4ed2da57cb0153f1f146da6","quote":"- registratienummer : 199087/CO/1240000."},{"id":"e3","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-05dd64ab29af16815a973541","quote":"Neerlegging-Dépôt: 25/03/2026\nRegist. - Enregistr.: 07/04/2026\nW: 199087/CO/124"},{"id":"e4","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-4541c1598ca6038525bb5fe3","quote":"Artikel 3. Om recht te hebben op de Article 3. Pour avoir droit à l'indemnité\naanvullende vergoeding ten laste van complémentaire à la charge de Constructiv,\nConstructiv moet de arbeider gelijktijdig aan de l'ouvrier doit remplir simultanément les\nvolgende voorwaarden voldoen: conditions suivantes:\n1° Zijn arbeidsprestaties met 1/5de verminderd 1° Avoir réduit ses prestations de travail\nhebben in toepassing van artikel 8, § 1 van d'1/5ième en application de l'article 8, § 1er de\nde voormelde collectieve arbeidsovereen- la convention collective de travail n? 103\nI<omst nr. 103 van de Nationale précitée du Conseil national du travail;\nArbeidsraad;\n2° Recht hebben op een onderbrekings- 2° Avoir droit à une allocation d'interruption\nuitkerlng toegel<end door de RVA; octroyée par l'ONEM ;\n3° ln dienst zijn als arbeider in een 3° Être occupé comme ouvrier dans une\nonderneming bedoeld in artil<el1 tijdens zijn entreprise visée à l'article 'l \" pendant son\nlandingsbaan met 1/5de tijdsl<rediet; emploi de fin de carrière avec crédit-temps\nd'1 /5ième;\n4° Ten minste 15 jaar van zijn beroeps- 4° Avoir passé au moins 15 ans de sa carrière\nloopbaan doorgebracht hebben in dienst professionnelle au service d'une ou\nvan één of meerdere van de in artil<el1 plusieurs entreprises visées à l'article 1er au\nbedoelde ondernemingen bij de aanvang début de l'emploi de fin de carrière avec\nvan de landingsbaan met 1/5de tijdsl<rediet."},{"id":"e5","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-c5681e1166909a0a8ba46ce3","quote":"5° Ten minste 5 legitimatiel<aarten \"recht- 5° Avoir obtenu au minimum 5 cartes de\nhebbende\" hebben ontvangen tijdens de légitimation \"ayant droit\" au cours des 10\nlaatste 10 jaar die de aanvang van de dernières années précédant le début de\nlandingsbaan met 1/5de tijdsl<rediet l'emploi de fin de carrière avec crédit-\nvoorafgaan of 7 legitimatiel<aarten temps d'1/5ième ou 7 cartes de légitimation\n\"rechthebbende\" tijdens de laatste 15 jaar \"ayant droit\" au cours des 15 dernières\ndie de aanvang van de landingsbaan met années précédant le début de l'emploi de\n1/5de tijdsl<red iet voorafgaan;"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-c5681e1166909a0a8ba46ce3","quote":"6° Geen enkele bijkomende job uitoefenen in 6° N'exercer aucun emploi complémentaire\nhet kader van een flexi-jobarbeids- dans le cadre d'un contrat de travail flexi-\novereenkomst tijdens de landingsbaan met job pendant l'emploi de fin de carrière avec\n1/5de tijdskrediet."},{"id":"e7","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-e4fabfbe5608ffb3d3521b58","quote":"vergoeding is vastgesteld op 92,45 euro bruto complémentaire est fixé à 92,45 euros brut par\nper volledige kalendermaand van de mois calendrier complet de l'emploi de fin de\nlandingsbaan met 1/5de tijdskrediet. carrière avec crédit-temps d'1/5ième•\nVoor de kalendermaand waarin de Pour le mois calendrier au cours duquel\nlandingsbaan aanvangt of waarin ze wordt l'emploi de fin de carrière commence ou au\nstopgezet of gewijzigd in een ander stelsel van cours duquel il est arrêté ou transformé en un\ntijdskrediet, wordt de aanvullende vergoeding autre régime de crédit-temps, l'indemnité\npro rata uitbetaald."},{"id":"e8","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-e4fabfbe5608ffb3d3521b58","quote":"Artil<el 7. Deze aanvullende vergoeding valt ten Article 7. Cette indemnité complémentaire est\nlaste van Constructiv en wordt betaald door de à charge de Constructiv et est payée par les\nvakorganisaties die deze collectieve arbeids- organisations syndicales signataires de la\novereenkomst ondertekenen of door présente convention collective de travail ou par\nConstructiv. Constructiv.\nDe aanvullende vergoeding wordt maandelijks L'indemnité complémentaire est versée\nuitbetaald uiterlijl< de ts= van de maand die mensuellement, au plus tard le 15e du mois\nvolgt op de kalendermaand waarop de suivant le mois calendrier auquel l'indemnité se\nvergoeding betrekking heeft."},{"id":"e9","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-7f9d6812116ab9dca89620bf","quote":"opgestart worden uiterlijk vanaf januari 2027 of dérogation à l'alinéa précédent, au plus tard à\nvroeger als Constructiv eerder klaar zou zijn om partir de janvier 2027 ou plus tôt si Constructiv\ntot uitbetaling over te gaan. De uitbetaling van est prêt à procéder au paiement auparavant. Le\nde vergoedingen voor de intussen verlopen paiement des indemnités pour les mois civils\nkalendermaanden zal geregulariseerd worden déjà écoulés sera régularisé au cours du mois\nin de maand waarin de uitbetalingen worden où les paiements débuteront."},{"id":"e10","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-67ac9282e9a8a8bfb5e90464","quote":"Ze treedt in werking op 1 januari 2026 en houdt Elle entre en vigueur le 1er janvier 2026 et expire\nop van kracht te zijn op 31 december 2027."},{"id":"e11","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-c5681e1166909a0a8ba46ce3","quote":"Artil<el 4. Als de arbeider in de loop van zijn Article 4. Si, au cours de son emploi de fin de\nlandingsbaan voldoet aan de voorwaarde van carrière, l'ouvrier remplit la condition des 15\n15 jaar beroepsloopbaan, bedoeld in années de carrière professionnelle visée à\nartikel3,4°, heeft hij recht op de aanvullende l'article 3, 4°, il a droit à l'indemnité"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-581fe0c809601c7e856dc98e","quote":"vergoeding vanaf 1 januari van het jaar volgend complémentaire à partir du t \" janvier de\nop het refertejaar waarop de laatst benodigde l'année suivant l'année de référence à laquelle\nlegitimatiekaart \"rechthebbende\" betrekking se rapporte la dernière carte de légitimation\nheeft (of vanaf de aanvangsdatum van de \"ayant droit\" requise (ou à partir de la date de\nlandingsbaan als die zich later situeert). début de l'emploi de fin de carrière si celle-ci\nest postérieure).\nArtil<el 5. Als de arbeider in de loop van zijn Article 5. Si, au cours de son emploi de fin de\nlandingsbaan voldoet aan de voorwaarde van carrière, l'ouvrier remplit la condition relative\nhet minimumaantal legitimatiekaarten in de au nombre minimum de cartes de légitimation\nlaatste jaren, bedoeld in artikel 3, 5°, heeft hij au cours des dernières années, visée à l'article\nrecht op de aanvullende vergoeding vanaf 3, 5°, il a droit à l'indemnité complémentaire à\n1 januari van het jaar volgend op het refertejaar partir du 1er janvier de l'année suivant l'année de\nwaarop de laatst benodigde legitimatiekaart référence à laquelle se rapporte la dernière\n\"rechthebbende\" betrekking heeft (of vanaf de carte de légitimation \"ayant droit\" requise (ou à\naanvangsdatum van de landingsbaan als die partir de la date de début de l'emploi de fin de\nzich later situeert). carrière si celle-ci est postérieure)."},{"id":"e13","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-bba252cf242b79ed7c9b257b","quote":"De aanvullende vergoeding wordt toegel<end L'indemnité complémentaire est accordée tant\nzowel aan de arbeiders die al in een aux ouvriers qui sont déjà dans un emploi de fin\nlandingsbaan met 1/5detijdsl<redietzitten op het de carrière avec crédit-temps d'1/5ième au\nogenblil< van de inwerl<ingtreding van deze moment de l'entrée en vigueur de la présente\ncollectieve arbeidsovereenkomst (voor de convention collective de travail (pour la période\nperiode vanaf de inwerkingtreding van deze à compter de l'entrée en vigueur de la présente\novereenkomst) als aan de arbeiders die in de convention) qu'aux travailleurs qui débutent un\nloop van de geldigheidsduur van deze emploi de fin de carrière avec crédit-temps\ncollectieve arbeidsovereenl<omst een d'1/5ième au cours de la durée de validité de la\nlandingsbaan met 1/5de tijdsl<rediet opstarten. présente convention collective de travail."},{"id":"e14","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-b0a17ac7c210afae74db9eb2","quote":"Artikel 10. Met betrekking tot de voorwaarde"},{"id":"e15","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-b0a17ac7c210afae74db9eb2","quote":"Als Constructiv vaststelt dat de betrokkene zich"},{"id":"e16","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-b0a17ac7c210afae74db9eb2","quote":"vergoeding vanaf de datum waarop de flexi-job"},{"id":"e17","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-b0a17ac7c210afae74db9eb2","quote":"wordt aangevat. De onterecht genoten"},{"id":"e18","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-b0a17ac7c210afae74db9eb2","quote":"vergoedingen worden teruggevorderd."},{"id":"e19","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-4224c4b9f32f64da8442746c","quote":"Artikel 12. Het recht op de aanvullende"},{"id":"e20","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-4224c4b9f32f64da8442746c","quote":"vergoeding vervalt van zodra de arbeider zijn"},{"id":"e21","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-4224c4b9f32f64da8442746c","quote":"landingsbaan met 1/Sde tijdskrediet stopzet of"},{"id":"e22","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-4224c4b9f32f64da8442746c","quote":"wijzigt tot een ander stelsel van tijdskrediet."},{"id":"e23","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-625f66062a6b8aa853bb4423","quote":"Artikel 13. Als de arbeider naar een andere"},{"id":"e24","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-625f66062a6b8aa853bb4423","quote":"dienen bij Constructiv om de aanvullende"},{"id":"e25","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-a9f767263e28c9ba3a9078f0","quote":"Artikel 14. Het recht op de aanvullende"},{"id":"e26","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-a9f767263e28c9ba3a9078f0","quote":"vergoeding neemt in elk geval een einde vanaf"},{"id":"e27","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-a9f767263e28c9ba3a9078f0","quote":"pensioen ontvangt, zowel bij vervroegd"},{"id":"e28","sourceId":"pc124-cao-2026-03-19-landing-job-supplementary-allowance","passageId":"p-a9f767263e28c9ba3a9078f0","quote":"pensioen als op de wettelijke pensioenleeftijd."}],"actor":{"text":"PC 124 joint committee for the construction industry.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199087 of 19 March 2026 on a supplementary allowance paid by Constructiv for a landing job with one-fifth time credit. The archived text of the agreement charges the allowance to Constructiv; it is paid monthly by the signatory unions or by Constructiv, at the latest on the 15th of the month after the month it covers (art. 7).","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"The worker must meet all conditions at once (art. 3): a 1/5 reduction of work under art. 8, § 1 of NLC agreement no. 103; entitlement to an interruption benefit from the RVA/ONEM; employment as a manual worker in a PC 124 undertaking during the landing job; at least 15 years of the career with PC 124 undertakings at the start of the landing job.","evidenceIds":["e4"]},{"text":"At least 5 'rechthebbende' legitimation cards in the 10 years before the start of the landing job, or 7 in the 15 years before it (art. 3, 5°).","evidenceIds":["e5"]},{"text":"No additional job under a flexi-job contract during the landing job (art. 3, 6°).","evidenceIds":["e6"]},{"text":"A worker who moves to another PC 124 employer and asks that employer to continue the 1/5 landing job must also apply to Constructiv again to keep receiving the allowance (art. 13).","evidenceIds":["e23","e24"]}],"exceptions":[{"text":"Loss for a flexi-job (art. 10): the worker declares in the application form that he does not and will not hold an additional flexi-job during the landing job; if Constructiv finds that the art. 3, 6° condition is not met, the right to the allowance is lost from the date the flexi-job started and the allowance unduly received is recovered.","evidenceIds":["e14","e15","e16","e17","e18"]},{"text":"End when the landing job stops or changes (art. 12): the right ends as soon as the worker stops the 1/5 landing job or changes it to another time-credit scheme; the worker or his union must inform Constructiv immediately.","evidenceIds":["e19","e20","e21","e22"]},{"text":"End at pension (art. 14): the right ends in any case from the date the worker receives a pension, both an early pension and at the statutory pension age.","evidenceIds":["e25","e26","e27","e28"]}],"timing":[{"text":"Valid 1 January 2026 to 31 December 2027; concluded 19/03/2026, deposited 25/03/2026, registered 07/04/2026. The agreement text (art. 17) confirms the term.","evidenceIds":["e1","e3","e10"]},{"text":"Payments start at the latest from January 2027, or earlier if Constructiv is ready; months already elapsed are regularised in the month payments start (art. 7).","evidenceIds":["e9"]},{"text":"A worker who meets the 15-year career condition (art. 3, 4°) or the legitimation-card condition (art. 3, 5°) only in the course of the landing job is entitled from 1 January of the year following the reference year of the last required 'rechthebbende' legitimation card, or from the start date of the landing job if that is later (arts. 4 and 5).","evidenceIds":["e11","e12"]},{"text":"The allowance is granted both to workers already in a 1/5 landing job when the agreement enters into force (for the period from its entry into force, 1 January 2026) and to workers who start one during its term (art. 2).","evidenceIds":["e13","e10"]}],"quantities":[{"text":"Landing job with 1/5 time credit (reduction by one fifth).","evidenceIds":["e1"]},{"text":"EUR 92.45 gross per full calendar month of the landing job; paid pro rata for the month in which the landing job starts, stops or changes to another time-credit scheme (art. 6).","evidenceIds":["e7"]}],"limitations":["Research package rq-eb5b667d2ebdf53f20b3d1865a908e75; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, later amendments and current applicability are unverified; no binding royal decree for 199087 is archived. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","The allowance is charged to Constructiv and paid by the unions or Constructiv, not by the employer; the procedure (arts. 8, 9, 11, 15 and 16) is not summarised here; the end-of-right rules of arts. 10, 12 and 14 are recorded as exceptions. The new application after a move to another PC 124 employer (art. 13) is recorded as a condition; what happens to the allowance between the move and the new application is not stated. Other entries in the notice passages (removals, road transport) are outside scope.","Update 2026-12-10: the text of agreement 199087 is now archived (pc124-cao-2026-03-19-landing-job-supplementary-allowance, bilingual FOD WASO PDF); evidence e3-e10 quote its stamp, conditions (art. 3), amount (art. 6), payment (art. 7) and term (art. 17). The earlier limitation that amount and conditions were not in the archive no longer applies; the binding status is still not archived. Text extracted by OCR: quotes keep its errors (e.g. 'Artil<el', 'tijdsl<rediet').","LR5 improvement 2026-12-11: added the later start of entitlement when the art. 3, 4° or 5° condition is met during the landing job (arts. 4 and 5) and the coverage of landing jobs already running at entry into force (art. 2).","LR5 improvement 2026-12-11: arts. 10, 12 and 14 of 199087 (loss from the start of a flexi-job with recovery, end when the landing job stops or changes scheme, end at pension) added as exceptions with quotes; art. 13 (new application after a move to another PC 124 employer) added as a condition; the 'procedure' note narrowed to arts. 8, 9, 11, 15 and 16.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e10"],"note":"Art. 17 of the agreement. Payments start at the latest from January 2027 and cover the months already elapsed."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e10"],"note":"Exclusive: art. 17 gives 31 December 2027 as the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-1598c586-85c2-418c-bdc6-4279a9be706e

- inputSha256: `c4f4934bce46878c5634c73b0f2cd8e55790057ee145afa3f4a3fb480ca3ef17`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-607c66e2f1ee24230d5f0e01 (context), accidents-at-work-act-1971/p-73cc1a51b5debd01730d8e59 (cited), accidents-at-work-act-1971/p-8e159b3478147580a51c6efd (cited), accidents-at-work-act-1971/p-d5a44eb328160807ebc2bb94 (cited), accidents-at-work-act-1971/p-b25f2eb5860e2a40288fe31a (context), fedris-terminology-accidents-at-work/p-a245fe8636442d9884cf80fe (context), fedris-terminology-accidents-at-work/p-b7d56900a2caa83712689200 (cited), fedris-terminology-accidents-at-work/p-0a4edefe6c0a4fb39cb28fc0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1598c586-85c2-418c-bdc6-4279a9be706e","kind":"threshold","title":"Accidents at work from 1 January to 31 December 2025: compensation is calculated on an annual wage of at most EUR 55,841.37; the minimum basic wage is EUR 8,330.42 (Fedris guidance)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-73cc1a51b5debd01730d8e59","quote":"Overschrijdt het jaarloon het bedrag dat hierna wordt vermeld, dan komt het, voor de vaststelling van de vergoedingen en renten, slechts ten belope van dat bedrag in aanmerking"},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-d5a44eb328160807ebc2bb94","quote":"is het grensloon waarvan de vergoedingen en renten door de verzekeringsondernemingen worden ten laste genomen vastgesteld op 26 410 EUR."},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-d5a44eb328160807ebc2bb94","quote":"wordt ten laste genomen door"},{"id":"e4","sourceId":"fedris-terminology-accidents-at-work","passageId":"p-b7d56900a2caa83712689200","quote":"01.01.2025 55 841,37 € 8 330,42 €"},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-8e159b3478147580a51c6efd","quote":"zijn uitsluitend deze die van kracht zijn op de datum van het ongeval."},{"id":"e6","sourceId":"fedris-terminology-accidents-at-work","passageId":"p-b7d56900a2caa83712689200","quote":"01.01.2026 58 096,10 € 8 666,78 €"}],"actor":{"text":"Accident-at-work insurer or Fedris determining compensation and annuities.","evidenceIds":["e1","e2","e3"]},"action":{"text":"For an accident in 2025: takes the annual wage into account only up to EUR 55,841.37 when setting compensation and annuities.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The wage amounts used are exclusively those in force on the date of the accident.","evidenceIds":["e5"]}],"timing":[{"text":"For accidents from 1 January to 31 December 2025; the date of the accident decides, also when compensation is paid later.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Maximum basic wage EUR 55,841.37; minimum basic wage EUR 8,330.42.","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3, which joined rules with different periods. This record holds the amounts for accidents in 2025. The original keeps its text and history.","The amounts come from Fedris guidance (INSTRUCTION, not law). The notice that publishes them in the Belgian Official Gazette is not archived.","Fedris calls the second amount the minimum basic wage in general, whereas art. 39 of the Accidents at Work Act sets it for minors who are temporarily unable to work. Fedris adds that the basic wage may also not be lower than the minimum wages of collective agreements and the guaranteed average minimum monthly income.","The rule and the base amounts are in lk-741a77c3-da64-4ca0-8126-0def0a19af8a. Accidents in 2026: lk-ee4c6b3b-839b-46bb-a9d9-9124ea728e5e.","Art. 39 refers for the accident-date rule to the wage amounts 'bedoeld in het (eerste en) derde lid'; the minimum for minors stands in the second paragraph and is reached through the index paragraph ('deze loonbedragen'). Applying the accident-date rule to both amounts is the natural reading but it is a reading, not the literal text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e4"],"note":"Fedris table: amounts for accidents from 1 January 2025."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e6"],"note":"Exclusive: the last day is 31 December 2025. From 1 January 2026 the Fedris table gives new amounts."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3","evidenceIds":["e1"],"note":"This record holds the amounts for accidents in 2025."}]}
```

## lk-3117214e-6aa6-4ecf-9145-dca406be4374

- inputSha256: `79b5127ba83719ea87d40c48c769befec955f6f1882bc11d919dd900fdcb1c18`
- dependencyDigests: `{}`
- passages: economic-growth-social-cohesion-act-2018-03-26/p-25fe60fca0642f935065d107 (context), economic-growth-social-cohesion-act-2018-03-26/p-2a1735492197e926af86c112 (cited), economic-growth-social-cohesion-act-2018-03-26/p-3e5318dd317914cb8317a67e (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-32c278e0d843876193942920 (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-909115e5d634a1c6f3e64552 (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-351c763d0ae49de5e5ecd4ec (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-fb683b4f81c4023ebf6ee731 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-50068e189c17fd06c144ced6 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-fb6c49377876ce144a0ee430 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-b1e112499b5cb78b3bdeef2a (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-be9a75684acc2399f2128642 (context), economic-growth-social-cohesion-act-2018-03-26/p-4434867f3e7294df3bdb2112 (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-28ef80d0ef7cd01fe4af6aeb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3117214e-6aa6-4ecf-9145-dca406be4374","kind":"financial","title":"Historical, 2018: construction team-work exemption of 3% of the eligible taxable remuneration (art. 275/5, § 5 WIB 92)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-2a1735492197e926af86c112","quote":"Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen."},{"id":"e2","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-909115e5d634a1c6f3e64552","quote":"a. 3 % van de bezoldigingen betaald of toegekend vanaf 01.01.2018;\nb. 6 % van de bezoldigingen betaald of toegekend vanaf 01.01.2019;\nc. 18 % van de bezoldigingen betaald of toegekend vanaf 01.01.2020."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-50068e189c17fd06c144ced6","quote":"De vrijstelling van doorstorting van de bedrijfsvoorheffing is gelijk aan 3 % van de belastbare bezoldigingen van al de werknemers die in aanmerking komen voor deze steunmaatregel."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b1e112499b5cb78b3bdeef2a","quote":"Het bedrag van de vrijstelling is beperkt tot de bedrijfsvoorheffing die op de in aanmerking te nemen bezoldigingen (FAQ 18) werkelijk werd ingehouden."},{"id":"e5","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-3e5318dd317914cb8317a67e","quote":"Dit hoofdstuk is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend."},{"id":"e6","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-351c763d0ae49de5e5ecd4ec","quote":"De nieuwe maatregel is van toepassing op bezoldigingen betaald of toegekend vanaf 01.01.2018."},{"id":"e7","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-2a1735492197e926af86c112","quote":"Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct."}],"actor":{"text":"Qualifying employer in construction team work (art. 275/5, § 5 WIB 92).","evidenceIds":["e1"]},"action":{"text":"Need not pay over to the Treasury an amount of withheld withholding tax equal to 3 per cent of the total taxable remuneration of all the employees concerned together.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Guidance (circular 2020/C/38, FAQ 19): the exemption is limited to the withholding tax actually withheld on the eligible remuneration. The archived law of this period does not state that limit.","evidenceIds":["e4"]}],"quantities":[{"text":"3 per cent.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-f9606072-baa0-40f5-bc8b-616f45a5b745, which joined rules with different periods. This record holds the 3 per cent of 2018. The original keeps its text and history.","Other periods: 3 per cent in 2018 (lk-3117214e-6aa6-4ecf-9145-dca406be4374), 6 per cent in 2019 (lk-527d4839-b4d6-4135-ad4f-080da99733ce), 18 per cent from 1 January 2020 (lk-05454704-4d1f-4ba7-94f5-080ba88ab062), from 1 April 2022 (lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4) and from 1 January 2027 with a correction factor (lk-6b67c2de-1de1-4267-b035-744c7577f464). This record is one of them.","The calculation base is in lk-af28442c-efe7-45ce-b7b3-15ea6f595905 and the conditions are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b. The 2018 and 2022 Acts are read as Justel texts, art. 275/5 and art. 95/2 KB/WIB 92 as FisconetPlus versions, not as authentic Gazette images.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f9606072-baa0-40f5-bc8b-616f45a5b745","evidenceIds":["e1","e2"],"note":"This record holds the 3 per cent of 2018."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e5","e6"],"note":"Applies to remuneration paid or granted from 1 January 2018 (Act of 26 March 2018, art. 75)."},"applicationUntil":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e7"],"note":"Exclusive: 6 per cent from 1 January 2019."},"verifiedOn":"2026-12-25"}}
```

## lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c

- inputSha256: `4d9f663304c434ebe1af6c7a0e889aedfaa358289dea4362a59385fb997949d5`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-3a219d4181e6e7494907924a (context), employment-contracts-act-1978/p-0106a7dc2c31f62a0b3d9246 (cited), employment-contracts-act-1978/p-6e84e365305c5a137ed37b5f (cited), employment-contracts-act-1978/p-2400fd446a6de41f5c360b48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c","kind":"obligation","title":"Foster-parent leave for long-term placements: at most six weeks per foster parent plus extra weeks recorded separately, written notice one month ahead, start within twelve months and protection against dismissal (Employment Contracts Act, art. 30sexies, since 1 January 2019)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"eenmalig recht op pleegouderverlof gedurende een aaneengesloten periode van maximum zes weken."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"moet dit verlof een aanvang nemen binnen twaalf maanden volgend op de inschrijving van het kind"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-6e84e365305c5a137ed37b5f","quote":"moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het loon voor drie maanden"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-6e84e365305c5a137ed37b5f","quote":"pleegzorg waarvan bij aanvang duidelijk is dat het kind voor minstens zes maanden in hetzelfde pleeggezin bij dezelfde pleegouder of dezelfde pleegouders zal verblijven."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"dient het verlof ten minste een week of een veelvoud van een week te bedragen."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"De maximumduur van het pleegouderverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"tenminste 9 punten toegekend worden in de drie pijlers samen van de medisch-sociale schaal"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"De maximumduur van het pleegouderverlof wordt met twee weken per pleegouder verlengd ingeval van gelijktijdig onthaal van meerdere minderjarige kinderen naar aanleiding van een plaatsing in het kader van langdurige pleegzorg."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het pleegouderverlof te vermelden."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op pleegouderverlof doet ontstaan."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op pleegouderverlof gedurende een periode die ingaat twee maanden"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het pleegouderverlof."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-6e84e365305c5a137ed37b5f","quote":"De werkgever dient te bewijzen dat zulke redenen voorhanden zijn."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-6e84e365305c5a137ed37b5f","quote":"Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-6e84e365305c5a137ed37b5f","quote":"(1)<Ingevoegd bij W 2018-09-06/12, art. 3, 092; Inwerkingtreding : 01-01-2019>"}],"actor":{"text":"Employee appointed foster parent who takes in a minor child in long-term foster care.","evidenceIds":["e1","e5"]},"action":{"text":"Has a one-off right to continuous foster-parent leave, notifying the employer in writing at least one month ahead (shorter by agreement) by registered letter or a signed duplicate stating start and end dates, and handing over supporting documents by the start of the leave; the employer may not end the contract unilaterally from two months before until one month after the leave except for reasons unrelated to it.","evidenceIds":["e1","e3","e10","e11","e12","e13","e14"]},"conditions":[{"text":"Notice at least one month before the leave, in writing by registered letter or by a document whose duplicate the employer signs for receipt, stating the leave's start and end dates; the employer and employee may agree a shorter notice period.","evidenceIds":["e3","e10","e11"]},{"text":"The employee hands the employer the documents supporting the event that gives rise to the leave at the latest when the leave starts.","evidenceIds":["e12"]},{"text":"Dismissal protection: from two months before the leave is taken until one month after it ends, the employer may not act to end the contract unilaterally, except for reasons unrelated to taking the leave; the employer must prove such reasons.","evidenceIds":["e13","e14","e15"]}],"exceptions":[{"text":"Dismissal for reasons unrelated to taking the foster-parent leave is not barred; the employer bears the burden of proving those reasons.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Start within twelve months after the child's registration.","evidenceIds":["e2"]}],"quantities":[{"text":"Base: at most six weeks per foster parent, one continuous period; a shorter leave is one week or a multiple of a week. The extra weeks for the foster parents together are recorded separately: four until 31 December 2026 (lk-7e37c98a-899f-4462-9bde-b587c569701d), five from 1 January 2027 (lk-4c06d796-0254-4961-ada3-8b56c0ed504f).","evidenceIds":["e1","e6"]},{"text":"The maximum duration is doubled for a child with a physical or mental incapacity of at least 66% or a condition scoring at least 4 points in pillar 1, or at least 9 points over the three pillars, of the child-benefit medical-social scale.","evidenceIds":["e7","e8"]},{"text":"The maximum duration is extended by two weeks per foster parent when several minor children are taken in at the same time under long-term foster placement.","evidenceIds":["e9"]},{"text":"Lump sum for a dismissal in breach of the protection: three months' pay, in addition to any notice indemnity, not combined with indemnities of another special dismissal-protection procedure.","evidenceIds":["e4","e16"]},{"text":"Long-term foster care means a placement where it is clear at the outset that the child will stay at least six months in the same foster family with the same foster parent or parents.","evidenceIds":["e5"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked. Some characters in the quotations are damaged in the archived file and are kept as they are.","The words for \"before\" and \"one\" are damaged in the archived text of the protection period; \"two months before until one month after the leave\" follows from the surrounding text.","During the leave the employee receives a health-insurance benefit set by royal decree, and the King may keep the right to wages at the employer's expense for a part (§ 3); this is not stated as a claim here. The King may also set another starting point for the twelve months (§ 2).","Split on 25 December 2026 from lk-ec9b74cb-750b-47e4-bab8-a5a86df4da33; this record states only the rules of the leave apart from the number of extra weeks.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e17"],"note":"Art. 30sexies was inserted by the Act of 6 September 2018, in force on 1 January 2019; the archived text shows no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ec9b74cb-750b-47e4-bab8-a5a86df4da33","evidenceIds":["e1"],"note":"Successor for the rules of the leave apart from the number of extra weeks."}]}
```

## lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac

- inputSha256: `9ab8d892a2505d4a73f5be050e98ae519023762c2c3774217529e654d0e82a5b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9a274f2adab4901f1697823c (context), employment-contracts-act-1978/p-5790a50c273391848dfa73b1 (cited), employment-contracts-act-1978/p-2c0fc8ccebccaa5327cf0782 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac","kind":"obligation","title":"Adoption leave: four extra weeks for requests and leave from 1 January 2025 to 31 December 2026, on top of the maximum of six weeks per adoptive parent (Employment Contracts Act, art. 30ter, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"met vijf weken vanaf 1 januari 2027."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :\n1� met ��n week vanaf 1 januari 2019;\n2� met twee weken vanaf 1 januari 2021;\n3� met drie weken vanaf 1 januari 2023;\n4� met vier weken vanaf 1 januari 2025;\n5� met vijf weken vanaf 1 januari 2027."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, � 2, van het koninklijk besluit nr. 38 van 27 juli 1967"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"met vier weken vanaf 1 januari 2025;"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert."}],"actor":{"text":"Employee welcoming a minor child through adoption.","evidenceIds":["e1"]},"action":{"text":"Has a right to four extra weeks of adoption leave on top of the maximum of six weeks per adoptive parent. The four weeks are for the adoptive parent or for both adoptive parents together.","evidenceIds":["e1","e7","e3"]},"conditions":[{"text":"The request to the employer (art. 30ter, § 3) is made on or after 1 January 2025 and the leave starts on or after that date.","evidenceIds":["e7","e3","e4"]},{"text":"With two adoptive parents the extra weeks are divided between them, taking into account, where applicable, the leave of a self-employed co-parent under art. 18bis of royal decree no. 38 of 27 July 1967. The King may set how this is proved.","evidenceIds":["e8","e6","e9"]}],"exceptions":[{"text":"The King may set an earlier starting date for the second to fifth extra week.","evidenceIds":["e5"]}],"timing":[{"text":"The four weeks apply until the fifth extra week starts on 1 January 2027 (lk-d8b37195-10c2-4f59-8811-711cb7d0f863). A leave requested or started before 1 January 2027 does not get the fifth week, so a leave requested in 2026 that starts in 2027 keeps four extra weeks.","evidenceIds":["e7","e3","e2","e4"]},{"text":"Earlier steps: one extra week from 1 January 2019, two from 1 January 2021 and three from 1 January 2023, each under the same condition on the request and the start of the leave.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Four extra weeks, once for both adoptive parents together.","evidenceIds":["e7","e3","e8","e6","e9"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked. Some characters in the quotations are damaged in the archived file and are kept as they are.","Whether a royal decree set an earlier starting date for one of the extra weeks was not checked.","The basic six weeks, doubling for a child with a disability, extra weeks for several children, notice, benefit and protection against dismissal are in lk-5b514011-09c9-4b8e-8e58-e2212c7bf322.","Split on 25 December 2026 from lk-2faf3176-51fd-49de-aea1-860f1411fcf1; this record states only the four extra weeks (1 January 2025 to 31 December 2026).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7","e3"],"note":"art. 30ter, § 1, second paragraph, 4°."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2"],"note":"Exclusive: from 1 January 2027 the increase is five weeks."},"transitional":[{"text":"A leave requested or started before 1 January 2027 keeps four extra weeks, also for the part of the leave after that day.","evidenceIds":["e2","e4"]}],"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2faf3176-51fd-49de-aea1-860f1411fcf1","evidenceIds":["e7"],"note":"Successor for the four extra weeks (1 January 2025 to 31 December 2026)."}]}
```

## lk-4c06d796-0254-4961-ada3-8b56c0ed504f

- inputSha256: `a27b32c825a54d272729967c2c9ed9544020c3c01b118b6095e10ae74bbafeba`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-3a219d4181e6e7494907924a (context), employment-contracts-act-1978/p-0106a7dc2c31f62a0b3d9246 (cited), employment-contracts-act-1978/p-6e84e365305c5a137ed37b5f (cited), employment-contracts-act-1978/p-2400fd446a6de41f5c360b48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c06d796-0254-4961-ada3-8b56c0ed504f","kind":"obligation","title":"Foster-parent leave (long-term placement) from 1 January 2027: five extra weeks for requests made and leave starting from that day, on top of the maximum of six weeks per foster parent (Employment Contracts Act, art. 30sexies, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"eenmalig recht op pleegouderverlof gedurende een aaneengesloten periode van maximum zes weken."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-6e84e365305c5a137ed37b5f","quote":"pleegzorg waarvan bij aanvang duidelijk is dat het kind voor minstens zes maanden in hetzelfde pleeggezin bij dezelfde pleegouder of dezelfde pleegouders zal verblijven."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"Het pleegouderverlof van zes weken per ouder wordt als volgt opgetrokken voor de pleegouder of voor beide pleegouders samen :"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"met vier weken vanaf 1 januari 2025;"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"met vijf weken vanaf 1 januari 2027."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 4 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het pleegouderverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op pleegouderverlof van de andere pleegouder als bedoeld in artikel 18bis"}],"actor":{"text":"Employee appointed foster parent who takes in a minor child in long-term foster care.","evidenceIds":["e1","e2"]},"action":{"text":"Has a right to five extra weeks of foster-parent leave on top of the maximum of six weeks per foster parent. The five weeks are for the foster parent or for both foster parents together.","evidenceIds":["e1","e5","e3"]},"conditions":[{"text":"The request to the employer (art. 30sexies, § 4) is made on or after 1 January 2027 and the leave starts on or after that date.","evidenceIds":["e5","e3","e6"]},{"text":"With two foster parents the extra weeks are divided between them, taking into account, where applicable, the leave of a self-employed co-parent under art. 18bis of royal decree no. 38 of 27 July 1967. The King may set how this is proved.","evidenceIds":["e8"]}],"exceptions":[{"text":"The King may set an earlier starting date for the second to fifth extra week.","evidenceIds":["e7"]}],"timing":[{"text":"Until 31 December 2026 the increase is four weeks (lk-7e37c98a-899f-4462-9bde-b587c569701d). It stays four weeks for a leave that was requested or that started before 1 January 2027.","evidenceIds":["e5","e3","e4","e6"]}],"quantities":[{"text":"Five extra weeks, once for both foster parents together.","evidenceIds":["e5","e3","e8"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked. Some characters in the quotations are damaged in the archived file and are kept as they are.","Whether a royal decree set an earlier starting date for one of the extra weeks was not checked.","The basic six weeks, doubling for a child with a disability, extra weeks for several children, notice, benefit and protection against dismissal are in lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c.","Split on 25 December 2026 from lk-ec9b74cb-750b-47e4-bab8-a5a86df4da33; this record states only the five extra weeks (from 1 January 2027).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5","e3"],"note":"art. 30sexies, § 1, second paragraph, 5°."},"applicationUntil":{"status":"OPEN_ENDED","note":"Last step in the article; no end date in the archived text."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ec9b74cb-750b-47e4-bab8-a5a86df4da33","evidenceIds":["e5"],"note":"Successor for the five extra weeks (from 1 January 2027)."}]}
```

## lk-4e73aa46-efcb-4919-897d-d59f6222cddf

- inputSha256: `1b2c2a23bea491d436db9176dab92c68fad4a199a11e1214d66bdc4ef481527b`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-38a56466fc65fbb00296653d (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-0233d0f860b963e638b68827 (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-997f6c83a77691569a1ea9dd (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-605b714affdd3ccb5f8e105a (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment/p-372f921645dd7555416b39d1 (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27/p-4b9072ab2add3a4118dd8be5 (context), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27/p-3888a896ddacec7966480d4b (cited), pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27/p-6387241a269c4787a409ddcc (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-1c03b2465496a3f867e6b7fd (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-54a45c9dc22841b49021946f (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-afa9a84d7aecffce3f4adb75 (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-73028e25d3470d107b9f827f (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-9a01d73c435a55d7399d46ee (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-3298a2af99686c98c6c4200a (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-8206f6ad6663c1d3fcea4358 (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-91bac9621be7294ddc7e3267 (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-f6bf56e29a45eb6bc72129e8 (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-276cbb6470dfe3c3ab7bc5dc (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-fb5620e5abe2f0012dcc7640 (context), pc124-cao-2006-02-09-fbz-contribution/p-a62aae002e3b01b86450b873 (context), pc124-cao-2006-02-09-fbz-contribution/p-e2ae9596a79c95bbe4ce20b7 (cited), pc124-cao-2006-02-09-fbz-contribution/p-4d18492c68a21af2dc5df3ff (context), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-cao-2026-07-16-flexi-jobs/p-21bf352c5b2fae000b3f8bb1 (context), pc124-cao-2026-07-16-flexi-jobs/p-d0887930aeafcb8e61b6de9f (cited), pc124-cao-2026-07-16-flexi-jobs/p-a039de929563cba248f2d3cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e73aa46-efcb-4919-897d-d59f6222cddf","kind":"financial","title":"Calculation of the quarterly flat-rate contribution to Constructiv: per employer category the quarterly amount F times the sum of the performance fractions μ(c) (at most 1), and per worker not more than the highest quarterly amount that applies (agreement of 3 June 2004, art. 3, as replaced in 2006 and amended in 2017)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment","passageId":"p-0233d0f860b963e638b68827","quote":"2003, worden voor de berekening van de forfaitaire formules pour le calcul de la fraction des\nbijdrage de formules voor de berekening van de prestations IJ sont, pour le calcul de la cotisation\nprestatiebreuk IJ als volgt aangepast: forfaitaire, adaptées comme suit:\nVoor de tewerkstellingen die uitsluitend in Pour les occupations qui sont exclusivement\ndagen worden aangegeven, wordt de factor 'X' déclarées en jours, le facteur 'X' de la formule\nin de formule voor de berekening van de pour le calcul de la fraction des prestations IJ,\nprestatiebreuk IJ verhoogd met alle andere est augmenté de tous les autres jours déclarés\ndagen aangegeven als prestatiegegeven in de comme données relatives aux prestations dans\nDmfA, met inbegrip van de dagen gedekt door","id":"e2"},{"sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment","passageId":"p-372f921645dd7555416b39d1","quote":"Artikel 5. Met uitzondering van de bepalingen van Article 5. A l'exception des dispositions du\nhoofdstuk 3, wordt deze cao gesloten voor een chapitre 3, la présente CCT est conclue pour une\nonbepaalde duur en treedt in werking op 1 januari . durée indéterminée et entre en vigueur le t'\"\n2017. Ze heeft dezelfde opzeggingsmodaliteiten janvier 2017. Elle a des modalités de préavis\nals de cao die ze wijzigt. identiques à la CCT qu'elle modifie.","id":"e3"},{"sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27","passageId":"p-3888a896ddacec7966480d4b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij- Article 1er. Est rendue obligatoire la convention collective de travail\nlage overgenomen collectieve arbeidsovereenkomst van 12 okto- du 12 octobre 2017, reprise en annexe, conclue au sein de la\nber 2017, gesloten in het Paritair Comité voor het bouwbedrijf, tot Commission paritaire de la construction, fixant la cotisation forfaitaire\nvaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- due au ″Fonds de sécurité d’existence des ouvriers de la construction″\nzekerheid van de werklieden uit het bouwbedrijf″ en tot vaststelling et fixant le montant trimestriel de cette cotisation forfaitaire.\nvan het kwartaalbedrag van die forfaitaire bijdrage.\nBELGISCH STAATSBLAD — 27.07.2018 — MONITEUR BELGE 59507","id":"e4"},{"id":"e5","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-54a45c9dc22841b49021946f","quote":"gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″\nvan de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :\naangeduid, als volgt berekend :\nF x u (c) F x u (c)"},{"id":"e6","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-afa9a84d7aecffce3f4adb75","quote":"- u (c) = de som, per werkgeverscategorie, van alle tewerkstellingen - u (c) = la somme, par catégorie d’employeur, de toutes les\nbedoeld in dit artikel u (c) kan niet groter zijn dan 1. occupations visées au présent article, u (c) ne peut être supérieure à 1."},{"id":"e7","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-73028e25d3470d107b9f827f","quote":"Per arbeider mag de som van de resultaten van de per werkgevers- Par ouvrier, la somme des résultats de la formule visée au 1er alinéa\ncategorie toegepaste formule bedoeld in het 1e lid, niet hoger zijn dan et appliquée par catégorie d’employeur, ne peut être supérieure au\nhet hoogste kwartaalbedrag dat voor het kwartaal van toepassing is montant trimestriel le plus élevé qui est d’application pour le trimestre"},{"id":"e8","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-8206f6ad6663c1d3fcea4358","quote":"overgenomen collectieve arbeidsovereenkomst van 9 februari 2006, du 9 février 2006, reprise en annexe, conclue au sein de la Commission"},{"id":"e9","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-8206f6ad6663c1d3fcea4358","quote":"BELGISCH STAATSBLAD — 18.09.2006 − Ed. 2 — MONITEUR BELGE 47393"},{"id":"e10","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-276cbb6470dfe3c3ab7bc5dc","quote":"wijzigt, treedt in werking op 1 april 2006 en heeft dezelfde geldigheids- construction″, entre en vigueur le 1er avril 2006 et a une durée et des"},{"id":"e11","sourceId":"pc124-cao-2006-02-09-fbz-contribution","passageId":"p-e2ae9596a79c95bbe4ce20b7","quote":"226, 244 of 254 en met uitzondering van de caractéristique 'type de contrat d'apprentissage'\ntewerkstellingen waarvoor het kenmerk 'type est mentionnée, comme suit :\nleerovereenkomst' is aangeduid, als volgt"},{"id":"e12","sourceId":"pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment","passageId":"p-0233d0f860b963e638b68827","quote":"Artikel 2. Artikel 3, 2e lid, van de voormelde cao Article 2. L'article 3, alinéa 2 de la CCT du 3 juin\nvan 3 juni 2004 wordt vervangen door de volgende 2004 précitée, est remplacé par la disposition\nbepaling: suivante:"},{"id":"e13","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e14","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e15","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e16","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e17","sourceId":"pc124-cao-2026-07-16-flexi-jobs","passageId":"p-d0887930aeafcb8e61b6de9f","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"}],"actor":{"text":"PC 124 employers and temporary-work agencies in the employer categories 024, 026, 044, 054, 224, 226, 244 and 254.","evidenceIds":["e5"]},"action":{"text":"Calculate the contribution for each worker and employer category as F x μ(c), where F is the quarterly amount and μ(c) the sum of the performance fractions (prestatiebreuk) of the worker's employments in that category.","evidenceIds":["e5","e6"]},"conditions":[{"text":"The fraction is based on the days or hours declared for the worker in the DmfA, so the amount due can be lower than the full quarterly amount. Its formulas are in art. 3, second paragraph, last replaced in the archived texts by art. 2 of the agreement of 12 October 2017 (142822/CO/124).","evidenceIds":["e2","e12"]}],"exceptions":[{"text":"Employments with the DmfA characteristic 'type of apprenticeship contract' are left out of the flat-rate contribution (art. 3, first paragraph, of the agreement of 3 June 2004, as replaced by the agreement of 9 February 2006).","evidenceIds":["e5","e11"]},{"text":"Workers under a flexi-job contract, from 1 July 2026 to 30 June 2027: the contribution is not due for them (art. 6 of the PC 124 agreement of 15 October 2026, 202768/CO/124, and the agreement of 16 July 2026 that it replaced; full record with its limits: lk-a152829a-8c45-46fc-bb89-cc7000f202b0).","evidenceIds":["e13","e14","e15","e16","e17"]}],"timing":[{"text":"Binding force: the agreement of 9 February 2006 is generally binding under the royal decree of 5 August 2006 (Gazette 18 September 2006), its art. 2 from its entry into force on 1 April 2006. The agreement of 12 October 2017 is in force from 1 January 2017 for an indefinite period and generally binding under the royal decree of 27 June 2018 (Gazette 27 July 2018); art. 32 of the Act of 5 December 1968 limits the retroactive effect to one year before publication, so from 27 July 2017.","evidenceIds":["e8","e9","e10","e3","e4","e1"]}],"quantities":[{"text":"μ(c) is at most 1. Per worker the sum over the categories may not exceed the highest quarterly amount that applies for the quarter; where needed the highest result is reduced to that end.","evidenceIds":["e6","e7"]}],"limitations":["The quarterly amounts F are in lk-17cc968d-1970-42f2-986e-5f87cbad773c, lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d and lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5. The formulas of the performance fraction are not written out here.","The original agreement of 3 June 2004 (72150/CO/124) is not archived; art. 3 is read as replaced in 2006 and amended in 2017. Later amendments were not checked.","No royal decree making agreement 202768/CO/124 or 201194/CO/124 generally binding was found in the archive, so whether the flexi-job exception binds employers that are not members of a signatory organisation is not settled here.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Split on 25 December 2026 from lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45; this record states only the calculation of the flat-rate contribution per worker.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e3","e12"],"note":"Latest start among the parts stated: the present formulas of the performance fraction (agreement of 12 October 2017, art. 5). F x μ(c), the maximum of 1 and the limit per worker apply since 1 April 2006."},"applicationUntil":{"status":"OPEN_ENDED","note":"Indefinite period; no later replacement in the archive."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45","evidenceIds":["e6"],"note":"Successor for the calculation of the flat-rate contribution per worker."}]}
```

## lk-527d4839-b4d6-4135-ad4f-080da99733ce

- inputSha256: `1e729f9e4ff5f4781e2da7b0cb5de441acdd435cd198524037c5f07715dc3f98`
- dependencyDigests: `{}`
- passages: economic-growth-social-cohesion-act-2018-03-26/p-25fe60fca0642f935065d107 (context), economic-growth-social-cohesion-act-2018-03-26/p-2a1735492197e926af86c112 (cited), economic-growth-social-cohesion-act-2018-03-26/p-3e5318dd317914cb8317a67e (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-32c278e0d843876193942920 (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-909115e5d634a1c6f3e64552 (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-351c763d0ae49de5e5ecd4ec (context), circular-2020-c-38-withholding-exemption-construction-teams/p-fb6c49377876ce144a0ee430 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-b1e112499b5cb78b3bdeef2a (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-be9a75684acc2399f2128642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-527d4839-b4d6-4135-ad4f-080da99733ce","kind":"financial","title":"Historical, 2019: construction team-work exemption of 6% of the eligible taxable remuneration (art. 275/5, § 5 WIB 92)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-2a1735492197e926af86c112","quote":"Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct."},{"id":"e2","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-2a1735492197e926af86c112","quote":"Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen."},{"id":"e3","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-909115e5d634a1c6f3e64552","quote":"a. 3 % van de bezoldigingen betaald of toegekend vanaf 01.01.2018;\nb. 6 % van de bezoldigingen betaald of toegekend vanaf 01.01.2019;\nc. 18 % van de bezoldigingen betaald of toegekend vanaf 01.01.2020."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b1e112499b5cb78b3bdeef2a","quote":"Het bedrag van de vrijstelling is beperkt tot de bedrijfsvoorheffing die op de in aanmerking te nemen bezoldigingen (FAQ 18) werkelijk werd ingehouden."}],"actor":{"text":"Qualifying employer in construction team work (art. 275/5, § 5 WIB 92).","evidenceIds":["e2"]},"action":{"text":"Need not pay over to the Treasury an amount of withheld withholding tax equal to 6 per cent of the total taxable remuneration of all the employees concerned together.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Guidance (circular 2020/C/38, FAQ 19): the exemption is limited to the withholding tax actually withheld on the eligible remuneration. The archived law of this period does not state that limit.","evidenceIds":["e4"]}],"quantities":[{"text":"6 per cent.","evidenceIds":["e1","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-f9606072-baa0-40f5-bc8b-616f45a5b745, which joined rules with different periods. This record holds the 6 per cent of 2019. The original keeps its text and history.","Other periods: 3 per cent in 2018 (lk-3117214e-6aa6-4ecf-9145-dca406be4374), 6 per cent in 2019 (lk-527d4839-b4d6-4135-ad4f-080da99733ce), 18 per cent from 1 January 2020 (lk-05454704-4d1f-4ba7-94f5-080ba88ab062), from 1 April 2022 (lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4) and from 1 January 2027 with a correction factor (lk-6b67c2de-1de1-4267-b035-744c7577f464). This record is one of them.","The calculation base is in lk-af28442c-efe7-45ce-b7b3-15ea6f595905 and the conditions are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b. The 2018 and 2022 Acts are read as Justel texts, art. 275/5 and art. 95/2 KB/WIB 92 as FisconetPlus versions, not as authentic Gazette images.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f9606072-baa0-40f5-bc8b-616f45a5b745","evidenceIds":["e1","e2"],"note":"This record holds the 6 per cent of 2019."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e1"],"note":"6 per cent from 1 January 2019."},"applicationUntil":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e1"],"note":"Exclusive: 18 per cent from 1 January 2020."},"verifiedOn":"2026-12-25"}}
```

## lk-5b514011-09c9-4b8e-8e58-e2212c7bf322

- inputSha256: `b3ce44fd8821ebc29a82d985b52d65f73c11dc076d60ee0b1cf9436efdc10687`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9a274f2adab4901f1697823c (context), employment-contracts-act-1978/p-5790a50c273391848dfa73b1 (cited), employment-contracts-act-1978/p-2c0fc8ccebccaa5327cf0782 (cited), employment-contracts-act-1978/p-feb3ba863fa5dda3151d40d2 (context), employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (context), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (cited), employment-contracts-act-1978/p-32c9c58e199dddc19d845599 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b514011-09c9-4b8e-8e58-e2212c7bf322","kind":"obligation","title":"Adoption leave: at most six weeks per adoptive parent plus extra weeks recorded separately, written notice one month ahead, start within two months and protection against dismissal (Employment Contracts Act, art. 30ter, wording since 10 November 2022)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6"},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"behalve om redenen die vreemd zijn aan de opname van het adoptieverlof.\nDe werkgever dient te bewijzen dat zulke redenen voorhanden zijn."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing."},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever."},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.\nDeze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag."},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :"},{"id":"e24","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft"},{"id":"e25","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft"},{"id":"e26","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter."},{"id":"e27","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023."},{"id":"e28","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof"},{"id":"e29","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"(6)<W 2022-10-07/08, art. 8, 104; Inwerkingtreding : 10-11-2022>"}],"actor":{"text":"Employee welcoming a minor child through adoption.","evidenceIds":["e1"]},"action":{"text":"May take continuous adoption leave (subject to the exceptions below), notifying the employer in writing at least one month ahead (employer and employee may agree on a shorter period) with start and end dates. During the leave the worker receives a health-insurance benefit, except for any part for which the King keeps the right to wages at the employer's expense (art. 30ter, § 2; see the exception and the limitations). During the protected period the employer may not act to end the contract unilaterally, except for reasons unrelated to the leave, which the employer must prove.","evidenceIds":["e1","e3","e4","e9","e12","e13","e15","e19"]},"conditions":[{"text":"The notice is given by registered letter or by handing over a document whose duplicate the employer signs for receipt; at the latest when the leave starts, the worker gives the employer the documents proving the event that gives the right to the leave (art. 30ter, § 3).","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"Non-renewal of a fixed-term or agency contract after notice is presumed linked to the leave; unless the employer proves that it is unrelated, the employer pays a lump sum of three months' gross pay, and the employer states the reasons in writing at the worker's request. For an agency worker the user undertaking counts as the employer for this rule (art. 30ter, § 5).","evidenceIds":["e5","e8","e18","e20","e21"]},{"text":"The benefit does not necessarily cover the whole leave: the King may decide that the worker keeps the right to wages for part of the leave at the employer's expense (art. 30ter, § 2, second paragraph).","evidenceIds":["e13"]},{"text":"Birth leave to which the worker was entitled as co-parent is deducted from the adoption leave (art. 30, § 2). This concerns the worker without legal parentage who had the right to birth leave (twenty days for births from 1 January 2023) because, at the birth, he or she was the legal cohabitant of the child's legal parent, or had lived with that parent for three years without interruption, the child having its main residence with that parent. The birth leave of a worker whose own legal parentage was established is not covered by this deduction.","evidenceIds":["e23","e24","e25","e26","e27"]},{"text":"For intercountry adoption the King may allow the leave to be taken in separate periods (art. 30ter, § 1/1, third paragraph).","evidenceIds":["e28"]}],"timing":[{"text":"Start within two months after the child's registration in the population or aliens register as part of the employee's family; protection from two months before until one month after the leave.","evidenceIds":["e2","e4"]},{"text":"Intercountry adoption: the leave may already start from the day after the competent central authority of the community approves the decision to entrust the child to the adopter, in order to collect the child in the State of origin.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Basic maximum of six weeks per adoptive parent. The maximum is doubled for a child with a physical or mental incapacity of at least 66% or enough points on the medico-social scale (see limitations); two weeks are added per adoptive parent for the simultaneous adoption of several minor children. The extra weeks for the adoptive parents together are recorded separately: four until 31 December 2026 (lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac), five from 1 January 2027 (lk-d8b37195-10c2-4f59-8811-711cb7d0f863). Birth leave taken as co-parent without legal parentage is deducted (see the exceptions).","evidenceIds":["e1","e6","e7","e26"]},{"text":"A worker who does not take the maximum number of weeks takes at least one week or a multiple of a week.","evidenceIds":["e14"]},{"text":"Dismissal during the protected period without a reason unrelated to the leave: a lump sum of six months' gross pay, on top of the indemnities for ending the contract but not combined with those of another special dismissal protection (art. 30ter, § 4).","evidenceIds":["e17","e22"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked. Some characters in the quotations are damaged in the archived file and are kept as they are.","Wages paid by the employer during the leave: reported by secondary sources, not verified in the archive: the FOD WASO page on adoption leave (read on its website on 24 December 2026) states that the worker keeps the normal wage at the employer's expense during the first three calendar days and that a health-insurance benefit is paid for the rest; it lists a royal decree of 21 September 2004 on that wage. That royal decree is not archived and was not read. An employer must therefore check this duty before treating the whole leave as paid by health insurance.","The doubling also applies on the medico-social scale criteria (at least 4 points in pillar 1 or 9 points in all three pillars), not only at 66% incapacity.","Art. 30, § 2, does not say how days of birth leave are converted into weeks of adoption leave; that is not settled here. Whether a royal decree allows separate periods for intercountry adoption was not checked.","Split on 25 December 2026 from lk-2faf3176-51fd-49de-aea1-860f1411fcf1; this record states only the rules of the leave apart from the number of extra weeks.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e29"],"note":"Latest start among the parts stated: the six-month compensation of § 4 and § 5 on contracts that are not renewed apply since 10 November 2022. The other quoted parts are older; the birth leave of twenty days applies to births from 1 January 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2faf3176-51fd-49de-aea1-860f1411fcf1","evidenceIds":["e1"],"note":"Successor for the rules of the leave apart from the number of extra weeks."}]}
```

## lk-684a2e0a-a34e-43bc-96f9-35140f02993c

- inputSha256: `16df4c25b37b113086c17ef60fb658e481d52b06ca5ac0ccff502fd355100f89`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-664e6f1c5e1c55e1c0fab0b9 (context), cao-deposit-notice-2026-04-23/p-9320b1da518dc0c7b8915b98 (cited), cao-deposit-notice-2026-04-23/p-a231cf63d9211762fbeb98bd (cited), cao-deposit-notice-2026-04-23/p-3814198bbd8a916ea18cc203 (context), pc124-time-credit-cao-binding-2026-09-15/p-03278e7473ef1a459dc11485 (cited), pc124-time-credit-cao-binding-2026-09-15/p-856723367ca35130e24da9d4 (context), pc124-time-credit-cao-binding-2026-09-15/p-f2f7df8c9a4c79654a8dfd7b (cited), pc124-time-credit-cao-binding-2026-09-15/p-6765519db709e65265f43f35 (context), pc124-time-credit-cao-binding-2026-09-15/p-fa9530e0ee3298dba839e8dc (cited), pc124-time-credit-cao-binding-2026-09-15/p-329a9af00daf696d667f1e18 (context), pc124-time-credit-cao-binding-2026-09-15/p-6ace070b8041b840114a18cf (cited), pc124-time-credit-cao-binding-2026-09-15/p-811f4d6e6ac2efc2cc081080 (cited), pc124-time-credit-cao-binding-2026-09-15/p-4867c8ee7756d3530dc4f0ba (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), nar-cao-103-time-credit-coordinated/p-8b80e9391f7d0198d1269cc2 (context), nar-cao-103-time-credit-coordinated/p-dc39208605a52588abc6e84d (cited), nar-cao-103-time-credit-coordinated/p-7b9e680d568ef31643e86019 (context), nar-cao-table-2026-04/p-3612a7f32e2381cbcfe76265 (context), nar-cao-table-2026-04/p-bf0095c26c6b80d1ba89603b (cited), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-32506614a9cc4acd36c7ddd1 (context), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-793fd2e47977112f100a43dd (cited), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-c756768665405a96afd3094d (context), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-0ca7cdf14e76f59ce95a2ed1 (context), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-a107d2ce414eda5f9ebfe002 (cited), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-813443a9ec77ef5e3a994d84 (context), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-6af607565b08046a0c4aa977 (context), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-e538f809a4e4b85b61e8572c (cited), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-ada9b3a79a59f80af6cbadea (context), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-b9288f5824146fa2b83926b6 (cited), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-52ed319e7f2503bce49e6497 (cited), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-96371dd91ef2b747cc8f07a5 (cited), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-791ca93dcbadec9833b57a02 (context), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-3956b09cd21ca4563e4c2df1 (cited), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-b69a492fbbcc386be085eb3e (context), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-ff2ef95d3f5a50e230ec6f40 (context), nar-cao-103-time-credit-coordinated/p-fb3781f0840112ea53e56771 (context), nar-cao-103-time-credit-coordinated/p-3086a13a61060c3e0901326d (cited), nar-cao-103-time-credit-coordinated/p-44d1eb5607305a0016896b27 (cited), nar-cao-103-time-credit-coordinated/p-4df8701e1431d1c29693d31e (context), nar-cao-103-ter-time-credit-2016/p-10efa3c6df965db4bcce7e3f (context), nar-cao-103-ter-time-credit-2016/p-f9ce0b13a036bf9989e94453 (cited), nar-cao-103-ter-time-credit-2016/p-579f6522acc043f440f2e0bc (context), nar-cao-103-ter-time-credit-2016/p-95df5a7adb4050ee63344f1c (cited), nar-cao-103-ter-time-credit-2016/p-9bef808176ddf1be4f13d37b (cited), nar-cao-103-ter-time-credit-2016/p-62199782bb57a4babf91ced3 (context), nar-cao-103-ter-time-credit-2016/p-416c8a3ce1ed12b9b2b51f80 (context), nar-cao-103-ter-time-credit-2016/p-7b8dbc47a47b1650ad8cdbd6 (context), nar-cao-103-ter-time-credit-2016/p-6a41240aee0c8a75c311d1e7 (cited), nar-cao-103-time-credit-coordinated/p-6ab8eaf13064cd5cd5fa7bf9 (context), nar-cao-103-time-credit-coordinated/p-d1548f222b9894a3bb5179c9 (cited), nar-cao-103-time-credit-coordinated/p-71b35ae6e7935e60eaae3717 (context), nar-cao-103-time-credit-coordinated/p-2f8b026652ec47da5f3f5d5d (context), nar-cao-103-time-credit-coordinated/p-e1c5e8a131e5ccf285295b40 (cited), nar-cao-103-time-credit-coordinated/p-9284aa7db57d0c498458123f (context), nar-cao-103-time-credit-coordinated/p-3a7540ad95a571809071769a (context), nar-cao-103-time-credit-coordinated/p-85f2e3c300cb7f7c8014e773 (cited), nar-cao-103-time-credit-coordinated/p-38c5046d5ec00ed801e12bb4 (cited), nar-cao-103-time-credit-coordinated/p-72c9d2df27ed5b828e10020a (context), nar-cao-103-time-credit-coordinated/p-e0d3694a821aa065e4ef7fd1 (context), nar-cao-103-time-credit-coordinated/p-d3998df8726b8dbbcec14840 (cited), nar-cao-103-time-credit-coordinated/p-4608c5ddedd596a1f4f81bd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-684a2e0a-a34e-43bc-96f9-35140f02993c","kind":"reference","title":"PC 124 time credit with motive from 1 July 2025 to 31 December 2026: agreement 199119/CO/124 of 5 February 2026 (deposit notice 2026; generally binding by royal decree of 15 September 2026) gives manual workers up to 51 months, or 36 months for training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-9320b1da518dc0c7b8915b98","quote":"- onderwerp : Tijdskrediet met motief"},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-a231cf63d9211762fbeb98bd","quote":"- uitvoering van overeenkomst nummer 110211 van 27/06/2012\n- wijziging van overeenkomst nummer 181695 van 26/06/2023\n- geldigheidsduur : van 01/07/2025 tot 31/12/2026\n- registratienummer : 199119/CO/1240000."},{"id":"e3","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-03278e7473ef1a459dc11485","quote":"Inhoudstafel van 7 oktober 2026\nNumac : 2026202182"},{"id":"e4","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-f2f7df8c9a4c79654a8dfd7b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het tijdskrediet met motief."},{"id":"e5","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-fa9530e0ee3298dba839e8dc","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf."},{"id":"e6","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-6ace070b8041b840114a18cf","quote":"Art. 3. In toepassing van artikel 4, § 4 van de voormelde collectieve arbeidsovereenkomst nr. 103, hebben de in artikel 1 bedoelde arbeiders recht op een voltijds tijdskrediet of een halftijdse loopbaanvermindering :\n- tot maximaal 51 maanden voor de motieven bepaald in artikel 4, § 1, a°, b° en c° van de voormelde collectieve arbeidsovereenkomst nr. 103;\n- tot maximaal 36 maanden voor het volgen van een opleiding zoals bepaald in artikel 4, § 2 van de voormelde collectieve arbeidsovereenkomst nr. 103.\nHOOFDSTUK III. - Geldigheidsduur"},{"id":"e7","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-811f4d6e6ac2efc2cc081080","quote":"Art. 4. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Zij treedt in werking op 1 juli 2025 en houdt op van kracht te zijn op 31 december 2026.\nDeze collectieve arbeidsovereenkomst heft vanaf 1 juli 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende het tijdskrediet met motief (registratienummer 181695/CO/124) op, met uitzondering van hoofdstukken I en III (wijziging van de collectieve arbeidsovereenkomst van 10 december 2015 betreffende het tijdskrediet; registratienummer : 132264/CO/124) dat van toepassing blijft met dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 10 december 2015 die het wijzigt."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e11","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-dc39208605a52588abc6e84d","quote":"is de instemming van de werkge-\nver vereist wanneer deze ten hoogste 10 werknemers tewerkstelt op 30 juni van het jaar voorafgaand aan\nhet jaar tijdens hetwelk de schriftelijke kennisgeving overeenkomstig artikel 12 wordt verricht."},{"id":"e12","sourceId":"nar-cao-table-2026-04","passageId":"p-bf0095c26c6b80d1ba89603b","quote":"Algemeen verbindend verklaard bij KB van 25\nbaanvermindering en landingsbanen augustus 2012 (BS van 31 augustus 2012)"},{"id":"e13","sourceId":"pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08","passageId":"p-793fd2e47977112f100a43dd","quote":"zijn de werknemers met\nindépendante à titre complémentaire sont exclus du champ d’applica- een zelfstandige activiteit in bijberoep uitgesloten van het toepassings-\ntion du droit au crédit-temps. gebied van het recht op tijdskrediet."},{"id":"e14","sourceId":"pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08","passageId":"p-a107d2ce414eda5f9ebfe002","quote":"overgenomen collectieve arbeidsovereenkomst van 10 december 2015,"},{"id":"e15","sourceId":"pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08","passageId":"p-e538f809a4e4b85b61e8572c","quote":"Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25","passageId":"p-b9288f5824146fa2b83926b6","quote":"- van voltijds tijdskrediet en halftijdse loopbaanvermindering voor - du crédit-temps à temps plein et d’une diminution de carrière à"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25","passageId":"p-b9288f5824146fa2b83926b6","quote":"geschieden door de werkgever in de onderneming zelf."},{"id":"e18","sourceId":"pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25","passageId":"p-52ed319e7f2503bce49e6497","quote":"syndicale delegatie of, bij ontstentenis, via aanplakking ter kennis"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25","passageId":"p-3956b09cd21ca4563e4c2df1","quote":"overgenomen collectieve arbeidsovereenkomst van 26 juni 2023,"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25","passageId":"p-96371dd91ef2b747cc8f07a5","quote":"geldigheidsduur en opzegmodaliteiten als de voormelde collectieve"},{"id":"e21","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-3086a13a61060c3e0901326d","quote":"moet de werknemer door een arbeidsover-\neenkomst met de werkgever verbonden zijn geweest gedurende 24 maanden die voorafgaan aan de schrif-\ntelijke kennisgeving"},{"id":"e22","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-44d1eb5607305a0016896b27","quote":"laten\naansluiten op een ouderschapsverlof"},{"id":"e23","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-f9ce0b13a036bf9989e94453","quote":"2) hun arbeidsprestaties verminderen tot een halftijdse betrekking voor zover zij ten\nminste 3/4de van een voltijdse betrekking in de onderneming tewerkgesteld zijn ge-\ndurende de 12 maanden die voorafgaan aan de schriftelijke kennisgeving"},{"id":"e24","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-9bef808176ddf1be4f13d37b","quote":"“36 of 48 maanden” gewijzigd in “36 of 51 maanden”"},{"id":"e25","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-95df5a7adb4050ee63344f1c","quote":"De perioden vermeld in § 1 en § 2 mogen samen niet meer dan 51 maanden bedra-\ngen."},{"id":"e26","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-6a41240aee0c8a75c311d1e7","quote":"kan niet worden opge-\nnomen in combinatie met een niet-toegelaten bezoldigde of zelfstandige activiteit die\nde werknemer aanvangt of uitbreidt."},{"id":"e27","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-d1548f222b9894a3bb5179c9","quote":"wordt evenwel verminderd tot 2 weken"},{"id":"e28","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-e1c5e8a131e5ccf285295b40","quote":"1) 3 maanden vooraf wanneer de werkgever meer dan 20 werknemers tewerkstelt;\n2) 6 maanden vooraf wanneer de werkgever ten hoogste 20 werknemers tewerkstelt."},{"id":"e29","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-85f2e3c300cb7f7c8014e773","quote":"Binnen een maand na de schriftelijke kennisgeving als verricht overeenkomstig artikel 12, kan de werk-\ngever de uitoefening van het recht op voltijds tijdskrediet, halftijdse of 1/5de loopbaanvermindering, als\nbedoeld in de artikelen 3, 4 en 8, uitstellen om ernstige interne of externe redenen."},{"id":"e30","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-38c5046d5ec00ed801e12bb4","quote":"gaat in uiterlijk 6 maanden te rekenen vanaf de dag waarop het uitgeoefend zou zijn als er geen uit-\nstel was geweest."},{"id":"e31","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-d3998df8726b8dbbcec14840","quote":"meer bedraagt dan 5 % van het totale aantal van de in de onderneming of\nde dienst tewerkgestelde werknemers, wordt voor de afwezigheden een voorkeur- en planningsmecha-\nnisme toegepast"}],"actor":{"text":"PC 124 joint committee for the construction industry.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199119 of 5 February 2026 on time credit with motive, implementing NAR agreement 110211 and amending 181695 of 26 June 2023. The royal decree of 15 September 2026 (Gazette of 7 October 2026, numac 2026202182) makes the agreement generally binding; under art. 4, § 4 of NLC agreement no. 103 it gives the manual workers of PC 124 undertakings, until 31 December 2026, a right to full-time time credit or half-time career reduction with motive. That right depends on the conditions below and is limited by the exceptions: employers with at most 10 workers, workers with a self-employed secondary activity and functions excluded by the employer.","evidenceIds":["e1","e2","e3","e4","e5","e6","e11","e13","e16","e7"]},"conditions":[{"text":"Worker: bound by an employment contract with the employer for the 24 months before the written notification, unless the time credit directly follows parental leave that is used up for all entitled children (NLC agreement no. 103, art. 5, §§ 2 and 3); for the half-time reduction also employed for at least three quarters of full time in the 12 months before the notification (art. 4, § 5, as replaced by agreement no. 103 ter). The time credit cannot be combined with a non-permitted paid or self-employed activity that the worker starts or extends (art. 4, § 3, for the motives of § 1, a), b) and c), and for training).","evidenceIds":["e21","e22","e23","e24","e26"]},{"text":"Notification and start: the worker gives written notice 3 months ahead where the employer has more than 20 workers, 6 months ahead where it has at most 20, unless they agree otherwise in writing (art. 12, § 1); 2 weeks where time credit under art. 4 directly follows used-up palliative leave (art. 12, § 4). Within one month the employer may postpone the exercise for serious internal or external reasons; the right then starts at the latest 6 months after the day on which it would have been exercised (art. 14, §§ 1 and 2). Where more than 5% of the workers of the undertaking or service use such rights at the same time, a preference and planning mechanism applies (art. 16, § 1).","evidenceIds":["e27","e28","e29","e30","e31"]}],"exceptions":[{"text":"Small employers: an employer who employed at most 10 workers on 30 June of the year before the year of the written notification must consent before the right can be exercised (art. 11, § 4, of NLC agreement no. 103, generally binding under the royal decree of 25 August 2012 according to the NLC list of agreements).","evidenceIds":["e11","e12"]},{"text":"Workers with a self-employed secondary activity are excluded from the right to time credit (art. 3, § 1, of the PC 124 agreement of 10 December 2015, 132264/CO/124, for an indefinite period, generally binding under the royal decree of 8 January 2017).","evidenceIds":["e13","e14","e15"]},{"text":"Functions excluded by the employer: the employer may draw up a list of functions that are excluded from full-time time credit and half-time reduction for the motives of art. 4, § 1, a), b) and c), and § 2, of NLC agreement no. 103 (and from the 1/5 reduction), and makes it known through the trade-union delegation or, failing that, by posting it up. A dispute about the list can be brought before the conciliation office of the joint committee. (Art. 3, § 2, of agreement 132264, as replaced by art. 4 of agreement 181695 of 26 June 2023, generally binding under the royal decree of 25 December 2023; that chapter III stays in force under art. 4 of agreement 199119.)","evidenceIds":["e16","e17","e18","e19","e20","e7"]}],"timing":[{"text":"Valid 1 July 2025 to 31 December 2026 (notice and art. 4 of the agreement). From 1 July 2025 it repeals agreement 181695 of 26 June 2023 except its chapters I and III, which amend the time-credit agreement of 10 December 2015 (132264/CO/124) and stay in force with that agreement's term and notice rules.","evidenceIds":["e2","e7"]},{"text":"General binding effect: the royal decree of 15 September 2026 was published in the Official Gazette of 7 October 2026. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the agreement, valid from 1 July 2025, is generally binding from 7 October 2025. From 1 July to 6 October 2025 it bound the signatory organisations and their member employers (art. 19); whether it bound other PC 124 employers for that period (for example under art. 26 of the Act) is not established.","evidenceIds":["e3","e8","e9","e10","e7"]}],"quantities":[{"text":"Up to 51 months for the motives of art. 4, § 1, a), b) and c) of NLC agreement no. 103; up to 36 months for training under art. 4, § 2 of that agreement (art. 3).","evidenceIds":["e6"]},{"text":"The periods for the motives of art. 4, § 1, and for training (§ 2) may together not exceed 51 months (art. 4, § 8, of NLC agreement no. 103, as replaced by agreement no. 103 ter).","evidenceIds":["e25"]}],"limitations":["Research package rq-8cc5dd3e200b6facd4a75d2139e8c229; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","No agreement that continues this right from 1 January 2027 is archived, so the position from that day is unknown; the archived texts do not say what happens to a time credit that is already running or was notified before then. Later amendments were not checked. The agreement is generally binding by royal decree of 15 September 2026 (see the update below). NLC agreement no. 103 itself is summarised only for the conditions and exceptions stated here; the motives of art. 4, § 1, the documents that prove them, the minimum periods, the deduction of earlier periods (art. 7) and the interruption benefits are not described. Its arts. 5, 11, 12, 14 and 16 are quoted from the coordinated text of 27 April 2015; the archived amending agreements nos. 103 ter, 103/4, 103/5, 103/6 and 103/7 do not change the consent rule of art. 11, § 4.","The entry continues in passage p-a231cf63d9211762fbeb98bd, outside this package; it was read only to complete this entry. Textile, chemical, coachwork, non-ferrous and other committee entries in this package are outside scope.","Update 2026-12-10: the royal decree of 15 September 2026 making agreement 199119 generally binding, with the agreement annexed (pc124-time-credit-cao-binding-2026-09-15, Gazette of 7 October 2026), is now archived; evidence e3-e7 quote it. It settles the binding status and the content that the notice did not give (51 and 36 months). The notice calls the effect on 181695 an amendment; the agreement text repeals 181695 except chapters I and III. The agreement ends on 31 December 2026; nothing later is archived.","No executable rule; the conditions and exceptions stated are not necessarily complete.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-time-credit-cao-binding-2026-09-15 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e7","e2"],"note":"Art. 4 of the agreement. The general binding effect starts on 7 October 2025 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7","e2"],"note":"Exclusive: the agreement ceases to be in force on 31 December 2026."},"verifiedOn":"2026-12-25"}}
```

## lk-6b40cd8e-bd77-481b-bb73-db7351645882

- inputSha256: `3ae6ff831beae768f951bfbb68dacb053e614e4100bc7dc72e79aa954cad1f26`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-223ef70bab11ccc32e565a7d (context), cao-deposit-notice-2023-12-15/p-d028f9ec1a4b05b54823d619 (cited), cao-deposit-notice-2023-12-15/p-10de4f8baeabfc96ab093ef3 (cited), cao-deposit-notice-2023-12-15/p-2a374b4baa71645bd9ce41de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b40cd8e-bd77-481b-bb73-db7351645882","kind":"reference","title":"Expired: deposit notice (15 December 2023) of PC 111 agreement 183497, national agreement 2023-2024 for bridge and metal-frame assembly, valid from 1 July 2023 to 31 December 2024","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-d028f9ec1a4b05b54823d619","quote":"PARITAIR COMITE VOOR DE METAAL-, MACHINE- EN ELEKTRISCHE BOUW\nCollectieve arbeidsovereenkomst gesloten op 09/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.\n- toepassingsgebied :\n- Ondernemingen welke bruggen en metalen gebinten monteren\n- niet van toepassing op :\n- Ondernemingen die tot de sector van de metaalverwerking behoren"},{"id":"e2","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-d028f9ec1a4b05b54823d619","quote":"- onderwerp : Nationaal akkoord 2023-2024"},{"id":"e3","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-10de4f8baeabfc96ab093ef3","quote":"- verlenging van overeenkomst nummer 173795 van 21/02/2022\n- verlenging van overeenkomst nummer 174554 van 16/05/2022\n- geldigheidsduur : van 01/07/2023 tot 31/12/2024\n- registratienummer : 183497/CO/1110000."}],"actor":{"text":"PC 111 joint committee for metal, machine and electrical construction, for undertakings assembling bridges and metal frames (not metal processing).","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 183497 of 9 October 2023, the national agreement 2023-2024, which extends agreements 173795 and 174554.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Scope excludes undertakings of the metal-processing sector.","evidenceIds":["e1"]}],"timing":[{"text":"Valid from 1 July 2023 to 31 December 2024 (expired).","evidenceIds":["e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-7e31c352-99f5-4c33-b5fa-30fb9d494e71, which joined rules with different periods. This record holds agreement 183497. The original keeps its text and history.","Research package rq-9a4d8e79db252956a8b302383079fe47; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Construction-adjacent (steel structure erection) only; Flie's construction audience is mainly PC 124.","Agreement 183498 (purchasing-power premium) is in lk-c5ef4909-718e-42ba-9e7e-2d3d38197ccc. Whether a later national agreement for this sector exists was not researched.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"CAO","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e3"],"note":"Start of validity stated in the deposit notice."},"applicationUntil":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e3"],"note":"Exclusive: the notice gives validity until 31 December 2024."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-7e31c352-99f5-4c33-b5fa-30fb9d494e71","evidenceIds":["e1"],"note":"This record holds agreement 183497."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### economic-growth-social-cohesion-act-2018-03-26 p-25fe60fca0642f935065d107 (context by lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce)

```text
Art. 73. Artikel 72 treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad en is van toepassing op de vergoedingen die worden betaald of toegekend vanaf 1 januari 2018, met uitzondering van de vergoedingen tot volledig of gedeeltelijk herstel van een tijdelijke derving van winst of baten die reeds vóór 1 januari 2018 werden vastgesteld of vermoed en van de vergoedingen tot volledig of gedeeltelijk herstel van een tijdelijke derving van winst of baten die vanaf 1 januari 2018 werden vastgesteld of vermoed en verbonden zijn aan een belastbaar tijdperk dat vóór de datum van inwerkingtreding van het artikel wordt afgesloten.
HOOFDSTUK 7. - Vrijstelling van doorstorting van bedrijfsvoorheffing
```

### economic-growth-social-cohesion-act-2018-03-26 p-2a1735492197e926af86c112 (cited by lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce)

```text
Art. 74. In artikel 2755 van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 26 december 2015 worden de volgende wijzigingen aangebracht :
1° in paragraaf 1, eerste lid, worden de woorden "van de belastbare bezoldigingen" vervangen door de woorden "van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen";
2° in paragraaf 1, derde lid, worden de woorden "in hoofde van wie de vrijstelling wordt gevraagd" vervangen door de woorden "voor wie de vrijstelling voorzien in dit artikel wordt gevraagd";
3° in paragraaf 1, vierde lid, worden de woorden "voor zover het bezoldigingen betreft" ingevoegd tussen de woorden "wordt enkel toegekend" en de woorden "voor werknemers die";
4° het artikel wordt aangevuld met een paragraaf 5 luidende :
" § 5. In afwijking van de vorige paragrafen worden voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht :
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde.
Voor de ondernemingen bedoeld in het eerste lid, wordt een bruto-uurloon van minstens 13,75 euro gelijkgesteld met een ploegenpremie als bedoeld in § 1, eerste lid.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen.
Het bedrag bedoeld in het tweede lid wordt jaarlijks geïndexeerd overeenkomstig artikel 178, § 4.
Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct.".
```

### economic-growth-social-cohesion-act-2018-03-26 p-3e5318dd317914cb8317a67e (cited by lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce)

```text
Art. 75. Dit hoofdstuk is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend.
HOOFDSTUK 8. - Financiële bepalingen
Afdeling 1. - Wijziging van het koninklijk besluit van 14 november 2008 tot uitvoering van de crisismaatregelen voorzien in de wet van 22 februari 1998 tot vaststelling van het organiek statuut van de Nationale Bank van België, voor wat betreft de oprichting van het Garantiefonds voor financiële diensten
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-32c278e0d843876193942920 (context by lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce)

```text
5. Wat is de berekeningsgrondslag van de gedeeltelijke vrijstelling van doorstorting van de bedrijfsvoorheffing?
De berekeningsgrondslag bestaat uit de belastbare bezoldigingen van de werknemers, inclusief ploegenpremies, beoogd in art. 31, tweede lid, 1° en 2°, WIB 92, met uitzondering van:
- premies, andere dan de ploegenpremie;
- het vakantiegeld;
- de eindejaarspremie en
- achterstallige bezoldigingen.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-909115e5d634a1c6f3e64552 (cited by lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce)

```text
6. Hoeveel bedraagt het vrijstellingspercentage?
Het percentage aan vrijstelling van doorstorting van bedrijfsvoorheffing bedraagt:
a. 3 % van de bezoldigingen betaald of toegekend vanaf 01.01.2018;
b. 6 % van de bezoldigingen betaald of toegekend vanaf 01.01.2019;
c. 18 % van de bezoldigingen betaald of toegekend vanaf 01.01.2020.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-351c763d0ae49de5e5ecd4ec (cited by lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce)

```text
7. Vanaf wanneer?
De nieuwe maatregel is van toepassing op bezoldigingen betaald of toegekend vanaf 01.01.2018.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-fb6c49377876ce144a0ee430 (context by lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce)

```text
18. Wat wordt er verstaan onder belastbare bezoldigingen voor de toepassing van deze steunmaatregel?
Hieronder wordt verstaan de wedden en lonen van de werknemers evenals de voordelen van alle aard die zij hebben verkregen uit hoofde of naar aanleiding van het uitoefenen van de beroepswerkzaamheid, met uitsluiting van:
- alle premies (met uitzondering van de ploegenpremie) en toeslagen, ongeacht of deze premies en toeslagen onderworpen zijn aan de maandelijkse schalen van de bedrijfsvoorheffing dan wel aan de exceptionele bedrijfsvoorheffing
- het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen
- de vergoedingen verkregen uit hoofde of naar aanleiding van het stopzetten van de arbeid of het beëindigen van een arbeidsovereenkomst
- vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-b1e112499b5cb78b3bdeef2a (cited by lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce)

```text
19. Wat met de bedrijfsvoorheffing die betrekking heeft op premies en toeslagen die zijn onderworpen aan de maandelijkse schalen van de bedrijfsvoorheffing?
Het bedrag van de vrijstelling is beperkt tot de bedrijfsvoorheffing die op de in aanmerking te nemen bezoldigingen (FAQ 18) werkelijk werd ingehouden.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-be9a75684acc2399f2128642 (context by lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce)

```text
20. Kan deze steunmaatregel gecombineerd worden met andere vrijstellingsregelingen van doorstorting van de bedrijfsvoorheffing?
Deze steunmaatregel kan gecombineerd worden met alle andere vrijstellingsregelingen van doorstorting van de bedrijfsvoorheffing, evenwel rekening houdend met het cumulverbod vermeld in FAQ 15.
```

### itc-royal-decree-art-95-2-historical p-157ff5b71537d1cbf0310091 (context by lk-05454704-4d1f-4ba7-94f5-080ba88ab062)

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

### itc-royal-decree-art-95-2-historical p-b832327fcc19f06f342dfb7a (cited by lk-05454704-4d1f-4ba7-94f5-080ba88ab062)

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

### itc-royal-decree-art-95-2-historical p-0fbe1d2f2e62ce3b7003b6db (context by lk-05454704-4d1f-4ba7-94f5-080ba88ab062)

```text
§ 3bis. De derde aangifte in de bedrijfsvoorheffing van de in § 1, tweede lid, beoogde werkgevers heeft uitsluitend betrekking op het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat onmiddellijk wordt besteed aan de financiering van de Sociale Maribelfondsen, en moet de volgende specifieke vermeldingen bevatten:
a) in het vak "aard van de inkomsten": code 47;
b) in het vak "belastbare inkomsten": het deel van de in § 3, c, 9°, bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing dat uitsluitend betrekking heeft op de werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector;
c) in het vak "verschuldigde bedrijfsvoorheffing": een positief bedrag dat gelijk is aan drie vierden van de in b vermelde vrijstelling van doorstorting van de bedrijfsvoorheffing.
```

### itc-royal-decree-art-95-2-historical p-32066e4eb1ef9733b390d30f (context by lk-05454704-4d1f-4ba7-94f5-080ba88ab062)

```text
§ 5. De in uitvoering van artikel 2753, § 1, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 erkende instellingen zijn opgenomen in bijlage IIIquater bij dit besluit.
```

### itc-royal-decree-art-95-2-historical p-e79243d24847a147c2edd324 (cited by lk-05454704-4d1f-4ba7-94f5-080ba88ab062)

```text
Art. 952,§ 1, derde lid, 5°, en §3, eerste lid, c), 7°, en §3, eerste lid, c), 7°/1, 7°/2, 7°/3 en 7°/4, is van toepassing op de vanaf 01.04.2022 betaalde of toegekende bezoldigingen (art. 1 en 4, 1ste lid, KB 19.05.2022 - B.S. 30.05.2022; Numac : 2022020919)
```

### itc-royal-decree-art-95-2-historical p-97ee3b20d507fdb3b1c1fca5 (context by lk-05454704-4d1f-4ba7-94f5-080ba88ab062)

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

### employment-contracts-act-1978 p-ea7c083b2db29a66dfed7fe5 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041)

```text
Art. 39bis. <W 1985-01-22/30, art. 60, 009> � 1. De werkgever kan de bij artikel 39, � 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
� 2. De opzeggingsvergoeding die in maandtermijnen wordt betaald, is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen volgens dezelfde modaliteiten als die welke van toepassing waren op het loon van de werknemer wiens overeenkomst een einde heeft genomen.
```

### employment-contracts-act-1978 p-20783b362f9a378287671cab (cited by lk-057a7bdd-6eee-439e-a260-082dacbcd041)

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

### employment-contracts-act-1978 p-d4d34dbfd942098e8af3e421 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041)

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

### employment-contracts-act-1978 p-ddc45b91d0859e2734a95fd5 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978 p-64839e5c2bc0c718cd0ff6dd (cited by lk-057a7bdd-6eee-439e-a260-082dacbcd041)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, � 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1� het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2� het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3� het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4� het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978 p-07f0e0b3e3757836f9cc3007 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-9fbb45708a37779d4e2f3352 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041)

```text
Deel deze pagina via...
Printen
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-bd059509e72943d64bc8bb43 (cited by lk-057a7bdd-6eee-439e-a260-082dacbcd041)

```text
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
24 november 2025
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025).
De nieuwe bedragen op 01/01/2026 zijn:
44.447 euro,
88.895 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-fc6f20bdce0ba7469bbdaf17 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### cao-deposit-notice-2026-04-23 p-664e6f1c5e1c55e1c0fab0b9 (context by lk-0ba184ee-a28e-4e2f-9bfa-3fde7490b8e8, lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
- onderwerp : Aanvullende vergoeding in het kader van de werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide bedienden en bedienden met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199113/CO/2140000.
PARITAIR COMITE VOOR DE TEXTIELNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 25/02/2026, neergelegd op 18/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- PSC voor de textielnijverheid uit het administratief arrondissement Verviers (PSC 120.01)
- PSC voor het vervaardigen van en de handel in zakken in jute of in vervangingsmaterialen (PSC 120.03)
- onderwerp : Aanvullende vergoeding in het kader van de werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide arbeiders en arbeiders met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199114/CO/1200000.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 19/12/2025, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- arbeiders van wie de arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een vergoeding, arbeiders aan wiens arbeidsovereenkomst een einde komt door overmacht, arbeiders die ontslagen worden om dringende reden
- onderwerp : Outplacement
- uitvoering van overeenkomst nummer 063401 van 10/07/2002
- geldigheidsduur : van 01/01/2026 tot 30/06/2026
- registratienummer : 199115/CO/1490200.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
```

### cao-deposit-notice-2026-04-23 p-9320b1da518dc0c7b8915b98 (cited by lk-0ba184ee-a28e-4e2f-9bfa-3fde7490b8e8, lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Collectieve arbeidsovereenkomst gesloten op 19/12/2025, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Werkbaar werk en instroom
- vervanging van overeenkomst nummer 195305 van 30/06/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199116/CO/1490200.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Sociale vrede
- opheffing van overeenkomst nummer 181684 van 26/06/2023
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 199117/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding
- opheffing van overeenkomst nummer 181716 van 26/06/2023
- geldigheidsduur : van 01/10/2025 tot 30/09/2027
- registratienummer : 199118/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Tijdskrediet met motief
```

### cao-deposit-notice-2026-04-23 p-a231cf63d9211762fbeb98bd (cited by lk-0ba184ee-a28e-4e2f-9bfa-3fde7490b8e8, lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- wijziging van overeenkomst nummer 181695 van 26/06/2023
- geldigheidsduur : van 01/07/2025 tot 31/12/2026
- registratienummer : 199119/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding
- opheffing van overeenkomst nummer 181715 van 26/06/2023
- geldigheidsduur : van 01/10/2025 tot 30/09/2027
- registratienummer : 199120/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Arbeiders die, op het ogenblik waarop de arbeidsonderbreking die voorafging aan hun toestand van invaliditeit een aanvraag nam, werden tewerkgesteld door een werkgever die onder het PC ressorteert
- onderwerp : Toekenning van een vakantiegeld aan sommige invalide arbeiders
- opheffing van overeenkomst nummer 181719 van 26/06/2023
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 199121/CO/1240000.
PARITAIR SUBCOMITE VOOR HET WEGVERVOER EN DE LOGISTIEK VOOR REKENING VAN DERDEN
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 31/03/2026 en geregistreerd op 15/04/2026.
```

### cao-deposit-notice-2026-04-23 p-8f26bf312dffedcfcfff0e7f (context by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
- Witzandexploitaties
- onderwerp : Outplacement
- uitvoering van overeenkomst nummer 063401 van 10/07/2002
- uitvoering van overeenkomst nummer 083955 van 17/07/2007
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 199082/CO/1020600.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER GRINT- EN ZANDGROEVEN WELKE IN OPENLUCHT GEEXPLOITEERD WORDEN IN DE PROVINCIES ANTWERPEN, WEST-VLAANDEREN, OOST-VLAANDEREN, LIMBURG EN VLAAMS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 18/03/2026, neergelegd op 19/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- Witzandexploitaties
- onderwerp : Tijdskrediet en landingsbanen (2026-2027)
- vervanging van overeenkomst nummer 196848 van 03/12/2025
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199083/CO/1020600.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER GRINT- EN ZANDGROEVEN WELKE IN OPENLUCHT GEEXPLOITEERD WORDEN IN DE PROVINCIES ANTWERPEN, WEST-VLAANDEREN, OOST-VLAANDEREN, LIMBURG EN VLAAMS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 18/03/2026, neergelegd op 19/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- Witzandexploitaties
- onderwerp : Tijdskrediet en landingsbanen (2028-2029)
- vervanging van overeenkomst nummer 196849 van 03/12/2025
```

### cao-deposit-notice-2026-04-23 p-84e7a997708db3c0f5b5373e (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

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

### cao-deposit-notice-2026-04-23 p-c4ed2da57cb0153f1f146da6 (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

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

### cao-deposit-notice-2026-04-23 p-6d2c84fc3e7501fffe8a074b (context by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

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

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-05dd64ab29af16815a973541 (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
Neerlegging-Dépôt: 25/03/2026
Regist. - Enregistr.: 07/04/2026
W: 199087/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CoUectieve arbeidsovereenkomst Convention collective de travail
van 19 maart 2026 du 19 mars 2026
Toekennlng van een aanvuUende Octroi d'une indemnité
vergoedlng ten laste van complémentaire à la charge de
Constructiv bl] een landingsbaan Constructiv en cas d'emploi de fin
met 1/5de tijdskrediet de carrière avec crédit-temps
d'1/5ième
Hoofdstul< 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artil<el 1. Deze collectieve arbeidsovereen- Article 1er• Cette convention collective de
komst ls van toepassing op de werkgevers van travail s'applique aux employeurs des
de ondernemingen die onder het Paritair entreprises ressortissant à la Commission
Comité voor het Bouwbedrijf ressorteren en op paritaire de la construction et aux ouvriers qu'ils
de arbeiders die zij tewerkstellen. occupent.
ln deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder: entend par:
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-3fb00dcb7bcb3def0e21ee98 (context by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
Arbeiders: de arbeiders en arbeidsters; Ouvriers: les ouvriers et les ouvrières;
Constructiv: het fonds voor Constructiv le fonds de sécurité
bestaanszekerheid opgericht voor de sector d'existence institué pour le secteur de la
van het bouwbedrijf (PC 124); construction (CP 124) ;
Landingsbaan met 1/5de tijdskrediet: de Emploi de fin de carrière avec crédit-temps
vermindering van de arbeidsprestaties met d'1/5ième: la réduction des prestations de
1/5de in toepassing van artikel 8, § 1 van de travail d'1/5ième en application de l'article 8,
collectieve arbeidsovereenkomst nr. 103 § 'l " de la convention collective de travail
tot invoering van een stelsel van n° 103 conclue par le Conseil national du
tijdskrediet, loopbaanvermindering en travaille 27 juin 2012 instaurant un système
landingsbanen, gesloten in de Nationale de crédit-temps, de diminution de carrière
Arbeidsraad op 27 juni 2012. et d'emplois de fin de carrière.
Hoofdstul< 2 - Aard van het voordeel Chapitre 2 - Nature de l'avantage
Artil<el2. De arbeiders in een landingsbaan met Article 2. Les ouvriers qui sont dans un emploi
1/5de tijdskrediet ontvangen een aanvullende de fin de carrière avec crédit-temps d'1/5ième
vergoeding ten laste van Constructiv, voor zover reçoivent une indemnité complémentaire à la
ze aan de voorwaarden bepaald in deze charge de Constructiv, pour autant qu'ils
collectieve arbeidsovereenkomst voldoen. De remplissent les conditions prévues dans la
sectorale aanvullende vergoeding moet worden présente convention collective de travail.
aanzien als een aanvulling van de voordelen L'indemnité complémentaire sectorielle doit
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-bba252cf242b79ed7c9b257b (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
toegekend voor de verschillende takken van de être considérée comme un complément aux
sociale zekerheid zoals bedoeld in artikel 2, 3e prestations accordées pour les différentes
lid, 1°, c van de wet van 12 april 1965 branches de la sécurité sociale visées à l'article
Aanvullende vergoeding landingsbaan - cao -19/03/2026 - CCT-Indemnité complémentaire emploi fin de carrière-1
betreffende de bescherming van het loon der 2, alinéa 3, 1°, c de la loi du 12 avril1965 relative
werl<nemers. à la protection du salaire des travailleurs.
De aanvullende vergoeding wordt toegel<end L'indemnité complémentaire est accordée tant
zowel aan de arbeiders die al in een aux ouvriers qui sont déjà dans un emploi de fin
landingsbaan met 1/5detijdsl<redietzitten op het de carrière avec crédit-temps d'1/5ième au
ogenblil< van de inwerl<ingtreding van deze moment de l'entrée en vigueur de la présente
collectieve arbeidsovereenkomst (voor de convention collective de travail (pour la période
periode vanaf de inwerkingtreding van deze à compter de l'entrée en vigueur de la présente
overeenkomst) als aan de arbeiders die in de convention) qu'aux travailleurs qui débutent un
loop van de geldigheidsduur van deze emploi de fin de carrière avec crédit-temps
collectieve arbeidsovereenl<omst een d'1/5ième au cours de la durée de validité de la
landingsbaan met 1/5de tijdsl<rediet opstarten. présente convention collective de travail.
Hootdstuk 3 - Recht op de aanvullende Chapitre 3 - Droit à l'indemnité
vergoeding complémentaire
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-4541c1598ca6038525bb5fe3 (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
Artikel 3. Om recht te hebben op de Article 3. Pour avoir droit à l'indemnité
aanvullende vergoeding ten laste van complémentaire à la charge de Constructiv,
Constructiv moet de arbeider gelijktijdig aan de l'ouvrier doit remplir simultanément les
volgende voorwaarden voldoen: conditions suivantes:
1° Zijn arbeidsprestaties met 1/5de verminderd 1° Avoir réduit ses prestations de travail
hebben in toepassing van artikel 8, § 1 van d'1/5ième en application de l'article 8, § 1er de
de voormelde collectieve arbeidsovereen- la convention collective de travail n? 103
I<omst nr. 103 van de Nationale précitée du Conseil national du travail;
Arbeidsraad;
2° Recht hebben op een onderbrekings- 2° Avoir droit à une allocation d'interruption
uitkerlng toegel<end door de RVA; octroyée par l'ONEM ;
3° ln dienst zijn als arbeider in een 3° Être occupé comme ouvrier dans une
onderneming bedoeld in artil<el1 tijdens zijn entreprise visée à l'article 'l " pendant son
landingsbaan met 1/5de tijdsl<rediet; emploi de fin de carrière avec crédit-temps
d'1 /5ième;
4° Ten minste 15 jaar van zijn beroeps- 4° Avoir passé au moins 15 ans de sa carrière
loopbaan doorgebracht hebben in dienst professionnelle au service d'une ou
van één of meerdere van de in artil<el1 plusieurs entreprises visées à l'article 1er au
bedoelde ondernemingen bij de aanvang début de l'emploi de fin de carrière avec
van de landingsbaan met 1/5de tijdsl<rediet. crédit-temps d'1/5ième• La preuve des
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-c5681e1166909a0a8ba46ce3 (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
Het bewijs van de jaren loopbaan moet années d'occupation doit être apportée au
worden geleverd door middel van moyen des cartes de légitimation "ayant
legitimatiel<aarten "rechthebbende"; droit" ;
5° Ten minste 5 legitimatiel<aarten "recht- 5° Avoir obtenu au minimum 5 cartes de
hebbende" hebben ontvangen tijdens de légitimation "ayant droit" au cours des 10
laatste 10 jaar die de aanvang van de dernières années précédant le début de
landingsbaan met 1/5de tijdsl<rediet l'emploi de fin de carrière avec crédit-
voorafgaan of 7 legitimatiel<aarten temps d'1/5ième ou 7 cartes de légitimation
"rechthebbende" tijdens de laatste 15 jaar "ayant droit" au cours des 15 dernières
die de aanvang van de landingsbaan met années précédant le début de l'emploi de
1/5de tijdsl<red iet voorafgaan; fin de carrière avec crédit-temps d'1/5ième;
Aanvullende vergoeding landingsbaan - cao -19/03/2026 - CCT -Indemnité complémentaire emploi fin de carrière - 2
6° Geen enkele bijkomende job uitoefenen in 6° N'exercer aucun emploi complémentaire
het kader van een flexi-jobarbeids- dans le cadre d'un contrat de travail flexi-
overeenkomst tijdens de landingsbaan met job pendant l'emploi de fin de carrière avec
1/5de tijdskrediet. crédit-temps d'1/5ième•
Artil<el 4. Als de arbeider in de loop van zijn Article 4. Si, au cours de son emploi de fin de
landingsbaan voldoet aan de voorwaarde van carrière, l'ouvrier remplit la condition des 15
15 jaar beroepsloopbaan, bedoeld in années de carrière professionnelle visée à
artikel3,4°, heeft hij recht op de aanvullende l'article 3, 4°, il a droit à l'indemnité
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-581fe0c809601c7e856dc98e (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
vergoeding vanaf 1 januari van het jaar volgend complémentaire à partir du t " janvier de
op het refertejaar waarop de laatst benodigde l'année suivant l'année de référence à laquelle
legitimatiekaart "rechthebbende" betrekking se rapporte la dernière carte de légitimation
heeft (of vanaf de aanvangsdatum van de "ayant droit" requise (ou à partir de la date de
landingsbaan als die zich later situeert). début de l'emploi de fin de carrière si celle-ci
est postérieure).
Artil<el 5. Als de arbeider in de loop van zijn Article 5. Si, au cours de son emploi de fin de
landingsbaan voldoet aan de voorwaarde van carrière, l'ouvrier remplit la condition relative
het minimumaantal legitimatiekaarten in de au nombre minimum de cartes de légitimation
laatste jaren, bedoeld in artikel 3, 5°, heeft hij au cours des dernières années, visée à l'article
recht op de aanvullende vergoeding vanaf 3, 5°, il a droit à l'indemnité complémentaire à
1 januari van het jaar volgend op het refertejaar partir du 1er janvier de l'année suivant l'année de
waarop de laatst benodigde legitimatiekaart référence à laquelle se rapporte la dernière
"rechthebbende" betrekking heeft (of vanaf de carte de légitimation "ayant droit" requise (ou à
aanvangsdatum van de landingsbaan als die partir de la date de début de l'emploi de fin de
zich later situeert). carrière si celle-ci est postérieure).
Hoofdstul< 4 - Bedrag en betalings- Chapitre 4 - Montant et modalités de
modaliteiten van de aanvullende paiement de l'indemnité
vergoeding complémentaire
Artil<el 6. Het bedrag van de aanvullende Article 6. Le montant de l'indemnité
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-e4fabfbe5608ffb3d3521b58 (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
vergoeding is vastgesteld op 92,45 euro bruto complémentaire est fixé à 92,45 euros brut par
per volledige kalendermaand van de mois calendrier complet de l'emploi de fin de
landingsbaan met 1/5de tijdskrediet. carrière avec crédit-temps d'1/5ième•
Voor de kalendermaand waarin de Pour le mois calendrier au cours duquel
landingsbaan aanvangt of waarin ze wordt l'emploi de fin de carrière commence ou au
stopgezet of gewijzigd in een ander stelsel van cours duquel il est arrêté ou transformé en un
tijdskrediet, wordt de aanvullende vergoeding autre régime de crédit-temps, l'indemnité
pro rata uitbetaald. complémentaire est payée au prorata.
Artil<el 7. Deze aanvullende vergoeding valt ten Article 7. Cette indemnité complémentaire est
laste van Constructiv en wordt betaald door de à charge de Constructiv et est payée par les
vakorganisaties die deze collectieve arbeids- organisations syndicales signataires de la
overeenkomst ondertekenen of door présente convention collective de travail ou par
Constructiv. Constructiv.
De aanvullende vergoeding wordt maandelijks L'indemnité complémentaire est versée
uitbetaald uiterlijl< de ts= van de maand die mensuellement, au plus tard le 15e du mois
volgt op de kalendermaand waarop de suivant le mois calendrier auquel l'indemnité se
vergoeding betrekking heeft. rapporte.
Aanvullende vergoeding landingsbaan - cao -19/03/2026 - GGT -Indemnité complémentaire emploi fin de carrière - 3
Ten einde Constructiv de nodige tijd te geven Afin de donner à Constructiv le temps
om alle organisatorische, administratieve en nécessaire pour prendre toutes les mesures
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-7f9d6812116ab9dca89620bf (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
financiële maatregelen te nemen om deze organisationnelles, administratives et
vergoedingen te kunnen uitbetalen, zullen, in financières permettant de verser ces
afwijking op het vorige lid, de uitbetalingen indemnités, les paiements commenceront, par
opgestart worden uiterlijk vanaf januari 2027 of dérogation à l'alinéa précédent, au plus tard à
vroeger als Constructiv eerder klaar zou zijn om partir de janvier 2027 ou plus tôt si Constructiv
tot uitbetaling over te gaan. De uitbetaling van est prêt à procéder au paiement auparavant. Le
de vergoedingen voor de intussen verlopen paiement des indemnités pour les mois civils
kalendermaanden zal geregulariseerd worden déjà écoulés sera régularisé au cours du mois
in de maand waarin de uitbetalingen worden où les paiements débuteront.
opgestart.
Hoofdstul< 5 - Procedure Chapitre 5 - Procédure
Artikel8. De aanvraag voor toekenning van het Article 8. La demande d'octroi de l'indemnité
door deze collectieve arbeidsovereenkomst complémentaire visée par cette convention
bedoelde aanvullende vergoeding moet bij collective de travail doit être introduite auprès
Constructiv worden ingediend via een daartoe de Constructiv à l'aide d'un formulaire spécial
bestemd speciaal formulier, dat kan worden destiné à cet effet, qui peut être obtenu auprès
bekomen bij Constructiv. de Constructiv.
De aanvraag kan worden ingediend hetzij door La demande peut être introduite soit à
toedoen van een werknemersorganisatie die l'intervention d'une organisation syndicale
deze collectieve arbeidsovereenkomst heeft signataire de cette convention collective de
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-bf8ea7a779f3003752e9b19d (context by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
ondertekend, hetzij rechtstreeks door de travail, soit directement par l'intéressé.
betrokkene,
De aanvraag kan opgestuurd worden per post of La demande peut être envoyée par la poste ou
per e-mail. Constructiv kan daarnaast ook het par e-mail. Constructiv peut également
indienen van een aanvraag langs digitale weg permettre d'introduire une demande par voie
mogelijk rnaken. électronique.
Artlkel 9. Bij het aanvraagformulier moet een Article 9. Une copie de la décision C62 de
kopie gevoegd worden van de beslissing C62 l'ONEM doit être jointe au formulaire de
van de RVA. De betrokken arbeider kan deze via demande. L'ouvrier concerné peut la demander
de onlinedienst 'Dossier loopbaanonder- via le service en ligne "Dossier interruption de
breking en tijdskrediet' op de website carrière et crédit-temps" sur le site web
socialsecurity.be opvragen. De beslissing C62 socialsecurity.be. La décision C62 sert de
dient als bewijs dat de landingsbaan met 1/5de preuve que l'emploi de fin de carrière avec
tijdskrediet door de RVA werd goedgekeurd en crédit-temps d'1/5ième a été approuvé par
de betrokkene een onderbrekingsuitkering l'ONEM et que l'intéressé bénéficie d'une
geniet. allocation d'interruption.
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-9b7572772e515d8ae97ba001 (context by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
artikel 21 van de statuten van Constructiv l'article 21 des statuts de Constructiv fixe les
bepaalt de uitvoeringsmodaliteiten en de modalités d'exécution et la procédure à
procedure die moet worden gevolgd bij het observer pour l'introduction et le traitement des
indienen en het behandelen van de aanvragen demandes pour obtenir l'indemnité
om de aanvullende vergoeding te bekomen. complémentaire.
De bijzondere gevallen die niet op grond van Les cas particuliers qui ne peuvent être résolus
deze collectieve arbeidsovereenkomst kunnen sur la base de cette convention collective de
worden opgelost, worden door de meest gerede travail, sont à soumettre par la partie la plus
partij voorgelegd aan het Beheerscomité diligente au Comité de gestion prévu à l'article
bedoeld in artikel 21 van de statuten van 21 des statuts de Constructiv.
Constructiv.
Hoofdstul< 7 - Geldigheidsduur Chapitre 7 - Durée de validité
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-67ac9282e9a8a8bfb5e90464 (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
Artikel 17. Deze collectieve arbeidsovereen- Article 17. Cette convention collective de
komst wordt gesloten voor een bepaalde duur. travail est conclue pour une durée déterminée.
Ze treedt in werking op 1 januari 2026 en houdt Elle entre en vigueur le 1er janvier 2026 et expire
op van kracht te zijn op 31 december 2027. le 31 décembre 2027.
Aanvullende vergoeding landingsbaan - cao -19/03/2026 - CCT -Indemnité complémentaire emploi fin de carrière - 6
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-b0a17ac7c210afae74db9eb2 (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
Artikel 10. Met betrekking tot de voorwaarde Article 10. En ce qui concerne la condition
bedoeld in artiket 3, 6° verklaart de betrokken visée à l'article 3, 6°, l'ouvrier concerné déclare
arbeider in het aanvraagformulier dat hij geen dans le formulaire de demande qu'il n'exerce
bijkomende job in het leader van een flexi- pas et n'exercera pas d'emploi complémentaire
jobarbeidsovereenkomst uitoefent of zal dans le cadre d'un contrat de travail flexi-job
uitoefenen tijdens zijn landingsbaan met 1/5de pendant son emploi de fin de carrière avec
tijdskred let. crédit-temps d'1/5ième•
Aanvullende vergoeding landingsbaan - cao - 19/03/2026 - CCT -Indemnité complémentaire emploi fin de carrière - 4
Als Constructiv vaststelt dat de betrokkene zich Si Constructiv constate que l'intéressé ne
niet houdt aan de voorwaarde bedoeld in artikel respecte pas la condition visée à l'article 3, 6°,
3, 6° vervalt het recht op de aanvullende le droit à l'indemnité complémentaire est perdu
vergoeding vanaf de datum waarop de flexi-job à compter de la date à laquelle le flexi-job a
wordt aangevat. De onterecht genoten débuté. Les indemnités indûment perçues sont
vergoedingen worden teruggevorderd. récupérées.
Artikel11. De arbeiders bedoeld in artikel 4 en Article 11. Les ouvriers visés aux articles 4 et S
S die in de loop van hun landingsbaan met 1/Sde qui, au cours de leur emploi de fin de carrière
tijdskrediet aan de sectorale anciënniteits- avec crédit-temps d'1/sième, remplissent les
voorwaarden voldoen, kunnen hun aanvraag conditions d'ancienneté sectorielles, peuvent
indienen van zodra de laatst benodigde introduire leur demande dès que la dernière
legitimatiekaart "rechthebbende" is carte de légitimation "ayant droit" requise leur a
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-8d69036945eba4341c118a9a (context by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
toegekend. De betaling van de aanvullende été délivrée. Le paiement de l'indemnité
vergoeding voor de reeds verlopen maanden complémentaire pour les mois déjà écoulés est
wordt geregulariseerd bij de eerste betaling na régularisé lors du premier paiement après
opening van het recht. l'ouverture du droit.
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-4224c4b9f32f64da8442746c (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
Artikel 12. Het recht op de aanvullende Article 12. Le droit à l'indemnité
vergoeding vervalt van zodra de arbeider zijn complémentaire prend fin dès que le travailleur
landingsbaan met 1/Sde tijdskrediet stopzet of met fin à son emploi de fin de carrière avec
wijzigt tot een ander stelsel van tijdskrediet. Bij crédit-temps d'1/sième ou le transforme en un
stopzetting of wijziging dient de arbeider of de autre régime de crédit-temps. En cas de
vakorganisatie waarbij hij aangesloten is, cessation ou de modification, l'ouvrier ou
Constructiv hiervan onmiddellijk op de hoogte l'organisation syndicale à laquelle il est affilié,
te brengen. doit en informer immédiatement Constructiv.
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-625f66062a6b8aa853bb4423 (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
Artikel 13. Als de arbeider naar een andere Article 13. Si l'ouvrier passe chez un autre
werkgever bedoeld in artikel 1 overstapt en bij employeur visé à l'article 1er et introduit auprès
deze werkgever een aanvraag indient om zijn de ce nouvel employeur une demande visant à
landingsbaan met 1/Sde tijdskrediet verder te poursuivre son emploi de fin de carrière avec
zetten, dient hij ook opnieuw een aanvraag in te crédit-temps d'1/sième, il doit également
dienen bij Constructiv om de aanvullende introduire une nouvelle demande auprès de
vergoeding verder te genieten. Constructiv afin de continuer à bénéficier de
l'indemnité complémentaire.
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-a9f767263e28c9ba3a9078f0 (cited by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
Artikel 14. Het recht op de aanvullende Article 14. Le droit à l'indemnité
vergoeding neemt in elk geval een einde vanaf complémentaire prend fin dans tous les cas à
de datum waarop de betrokken arbeider een partir de la date à laquelle l'ouvrier concerné
pensioen ontvangt, zowel bij vervroegd perçoit une pension, tant en cas de pension
pensioen als op de wettelijke pensioenleeftijd. anticipée qu'à l'âge légal de la pension.
Hootdstuk 6 - Algemene bepalingen Chapitre 6 - Dispositions générales
Artikel15. In toepassing van artikel 7, § 1 van de Article 15. En application de l'article 7, § 1 des
statuten van Constructiv, worden de statuts de Constructiv, le suivi administratif
gedeeltelijke administratieve opvolglng, de partiel, l'introduction des dossiers et la
indiening van de dossiers en de uitbetaling van liquidation de l'indemnité complémentaire
de aanvullende vergoeding toevertrouwd aan sont confiés aux organisations syndicales
de vakorganisatles die deze collectieve signataires de la présente convention collective
arbeidsovereenkomst hebben ondertekend de travail pour les bénéficiaires qui s'adressent
voor de gerechtigden die zich tot hen wenden. à elles. Les autres bénéficiaires s'adressent
De andere gerechtigden wenden zich voor de
Aanvullende vergoeding landingsbaan - cao -19/03/2026 - CCT -Indemnité complémentaire emploi fin de carrière - 5
indiening van hun aanvraag en de uitbetaling directement à Constructiv pour introduire leur
rechtstreeks tot Constructiv. demande et obtenir le paiement.
```

### pc124-cao-2026-03-19-landing-job-supplementary-allowance p-5f4cdcb705a17aaa2371d341 (context by lk-1470f954-a9f0-41e7-ba7e-e424ba4921f6)

```text
Artikel 16. Het Beheerscomité bedoeld in Article 16. Le Comité de gestion prévu à
```

### accidents-at-work-act-1971 p-607c66e2f1ee24230d5f0e01 (context by lk-1598c586-85c2-418c-bdc6-4279a9be706e)

```text
Art. 38/1.[1 Voor de leerlingen en de bij artikel 1/1, behoudens de uitzonderingen bepaald op grond van het vierde lid ervan, bedoelde personen wordt het basisloon voor de berekening van de vergoedingen voor tijdelijke arbeidsongeschiktheid vastgesteld op 12 maal het gewaarborgd gemiddeld minimum maandinkomen, zoals het op het ogenblik van het ongeval is vastgesteld bij een collectieve arbeidsovereenkomst die afgesloten is in de Nationale Arbeidsraad [2 ...]2.
In afwijking van het eerste lid wordt het basisloon voor de berekening van de vergoedingen voor tijdelijke arbeidsongeschiktheid vastgesteld op het minimumbedrag vastgesteld in artikel 39, tweede lid, zolang de getroffene minderjarig is en de vorming of het leercontract geen einde neemt.
Wanneer het ongeval een blijvende arbeidsongeschiktheid of het overlijden van de getroffene veroorzaakt, wordt het basisloon voor de berekening van de vergoedingen vastgesteld op 18 maal het gewaarborgd gemiddeld minimum maandinkomen, zoals het op het ogenblik van het ongeval is vastgesteld bij een collectieve arbeidsovereenkomst die afgesloten is in de Nationale Arbeidsraad [2 ...]2.]1
----------
(1)<Ingevoegd bij W 2018-12-21/49, art. 6, 095; Inwerkingtreding : 01-01-2020>
(2)<W 2024-03-21/22, art. 8, 104; Inwerkingtreding : 01-04-2022>
```

### accidents-at-work-act-1971 p-73cc1a51b5debd01730d8e59 (cited by lk-1598c586-85c2-418c-bdc6-4279a9be706e)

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

### accidents-at-work-act-1971 p-8e159b3478147580a51c6efd (cited by lk-1598c586-85c2-418c-bdc6-4279a9be706e)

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

### accidents-at-work-act-1971 p-d5a44eb328160807ebc2bb94 (cited by lk-1598c586-85c2-418c-bdc6-4279a9be706e)

```text
Art. 39bis.<Ingevoegd bij W 2004-07-09/30, art. 279; Inwerkingtreding : 25-07-2004> Onverminderd de toepassing van artikel 39, eerste (en derde) lid, is het grensloon waarvan de vergoedingen en renten door de verzekeringsondernemingen worden ten laste genomen vastgesteld op 26 410 EUR. De Koning verhoogt voormeld bedrag, desgevallend trapsgewijs, bij een besluit vastgesteld na overleg in de Ministerraad, mits de kosten voor de werkgevers, veroorzaakt door deze verhoging, gecompenseerd worden. <W 2005-07-11/30, art. 5, 049; Inwerkingtreding : 01-09-2004>
Het verschil tussen de vergoedingen en renten vastgesteld overeenkomstig artikel 39, eerste lid, en het vorig lid wordt ten laste genomen door [1 Fedris]1 onder de voorwaarden en volgens de financieringstechnieken bepaald door de Koning, bij besluit vastgesteld na overleg in de Ministerraad.
----------
(1)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
```

### accidents-at-work-act-1971 p-b25f2eb5860e2a40288fe31a (context by lk-1598c586-85c2-418c-bdc6-4279a9be706e)

```text
Art. 40. Het (gemiddeld dagbedrag) is gelijk aan het basisloon gedeeld door 365. <KB 2002-11-05/43, art. 11, 042; Inwerkingtreding : 01-01-2003>
(Wanneer het quotiënt van de deling een gedeelte van een eurocent bedraagt, komt dit gedeelte niet in aanmerking wanneer het geen halve eurocent bereikt, en wordt het voor één eurocent aangerekend wanneer het de halve eurocent bereikt of overtreft.) <KB 2000-07-20/69, art. 5, 035; Inwerkingtreding : 01-01-2002>
Afdeling 5- Betaling.
```

### fedris-terminology-accidents-at-work p-a245fe8636442d9884cf80fe (context by lk-1598c586-85c2-418c-bdc6-4279a9be706e)

```text
Zie ook
Arbeidsongevallenwet van 10.04.1971 (pdf ), art. 35 en volgende voor meer uitleg over het begrip loon
Rechtspraak in verband met het basisloon
```

### fedris-terminology-accidents-at-work p-b7d56900a2caa83712689200 (cited by lk-1598c586-85c2-418c-bdc6-4279a9be706e)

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

### fedris-terminology-accidents-at-work p-0a4edefe6c0a4fb39cb28fc0 (context by lk-1598c586-85c2-418c-bdc6-4279a9be706e)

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

### circular-2020-c-38-withholding-exemption-construction-teams p-fb683b4f81c4023ebf6ee731 (context by lk-3117214e-6aa6-4ecf-9145-dca406be4374)

```text
16. Kunnen de uitzendkantoren deze steunmaatregel toepassen?
Een uitzendkantoor kan aanspraak maken op de steunmaatregel onder de volgende voorwaarden:
- het uitzendkantoor is een onderneming die erkend is voor uitzendarbeid
- het uitzendkantoor stelt één of meerdere uitzendkrachten ter beschikking van een onderneming waar ploegenarbeid wordt verricht (zie FAQ 1)
- deze onderneming stelt de uitzendkrachten tewerk in een systeem van ploegenarbeid en leeft alle andere wettelijke voorwaarden na.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-50068e189c17fd06c144ced6 (cited by lk-3117214e-6aa6-4ecf-9145-dca406be4374)

```text
17. Hoeveel bedraagt deze vrijstelling van doorstorting van de bedrijfsvoorheffing?
De vrijstelling van doorstorting van de bedrijfsvoorheffing is gelijk aan 3 % van de belastbare bezoldigingen van al de werknemers die in aanmerking komen voor deze steunmaatregel.
Vanaf 01.01.2019 bedraagt dit percentage 6 % en vanaf 01.01.2020 bedraagt dit percentage 18 %.
```

### economic-growth-social-cohesion-act-2018-03-26 p-4434867f3e7294df3bdb2112 (context by lk-3117214e-6aa6-4ecf-9145-dca406be4374)

```text
Art. 76. In artikel 8, paragraaf 1, eerste lid, van het koninklijk besluit van 14 november 2008 tot uitvoering van de crisismaatregelen voorzien in de wet van 22 februari 1998 tot vaststelling van het organiek statuut van de Nationale Bank van België, voor wat betreft de oprichting van het Garantiefonds voor financiële diensten, laatstelijk gewijzigd bij de wet van 31 juli 2017, wordt 1° bis vervangen door :
(Beeld niet opgenomen om technische redenen, zie B.St. van 30-03-2018, p. 31636)
Na akkoord van de Nationale Bank van België kan de Koning de intervallen die de individuele risicoscore (IRS) bepalen die aan elke risico-indicator (Aj) moet worden toegekend, in functie van zijn waarde, aanpassen.
De koninklijke besluiten tot aanpassing van de intervallen die de individuele risicoscore (IRS) bepalen die aan elke risico-indicator (Aj) moet worden toegekend, in functie van zijn waarde, hebben geen gevolg meer indien zij niet worden bekrachtigd door de wet binnen de twaalf maanden vanaf hun datum van inwerkingtreding. De bekrachtiging werkt terug tot op de datum van inwerkingtreding van de koninklijke besluiten.
Na akkoord van de Nationale Bank, kan de Koning, bij een in de ministerraad overlegd besluit, bijkomende risico-indicatoren vastleggen die gebruikt dienen te worden bij de berekening van de op de risico's gebaseerde bijdragen.
De Nationale Bank van België deelt jaarlijks aan het Garantiefonds, op zijn verzoek, de door de Nationale Bank berekende waarde van de indicatoren mee van de kredietinstellingen naar Belgisch recht die toelaten hun individuele risicoscore te bepalen;".
Afdeling 2. - Opheffingsbepaling
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-28ef80d0ef7cd01fe4af6aeb (context by lk-3117214e-6aa6-4ecf-9145-dca406be4374)

```text
8. Wetgeving?
Artikels 74 en 75 van de wet van 26.03.2018 betreffende de versterking van de economische groei en de sociale cohesie.
```

### employment-contracts-act-1978 p-3a219d4181e6e7494907924a (context by lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c, lk-4c06d796-0254-4961-ada3-8b56c0ed504f)

```text
Art. 30quinquies. [1 De uitvoering van de arbeidsovereenkomst wordt geschorst in geval van gebrek aan werk wegens economische oorzaken zoals bepaald in de artikelen 51 en 77/1 tot 77/8 van deze wet.
Het gebrek aan werk bedoeld in het eerste lid moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk, dat normaal had moeten worden verricht door de werknemers tijdens de duur van de schorsing van de uitvoering van hun arbeidsovereenkomst, uitbesteedt aan derden.
In geval van niet naleving van het tweede lid is de werkgever er toe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke hij aan derden het werk heeft uitbesteed dat normaal wordt uitgevoerd door deze werknemer.]1
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 8, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-0106a7dc2c31f62a0b3d9246 (cited by lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c, lk-4c06d796-0254-4961-ada3-8b56c0ed504f)

```text
Art. 30sexies. [1 � 1. Onverminderd artikel 30quater, heeft de werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand en die naar aanleiding van een plaatsing in het kader van een langdurige pleegzorg een minderjarig kind in zijn gezin onthaalt, met het oog op de zorg voor dit kind, eenmalig recht op pleegouderverlof gedurende een aaneengesloten periode van maximum zes weken. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken pleegouderverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
Het pleegouderverlof van zes weken per ouder wordt als volgt opgetrokken voor de pleegouder of voor beide pleegouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.
De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 4 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het pleegouderverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
Indien het pleeggezin bestaat uit twee personen, die beiden zijn aangesteld als pleegouder van het kind, worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op pleegouderverlof van de andere pleegouder als bedoeld in artikel 18bis, � 4, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.
De maximumduur van het pleegouderverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag of dat tenminste 9 punten toegekend worden in de drie pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag.
De maximumduur van het pleegouderverlof wordt met twee weken per pleegouder verlengd ingeval van gelijktijdig onthaal van meerdere minderjarige kinderen naar aanleiding van een plaatsing in het kader van langdurige pleegzorg.
� 2. Om het recht op pleegouderverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twaalf maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
De Koning kan een ander aanknopingspunt bepalen voor de aanvang van de termijn van twaalf maanden als bedoeld in het eerste lid.
� 3. Tijdens het pleegouderverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het pleegouderverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 4. De werknemer die gebruik wenst te maken van het recht op pleegouderverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het pleegouderverlof te vermelden.
De werknemer dient, uiterlijk op het ogenblik waarop het pleegouderverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op pleegouderverlof doet ontstaan.
� 5. De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op pleegouderverlof gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het pleegouderverlof.
```

### employment-contracts-act-1978 p-6e84e365305c5a137ed37b5f (cited by lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c, lk-4c06d796-0254-4961-ada3-8b56c0ed504f)

```text
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
indien de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het loon voor drie maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
� 6. Voor de toepassing van dit artikel wordt onder langdurige pleegzorg verstaan : pleegzorg waarvan bij aanvang duidelijk is dat het kind voor minstens zes maanden in hetzelfde pleeggezin bij dezelfde pleegouder of dezelfde pleegouders zal verblijven.
De Koning kan voor de toepassing van dit artikel de begrippen onthaal en langdurige pleegzorg verder verduidelijken.]1
----------
(1)<Ingevoegd bij W 2018-09-06/12, art. 3, 092; Inwerkingtreding : 01-01-2019>
```

### employment-contracts-act-1978 p-2400fd446a6de41f5c360b48 (context by lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c, lk-4c06d796-0254-4961-ada3-8b56c0ed504f; excerpt; retrieve the complete passage with source.passages)

```text
Art. 31.<W 1999-06-13/61, art. 8, 043; Inwerkingtreding : 01-12-2002> � 1. De onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval, schorst de uitvoering van de overeenkomst.
� 2. De werknemer is verplicht zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid.
Indien een collectieve arbeidsovereenkomst of het arbeidsreglement dit voorschrijft of bij ontstentenis van dergelijk voorschrift, op verzoek van de werkgever, legt de werknemer aan deze laatste een geneeskundig getuigschrift voor. Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven.
Behoudens in geval van overmacht zendt de werknemer het geneeskundig getuigschrift op of geeft hij het af op de onderneming, binnen twee werkdagen vanaf de dag van de ongeschiktheid of de dag van de ontvangst van het verzoek, tenzij een andere termijn bij collectieve arbeidsovereenkomst of door het arbeidsreglement is bepaald. [1 ...]1
[2 � 2/1. In afwijking van � 2, tweede en derde lid, is de werknemer er [3 tweemaal]3 per kalenderjaar niet toe gehouden een geneeskundig getuigschrift voor te leggen voor de eerste dag van een arbeidsongeschiktheid. In voorkomend geval deelt hij de werkgever onmiddellijk mee op welk adres hij zal verblijven tijdens deze eerste dag van arbeidsongeschiktheid, tenzij dit adres overeenstemt met zijn gewoonlijke verblijfplaats die bij de werkgever gekend is.
De ondernemingen die minder dan 50 werknemers tewerkstellen op 1 januari van het kalenderjaar waarin de arbeidsongeschiktheid zich voordoet, kunnen afwijken van het eerste lid door middel van een collectieve arbeidsovereenkomst of het arbeidsreglement.]2
� 3. Bovendien mag de werknemer niet weigeren een door de werkgever gemachtigd en betaald arts die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde, hierna controlearts genoemd, te ontvangen, noch zich door deze te laten onderzoeken. Behoudens wanneer diegene die het geneeskundig getuigschrift aan de werknemer heeft afgeleverd oordeelt dat zijn gezondheidstoestand hem niet toelaat zich naar een andere plaats te begeven, moet de werknemer zich desgevraagd bij de controlearts aanbieden. De reiskosten van de werknemer zijn ten laste van de werkgever.
[1 Een collectieve arbeidsovereenkomst gesloten hetzij in een paritair comit� of subcomit�, hetzij buiten een paritair orgaan, of het arbeidsreglement kan een dagdeel bepalen van maximum 4 aaneengesloten uren die zich tussen 7 uur en 20 uur bevinden, gedurende hetwelk de werknemer zich in zijn woonplaats of een aan de werkgever meegedeelde verblijfplaats ter beschikking houdt voor een bezoek van een controlearts.]1
De controlearts gaat na of de werknemer werkelijk arbeidsongeschikt is, verifieert de waarschijnlijke duur van de arbeidsongeschiktheid en, in voorkomend geval, de andere medische gegevens voorzover die noodzakelijk zijn voor de toepassing van de bepalingen van deze wet; alle andere vaststellingen blijven onder het beroepsgeheim.
De controlearts oefent zijn opdracht uit overeenkomstig de bepalingen van artikel 3 van de wet van 13 juni 1999 betreffende de controlegeneeskunde.
[1 � 3/1. De werknemer die :
- in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;
- in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;
- in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,
kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan.]1
� 4. De controlearts overhandigt zo spoedig mogelijk, eventueel na raadpleging van diegene die het in � 2 bedoelde geneeskundig getuigschrift heeft afgeleverd, zijn bevindingen schriftelijk aan de werknemer. Indien de werknemer op dat ogenblik kenbaar maakt dat hij niet akkoord gaat met de bevindingen van de controlearts, wordt dit door deze laatste vermeld op voornoemd geschrift. Vanaf de datum van het eerste controleonderzoek waartoe de werknemer werd uitgenodigd of de datum van het eerste huisbezoek van de controlearts, kan aan de werknemer het recht worden ontzegd op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon, met uitzondering van de periode van arbeidsongeschiktheid waarover er geen betwisting is.
� 5. Onverminderd de bevoegdheid van de hoven en rechtbanken worden de geschillen van medische aard welke rijzen tussen de werknemer en de controlearts bij wijze van scheidsrechterlijke procedure beslecht. De beslissing die voortvloeit uit deze scheidsrechterlijke procedure is definitief en bindt de partijen.
Binnen twee werkdagen na de overhandiging van de in � 4 bedoelde bevindingen door de controlearts, kan de meest gerede partij met het oog op het beslechten van het medisch geschil een arts-scheidsrechter aanwijzen die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde en voorkomt op de lijst die in uitvoering van voornoemde wet werd vastgesteld, voorzover over de aanwijzing van de arts-scheidsrechter binnen voornoemde termijn geen akkoord kon worden bereikt. De werkgever kan de controlearts en de werknemer diegene die hem het geneeskundig getuigschrift overhandigd heeft, uitdrukkelijk machtiging geven om de arts-scheidsrechter aan te wijzen.
De arts-scheidsrechter voert het medisch onderzoek uit en beslist in het medisch geschil binnen drie werkdagen na zijn aanwijzing. Alle andere vaststellingen blijven onder het beroepsgeheim.
De kosten van deze procedure, alsmede de eventuele verplaatsingskosten van de werknemer, vallen ten laste van de verliezende partij. De Koning bepaalt de ko
[... 22 more characters]
```

### employment-contracts-act-1978 p-9a274f2adab4901f1697823c (context by lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac, lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
Art. 30bis.<Ingevoegd bij W 1991-05-29/31, art. 1, 023; Inwerkingtreding : 20-07-1991> [1 � 1.]1 De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen.
De nadere regelen voor de uitoefening van dat recht en inzonderheid de duur van de afwezigheid, de ervoor in aanmerking komende gebeurtenissen en gebeurlijk het aantal dagen van die afwezigheid worden vastgesteld bij een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en, wat de werknemers betreft waarop voornoemde collectieve arbeidsovereenkomst niet van toepassing is door de Koning. [1 De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar.]1
Onverminderd gunstiger bepalingen kan de Koning voor de werknemers die niet worden bedoeld door de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad het aantal dagen vaststellen gedurende welke de werknemer van het werk mag wegblijven met behoud van loon.
[1 � 2. De werknemer heeft het recht om, in het kader van paragraaf 1, van het werk afwezig te zijn gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar, met het oog op het verlenen van persoonlijke zorg of steun aan een gezinslid of een familielid dat om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun, volgens de voorwaarden en regels waarin deze paragraaf voorziet.
Voor de toepassing van deze paragraaf wordt verstaan onder:
1� gezinslid: elke persoon die samenwoont met de werknemer;
2� familielid: de echtgenoot van de werknemer of de persoon met wie de werknemer wettelijk samenwoont, zoals geregeld door de artikelen 1475 en volgende van het oud Burgerlijk Wetboek, alsook de bloedverwanten tot de eerste graad van de werknemer;
3� een ernstige medische reden als gevolg waarvan men behoefte heeft aan aanzienlijke zorg of steun: elke gezondheidstoestand, al dan niet het gevolg van een ziekte of medische ingreep, die door de behandelende arts als dusdanig wordt beschouwd en waarbij de arts oordeelt dat er behoefte is aan aanzienlijke zorg of steun;
4� zorg of steun: elke vorm van sociale, familiale of emotionele bijstand of verzorging.
De werknemer die gebruik wenst te maken van het recht op zorgverlof, zoals bedoeld in deze paragraaf, stelt zijn werkgever hier vooraf van in kennis.
De werknemer bezorgt de werkgever ter staving van zijn afwezigheid zo spoedig mogelijk een attest dat in het kalenderjaar waarin het zorgverlof wordt opgenomen door de behandelend arts van het betrokken gezinslid of familielid is afgeleverd en waaruit blijkt dat dit gezinslid of familielid om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun. Dit attest mag de medische reden zelf niet vermelden.
Het recht op zorgverlof dat op basis van deze paragraaf wordt opgenomen, wordt aangerekend op het verlof om dwingende redenen bedoeld in paragraaf 1.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, een uitkering toekennen voor elke dag zorgverlof, als bedoeld in deze paragraaf, waarvoor de werknemer niet gerechtigd is op loon in het kader van paragraaf 1, het bedrag van deze uitkering bepalen, alsmede de nadere voorwaarden en regelen tot toekenning ervan.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op zorgverlof, zoals bedoeld in deze paragraaf, gedurende een periode die ingaat op het ogenblik van de kennisgeving aan de werkgever, en uiterlijk op de dag van de opname van dit zorgverlof, en eindigt een maand na de opname ervan, behalve om redenen die vreemd zijn aan de opname van het zorgverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het zevende lid, of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Voor de toepassing van het zevende tot en met het negende lid wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het zevende lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 7, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-5790a50c273391848dfa73b1 (cited by lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac, lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
Art. 30ter.<Ingevoegd bij W 2004-07-09/30, art. 293; Inwerkingtreding : 25-07-2004> � 1. De werknemer die in het kader van een adoptie een [3 minderjarig]3 kind in zijn gezin onthaalt, heeft, met het oog op de zorg voor dit kind, recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken [3 ...]3. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
[3 Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.]3
[3 De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, � 2, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.]3
De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag [4 of dat ten minste 9 punten toegekend worden in alle drie de pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag]4.
[3 De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen.]3
[5 � 1/1. Om het recht op adoptieverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen overeenkomstig artikel 361-3, 5� of artikel 361-5, 4� van het Burgerlijk Wetboek, teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin.
Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof zoals bepaald bij � 1, eerste lid.]5
� 2. Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 3. De werknemer die gebruik wenst te maken van het recht op adoptieverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. [5 Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.]5
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden.
De werknemer dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan.
```

### employment-contracts-act-1978 p-2c0fc8ccebccaa5327cf0782 (cited by lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac, lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
� 4. De werkgever mag geen handeling stellen die tot ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op adoptieverlof, gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het adoptieverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
[6 � 5. Wanneer de werknemer die zijn werkgever overeenkomstig paragraaf 3, eerste en tweede lid, op de hoogte heeft gebracht van de opname van het adoptieverlof, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de opname van het adoptieverlof, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]6
----------
(3)<W 2018-09-06/12, art. 2, 092; Inwerkingtreding : 01-01-2019>
(4)<W 2018-12-14/02, art. 2, 093; Inwerkingtreding : 31-12-2018>
(5)<W 2018-09-06/12, art. 2/1, 092; Inwerkingtreding : 01-01-2019>
(6)<W 2022-10-07/08, art. 8, 104; Inwerkingtreding : 10-11-2022>
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf, lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf, lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf, lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-38a56466fc65fbb00296653d (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
van 2018. trimestres de 2018.
Hoofdstuk 2 - Wijziging basiscao forfait Chapitre 2 - Modification de la CGT de
van 3 juni 2004 base du forfait du 3 juin 2004
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-0233d0f860b963e638b68827 (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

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

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-997f6c83a77691569a1ea9dd (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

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

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-605b714affdd3ccb5f8e105a (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Hoofdstuk 4 - Geldigheidsduur Chapitre 4 - Durée de validité
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment p-372f921645dd7555416b39d1 (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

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

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27 p-4b9072ab2add3a4118dd8be5 (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27 p-3888a896ddacec7966480d4b (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bij- Article 1er. Est rendue obligatoire la convention collective de travail
lage overgenomen collectieve arbeidsovereenkomst van 12 okto- du 12 octobre 2017, reprise en annexe, conclue au sein de la
ber 2017, gesloten in het Paritair Comité voor het bouwbedrijf, tot Commission paritaire de la construction, fixant la cotisation forfaitaire
vaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- due au ″Fonds de sécurité d’existence des ouvriers de la construction″
zekerheid van de werklieden uit het bouwbedrijf″ en tot vaststelling et fixant le montant trimestriel de cette cotisation forfaitaire.
van het kwartaalbedrag van die forfaitaire bijdrage.
BELGISCH STAATSBLAD — 27.07.2018 — MONITEUR BELGE 59507
```

### pc124-cao-2017-10-12-fbz-quarterly-contribution-amendment-binding-royal-decree-2018-06-27 p-6387241a269c4787a409ddcc (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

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

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-1c03b2465496a3f867e6b7fd (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1er. La présente convention collective de travail est applicable
de ondernemingen die onder het Paritair Comité voor het bouwbedrijf aux employeurs des entreprises ressortissant à la Commission paritaire
ressorteren en op de arbeiders die zij tewerkstellen, alsook op de de la construction et aux ouvriers qu’ils occupent, ainsi qu’aux agences
uitzendkantoren voor de arbeiders die zij ter beschikking stellen van de d’intérim qui mettent des intérimaires à la disposition des entreprises
bouwbedrijven. de construction.
Ze heeft tot doel de berekeningswijze van de forfaitaire bijdrage, Elle a pour but de modifier le mode de calcul de la cotisation
bepaald in artikel 3 van de collectieve arbeidsovereenkomst van forfaitaire, défini par l’article 3 de la convention collective de travail du
3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het ″Fonds 3 juin 2004 fixant la cotisation forfaitaire due au ″Fonds de sécurité
voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ te d’existence des ouvriers de la construction″.
wijzigen.
Ze stelt eveneens in uitvoering van artikel 4 van vermelde collectieve Elle fixe également, en exécution de l’article 4 de la convention
arbeidsovereenkomst van 3 juni 2004, het kwartaalbedrag vast van de collective de travail du 3 juin 2004 précitée, le montant trimestriel de la
forfaitaire bijdrage aan het ″Fonds voor bestaanszekerheid van de cotisation forfaitaire due au ″Fonds de sécurité d’existence des ouvriers
werklieden uit het bouwbedrijf″ voor het 2e, 3e, en 4e kwartaal de la construction″ pour les 2e, 3e et 4e trimestres de 2006.
van 2006.
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-54a45c9dc22841b49021946f (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Art. 2. Artikel 3 van de collectieve arbeidsovereenkomst van Art. 2. L’article 3 de la convention collective de travail du 3 juin 2004
3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het ″Fonds fixant la cotisation forfaitaire due au ″Fonds de sécurité d’existence des
voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ wordt ouvriers de la construction″ est remplacé par les dispositions suivantes :
vervangen door de volgende bepalingen :
″De verschuldigde bijdrage wordt voor het geheel van de tewerk- ″La cotisation due est calculée pour l’ensemble des occupations, au
stellingen, in de zin van artikel 2, 1o, van het koninklijk besluit van sens de l’article 2, 1o, de l’arrêté royal du 16 mai 2003 pris en exécution
16 mei 2003 tot uitvoering van hoofdstuk VII van titel IV van de du chapitre VII du titre IV de la loi-programme du 24 décembre 2002 (I),
programmawet van 24 november 2002 (I), betreffende de harmonise- visant à harmoniser et à simplifier les régimes de réductions de
ring en vereenvoudiging van de regelingen inzake verminderingen van cotisations de sécurité sociale, dont la catégorie d’employeur est égale
de sociale zekerheidsbijdragen, waarvoor de werkgeverscategorie à 024, 026, 044, 054, 224, 226, 244 ou 254 et à l’exception des occupations
gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″
van de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :
aangeduid, als volgt berekend :
F x u (c) F x u (c)
waarbij : dont :
- F = het kwartaalbedrag van de forfaitaire bijdrage bedoeld in - F = le montant trimestriel de la cotisation forfaitaire, visé à l’article 4
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-afa9a84d7aecffce3f4adb75 (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
artikel 4 van deze overeenkomst; de la présente convention;
- u = de prestatiebreuk bedoeld in artikel 2, 2o, van het koninklijk - u = la fraction des prestations visée à l’article 2, 2o, de l’arrêté royal
besluit van 16 mei 2003 tot uitvoering van hoofdstuk VII van titel IV du 16 mai 2003 pris en exécution du chapitre VII du titre IV de la
van de programmawet van 24 december 2002 (I), betreffende de loi-programme du 24 décembre 2002 (I), visant à harmoniser et à
harmonisering en vereenvoudiging van de regelingen inzake vermin- simplifier les régimes de réductions de cotisations de sécurité sociale;
deringen van de sociale zekerheidsbijdragen;
- u (c) = de som, per werkgeverscategorie, van alle tewerkstellingen - u (c) = la somme, par catégorie d’employeur, de toutes les
bedoeld in dit artikel u (c) kan niet groter zijn dan 1. occupations visées au présent article, u (c) ne peut être supérieure à 1.
In afwijking echter op de bepalingen van voormeld artikel 2, 2o, van Toutefois, par dérogation aux dispositions de l’article 2, 2o, de l’arrêté
het koninklijk besluit van 16 mei 2003, worden voor de berekening van royal du 16 mai 2003 précité, les formules pour le calcul de la fraction
de forfaitaire bijdrage de formules voor de berekening van de des prestations ″u″ sont, pour le calcul de la cotisation forfaitaire,
prestatiebreuk ″u″ als volgt aangepast : adaptées comme suit :
- voor de tewerkstellingen die uitsluitend in dagen worden aange- - pour les occupations qui sont exclusivement déclarées en jours, le
geven, wordt de factor ″X″ in de formule voor de berekening van de facteur ″X″ de la formule pour le calcul de la fraction des prestations
prestatiebreuk ″u″ verhoogd met alle andere dagen aangegeven als ″u″, est augmenté de tous les autres jours déclarés comme données
prestatiegegeven in de DmfA, met inbegrip van de dagen gedekt door relatives aux prestations dans la DmfA, y compris les jours couverts par
een verbrekingsvergoeding, maar met uitzondering van de dagen die une indemnité de rupture, mais à l’exception des jours déclarés,
in overeenstemming met de codificatie van de arbeidstijdgegevens conformément à la codification des données de temps de travail sous
worden aangegeven onder de codes 10 (gewaarborgd loon 2e week en les codes 10 (rémunération garantie 2e semaine et autres), 11 (incapacité
47394 BELGISCH STAATSBLAD — 18.09.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-73028e25d3470d107b9f827f (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
andere), 11 (arbeidsongeschiktheid met aanvulling of voorschot over- de travail avec complément ou avance conformément à la convention
eenkomstig de collectieve arbeidsovereenkomst 12bis/13bis), 50 (ziek- collective de travail 12bis/13bis), 50 (maladie), 51 (protection de la
te), 51 (moederschapsbescherming), 60 (arbeidsongeval) en 61 (beroeps- maternité), 60 (accident du travail) et 61 (maladie professionnelle);
ziekte);
- voor de tewerkstellingen die in dagen en uren worden aangegeven, - pour les occupations qui sont déclarées en jours et en heures, le
wordt de factor ″Z″ in de formule van de berekening van de facteur ″Z″ de la formule pour le calcul de la fraction des prestations
prestatiebreuk ″u″ verhoogd met alle andere uren aangegeven als ″u″, est augmenté de toutes les autres heures déclarées comme données
prestatiegegeven in de DmfA, met inbegrip van de uren gedekt door relatives aux prestations dans la DmfA, y compris les heures couvertes
een verbrekingsvergoeding, maar met uitzondering van de uren die in par une indemnité de rupture, mais à l’exception des heures déclarées,
overeenstemming met de codificatie van de arbeidstijdgegevens wor- conformément à la codification des données de temps de travail, sous
den aangegeven onder de codes 10 (gewaarborgd loon 2e week en les codes 10 (rémunération garantie 2e semaine et autres), 11 (incapacité
andere), 11 (arbeidsongeschiktheid met aanvulling of voorschot over- de travail avec complément ou avance conformément à la convention
eenkomstig de collectieve arbeidsovereenkomst 12bis/13bis), 50 (ziek- collective de travail 12bis/13bis), 50 (maladie), 51 (protection de la
te), 51 (moederschapsbescherming), 60 (arbeidsongeval) en 61 beroeps- maternité), 60 (accident du travail) et 61 (maladie professionnelle).
ziekte).
Per arbeider mag de som van de resultaten van de per werkgevers- Par ouvrier, la somme des résultats de la formule visée au 1er alinéa
categorie toegepaste formule bedoeld in het 1e lid, niet hoger zijn dan et appliquée par catégorie d’employeur, ne peut être supérieure au
het hoogste kwartaalbedrag dat voor het kwartaal van toepassing is montant trimestriel le plus élevé qui est d’application pour le trimestre
overeenkomstig artikel 4 van deze overeenkomst. In voorkomend conformément à l’article 4 de la présente convention. Le cas échéant,
geval, wordt het hoogste bekomen resultaat zodanig gereduceerd dat le plus élevé des résultats obtenus est réduit afin que la somme visée
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-9a01d73c435a55d7399d46ee (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
de bedoelde som gelijk wordt aan het hoogste van toepassing zijnde devienne égale au montant le plus élevé d’application pour le
kwartaalbedrag. ». trimestre. ».
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-3298a2af99686c98c6c4200a (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-8206f6ad6663c1d3fcea4358 (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 9 februari 2006, du 9 février 2006, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 3 juni 2004 tot vaststelling van travail du 3 juin 2004 fixant la cotisation forfaitaire due au ″Fonds
de forfaitaire bijdrage aan het ″Fonds voor bestaanszekerheid van de de sécurité d’existence des ouvriers de la construction″.
werklieden uit het bouwbedrijf″.
BELGISCH STAATSBLAD — 18.09.2006 − Ed. 2 — MONITEUR BELGE 47393
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-91bac9621be7294ddc7e3267 (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 5 augustus 2006. Donné à Bruxelles, le 5 août 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 9 februari 2006 Convention collective de travail du 9 février 2006
Wijziging van de collectieve arbeidsovereenkomst van 3 juni 2004 tot Modification de la convention collective de travail du 3 juin 2004 fixant
vaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- la cotisation forfaitaire due au ″Fonds de sécurité d’existence des
zekerheid van de werklieden uit het bouwbedrijf″ (Overeenkomst ouvriers de la construction″ (Convention enregistrée le 7 mars 2006
geregistreerd op 7 maart 2006 onder het nummer 78902/CO/124) sous le numéro 78902/CO/124)
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-f6bf56e29a45eb6bc72129e8 (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 4. La présente convention collective de travail est conclue pour
een bepaalde duur, met uitzondering van artikel 2. Ze houdt op une durée déterminée, à l’exception de l’article 2. Elle entre en vigueur
uitwerking te hebben op 31 december 2006. le 1er avril 2006 et expire le 31 décembre 2006.
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-276cbb6470dfe3c3ab7bc5dc (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 2 van deze overeenkomst dat de collectieve arbeidsovereen- L’article 2 de la présente convention collective qui modifie la
komst van 3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het convention collective de travail du 3 juin 2004 fixant la cotisation
″Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ forfaitaire due au ″Fonds de sécurité d’existence des ouvriers de la
wijzigt, treedt in werking op 1 april 2006 en heeft dezelfde geldigheids- construction″, entre en vigueur le 1er avril 2006 et a une durée et des
duur en opzeggingsmodaliteiten als de collectieve arbeidsovereen- modalités de préavis identiques à la convention collective de travail
komst dat het wijzigt. qu’il modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 5 août 2006.
5 augustus 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 3631 [2006/202435] F. 2006 — 3631 [2006/202435]
5 AUGUSTUS 2006. — Koninklijk besluit waarbij algemeen verbin- 5 AOUT 2006. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 6 octobre 2005, conclue au sein de la
6 oktober 2005, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, prolongeant la conven-
drijf, tot verlenging van de collectieve arbeidsovereenkomst van tion collective de travail du 18 avril 2002 relative à la mise en
18 april 2002 betreffende de uitwerking van nieuwe arbeidsrege- œuvre de nouveaux régimes de travail dans certaines entreprises
lingen voor bepaalde ondernemingen die ressorteren onder het ressortissant à la Commission paritaire de la construction (1)
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-fb5620e5abe2f0012dcc7640 (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Paritair Comité voor het bouwbedrijf (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de
arbeidsovereenkomsten en de paritaire comités, inzonderheid op travail et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2006-02-09-fbz-contribution p-a62aae002e3b01b86450b873 (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 1. Deze CAO is van toepassing op de Article 1 e r . La présente CCT est applicable aux
werkgevers van de ondernemingen die onder het employeurs des entreprises ressortissant à la
Paritair Comité voor het Bouwbedrijf ressorteren Commission paritaire de la construction et aux
en op de arbeiders die zij tewerkstellen, alsook op ouvriers qu'ils occupent, ainsi qu'aux agences
de uitzendkantoren voor de arbeiders die zij ter d'intérim qui mettent des intérimaires à la
beschikking stellen van bouwbedrijven. disposition des entreprises de construction.
Ze heeft tôt doel de berekeningswijze van de Elle a pour but de modifier le mode de calcul de la
forfaitaire bijdrage, bepaald in artikel 3 van de CAO cotisation forfaitaire, défini par l'article 3 de la CCT
van 3 juni 2004 tôt vaststelling van de forfaitaire du 3 juin 2004 fixant la cotisation forfaitaire due au
bijdrage aan het Fonds voor bestaanszekerheid Fonds de sécurité d'existence des ouvriers de la
van de werklieden uit het bouwbedrijf, te wijzigen. construction.
Ze stelt tevens, in uitvoering van artikel 4 van de Elle fixe également, en exécution de l'article 4 de
voormelde CAO van 3 juni 2004, het la CCT du 3 juin 2004 précitée, le montant
kwartaalbedrag vast van de forfaitaire bijdrage aan trimestriel de la cotisation forfaitaire due au Fonds
het Fonds voor bestaanszekerheid van de de sécurité d'existence des ouvriers de la
werklieden uit het bouwbedrijf voor het 2 e , 3e en 4e construction pour les 2e, 3e et 4e trimestres de
kwartaal van 2006. 2006.
```

### pc124-cao-2006-02-09-fbz-contribution p-e2ae9596a79c95bbe4ce20b7 (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 2. Artikel 3 van de CAO van 3 juni 2004 tôt Article 2. L'article 3 de la CCT du 3 juin 2004
vaststelling van de forfaitaire bijdrage aan het fixant la cotisation forfaitaire au Fonds de sécurité
Fonds voor bestaanszekerheid van de werklieden d'existence des ouvriers de la construction est
uit het bouwbedrijf wordt vervangen door de remplacé par les dispositions suivantes:
volgende bepalingen:
"De verschuldigde bijdrage wordt voor het geheel "La cotisation due est calculée pour l'ensemble des
van de tewerkstellingen, in de zin van artikel 2, 1° occupations, au sens de l'article 2, 1° de l'AR du
van het KB van 16 mei 2003 tôt uitvoering van 16 mai 2003 pris en exécution du Chapitre 7 du
hoofdstuk 7 van titel IV van de programmawet van Titre IV de la loi-programme du 24 décembre 2002
24 december 2002 (I), betreffende de (I), visant à harmoniser et à simplifier les régimes
harmonisering en vereenvoudiging van de de réductions de cotisations de sécurité sociale,
regelingen inzake verminderingen van de sociale dont la catégorie d'employeur est égale à 024,
zekerheidsbijdragen, waarvoor de werkgevers- 026, 044, 054, 224, 226, 244 ou 254 et à
categorie gelijk is aan 024, 026, 044, 054, 224, l'exception des occupations pour lesquelles la
226, 244 of 254 en met uitzondering van de caractéristique 'type de contrat d'apprentissage'
tewerkstellingen waarvoor het kenmerk 'type est mentionnée, comme suit :
leerovereenkomst' is aangeduid, als volgt
BEGISTR.-ENREGiSTR.
CAO 09/02/2006
Forfaitaire bijdrage FBZ
```

### pc124-cao-2006-02-09-fbz-contribution p-4d18492c68a21af2dc5df3ff (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
0 7 -03- 2006 CCT 09/02/2006
otisation forfaitaire FSE
1 3 -02- 200$, N°
berekend:
F x u (c) F x |J
Waarbij: Dont:
F = net kwartaalbedrag van de forfaitaire F = le montant trimestriel de la cotisation
bijdrage bedoeld in artikel 4 van deze forfaitaire, visé à l'article 4 de la présente
overeenkomst; convention;
|j = de prestatiebreuk bedoeld in artikel 2, 2° u = la fraction des prestations visée à l'article
van het KB van 16 mei 2003 tôt uitvoering van 2, 2° de l'AR du 16 mai 2003 pris en exécution
hoofdstuk 7 van titel IV van de programmawet du Chapitre 7 du Titre IV de la loi-programme
van 24 december 2002 (I), betreffende de du 24 décembre 2002 (I), visant à harmoniser
harmonisering en vereenvoudiging van de et à simplifier les régimes de réductions de
regelingen inzake verminderingen van de cotisations de sécurité sociale;
sociale zekerheidsbijdragen;
u (C) = de som, per werkgeverscategorie, van u (c) = la somme, par catégorie d'employeur, de
aile tewerkstellingen bedoeld in dit artikel. |j (c) toutes les occupations visées au présent
kan nietgroterzijn dan 1. article, u (C) ne peut être supérieur à 1.
In afwijking echter op de bepalingen van het Toutefois, par dérogation aux dispositions de
```

### pc124-cao-2026-10-15-flexi-jobs p-634b20584378e56a2efb9a54 (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Neerlegging-Dépôt: 15/10/2026
Regist.-Enregistr.: 05/11/2026
N°: 202768/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 15 oktober 2026 15 octobre 2026
Flexi-jobs Flexi-jobs
Hoofdstuk 1 -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-10-15-flexi-jobs p-e14c380063eee24b2bc23893 (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder arbeiders: de arbeiders en entend par ouvrier : les ouvriers et les ouvrières.
arbeidsters.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
```

### pc124-cao-2026-10-15-flexi-jobs p-2e2a59ea9e9e8f7313ec3eae (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 2. Deze collectieve arbeidsovereen­ Article 2. La présente convention collective de
komst heeft tot doel om de flexi-job travail a pour objectif de limiter l'occupation
tewerkstelling te beperken voor de dans le cadre de flexi-jobs pour les entreprises
ondernemingen die ressorteren onder het ressortissant à la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf en stelt Construction et fixe à cet effet des critères
daartoe criteria van gedeeltelijke uitsluiting vast. d'exclusion partielle.
In overeenstemming met artikel2 van de wet van Conformément à l'article 2 de la loi du 16
16 november 2015 houdende diverse novembre 2015 portant des dispositions
bepalingen inzake sociale zaken, zoals gewijzigd diverses en matière sociale, telle que modifiée
door de wet van 28juni 2026 houdende diverse par la loi du 28 juin 2026 portant des dispositions
bepalingen inzake flexi-jobs, wordt een diverses en matière de flexi-jobs, une exclusion
(gedeeltelijke) uitsluiting in principe opgenomen (partielle) est en principe reprise dans un arrêté
in een koninklijk besluit. royal.
Indien, om welke reden ook, de in deze Si, pour quelque raison que ce soit, les critères
overeenkomst bepaalde criteria niet zouden prévus par la présente convention ne
voldoen om de gedeeltelijke uitsluiting op te permettaient pas de prévoir l'exclusion partielle
nemen in een in het vorig lid bedoeld koninklijk dans un arrêté royal visé à l'alinéa précédent,
besluit, belet dit niet dat de beperkingen cela n'empêcherait pas que les limitations
bepaald in deze overeenkomst van toepassing prévues par la présente convention soient
zijn en kunnen afgedwongen worden door de applicables et puissent être imposées par la
```

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/00/ CO/1240000).
1240000).
```

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomst door een onderneming bedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 8. Deze collectieve arbeidsovereen­ Article 8. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30
30juni 2027. juin 2027.
Zij kan voor het verstrijken van de Elle peut toutefois être dénoncée par l'une des
geldigheidsduur evenwel door één der partijen parties avant l'expiration de sa durée de validité,
worden opgezegd met in achtneming van een moyennant le respect d'un délai de préavis d'un
opzeggingstermijn van één maand. De opzegging mois. La dénonciation est notifiée par lettre
wordt betekend bij aangetekend schrijven, recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la Construction.
voor het Bouwbedrijf.
De ondertekenende partijen evalueren uiterlijk Les parties signataires évaluent au plus tard au
in de maand mei 2027 de toepassing van deze cours du mois de mai 2027 l'application de cette
collectieve arbeidsovereenkomst met het oog convention collective de travail en vue de
op het sluiten van een nieuwe collectieve conclure une nouvelle convention collective de
arbeidsovereenkomst ten einde de in deze travail afin de confirmer, d'adapter ou de
overeenkomst bepaalde uitsluitingen te supprimer les exclusions prévues par la
bevestigen, aan te passen of op te heffen. présente convention.
Bij gebrek aan een nieuwe collectieve À défaut d'une nouvelle convention collective de
arbeidsovereenkomst komen de in deze travail, les exclusions prévues par la présente
```

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### pc124-cao-2026-07-16-flexi-jobs p-21bf352c5b2fae000b3f8bb1 (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/CO/ CO/1240000).
1240000).
```

### pc124-cao-2026-07-16-flexi-jobs p-d0887930aeafcb8e61b6de9f (cited by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
CAO flexi-jobs -16/07/2026 - CCT flexi-jobs - 4
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomstdooreen ondernemingbedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-07-16-flexi-jobs p-a039de929563cba248f2d3cd (context by lk-4e73aa46-efcb-4919-897d-d59f6222cddf)

```text
artikel 1 zijn bijgevolg uitgesloten van aile conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
```

### employment-contracts-act-1978 p-feb3ba863fa5dda3151d40d2 (context by lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007> � 1. De werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten of om het hoofd te bieden aan situaties die voortvloeien uit de plaatsing in zijn gezin van ��n of meerdere personen die in het kader van die pleegzorg aan hem zijn toevertrouwd. De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden. Indien het pleeggezin bestaat uit twee werknemers, die beiden zijn aangesteld als pleegouder, dienen deze dagen onder hen te worden verdeeld.
� 2. Onverminderd gunstiger regelingen kan de Koning, na advies van de Nationale Arbeidsraad, op algemene wijze, het aantal dagen, bedoeld in � 1, verhogen.
Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in � 1, tot maximum 10 per kalenderjaar en per gezin.
De Koning bepaalt tevens, na advies van de Nationale Arbeidsraad, wat moet worden begrepen onder pleegouder en pleeggezin en stelt de nadere regelen vast voor de uitoefening van het recht op afwezigheid van het werk, inzonderheid de soort plaatsing, de soort verplichtingen, opdrachten en situaties die voortvloeien uit de plaatsing in zijn gezin en de wijze en het tijdstip waarop de werkgever moet verwittigd worden. De Koning kan eveneens het in � 1 bedoelde aantal dagen aanpassen ten aanzien van sommige categorie�n van werknemers.
```

### employment-contracts-act-1978 p-eca1716041c4fb19970a9bd4 (context by lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4, � 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-2b10fc13a6f64d1d363ca44e (cited by lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
Art. 30.(� 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[� 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1� [4 ...]4
2� wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3� sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2� en 3� inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts ��n werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2� en 3�, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
� 3. (oude � 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(� 3. (oude � 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (� 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, � 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 � 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 � 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### employment-contracts-act-1978 p-32c9c58e199dddc19d845599 (context by lk-5b514011-09c9-4b8e-8e58-e2212c7bf322)

```text
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het [4 brutoloon voor zes maanden]4, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding wordt evenwel niet samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.]2
[4 Voor de toepassing van deze paragraaf wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]4
[4 � 5. Wanneer de werknemer wiens werkgever op de hoogte is van de geboorte van een kind voor wie de werknemer gerechtigd is op geboorteverlof als bedoeld in paragraaf 2, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de geboorte van het kind.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de geboorte van het kind.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de geboorte van het kind, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]4
----------
(1)<W 2011-04-13/09, art. 5, 072; Inwerkingtreding : 20-05-2011>
(2)<W 2011-06-11/17, art. 2, 074; Inwerkingtreding : 30-07-2011>
(3)<W 2020-12-20/09, art. 63, 098; Inwerkingtreding : 01-01-2021>
(4)<W 2022-10-07/08, art. 6, 104; Inwerkingtreding : 10-11-2022>
```

### cao-deposit-notice-2026-04-23 p-3814198bbd8a916ea18cc203 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
- toepassingsgebied :
- Arbeiders en arbeidsters aangegeven in de RSZ-categorie 083 behorende tot het rijdend en niet-rijdend personeel
- onderwerp : Handleiding en minimale voorschriften waaraan een alcohol- en drugsbeleid in de onderneming moet voldoen
- uitvoering van overeenkomst nummer 091788 van 01/04/2009
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199167/CO/1400300.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 30/06/2025, neergelegd op 28/07/2025 en geregistreerd op 15/04/2026.
- onderwerp : Wijziging en coördinatie van de statuten van het sociaal fonds
- vervanging van overeenkomst nummer 196776 van 22/05/2025
- geldigheidsduur : m.i.v. 01/07/2025, voor onbepaalde duur
- registratienummer : 199168/CO/1490200.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 01/10/2025, neergelegd op 02/10/2025 en geregistreerd op 15/04/2026.
- onderwerp : Syndicale premie 2025
- uitvoering van overeenkomst nummer 199168 van 30/06/2025
- geldigheidsduur : van 01/01/2025 tot 31/12/2025
- registratienummer : 199169/CO/1490200.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 19/12/2025, neergelegd op 02/04/2026 en geregistreerd op 15/04/2026.
```

### pc124-time-credit-cao-binding-2026-09-15 p-03278e7473ef1a459dc11485 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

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
Inhoudstafel van 7 oktober 2026
Numac : 2026202182
2026202182
```

### pc124-time-credit-cao-binding-2026-09-15 p-856723367ca35130e24da9d4 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
15 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het tijdskrediet met motief (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-time-credit-cao-binding-2026-09-15 p-f2f7df8c9a4c79654a8dfd7b (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het tijdskrediet met motief.
```

### pc124-time-credit-cao-binding-2026-09-15 p-6765519db709e65265f43f35 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 september 2026.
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
Collectieve arbeidsovereenkomst van 5 februari 2026
Tijdskrediet met motief (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199119/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-time-credit-cao-binding-2026-09-15 p-fa9530e0ee3298dba839e8dc (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
```

### pc124-time-credit-cao-binding-2026-09-15 p-329a9af00daf696d667f1e18 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 2. Deze collectieve arbeidsovereenkomst wordt gesloten in uitvoering van de collectieve arbeidsovereenkomst nr. 103 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en landingsbanen, gesloten in de Nationale Arbeidsraad op 27 juni 2012.
HOOFDSTUK II. - Recht op voltijds tijdskrediet of halftijdse loopbaanvermindering met motief
```

### pc124-time-credit-cao-binding-2026-09-15 p-6ace070b8041b840114a18cf (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 3. In toepassing van artikel 4, § 4 van de voormelde collectieve arbeidsovereenkomst nr. 103, hebben de in artikel 1 bedoelde arbeiders recht op een voltijds tijdskrediet of een halftijdse loopbaanvermindering :
- tot maximaal 51 maanden voor de motieven bepaald in artikel 4, § 1, a°, b° en c° van de voormelde collectieve arbeidsovereenkomst nr. 103;
- tot maximaal 36 maanden voor het volgen van een opleiding zoals bepaald in artikel 4, § 2 van de voormelde collectieve arbeidsovereenkomst nr. 103.
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-time-credit-cao-binding-2026-09-15 p-811f4d6e6ac2efc2cc081080 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 4. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Zij treedt in werking op 1 juli 2025 en houdt op van kracht te zijn op 31 december 2026.
Deze collectieve arbeidsovereenkomst heft vanaf 1 juli 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende het tijdskrediet met motief (registratienummer 181695/CO/124) op, met uitzondering van hoofdstukken I en III (wijziging van de collectieve arbeidsovereenkomst van 10 december 2015 betreffende het tijdskrediet; registratienummer : 132264/CO/124) dat van toepassing blijft met dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 10 december 2015 die het wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 15 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-time-credit-cao-binding-2026-09-15 p-4867c8ee7756d3530dc4f0ba (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-10-07&lg_txt=n&numac_search=2026202182 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2026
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

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### nar-cao-103-time-credit-coordinated p-8b80e9391f7d0198d1269cc2 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1, artikel 4, § 3 en artikel 10, § 1 bepaalde voorwaarden vervuld zijn op het ogenblik van de schriftelijke
kennisgeving zoals aanvankelijk verricht overeenkomstig artikel 12, § 1.
```

### nar-cao-103-time-credit-coordinated p-dc39208605a52588abc6e84d (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 4. Voor de uitoefening van de rechten als bedoeld in de artikelen 3, 4 en 8 is de instemming van de werkge-
ver vereist wanneer deze ten hoogste 10 werknemers tewerkstelt op 30 juni van het jaar voorafgaand aan
het jaar tijdens hetwelk de schriftelijke kennisgeving overeenkomstig artikel 12 wordt verricht.
```

### nar-cao-103-time-credit-coordinated p-7b9e680d568ef31643e86019 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 5. De instemming of niet-instemming van de werkgever ingevolge § 4 zal aan de werknemer meegedeeld
worden uiterlijk de laatste dag van de maand volgend op de maand tijdens welke de schriftelijke kennis-
geving overeenkomstig artikel 12 wordt verricht.
Commentaar
Paragraaf 1 van deze bepaling regelt voor de berekening van de voorwaarde van tewerkstelling van 12 of 24
maanden, als bedoeld in artikel 3, § 1, artikel 4, § 3 en artikel 10, § 1 de perioden van schorsing van de arbeids-
overeenkomst die worden gelijkgesteld met een tewerkstelling en dus in deze berekening worden meegeteld.
Naar analogie met de perioden van tijdelijke werkloosheid voor arbeiders, zijn de perioden van tijdelijke crisis-
werkloosheid voor bedienden ingevolge de wet van 19 juni 2009 voor de periode tijdens dewelke deze regeling
van toepassing is aan deze lijst toegevoegd.
Paragraaf 2, 1), 2) en 3) van deze bepaling regelt eveneens voor de berekening van de voorwaarde van tewerk-
stelling van 12 of 24 maanden, als bedoeld in artikel 3, § 1, artikel 4, § 3 en artikel 10, § 1 de perioden van
schorsing die geneutraliseerd worden en die dus in deze berekening niet worden meegeteld. Met andere woor-
den, deze perioden van schorsing of vermindering van de arbeidsprestaties verlengen voor dezelfde duur de
periode die in aanmerking wordt genomen om te bepalen of de werknemer recht heeft op voltijds tijdskrediet of
halftijdse of 1/5de loopbaanvermindering, als bedoeld in de artikelen 3, 4 en 8. Hetzelfde geldt voor werknemers
die na een langdurige ziekteperiode of na een progressieve werkhervatting wensen over te stappen naar een stel-
sel van tijdskrediet of loopbaanvermindering.
Deze perioden zijn:
- de perioden tijdens dewelke de werknemer gebruik heeft gemaakt van:
```

### nar-cao-table-2026-04 p-3612a7f32e2381cbcfe76265 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
betreffende de ecocheques
48.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
99 20.02.2009 Cao betreffende het bezoldigingspeil van de werknemers met een 23.03.2009 Algemeen verbindend verklaard bij KB van 28
handicap en de vervanging van de cao nr. 26 van 15 oktober 1975 juni 2009 (BS van 13 juli 2009)
betreffende het bezoldigingspeil van de mindervaliden die in een
normaal arbeidsregime zijn tewerkgesteld
100 01.04.2009 Cao betreffende een preventief alcohol- en drugsbeleid in de 14.04.2009 Algemeen verbindend verklaard bij KB van 28
onderneming juni 2009 (BS van 13 juli 2009).
101 21.12.2010 Cao betreffende de informatie en raadpleging van de werknemers 18.01.2011 Algemeen verbindend verklaard bij KB van 24
in ondernemingen of concerns met een communautaire dimensie maart 2011 (BS van 8 april 2011)
102 05.10.2011 Cao betreffende het behoud van de rechten van de werknemers bij 04.11.2011 Algemeen verbindend verklaard bij KB van 14
wijziging van werkgever ten gevolge van een gerechtelijke april 2013 (BS van 25 april 2013)
reorganisatie door overdracht onder gerechtelijk gezag
102 bis 27.09.2016 Cao tot wijziging van de cao nr. 102 van 5 oktober 2011 07.10.2016 Algemeen verbindend verklaard bij KB van 22
betreffende het behoud van de rechten van de werknemers bij december 2016 (BS van 16 januari 2017)
wijziging van werkgever ten gevolge van een gerechtelijke
reorganisatie door overdracht onder gerechtelijk gezag
102/2 19.12.2023 Cao tot wijziging van de cao nr. 102 van 5 oktober 2011 27.02.2024 Algemeen verbindend verklaard bij KB van 23
```

### nar-cao-table-2026-04 p-bf0095c26c6b80d1ba89603b (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
betreffende het behoud van de rechten van de werknemers bij maart 2024 (BS van 8 april 2024)
wijziging van werkgever ten gevolge van een gerechtelijke
reorganisatie door overdracht onder gerechtelijk gezag
103 27.06.2012 Cao tot invoering van een stelsel van tijdskrediet, loop– 18.07.2012 Algemeen verbindend verklaard bij KB van 25
baanvermindering en landingsbanen augustus 2012 (BS van 31 augustus 2012)
49.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
103 bis 27.04.2015 Cao aanpassing van de cao nr. 103 van 27 juni 2012 tot invoering 19.05.2015 Algemeen verbindend verklaard bij KB van 19
van een stelsel van tijdskrediet, loopbaanvermindering en juni 2015 (BS van 15 juli 2015)
landingsbanen
103 ter 20.12.2016 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 24.01.2017 Algemeen verbindend verklaard bij KB van 5
invoering van een stelsel van tijdskrediet, loopbaanvermindering maart 2017 (BS van 20 maart 2017)
en landingsbanen
103/4 29.01.2018 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 09.03.2018 Algemeen verbindend verklaard bij KB van 30
invoering van een stelsel van tijdskrediet, loopbaanvermindering maart 2018 (BS van 12 april 2018)
en landingsbanen
103/5 07.10.2020 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 15.10.2020 Algemeen verbindend verklaard bij KB van 23
invoering van een stelsel van tijdskrediet, loopbaanvermindering november 2020 (BS van 15 januari 2021)
en landingsbanen
```

### nar-cao-table-2026-04 p-e9b29f8ab1f67c39c515832d (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
103/6 27.09.2022 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 19.10.2022 Algemeen verbindend verklaard bij KB van 7
invoering van een stelsel van tijdskrediet, loopbaanvermindering november 2022 (BS van 19 december 2022)
en landingsbanen
103/7 21.10.2025 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 14.11.2025 Algemeen verbindend verklaard bij KB van 19
invoering van een stelsel van tijdskrediet, loopbaanvermindering december 2025 (BS van 31 december 2025)
en landingsbanen
104 27.06.2012 Cao over de uitvoering van een werkgelegenheidsplan oudere 18.07.2012 Algemeen verbindend verklaard bij KB van 24
werknemers in de onderneming oktober 2012 (BS van 8 november 2012)
105 28.03.2013 Cao tot vaststelling van de voorwaarden voor de toekenning van een 10.04.2013 Algemeen verbindend verklaard bij KB van 14
aanvullende vergoeding in het kader van de werkloosheid met oktober 2013 (BS van 24 oktober 2013)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
werknemers met ernstige lichamelijke problemen, indien zij worden
ontslagen
50.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
106 28.03.2013 Cao tot vaststelling, voor 2013 en 2014, van de voorwaarden voor 10.04.2013 Algemeen verbindend verklaard bij KB van 14
de toekenning van een aanvullende vergoeding in het kader van de oktober 2013 (BS van 24 oktober 2013)
regeling van werkloosheid met bedrijfstoeslag voor sommige
oudere werknemers die worden ontslagen en die 20 jaar
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-32506614a9cc4acd36c7ddd1 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 3. Exclusions Art. 3. Uitsluitingen
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-793fd2e47977112f100a43dd (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1er. En conformité avec l’article 2, § 3 de la convention collective de § 1. In overeenstemming met artikel 2, § 3 van de collectieve
travail no 103 du 27 juin 2012, les travailleurs exerçant une activité arbeidsovereenkomst nr. 103 van 27 juni 2012, zijn de werknemers met
indépendante à titre complémentaire sont exclus du champ d’applica- een zelfstandige activiteit in bijberoep uitgesloten van het toepassings-
tion du droit au crédit-temps. gebied van het recht op tijdskrediet.
MONITEUR BELGE — 20.02.2017 − Ed. 2 — BELGISCH STAATSBLAD 25415
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-c756768665405a96afd3094d (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 2. Considérant que l’absence des titulaires de certaines fonctions § 2. Overwegende dat de afwezigheid van bepaalde functies in de
peut difficilement être compensée dans l’organisation du travail et, plus arbeidsorganisatie moeilijk kan ondervangen worden en dat, meer in
précisément, que la diminution des prestations de ces travailleurs het bijzonder, het recht op vermindering van de arbeidsprestaties met
d’1/5ème peut provoquer de sérieuses perturbations dans l’organisa- 1/5de aanleiding kan geven tot een grondige verstoring van de
tion du travail sur les chantiers, certaines fonctions pourront être arbeidsorganisatie op de bouwplaatsen, zullen, overeenkomstig arti-
exclues du système précité de réduction des prestations, et ce kel 2, § 3 van de collectieve arbeidsovereenkomst nr. 103 van
conformément à l’article 2, § 3 de la convention collective de travail 27 juni 2012, bepaalde functies van het voornoemde stelsel van
no 103 du 27 juin 2012. vermindering van prestaties kunnen uitgesloten worden.
Vu la diversité au sein du secteur de la construction, la détermination Gezien de grote diversiteit binnen de bouwsector, zal de bepaling van
des fonctions qui sont exclues du droit à la réduction des prestations à de functies, die van het recht op vermindering van de prestaties met
raison d’1/5ème est du ressort de l’employeur au sein même de 1/5de worden uitgesloten, geschieden door de werkgever in de
l’entreprise. onderneming zelf.
A cet effet, l’employeur peut dresser une lister de fonctions qu’il Hiertoe kan de werkgever een lijst van functies opstellen die via de
communiquera aux travailleurs via la délégation syndicale ou, à défaut, syndicale delegatie of, bij ontstentenis, via aanplakking ter kennis
par affichage. wordt gebracht van de werknemers.
Si des contestations surviennent au niveau de l’entreprise concernant Indien over de door de werkgever voorgelegde lijst van functies op
la liste des fonctions proposée par l’employeur, la partie la plus ondernemingsvlak betwisting zou ontstaan, kan de meest gerede partij
diligente peut soumettre le litige au bureau de conciliation de la dit geschil voorleggen aan het verzoeningsbureau in de schoot van het
commission paritaire. paritair comité.
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-0ca7cdf14e76f59ce95a2ed1 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-a107d2ce414eda5f9ebfe002 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 10 décembre 2015, reprise en annexe, conclue au sein de la overgenomen collectieve arbeidsovereenkomst van 10 december 2015,
Commission paritaire de la construction, relative au crédit-temps. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het
tijdskrediet.
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-813443a9ec77ef5e3a994d84 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 8 janvier 2017. Gegeven te Brussel, 8 januari 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 10 décembre 2015 Collectieve arbeidsovereenkomst van 10 december 2015
Crédit-temps Tijdskrediet
(Convention enregistrée le 18 mars 2016 (Overeenkomst geregistreerd op 18 maart 2016
sous le numéro 132264/CO/124) onder het nummer 132264/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I.— Toepassingsgebied
er
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-6af607565b08046a0c4aa977 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 6. Primes Art. 6. Premies
En exécution de cette convention collective de travail, les parties In uitvoering van deze collectieve arbeidsovereenkomst, verklaren de
signataires déclarent que les ouvriers peuvent avoir recours aux primes ondertekenende partijen dat de arbeiders gebruik kunnen maken van
d’encouragement octroyées par les régions ou les communautés. de aanmoedigingspremies toegekend door de gewesten of de gemeen-
schappen.
CHAPITRE III. — Durée de validité HOOFDSTUK III. — Geldigheidsduur
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-e538f809a4e4b85b61e8572c (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 7. La présente convention collective de travail entre en vigueur Art. 7. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er janvier 2016. 1 januari 2016.
Elle remplace la convention collective de travail du 4 décembre 2014 Zij vervangt de collectieve arbeidsovereenkomst van 4 decem-
relative au crédit-temps et aux emplois fin de carrière (numéro ber 2014 betreffende het tijdskrediet en de landingsbanen (registratienum-
d’enregistrement : 127088/CO/124) et le chapitre III (crédit-temps) de mer : 127088/CO/124) en hoofdstuk III (tijdskrediet) van de collectieve
la convention collective de travail du 4 octobre 2001 portant exécution arbeidsovereenkomst van 4 oktober 2001 tot uitvoering van sommige
de certaines dispositions de l’accord sectoriel 2001-2002 (numéro bepalingen van het sectoraal akkoord 2001-2002 (registratienummer :
d’enregistrement : 59962/CO/124). 59962/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 8 janvier 2017. Gezien om te worden gevoegd bij het koninklijk besluit van
8 januari 2017.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-ada9b3a79a59f80af6cbadea (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1, ao, bo en co van de voormelde collectieve arbeidsovereenkomst nr. de la convention collective de travail no 103 précitée;
103;
- Tot maximaal 36 maanden voor het volgen van een opleiding zoals - Jusqu’à 36 mois pour suivre une formation, tel que prévu à l’article
bepaald in artikel 4, § 2 van de voormelde collectieve arbeidsovereen- 4, § 2 de la convention collective de travail no 103 précitée.
komst nr. 103.
HOOFDSTUK III. — Wijziging van de collectieve arbeidsovereenkomst van CHAPITRE III. — Modification de la convention collective de travail du 10
10 december 2015 betreffende het tijdskrediet décembre 2015 relative au crédit-temps
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-b9288f5824146fa2b83926b6 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 4. Artikel 3, § 2 van de collectieve arbeidsovereenkomst van Art. 4. L’article 3, § 2 de la convention collective de travail du 10
10 december 2015 betreffende het tijdskrediet wordt vervangen door de décembre 2015 relative au crédit-temps est remplacé par la disposition
volgende bepaling : suivante :
″ § 2. Overwegende dat de afwezigheid van bepaalde functies in de ″ § 2. Considérant que l’absence des titulaires de certaines fonctions
arbeidsorganisatie moeilijk kan ondervangen worden en dat, meer in peut difficilement être compensée dans l’organisation du travail et, plus
het bijzonder, het opnemen van tijdskrediet, halftijdse of 1/5de précisément, que la prise de crédit-temps ou de la diminution de
loopbaanvermindering door deze werknemers aanleiding kan geven carrière à mi-temps ou d’1/5ème par ces travailleurs peut provoquer de
tot een grondige verstoring van de arbeidsorganisatie op de bouwplaat- sérieuses perturbations dans l’organisation du travail sur les chantiers,
sen, zullen, overeenkomstig artikel 2, § 3 van de collectieve arbeids- certaines fonctions pourront être exclues, conformément à l’article 2,
overeenkomst nr. 103 van 27 juni 2012, bepaalde functies kunnen § 3 de la convention collective de travail no 103 du 27 juin 2012 :
uitgesloten worden :
- van voltijds tijdskrediet en halftijdse loopbaanvermindering voor - du crédit-temps à temps plein et d’une diminution de carrière à
de motieven bepaald in artikel 4, § l, ao, bo en co en § 2 van de mi-temps pour les motifs prévus à l’article 4, § 1er, ao, bo et co et § 2 de
voormelde collectieve arbeidsovereenkomst nr. 103; la convention collective de travail no 103 précitée;
- van een 1/5de loopbaanvermindering. - d’une diminution de carrière d’1/5ème.
Gezien de grote diversiteit binnen de bouwsector, zal de bepaling van Vu la diversité au sein du secteur de la construction, la détermination
de functies, die van het recht op tijdskrediet, halftijdse of 1/5de des fonctions qui sont exclues du droit au crédit-temps ou à la
loopbaanvermindering, bedoeld in het vorige lid, worden uitgesloten, diminution de carrière à mi-temps ou d’1/5ème, visé à l’alinéa
geschieden door de werkgever in de onderneming zelf. précédent, est du ressort de l’employeur au sein même de l’entreprise.
Hiertoe kan de werkgever een lijst van functies opstellen die via de A cet effet, l’employeur peut dresser une liste de fonctions qu’il
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-52ed319e7f2503bce49e6497 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
syndicale delegatie of, bij ontstentenis, via aanplakking ter kennis communiquera aux travailleurs via la délégation syndicale ou, à défaut,
wordt gebracht van de werknemers. par affichage.
8888 BELGISCH STAATSBLAD — 23.01.2024 — MONITEUR BELGE
Indien over de door de werkgever voorgelegde lijst van functies op Si des contestations surviennent au niveau de l’entreprise concernant
ondernemingsvlak betwisting zou ontstaan, kan de meest gerede partij la liste des fonctions proposée par l’employeur, la partie la plus
dit geschil voorleggen aan het verzoeningsbureau in de schoot van het diligente peut soumettre le litige au bureau de conciliation de la
paritair comité.″. commission paritaire.″.
HOOFDSTUK IV. — Geldigheidsduur CHAPITRE IV. — Durée de validité
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-96371dd91ef2b747cc8f07a5 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 5. Deze collectieve arbeidsovereenkomst is gesloten voor een Art. 5. La présente convention collective de travail est conclue pour
bepaalde duur. Zij treedt in werking op 1 juli 2023 en houdt op van une durée déterminée. Elle entre en vigueur le 1er juillet 2023 et expire
kracht te zijn op 30 juni 2025. le 30 juin 2025.
In afwijking op het voorgaande lid, treedt hoofdstuk III van deze Par dérogation à l’alinéa précédent, le chapitre III de cette convention
collectieve arbeidsovereenkomst in werking op 1 juli 2023 met dezelfde collective de travail entre en vigueur au 1er juillet 2023 avec une durée
geldigheidsduur en opzegmodaliteiten als de voormelde collectieve de validité et des modalités de dénonciation identiques à celles de la
arbeidsovereenkomst van 10 december 2015 betreffende het tijdskrediet convention collective de travail précitée du 10 décembre 2015 relative
die het wijzigt. au crédit-temps qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 25 décembre 2023.
25 december 2023.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2023/206413] [2023/206413]
25 DECEMBER 2023. — Koninklijk besluit waarbij algemeen verbin- 25 DECEMBRE 2023. — Arrêté royal rendant obligatoire la conven-
dend wordt verklaard de collectieve arbeidsovereenkomst van tion collective de travail du 26 juin 2023, conclue au sein de la
26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à la modification
betreffende de wijziging van verschillende collectieve arbeidsover- de différentes conventions collectives de travail relatives à l’orga-
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-791ca93dcbadec9833b57a02 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-3956b09cd21ca4563e4c2df1 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, geslo- du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, betreffende het paritaire de la construction, relative au crédit-temps avec motif.
tijdskrediet met motief.
BELGISCH STAATSBLAD — 23.01.2024 — MONITEUR BELGE 8887
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-b69a492fbbcc386be085eb3e (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 25 december 2023. Donné à Bruxelles, le 25 décembre 2023.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2023 Convention collective de travail du 26 juin 2023
Tijdskrediet met motief (Overeenkomst geregistreerd op 21 augustus Crédit-temps avec motif (Convention enregistrée le 21 août 2023 sous le
2023 onder het nummer 181695/CO/124) numéro 181695/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
er
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-ff2ef95d3f5a50e230ec6f40 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
eenkomsten over arbeidstijdorganisatie in de ondernemingen die nisation du temps de travail dans les entreprises qui ressortissent
ressorteren onder het Paritair Comité voor het bouwbedrijf (1) à la Commission paritaire de la construction (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### nar-cao-103-time-credit-coordinated p-fb3781f0840112ea53e56771 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1 van artikel 3 moet de werknemer gelijktijdig de volgende voorwaarden vervullen:
1) door een arbeidsovereenkomst met de werkgever verbonden zijn geweest gedurende 24 maanden die
voorafgaan aan de schriftelijke kennisgeving als verricht overeenkomstig artikel 12;
2) een loopbaan van 5 jaar als werknemer hebben op het ogenblik van de schriftelijke kennisgeving als
verricht overeenkomstig artikel 12.
De loopbaan van 5 jaar wordt berekend zoals de loopbaan van 25 jaar, zoals bedoeld in artikel 10, § 3.
```

### nar-cao-103-time-credit-coordinated p-3086a13a61060c3e0901326d (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 2. Om recht te hebben op het bijkomend recht van 36 of 48 maanden voltijds tijdskrediet, halftijdse of 1/5de
loopbaanvermindering als bedoeld in § 1 en § 2 van artikel 4, moet de werknemer door een arbeidsover-
eenkomst met de werkgever verbonden zijn geweest gedurende 24 maanden die voorafgaan aan de schrif-
telijke kennisgeving als verricht overeenkomstig artikel 12;
```

### nar-cao-103-time-credit-coordinated p-44d1eb5607305a0016896b27 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 3. In afwijking hiervan gelden de hierboven vermelde voorwaarden niet voor werknemers die hun voltijds
tijdskrediet, halftijdse of 1/5de loopbaanvermindering, als bedoeld in artikel 3 en 4, onmiddellijk laten
aansluiten op een ouderschapsverlof, zoals gedefinieerd in het koninklijk besluit van 29 oktober 1997 tot
invoering van een recht op ouderschapsverlof in het kader van de onderbreking van de beroepsloopbaan
en de collectieve arbeidsovereenkomst nr. 64, en die hun rechten in toepassing van voornoemd koninklijk
besluit of collectieve arbeidsovereenkomst nr. 64, voor alle rechthebbende kinderen hebben uitgeput.
Commentaar
In uitvoering van het Regeerakkoord van 1 december 2011 is het recht op uitkering voor voltijds tijdskrediet,
halftijdse of 1/5de loopbaanvermindering zonder motief beperkt tot werknemers die een loopbaan hebben van 5
jaar waarvan 2 jaar anciënniteit in dienst van de onderneming. Voor het tijdskrediet en de loopbaanvermindering
met motief, geldt geen loopbaanvoorwaarde, enkel 2 jaar anciënniteit in dienst van de onderneming. Om de dis-
crepantie die hierdoor is ontstaan tussen het recht op uitkeringen en het recht op afwezigheid op te heffen en
omwille van de duidelijkheid en rechtszekerheid, worden dezelfde beroepsloopbaanvoorwaarden voorzien in
onderhavige collectieve arbeidsovereenkomst.
Deze bepaling geldt onverminderd de bepalingen van de collectieve arbeidsovereenkomst nr. 32 bis van 7 juni
1985 betreffende het behoud van de rechten van de werknemers bij wijziging van werkgever ingevolge de over-
gang van ondernemingen krachtens overeenkomst en tot regeling van de rechten van de werknemers die overgeno-
men worden bij overname van activa na faillissement of gerechtelijk akkoord door boedelafstand, gewijzigd door
de collectieve arbeidsovereenkomsten nr. 32 ter van 2 december 1986, nr. 32 quater van 19 december 1989 en
nr.32 quinquies van 13 maart 2002.
```

### nar-cao-103-time-credit-coordinated p-4df8701e1431d1c29693d31e (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
De werkgever zal hier dus, naar gelang het geval, worden beschouwd met verwijzing naar de juridische entiteit of
de technische bedrijfseenheid, in de zin van de wetgeving betreffende de ondernemingsraden.
```

### nar-cao-103-ter-time-credit-2016 p-10efa3c6df965db4bcce7e3f (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§4 Voor het recht van 51 of 36 maanden zoals bedoeld in § 1, a), b) en c) en § 2, kan een
voltijds tijdskrediet of de halftijdse loopbaanvermindering maar worden opgenomen in-
dien de sector of onderneming hierover een collectieve arbeidsovereenkomst heeft af-
gesloten.
cao nr. 103 ter
-8-
De collectieve arbeidsovereenkomsten die, voor de inwerkingtre-
ding van onderhavige collectieve arbeidsovereenkomst, op sector- of ondernemingsni-
veau, in het kader van artikel 3, § 2 van de collectieve arbeidsovereenkomst nr. 77 bis,
werden gesloten, blijven gelden voor de toepassing van deze paragraaf.
```

### nar-cao-103-ter-time-credit-2016 p-f9ce0b13a036bf9989e94453 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 5. De in artikel 2 genoemde werknemers kunnen ingevolge § 1 en 2:
1) hun arbeidsprestaties volledig schorsen ongeacht de arbeidsregeling waarin zij in de
onderneming tewerkgesteld zijn op het ogenblik van de schriftelijke kennisgeving als
verricht overeenkomstig artikel 12;
2) hun arbeidsprestaties verminderen tot een halftijdse betrekking voor zover zij ten
minste 3/4de van een voltijdse betrekking in de onderneming tewerkgesteld zijn ge-
durende de 12 maanden die voorafgaan aan de schriftelijke kennisgeving als ver-
richt overeenkomstig artikel 12;
3) hun arbeidsprestaties verminderen ten belope van een dag of twee halve dagen per
week voor zover zij gewoonlijk tewerkgesteld zijn in een arbeidsregeling gespreid
over 5 dagen of meer en gedurende de 12 maanden die voorafgaan aan de schrifte-
lijke kennisgeving als bedoeld in artikel 12 in een voltijdse arbeidsregeling tewerk-
gesteld zijn.
```

### nar-cao-103-ter-time-credit-2016 p-579f6522acc043f440f2e0bc (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§6 In afwijking van bovenvermelde minimumperioden in § 1 en § 2, kan het eventueel
overblijvend saldo voor een kortere periode worden opgenomen.
```

### nar-cao-103-ter-time-credit-2016 p-95df5a7adb4050ee63344f1c (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§8. De perioden vermeld in § 1 en § 2 mogen samen niet meer dan 51 maanden bedra-
gen.”
```

### nar-cao-103-ter-time-credit-2016 p-9bef808176ddf1be4f13d37b (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 4
In artikel 5 van de collectieve arbeidsovereenkomst nr. 103 wordt
paragraaf 1 opgeheven, in paragraaf 2 van dezelfde bepaling worden de woorden “bijko-
mend” geschrapt en “36 of 48 maanden” gewijzigd in “36 of 51 maanden”. In paragraaf 3 van
die bepaling worden de woorden “artikel 3 en 4” vervangen door de woorden "artikel 4".
cao nr. 103 ter
-9-
```

### nar-cao-103-ter-time-credit-2016 p-62199782bb57a4babf91ced3 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 5
```

### nar-cao-103-ter-time-credit-2016 p-416c8a3ce1ed12b9b2b51f80 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§7 Het recht van 36 en 51 maanden wordt niet proportioneel verrekend bij het opnemen
van een deeltijdse formule.
```

### nar-cao-103-ter-time-credit-2016 p-7b8dbc47a47b1650ad8cdbd6 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
ding in dat kwartaal. De dagen schoolvakantie in de loop van of aansluitend op een pe-
riode van opleiding worden gelijkgesteld met regelmatige aanwezigheid bij een oplei-
ding. Regelmatige aanwezigheid betekent dat de werknemer niet meer dan één tiende
van de duur van de opleiding in dat kwartaal ongewettigd afwezig mag zijn.
```

### nar-cao-103-ter-time-credit-2016 p-6a41240aee0c8a75c311d1e7 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§3 Het recht op tijdskrediet zoals bedoeld in § 1, a), b) en c) en § 2 kan niet worden opge-
nomen in combinatie met een niet-toegelaten bezoldigde of zelfstandige activiteit die
de werknemer aanvangt of uitbreidt.
```

### nar-cao-103-time-credit-coordinated p-6ab8eaf13064cd5cd5fa7bf9 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§3 De schriftelijke kennisgeving en de termijnen bepaald in § 1 zijn eveneens van toepassing op de werkne-
mer die van de ene vorm van tijdskrediet of loopbaanvermindering, als bedoeld in de artikelen 3, 4 en 8,
wenst over te stappen naar een andere vorm van tijdskrediet en loopbaanvermindering, als bedoeld in de
artikelen 3, 4 en 8.
De werknemer die van de ene vorm van tijdskrediet en loopbaanvermindering naar de andere vorm over-
stapt wordt in aanmerking genomen voor de berekening van de drempel als bedoeld in § 1 van artikel 16,
eventueel gewijzigd met toepassing van § 8 van diezelfde bepaling.
```

### nar-cao-103-time-credit-coordinated p-d1548f222b9894a3bb5179c9 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 4. De in § 1 bepaalde termijn van 3 of 6 maanden wordt evenwel verminderd tot 2 weken wanneer de werk-
nemer het recht op tijdskrediet of loopbaanvermindering, als bedoeld in artikel 4 zonder onderbreking
wenst uit te oefenen nadat hij het recht heeft opgebruikt in het kader van het koninklijk besluit van 22
maart 1995 inzake palliatief verlof en houdende uitvoering van artikel 100 bis, § 4 van de herstelwet van
22 januari 1985 houdende sociale bepalingen en tot wijziging van het koninklijk besluit van 2 januari
1991 betreffende de toekenning van onderbrekingsuitkeringen.
```

### nar-cao-103-time-credit-coordinated p-71b35ae6e7935e60eaae3717 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 5. Het aantal werknemers dat voor de toepassing van § 1 in aanmerking wordt genomen, is het aantal te-
werkgestelde werknemers op 30 juni van het jaar voorafgaand aan het jaar tijdens hetwelk de schriftelijke
kennisgeving overeenkomstig dit artikel wordt verricht.
```

### nar-cao-103-time-credit-coordinated p-2f8b026652ec47da5f3f5d5d (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 12
```

### nar-cao-103-time-credit-coordinated p-e1c5e8a131e5ccf285295b40 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1. De werknemer die het recht op tijdskrediet of loopbaanvermindering, als bedoeld in de artikelen 3, 4 en 8,
wenst uit te oefenen, brengt zijn werkgever hiervan schriftelijk op de hoogte:
1) 3 maanden vooraf wanneer de werkgever meer dan 20 werknemers tewerkstelt;
2) 6 maanden vooraf wanneer de werkgever ten hoogste 20 werknemers tewerkstelt.
De termijn van 3 en 6 maanden is een vaste termijn. De werkgever en de werknemer kunnen evenwel
schriftelijk andere regelingen overeenkomen.
```

### nar-cao-103-time-credit-coordinated p-9284aa7db57d0c498458123f (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 2. De schriftelijke kennisgeving en de termijnen bepaald in § 1 zijn van toepassing op de werknemer die de
uitoefening van het recht op voltijds tijdskrediet, halftijds of 1/5de loopbaanvermindering, als bedoeld in
de artikelen 3, 4 en 8 wenst te verlengen.
De uitoefening van het recht op tijdskrediet en loopbaanvermindering wordt verlengd volgens de nadere
regels als bepaald in de artikelen 3, 4 en 8 en de werknemer die de uitoefening van die rechten verlengt
wordt in aanmerking genomen voor de berekening van de drempel als bedoeld in § 1 van artikel 16, even-
tueel gewijzigd met toepassing van § 8 van diezelfde bepaling.
```

### nar-cao-103-time-credit-coordinated p-3a7540ad95a571809071769a (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 14
```

### nar-cao-103-time-credit-coordinated p-85f2e3c300cb7f7c8014e773 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1. Binnen een maand na de schriftelijke kennisgeving als verricht overeenkomstig artikel 12, kan de werk-
gever de uitoefening van het recht op voltijds tijdskrediet, halftijdse of 1/5de loopbaanvermindering, als
bedoeld in de artikelen 3, 4 en 8, uitstellen om ernstige interne of externe redenen.
De ondernemingsraad kan deze redenen voor de onderneming verduidelijken.
Bij individuele problemen geldt de normale procedure voor het behandelen van klachten.
```

### nar-cao-103-time-credit-coordinated p-38c5046d5ec00ed801e12bb4 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 2. Het recht op voltijds tijdskrediet, halftijdse of 1/5de loopbaanvermindering, als bedoeld in de artikelen 3, 4
en 8, gaat in uiterlijk 6 maanden te rekenen vanaf de dag waarop het uitgeoefend zou zijn als er geen uit-
stel was geweest.
cao 103/20. 27.04.2015
De werkgever en de werknemer kunnen evenwel andere regelingen overeenkomen.
```

### nar-cao-103-time-credit-coordinated p-72c9d2df27ed5b828e10020a (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 3. Het uitstel als bedoeld in § 1 is begrepen in de termijn die voortvloeit uit de toepassing van het voorkeur-
en planningsmechanisme als geregeld in de artikelen 17 tot 19.
```

### nar-cao-103-time-credit-coordinated p-e0d3694a821aa065e4ef7fd1 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 16
```

### nar-cao-103-time-credit-coordinated p-d3998df8726b8dbbcec14840 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1. Wanneer het totale aantal van de werknemers die in de onderneming of een dienst gelijktijdig het recht op
voltijds tijdskrediet, halftijdse of 1/5de loopbaanvermindering, als bedoeld in de artikelen 3, 4 en 8, uitoe-
fenen of zullen uitoefenen, alsook van de werknemers die hun beroepsloopbaan onderbreken ingevolge de
herstelwet van 22 januari 1985 houdende sociale bepalingen of de artikelen 3, 6 en 9 van de collectieve
arbeidsovereenkomst nr. 77 bis, meer bedraagt dan 5 % van het totale aantal van de in de onderneming of
de dienst tewerkgestelde werknemers, wordt voor de afwezigheden een voorkeur- en planningsmecha-
nisme toegepast teneinde de continuïteit van de arbeidsorganisatie te waarborgen.
Worden niet geacht werknemers te zijn die hun beroepsloopbaan onderbreken of verminderen ingevolge
de herstelwet van 22 januari 1985 houdende sociale bepalingen, de werknemers die de bepalingen genie-
ten van:
- het koninklijk besluit van 22 maart 1995 inzake palliatief verlof en houdende uitvoering van artikel
100 bis, § 4 van de herstelwet van 22 januari 1985 houdende sociale bepalingen en tot wijziging van
het koninklijk besluit van 2 januari 1991 betreffende de toekenning van onderbrekingsuitkeringen;
- de collectieve arbeidsovereenkomst nr. 64 van 29 april 1997 tot instelling van een recht op ouder-
schapsverlof;
cao 103/22. 27.04.2015
- het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouderschapsverlof in het ka-
der van de onderbreking van de beroepsloopbaan;
- het koninklijk besluit van 10 augustus 1998 tot invoering van een recht op loopbaanonderbreking voor
bijstand of verzorging van een zwaar ziek gezins- of familielid.
```

### nar-cao-103-time-credit-coordinated p-4608c5ddedd596a1f4f81bd3 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Worden voor de toepassing van het eerste lid niet geacht werknemers te zijn die het recht op loopbaan-
vermindering uitoefenen of zullen uitoefenen, de werknemers van 55 jaar of ouder die een 1/5de loop-
baanvermindering uitoefenen of hebben aangevraagd, op grond van de artikelen 3, 4 en 8 van onderhavi-
ge collectieve arbeidsovereenkomst of ingevolge de artikelen 6 en 9 van de collectieve arbeidsovereen-
komst nr. 77 bis.
```

### cao-deposit-notice-2023-12-15 p-223ef70bab11ccc32e565a7d (context by lk-6b40cd8e-bd77-481b-bb73-db7351645882)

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

### cao-deposit-notice-2023-12-15 p-d028f9ec1a4b05b54823d619 (cited by lk-6b40cd8e-bd77-481b-bb73-db7351645882)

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

### cao-deposit-notice-2023-12-15 p-10de4f8baeabfc96ab093ef3 (cited by lk-6b40cd8e-bd77-481b-bb73-db7351645882)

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

### cao-deposit-notice-2023-12-15 p-2a374b4baa71645bd9ce41de (context by lk-6b40cd8e-bd77-481b-bb73-db7351645882)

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

