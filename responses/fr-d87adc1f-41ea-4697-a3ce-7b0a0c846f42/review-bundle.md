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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.6,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 }
]
```

## lk-686c4323-4652-483d-8367-9b17a6aac0be

- inputSha256: `80ba65e9de5d47bae2f05458390fc834f72bc1567e3d87acdd07a4840ce4fbdc`
- dependencyDigests: `{}`
- passages: itc-royal-decree-annex-iiibis-income-2026/p-8663481c0926d7a1f5c35eba (context), itc-royal-decree-annex-iiibis-income-2026/p-3c3723f0d83080f73482911a (cited), overtime-withholding-royal-decree-2026-07-22/p-056780904c0878de4286d6ae (context), overtime-withholding-royal-decree-2026-07-22/p-04d36f9705bd1ab1fca0244d (cited), overtime-withholding-royal-decree-2026-07-22/p-44c09e65fd94fa4aac29182f (context), personal-income-tax-reform-act-2026-07-15/p-d8667bfabf2ab633b8052b27 (context), personal-income-tax-reform-act-2026-07-15/p-6e409bb31c9deec5af3084c8 (cited), personal-income-tax-reform-act-2026-07-15/p-37e6893031054149d376ced9 (cited), circular-2026-c-40-overtime-road-rail-works/p-54a4292a98469e7f1caf0de4 (context), circular-2026-c-40-overtime-road-rail-works/p-622059d831de21185a08567e (cited), circular-2026-c-40-overtime-road-rail-works/p-c35789d6576604266c7d7b47 (context), circular-2026-c-40-overtime-road-rail-works/p-6020d3f6273baf0bde43375b (context), circular-2026-c-40-overtime-road-rail-works/p-71d51ec4984d0c1bd8aae3db (cited), circular-2026-c-40-overtime-road-rail-works/p-d96ed5a6fd1e310303291a05 (context), overtime-withholding-royal-decree-2026-07-22/p-4db185bab5149d44f46b82c4 (context), overtime-withholding-royal-decree-2026-07-22/p-f8057eeefdf33518ea44b49c (cited), overtime-withholding-royal-decree-2026-07-22/p-d4e1fb73e1584bd41554b6e5 (context), itc-royal-decree-annex-iiibis-income-2026/p-04f192827b5759a767bad39a (cited), personal-income-tax-reform-act-2026-07-15/p-7a782c83d8bbe0f03aaf18e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-686c4323-4652-483d-8367-9b17a6aac0be","kind":"obligation","title":"From 1 January 2026: withholding-tax codes 82 and 83 for overtime on road or rail works under the 280-hour ceiling (annex IIIbis KB/WIB 92, version for remuneration paid or granted from 1 January 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"82 overwerk - wegen- of spoorwegwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92)"},{"id":"e2","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"83 overwerk - wegen- of spoorwegwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92)"},{"id":"e3","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"bedoelde aangifte met vermelding van de code '44', '45', of '55'."},{"id":"e4","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952"},{"id":"e5","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996"},{"id":"e6","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers"},{"id":"e7","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd"},{"id":"e8","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-622059d831de21185a08567e","quote":"Deze keuzemogelijkheid mag niet leiden tot het uitstellen van het indienen van een tweede aangifte in de bedrijfsvoorheffing"},{"id":"e9","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-622059d831de21185a08567e","quote":"dus binnen de 15 dagen na het verstrijken van de maand waarin de bezoldigingen zijn betaald of toegekend"},{"id":"e10","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-622059d831de21185a08567e","quote":"Er zijn dan automatisch nalatigheidsintresten verschuldigd"},{"id":"e11","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-71d51ec4984d0c1bd8aae3db","quote":"elk jaar en per werknemer een keuze moet maken tussen de toepassing van:"},{"id":"e12","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"in de code 82 worden de woorden \"Art. 2751, vierde lid, eerste streepje en achtste lid, tweede streepje, WIB 92\" vervangen door de woorden \"Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92\""},{"id":"e13","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"in de code 83 worden de woorden \"Art. 2751, vierde lid, tweede streepje en achtste lid, tweede streepje, WIB 92\" vervangen door de woorden \"Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92\""},{"id":"e14","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:"},{"id":"e15","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-f8057eeefdf33518ea44b49c","quote":"is van toepassing op de bezoldigingen die vanaf 1 januari 2026 worden betaald of toegekend"},{"id":"e16","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend"},{"id":"e17","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-37e6893031054149d376ced9","quote":"Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd."}],"actor":{"text":"Employer or recognised temporary-work agency claiming the overtime withholding-tax exemption of art. 275/1 WIB 92 for road or rail works.","evidenceIds":["e4","e5","e6"]},"action":{"text":"Uses code 82 (overtime premium of 20 pct.) or code 83 (premium of 50 or 100 pct.) in the second withholding-tax return.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only for employers that mainly carry out road works (excluding the laying of underground pipes and cables) or rail works for which the authorities directly or indirectly impose work at weekends, on public holidays or at night, that use the electronic presence registration system of chapter V, section 4 of the Welfare Act, and only for workers who actually carried out those works during all the overtime hours for which the exemption is claimed (art. 275/1, seventh paragraph, first dash). Recognised temporary-work agencies qualify for agency workers placed with such employers who meet the same condition (second dash).","evidenceIds":["e5","e7","e6"]},{"text":"Only if no overtime exemption under codes 44, 45 or 55 was yet claimed for that worker in that year.","evidenceIds":["e4","e3"]},{"text":"Guidance (circular 2026/C/40, written for the 2024 version): the employer chooses each year and per worker between the ordinary ceiling and the 280-hour route, and may not postpone the second return until the hours of the year are known. That return is in principle filed with the first, within 15 days after the month of payment. A later change is possible by corrective returns, with automatic late-payment interest where more withholding tax becomes due.","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"The royal decree of 22 July 2026 keeps both codes: it only changes their reference from art. 275/1, eighth paragraph, second dash, to the seventh paragraph and corrects 'spoorwerkwerken' to 'spoorwegwerken'.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Ceiling of 280 overtime hours per worker and per year, instead of 180.","evidenceIds":["e14"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-7801bf03-6473-42f5-a903-064dd8a2c1dd, which joined rules with different periods. This record holds codes 82 and 83 (road and rail works) in the version of the royal decree of 22 July 2026. The original keeps its text and history.","The earlier version is in lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925; codes 44 and 45 are in lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401; the 280-hour ceiling itself is in lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7. From 1 January 2027 the exempted amount is reduced by a correction factor (lk-711fc805-b672-4921-a249-07837543b912), which does not change the codes.","Flie could at most supply overtime totals per worker, work type and month; the declaration and the choice of code remain with payroll or the social secretariat.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-7801bf03-6473-42f5-a903-064dd8a2c1dd","evidenceIds":["e1","e2"],"note":"This record holds codes 82 and 83 (road and rail works) in the version of the royal decree of 22 July 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e15","e16","e17"],"note":"The royal decree of 22 July 2026 applies to remuneration paid or granted from 1 January 2026. The statutory conditions apply to overtime performed from the same day (Act of 15 July 2026, art. 49)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6b67c2de-1de1-4267-b035-744c7577f464

- inputSha256: `78d932aa03fa08e6737c64a50689d09d71672977262d3409e06e26b05eb7db4e`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-5-income-2027/p-260e749426cb893288df202a (context), income-tax-code-art-275-5-income-2027/p-42491392f68060728172f5e4 (cited), income-tax-code-art-275-5-income-2027/p-05c5ecaf689b1bf8e6a66cf4 (context), programme-act-2026-05-30-justel/p-d84001388ad2d9bd15290314 (context), programme-act-2026-05-30-justel/p-6e7ef91816540a1536bef8d5 (cited), programme-act-2026-05-30-justel/p-7629edeb2b331e62b24af4f8 (context), income-tax-code-art-275-5-income-2027/p-02caee5fd1a4a2f5bfa30278 (cited), income-tax-code-art-275-5-income-2027/p-e708ee3c0dc9ad5bb8633cef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b67c2de-1de1-4267-b035-744c7577f464","kind":"financial","title":"From 1 January 2027: construction team-work exemption of 18% of the eligible taxable remuneration, at most the withholding tax withheld, then reduced by the correction factor (97% in 2027) (art. 275/5, § 5 WIB 92)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-42491392f68060728172f5e4","quote":"bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen."},{"id":"e2","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-42491392f68060728172f5e4","quote":"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e3","sourceId":"programme-act-2026-05-30-justel","passageId":"p-6e7ef91816540a1536bef8d5","quote":"- tussen 1 januari 2027 en 31 december 2027: 97 pct.;\n- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;\n- vanaf 1 januari 2029: 95,9 pct."},{"id":"e4","sourceId":"programme-act-2026-05-30-justel","passageId":"p-6e7ef91816540a1536bef8d5","quote":"De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen"},{"id":"e5","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-02caee5fd1a4a2f5bfa30278","quote":"en § 5, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 24 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)"}],"actor":{"text":"Qualifying employer in construction team work (art. 275/5, § 5 WIB 92).","evidenceIds":["e1"]},"action":{"text":"Need not pay over to the Treasury an amount of withheld withholding tax equal to 18 per cent of the total taxable remuneration of all the employees concerned together. That amount may never exceed the withholding tax withheld on their remuneration and is reduced in proportion to the correction factor of art. 275/0/2.","evidenceIds":["e1","e2"]},"quantities":[{"text":"18 per cent of the eligible remuneration, at most the withholding tax withheld.","evidenceIds":["e1","e2"]},{"text":"Correction factor: 97 per cent for remuneration paid or granted in 2027, 93.35 per cent in 2028 and 95.9 per cent from 1 January 2029. The King may adjust these percentages yearly by decree, for each year at the latest by 31 December of the preceding year and no later than 31 December 2028.","evidenceIds":["e3","e4"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-f9606072-baa0-40f5-bc8b-616f45a5b745, which joined rules with different periods. This record holds the 18 per cent with the limit and the correction factor from 1 January 2027. The original keeps its text and history.","Other periods: 3 per cent in 2018 (lk-3117214e-6aa6-4ecf-9145-dca406be4374), 6 per cent in 2019 (lk-527d4839-b4d6-4135-ad4f-080da99733ce), 18 per cent from 1 January 2020 (lk-05454704-4d1f-4ba7-94f5-080ba88ab062), from 1 April 2022 (lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4) and from 1 January 2027 with a correction factor (lk-6b67c2de-1de1-4267-b035-744c7577f464). This record is one of them.","The calculation base is in lk-af28442c-efe7-45ce-b7b3-15ea6f595905 and the conditions are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b. The 2018 and 2022 Acts are read as Justel texts, art. 275/5 and art. 95/2 KB/WIB 92 as FisconetPlus versions, not as authentic Gazette images.","The correction factor for all exemptions is in lk-711fc805-b672-4921-a249-07837543b912; whether the King has adjusted its percentages was not verified. The third return for the correction is in lk-5b44de28-dfa3-4721-8eee-189cd88224b7. The factor changes the amount, not the 18 per cent.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f9606072-baa0-40f5-bc8b-616f45a5b745","evidenceIds":["e1","e2"],"note":"This record holds the 18 per cent with the limit and the correction factor from 1 January 2027."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5"],"note":"The twelfth paragraph of § 5 enters into force on 1 January 2027 (Programme Act of 30 May 2026, arts. 24 and 33)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7de305a5-c478-4dbd-bc93-071a8e083578

- inputSha256: `70eb0dd3d436529b9429ee85b10a2b9d4ab83ece57702e183d45c64ea54f2cbb`
- dependencyDigests: `{}`
- passages: inasti-withholding-fr/p-c5e4c61d79903ff517799f08 (context), inasti-withholding-fr/p-4e23bfd63f92386f806b21ce (cited), inasti-withholding-fr/p-40ecd8888463131791df2e9e (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-80441ba2c5f1825b1d9f9567 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-5b021e0f261028693e46417c (cited), embuild-antwerpen-rsvz-withholding-2026-10-30/p-c3d029fc6cad0cc67570d7b6 (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), inasti-withholding-fr/p-69dc0b3e271b7290618c9d68 (cited), inasti-withholding-fr/p-76fa335e298d15b4d7d190f3 (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7de305a5-c478-4dbd-bc93-071a8e083578","kind":"threshold","title":"RSVZ withholding: social debts counted and excluded (royal decree no. 38 art. 15/1, § 1, 5°); debts whose sum does not exceed EUR 558.55, indexed each 1 January, are not counted (EUR 2,647.00 for 2026 only, per RSVZ)","actor":{"text":"Contractor or subcontractor (sole trader or company) with self-employed social debts.","evidenceIds":["e1","e7"]},"action":{"text":"Law (art. 15/1, § 1, 5°): counted as social debts are the payable social contributions in principal and accessories and the administrative fines under royal decree no. 38 or its implementing decree; the amounts owed as jointly liable under art. 15, § 1, third paragraph (e.g. a company for its partners or directors); and the annual flat-rate contribution of art. 91 of the Act of 30 December 1992, the increases of art. 93 of that Act and the accessories owed by the company. RSVZ guidance (not law): RSVZ currently counts only the fines for failing to register active partners and helpers in the KBO and for failing to withhold, and will include the fines for late and fictitious affiliation and any costs only in a later phase.","evidenceIds":["e8","e9","e10","e1","e2","e7","e17"]},"exceptions":[{"text":"Not counted (law): amounts whose sum does not exceed the indexed threshold (EUR 558.55 base, see quantities); amounts whose payment term had not yet expired when RSVZ checks under § 2 whether there are social debts; and amounts under a correctly kept payment plan with the social insurance fund or with the bailiff. RSVZ guidance states the same three exclusions.","evidenceIds":["e11","e12","e13","e3","e5"]},{"text":"Not counted (law): amounts for which the debtor already has a debt referred to in art. 30bis or 30ter of the Act of 27 June 1969 (RSZ withholding debts) and referred to in art. 55 of the Code of amicable and forced recovery of tax and non-tax claims (tax withholding debts). RSVZ guidance reads this as: an enterprise already designated as a debtor of social debts with the RSZ and of tax debts with the FPS Finance is not designated as an RSVZ debtor.","evidenceIds":["e14","e16"]}],"timing":[{"text":"RSVZ guidance (not law): introduction in stages, starting with the highest aggregated debts; no archived legal text provides this phasing.","evidenceIds":["e4"]}],"quantities":[{"text":"Law: EUR 558.55, linked to the index of art. 14, § 1 and adjusted on 1 January each year; the King may raise it to at most EUR 5,000 by decree deliberated in the Council of Ministers.","evidenceIds":["e11","e15"]},{"text":"RSVZ guidance: for reference year 2026 only (until 31 December 2026) the threshold is EUR 2,647.00, the indexed amount as published by RSVZ; see the index computation in the limitations. The amount changes on 1 January 2027; the amount for 2027 is not archived. The 2026 amount has its own record, lk-9dc20ce4-17cb-46d4-9512-0acbc432b3c8.","evidenceIds":["e3","e6","e11"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","INASTI/RSVZ web page (French), administrative guidance, not law. It names the Programme Act of 22 December 2023 (arts. 65 to 78) and royal decree no. 38 of 27 July 1967 as sources; read art. 15/1 and art. 17bis of royal decree no. 38 and the implementing royal decree of 17 July 2024 before relying on any element.","Embuild Antwerpen news item of 30 October 2026: a trade federation's secondary commentary, not law and not an official administrative position.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1, 5° (passages p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da) still excludes social debts whose sum does not exceed EUR 558.55, linked to the art. 14, § 1 index and adjusted each 1 January, and lets the King raise that amount to at most EUR 5,000. RSVZ guidance (rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd; rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba) gives EUR 2,647.00 for 2026. The ratio 2,647/558.55 (about 4.739) equals the ratio of the 2026 fine cap 10,578.23 to the statutory 2,232.14, which suggests both guidance figures are the statutory base amounts times one index coefficient. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line); no royal decree using the King's power to raise the threshold was found in the archive. Current force not certified. The list of counted debts in art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e) includes administrative fines under the decree generally; the guidance's later inclusion of late and fictitious affiliation fines and the phased introduction by debt size are administrative practice with no archived legal text. Flie should rely on the official status, not compute debts.","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (DLPA law-firm article, undated; private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text) is headed 'from 1 October 2026' and its introduction says checks start then (p-a1c29d4f3fec3af9eb3cc400), but its 'Inwerkingtreding' paragraph (p-7c1d5dff22339172a4742dfb) says the system becomes operational on 1 October 2026, when RSVZ sends the first reminder letters, and that the first withholdings on invoices can be applied from 30 October 2026. securex-withholding-construction-cleaning-faq (Securex FAQ, last updated 19 August 2026, also private-sector guidance; p-4b0bfbb4c81384243efc60ed, p-435f3ea6af0f4039b1f7c748) says the same. Read in full, 1 October 2026 is the start of RSVZ's reminder letters and 30 October 2026 the first withholding date, which agrees with Embuild Antwerpen (embuild-antwerpen-rsvz-withholding-2026-10-30) and RSVZ guidance; only DLPA's heading and introduction put the withholding check at 1 October. No archived legal text states either date, and whether any instrument sets them is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed), so neither date is confirmed by law.","Cross-check 2026-12-08: two private-sector sources repeat the RSVZ guidance figure of EUR 2,647.00 for 2026: dlpa-withholding-self-employed-2026-10-01 (p-234261845802ecc2b5a7d0f5) and securex-withholding-construction-cleaning-faq (p-85b28a80085a7b6b10d7bf4c, 'referentiejaar 2026'). They are commentary, not law, and carry less weight than the RSVZ guidance and the index computation recorded here; they confirm but do not establish the figure.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) lists as counted debts the due contributions with accessories, fines for not registering working partners and helpers in the KBO, fines for late and fictitious affiliation, amounts owed as jointly liable, and the companies' annual flat-rate contribution with accessories. These match the categories in royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e), whose 'administratieve geldboeten zoals bedoeld in dit besluit' covers the KBO fines of art. 17bis, §§ 1ter-1quater. Its exclusions for an unexpired payment term, a correctly kept payment plan and a debtor also designated for RSZ and tax debts match § 1, 5° (p-598ed73ca5f65638c93131da). securex-withholding-construction-cleaning-faq (p-eae667f99d5893321037fcf8) adds that a company's joint liability for its active or helping partners' debts can be counted, which matches the 'hoofdelijke aansprakelijke' indent.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-234261845802ecc2b5a7d0f5) lists amounts contested before a court as an exception to the RSVZ withholding and states the private-principal exception simply as 'de opdrachtgever is een particulier'. royal-decree-38-1967 art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) has no exception for contested debts, and § 7 (p-d12402609870d65fa559f543) excludes only a natural person having the works done exclusively for private purposes. DLPA is private commentary and does not add exceptions to the law text.","Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified.","Cross-check 2026-12-08: liantis-rsvz-withholding (Liantis social insurance fund page; guidance, not law; p-ad29a8559e24bac338d3da2c) says a (sub)contractor shows red in 'Check Inhoudingsplicht' when its social debts exceed a set amount, EUR 2,647 in 2026. oeccbb-inasti-withholding-2026-10-26 (OECCBB article of 26 October 2026; guidance, not law; p-30d77c2f99fc61e4d60d94c2) cites INASTI for EUR 2,647 for reference year 2026, says the draft decree put to the General Management Committee for the social status of the self-employed (opinion 2024/03) expressed it as EUR 558.55 at index 142.75, a little over EUR 2,500 in 2024, and that the amount published for the year of payment applies rather than a recalculation from the index. Both match the RSVZ guidance and the index computation recorded above. OECCBB treats EUR 558.55 as a draft-decree figure that is not the normative basis, whereas the archived art. 15/1, § 1, 5° itself states EUR 558.55 (royal-decree-38-1967 p-598ed73ca5f65638c93131da); the archived law text governs. Current force not certified.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-7cb872e1f76bcf256982e338), citing INASTI, lists the counted debts as due contributions with principal and accessories, the administrative fines for not registering working partners and helpers in the KBO and for not withholding, amounts owed as jointly liable, and the companies' annual flat-rate contribution with accessories, and says INASTI will take fines for late or fictitious affiliation and any costs into account only in a later phase. Excluded, though still owed to the fund: debts whose aggregate does not exceed EUR 2,647 (2026), amounts whose payment term has not expired, and amounts under a payment plan duly kept with the fund or the bailiff; introduction is phased, starting with the highest aggregated debts, so a co-contractor that is green now can be designated at a later update. liantis-rsvz-withholding (guidance; p-b1aa7e1fe726698981a2b1ab) lists unpaid contributions, administrative fines, amounts owed as jointly liable, the company contribution and surcharges. These fit royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da); the phasing by debt size and the deferral of affiliation fines are administrative choices with no archived legal basis.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) counts fines for late and fictitious affiliation now, whereas oeccbb-inasti-withholding-2026-10-26 (p-7cb872e1f76bcf256982e338) reports that INASTI will include them only in a later phase. Both are guidance; royal-decree-38-1967 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e) counts administrative fines under the decree without phasing, so neither source settles when RSVZ applies them in practice.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-7cb872e1f76bcf256982e338) reports that INASTI's communication to enterprises adds debts under litigation before the courts to the excluded debts, while INASTI's reference page does not. DLPA's contested-debt exception therefore has an INASTI communication behind it, but still no basis in the archived art. 15/1, § 1, 5° (royal-decree-38-1967 p-598ed73ca5f65638c93131da); the earlier contradiction line stands, now as a conflict between two INASTI texts as well as with the law text.","Cross-check 2026-12-08: news-rsvz-withholding-2026-09-28 (news.belgium.be publication of RSVZ's press release of 28 September 2026, the same text as rsvz-withholding-press-release-2026-09-28; guidance, not law) (p-ea0c04345606c89efc2546b3) says a social debt mainly comprises unpaid self-employed contributions, certain administrative fines ('bepaalde administratieve geldboetes') and the annual company contribution; debts under a payment plan that is kept or under dispute before the courts do not count, and debts below 'de wettelijke drempel (2.647 euro voor 2026)' do not lead to withholding. The EUR 2,647 matches the index computation recorded above and the 'certain' fines fit the phased inclusion reported by OECCBB (oeccbb-inasti-withholding-2026-10-26 p-7cb872e1f76bcf256982e338). Current force not certified.","Contradiction: RSVZ's own press release (news-rsvz-withholding-2026-09-28 p-ea0c04345606c89efc2546b3; same text in rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba) excludes debts under dispute before the courts, which is the INASTI communication to enterprises that OECCBB reports (oeccbb-inasti-withholding-2026-10-26 p-7cb872e1f76bcf256982e338), whereas royal-decree-38-1967 art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) has no exception for contested debts. The press release is guidance and does not add an exception to the law text; no archived legal text for the exclusion was found.","Whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start.","Cross-check 2026-12-09 (RSZ notice, undated, not law; rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0, footnote 6): RSZ also says the fines for late and false affiliation and any costs 'zullen in een latere fase worden behandeld'. Two administrations' guidance (RSVZ via OECCBB, and RSZ) now say 'later phase', against the DLPA commentary alone. This narrows the contradiction between guidance sources but does not settle it: art. 15/1, § 1, 5° counts administrative fines under the decree without phasing, and no text gives the date of the later phase.","LR5 improvement 2026-12-10: the counted debts, the four exclusions and the EUR 558.55 base amount are now cited from royal decree no. 38 art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da; e8 to e15). Added the fourth statutory exclusion (debtor already has a debt under arts. 30bis or 30ter of the Act of 27 June 1969 and art. 55 of the recovery code; INASTI's reading at e16) and 'or with the bailiff' to the payment-plan exclusion. The fines list now follows the law; RSVZ's phased practice (KBO and withholding fines first, late and fictitious affiliation fines later, e1 and e17) and the staged introduction are labelled guidance. The royal decree of 17 July 2024 and any instrument setting the 30 October 2026 start were not archived and remain unread."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-96ac678f-1845-4ae9-9916-89baa3ad985f"],"evidence":[{"id":"e1","sourceId":"inasti-withholding-fr","passageId":"p-4e23bfd63f92386f806b21ce","quote":"Les cotisations sociales exigibles en tant qu’indépendant (principal et accessoires) ainsi que les amendes administratives pour non-respect de l’obligation d’inscription des associés actifs et des aidants à la BCE et du non-respect de l’obligation de retenue."},{"id":"e2","sourceId":"inasti-withholding-fr","passageId":"p-4e23bfd63f92386f806b21ce","quote":"La cotisation annuelle forfaitaire ainsi que les accessoires dont la société est redevable."},{"id":"e3","sourceId":"inasti-withholding-fr","passageId":"p-4e23bfd63f92386f806b21ce","quote":"dans la mesure où la somme de ces montants ne dépasse pas un seuil indexé chaque année (fixé à 2.647,00 euros pour l'année de référence 2026)."},{"id":"e4","sourceId":"inasti-withholding-fr","passageId":"p-4e23bfd63f92386f806b21ce","quote":"L’introduction de l’obligation de retenue se fera par étapes en fonction du montant de la dette sociale agrégée en commençant par les dettes sociales agrégées les plus élevées."},{"id":"e5","sourceId":"inasti-withholding-fr","passageId":"p-4e23bfd63f92386f806b21ce","quote":"dans la mesure où ces montants font l'objet d'un plan d'apurement dûment respecté"},{"id":"e6","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"Voor deze nieuwe RSVZ-inhoudingsplicht geldt in 2026 een schuldendrempel van 2.647 euro."},{"id":"e7","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"Een vennootschap kan dus inhoudingsplichtig worden door de schulden van haar zaakvoerder."},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld\nin dit besluit of in zijn uitvoeringsbesluit;"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,\nderde lid;"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en\ndiverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap\nverschuldigde aanhorigheden."},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast;"},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het\nmoment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2\nnagaat of er sociale schulden zijn;"},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28\ndecember 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot\nmaximaal 5.000 euro."},{"id":"e16","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Une entreprise ne sera pas désignée comme débitrice de dettes sociales dans le statut social des travailleurs indépendants si elle est déjà désignée comme débitrice de dettes sociales auprès de l'ONSS et de dettes fiscales auprès du SPF Finances."},{"id":"e17","sourceId":"inasti-withholding-fr","passageId":"p-4e23bfd63f92386f806b21ce","quote":"Les amendes administratives pour affiliation tardive et fictive et les frais éventuellement exposés seront repris dans une phase ultérieure."},{"id":"e18","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e18"],"note":"Justel note: art. 15/1 inserted by the Programme Act of 22 December 2023, art. 65, in force 1 July 2024. RSVZ guidance (not law) has withholdings applied from 30 October 2026. The amount of EUR 2,647.00 is for 2026 only."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text for the list of debts, the exclusions and the base amount of EUR 558.55; later amendments not checked. The indexed amount of EUR 2,647.00 ends on 31 December 2026."},"verifiedOn":"2026-12-25"}}
```

## lk-805d9412-7638-4f5c-bc2a-66b157e7c063

- inputSha256: `5dc008d4c71d82c13b29546d5bc8baa2f55714bb3e3f035ce45c341faeca3031`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (cited), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (context), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-287dc36de1a066891c939948 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-164afd79d7277336e2973557 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-a371fb6c2402026b724af2f5 (context), various-fiscal-provisions-act-2026-02-10/p-9538f5ae2620ff4d1798990a (context), various-fiscal-provisions-act-2026-02-10/p-ce8b9af85c8cd411f28dd9ee (cited), various-fiscal-provisions-act-2026-02-10/p-6b41d99aff1ab9f8a49869ef (context), programme-act-2026/p-7db90b6cf7cf296e77c7f072 (context), programme-act-2026/p-6ddb6a41b98cf86ba71cdfda (cited), programme-act-2026/p-c413117258a104c27d2b409b (context), programme-act-2026/p-f77dbd677a25736631d407d1 (context), programme-act-2026/p-12bd71bb5e282e08996dcfb9 (cited), programme-act-2026/p-dd0dc6844b499ac3b1b91071 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-805d9412-7638-4f5c-bc2a-66b157e7c063","kind":"financial","title":"KB/WIB 92 art. 95/1, from 1 January 2026 until 31 December 2026 (before the correction factor of 2027): the part of payroll withholding tax on overtime that the employer need not pay over (art. 275/1 ITC 1992) is raised from 24.75% to 32.19% for an hour with a 20% statutory premium and to 41.25% for an hour with a 50 or 100% premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden."},{"id":"e2","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag."},{"id":"e3","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e4","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e5","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e6","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert."},{"id":"e7","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:"},{"id":"e8","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:"},{"id":"e9","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°."},{"id":"e10","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e11","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e12","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)"},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor"},{"id":"e14","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"treedt in werking op 01.01.2027"},{"id":"e15","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden."},{"id":"e16","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf"},{"id":"e17","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e18","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-0c61dd0d642cda39f6a10ef7","quote":"elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e19","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek"},{"id":"e20","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling."},{"id":"e21","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-ce8b9af85c8cd411f28dd9ee","quote":"\"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd.\""},{"id":"e22","sourceId":"programme-act-2026","passageId":"p-6ddb6a41b98cf86ba71cdfda","quote":"Art. 33. Deze afdeling treedt in werking op 1 januari 2027."},{"id":"e23","sourceId":"programme-act-2026","passageId":"p-12bd71bb5e282e08996dcfb9","quote":"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."}],"actor":{"text":"Employers that withhold payroll tax on the pay for overtime that gives a right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 of 26 September 1983 (construction joint committee), within the scope of art. 275/1 ITC 1992.","evidenceIds":["e1","e2"]},"action":{"text":"Need not pay over a part of the withholding tax, at a percentage of the gross pay used as the calculation base for the overtime premium that art. 95/1 raises above the 24.75% of the Code.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The payroll tax must be withheld in full on the pay concerned (art. 275/1, first paragraph, of the Code).","evidenceIds":["e15"]},{"text":"The raised rates apply within the hour ceilings of the Code, which the decree does not change: 180 hours per year and worker, 280 hours in the cases the Code lists, 360 hours under the hotel joint committee (not construction). The ceilings are recorded in lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7.","evidenceIds":["e6","e7","e16"]},{"text":"No construction-specific rate: the decree distinguishes only by the statutory overtime premium of the hour (20%, or 50 or 100%). Construction enters only through art. 7 of royal decree no. 213 as a source of a statutory premium and through the hour ceilings.","evidenceIds":["e4","e5","e1"]},{"text":"The rates are the maxima the Code allows the King to set (art. 275/1, fourth paragraph, which art. 95/1 cites).","evidenceIds":["e3","e8"]}],"exceptions":[{"text":"Not for overtime that qualifies for the exemption of art. 38, § 1, first paragraph, 29°/1 or 30° (exempt voluntary overtime). The reference to 29°/1 applies to overtime worked from 1 April 2026; before that date only 30° was excluded.","evidenceIds":["e9","e18"]},{"text":"Nor for voluntary overtime that qualifies for the income-tax exemption of the 'relance' hours (art. 9, § 3, of the Act of 31 July 2023): for 2026, 120 hours worked from 1 January to 31 March 2026.","evidenceIds":["e19","e20","e21"]}],"timing":[{"text":"Set by the royal decree of 3 June 2007 for overtime pay paid or granted from 1 April 2007, confirmed by the Act of 24 July 2008 (art. 12).","evidenceIds":["e10","e11"]},{"text":"In the version for income 2026 the overtime rates are the only paragraph left; the second paragraph was repealed for remuneration from 1 January 2022. The amendment history of art. 95/1 is recorded in lk-61fd2755-c590-4499-aa69-d5eb053452ee.","evidenceIds":["e12"]},{"text":"From 1 January 2027 the amount not paid over is reduced in proportion to the correction factor of art. 2750/2 ITC (version for income 2027; recorded in lk-711fc805-b672-4921-a249-07837543b912).","evidenceIds":["e13","e14"]}],"quantities":[{"text":"32.19% for an overtime hour with a 20% statutory premium; 41.25% for an hour with a 50 or 100% premium; instead of 24.75%.","evidenceIds":["e4","e5","e2"]}],"limitations":["Source: FisconetPlus consolidated text of the royal decree implementing the Income Tax Code 1992 (KB/WIB 92), version for income 2026, read with the FisconetPlus versions of the Code and the Justel text of the royal decree of 3 June 2007. FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs. Read 9 December 2026.","From 1 January 2027 the same rates are followed by the reduction with the correction factor. The successor of lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7 that starts on that date states the rule for that period, and lk-711fc805-b672-4921-a249-07837543b912 holds the percentages of the factor.","Which statutory premium an hour carries (20%, 50% or 100%), and therefore which rate applies, follows from the Labour Act and royal decree no. 213, not from this decree; not examined here.","For Flie: overtime hours recorded in approved time entries can be totalled per worker for payroll, but the tax reduction and the withholding exemption are computed by the employer or social secretariat; Flie must not compute or claim them.","Split on 23 December 2026 from lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7; this record states only the employer's withholding tax not paid over (art. 95/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7","evidenceIds":["e2"],"note":"Atomic successor: the employer's withholding tax not paid over (art. 95/1)."},{"type":"IMPLEMENTS","target":"lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7","evidenceIds":["e2"],"note":"Art. 95/1 implements art. 275/1 ITC 1992, whose hour ceilings that record holds."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e17"],"note":"Latest start among the parts this record states for the whole period: the ceilings of 180, 280 and 360 hours of art. 275/1 as amended by the Act of 15 July 2026 apply to overtime worked from 1 January 2026. The rates of art. 95/1 themselves have applied to pay from 1 April 2007, with other ceilings. The exclusion of art. 38, 29°/1, starts later, on 1 April 2026, as the exception says."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e13","e14","e22","e23"],"note":"Exclusive, for pay paid or granted from 1 January 2027: from then the amount that need not be paid over is reduced by a correction factor (arts. 19, 20 and 33 of the Programme Act of 30 May 2026). The 32.19% and 41.25% rates themselves are not repealed."},"verifiedOn":"2026-12-25"}}
```

## lk-92a95cf9-b547-4644-a79b-cd465c07e596

- inputSha256: `6cd5943386dfedbe77859657dd38993fd555f9e229d72fa07a1a66e3e3ebc196`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-ea7c083b2db29a66dfed7fe5 (context), employment-contracts-act-1978/p-20783b362f9a378287671cab (cited), employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92a95cf9-b547-4644-a79b-cd465c07e596","kind":"financial","title":"Employability budget (EUR 1,800 base amount, indexed yearly) for workers dismissed by the employer with a theoretical notice of at least 30 weeks, financed by employer contributions on the part of the theoretical notice beyond two thirds of it and in any case beyond 26 weeks (Employment Contracts Act, art. 39ter, since 1 April 2025)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"evenals het budget bepaald door of krachtens artikel 39ter"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn"}],"actor":{"text":"Worker dismissed by the employer with a theoretical notice of at least 30 weeks.","evidenceIds":["e1"]},"action":{"text":"Is entitled to a one-off budget for employability measures, requested from the RVA/ONEM; may be absent with pay during notice to follow the measures.","evidenceIds":["e1","e3","e5"]},"exceptions":[{"text":"Not for dismissals in a restructuring under the Generation Pact Act.","evidenceIds":["e4"]},{"text":"No paid absence for these measures during a transition path under art. 37/13 (§ 3, third paragraph).","evidenceIds":["e13"]}],"timing":[{"text":"Article 39ter in this wording was replaced by the Act of 15 May 2024, art. 139, in force 1 April 2025 per the archived footnote; the Act of 18 May 2026, art. 10 (in force 11 June 2026 per the archived footnote), changed only the wording of § 2, second paragraph, and the evaluation date in § 5, not the budget, its 30-week threshold or its financing.","evidenceIds":["e7","e12"]},{"text":"The indexed budget amounts take effect on 1 January of the year after their adjustment (art. 131).","evidenceIds":["e10"]}],"quantities":[{"text":"EUR 1,800 is the base amount of the budget in art. 39ter, § 1 (the King may raise or lower it). It is financed by the employer social contributions due on the part of the theoretical notice beyond two thirds of the notice, that threshold being at least 26 weeks (for a 30-week notice: the part beyond 26 weeks, i.e. 4 weeks), or on the matching part of an indemnity in lieu of notice; the RSZ withholds these contributions and transfers them to the RVA.","evidenceIds":["e1","e2","e6"]},{"text":"Yearly indexation: art. 131, second paragraph, of the same Act, as amended by the Act of 15 May 2024, art. 140 (in force 1 April 2025), adjusts the budget determined by or under art. 39ter, § 1, every year to the index of conventional wages of white-collar workers of the third quarter; the new amounts are published in the Belgian Official Gazette and apply from 1 January of the following year. The amount for 2026 is known only from FOD WASO guidance (lk-057a7bdd-6eee-439e-a260-082dacbcd041).","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked. Some characters in the quotations are damaged in the archived file and are kept as they are.","An evaluation was due before 1 June 2026 (§ 5); its outcome is not in the archive.","The same article is also recorded, from the amending Act, in lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1.","Split on 25 December 2026 from lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2; this record states only the right to the budget, its base amount, its yearly indexation and its financing.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-01","evidenceIds":["e7","e11"],"note":"Entry into force of the present art. 39ter and of the indexation in art. 131. The change of 11 June 2026 did not touch the budget."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the indexed amount changes each year on 1 January."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2","evidenceIds":["e1"],"note":"Successor for the right to the budget, its base amount, its yearly indexation and its financing."}]}
```

## lk-9961669c-8a82-4e68-95fb-433361188495

- inputSha256: `f609e96af4345babac30c8c63fab27925373e3c948f3062d9546922250cd519e`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), programme-act-2026/p-f77dbd677a25736631d407d1 (cited), programme-act-2026/p-12bd71bb5e282e08996dcfb9 (cited), programme-act-2026/p-dd0dc6844b499ac3b1b91071 (context), welfare-act-1996/p-e8f95c7194d40eae7e49cb27 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (cited), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (context), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), programme-act-2026/p-73f552ae7e0c95023b28fbf8 (context), programme-act-2026/p-7db90b6cf7cf296e77c7f072 (context), programme-act-2026/p-6ddb6a41b98cf86ba71cdfda (cited), programme-act-2026/p-c413117258a104c27d2b409b (context), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-160e4420d8f4ab4e68a49326 (context), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-d0d0aaaf4afae404c69d6a0b (cited), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-cecef2ba15bc42409d3b7211 (cited), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-2f6bf02d128c6d1fbd1d1c1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9961669c-8a82-4e68-95fb-433361188495","kind":"threshold","title":"Art. 275^1 WIB 92, from 1 January 2027 (pay paid or granted from that date): overtime withholding exemption of 24.75% of the overtime-premium base, raised by art. 95/1 KB/WIB 92 to 32.19% for hours with a 20% premium and 41.25% for hours with a 50 or 100% premium, for the first 180 hours (280 hours for imposed road/rail works with electronic presence registration), then reduced by the correction factor of art. 275^0/2","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden"},{"id":"e2","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002"},{"id":"e3","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren"},{"id":"e4","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag."},{"id":"e5","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e6","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e7","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e8","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor"},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-12bd71bb5e282e08996dcfb9","quote":"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e10","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of"},{"id":"e11","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e12","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd"},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-339778fe3192c901481f11f3","quote":"Aanwezigheidsregistratiesysteem"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon"},{"id":"e16","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd"},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-f77dbd677a25736631d407d1","quote":"- tussen 1 januari 2027 en 31 december 2027: 97 pct.;"},{"id":"e18","sourceId":"programme-act-2026","passageId":"p-f77dbd677a25736631d407d1","quote":"die wordt ingehouden op de bezoldigingen die worden betaald of toegekend"},{"id":"e19","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°."},{"id":"e20","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"treedt in werking op 01.01.2027"},{"id":"e21","sourceId":"programme-act-2026","passageId":"p-6ddb6a41b98cf86ba71cdfda","quote":"Art. 33. Deze afdeling treedt in werking op 1 januari 2027."},{"id":"e22","sourceId":"kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor","passageId":"p-d0d0aaaf4afae404c69d6a0b","quote":"De derde aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de correctie van het bedrag van de bedrijfsvoorheffing"},{"id":"e23","sourceId":"kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor","passageId":"p-cecef2ba15bc42409d3b7211","quote":"Dit besluit treedt in werking op 1 januari 2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend."},{"id":"e24","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert."},{"id":"e25","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf"}],"actor":{"text":"Employers subject to the Act of 5 December 1968 for workers under the Labour Act of 16 March 1971 in category 1 (art. 330 Programme Act of 24 December 2002), recognised temporary work agencies for such workers, and the listed public companies, that withhold payroll tax on remuneration for overtime.","evidenceIds":["e1","e2"]},"action":{"text":"Are exempted from paying over to the Treasury part of the payroll withholding tax on remuneration for overtime that gives right to a legal overtime premium under art. 29 Labour Act or art. 7 of royal decree no. 213 (construction joint committee): the statutory 24.75% of the gross remuneration used as the basis for the overtime premium (third paragraph), which art. 95/1 KB/WIB 92, under the fourth paragraph, raises to 32.19% for an hour with a 20% statutory overtime premium and 41.25% for an hour with a 50 or 100% premium. The resulting amount is then reduced in proportion to the correction factor of art. 2750/2 (twelfth paragraph).","evidenceIds":["e1","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The payroll withholding tax must be withheld in full on that remuneration.","evidenceIds":["e1"]},{"text":"The 280-hour ceiling applies only to employers mainly carrying out road works (excluding laying underground pipes and cables) or rail works that the authorities directly or indirectly require at weekends, on public holidays or at night, that use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996, and only for workers who actually performed those works during all overtime hours for which the exemption is claimed; temporary work agencies qualify for agency workers placed with such employers on the same condition of actual works.","evidenceIds":["e10","e11","e12","e13"]},{"text":"Chapter V, section 4 of the Welfare Act is the section 'Aanwezigheidsregistratiesysteem' on presence registration on temporary or mobile construction sites (arts. 31bis ff.).","evidenceIds":["e14","e15"]},{"text":"The employer must prove, with its withholding-tax declaration, that the workers concerned performed overtime giving right to a legal overtime premium in the declared period; the King sets the proof details.","evidenceIds":["e16"]},{"text":"The correction factor depends on when the pay is paid or granted, not on when the overtime was worked: 97% for pay in 2027. The percentages for later years and the power of the King to change them are in lk-711fc805-b672-4921-a249-07837543b912.","evidenceIds":["e17","e18"]}],"exceptions":[{"text":"The exemption does not apply to overtime that qualifies for the income-tax exemption of art. 38, § 1, first paragraph, 29°/1 (240 voluntary overtime hours) and 30°.","evidenceIds":["e19"]}],"timing":[{"text":"The twelfth paragraph of art. 2751 (reduction by the correction factor) enters into force on 1 January 2027 (Programme Act of 30 May 2026, arts. 20 and 33). The other paragraphs are the same as for overtime worked from 1 January 2026.","evidenceIds":["e20","e9","e21"]},{"text":"From 1 January 2027 the royal decree of 20 November 2026 adds a third withholding-tax return used only to correct the amount that, because of the correction factor of art. 2750/2, effectively need not be paid over; it applies to remuneration paid or granted from that date.","evidenceIds":["e22","e23"]}],"quantities":[{"text":"24.75% of the overtime-premium base, raised to 32.19% for an hour with a 20% statutory premium and 41.25% for an hour with a 50 or 100% premium; correction factor 97% for pay in 2027; 180 hours per worker per year; 280 hours for qualifying road/rail works; 360 hours applies to the hotel joint committee (not construction).","evidenceIds":["e4","e5","e6","e7","e17","e24","e10","e25"]}],"limitations":["Sources: FisconetPlus consolidated text of art. 2751 WIB 92 for income 2027 and the Programme Act of 30 May 2026. FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs.","Art. 95/1 KB/WIB 92 is archived only in the version for income 2026, which shows no end date; the royal decree of 20 November 2026 amends only art. 95/2. Other changes to art. 95/1 for 2027 were not checked.","The statute names chapter V, section 4 of the Welfare Act (construction-site presence registration, arts. 31bis ff.), not a named service; whether an equivalent 'other automatic registration method' under art. 31ter, § 1, 2° satisfies the condition, and how 'use' is proven, are not stated.","Guidance on the 280-hour ceiling (circular 2026/C/40, overtime worked until 31 December 2025) is recorded in lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29; whether it also holds for later years is not stated. The employee side (art. 154bis) is in lk-afe1853b-9049-4d80-aa73-173dbe78ea04.","The gloss '240 voluntary overtime hours' comes from art. 43 of the Act of 15 July 2026, not from the quoted paragraph.","The declaration codes for 2027 were not checked. Flie could at most supply overtime hour totals per worker and work type, and must not claim eligibility. Withholding-tax declarations and fiches 281.10 are made by the employer or social secretariat, not by Flie.","The rule for pay until 31 December 2026 is in lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64.","'Art. 2751' in the extracted texts and in the claims is art. 275^1 (275/1); the superscript was lost in extraction.","Research proposition, not validated; empty arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7","evidenceIds":["e8","e4"],"note":"Successor for the period from 1 January 2027, with the correction factor."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e20","e21","e18"],"note":"Arts. 19, 20 and 33 of the Programme Act of 30 May 2026: the correction factor applies to pay paid or granted from 1 January 2027, also for overtime worked earlier. The same exemption without the factor applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The correction factor changes by year (lk-711fc805-b672-4921-a249-07837543b912); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8

- inputSha256: `2ff7a1b8019dc8e714e6d63bf3726ba27f8b7cd4f11eae9d789b99cb5a9e36eb`
- dependencyDigests: `{}`
- passages: flexi-job-scope-amendment-royal-decree-2026-11-29/p-4ac721a6b60ebbfff5bf8fa4 (context), flexi-job-scope-amendment-royal-decree-2026-11-29/p-1bd715d5b2304011c02794fe (cited), flexi-job-scope-amendment-royal-decree-2026-11-29/p-392a583df0eace765e5fdd96 (cited), flexi-job-scope-amendment-royal-decree-2026-11-29/p-ac1ff9d36d9eb4e73aeed6b8 (context), news-pc121-flexi-exclusion-2026-10-02/p-606a6ec3218f468a22a59a90 (cited), liantis-flexi-job-sector-exclusions/p-a64cb4ac99c9a9123b0b9c69 (context), liantis-flexi-job-sector-exclusions/p-deb2cae32b43a721a85a259f (cited), liantis-flexi-job-sector-exclusions/p-c85733714548a265aab1e442 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8","kind":"exception","title":"From 1 January 2027: the cleaning sector (PC 121) is excluded from flexi-jobs, except for pensioners (royal decree of 29 November 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"flexi-job-scope-amendment-royal-decree-2026-11-29","passageId":"p-1bd715d5b2304011c02794fe","quote":"(PC 121) met uitzondering van gepensioneerden"},{"id":"e2","sourceId":"flexi-job-scope-amendment-royal-decree-2026-11-29","passageId":"p-1bd715d5b2304011c02794fe","quote":"wordt aangevuld met de bepaling onder 6°, luidende:"},{"id":"e3","sourceId":"flexi-job-scope-amendment-royal-decree-2026-11-29","passageId":"p-1bd715d5b2304011c02794fe","quote":"met uitzondering van gepensioneerden als bedoeld in artikel 3, 7°, van de wet van 16 november 2015"},{"id":"e4","sourceId":"flexi-job-scope-amendment-royal-decree-2026-11-29","passageId":"p-392a583df0eace765e5fdd96","quote":"Dit besluit treedt in werking op 1 januari 2027."},{"id":"e5","sourceId":"news-pc121-flexi-exclusion-2026-10-02","passageId":"p-606a6ec3218f468a22a59a90","quote":"Het blijft echter mogelijk voor sectoren om een gehele of gedeeltelijke uitsluiting uit het toepassingsgebied te vragen."},{"id":"e6","sourceId":"news-pc121-flexi-exclusion-2026-10-02","passageId":"p-606a6ec3218f468a22a59a90","quote":"uit te sluiten uit het toepassingsgebied van de flexi-jobs, behalve voor wat de gepensioneerden betreft"},{"id":"e7","sourceId":"news-pc121-flexi-exclusion-2026-10-02","passageId":"p-606a6ec3218f468a22a59a90","quote":"Het PC 121 heeft hieromtrent een collectieve arbeidsovereenkomst gesloten en de vraag tot gedeeltelijke uitsluiting gesteld."},{"id":"e8","sourceId":"news-pc121-flexi-exclusion-2026-10-02","passageId":"p-606a6ec3218f468a22a59a90","quote":"Ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 30 augustus 2026"},{"id":"e9","sourceId":"news-pc121-flexi-exclusion-2026-10-02","passageId":"p-606a6ec3218f468a22a59a90","quote":"Het ontwerp wordt ter advies voorgelegd aan de Raad van State."},{"id":"e10","sourceId":"liantis-flexi-job-sector-exclusions","passageId":"p-deb2cae32b43a721a85a259f","quote":"Het koninklijk besluit dat de nieuwe uitsluitingen vanaf 1 oktober 2026 bevat, doorloopt momenteel nog het wetgevend proces."},{"id":"e11","sourceId":"liantis-flexi-job-sector-exclusions","passageId":"p-deb2cae32b43a721a85a259f","quote":"Voorlopig zijn er geen andere sectoren bekend waarvoor dit koninklijk besluit een uitsluiting of beperking zou invoeren"}],"actor":{"text":"Employers and workers under the joint committee for cleaning (PC 121).","evidenceIds":["e1"]},"action":{"text":"From 1 January 2027 they are excluded from the flexi-job scheme of the Act of 16 November 2015; pensioners are not excluded.","evidenceIds":["e2","e1"]},"exceptions":[{"text":"Pensioners as defined in art. 3, 7°, of the Act of 16 November 2015 may still work in a flexi-job in PC 121.","evidenceIds":["e3"]}],"timing":[{"text":"In force on 1 January 2027; it does not apply before that date.","evidenceIds":["e4"]},{"text":"Government press release (news.belgium.be, INSTRUCTION, not law): on 2 October 2026 a draft royal decree amending the royal decree of 30 August 2026 was approved to exclude PC 121 except for pensioners, after PC 121 concluded a collective agreement and asked for the partial exclusion; sectors can still ask for a whole or partial exclusion. The draft was sent to the Council of State for advice.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Liantis (SECONDARY_SOURCE, commentary, 2 October 2026): at that time the decree with new exclusions 'from 1 October 2026' was still in the legislative process, and Liantis expected only PC 121 to be limited to pensioners.","evidenceIds":["e10","e11"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-6c692831-196c-4578-9d02-624ca5cb7e9e, which joined rules with different periods. This record holds the PC 121 exclusion from 1 January 2027. The original keeps its text and history.","Until 31 December 2026 no royal decree excludes PC 121. General rule: lk-1d432c5d-54b7-4a26-ad8e-9decc879404a; other excluded sectors: lk-2be18f92-0652-46d2-b406-1ac7506c488a.","The government release of 2 October 2026 (INSTRUCTION, not law) concerns the draft; it matches the decree of 29 November 2026. The register records that no comparable item was found for PC 124.","Conflict between commentary and legislation: Liantis (2 October 2026) expected the exclusion to apply from 1 October 2026; the decree sets 1 January 2027. The legislation governs. The RSZ 2026/4 list also omits PC 121, consistent with the 1 January 2027 start.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4"],"note":"Art. 2 of the royal decree of 29 November 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived decree; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-6c692831-196c-4578-9d02-624ca5cb7e9e","evidenceIds":["e1"],"note":"This record holds the PC 121 exclusion from 1 January 2027."}]}
```

## lk-a5525523-667c-4dda-98e6-60a4a26ad6e3

- inputSha256: `3c01e685758997d3f8e8085276ef79c2afaef524ba43dff70b9c75c59af3b971`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-13aec82843a65aa2736c1e24 (context), fps-employment-posting-sheet-pc124-en/p-7a8c3d24f71275b4942f1c09 (cited), fps-employment-posting-sheet-pc124-en/p-6c4483c7d8d619052c6b29d4 (cited), fps-employment-posting-sheet-pc124-en/p-f0e8a44a011b49a422cf011f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5525523-667c-4dda-98e6-60a4a26ad6e3","kind":"reference","title":"PC 124 public holidays 2023-2026 (until 31 December 2026): replacement days are fixed by the joint committee's decision of 10 February 2022 (royal decree of 1 April 2022, amended by the royal decree of 30 October 2025), according to the FPS Employment posting sheet","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-7a8c3d24f71275b4942f1c09","quote":"10 Public Holidays (R.D.18 April 1974 art.1) :"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6c4483c7d8d619052c6b29d4","quote":"Decision of 10/02/2022 concerning the replacement of public holidays in in period 2023-2026 (R.D."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6c4483c7d8d619052c6b29d4","quote":"Royal Decree amending Royal Decree of 1 April 2022 concerning the replacement of public holidays in in period\n2023-2026 (R.D. 30/10/2025 -B.O.G. 10/11/2025)"}],"actor":{"text":"Employers of workers in PC 124, including posting employers.","evidenceIds":["e1","e2"]},"action":{"text":"Must respect the replacement days that the joint committee's decision of 10 February 2022 fixes for public holidays in the period 2023-2026.","evidenceIds":["e2","e3"]},"timing":[{"text":"Only for public holidays in the years 2023 to 2026.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-bac26262-b3dd-434a-90a2-6e4653da3fd2, which joined rules with different periods. This record holds the replacement days for 2023-2026. The original keeps its text and history.","The replacement dates themselves are not in the archive: the decision, the royal decree of 1 April 2022 (Gazette of 2 May 2022) and the royal decree of 30 October 2025 (Gazette of 10 November 2025) are cited from the sheet and were not read. Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The replacement days for 2027-2028 are in lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d, the ten public holidays in lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383, the general replacement rule in lk-ef17af57-85db-49dc-93b9-f47dfc22b03c.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"INSTRUCTION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e2"],"note":"First day of the period 2023-2026 named in the decision. The start of the binding force of the royal decree of 1 April 2022 was not read."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2"],"note":"Exclusive: the decision covers the period 2023-2026, so the last day is 31 December 2026."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-bac26262-b3dd-434a-90a2-6e4653da3fd2","evidenceIds":["e2"],"note":"This record holds the replacement days for 2023-2026."}]}
```

## lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4

- inputSha256: `a1fc6d43c9b789c0f82eda4be3b9ac820bcdeecef63648381d9c5d345cde1e98`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), itc-royal-decree-art-95-2-income-2026/p-0657d7cfdcfc0b5e880833df (context), itc-royal-decree-art-95-2-income-2026/p-e39b278de038908f1da27f48 (cited), itc-royal-decree-art-95-2-income-2026/p-b76d7228b827c0f68b12b85e (context), tax-financial-provisions-act-2022-11-20/p-5faa41b7d15c0bd78de7ff1e (context), tax-financial-provisions-act-2022-11-20/p-0aa0eaf49c8a3796dbdc04f4 (cited), tax-financial-provisions-act-2022-11-20/p-039fb0b7577a7852610495b6 (context), economic-growth-social-cohesion-act-2018-03-26/p-25fe60fca0642f935065d107 (context), economic-growth-social-cohesion-act-2018-03-26/p-2a1735492197e926af86c112 (cited), economic-growth-social-cohesion-act-2018-03-26/p-3e5318dd317914cb8317a67e (context), itc-royal-decree-art-95-2-historical/p-32066e4eb1ef9733b390d30f (context), itc-royal-decree-art-95-2-historical/p-e79243d24847a147c2edd324 (cited), itc-royal-decree-art-95-2-historical/p-97ee3b20d507fdb3b1c1fca5 (context), income-tax-code-art-275-5-income-2027/p-02caee5fd1a4a2f5bfa30278 (cited), income-tax-code-art-275-5-income-2027/p-e708ee3c0dc9ad5bb8633cef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4","kind":"financial","title":"1 April 2022 to 31 December 2026: construction team-work exemption of 18% of the eligible taxable remuneration, at most the withholding tax withheld (art. 275/5, § 5 WIB 92; art. 95/2 KB/WIB 92)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen."},{"id":"e2","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"7°/4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:"},{"id":"e3","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;"},{"id":"e4","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;"},{"id":"e5","sourceId":"tax-financial-provisions-act-2022-11-20","passageId":"p-0aa0eaf49c8a3796dbdc04f4","quote":"2° in het derde lid worden de woorden \"3 pct.\" vervangen door de woorden \"18 pct.\";"},{"id":"e6","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-2a1735492197e926af86c112","quote":"Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct."},{"id":"e7","sourceId":"itc-royal-decree-art-95-2-historical","passageId":"p-e79243d24847a147c2edd324","quote":"is van toepassing op de vanaf 01.04.2022 betaalde of toegekende bezoldigingen"},{"id":"e8","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-02caee5fd1a4a2f5bfa30278","quote":"en § 5, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 24 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)"}],"actor":{"text":"Qualifying employer in construction team work (art. 275/5, § 5 WIB 92).","evidenceIds":["e1"]},"action":{"text":"Need not pay over to the Treasury an amount of withheld withholding tax equal to 18 per cent of the total taxable remuneration of all the employees concerned together, and at most the withholding tax withheld on that remuneration.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Since 10 December 2022 the 18 per cent stands in § 5, third paragraph itself; before, it followed from the phasing rule of the Act of 26 March 2018 (Act of 20 November 2022, art. 50).","evidenceIds":["e5","e6"]}],"quantities":[{"text":"The lower of 18 per cent of the eligible remuneration and the withholding tax withheld on it, to the extent that without the exemption it would actually have been paid over to the Treasury.","evidenceIds":["e2","e3","e4"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-f9606072-baa0-40f5-bc8b-616f45a5b745, which joined rules with different periods. This record holds the 18 per cent from 1 April 2022 to 31 December 2026. The original keeps its text and history.","Other periods: 3 per cent in 2018 (lk-3117214e-6aa6-4ecf-9145-dca406be4374), 6 per cent in 2019 (lk-527d4839-b4d6-4135-ad4f-080da99733ce), 18 per cent from 1 January 2020 (lk-05454704-4d1f-4ba7-94f5-080ba88ab062), from 1 April 2022 (lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4) and from 1 January 2027 with a correction factor (lk-6b67c2de-1de1-4267-b035-744c7577f464). This record is one of them.","The calculation base is in lk-af28442c-efe7-45ce-b7b3-15ea6f595905 and the conditions are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b. The 2018 and 2022 Acts are read as Justel texts, art. 275/5 and art. 95/2 KB/WIB 92 as FisconetPlus versions, not as authentic Gazette images.","The return itself (two returns, code 57) is in lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f9606072-baa0-40f5-bc8b-616f45a5b745","evidenceIds":["e1","e2"],"note":"This record holds the 18 per cent from 1 April 2022 to 31 December 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e7"],"note":"The return rule with the lower of the two amounts applies to remuneration paid or granted from 1 April 2022."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive: from 1 January 2027 § 5 itself states the limit and a correction factor reduces the amount."},"verifiedOn":"2026-12-25"}}
```

## lk-cab7f308-6082-41a7-a14e-1002084106b5

- inputSha256: `562f2109ac2b37fb34140742090b46aa497ddf6e2156d44f29671d84b0bd8c6a`
- dependencyDigests: `{}`
- passages: income-tax-code-art-154bis-income-2025/p-9a454a626b374c263eaa3d4b (cited), programme-act-2025-07-18/p-8f51c4d254188891ed8d1d75 (context), programme-act-2025-07-18/p-980a8e01e7306a54855f5784 (cited), programme-act-2025-07-18/p-ff31efde1626f3f3401068be (context), fisconet-notice-fiche-281-10-income-2025/p-c4a58f715d789a081de4b71c (context), fisconet-notice-fiche-281-10-income-2025/p-d832065191867d7d9993b566 (cited), fisconet-notice-fiche-281-10-income-2025/p-341cfb54b8a62127c6573d6c (cited), fisconet-notice-fiche-281-10-income-2025/p-099f1005484ad9b5a1718916 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-287dc36de1a066891c939948 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-164afd79d7277336e2973557 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-a371fb6c2402026b724af2f5 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-7642943eba86c5fd46c4ad46 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-f86e806e252acbe87f81c5ab (cited), programme-act-2025-07-18/p-a8497067759df0dfcd9fa88f (context), programme-act-2025-07-18/p-afcde47aa5ecb7c400c805c6 (cited), programme-act-2025-07-18/p-811de9cd5127e512dff09065 (cited), programme-act-2025-07-18/p-08acbc123e5fd3613dc8e95c (context), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cab7f308-6082-41a7-a14e-1002084106b5","kind":"threshold","title":"Until 31 December 2025: hour ceilings of the employee's overtime tax reduction (art. 154bis WIB 92, income 2025) — 130 hours, raised to 180 hours for all sectors and for works on immovable property with presence registration, 280 hours for road or rail works, 360 hours for hotels","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"De belastingvermindering is gelijk aan 24,75 %"},{"id":"e2","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"Indien meer dan 130 uren als overwerk zijn gepresteerd"},{"id":"e3","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd"},{"id":"e4","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026"},{"id":"e5","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021"},{"id":"e6","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023"},{"id":"e7","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"de woorden \"2024 en 2025\" worden vervangen door de woorden \"2024, 2025 en 2026\""},{"id":"e8","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025"},{"id":"e9","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e10","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren"},{"id":"e11","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd"},{"id":"e12","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf"},{"id":"e13","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast"},{"id":"e14","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-d832065191867d7d9993b566","quote":"Het betreft hier enkel de tijdens het belastbaar tijdperk effectief gepresteerde overuren"},{"id":"e15","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-341cfb54b8a62127c6573d6c","quote":"noch wanneer deze betaling gebeurde"},{"id":"e16","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-341cfb54b8a62127c6573d6c","quote":"die in aanmerking komen voor de begrenzing tot 180 uren (bouw met"},{"id":"e17","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;"},{"id":"e18","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156."},{"id":"e19","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e20","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling."},{"id":"e21","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f86e806e252acbe87f81c5ab","quote":"1° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 juli 2023 tot en met 31 december 2023 overeenkomstig artikel 2 worden gepresteerd"},{"id":"e22","sourceId":"programme-act-2025-07-18","passageId":"p-afcde47aa5ecb7c400c805c6","quote":"worden in de bepaling onder 3° de woorden \"30 juni 2025\" vervangen door de woorden \"31 december 2025\"."},{"id":"e23","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"Art. 154bis, derde lid, is van toepassing vanaf 01.07.2025"},{"id":"e24","sourceId":"programme-act-2025-07-18","passageId":"p-811de9cd5127e512dff09065","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025."},{"id":"e25","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"}],"actor":{"text":"Employees who performed overtime giving right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 (construction joint committee), employed by an employer subject to the Act of 5 December 1968 or by listed public companies.","evidenceIds":["e1"]},"action":{"text":"Receive a tax reduction calculated on the total calculation base for the overtime premium for the hours worked as overtime during the taxable period; above the ceiling (130 hours in general), that total counts only in the ratio of the ceiling to the total overtime hours. The Act states 24.75%, which art. 63/19 KB/WIB 92 raises (lk-35e63822-750a-4e53-ae39-93cc11489579).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"180 hours for all sectors for assessment years 2020, 2021 and 2023 to 2026 (for assessment year 2022: the extra 50 hours only if performed from 1 July to 31 December 2021).","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"180 hours for workers of employers performing work on immovable property, on condition that they use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996 (no end year stated in this text).","evidenceIds":["e9"]},{"text":"280 hours for workers of employers that mainly carry out road works (excluding underground pipes and cables) or rail works and on whom the authority imposes weekend, holiday or night work, on condition that the employers use that registration system and on condition and to the extent that the workers actually did such works during the overtime hours.","evidenceIds":["e10","e11"]},{"text":"360 hours for the hotel joint committee, also for agency work for a hotel user. Not construction.","evidenceIds":["e12"]},{"text":"Cap: the reduction may not exceed the State tax on the net amount of the remuneration of art. 30, 1° that is taxed under art. 130, other than compensation for a temporary loss of remuneration.","evidenceIds":["e13"]},{"text":"Guidance (FOD Financiën notice on fiche 281.10, income 2025, version of 23 January 2026): box 18 covers only overtime hours actually performed during the taxable period, whether or not and whenever the premium was paid or converted into rest, with a separate line for the 180-hour ceiling for construction with a registration system. On that reading, overtime performed in 2025 belongs on the income-2025 fiche even if paid in 2026.","evidenceIds":["e14","e15","e16"]}],"exceptions":[{"text":"No reduction for overtime that qualifies for art. 38, § 1, first paragraph, 30°, or whose tax is reduced under arts. 155 or 156.","evidenceIds":["e17","e18"]},{"text":"No reduction for voluntary overtime that qualifies for the income-tax exemption of the 'relance' hours (art. 9, § 3 of the Act of 31 July 2023): 120 hours in each of the periods 1 July to 31 December 2023, 2024, and 2025 (extended from 30 June to 31 December 2025 by art. 68 of the Programme Act of 18 July 2025).","evidenceIds":["e19","e20","e21","e22"]}],"quantities":[{"text":"130 hours; 180 hours (temporary, all sectors); 180 hours (works on immovable property with registration); 280 hours (road or rail works with registration); 360 hours (hotels).","evidenceIds":["e2","e4","e9","e10","e12"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-afe1853b-9049-4d80-aa73-173dbe78ea04, which joined rules with different periods. This record holds the text for overtime performed in 2025. The original keeps its text and history.","Read in the FisconetPlus versions of art. 154bis WIB 92 (administrative consolidation; the Gazette text governs). Assessment year 2026 is income 2025; that mapping is general tax law, not stated in the article.","Open: overtime performed in 2025 and paid in 2026. The 2026 text applies only to overtime performed from 1 January 2026, so earlier overtime appears to stay under the 2025 text, but no archived legislation says so for hours taxed as income 2026, nor how hours of both years combine against one yearly ceiling. Annex III KB/WIB 92 for income 2026 (withholding calculation only) uses 180 hours without a date condition. Both income-2026 Belcotax brochures (guidance) still have a 'construction with registration system' 180-hour field.","The ceilings from 1 January 2026 are in lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d. The steps of the temporary raise and the matching withholding rule (annex III, no. 45.2) are in lk-dce3d43b-2196-4423-9978-b7db8309f0fb.","The employer's withholding exemption is a separate rule (lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7). It requires the road or rail works for all exempted hours, whereas art. 154bis says 'to the extent'.","Flie's approved time records could supply overtime totals per worker, month performed and site or work type. Flie must not decide the ceiling category, 'mainly' or whether the registration condition is met; returns and fiches 281.10 are made by the employer or social secretariat.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-afe1853b-9049-4d80-aa73-173dbe78ea04","evidenceIds":["e1","e2"],"note":"This record holds the text for overtime performed in 2025."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e23","e24"],"note":"The income-2025 version, with the raise to 180 hours for all sectors for the whole assessment year 2026, applies from 1 July 2025. That raise also covers overtime performed from 1 January to 30 June 2025, which the earlier text already allowed."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e25"],"note":"Exclusive: the income-2026 version applies to overtime performed from 1 January 2026. This version governs overtime performed before that day."},"verifiedOn":"2026-12-25"}}
```

## lk-d8b37195-10c2-4f59-8811-711cb7d0f863

- inputSha256: `28f29750cc8b45b12dd1f721b5a78ac077e746ea5868184519a99568fb923071`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9a274f2adab4901f1697823c (context), employment-contracts-act-1978/p-5790a50c273391848dfa73b1 (cited), employment-contracts-act-1978/p-2c0fc8ccebccaa5327cf0782 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8b37195-10c2-4f59-8811-711cb7d0f863","kind":"obligation","title":"Adoption leave from 1 January 2027: five extra weeks for requests made and leave starting from that day, on top of the maximum of six weeks per adoptive parent (Employment Contracts Act, art. 30ter, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"met vijf weken vanaf 1 januari 2027."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :\n1� met ��n week vanaf 1 januari 2019;\n2� met twee weken vanaf 1 januari 2021;\n3� met drie weken vanaf 1 januari 2023;\n4� met vier weken vanaf 1 januari 2025;\n5� met vijf weken vanaf 1 januari 2027."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, � 2, van het koninklijk besluit nr. 38 van 27 juli 1967"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"met vier weken vanaf 1 januari 2025;"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert."}],"actor":{"text":"Employee welcoming a minor child through adoption.","evidenceIds":["e1"]},"action":{"text":"Has a right to five extra weeks of adoption leave on top of the maximum of six weeks per adoptive parent. The five weeks are for the adoptive parent or for both adoptive parents together.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The request to the employer (art. 30ter, § 3) is made on or after 1 January 2027 and the leave starts on or after that date.","evidenceIds":["e2","e3","e4"]},{"text":"With two adoptive parents the extra weeks are divided between them, taking into account, where applicable, the leave of a self-employed co-parent under art. 18bis of royal decree no. 38 of 27 July 1967. The King may set how this is proved.","evidenceIds":["e8","e6","e9"]}],"exceptions":[{"text":"The King may set an earlier starting date for the second to fifth extra week.","evidenceIds":["e5"]}],"timing":[{"text":"Until 31 December 2026 the increase is four weeks (lk-34226886-e6d5-4ec7-bbdb-fc7ab95d92ac). It stays four weeks for a leave that was requested or that started before 1 January 2027.","evidenceIds":["e2","e3","e7","e4"]}],"quantities":[{"text":"Five extra weeks, once for both adoptive parents together.","evidenceIds":["e2","e3","e8","e6","e9"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked. Some characters in the quotations are damaged in the archived file and are kept as they are.","Whether a royal decree set an earlier starting date for one of the extra weeks was not checked.","The basic six weeks, doubling for a child with a disability, extra weeks for several children, notice, benefit and protection against dismissal are in lk-5b514011-09c9-4b8e-8e58-e2212c7bf322.","Split on 25 December 2026 from lk-2faf3176-51fd-49de-aea1-860f1411fcf1; this record states only the five extra weeks (from 1 January 2027).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e3"],"note":"art. 30ter, § 1, second paragraph, 5°."},"applicationUntil":{"status":"OPEN_ENDED","note":"Last step in the article; no end date in the archived text."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2faf3176-51fd-49de-aea1-860f1411fcf1","evidenceIds":["e2"],"note":"Successor for the five extra weeks (from 1 January 2027)."}]}
```

## lk-d942da52-c3f2-494c-b5a4-cb5241019c29

- inputSha256: `cdb033c068ad3bf23b7bf9f43fddf9d096c39dbb6c3f3366794d6eb655e38544`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-c4d553fb5bbca9df40fa5cb1 (cited), fps-employment-posting-sheet-pc124-en/p-251ed14753465ac73626eff0 (cited), fps-employment-posting-sheet-pc124-en/p-39503ec3858501d21cafc093 (cited), fps-employment-posting-sheet-pc124-en/p-c159ab0b42f9f54164fee580 (context), fps-employment-posting-sheet-pc124-en/p-978a8636a5bbd65fa3ba785a (context), fps-employment-posting-sheet-pc124-fr/p-ac99cfdccdfe9ea8d0499e3b (cited), fps-employment-posting-sheet-pc124-fr/p-b34c658e79da1f0b87cb66b1 (cited), fps-employment-posting-sheet-pc124-fr/p-1eff2d88249700b155883a44 (cited), fps-employment-posting-sheet-pc124-fr/p-a51072880fcf1d19696f7960 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-62a424969c50b5880c737b80 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3a91be3ac39eb5894fabed00 (context), fps-employment-posting-sheet-pc124-fr/p-274536de03295477ba07d998 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d942da52-c3f2-494c-b5a4-cb5241019c29","kind":"financial","title":"PC 124 board and lodging allowances, October to December 2026 (until 31 December 2026): housing EUR 16.95 and board EUR 35.48 per working day, according to the FPS Employment posting sheet","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-251ed14753465ac73626eff0","quote":"Art. 4. When the blue collar worker is employed on a building site that is far away from his place of"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"Art. 5. The employer may discharge himself of his obligations provided for in art.4 by paying a"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• Housing allowance: EUROS 12.47;"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• Boarding Reimbursement: EUROS 26.11."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"These amounts are adapted at the beginning of each quarter to the evolution of the consumer price"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• The starting index: 100.355."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"a. increase or decrease with EUROS 0.02 for the housing allowance;"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"indexed housing allowance: EURO 16.95 (10/2026)"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"indexed boarding reimbursement: EURO 35.48 (10/ 2026)"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-b34c658e79da1f0b87cb66b1","quote":"Art. 4. Lorsque l'ouvrier est occupé sur un lieu de travail situé à une telle distance de son domicile qu'il"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ac99cfdccdfe9ea8d0499e3b","quote":"Indemnité de logement indexée : 16,95 EUR (10/2026)"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• The new index: the average of the indices of consumer prices for the first two months of the"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"b. increase or decrease with EUROS 0.05 for the boarding allowance."},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-0da968be700c53621d3c56b2","quote":"23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e15","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2885f53596d5e439543c582","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e16","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e17","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e18","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-24a1683fb97071a42659221f","quote":"huis kan terugkeren, moet de werkgever hem naar behoren kost en"},{"id":"e22","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- huisvestingsvergoeding : 12,47 EUR;"},{"id":"e23","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- kostvergoeding : 26,11 EUR."},{"id":"e24","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"l’article 4, moyennant paiement, par jour ouvrable, d’une indemnité de"},{"id":"e25","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"voor kost en huisvesting per werkdag, van de verplichting voorzien bij"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-1eff2d88249700b155883a44","quote":"ouvrable, d'une indemnité de logement et d'une indemnité de nourriture."}],"actor":{"text":"Employer of a PC 124 manual worker working on a site so far from home that daily return is impossible.","evidenceIds":["e1","e10"]},"action":{"text":"An employer that chooses to pay allowances instead of providing board and lodging pays, per working day in the fourth quarter of 2026, a housing allowance of EUR 16.95 and a board allowance of EUR 35.48.","evidenceIds":["e2","e8","e9","e11","e25","e26"]},"conditions":[{"text":"Applies where the worksite is so far from home that daily return is impossible. The employer must then provide proper board and lodging, or can discharge that duty by paying the two allowances per working day (arts. 4 and 5 of agreement 123026/CO/124).","evidenceIds":["e1","e2","e10","e21","e24","e25","e26"]}],"timing":[{"text":"These amounts are for the quarter that starts in October 2026. A new amount can follow at the start of each quarter: base amount x new index (average CPI of the first two months of the preceding quarter) / starting index 100.355, only when the change reaches EUR 0.02 (housing) or EUR 0.05 (board).","evidenceIds":["e8","e9","e5","e6","e7","e12","e13"]},{"text":"Background, not limited to 2026: agreement 123026/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces arts. 4 and 5 as summarised here. The agreement enters into force on 1 July 2014 (art. 8); under art. 32 of the Act of 5 December 1968 the decree takes effect from that date, less than a year before publication, so the rules and base amounts bind all PC 124 employers and manual workers from 1 July 2014.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]}],"quantities":[{"text":"From October 2026: housing EUR 16.95 and board EUR 35.48 per working day.","evidenceIds":["e8","e9","e11","e26"]},{"text":"Base amounts from 1 July 2014, from which they are indexed: housing EUR 12.47 and board EUR 26.11 per working day ('par jour ouvrable' / 'per werkdag').","evidenceIds":["e3","e4","e22","e23","e24","e25","e26"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The rule itself has no end date and is in lk-0bf95f62-8143-420e-9109-e76652bd6e80 (duty and choice to pay) and lk-a82a0bfb-4ea3-432e-b293-e200488e98bd (base amounts and indexation). For posted workers, for work in the first 12 months of posting, see lk-506b6c2c-6180-44c1-8489-fe60bf28ba48.","The indexed amounts come from the sheet only and were not recomputed from the index figures. The amounts for the first quarter of 2027 are not archived; they stay the same if the index change is below the steps of EUR 0.02 and EUR 0.05.","Update 2026-12-10: the royal decree of 10 April 2015 is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, French and Dutch in two columns) and was read. It settles what the sheet only asserted: the annex has art. 4 (proper board and lodging when the worker cannot return home daily), art. 5 (discharge by a daily housing allowance of EUR 12.47 and a board allowance of EUR 26.11 from 1 July 2014, quarterly indexation on starting index 100.355, thresholds of EUR 0.02 and 0.05) and art. 8 (in force 1 July 2014; replaces chapters XI, XIV, XVI and XVII of agreement 106851). The effective date is an application of art. 32. Sheet error: all three language versions cite the decree as 'R.D. 21/04/2015 - B.O.G. 08/05/2015' (NL 'K.B. 21/04/2015 - B.S. 08/05/2015', FR 'A.R. 21/04/2015 - M.B. 08/05/2015'); the archived Gazette shows a decree of 10 April 2015 published on 29 April 2015. The Dutch sheet (fps-employment-posting-sheet-pc124-nl, passages p-55ce9773d77d610e34e938b9 and p-3b80ce948f736d44c8224c8d) otherwise reads as here. The amendment of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214) adds only a chapter Vbis on code 95 training costs and does not touch arts. 4 and 5. Still open: the indexed amounts for 10/2026 (EUR 16.95 and 35.48) come from the sheet only.","LR5 improvement 2026-12-11: the allowances are due per working day, not per calendar day. The binding text annexed to the royal decree of 10 April 2015 (art. 5) reads 'par jour ouvrable' / 'per werkdag', and the French sheet (p-1eff2d88249700b155883a44) agrees; the English sheet's 'compensation for boarding and housing per day' (e2 passage p-39503ec3858501d21cafc093) is a translation error. Title, action and quantities now say 'per working day'. Which days count as working days is not defined in the passage read.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","LR5 improvement 2026-12-25: narrowed to the amounts of the fourth quarter of 2026; the rule and the base amounts are held by the two records named above.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e8","e9","e11","e5"],"note":"The sheet marks the amounts 10/2026 and amounts change at the start of a quarter, so they apply from 1 October 2026."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e9","e5"],"note":"Exclusive: end of the quarter for which the sheet gives the amounts. Amounts are adapted at the start of each quarter; the amounts from 1 January 2027 are not archived."},"verifiedOn":"2026-12-25"}}
```

## lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5

- inputSha256: `f9780af74ce436fcd45d29743a6035c32e45c4b8c3e262f78e2dceb0e452cd7e`
- dependencyDigests: `{}`
- passages: pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-1c03b2465496a3f867e6b7fd (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-54a45c9dc22841b49021946f (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-afa9a84d7aecffce3f4adb75 (context), pc124-cao-2006-02-09-fbz-contribution/p-a62aae002e3b01b86450b873 (context), pc124-cao-2006-02-09-fbz-contribution/p-e2ae9596a79c95bbe4ce20b7 (cited), pc124-cao-2006-02-09-fbz-contribution/p-4d18492c68a21af2dc5df3ff (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), rsz-fbz-table-2027-1/p-e5faa90d231c9c411bc0b653 (cited), rsz-fbz-table-2027-1/p-e193ee9a801d2969ed8c7dda (cited), rsz-fbz-table-2027-1/p-b23d576641723cb8ce5c2895 (context), rsz-fbz-table-2027-1/p-dfed7e1544efde0d449a6201 (cited), rsz-fbz-table-2027-1/p-38f4bc3f882cf86bc8b4c4f1 (cited), rsz-fbz-table-2027-1/p-344628f79df41f2dd359507d (context), rsz-fbz-table-2027-1/p-4ad85ce4595efc006c48d26b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5","kind":"financial","title":"RSZ table (instruction, not law): flat-rate contribution to Constructiv for the first quarter of 2027 (1 January to 31 March 2027): EUR 644.00 (A), 633.00 (B and C) or 553.00 (D), with a new reduced amount for new PC 124 workers hired after 31 December 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-54a45c9dc22841b49021946f","quote":"gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″\nvan de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :\naangeduid, als volgt berekend :\nF x u (c) F x u (c)"},{"id":"e2","sourceId":"pc124-cao-2006-02-09-fbz-contribution","passageId":"p-e2ae9596a79c95bbe4ce20b7","quote":"226, 244 of 254 en met uitzondering van de caractéristique 'type de contrat d'apprentissage'\ntewerkstellingen waarvoor het kenmerk 'type est mentionnée, comme suit :\nleerovereenkomst' is aangeduid, als volgt"},{"id":"e3","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e4","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e5","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e6","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026)"},{"id":"e7","sourceId":"rsz-fbz-table-2027-1","passageId":"p-38f4bc3f882cf86bc8b4c4f1","quote":"024 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction\n- Algemeen | - Général | µ(c) x 644,00 EUR | -\n- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR\n- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 384,00 EUR"},{"id":"e8","sourceId":"rsz-fbz-table-2027-1","passageId":"p-38f4bc3f882cf86bc8b4c4f1","quote":"026 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction\n- Algemeen | - Général | µ(c) x 553,00 EUR | -\n- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleur -25 | µ(c) x 353,00 EUR\n- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 293,00 EUR"},{"id":"e9","sourceId":"rsz-fbz-table-2027-1","passageId":"p-38f4bc3f882cf86bc8b4c4f1","quote":"044 en 054 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction\n- Algemeen | - Général | µ(c) x 633,00 EUR | -\n- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR\n- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 373,00 EUR"},{"id":"e10","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"Deze verlaagde forfaitaire bijdrage is van toepassing voor arbeiders die na 31 december 2026 in dienst getreden zijn en die in de 12 maanden voorafgaand aan de eerste indiensttreding bij de betrokken werkgever niet tewerkgesteld waren als arbeider ressorterend onder PC 124."},{"id":"e11","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De verlaagde forfaitaire bijdrage is van toepassing in het kwartaal van de eerste indiensttreding bij de betrokken werkgever en in de 4 daaropvolgende kwartalen. Deze bijdrage is enkel van toepassing op tewerkstellingen binnen de werkgeverscategorieën 024, 026, 044 en 054 en niet op tewerkstellingen binnen de werkgeverscategorieën 224, 226, 244 en 254 van de uitzendsector."},{"id":"e12","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"Deze bijdrage geldt uitsluitend nog voor indiensttredingen tot uiterlijk 31 december 2026 en dit voor het kwartaal van indiensttreding bij de betrokken werkgever en de 7 daaropvolgende kwartalen."},{"id":"e13","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De nieuwe verlaagde forfaitaire bijdrage wordt niet geïnd voor leerlingen met werknemerskengetal 035, noch voor leerlingen die vanaf 1 januari van het jaar waarin ze 19 worden, aangegeven worden onder het werknemerskengetal 015 (met vermelding van type leerling)."},{"id":"e14","sourceId":"rsz-fbz-table-2027-1","passageId":"p-dfed7e1544efde0d449a6201","quote":"Kwartaal 01/2027 Trimestre 01/2027"},{"id":"e15","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e5faa90d231c9c411bc0b653","quote":"Het Paritair Comité voor de bouwsector (PC 124) voert vanaf het eerste kwartaal 2027 een nieuwe verlaagde forfaitaire bijdrage in."}],"actor":{"text":"PC 124 employers (employer categories 024, 026, 044 and 054) and, except for the new reduced amount, temporary-work agencies (224, 226, 244 and 254).","evidenceIds":["e7","e8","e9","e11","e12"]},"action":{"text":"Owe the flat-rate contribution on the basis of the quarterly amounts in the RSZ table for the first quarter of 2027. The amount due per worker follows from the performance in the quarter (lk-4e73aa46-efcb-4919-897d-d59f6222cddf).","evidenceIds":["e7","e8","e9","e14"]},"exceptions":[{"text":"New reduced amount: EUR 384.00 (A), 373.00 (B and C) or 293.00 (D) for workers hired after 31 December 2026 who were not employed as PC 124 manual workers in the 12 months before their first hiring by the employer, in the quarter of first hiring and the 4 following quarters. It does not apply to temporary-work agencies and is not collected for the apprentices the table names.","evidenceIds":["e7","e8","e9","e10","e11","e13","e15"]},{"text":"Reduced amount for workers under 25: EUR 444.00 (A), 433.00 (B and C) or 353.00 (D), only for workers hired up to 31 December 2026, in the quarter of hiring and the 7 following quarters.","evidenceIds":["e7","e8","e9","e12"]},{"text":"Employments with the DmfA characteristic 'type of apprenticeship contract' are left out of the flat-rate contribution (art. 3, first paragraph, of the agreement of 3 June 2004, as replaced by the agreement of 9 February 2006).","evidenceIds":["e1","e2"]},{"text":"Flexi-job workers: neither the flat-rate nor the percentage contributions are collected (RSZ table, which names the agreement of 16 July 2026; replaced by that of 15 October 2026, in force until 30 June 2027).","evidenceIds":["e6","e3","e4","e5"]}],"timing":[{"text":"The table is that of the first quarter of 2027.","evidenceIds":["e14"]}],"quantities":[{"text":"Full amounts EUR 644.00 (024), 633.00 (044 and 054) and 553.00 (026) a quarter.","evidenceIds":["e7","e8","e9"]}],"limitations":["The agreement that sets these amounts is not archived; they are known here only from the RSZ table.","The amounts from 1 April 2027 are unknown. The reduced amounts run on for workers who qualified, as far as the table says, for the 4 or 7 quarters after the quarter of hiring; whether their amount changes is unknown.","The amounts for the fourth quarter of 2026 are in lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d.","The categories are read from their letters and construction index codes; their activities are listed, not exhaustively, in art. 6 of agreement 134503/CO/124 (p-a47b22687a78f24f2fc904b6, p-7dd61f137c45625004635435, p-4d4d4aca91b26b8b74889527, p-be9067242cae9414e4c1d12f).","No royal decree making agreement 202768/CO/124 or 201194/CO/124 generally binding was found in the archive, so whether the flexi-job exception binds employers that are not members of a signatory organisation is not settled here.","Split on 25 December 2026 from lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45; this record states only the flat-rate amounts for the first quarter of 2027.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e14","e15"],"note":"First day of the quarter to which the table applies."},"applicationUntil":{"status":"KNOWN","value":"2027-04-01","evidenceIds":["e14"],"note":"Exclusive: the table covers only the first quarter of 2027. The next amounts are not known."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45","evidenceIds":["e14"],"note":"Successor for the flat-rate amounts for the first quarter of 2027."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### itc-royal-decree-annex-iiibis-income-2026 p-8663481c0926d7a1f5c35eba (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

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

### itc-royal-decree-annex-iiibis-income-2026 p-3c3723f0d83080f73482911a (cited by lk-686c4323-4652-483d-8367-9b17a6aac0be)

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

### overtime-withholding-royal-decree-2026-07-22 p-056780904c0878de4286d6ae (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 2. In artikel 954/2 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 16 september 2024, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "de in dit artikel bedoelde" vervangen door de woorden "de in deze paragraaf bedoelde";
b) in het tweede lid, inleidende zin, worden in de Franse tekst de woorden "ou incluent dans le contrat commercial" vervangen door de woorden "ou incluent des dispositions dans le contrat commercial", worden in de Franse tekst de woorden "les modalités d'application de la dispense de versement du précompte professionnel visée à l'alinéa 1er sont fixées et à la manière dont la preuve doit être apportée" vervangen door de woorden "les modalités d'application de la dispense de versement du précompte professionnel visée à l'alinéa 1er et la manière dont la preuve doit être apportée" en worden in de Franse tekst de woorden "Cet accord comporte" vervangen door de woorden "Ce contrat comporte";
c) in het tweede lid, eerste streepje, wordt in de Franse tekst de woorden "dans lequel il est confirmé" vervangen door de woorden "dans laquelle il est confirmé";
d) in het derde lid, worden in de Franse tekst de woorden "les dispositions du cadre procédural visé à l'alinéa 2 qui sont inclus dans le contrat visé à l'alinéa 2" vervangen door de woorden "les dispositions du cadre procédural visé à l'alinéa 2 qui sont reprises dans le contrat visé à l'alinéa 2";
e) het artikel waarvan de bestaande tekst paragraaf 1 zal vormen, wordt aangevuld met een paragraaf 2, luidende:
" § 2. Een onderneming die erkend is voor uitzendarbeid, die één of meerdere uitzendkrachten ter beschikking stelt aan een in artikel 27513, § 1, enig lid, eerste streepje, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever, toont voor de prestatie die door deze uitzendkrachten wordt geleverd aan, dat zij het akkoord hebben verkregen van deze werkgever die de uitzendkrachten tewerkstelt om de in artikel 27513 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing toe te passen wanneer aan de in deze paragraaf bedoelde voorwaarden wordt voldaan.
De in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid en de in artikel 27513, § 1, enig lid, eerste streepje, van hetzelfde Wetboek bedoelde werkgever die de uitzendkracht van deze voormelde onderneming tewerkstelt, sluiten op schriftelijke wijze een overeenkomst, of nemen bepalingen op in de commerciële overeenkomst die beide partijen met elkaar sluiten, waarin het procedureel kader wordt vastgelegd dat voorziet op welke wijze de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt toegepast en op welke wijze het bewijs wordt geleverd dat aan alle toepassingsvoorwaarden van deze vrijstelling wordt voldaan. Deze overeenkomst omvat ten minste de volgende bepalingen:
- er wordt overeengekomen dat de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel kan toepassen voor zover het prestaties betreft waarvoor de in het eerste lid bedoelde werkgever die de uitzendkracht tewerkstelt, na de uitvoering van de prestatie, een verklaring heeft opgemaakt waaruit ondubbelzinnig blijkt dat de uitzendkracht voor die prestatie daadwerkelijk als gelegenheidsarbeider in de fruit- of groenteteelt werd tewerkgesteld en waarin wordt bevestigd dat deze werkgever in de mogelijkheid is om het bewijs daarvan te leveren;
- de wijze wordt vastgelegd waarop de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid schriftelijk en ondubbelzinnig aan de fiscale administratie het bestaan en het tijdstip kan aantonen van de in het eerste streepje bedoelde verklaring;
- er wordt overeengekomen dat de medewerking wordt gegarandeerd door de in het eerste lid bedoelde werkgever aan de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor het leveren van het bewijs, in het bijzonder in het geval dat de fiscale administratie aan de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid vraagt het bewijs te leveren dat de uitzendkracht daadwerkelijk werd tewerkgesteld voor de in het eerste lid bedoelde prestatie als gelegenheidsarbeider in de fruit- of groenteteelt;
- de aansprakelijkheid wordt vastgelegd van de in het eerste lid bedoelde werkgever die de uitzendkracht tewerkstelt ten aanzien van de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor de schade die wordt geleden door deze voormelde onderneming in het geval de voormelde werkgever foutief heeft verklaard dat de uitzendkracht werd tewerkgesteld zoals bedoeld in het eerste streepje.
Indien de administratie vaststelt dat de bepalingen van het in het tweede lid bedoelde procedurele kader die in de tweede lid bedoelde overeenkomst zijn opgenomen, niet daadwerkelijk worden toegepast, wordt het in het eerste lid bedoelde akkoord geacht niet te zijn verkregen.
In afwijking van het eerste lid kan de onderneming die erkend is voor uitzendarbeid voor de prestaties die tussen 1 januari 2026 en 31 oktober 2026 worden geleverd, het akkoord retroactief verkrijgen tot uiterlijk 31 oktober 2026.".
```

### overtime-withholding-royal-decree-2026-07-22 p-04d36f9705bd1ab1fca0244d (cited by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 3. In de bijlage IIIbis van hetzelfde besluit, vervangen bij het koninklijk besluit van 31 juli 2009 en laatstelijk gewijzigd bij het koninklijk besluit van 20 december 2024, worden de volgende wijzigingen aangebracht:
a) in de code 44 worden de woorden "eerste 130 uren" vervangen door "eerste 180 uren";
b) in de code 45 worden de woorden "eerste 130 uren" vervangen door "eerste 180 uren";
c) de code 51 wordt opgeheven;
d) de code 52 wordt opgeheven;
e) in de code 55 worden de woorden "Art. 2751, vierde lid, tweede streepje, en negende lid, WIB 92" vervangen door de woorden "Art. 2751, vierde lid, tweede streepje, en achtste lid, WIB 92";
f) de code 58 wordt opgeheven;
g) de code 59 wordt opgeheven;
h) de code 76 wordt ingetrokken;
i) tussen de code 77 en de code 80 wordt een code 78 ingevoegd, luidende:
"78 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)";
j) in de code 82 worden de woorden "Art. 2751, vierde lid, eerste streepje en achtste lid, tweede streepje, WIB 92" vervangen door de woorden "Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92" en wordt het woord "spoorwerkwerken" vervangen door het woord "spoorwegwerken";
k) in de code 83 worden de woorden "Art. 2751, vierde lid, tweede streepje en achtste lid, tweede streepje, WIB 92" vervangen door de woorden "Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92" en wordt het woord "spoorwerkwerken" vervangen door het woord "spoorwegwerken";
l) de "bijzondere regels met betrekking tot de toepassing van de codes voor overwerk" worden vervangen als volgt:
"Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', of '55'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '51' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '51' van rechtswege omgezet in code `44'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '52' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '52' van rechtswege omgezet in code `45'.
```

### overtime-withholding-royal-decree-2026-07-22 p-44c09e65fd94fa4aac29182f (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever één of meerdere in artikel 952, § 3, bedoelde aangiften heeft overgelegd met vermelding van de codes `44' of '55' die betrekking hebben op het overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt het bedrag van de vrijstelling evenals het bedrag van de belastbare grondslag waarop die vrijstelling betrekking heeft, dat verbonden is met de eerste 180 gepresteerde overuren, van rechtswege geacht te zijn aangegeven met een aangifte waarop code `44' wordt vermeld.".
```

### personal-income-tax-reform-act-2026-07-15 p-d8667bfabf2ab633b8052b27 (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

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

### personal-income-tax-reform-act-2026-07-15 p-6e409bb31c9deec5af3084c8 (cited by lk-686c4323-4652-483d-8367-9b17a6aac0be)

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

### personal-income-tax-reform-act-2026-07-15 p-37e6893031054149d376ced9 (cited by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 49. Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.
TITEL 8. - BEZOLDIGINGEN VAN JONGE SPORTERS
```

### circular-2026-c-40-overtime-road-rail-works p-54a4292a98469e7f1caf0de4 (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
6. Uitzendarbeid
49. De verduidelijkingen die voor uitzendarbeid opgenomen zijn in de randnrs 27 en 28 van deze circulaire gelden ook wanneer de werkgever op het vlak van de vrijstelling van doorstorting van bedrijfsvoorheffing kiest voor de toepassing van het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken.
```

### circular-2026-c-40-overtime-road-rail-works p-622059d831de21185a08567e (cited by lk-686c4323-4652-483d-8367-9b17a6aac0be)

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

### circular-2026-c-40-overtime-road-rail-works p-c35789d6576604266c7d7b47 (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
III. Inwerkingtreding
57. Deze wijzigingen treden in werking op 01.06.2024 en zijn van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd (19).
(19) Art. 67, W 12.05.2024 en art. 4, derde lid, KB 20.12.2024.
```

### circular-2026-c-40-overtime-road-rail-works p-6020d3f6273baf0bde43375b (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
2. Werkgever die hoofdzakelijk wegenwerken of spoorwegwerken uitvoert
37. De werkgever moet hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren.
38. Noch de regelgeving noch de voorbereidende werken verduidelijken hoe het begrip 'hoofdzakelijk' in deze voorwaarde moet worden beoordeeld. Bijgevolg is dit een feitenkwestie waarbij de werkgever moet aantonen dat deze voorwaarde vervuld is, bijvoorbeeld aan de hand van het aandeel van de wegen- en spoorwegwerken in de omzet of in het totaal aantal door de werknemers gepresteerde uren.
```

### circular-2026-c-40-overtime-road-rail-works p-71d51ec4984d0c1bd8aae3db (cited by lk-686c4323-4652-483d-8367-9b17a6aac0be)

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

### circular-2026-c-40-overtime-road-rail-works p-d96ed5a6fd1e310303291a05 (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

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

### overtime-withholding-royal-decree-2026-07-22 p-4db185bab5149d44f46b82c4 (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 4. In de bijlage IIIter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 20 december 2024, worden de volgende wijzigingen aangebracht:
a) het punt XII wordt ingetrokken;
b) het punt XII wordt hersteld als volgt:
"XII. De in artikel 952, § 1, derde lid, 13°, bedoelde schuldenaars:
Deze schuldenaars moeten de volgende documenten ter beschikking houden van de administratie:
1° documenten die aantonen dat ofwel:
- de werkgever ressorteert onder het paritair comité voor het tuinbouwbedrijf en zich in hoofdzaak bezighoudt met fruitteelt of groenteteelt;
- de werkgever erkend is voor uitzendarbeid en overeenkomstig artikel 954/2, § 2, een akkoord heeft gesloten met elke in het eerste streepje bedoelde werkgever waarbij de uitzendkrachten als gelegenheidsarbeider in de fruit- of groenteteelt zijn tewerkgesteld;
2° een nominatieve lijst met daarin per maand voor elke gelegenheidsarbeider:
- de volledige identiteit van de gelegenheidsarbeider alsmede, naar gelang het geval, zijn nationaal nummer of bis-identificatienummer toegekend door de Kruispuntbank van de sociale zekerheid;
- het bedrag van de aan de gelegenheidsarbeider betaalde of toegekende bruto belastbare bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- het totaal aantal uren gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt waarvoor in de betrokken maand voor het eerst bezoldigingen worden betaald of toegekend;
- indien de gelegenheidsarbeider een uitzendkracht is, de naam van elke werkgever waarbij de prestaties als gelegenheidsarbeider in de fruit- of groenteteelt werd geleverd.".
```

### overtime-withholding-royal-decree-2026-07-22 p-f8057eeefdf33518ea44b49c (cited by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 5. Dit besluit treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad en is van toepassing op de bezoldigingen die vanaf 1 januari 2026 worden betaald of toegekend.
```

### overtime-withholding-royal-decree-2026-07-22 p-d4e1fb73e1584bd41554b6e5 (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 6. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### itc-royal-decree-annex-iiibis-income-2026 p-04f192827b5759a767bad39a (cited by lk-686c4323-4652-483d-8367-9b17a6aac0be)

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

### personal-income-tax-reform-act-2026-07-15 p-7a782c83d8bbe0f03aaf18e5 (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 50. In artikel 171, 4°, j), van hetzelfde Wetboek, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de programmawet van 27 december 2021, worden de woorden "16 jaar" vervangen door de woorden "15 jaar".
```

### income-tax-code-art-275-5-income-2027 p-260e749426cb893288df202a (context by lk-6b67c2de-1de1-4267-b035-744c7577f464)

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

### income-tax-code-art-275-5-income-2027 p-42491392f68060728172f5e4 (cited by lk-6b67c2de-1de1-4267-b035-744c7577f464; excerpt; retrieve the complete passage with source.passages)

```text
[... 594 characters before]
 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (basisbedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (basisbedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief geprestee
[... 1492 characters]
ij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 % van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### income-tax-code-art-275-5-income-2027 p-05c5ecaf689b1bf8e6a66cf4 (context by lk-6b67c2de-1de1-4267-b035-744c7577f464)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### programme-act-2026-05-30-justel p-d84001388ad2d9bd15290314 (context by lk-6b67c2de-1de1-4267-b035-744c7577f464)

```text
Artikel 13, 14, 1°, 15, 4°, en 16 treden in werking op de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op vanaf diezelfde datum toegekende of betaalbaar gestelde dividenden.
Voor dividenden zoals bedoeld in artikel 171, 3° septies, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 171, 3° septies, a), derde streepje, van hetzelfde Wetboek van toepassing.
Voor dividenden zoals bedoeld in artikel 269, § 1, 8°, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 269, § 1, 8°, a), derde streepje, van hetzelfde Wetboek, van toepassing.
Afdeling 3. - Vrijstelling doorstorting bedrijfsvoorheffing
```

### programme-act-2026-05-30-justel p-6e7ef91816540a1536bef8d5 (cited by lk-6b67c2de-1de1-4267-b035-744c7577f464)

```text
Art. 19. In titel VI, hoofdstuk I, afdeling 4, onderafdeling 3, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 2750/2 ingevoegd, luidende:
"Art. 2750/2. De correctiefactor die in rekening moet worden gebracht bij de bepaling van het in dit hoofdstuk vastgestelde bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden doorgestort, bedraagt voor de berekening van deze van doorstorting vrijgestelde bedrijfsvoorheffing die wordt ingehouden op de bezoldigingen die worden betaald of toegekend:
- tussen 1 januari 2027 en 31 december 2027: 97 pct.;
- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;
- vanaf 1 januari 2029: 95,9 pct.
De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen in functie van de evolutie van de niet doorgestorte bedragen in de Schatkist ten opzichte van het kalenderjaar 2026.
De Koning kan de wijze bepalen waarop de werkgevers die een in dit hoofdstuk bedoelde vrijstelling vragen waarop de in dit artikel bedoelde correctiefactor van toepassing is, het bewijs leveren dat de correctiefactor correct in rekening werd gebracht op het bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden gestort.".
```

### programme-act-2026-05-30-justel p-7629edeb2b331e62b24af4f8 (context by lk-6b67c2de-1de1-4267-b035-744c7577f464)

```text
Art. 20. Artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, en laatstelijk gewijzigd bij de wet van 18 juli 2025, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### income-tax-code-art-275-5-income-2027 p-02caee5fd1a4a2f5bfa30278 (cited by lk-6b67c2de-1de1-4267-b035-744c7577f464, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 2755, § 1, tiende lid (ingevoegd), § 2, negende lid (ingevoegd), § 3, vierde lid (ingevoegd), § 4, negende lid (ingevoegd), en § 5, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 24 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
```

### income-tax-code-art-275-5-income-2027 p-e708ee3c0dc9ad5bb8633cef (context by lk-6b67c2de-1de1-4267-b035-744c7577f464, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4; excerpt; retrieve the complete passage with source.passages)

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

### inasti-withholding-fr p-c5e4c61d79903ff517799f08 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
De quelles activités s’agit-il ?
L'obligation de retenue dans le statut social des travailleurs indépendants s'applique dans les secteurs de la construction et du nettoyage ("travaux immobiliers"). Pour des raisons pratiques, une liste, non exhaustive, reprenant 28 activités tombant dans le champ d'application de l'article 30bis, §1, 1°, a) de la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs, a été établie.
Il s'agit des mêmes activités que celles qui tombent dans le champ d'application de l'obligation d'enregistrement des associés actifs et des aidants à la Banque-Carrefour des entreprises.
Consultez la liste des activités qui entrent dans le champ d’application
```

### inasti-withholding-fr p-4e23bfd63f92386f806b21ce (cited by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Qu'entend-on par dettes sociales dans le cadre de l'obligation de retenue dans le statut social des travailleurs indépendants ?
Sont considérées comme des dettes sociales pour l'application de l'obligation de retenue dans le statut social des travailleurs indépendants :
Les cotisations sociales exigibles en tant qu’indépendant (principal et accessoires) ainsi que les amendes administratives pour non-respect de l’obligation d’inscription des associés actifs et des aidants à la BCE et du non-respect de l’obligation de retenue. Les amendes administratives pour affiliation tardive et fictive et les frais éventuellement exposés seront repris dans une phase ultérieure.
Les montants dus en qualité de responsable solidaire (les personnes morales sont solidairement tenues avec leurs associés ou mandataires au paiement des cotisations et des amendes administratives dont ces derniers sont redevables; il en est de même de l'indépendant, en ce qui concerne les cotisations et amendes administratives dues par l'aidant).
La cotisation annuelle forfaitaire ainsi que les accessoires dont la société est redevable.
Ne sont pas considérées comme des dettes sociales pour l'application de l'obligation de retenue dans le statut social des travailleurs indépendants :
Les montants visés ci-dessus, dans la mesure où la somme de ces montants ne dépasse pas un seuil indexé chaque année (fixé à 2.647,00 euros pour l'année de référence 2026). L’introduction de l’obligation de retenue se fera par étapes en fonction du montant de la dette sociale agrégée en commençant par les dettes sociales agrégées les plus élevées.
Les montants visés ci-dessus, dans la mesure où le délai de paiement n'est pas encore arrivé à échéance.
Les montants visés ci-dessus, dans la mesure où ces montants font l'objet d'un plan d'apurement dûment respecté auprès de la caisse d'assurances sociales ou auprès de l'huissier de justice.
Attention ! Les dettes sociales restent en principe dues et exigibles par votre caisse d’assurances sociales pour autant que leur échéance soit dépassée, même si ces dettes ne sont pas prises en compte dans le cadre de l’obligation de retenue dans le statut social des indépendants.
```

### inasti-withholding-fr p-40ecd8888463131791df2e9e (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Je suis donneur d'ordre
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-80441ba2c5f1825b1d9f9567 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Uitbreidingstraat 66 - 2600 Berchem
03 203 44 00
Kleinhoefstraat 6 - 2440 Geel
014 63 95 70
Vacatures
Bedrijven controleren
Modeldocumenten
Ik heb een vraag
Evenementen
Opleidingen & Infosessies
Bouwnieuws
Contact
Lid worden
Home » Nieuws » Geen categorie » Uitbreiding van de inhoudingsplicht voor sociale schulden naar zelfstandige aannemers en onderaannemers vanaf 30 oktober 2026
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-5b021e0f261028693e46417c (cited by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Uitbreiding van de inhoudingsplicht voor sociale schulden naar zelfstandige aannemers en onderaannemers vanaf 30 oktober 2026
30 oktober 2026
OPGELET: vanaf 30 oktober 2026 dient u bij werken in onroerende staat voor iedere betaling ook te controleren of uw aannemer of onderaannemer onderworpen is aan een inhoudingsplicht wegens sociale schulden binnen het zelfstandigenstatuut. Gelet op het groot aantal zelfstandigen dat actief is in de bouw en aanverwante sectoren is de impact niet klein. Zeker zelfstandigen zonder personeel die samenwerken hebben niet de gewoonte om hun medecontractant te controleren op sociale schulden.
Wat verandert er?
Tot en met 29 oktober 2026 controleerde u bij de betrokken werken op een inhoudingsplicht wegens RSZ- en fiscale schulden. Vanaf vandaag, 30 oktober 2026, komt daar een bijkomend RSVZ-luik bij: ook sociale schulden binnen het zelfstandigenstatuut kunnen aanleiding geven tot een verplichte inhouding. Voor deze nieuwe RSVZ-inhoudingsplicht geldt in 2026 een schuldendrempel van 2.647 euro. Alleen wanneer de in aanmerking genomen sociale schulden samen hoger zijn dan dat bedrag, kan een inhoudingsplicht ontstaan. U hoeft die schulden niet zelf te berekenen: controleer voor iedere betaling via Check Inhoudingsplicht of u een bedrag moet inhouden en doorstorten aan het RSVZ.
Naast achterstallige sociale bijdragen kunnen onder meer de jaarlijkse vennootschapsbijdrage en bepaalde administratieve geldboeten meetellen. Ook aannemersvennootschappen kunnen onder de regeling vallen, onder meer wegens bijdragen waarvoor zij hoofdelijk gehouden zijn voor hun vennoten of mandatarissen. Een vennootschap kan dus inhoudingsplichtig worden door de schulden van haar zaakvoerder.
Voor wie geldt de verplichting?
De verplichting geldt voor professionele opdrachtgevers, aannemers en onderaannemers die werken in onroerende staat laten uitvoeren. Het gaat onder meer om bouw-, verbouwings-, herstellings-, installatie- en bepaalde schoonmaakwerken. Zowel eenmanszaken als
vennootschappen kunnen onder de nieuwe inhoudingsplicht vallen. Particulieren die uitsluitend voor privédoeleinden werken laten uitvoeren, zijn evenwel uitgesloten.
U controleert telkens uw rechtstreekse medecontractant. Bijvoorbeeld:
Uw bouwbedrijf schakelt een zelfstandige stukadoor zonder personeel in: u controleert hem voor betaling.
Een transportbedrijf laat zijn kantoor verbouwen: ook deze opdrachtgever moet zijn aannemer controleren. De aard van de werken is immers bepalend, niet de sector van de opdrachtgever.
Uw onderaannemer besteedt zelf werken uit: hij moet op zijn beurt de onderaannemer controleren aan wie hij betaalt.
Wat moet u doen?
Controleer voor iedere betaling, ook bij deelfacturen, het ondernemingsnummer van uw aannemer of onderaannemer via Check Inhoudingsplicht. Een controle enkel bij de aanvang van de samenwerking volstaat niet.
Controleer de beslissingen voor fiscale schulden, RSZ-schulden en schulden binnen het zelfstandigenstatuut (RSVZ).
Indien de toepassing een inhoudingsplicht voor schulden binnen het zelfstandigenstatuut aangeeft, dient u 15% van het verschuldigde bedrag exclusief btw in te houden en door te storten aan het RSVZ, volgens de betalingsinstructies van de toepassing. De gezamenlijke inhoudingen voor RSVZ-, RSZ- en fiscale schulden bedragen maximaal 50% van het bedrag exclusief btw.
Bewaar het controleresultaat bij uw factuur en het betalingsbewijs.
Wat zijn de gevolgen bij niet-naleving?
Indien u een verplichte RSVZ-inhouding niet toepast, riskeert uw onderneming een administratieve geldboete van 15% van het totale factuurbedrag, met een maximum van 10.578,23 euro in 2026. Die boete kan er bovendien toe leiden dat uw eigen onderneming in het rood verschijnt in de Check Inhoudingsplicht.
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-c3d029fc6cad0cc67570d7b6 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Wenst u bijkomende toelichting of hebt u nog vragen?
Neem in dat geval gerust contact op met Anne-Catherine Deignan (EmBiss) via annecatherine.deignan@embiss.be of via 0470 95 15 76.
EmBiss is de gezamenlijke vennootschap van Embuild Antwerpen en ORBISS sociaal secretariaat en biedt aanvullende, gespecialiseerde juridische en soft HR-begeleiding op maat. U kan er o.a. terecht voor dossiers met betrekking tot inhoudingsplicht en risico’s bij werken met onderaannemers.
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen,
Pagina 13 van 38 Copyright Belgisch S taatsblad 09-06-2026
beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit
artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en
onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte
van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare
gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel
te vatten.
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
```

### inasti-withholding-fr p-69dc0b3e271b7290618c9d68 (cited by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Service en ligne Check obligation de retenue
Avant chaque paiement d'une facture émise pour des travaux dans les secteurs concernés, vous devez vérifier si une retenue sur facture doit être effectuée.
Cette vérification peut se faire via www.checkobligationderetenue.be. Il vous suffit d'indiquer le numéro d’entreprise de l’entrepreneur (n° BCE) ou l’identifiant de l’entreprise étrangère et vous obtenez immédiatement le résultat.
Votre entrepreneur ou sous-traitant a des dettes sociales dans le statut social des travailleurs indépendants ? L’entreprise est signalée par un statut rouge dans la case « sécurité sociale » et vous devez peut-être retenir 15% du montant dont vous lui êtes redevable et les reverser à l'Institut national d'assurances sociales pour travailleurs indépendants.
Attention ! Le service en ligne indiquera quel pourcentage de la facture doit être retenu. Aucun statut distinct n’a été prévu pour l’obligation de retenue dans le statut social des travailleurs indépendants.
Plusieurs scénarios sont possibles :
Retenue de 35% :
Il existe uniquement une obligation de retenue pour des dettes sociales auprès de l’ONSS et/ou l’Office Patronal d’Organisation et de Contrôle des régimes de sécurité d’existence (OPOC) et/ou le Fonds de Sécurité d’Existence du Gardiennage (FSEG).
Retenue de 15% :
Il existe uniquement une obligation de retenue pour des dettes sociales dans le cadre du statut social des travailleurs indépendants.
Retenue de 50% :
Il y a une obligation de retenue pour des dettes sociales auprès des Fonds (OPOC, FSEG) et/ou de l’ONSS (35%) et en même temps une retenue pour des dettes sociales dans le cadre du statut social des travailleurs indépendants (15%). Ce scénario implique qu’il n’y a pas de dettes fiscales.
Le montant total des retenues sur la facture (tous régimes confondus) ne peut dès lors jamais excéder 50 % du montant total de la facture (hors TVA).
Attention ! Une entreprise ne sera pas désignée comme débitrice de dettes sociales dans le statut social des travailleurs indépendants si elle est déjà désignée comme débitrice de dettes sociales auprès de l'ONSS et de dettes fiscales auprès du SPF Finances.
Lorsque vous devez effectuer une retenue, le service en ligne Check obligation de retenue vous permet de préparer le versement du montant de la retenue sur facture à effectuer pour le compte d'un cocontractant et vous fournit la communication structurée qui doit être reprise lors dudit versement.
Une décision indiquant qu’une retenue sur facture est obligatoire (« statut rouge ») n’est valable qu’au moment de la consultation et est actualisée à chaque consultation.
Une décision indiquant qu’aucune retenue sur facture n’est obligatoire (« statut vert ») ou que l’entreprise ne relève pas du champ d’application («statut gris ») est toujours assortie d’une date de validité expirant lors de la prochaine mise à jour mensuelle (chaque vendredi qui suit le dernier jeudi du mois).
Attention ! Si l’obligation de retenue prend fin en cours de mois, la décision est adaptée sans délai.
```

### inasti-withholding-fr p-76fa335e298d15b4d7d190f3 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Service web Obligation de retenue
Un service web sécurisé a également été développé pour vous permettre de vérifier les décisions d'application de retenue pour des dettes sociales pour une liste d'entreprises. Ce service web Billretainment vous permet également de préparer les paiements lorsque la retenue sur facture s'applique.
Plus d'informations ?
Envoyez un mail à mailbox-ecl-ori@rsvz-inasti.fgov.be.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-7de305a5-c478-4dbd-bc93-071a8e083578)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Inhoudstafel
```

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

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

### interprofessional-agreement-2023-2024-act-2023-07-31 p-287dc36de1a066891c939948 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
§ 2. Wanneer de belastingplichtige bijkomende vrijwillige overuren heeft gepresteerd:
1° in 2023 en niet alle bezoldigingen voor die in 2023 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2023 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
2° in 2024 en niet alle bezoldigingen voor die in 2024 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2024 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
3° in 2025 en niet alle bezoldigingen voor die in 2025 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2025 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend.
Wanneer in een belastbaar tijdperk bezoldigingen worden betaald of toegekend voor meer dan het aantal voor dat belastbare tijdperk vrijstelbare bijkomende vrijwillige overuren, wordt de vrijstelling verhoudingsgewijs aangerekend op de bezoldigingen voor de respectievelijk in 2023, 2024 of 2025, gepresteerde bijkomende vrijwillige overuren.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-164afd79d7277336e2973557 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
§ 3. De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992 en de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-a371fb6c2402026b724af2f5 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
§ 4. De in paragraaf 1 bedoelde bezoldigingen worden vermeld op de berekeningsnota die gevoegd is bij het aanslagbiljet inzake personenbelasting van de genieter.
```

### various-fiscal-provisions-act-2026-02-10 p-9538f5ae2620ff4d1798990a (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 53. In artikel 2 van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, gewijzigd bij de programmawet van 18 juli 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden de woorden "en in de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", in de periode van 1 januari 2025 tot en met 31 december 2025 en in de periode van 1 januari 2026 tot en met 31 maart 2026";
2° in paragraaf 2 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026";
3° in paragraaf 3 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026".
```

### various-fiscal-provisions-act-2026-02-10 p-ce8b9af85c8cd411f28dd9ee (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 54. Artikel 9, § 1, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 18 juli 2025, wordt aangevuld met een bepaling onder 4°, luidende:
"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd."
```

### various-fiscal-provisions-act-2026-02-10 p-6b41d99aff1ab9f8a49869ef (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 55. De artikelen 53 en 54 hebben uitwerking met ingang van 1 januari 2026.
TITEL 9. - AUTOFISCALITEIT
```

### programme-act-2026 p-7db90b6cf7cf296e77c7f072 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 32. Artikel 27512, § 5, van hetzelfde Wetboek, ingevoegd bij de wet van 20 december 2020, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat, op grond van het eerste lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-6ddb6a41b98cf86ba71cdfda (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 33. Deze afdeling treedt in werking op 1 januari 2027.
Afdeling 4. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegen en nachtarbeid
```

### programme-act-2026 p-c413117258a104c27d2b409b (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 34. In artikel 2755 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigen aangebracht:
1° paragraaf 1, zevende lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.";
2° in paragraaf 2, tweede lid, worden de woorden "prestaties verrichten tussen 20 uur en 6 uur" vervangen door de woorden "nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971";
3° paragraaf 2, zesde lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.".
```

### programme-act-2026 p-f77dbd677a25736631d407d1 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 19. In titel VI, hoofdstuk I, afdeling 4, onderafdeling 3, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 2750/2 ingevoegd, luidende:
"Art. 2750/2. De correctiefactor die in rekening moet worden gebracht bij de bepaling van het in dit hoofdstuk vastgestelde bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden doorgestort, bedraagt voor de berekening van deze van doorstorting vrijgestelde bedrijfsvoorheffing die wordt ingehouden op de bezoldigingen die worden betaald of toegekend:
- tussen 1 januari 2027 en 31 december 2027: 97 pct.;
- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;
- vanaf 1 januari 2029: 95,9 pct.
De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen in functie van de evolutie van de niet doorgestorte bedragen in de Schatkist ten opzichte van het kalenderjaar 2026.
De Koning kan de wijze bepalen waarop de werkgevers die een in dit hoofdstuk bedoelde vrijstelling vragen waarop de in dit artikel bedoelde correctiefactor van toepassing is, het bewijs leveren dat de correctiefactor correct in rekening werd gebracht op het bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden gestort.".
```

### programme-act-2026 p-12bd71bb5e282e08996dcfb9 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 20. Artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, en laatstelijk gewijzigd bij de wet van 18 juli 2025, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-dd0dc6844b499ac3b1b91071 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 21. Artikel 2752, § 2, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de wet van 28 maart 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van het eerste lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### employment-contracts-act-1978 p-ea7c083b2db29a66dfed7fe5 (context by lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 39bis. <W 1985-01-22/30, art. 60, 009> � 1. De werkgever kan de bij artikel 39, � 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
� 2. De opzeggingsvergoeding die in maandtermijnen wordt betaald, is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen volgens dezelfde modaliteiten als die welke van toepassing waren op het loon van de werknemer wiens overeenkomst een einde heeft genomen.
```

### employment-contracts-act-1978 p-20783b362f9a378287671cab (cited by lk-92a95cf9-b547-4644-a79b-cd465c07e596)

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

### employment-contracts-act-1978 p-d4d34dbfd942098e8af3e421 (context by lk-92a95cf9-b547-4644-a79b-cd465c07e596)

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

### employment-contracts-act-1978 p-ddc45b91d0859e2734a95fd5 (context by lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978 p-64839e5c2bc0c718cd0ff6dd (cited by lk-92a95cf9-b547-4644-a79b-cd465c07e596)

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

### employment-contracts-act-1978 p-07f0e0b3e3757836f9cc3007 (context by lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### welfare-act-1996 p-e8f95c7194d40eae7e49cb27 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 30.[1 ...]1
----------
(1)<Opgeheven bij W 2009-05-06/03, art. 52, 019; Inwerkingtreding : 29-05-2009>
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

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

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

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

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-9961669c-8a82-4e68-95fb-433361188495)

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

### programme-act-2026 p-73f552ae7e0c95023b28fbf8 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Artikel 13, 14, 1°, 15, 4°, en 16 treden in werking op de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op vanaf diezelfde datum toegekende of betaalbaar gestelde dividenden.
Voor dividenden zoals bedoeld in artikel 171, 3° septies, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 171, 3° septies, a), derde streepje, van hetzelfde Wetboek van toepassing.
Voor dividenden zoals bedoeld in artikel 269, § 1, 8°, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 269, § 1, 8°, a), derde streepje, van hetzelfde Wetboek, van toepassing.
Afdeling 3. - Vrijstelling doorstorting bedrijfsvoorheffing
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-160e4420d8f4ab4e68a49326 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Tekst
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-d0d0aaaf4afae404c69d6a0b (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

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

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-cecef2ba15bc42409d3b7211 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend.
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-2f6bf02d128c6d1fbd1d1c1d (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 3. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### flexi-job-scope-amendment-royal-decree-2026-11-29 p-4ac721a6b60ebbfff5bf8fa4 (context by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Tekst
```

### flexi-job-scope-amendment-royal-decree-2026-11-29 p-1bd715d5b2304011c02794fe (cited by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Artikel 1. Artikel 1 van het koninklijk besluit van 30 augustus 2026 tot uitvoering van artikel 2, §§ 1 tot en met 4, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, met betrekking tot het toepassingsgebied van de flexi-jobs, wordt aangevuld met de bepaling onder 6°, luidende:
"6° het paritair comité voor de schoonmaak (PC 121) met uitzondering van gepensioneerden als bedoeld in artikel 3, 7°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken;".
```

### flexi-job-scope-amendment-royal-decree-2026-11-29 p-392a583df0eace765e5fdd96 (cited by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2027.
```

### flexi-job-scope-amendment-royal-decree-2026-11-29 p-ac1ff9d36d9eb4e73aeed6b8 (context by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Art. 3. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### news-pc121-flexi-exclusion-2026-10-02 p-606a6ec3218f468a22a59a90 (cited by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Uitsluiting paritair comité voor de schoonmaak uit het toepassingsgebied van de flexi-jobs
2 oktober 2026
De ministerraad keurt op voorstel van minister van Werk David Clarinval en minister van Sociale Zaken Frank Vandenbroucke een ontwerp van koninklijk besluit goed tot uitsluiting van het paritair comité voor de schoonmaak uit het toepassingsgebied van de flexi-jobs.
De wet van 28 juni 2026 houdende diverse bepalingen inzake flexi-jobs heeft het toepassingsgebied van de flexi-jobs uitgebreid naar alle publieke en private sectoren. Het blijft echter mogelijk voor sectoren om een gehele of gedeeltelijke uitsluiting uit het toepassingsgebied te vragen.
Het ontwerp van koninklijk besluit beoogt het paritair comité voor de schoonmaak (PC 121) uit te sluiten uit het toepassingsgebied van de flexi-jobs, behalve voor wat de gepensioneerden betreft die in deze sector een flexi-job uitoefenen. Het PC 121 heeft hieromtrent een collectieve arbeidsovereenkomst gesloten en de vraag tot gedeeltelijke uitsluiting gesteld.
Het ontwerp wordt ter advies voorgelegd aan de Raad van State.
Ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 30 augustus 2026 tot uitvoering van artikel 2, §§ 1 tot en met 4, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, met betrekking tot het toepassingsgebied van de flexi-jobs
Gepubliceerd door FOD Kanselarij van de Eerste Minister - algemene directie Externe Communicatie
```

### liantis-flexi-job-sector-exclusions p-a64cb4ac99c9a9123b0b9c69 (context by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Meest gezocht
hervorming vennootschapsrecht
Klantenadviseur
mobiliteitsbudget
ondernemingsnummer aanvragen
zaak starten
My Liantis
Kruimelpad
/
Nieuws /
Wachten op nieuwe sectoren die flexi-jobs uitsluiten
```

### liantis-flexi-job-sector-exclusions p-deb2cae32b43a721a85a259f (cited by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Wachten op nieuwe sectoren die flexi-jobs uitsluiten
Sinds 1 juli 2026 zijn flexi-jobs mogelijk in alle sectoren. Sectoren kunnen het gebruik van flexi-jobs uitsluiten of beperken. Dit gebeurt jaarlijks op 1 januari via een koninklijk besluit.
2 minuten leestijd 02 oktober 2026
Nadat sectoren hierover een sectorale cao sloten, moeten deze volledige of gedeeltelijke uitsluitingen worden vastgesteld bij koninklijk besluit. Het koninklijk besluit dat de nieuwe uitsluitingen vanaf 1 oktober 2026 bevat, doorloopt momenteel nog het wetgevend proces.
Op basis van de informatie waarover we vandaag beschikken, zou het koninklijk besluit vermelden dat flexi-jobs in de schoonmaaksector (PC 121) enkel nog mogelijk zijn voor gepensioneerden. Zolang het koninklijk besluit niet gepubliceerd is, kan de RSZ de uitsluiting niet controleren.
Voorlopig zijn er geen andere sectoren bekend waarvoor dit koninklijk besluit een uitsluiting of beperking zou invoeren, ook al zijn er hierover in bepaalde sectoren al afspraken gemaakt in een sectoraal akkoord of cao. Hoewel de RSZ deze uitsluiting of beperking niet kan controleren en flexi-jobs dus zal aanvaarden, moet je deze akkoorden of cao’s in principe wel naleven. De vraag is of de inspectie toezicht sociale wetten een werkgever zal sanctioneren als hij of zij flexi-jobwerknemers tewerkstelt als die uitsluiting enkel in een cao en niet expliciet in het KB is opgenomen.
Meer info over de tewerkstelling van flexi-jobs vind je hier.
```

### liantis-flexi-job-sector-exclusions p-c85733714548a265aab1e442 (context by lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8)

```text
Vragen?
Heb je hier vragen over? Aarzel dan niet om ons te contacteren.
```

### fps-employment-posting-sheet-pc124-en p-13aec82843a65aa2736c1e24 (context by lk-a5525523-667c-4dda-98e6-60a4a26ad6e3)

```text
Art. 9. The pay slip shall include the amount of the mobility allowance.
The employer is required to issue a written breakdown to the worker every month.
The breakdown shall include per day the actual number of kilometres travelled according to the
method of calculation applied by the employer in accordance with Article 3 of this collective labour
agreement and the amount granted. The detail shall be issued at the same time as the pay slip.
JC 124 26
Latest modification: 13/10/2026
The manual worker individually or the trade union delegation collectively may exempt the employer
from this obligation.
No changes shall be made to the existing provisions at company level relating to the method and
procedures for calculating the distance actually travelled.
Art.12. §1. This CLA comes into effect on 1 December 2019 and is concluded for an indefinite period.
Art.1 comes into effect on 1 January 2019.
```

### fps-employment-posting-sheet-pc124-en p-7a8c3d24f71275b4942f1c09 (cited by lk-a5525523-667c-4dda-98e6-60a4a26ad6e3)

```text
§3. By way of derogation from the first paragraph, the provisions of Articles 1 and 10 shall take effect
from January 1st, 2019 and shall be concluded for the same period of validity and subject to the same
conditions as those set out in §1.
4 Working hours
4.1 Working hours
Working hours on an annual basis: 38 hours.
* CLA of 22 December 2005 (78810) (R.D. 24/09/2006 – B.O.G. 15/12/2006)
This CLA comes into effect on 1 January 2006 for an indefinite period.
* CLA of 10 February 2022 (172954) (R.D. 08/01/2023- B.O.G. 30/03/2023), amended by CLA of 28 Oktober
2025 (196413) (he universal applicability of the CLA is requested)
This CLA comes into effect on 1 January 2023 and and ceases to be in force on 31 December 2026
* R.D. of 18 May 2022 setting the rest days granted to blue-collar workers employed by employers belonging to
the Joint Committee for Construction as a reduction in working hours (B.O.G. 13/06/2022)
4.2 Public Holidays
10 Public Holidays (R.D.18 April 1974 art.1) :
• New Year's Day (1/1)
• Easter Monday
• Labour Day (1/5)
• Ascension
• Whit Monday
```

### fps-employment-posting-sheet-pc124-en p-6c4483c7d8d619052c6b29d4 (cited by lk-a5525523-667c-4dda-98e6-60a4a26ad6e3)

```text
• National Holiday (21/7)
• Ascension (15/8)
• All Saints day (1/11)
• Armistice Day (11/11)
• Christmas (25/12)
Decision of 10/02/2022 concerning the replacement of public holidays in in period 2023-2026 (R.D.
01/04/2022- B.O.G. 02/05/2022)
Royal Decree amending Royal Decree of 1 April 2022 concerning the replacement of public holidays in in period
2023-2026 (R.D. 30/10/2025 -B.O.G. 10/11/2025)
More information on the site of the FPS ELSD:
JC 124 27
Latest modification: 13/10/2026
https://employment.belgium.be/en/themes/international/posting/working-conditions-be-respected-
case-posting-belgium/public-holidays
4.3 Legal Holidays
20 Legal Holidays (in five-day system):
The legal holidays which the worker is entitled to, shall be calculated annually as a function of the sum
of the number of worked days and equivalent days in the holiday service year.
More information on the site of the FPS ELSD:
https://employment.belgium.be/en/themes/international/posting/working-conditions-be-respected-
```

### fps-employment-posting-sheet-pc124-en p-f0e8a44a011b49a422cf011f (context by lk-a5525523-667c-4dda-98e6-60a4a26ad6e3)

```text
case-posting-belgium/minimum-paid
4.4 Working hours organization
CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)
amended by the CLA of 8 October 2009 (96322) (R.D.13/06/2010 - B.O.G.20/08/2010)
amended by the CLA of26 June 2023 (181723) (R.D. 25/12/2023 -B.O.G. 23/01/2024)
(Art. 54 is amended by CLA 96322 and CLA 181723)
4.4.1 General principles
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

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

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4; excerpt; retrieve the complete passage with source.passages)

```text
[... 515 characters before]
g te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief geprestee
[... 2991 characters after]
```

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### itc-royal-decree-art-95-2-income-2026 p-0657d7cfdcfc0b5e880833df (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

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

### itc-royal-decree-art-95-2-income-2026 p-e39b278de038908f1da27f48 (cited by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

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

### itc-royal-decree-art-95-2-income-2026 p-b76d7228b827c0f68b12b85e (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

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

### tax-financial-provisions-act-2022-11-20 p-5faa41b7d15c0bd78de7ff1e (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 49. In artikel 2752, § 4, laatstelijk gewijzigd bij de wet van 28 maart 2022, worden tussen het derde en het vierde lid, twee leden ingevoegd, luidende:
"Voor de vaststelling van de tijd die betrekking heeft op het zeevervoersgedeelte wordt enkel het gedeelte dat betrekking heeft op het vervoer op zee in aanmerking genomen. Het vervoer op rivieren of kanalen wordt niet als zeevervoer aangemerkt. Het vervoer op waterwegen van maritieme aard, wordt evenmin als zeevervoer aangemerkt, behalve indien het deel uitmaakt van een langer traject over zee.
Voor de toepassing van dit artikel moet onder zee, de zee worden begrepen die wordt begrensd door de laagwaterlijn van de kust van België als bedoeld in de wet van 6 oktober 1987 tot bepaling van de breedte van de territoriale zee van België evenals de basislijn van de territoriale zee van elke andere Staat, zoals bedoeld in het Verdrag van de Verenigde Naties inzake het recht van de zee.".
```

### tax-financial-provisions-act-2022-11-20 p-0aa0eaf49c8a3796dbdc04f4 (cited by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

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

### tax-financial-provisions-act-2022-11-20 p-039fb0b7577a7852610495b6 (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 51. In artikel 27512 van hetzelfde Wetboek, ingevoegd bij de wet van 20 december 2020 en gewijzigd bij de wetten van 27 juni 2021 en 21 januari 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, derde lid, worden de woorden "WIB 92" opgeheven;
2° paragraaf 3, tweede lid, wordt aangevuld met de zin "Opleidingen die geheel of gedeeltelijk worden gefinancierd via een door de overheid gesubsidieerd opleidingsverlof, komen niet in aanmerking.";
3° in paragraaf 4, derde lid, worden de woorden "de totale bezoldiging" vervangen door de woorden "de in deze paragraaf bedoelde belastbare bezoldigingen".
```

### economic-growth-social-cohesion-act-2018-03-26 p-25fe60fca0642f935065d107 (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 73. Artikel 72 treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad en is van toepassing op de vergoedingen die worden betaald of toegekend vanaf 1 januari 2018, met uitzondering van de vergoedingen tot volledig of gedeeltelijk herstel van een tijdelijke derving van winst of baten die reeds vóór 1 januari 2018 werden vastgesteld of vermoed en van de vergoedingen tot volledig of gedeeltelijk herstel van een tijdelijke derving van winst of baten die vanaf 1 januari 2018 werden vastgesteld of vermoed en verbonden zijn aan een belastbaar tijdperk dat vóór de datum van inwerkingtreding van het artikel wordt afgesloten.
HOOFDSTUK 7. - Vrijstelling van doorstorting van bedrijfsvoorheffing
```

### economic-growth-social-cohesion-act-2018-03-26 p-2a1735492197e926af86c112 (cited by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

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

### economic-growth-social-cohesion-act-2018-03-26 p-3e5318dd317914cb8317a67e (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 75. Dit hoofdstuk is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend.
HOOFDSTUK 8. - Financiële bepalingen
Afdeling 1. - Wijziging van het koninklijk besluit van 14 november 2008 tot uitvoering van de crisismaatregelen voorzien in de wet van 22 februari 1998 tot vaststelling van het organiek statuut van de Nationale Bank van België, voor wat betreft de oprichting van het Garantiefonds voor financiële diensten
```

### itc-royal-decree-art-95-2-historical p-32066e4eb1ef9733b390d30f (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
§ 5. De in uitvoering van artikel 2753, § 1, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 erkende instellingen zijn opgenomen in bijlage IIIquater bij dit besluit.
```

### itc-royal-decree-art-95-2-historical p-e79243d24847a147c2edd324 (cited by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 952,§ 1, derde lid, 5°, en §3, eerste lid, c), 7°, en §3, eerste lid, c), 7°/1, 7°/2, 7°/3 en 7°/4, is van toepassing op de vanaf 01.04.2022 betaalde of toegekende bezoldigingen (art. 1 en 4, 1ste lid, KB 19.05.2022 - B.S. 30.05.2022; Numac : 2022020919)
```

### itc-royal-decree-art-95-2-historical p-97ee3b20d507fdb3b1c1fca5 (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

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

### income-tax-code-art-154bis-income-2025 p-9a454a626b374c263eaa3d4b (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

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

### programme-act-2025-07-18 p-8f51c4d254188891ed8d1d75 (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 64. Dit hoofdstuk treedt in werking op de dag van de bekendmaking van deze wet in het Belgisch Staatsblad.
Evenwel moet de informatieverplichting bedoeld in artikel 201/9/6, § 1, tweede lid, van het Wetboek diverse rechten en taksen uiterlijk op 31 december 2025 voor het eerst worden uitgevoerd.
HOOFDSTUK 9. - VERLENGING VAN DE BESTAANDE REGELINGEN INZAKE OVERWERK
Afdeling 1. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992 inzake overwerk met overwerktoeslag
```

### programme-act-2025-07-18 p-980a8e01e7306a54855f5784 (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 65. In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "2024 en 2025" worden vervangen door de woorden "2024, 2025 en 2026";
2° de woorden "en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025" worden opgeheven.
```

### programme-act-2025-07-18 p-ff31efde1626f3f3401068be (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 66. In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "31 december 2024" worden vervangen door de woorden "31 december 2025";
2° de woorden "en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd" worden opgeheven.
Afdeling 2. - Wijzigingen van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 inzake de relance-uren
```

### fisconet-notice-fiche-281-10-income-2025 p-c4a58f715d789a081de4b71c (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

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

### fisconet-notice-fiche-281-10-income-2025 p-d832065191867d7d9993b566 (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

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

### fisconet-notice-fiche-281-10-income-2025 p-341cfb54b8a62127c6573d6c (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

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

### fisconet-notice-fiche-281-10-income-2025 p-099f1005484ad9b5a1718916 (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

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

### interprofessional-agreement-2023-2024-act-2023-07-31 p-7642943eba86c5fd46c4ad46 (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 8. Dit hoofdstuk treedt in werking op 1 juli 2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend.
HOOFDSTUK 2. - Vrijstelling van de relance-uren
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-f86e806e252acbe87f81c5ab (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 9. § 1. In afwijking van de artikelen 31, tweede lid, 1°, en 32 van het Wetboek van de inkomstenbelastingen 1992, worden vrijgesteld van inkomstenbelastingen:
1° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 juli 2023 tot en met 31 december 2023 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2025 worden betaald of toegekend;
2° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2024 tot en met 31 december 2024 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2026 worden betaald of toegekend;
3° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2025 tot en met 30 juni 2025 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2027 worden betaald of toegekend.
De in het eerste lid bedoelde vrijstelling is slechts van toepassing op voorwaarde dat de bezoldigingen voor de betrokken uren niet meer bedragen dan de bezoldigingen die overeenkomstig de arbeidsovereenkomst, het arbeidsreglement of een collectieve arbeidsovereenkomst verschuldigd zijn voor die uren wanneer ze niet als overuur zouden kwalificeren.
```

### programme-act-2025-07-18 p-a8497067759df0dfcd9fa88f (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 67. In artikel 2, §§ 1 tot 3, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, worden de woorden "30 juni 2025" telkens vervangen door de woorden "31 december 2025".
```

### programme-act-2025-07-18 p-afcde47aa5ecb7c400c805c6 (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 68. In artikel 9, § 1, eerste lid, van dezelfde wet, worden in de bepaling onder 3° de woorden "30 juni 2025" vervangen door de woorden "31 december 2025".
Afdeling 3. - Inwerkingtreding
```

### programme-act-2025-07-18 p-811de9cd5127e512dff09065 (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 69. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
TITEL 3. - VOLKSGEZONDHEID
ENIG HOOFDSTUK. ETHISCHE COMITES
```

### programme-act-2025-07-18 p-08acbc123e5fd3613dc8e95c (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 70. In artikel 14/18, § 1, eerste lid, van de wet van 20 juli 2006 betreffende de oprichting en de werking van het Federaal Agentschap voor Geneesmiddelen en Gezondheidsproducten, ingevoegd bij de wet van 11 maart 2018, worden de woorden "en 14/14" vervangen door de woorden ", 14/14 en 14/28".
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-cab7f308-6082-41a7-a14e-1002084106b5)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (context by lk-cab7f308-6082-41a7-a14e-1002084106b5)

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

### employment-contracts-act-1978 p-9a274f2adab4901f1697823c (context by lk-d8b37195-10c2-4f59-8811-711cb7d0f863)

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

### employment-contracts-act-1978 p-5790a50c273391848dfa73b1 (cited by lk-d8b37195-10c2-4f59-8811-711cb7d0f863)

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

### employment-contracts-act-1978 p-2c0fc8ccebccaa5327cf0782 (context by lk-d8b37195-10c2-4f59-8811-711cb7d0f863)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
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

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-1c03b2465496a3f867e6b7fd (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-54a45c9dc22841b49021946f (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-afa9a84d7aecffce3f4adb75 (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2006-02-09-fbz-contribution p-a62aae002e3b01b86450b873 (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2006-02-09-fbz-contribution p-e2ae9596a79c95bbe4ce20b7 (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2006-02-09-fbz-contribution p-4d18492c68a21af2dc5df3ff (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### rsz-fbz-table-2027-1 p-e5faa90d231c9c411bc0b653 (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
423 | Audiovisuele sector | Secteur audiovisuel | F.V./F.F. | 0.14000000000000001
430 | Dentaaltechniek | Technique dentaire | 0.5 | 0.5
Notariaat | Notaires | F.V. / F.F. | 2.48
434 - 435 | +
Sectoraal aanvullend pensioen | Pension sectorielle complémentaire | - | 6.5
530 | Makelarij en verzekeringsagentschappen | Entreprises de courtage et agences d'assurances | 0.62 | 0.62
561 | Sociaal Fonds podiumkunsten | Fonds social des arts scéniques | 0.2 | 0.2
Vlaamse Gemeenschap - commerciële werkgevers | Communauté flamande - employeurs commerciaux | + | +
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1, 50 | 1, 50
562 | Sociaal Fonds podiumkunsten | Fonds social des arts scéniques | 0.1 | 0.1
Vlaamse Gemeenschap | Communauté flamande | + | +
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1, 50 | 1, 50
597 | Ondernemingen voor buurtwerken of -diensten | Services ou travaux de proximité | 6.99 | 6.99
632 | Vlaamse huisvestingsmaatschappijen | Sociétés de logement social agréées de la Région Flamande | 0.16 | 0.16
662 | Podiumkunsten Franse Gemeenschap | Arts scéniques Communauté française | 0.1 | 0.1
NIEUW DIT KWARTAAL | TERUG | NOUVEAU CE TRIMESTRE | RETOUR
VOLGENDE | SUIVANT
FORFAITAIRE BIJDRAGE – BOUW | COTISATION FORFAITAIRE – CONSTRUCTION
WERKGEVERSCATEGORIEËN 024-026-044-054 | CATÉGORIE EMPLOYEURS 024-026-044-054
Het Paritair Comité voor de bouwsector (PC 124) voert vanaf het eerste kwartaal 2027 een nieuwe verlaagde forfaitaire bijdrage in. | La commission paritaire du secteur de la construction (CP 124) instaure une nouvelle cotisation forfaitaire réduite à partir du premier trimestre 2027.
```

### rsz-fbz-table-2027-1 p-e193ee9a801d2969ed8c7dda (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5; excerpt; retrieve the complete passage with source.passages)

```text
Deze verlaagde forfaitaire bijdrage is van toepassing voor arbeiders die na 31 december 2026 in dienst getreden zijn en die in de 12 maanden voorafgaand aan de eerste indiensttreding bij de betrokken werkgever niet tewerkgesteld waren als arbeider ressorterend onder PC 124. | Cette cotisation forfaitaire réduite s'applique aux ouvriers entrés en service après le 31/12/2026 qui n'étaient pas occupés en tant qu'ouvriers relevant de la CP 124 dans les douze mois précédent la première entrée en service auprès de l'employeur concerné.
Om deze voorwaarde te controleren is een nieuwe controle tussen Dimona en DmfA ontwikkeld. Voor meer informatie hierover verwijzen we naar het tussentijds bericht in onze administratieve instructies | Une nouvelle mesure de contrôle a été développée entre la Dimona et la DmfA en vue de vérifier cette condition. Pour plus de renseignements à ce sujet, nous vous renvoyons à la communication intermédiaire de nos instructions administratives.
https://www.socialsecurity.be/employer/instructions/dmfa/nl/2026-3/intermediates#nieuwe-verlaagde-forfaitaire-bijdrage-bouwsector-20-10-2026 | https://www.socialsecurity.be/employer/instructions/dmfa/fr/2026-3/intermediates#nouvelle-cotisation-forfaitaire-reduite-dans-le-secteur-de-la-construction-20-10-2026
De verlaagde forfaitaire bijdrage is van toepassing in het kwartaal van de eerste indiensttreding bij de betrokken werkgever en in de 4 daaropvolgende kwartalen. Deze bijdrage is enkel van toepassing op tewerkstellingen binnen de werkgeverscategorieën 024, 026, 044 en 054 en niet op tewerkstellingen binnen de werkgeverscategorieën 224, 226, 244 en 254 van de uitzendsector. | La cotisation forfaitaire réduite s'applique au trimestre de la première entrée en service auprès de l’employeur concerné et au cours des 4 trimestres suivants. Cette cotisation s’applique exclusivement aux occupations relevant des catégories d’employeur 024, 026, 044 et 054, et pas aux occupations sous les catégories d’employeur 224, 226, 244 et 254 du secteur intérimaire.
In de DmfA wordt vanaf 2027/1 onder de bijdragecode 826 een type 3 voorzien. De nieuwe verlaagde forfaitaire bijdrage wordt niet geïnd voor leerlingen met werknemerskengetal 035, noch voor leerlingen die vanaf 1 januari van het jaar waarin ze 19 worden, aangegeven worden onder het werknemerskengetal 015 (met vermelding van type leerling). Deze forfaitaire bijdrage wordt niet geïnd voor de flexi werknemers. | À partir du 1er trimestre 2027, un type 3 sera prévu en DmfA sous le code cotisation 826. La nouvelle cotisation forfaitaire réduite n’est pas perçue pour les apprentis déclarés avec l’indice travailleur 035 ni pour les apprentis qui sont déclarés sous l’indice travailleur 015 à partir du 1er janvier de l’année au cours de laquelle ils atteignent 19 ans (avec indication du type d'apprenti). Cette cotisation forfaitaire n'est pas perçue pour les flexi-travailleurs.
De bestaande verlaagde forfaitaire bijdrage voor arbeiders -25 jaar die na 30 juni 2007 in dienst zijn getreden, wordt in alle werkgeverscategorieën (024/224/026/226/044/054/244/254) geleidelijk uitgefaseerd. Deze bijdrage geldt uitsluitend nog voor indiensttredingen tot uiterlijk 31 december 2026 en dit voor het kwartaal van indiensttreding bij de betrokken werkgever en de 7 daaropvolgende kwartalen. | La cotisation forfaitaire réduite existante pour les ouvriers de moins de 25 ans entrés en service après le 30/06/2007 est progressivement supprimée dans toutes les catégories d'employeurs (024/224/026/226/044/054/244/254). Cette cotisation ne reste valable que pour les entrées en service jusqu'au 31/12/2026, ce pour le trimestre d'entrée en service auprès de l'employeur concerné et au cours des 7 trimestres suivants.
De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026) | Les cotisations de sécurité d'existence forfaitaires et exprimées en pourcentage ne sont pas perçues pour les flexi-travailleurs (CCT du 16 juillet 2026).
BIJDRAGE BESTAANSZEKERHEID – COMMERCIËLE NEDERLANDSTALIGE WERKGEVERS PODIUMKUNSTEN | COTISATION DE SÉCURITÉ D'EXISTENCE – EMPLOYEURS COMMERCIAUX NEÉRLANDOPHONE
WERKGEVERSCATEGORIE 561 | CATÉGORIE EMPLOYEUR 561
Vanaf het eerste kwartaal 2027 wordt de RSZ belast met een extra inning voor de Nederlandstalige commerciële werkgevers van de podiumkunsten (PC 304). Deze bijdrage komt bovenop de reeds bestaande bijdragen binnen de sector. | À partir du premier trimestre 2027, l'ONSS sera chargé d'assurer une perception supplémentaire à l'encontre des employeurs commerciaux néerlandophones des arts de la scène (CP 304). Cette cotisation s'ajoute aux cotisations existantes dans le secteur.
Om de commerciële werkgevers van de podiumkunsten te kunnen onderscheiden van de andere werkgevers binnen de sector is een nieuwe werkgeverscategorie “561” gecreëerd. Het sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap is de authentieke bron om de lijst van werkgevers samen te stellen. | Une nouvelle catégorie d'employeurs « 561 » a été créée afin de distinguer les employeurs commerciaux des arts de la scène des autres employeurs du secteur. Le sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap fait office de source authentique en vue de constituer la liste des employeurs.
In de DmfA worden vanaf het eerste kwartaal 20
[... 2333 characters after]
```

### rsz-fbz-table-2027-1 p-b23d576641723cb8ce5c2895 (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
Vanaf 1 juli 2026 is het systeem van flexi-jobs uitgebreid naar de gehele private en publieke sector, rekening houdend met de regels voor de toegang tot beschermde beroepen (Wet van 28 juni 2026 houdende diverse bepalingen inzake flexi-jobs BS 2 juli 2026). | À partir du premier juillet 2026, le système des flexi-jobs sera étendu à l'ensemble des secteurs privé et public, en tenant compte des règles pour l'accès aux professions protégées (loi du 28 juin 2026 portant dispositions diverses concernant les flexi-jobs MB 2 juillet 2026).
De RSZ zal op vraag van de sector papier- en kartonbewerking (PC 136 en PC 222) vanaf het eerste kwartaal 2027 de bestaanszekerheidsbijdrage innen voor de flexi werknemers. | À la demande du secteur de la transformation du papier et du carton (CP 136 et CP 222), l'ONSS percevra, à partir du premier trimestre 2027, la cotisation de sécurité d'existence pour les travailleurs flexi.
Op de DmfA zal voor het werknemerskengetal 050 (arbeiders) de bestaanszekerheidsbijdrage onder bijdragecode “820” en voor het werknemerskengetal 450 (bedienden) de bestaanszekerheidsbijdrage onder de bijdragecode “830” verschuldigd zijn. | Dans le DmfA, la cotisation de sécurité d'existence sera due sous le code de cotisation « 820 » pour le code de travailleur 050 (ouvriers) et sous le code de cotisation « 830 » pour le code de travailleur 450 (employés).
De bijdrage voor de flexi werknemers zal berekend worden op alle brutolonen aan 100% aangegeven onder de looncodes 22 en 23. | La cotisation pour les travailleurs flexi sera calculée sur tous les salaires brut déclarés à 100% sous les codes de rémunération 22 et 23.
GEWIJZIGDE BIJDRAGEN | TERUG | COTISATIONS MODIFIEES | RETOUR
Met onderstaande tabel worden enkel de werkgeverscategorieën weergegeven waarvoor wijzigingen optreden. Onder de werkgeverscategorie bevindt zich een cijfer dat aangeeft of de bijdragen van toepassing zijn op handarbeiders (1), bedienden (2) of beiden (3). | Le tableau ci-dessous reprend uniquement les catégories d'employeurs pour lesquelles des modifications ont été apportées. Sous la catégorie employeur se trouve un chiffre qui indique si les cotisations sont d'application pour: les ouvriers (1), les employés (2) ou les deux (3).
S.F. = Sociaal Fonds van het Aanvullend Nationaal Paritair Comité voor de bedienden (PC 200) | F.S. = Fonds Social de la Commission paritaire nationale auxilliaire pour les employés (CP 200)
S.F. 201 = Sociaal Fonds voor de Zelfstandige Kleinhandel (PC 201) | F.S. 201 = Fonds Social pour le Commerce de détail indépendant (CP 201)
F.V. ARB. = Fonds voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (PC 100) | F.F. OUV = Fonds pour la formation des ouvriers dans la commission paritaire auxilliaire des ouvriers (CP 100)
Werkgeverscategorie | 024 | Catégorie employeur | 024
Arbeiders/Bedienden | Ouvriers/Employés
ff x µ (c) | Basis 20+ | Basis 20- | ff x µ (c) nw intreder | ff x µ (c) [-25] | ff x µ (c) | Base 20+ | Base 20- | ff x µ (c) nouv entrée | ff x µ (c) [-25]
S.F. / S.F. 201 | F.S. / F.S. 201
F.V. | F.F.
vierde kwartaal 2026 | 644 | 0.13270000000000001 | 0.1477 | - | 444 | 4° trimestre 2026 | 644 | 0.13270000000000001 | 0.1477 | - | 444
eerste kwartaal 2027 | 644 | 0.13270000000000001 | 0.1477 | 384 | 444 | 1° trimestre 2027 | 644 | 0.13270000000000001 | 0.1477 | 384 | 444
Werkgeverscategorie | 026 | Catégorie employeur | 026
Arbeiders/Bedienden | Ouvriers/Employés
ff x µ (c) | Basis 20+ | Basis 20- | ff x µ (c) nw intreder | ff x µ (c) [-25] | ff x µ (c) | Base 20+ | Base 20- | ff x µ (c) nouv entrée | ff x µ (c) [-25]
S.F. / S.F. 201 | F.S. / F.S. 201
```

### rsz-fbz-table-2027-1 p-dfed7e1544efde0d449a6201 (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
Kwartaal 01/2027 Trimestre 01/2027
Tabel Fondsen voor Bestaanszekerheid
Tableau Fonds de Sécurité d'existence
Nieuw dit kwartaal
Nouveau ce trimestre
Gewijzigde bijdragen
Cotisations modifiées
Vanaf 1/2016 is dit een tweetalig document
A partir de 1/2016 ce document est bilingue
BIJDRAGEN VOOR BESTAANSZEKERHEID | TERUG | VOLGENDE
COTISATIONS DESTINÉES AU FONDS DE SÉCURITÉ D'EXISTENCE | RETOUR | SUIVANT
De RSZ int de werkgeversbijdragen voor fondsen voor bestaanszekerheid.
L'O.N.S.S. perçoit des cotisations patronales destinées aux fonds de sécurité d'existence.
De volgende tabel geeft een overzicht van deze fondsen (toestand op 1 januari 2027) met vermelding van het kengetal van de werkgeverscategorie.
Le tableau suivant donne un aperçu de ces fonds (situation au 1er janvier 2027) avec mention de l'indice de catégorie des employeurs.
Kolom A bevat de toepasselijke bijdragevoeten of de forfaitaire bedragen voor de arbeiders, kolom B deze voor bedienden. De categorieën met een (1) zijn voor sommige bedienden niet bijdrageplichtig.
La colonne A reprend les taux applicables ou les cotisations forfaitaires pour les ouvriers, la colonne B reprend les taux applicables pour les employés. Les catégories suivies de (1) ne sont pas redevables de cette cotisation pour certains employés.
Categorie | Benaming | Dénomination | onbegrensde lonen
Rémunérations non limitées
A | B
```

### rsz-fbz-table-2027-1 p-38f4bc3f882cf86bc8b4c4f1 (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
024,026,044 en 054 | procentuele bijdrage Bouw | cotisation en pourcentage Construction
- 20 en meer | - 20 et plus | 13.27 | S.F./F.S.
- minder dan 20 | - moins de 20 | 14.77 | S.F./F.S.
Aanvullend pensioen | Pension sectorielle | - | 2.31
224,226,244 en 254 | procentuele bijdrage Bouw - Interim | cotisation en pourcentage Construction-Interim
- 20 en meer | - 20 et plus | 13.27 | -
- minder dan 20 | - moins de 20 | 14.77
- Sociaal Fonds Uitzendkrachten | - Fonds social intérimaires | 0
024 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 644,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR
- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 384,00 EUR
026 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 553,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleur -25 | µ(c) x 353,00 EUR
- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 293,00 EUR
044 en 054 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 633,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR
- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 373,00 EUR
```

### rsz-fbz-table-2027-1 p-344628f79df41f2dd359507d (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
224 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 644,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR
226 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 553,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 353,00 EUR
244 en 254 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 633,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR
002 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (F.V.) | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers (F.F.) | 0.15 | -
012 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers | F.V. / F.F. | S.F./F.S.
210 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (F.V.) | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers (F.F.) | 0.15 | S.F./F.S.
007 | Bank- en beleggingsdiensten | Services bancaires et d'investissement | 0.75 | 0.75
008 | Dienstverlening aan en de ondersteuning van het bedrijfsleven en de zelfstandigen | Prestation de services et de soutine aux entreprises et aux indépendants | 0.1 | 0.1
010,013(1),029, 059 | Sociaal Fonds der Bedienden (S.F.) | Fonds social des Employés (F.S.) | - | 0.23
017 en 417 | Horeca | Horeca
Sectoraal aanvullend pensioen volledige bijdrage | Fonds sectoriel de pension cotisation complète | 1.1000000000000001 | 1.1000000000000001
017, 317 en 417 | Horeca | Horeca
50 en meer werknemers | - 50 travailleurs et plus | 1.45 | 1.45
minder dan 50 werknemers | - moins de 50 travailleurs | 1.4 | 1.4
```

### rsz-fbz-table-2027-1 p-4ad85ce4595efc006c48d26b (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
373 | Sociale Werkplaatsen en maatwerkbedrijven (Vlaamse Gemeenschap) | Ateliers sociaux et entreprises de travail adapté (Communauté flamande) | 0.6 | 0.6
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 0 | 0
473 | Beschutte werkplaatsen Vlaamse Gemeenschap | Entreprises de travail adapté (Communauté flamande) | 0.6 | 0.6
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 0 | 0
200 | Sociaal fonds internationale handel | Fonds social du commerce international | F.V. / F.F. | 0.5
+
Pensioen volledige bijdrage volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1
211 | Gezins- en bejaardenhulp | Aide aux familles et aux personnes âgées
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 0 | 0
230 | Petroleumsector | Secteur du pétrole | 0.2 | 0.2
Syndicale premie | Prime syndicale | 25,00 EUR | 25,00 EUR
283 | Afhandeling op luchthavens | Assistance dans les aéroports | 0.87 | 0.5
+
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | - | 1
303 | Filmproductie | Production de films | 0.32 | 0.32
320 | Begrafenisondernemingen | Entreprises de pompes funèbres | 13 | 13
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 0.54 | 0.54
321 | Groothandelaars- verdelers in geneesmiddelen | Grossistes-répartiteurs en médicaments | 0.1 | 0.1
323 | Bioscoopzalen | Salles de cinéma | 0.35 | 0.35
369 | Orthopedische technologieën | Technologies orthopédiques | 0.4 | 0.4
```

