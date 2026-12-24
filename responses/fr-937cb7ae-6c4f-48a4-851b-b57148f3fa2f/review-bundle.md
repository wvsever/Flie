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
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-04ed0e39-fbf6-49f3-8e99-9a749f069387

- inputSha256: `5fe252b5917c782422cc740273d8133bb8e144c2e58121bbddc4ccbb10cb5cd1`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-e5b6ab64d9164db0526469d0 (cited), vat-royal-decree-3/p-9e181ed803d7d2d68ed3d501 (cited), vat-royal-decree-3/p-4db812f83d36959ffa5a3577 (cited), vat-royal-decree-3/p-290839df8e4912b3201c878f (cited), vat-royal-decree-3/p-3ccd374d0a85ceb5fa1d11d0 (context), vat-royal-decree-3/p-24275a7bc2e28c35d1baa3b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-04ed0e39-fbf6-49f3-8e99-9a749f069387","kind":"definition","title":"Royal decree no. 3 on VAT deductions arts. 1-2: a taxable person deducts VAT on goods and services used for operations giving a right to deduct under VAT Code art. 45, never for private or non-business purposes (partial private use excludes deduction in proportion, set by the taxable person under the administration's control); mixed taxable persons follow arts. 46 and 48 of the Code; the right to deduct arises when the VAT on the supply becomes chargeable","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-9e181ed803d7d2d68ed3d501","quote":"brengt de belastingplichtige, onder de voorwaarden gesteld bij de artikelen 2 tot 4 van dit besluit, de belasting in aftrek geheven van de goederen en diensten die hij bestemt voor het verrichten van in artikel 45, § 1, 1° tot 5°, van het Wetboek bedoelde handelingen."},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-9e181ed803d7d2d68ed3d501","quote":"Indien de belastingplichtige in de uitoefening van zijn economische activiteit andere handelingen verricht waarvoor geen aanspraak op aftrek bestaat, gedraagt hij zich, voor het vaststellen van de te verrichten aftrek, naar het bepaalde in de artikelen 46 en 48 van het Wetboek en 12 tot 21 van dit besluit."},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-4db812f83d36959ffa5a3577","quote":"Voor aftrek komt in geen geval in aanmerking de belasting geheven van de goederen en diensten die een belastingplichtige bestemt voor privé-doeleinden of voor andere doeleinden dan die van zijn economische activiteit."},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-4db812f83d36959ffa5a3577","quote":"Wanneer een goed of een dienst bestemd is om gedeeltelijk voor zulke doeleinden te worden gebruikt, is het recht op aftrek naar verhouding van dat gebruik uitgesloten. Die verhouding dient door de belastingplichtige te worden bepaald onder controle van de administratie belast met de belasting over de toegevoegde waarde."},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-290839df8e4912b3201c878f","quote":"ten aanzien van de belasting geheven van de aan de belastingplichtige geleverde goederen en verleende diensten, op het tijdstip waarop de belasting opeisbaar wordt krachtens de artikelen 16, § 1, 17, 22, § 1 en 22bis van het Wetboek;"},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-9e181ed803d7d2d68ed3d501","quote":"Onder voorbehoud van de toepassing van artikel 45, §§ 1bis, 2 en 3, van het Wetboek van de belasting over de toegevoegde waarde"},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-e5b6ab64d9164db0526469d0","quote":"artikel 1, § 2, tweede lid, werd gewijzigd met ingang van 16.05.2014"},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-290839df8e4912b3201c878f","quote":"artikel 2, werd vervangen met ingang van 01.01.2013"}],"actor":{"text":"A taxable person.","evidenceIds":["e1"]},"action":{"text":"Deducts VAT charged on goods and services it uses for operations of VAT Code art. 45, § 1, 1° to 5°, under the conditions of arts. 2 to 4.","evidenceIds":["e1"]},"conditions":[{"text":"The rule applies subject to VAT Code art. 45, §§ 1bis, 2 and 3 (limits on the deduction set in the Code itself; not read here).","evidenceIds":["e6"]},{"text":"A taxable person that also performs operations without a right to deduct follows VAT Code arts. 46 and 48 and arts. 12 to 21 of the decree.","evidenceIds":["e2"]}],"exceptions":[{"text":"No deduction for goods and services used for private or non-business purposes; for partial such use, deduction is excluded in proportion, determined by the taxable person under the VAT administration's control.","evidenceIds":["e3","e4"]}],"timing":[{"text":"The right to deduct VAT on goods and services supplied to the taxable person arises when that VAT becomes chargeable under VAT Code arts. 16, § 1, 17, 22, § 1 and 22bis.","evidenceIds":["e5"]}],"limitations":["Research package rq-aa87cc65b7b5a29202676bd623aa6042. Assigned passages cited: p-9e181ed803d7d2d68ed3d501, p-4db812f83d36959ffa5a3577, p-290839df8e4912b3201c878f.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","Art. 2 also sets the moment for self-supplies, imports, intra-Community acquisitions and other cases, not summarised. VAT Code arts. 45, 46 and 48 are covered only partly by existing propositions (art. 48).","For Flie: mixed private and business use of company vans or tools is relevant to vehicle and equipment records (E3). Flie could keep the office's own business-use percentage as unvalidated company data; it must not compute deductible VAT.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-16","evidenceIds":["e7","e8"],"note":"Latest start among the parts: art. 1, § 2, second paragraph of royal decree no. 3 was amended with effect from 16 May 2014 (royal decree of 24 January 2015); art. 2 dates from 1 January 2013. The starts are those FisconetPlus shows above the articles. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0558e72e-2d66-410d-a1da-62e6d02c86f1

- inputSha256: `385d17e838fa3a50c3ac088dd2010e4cb72784b915a7d7c30f3ba57588ab761f`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-a31c7e1581abbd546cd69e2f (context), vat-royal-decree-3/p-9bed6a4138af7f903fe35306 (cited), vat-royal-decree-3/p-e7ffb5dbd2713ae788cabe24 (context), vat-royal-decree-3/p-71544cfb96ea595e46ca3f3a (context), vat-royal-decree-3/p-b4c7a46c0c15d2d8fd6d2382 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-0558e72e-2d66-410d-a1da-62e6d02c86f1","kind":"deadline","title":"Royal decree no. 3 on VAT deductions art. 4: deduction is exercised globally per return period; when the formalities are completed late, in particular when the invoice was issued after the deadline of royal decree no. 1 art. 4, § 1, the deduction is made in the return for the period in which the formalities are completed or a later return filed before the end of the third calendar year after the year in which the VAT became chargeable","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-9bed6a4138af7f903fe35306","quote":"De belastingplichtige oefent zijn recht op aftrek globaal uit door op het totaalbedrag van de belasting verschuldigd voor een aangiftetijdvak, het totaalbedrag toe te rekenen van de belasting waarvoor het recht op aftrek tijdens hetzelfde tijdvak is ontstaan en uitgeoefend kan worden krachtens artikel 3."},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-9bed6a4138af7f903fe35306","quote":"wanneer de in artikel 3, § 1, 1°, bedoelde factuur werd uitgereikt na het verstrijken van de termijn voorgeschreven door artikel 4, § 1, van het koninklijk besluit nr. 1 van 29 december 1992"},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-9bed6a4138af7f903fe35306","quote":"wordt dat recht uitgeoefend in de aangifte met betrekking tot het tijdvak waarin de formaliteiten worden vervuld of in een aangifte betreffende een volgend tijdvak, ingediend vóór het verstrijken van het derde kalenderjaar volgend op dat waarin de af te trekken belasting opeisbaar is geworden."},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-b4c7a46c0c15d2d8fd6d2382","quote":"Wijzigt met ingang van 01.01.2013:\n- art. 2 (artikel vervangen)\n- art. 3 (§ 1, 1°, 5° en 7°, gewijzigd) [enkel de Franse tekst]\n- art. 4 (tweede lid, gewijzigd) [enkel de Franse tekst]"},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-9bed6a4138af7f903fe35306","quote":"artikel 4 is van toepassing met ingang van 07.07.2003"}],"actor":{"text":"A taxable person exercising its right to deduct.","evidenceIds":["e1"]},"action":{"text":"Deducts globally, setting the VAT deductible for the period against the total VAT due for the same return period.","evidenceIds":["e1"]},"conditions":[{"text":"When the formalities of art. 3 are not completed in time, in particular an invoice issued after the royal decree no. 1 art. 4, § 1 deadline.","evidenceIds":["e2"]}],"timing":[{"text":"Deduction in the return for the period in which the formalities are completed, or in a later return filed before the end of the third calendar year after the year in which the VAT became chargeable.","evidenceIds":["e3"]}],"limitations":["Research package rq-aa87cc65b7b5a29202676bd623aa6042. Assigned passages cited: p-9bed6a4138af7f903fe35306.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","Text applicable from 7 July 2003 per FisconetPlus's heading (not quoted). Whether VAT Code art. 45 or later amendments set other limits was not checked.","For Flie: a late invoice from the company shifts its customer's deduction; issuing invoices by the art. 4 deadline (separate proposition) avoids that. No Flie rule proposed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-01-01","evidenceIds":["e4","e5"],"note":"Last change to art. 4 of royal decree no. 3 in the archived list of changes: 1 January 2013, in the French text only (royal decree of 30 April 2013). FisconetPlus shows the Dutch wording as applicable from 7 July 2003, so the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-24a93dce-647f-4b6e-9473-f15aa675253d

- inputSha256: `70440f9f4a939b01783a3e44f6162f2eafe8a52b88630e53a1eaa18a75dd4581`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-335762c2347866f117593430 (context), vat-royal-decree-3/p-b759e9d21fd65b3cd5946c95 (cited), vat-royal-decree-3/p-270816a87a37e238023dfc21 (cited), vat-royal-decree-3/p-599ea006efc01c22d788d40c (cited), vat-royal-decree-3/p-130e82c07914090e3eba3078 (context), vat-royal-decree-3/p-60b2fe31ad61302678134aec (context), vat-royal-decree-3/p-366a776c4664c6d9debe0bb2 (cited), vat-royal-decree-3/p-e4511c83df1f8a6ae82ab4ea (context), vat-revisions-royal-decree-2019-05-12/p-a5b2eea4771183055b2031ea (context), vat-revisions-royal-decree-2019-05-12/p-52d8c04a67113936adb40c8c (cited), vat-revisions-royal-decree-2019-05-12/p-e3ed351bfb75f0106dbc99cf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24a93dce-647f-4b6e-9473-f15aa675253d","kind":"financial","title":"Royal decree no. 3 on VAT deductions art. 11, §§ 1-3: the revision of a capital-goods deduction for a change of use is made for one fifth, one fifteenth or one twenty-fifth of the deduction for each year of change; entirely private or non-deductible use is revised at once for the remaining years; a change in calculation factors is revised yearly at the same fractions; sale with deduction right after a limited deduction, ceasing to exist and loss of status are revised at once for the remaining years","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-b759e9d21fd65b3cd5946c95","quote":"wordt verricht tot beloop van een vijfde, een vijftiende of een vijfentwintigste, volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting, voor ieder jaar waarin een wijziging in het gebruik intreedt."},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-b759e9d21fd65b3cd5946c95","quote":"Wanneer het bedrijfsmiddel geheel wordt gebruikt voor privédoeleinden of ter verwezenlijking van handelingen die geen recht op aftrek verlenen, wordt de herziening in eenmaal verricht, voor het jaar waarin de wijziging in het gebruik intreedt en voor de nog te lopen jaren."},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-270816a87a37e238023dfc21","quote":"De bij artikel 10, § 1, 2°, bedoelde herziening wordt ieder jaar verricht tot beloop van een vijfde, een vijftiende of een vijfentwintigste volgens het geval"},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-599ea006efc01c22d788d40c","quote":"wordt in eenmaal verricht voor het jaar waarin de oorzaak van de herziening zich heeft voorgedaan en voor de nog te lopen jaren van het herzieningstijdvak"},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-b759e9d21fd65b3cd5946c95","quote":"2° in de noemer: het aantal nog niet verlopen jaren van de herzieningstermijn van vijfentwintig jaar op het moment van de wijziging in het gebruik."},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-b759e9d21fd65b3cd5946c95","quote":"In het geval bedoeld in artikel 9, § 4, eerste lid, 2°, wordt de herziening bedoeld in het eerste lid"},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-b759e9d21fd65b3cd5946c95","quote":"1° in de teller: het totale bedrag van de in aftrek gebrachte belasting dat nog niet aan herziening werd onderworpen op het moment van de wijziging in het gebruik;"},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-366a776c4664c6d9debe0bb2","quote":"Wijzigt met ingang van 27.05.2019:\n- art. 9 (artikel vervangen)\n- art. 11 (§ 1, vervangen, §§ 2 en 3 gewijzigd en § 4 vervangen)"},{"id":"e9","sourceId":"vat-revisions-royal-decree-2019-05-12","passageId":"p-52d8c04a67113936adb40c8c","quote":"Dit besluit treedt in werking op de datum van de bekendmaking in het Belgisch Staatsblad."}],"actor":{"text":"A taxable person revising a capital-goods deduction under art. 10.","evidenceIds":["e1"]},"action":{"text":"Calculates the revision as a yearly fraction of the VAT originally deducted.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Partial change of use: for each year of change. Entire private or non-deductible use: once, for the year of change and the remaining years.","evidenceIds":["e1","e2"]},{"text":"Change of calculation factors: each year. Art. 10, § 1, 3° to 5° and § 2 events: once for the year of the event and the remaining years.","evidenceIds":["e3","e4"]},{"text":"For a building first let under the 25-year rule within fifteen years (art. 9, § 4, 2°), the yearly revision is the not yet revised deduction divided by the remaining years of the 25-year period.","evidenceIds":["e6","e7","e5"]}],"quantities":[{"text":"One fifth, one fifteenth or one twenty-fifth per year, depending on the art. 9 period.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-8e4962b856c6241b9f957ba35c932aa7. Assigned passages cited: p-b759e9d21fd65b3cd5946c95, p-270816a87a37e238023dfc21, p-599ea006efc01c22d788d40c.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","This is the art. 11 text in vat-royal-decree-3; the separate archived source vat-royal-decree-3-art-11 (FisconetPlus, current text from 1 January 2024) carries the same wording of §§ 1 to 3 (compared in the second-opinion review), and proposition lk-578ec010-1571-452a-9805-6a8fc1669490 records the same rule from that source. How art. 1, § 2 shapes the calculation was not detailed.","For Flie: no feature; accounting matter.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-05-27","evidenceIds":["e8","e9"],"note":"Art. 11, § 1 of royal decree no. 3 was replaced and §§ 2 and 3 were amended by the royal decree of 12 May 2019, in force on its publication, 27 May 2019. The later change to art. 11 (1 January 2024) concerns § 5 only. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a

- inputSha256: `3a10ba96fa49b0e4ca49b4d6e7cd72f8a4baed0636fcf75e77708f44956b5d2e`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-15f80c1e3ca89d620df78b63 (context), vat-royal-decree-3/p-a2f7e15f9a55fe653a436b5a (cited), vat-royal-decree-3/p-1b8ec3d2c35559a971fdf49a (cited), vat-royal-decree-3/p-1bfae1778ed62c7fa70468b4 (cited), vat-royal-decree-3/p-933cb9c3ba62f7088d9522c6 (cited), vat-royal-decree-3/p-f6e05fab88fc1d9dded70856 (context), vat-royal-decree-3/p-9297b53f86ef70b63e8403b3 (context), vat-royal-decree-3/p-60b2fe31ad61302678134aec (cited), vat-royal-decree-3/p-366a776c4664c6d9debe0bb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a","kind":"obligation","title":"Royal decree no. 3 art. 18ter (text from 10 January 2026): the competent VAT service may, by reasoned decision sent by registered mail, oblige a taxable person under the general pro rata to deduct by actual use when the pro rata leads to inequalities and the activity has clearly separate sectors, the destination of purchases can be determined, or the pro rata denominator is hard to determine; the Minister of Finance may impose this on a sector by circular","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-a2f7e15f9a55fe653a436b5a","quote":"Tekst met ingang van 10.01.2026"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-1b8ec3d2c35559a971fdf49a","quote":"bij een met redenen omklede beslissing verplichten de aftrek toe te passen volgens het werkelijk gebruik van de goederen en diensten of een deel ervan, wanneer de toepassing van het in artikel 12 bedoelde algemeen verhoudingsgetal voor de toepassing van de aftrek leidt tot ongelijkheden bij de toepassing van de belasting"},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-1b8ec3d2c35559a971fdf49a","quote":"1° de economische activiteit een afdeling met recht op aftrek en een afdeling zonder recht op aftrek omvat die duidelijk van elkaar te onderscheiden zijn, in het bijzonder wanneer voor elke afdeling een afzonderlijke boekhouding wordt gevoerd;"},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-1b8ec3d2c35559a971fdf49a","quote":"2° de belastingplichtige, op het tijdstip waarop hij goederen of diensten verkrijgt, kan bepalen voor welke afdeling van zijn economische activiteit de goederen of diensten uitsluitend zijn bestemd;"},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-1b8ec3d2c35559a971fdf49a","quote":"3° het in artikel 12 bedoelde algemeen verhoudingsgetal niet kan worden toegepast omdat het moeilijk of onmogelijk is de noemer te bepalen"},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-1bfae1778ed62c7fa70468b4","quote":"stelt zij de belastingplichtige bij aangetekende zending van haar besluit in kennis."},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-1bfae1778ed62c7fa70468b4","quote":"Die beslissing heeft uitwerking op de eerste dag van het aangiftetijdvak waarin de kennisgeving van deze beslissing heeft plaatsgevonden."},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-1bfae1778ed62c7fa70468b4","quote":"Die beslissing kan uitwerking hebben vóór de in het derde lid bedoelde datum wanneer blijkt dat de gegevens die door de belastingplichtige zijn meegedeeld"},{"id":"e9","sourceId":"vat-royal-decree-3","passageId":"p-933cb9c3ba62f7088d9522c6","quote":"een bedrijfssector of een bepaalde groep belastingplichtigen door middel van een circulaire te verplichten de aftrek toe te passen volgens het werkelijk gebruik van alle of een deel van de goederen en diensten."},{"id":"e10","sourceId":"vat-royal-decree-3","passageId":"p-1bfae1778ed62c7fa70468b4","quote":"Die beslissing vermeldt de feitelijke gegevens die de beslissing rechtvaardigen"},{"id":"e11","sourceId":"vat-royal-decree-3","passageId":"p-60b2fe31ad61302678134aec","quote":"10.01.2026 (art. 14, art. 18bis en art. 18ter)"}],"actor":{"text":"Competent service of the VAT administration (and, by circular, the Minister of Finance) towards a mixed taxable person deducting under the general pro rata.","evidenceIds":["e2","e9"]},"action":{"text":"May oblige the taxable person to deduct by actual use of all or part of the goods and services, by reasoned decision notified by registered mail stating the facts and the effective date.","evidenceIds":["e2","e6","e10"]},"conditions":[{"text":"The general pro rata leads to inequalities in applying the tax and one of three situations exists: clearly separate deductible and non-deductible sectors (especially with separate accounts); the destination of purchases can be determined when acquired; or the pro rata cannot be applied because its denominator is hard or impossible to determine.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"Effective on the first day of the return period in which the decision was notified; earlier if the data the taxable person declared in its activity declarations prove incorrect.","evidenceIds":["e7","e8"]},{"text":"Text in force from 10 January 2026 according to the publisher.","evidenceIds":["e1"]}],"limitations":["Research package rq-2edab4b09f113d4dfeacf972c03d683c.","Source: royal decree no. 3 of 10 December 1969 as published on FisconetPlus in Dutch (vat-royal-decree-3). The registry records no effective dates and the passages have no version ID; force on the research date (9 December 2026) was not verified against the Belgian Official Gazette.","For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e1","e11"],"note":"Start of the current text of art. 18ter of royal decree no. 3 (royal decree of 17 December 2025). The start is the one FisconetPlus shows above the article. The article was first inserted from 1 January 2023, in another wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-411b106a-aa8e-4a5d-92b1-9a417f899964

- inputSha256: `f09b097b6cad26dee88bef2c1518a6ceaa157576e253fd31f7598806b964c7a9`
- dependencyDigests: `{"lk-9f1b2fae-9c5f-4a53-9ba0-5ea424a96a00": "93d439145cbee6986c44357560c987f68335c59311c052e3a87efb155104e6fb"}`
- passages: vat-royal-decree-3/p-def6ad8cdfdaa49ee81d8424 (context), vat-royal-decree-3/p-a7c5a4c45d5e9d88b22bd4dc (cited), vat-royal-decree-3/p-a41eaf4cdcb3eafe9491d056 (cited), vat-royal-decree-3/p-c516ceee66aee5d783a96545 (cited), vat-royal-decree-3/p-4e113f74759e7e2e57f1a68f (context), vat-royal-decrees-fisconet-collection-2026-02/p-2a1d8b1b1ae07aefa32c4e05 (context), vat-royal-decrees-fisconet-collection-2026-02/p-919c51fa1c92eb134966ce91 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-13ef5fc4b9b18ea93bfe19d9 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-0fc589c935fbfd436368cb3d (cited), vat-royal-decrees-fisconet-collection-2026-02/p-bcba80b05aeef0890e7dda7f (cited), vat-royal-decrees-fisconet-collection-2026-02/p-fb26a5af1e160da17ce28c6c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-411b106a-aa8e-4a5d-92b1-9a417f899964","kind":"exception","title":"Royal decree no. 3 on VAT deductions, art. 17 (applicable from 1 January 1971): a taxable person deducting by general prorata is dispensed from the revisions of arts. 15 and 16 when the difference between the proratas to compare does not reach ten per cent, except for the revision of a prorata estimated provisionally from operating forecasts; it may waive this dispensation if the waiver covers at least five consecutive years and is made known to the administration in the art. 15 calculation sheet","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-a7c5a4c45d5e9d88b22bd4dc","quote":"(De tekst van KB nr. 3, artikel 17 is van toepassing met ingang van 01.01.1971 (KB 10.12.1969))"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-a41eaf4cdcb3eafe9491d056","quote":"De belastingplichtige is ervan ontheven de bij de artikelen 15 en 16 bedoelde herziening te verrichten, wanneer het verschil tussen de in aanmerking te nemen verhoudingsgetallen niet tien percent bereikt."},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-a41eaf4cdcb3eafe9491d056","quote":"Deze bepaling vindt geen toepassing in geval van herziening van een verhoudingsgetal dat voorlopig werd geraamd uitgaande van de exploitatievooruitzichten."},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-c516ceee66aee5d783a96545","quote":"De belastingplichtige kan afzien van de ontheffing van de herzieningsplicht waarin § 1 voorziet, op voorwaarde dat hij zulks doet voor ten minste vijf achtereenvolgende jaren en daarvan kennis geeft aan de administratie in het berekeningsblad waarvan sprake in artikel 15, laatste lid."},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-919c51fa1c92eb134966ce91","quote":"(Le texte de l’AR n° 3, art. 17 est applicable à partir du 01.01.1971 (AR 10.12.1969))"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-13ef5fc4b9b18ea93bfe19d9","quote":"L'assujetti est dispensé d'opérer la révision prévue par les articles 15 et 16 lorsque la différence entre"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-13ef5fc4b9b18ea93bfe19d9","quote":"lorsque la différence entre\nles proratas à prendre en considération n'atteint pas dix pour cent"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-13ef5fc4b9b18ea93bfe19d9","quote":"Cette disposition n'est pas applicable en\ncas de révision d'un prorata estimé provisoirement d'après les prévisions d'exploitation."},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0fc589c935fbfd436368cb3d","quote":"§ 2. L'assujetti peut renoncer à la dispense de révision prévue au § 1er, à condition que cette renonciation"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0fc589c935fbfd436368cb3d","quote":"à condition que cette renonciation\ns'étende sur cinq années consécutives au moins"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0fc589c935fbfd436368cb3d","quote":"et qu'elle soit portée à la connaissance de l'administration\ndans la feuille de calcul dont il s'agit à l'article 15, dernier alinéa."},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bcba80b05aeef0890e7dda7f","quote":"Le Ministre des Finances ou son délégué peuvent, dans les cas qu'ils déterminent, déroger aux articles 5, § 1,\n4°, 10, § 1er, 5°, 12 et 15 à 17."},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-bcba80b05aeef0890e7dda7f","quote":"(Le texte de l’AR n° 3, art. 18, al. 1 est applicable à partir du 01.01.2011"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-919c51fa1c92eb134966ce91","quote":"(Le texte de l’AR n° 3, art. 17 est applicable à partir du 01.01.1971"}],"actor":{"text":"A taxable person that deducts by general prorata and would have to revise deductions under arts. 15 and 16 of royal decree no. 3.","evidenceIds":["e2","e6"]},"action":{"text":"Is dispensed from the revision of arts. 15 and 16 when the difference between the proratas to compare does not reach ten per cent.","evidenceIds":["e2","e6","e7"]},"conditions":[{"text":"The waiver of the dispensation is valid only if it covers at least five consecutive years and is made known to the administration in the calculation sheet of art. 15, last paragraph (art. 17 § 2).","evidenceIds":["e4","e9","e10","e11"]},{"text":"The Minister of Finance or the minister's delegate may derogate from arts. 15 to 17 in the cases they determine (art. 18, first paragraph); no such derogation is recorded here.","evidenceIds":["e12"]}],"exceptions":[{"text":"The dispensation does not apply to the revision of a prorata estimated provisionally from operating forecasts (art. 17 § 1, second sentence).","evidenceIds":["e3","e8"]}],"timing":[{"text":"Art. 17 applies from 1 January 1971 according to the publisher's note in both archived texts.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Threshold: a difference between the proratas of less than ten per cent ('niet tien percent bereikt'; 'n'atteint pas dix pour cent'); minimum waiver period five consecutive years.","evidenceIds":["e2","e7","e4","e10"]}],"limitations":["Supersedes on 2026-12-11 lk-6efe058e-ee2b-4a8a-980c-2b784465b959 (see relationships), carrying forward its only part not already recorded elsewhere, art. 17. Evidence e7, e8 and e10 are that record's e11, e14 and e12 (French FisconetPlus collection, secondary); e1-e4 quote the Dutch FisconetPlus text of royal decree no. 3 registered as LEGISLATION (vat-royal-decree-3); e5, e6, e9, e11 and e12 add French wording read in the collection.","Arts. 12-16 of royal decree no. 3 (prorata definition, exclusions, notification, yearly communication with calculation sheet, capital-goods revision) are recorded from vat-royal-decree-3 in lk-4ddd6b35-a1f8-476a-807a-9ad0401b0d7a, lk-e756d723-a00b-47e0-bbfa-98e99aca33d9 and lk-9f1b2fae-9c5f-4a53-9ba0-5ea424a96a00, including the art. 15, second paragraph start-year rule.","Both archived texts are FisconetPlus unofficial coordinations, not the Belgian Official Gazette; force on 11 December 2026 and amendments after the coordinations' dates were not verified. VAT Code art. 46 and any ministerial derogation under art. 18 were not read.","For Flie: most construction companies only make taxable operations and do not use a prorata. Flie does not compute deduction ratios; this is background for the company's accountant only.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SUPERSEDES","target":"lk-6efe058e-ee2b-4a8a-980c-2b784465b959","evidenceIds":["e7","e8","e10"],"note":"Narrowed successor: carries forward art. 17 (ten per cent dispensation and its waiver), the only part of the compound arts. 12-17 record not already recorded from the LEGISLATION source; arts. 12-16 are covered by lk-4ddd6b35, lk-e756d723 and lk-9f1b2fae."},{"type":"EXCEPTION_TO","target":"lk-9f1b2fae-9c5f-4a53-9ba0-5ea424a96a00","evidenceIds":["e2","e6"],"note":"Art. 17 § 1 dispenses from the revisions of arts. 15 and 16, which that record states."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e13","e14"],"note":"Art. 17 of royal decree no. 3 applies from 1 January 1971; art. 18, first paragraph, which allows derogations and is quoted as a condition, applies in its printed text from 1 January 2011. Arts. 15 and 16, to which art. 17 refers, were changed later (from 1 January 2024 and 3 January 2025 according to the Dutch text); this record does not state their content. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2

- inputSha256: `f82f488a5e0c39ac5e9cfd1957af5b0d6c1bcb8a40fee470e8711f8d74fdd15a`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-c516ceee66aee5d783a96545 (context), vat-royal-decree-3/p-4e113f74759e7e2e57f1a68f (cited), vat-royal-decree-3/p-f335057a1d01b2c3a2adc7c7 (cited), vat-royal-decree-3/p-a39ea699d1d6f307a0b8ce63 (cited), vat-royal-decree-3/p-0206eed09bdd7a66095fd298 (cited), vat-royal-decree-3/p-9eb900ce133a2644c65ee883 (context), vat-royal-decree-3/p-9297b53f86ef70b63e8403b3 (context), vat-royal-decree-3/p-60b2fe31ad61302678134aec (cited), vat-royal-decree-3/p-366a776c4664c6d9debe0bb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2","kind":"deadline","title":"Royal decree no. 3 on VAT deductions arts. 18 and 18bis: the Minister of Finance may deviate from several rules and sets how deductions are revised when activity changes; a mixed taxable person may instead deduct by actual use after a prior notice through the royal decree no. 10 declaration, before the end of the first return period of the year (or of the period of start or change), effective indefinitely and binding until at least 31 December of the third year; it then reports yearly the share of input VAT used for deductible, non-deductible and mixed sectors and the special ratios applied","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-4e113f74759e7e2e57f1a68f","quote":"Door of vanwege de Minister van Financiën kan, in de door of namens hem te bepalen gevallen, worden afgeweken van de artikelen 5, § 1, 4°, 10, § 1, 5°, 12 en 15 tot 17."},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-4e113f74759e7e2e57f1a68f","quote":"De wijze van herziening van de aftrek wordt bepaald door of vanwege de Minister van Financiën:"},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-a39ea699d1d6f307a0b8ce63","quote":"op grond van een voorafgaande kennisgeving aan de administratie belast met de belasting over de toegevoegde waarde, het recht op aftrek uitoefenen volgens het werkelijk gebruik van de goederen en diensten of een deel ervan."},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-a39ea699d1d6f307a0b8ce63","quote":"De belastingplichtige verstuurt de in het eerste lid bedoelde kennisgeving uiterlijk vóór het einde van het eerste aangiftetijdvak van het lopende kalenderjaar"},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-a39ea699d1d6f307a0b8ce63","quote":"De belastingplichtige kan ten vroegste op 31 december van het derde jaar dat volgt op de datum van uitwerking van die kennisgeving terug zijn recht op aftrek uitoefenen volgens het in artikel 46, § 1, van het Wetboek bedoelde algemeen verhoudingsgetal"},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-0206eed09bdd7a66095fd298","quote":"deelt bovendien jaarlijks de volgende gegevens mee bij de indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte met betrekking tot het eerste kwartaal of één van de eerste drie maanden van het lopende kalenderjaar:"},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-0206eed09bdd7a66095fd298","quote":"3° één of meerdere bijzondere verhoudingsgetallen die van toepassing zijn op de in de bepaling onder 2°, c), bedoelde handelingen"},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-a39ea699d1d6f307a0b8ce63","quote":"vóór het einde van het aangiftetijdvak waarin de aanvang of de wijziging van zijn activiteit plaatsvindt."},{"id":"e9","sourceId":"vat-royal-decree-3","passageId":"p-a39ea699d1d6f307a0b8ce63","quote":"De in het eerste lid bedoelde kennisgeving heeft uitwerking voor een onbepaalde duur vanaf 1 januari van het betrokken kalenderjaar"},{"id":"e10","sourceId":"vat-royal-decree-3","passageId":"p-f335057a1d01b2c3a2adc7c7","quote":"Tekst met ingang van 10.01.2026"},{"id":"e11","sourceId":"vat-royal-decree-3","passageId":"p-60b2fe31ad61302678134aec","quote":"10.01.2026 (art. 14, art. 18bis en art. 18ter)"}],"actor":{"text":"A taxable person that also performs operations without a right to deduct.","evidenceIds":["e3"]},"action":{"text":"May deduct according to the actual use of goods and services after a prior notice, and then reports yearly data in its return.","evidenceIds":["e3","e6","e7"]},"conditions":[{"text":"The Minister of Finance may deviate from arts. 5, § 1, 4°, 10, § 1, 5°, 12 and 15 to 17 and sets the revision method when a person starts or stops non-deductible operations or switches between actual use and the general ratio.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Notice before the end of the first return period of the current calendar year (or of the period in which the activity starts or changes); effective indefinitely; return to the general ratio at the earliest on 31 December of the third year after it took effect.","evidenceIds":["e4","e5","e8","e9"]},{"text":"Yearly data in the return for the first quarter or one of the first three months.","evidenceIds":["e6"]}],"limitations":["Research package rq-8e4962b856c6241b9f957ba35c932aa7. Assigned passages cited: p-4e113f74759e7e2e57f1a68f, p-a39ea699d1d6f307a0b8ce63, p-0206eed09bdd7a66095fd298.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","Art. 18bis, §§ 3-4 (outside the package) were not read for this proposition; propositions lk-c0332389-1c02-4a20-803d-6cf748788e47 and lk-b68e7a09-68b0-43c6-a185-755829fa64f7 record §§ 3-4 and §§ 6-7 from the same source. The yearly data list is summarised.","For Flie: no feature; accounting matter.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e10","e11"],"note":"Latest start among the parts: the current text of art. 18bis of royal decree no. 3 (royal decree of 17 December 2025). The start is the one FisconetPlus shows above the article. Art. 18 is older (first paragraph from 1 January 2011), and art. 18bis was first inserted from 1 January 2023 in another wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-48b177b4-479a-4123-899c-9115c414bd08

- inputSha256: `f02b89f069ef78490881a908f3f8dce42c680b9358790052b97db47694e2658f`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-0630e45742ee0dbba0fff7df (cited), vat-rates-royal-decree-20-coordinated/p-19f7fc600bfeb259fa4d9e92 (cited), vat-rates-royal-decree-20-coordinated/p-836fc34beeca72f146b36aa4 (context), vat-rates-royal-decree-20-coordinated/p-c300fe2d77c0b8f154142fdc (context), vat-rates-royal-decree-20-coordinated/p-5adf841453ef5ebc44177ebd (context), vat-rates-royal-decree-20-coordinated/p-554072a0f5ac50a8a293c5f8 (cited), vat-rates-royal-decree-20-coordinated/p-3b406ed7601b3fe836becedf (context), vat-rates-table-a-xxxvii/p-fbe8718b968bf79978dadcc0 (context), vat-rates-table-a-xxxvii/p-e88556ca91b989798839e4c7 (cited), vat-rates-table-a-xxxvii/p-2b490b1a53ecb10ec4cf30ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48b177b4-479a-4123-899c-9115c414bd08","kind":"threshold","title":"Rubric XXXVII § 1: 6% VAT applies to demolishing a building and rebuilding a dwelling on the same cadastral parcel for a natural-person client who will use it as sole and mainly own home with immediate domicile and a total habitable surface of at most 200 m2; the client sends a declaration (with national register and telephone number, all owners and shares, address, cadastral data, permit and contract copies) to the electronic address set by the Finance Minister before VAT becomes chargeable and gives the contractor a copy; VAT must become chargeable by 31 December of the year of first occupation; invoices state the justifying elements and the declaration relieves the contractor of rate liability (royal decree no. 20, table A, rubric XXXVII § 1)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw."},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"als enige woning en hoofdzakelijk als eigen woning"},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde."},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten"},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;"},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief."},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;"},{"id":"e10","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"gehele of gedeeltelijke reiniging van een woning;"},{"id":"e11","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;"},{"id":"e12","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-0630e45742ee0dbba0fff7df","quote":"XXXVII. Afbraak en heropbouw van woningen."},{"id":"e13","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-0630e45742ee0dbba0fff7df","quote":"Tekst met ingang van 02.03.2026"},{"id":"e14","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"- de omgevingsvergunning;"},{"id":"e15","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;"},{"id":"e16","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen"},{"id":"e17","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht."},{"id":"e18","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen;"},{"id":"e19","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;"},{"id":"e20","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"- het (de) aannemingscontract(en);"},{"id":"e21","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-554072a0f5ac50a8a293c5f8","quote":"- Bijlage, tabel A, rubriek XXXVII (taalfout in § 7, enkel in de Nederlandse tekst)"},{"id":"e22","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-554072a0f5ac50a8a293c5f8","quote":"Wijzigt met ingang van 02.03.2026"},{"id":"e23","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-e88556ca91b989798839e4c7","quote":"werd vervangen (Art. 53, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)"}],"actor":{"text":"Natural-person client (bouwheer) who has a building demolished and a dwelling rebuilt; the contractors invoicing those works.","evidenceIds":["e1"]},"action":{"text":"The client sends the declaration with the required data and copies of the environmental permit and contract(s) before VAT becomes chargeable and hands a copy to each contractor; contractors state on their invoices, based on that copy, the elements justifying 6%.","evidenceIds":["e4","e5","e6","e8","e14","e18","e20"]},"conditions":[{"text":"The rebuilt dwelling is on the same cadastral parcel, used at first occupation as sole and mainly own home by the client who takes up domicile without delay, with at most 200 m2 total habitable surface.","evidenceIds":["e1","e2","e3","e19"]},{"text":"For the sole-home test, other dwellings held by inheritance (co-ownership, bare ownership, usufruct) and a previous own home sold by 31 December of the year after first occupation are disregarded.","evidenceIds":["e11","e17"]}],"exceptions":[{"text":"Not covered: works not concerning the dwelling itself (landscaping, gardens, fences), pools, saunas, mini-golf, tennis courts and similar, cleaning, and the specific part of fossil-fuel central heating.","evidenceIds":["e9","e10","e15","e16"]},{"text":"Except collusion or manifest non-compliance, the client's declaration relieves the contractor of rate liability.","evidenceIds":["e8"]}],"timing":[{"text":"Declaration before VAT becomes chargeable; VAT must become chargeable at the latest on 31 December of the year of first occupation. The coordination labels the rubric text as the version from 2 March 2026 (a version note of the coordination, not a statement of when the regime started). The coordination's recent-changes list (an editorial note) says the change with effect from 2 March 2026 is a language correction in § 7 of the Dutch text only; lk-2a54079a-88ee-4434-820a-5de1c195729e (from the per-rubric FisconetPlus page vat-rates-table-a-xxxvii) records that the rubric was replaced from 29 July 2025.","evidenceIds":["e4","e7","e12","e13","e21","e22"]}],"quantities":[{"text":"Maximum 200 m2 total habitable surface.","evidenceIds":["e3"]}],"limitations":["Research package rq-5c7493a8c152dfd6d6a978070b64bd00. Passages cited: p-19f7fc600bfeb259fa4d9e92.","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","Rubric XXXVII heading and \"Tekst met ingang van 02.03.2026\" read in p-0630e45742ee0dbba0fff7df (outside the package). Existing propositions on the 2024 bill (chamber-55-3697-016, for example lk-98fe4203-4ba9-42c9-a202-6077e6342cbd and lk-77ac6592-0c37-4daa-b121-88714e32f0c7) describe the earlier bill text and refer to a separate archived table source (vat-rates-table-a-xxxvii); this proposition records the current coordinated royal decree text. Earlier versions were not compared here.","Total habitable surface is defined in § 7 (p-d916d78f32747bf92642d3da, outside the package): sum of living rooms measured inside the walls, rooms of at least 4 m2 and 2 m high, rooms used for an economic activity included.","The declaration contains the client's national register number: Flie should store at most that a declaration copy was received and its date, not the copy itself, unless the company decides otherwise for its VAT file.","LR5 improvement 2026-12-11: further conditions of the § 1 rate in the same rubric, not restated here: § 5 (the own-home conditions must continue until 31 December of the fifth year after first occupation, with a declaration within three months and repayment by fifths; lk-4b0ef572-e1c6-427a-a231-72c89909e111) and § 8 (the sole-home condition is assessed per client-builder, with the split of the taxable amount by ownership shares; lk-22d0563e-29e3-45bf-bff8-1055426a6daf).","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e23"],"note":"Table A, rubric XXXVII of royal decree no. 20, including § 1, was replaced by art. 53 of the Act of 18 July 2025 with effect from 29 July 2025 (art. 55). An earlier wording of the rubric applied before. The change of 2 March 2026 only corrected the Dutch wording of § 7. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4b0ef572-e1c6-427a-a231-72c89909e111

- inputSha256: `f39e5b0d575305e4583be43a5844c8d9f358dbd2ff59e4c1973961f9aaad14ea`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-8d7d4fc28e3cf4a49919a7c5 (context), vat-rates-royal-decree-20-coordinated/p-1ef8ab027ea0fddc98612ba8 (cited), vat-rates-royal-decree-20-coordinated/p-56516fef9992820a566b7c26 (context), vat-rates-table-a-xxxvii/p-fbe8718b968bf79978dadcc0 (context), vat-rates-table-a-xxxvii/p-e88556ca91b989798839e4c7 (cited), vat-rates-table-a-xxxvii/p-2b490b1a53ecb10ec4cf30ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b0ef572-e1c6-427a-a231-72c89909e111","kind":"deadline","title":"Rubric XXXVII § 5: the own-home conditions for a client-builder (§ 1) or natural-person buyer (§ 3) must stay fulfilled until at least 31 December of the fifth year after first occupation; if a change ends them, that person declares it to the Finance electronic address within three months and repays the VAT benefit for the year of change and the remaining years at one fifth per year, except death or duly justified force majeure (royal decree no. 20, table A, rubric XXXVII § 5)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-1ef8ab027ea0fddc98612ba8","quote":"31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de bouwheer-natuurlijke persoon;"},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-1ef8ab027ea0fddc98612ba8","quote":"maakt de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;"},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-1ef8ab027ea0fddc98612ba8","quote":"het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijfde per jaar."},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-1ef8ab027ea0fddc98612ba8","quote":"De in het tweede lid, 2°, bedoelde terugstorting wordt niet uitgevoerd in geval van overlijden van de bouwheer-natuurlijke persoon of van de verkrijger-natuurlijke persoon of bij elk behoorlijk verantwoord geval van overmacht"},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-1ef8ab027ea0fddc98612ba8","quote":"31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de verkrijger-natuurlijke persoon."},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-1ef8ab027ea0fddc98612ba8","quote":"binnen de termijn bedoeld in 1°"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-1ef8ab027ea0fddc98612ba8","quote":"dat hem definitief verhindert nog te voldoen aan de voorwaarden"},{"id":"e8","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-e88556ca91b989798839e4c7","quote":"werd vervangen (Art. 53, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)"}],"actor":{"text":"Natural-person client-builder (§ 1) or buyer (§ 3) who obtained 6% under rubric XXXVII.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Keep the own-home conditions met for the minimum period; on a change ending them, declare it within three months and repay the benefit pro rata.","evidenceIds":["e1","e2","e3","e5","e6"]},"exceptions":[{"text":"No repayment on death or duly justified force majeure that definitively prevents meeting the conditions.","evidenceIds":["e4","e7"]}],"timing":[{"text":"Minimum period: until 31 December of the fifth year after first occupation; declaration and repayment within three months of the change.","evidenceIds":["e1","e2","e5","e6"]}],"quantities":[{"text":"Repayment: one fifth of the benefit per remaining year, including the year of change.","evidenceIds":["e3"]}],"limitations":["Research package rq-5c7493a8c152dfd6d6a978070b64bd00. Passages cited: p-1ef8ab027ea0fddc98612ba8.","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","Rubric XXXVII heading and \"Tekst met ingang van 02.03.2026\" read in p-0630e45742ee0dbba0fff7df (outside the package). Existing propositions on the 2024 bill (chamber-55-3697-016, for example lk-98fe4203-4ba9-42c9-a202-6077e6342cbd and lk-77ac6592-0c37-4daa-b121-88714e32f0c7) describe the earlier bill text and refer to a separate archived table source (vat-rates-table-a-xxxvii); this proposition records the current coordinated royal decree text. Earlier versions were not compared here.","This duty falls on the client or buyer, not the contractor; Flie has no role beyond informing.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e8"],"note":"Table A, rubric XXXVII of royal decree no. 20, including § 5, was replaced by art. 53 of the Act of 18 July 2025 with effect from 29 July 2025 (art. 55). An earlier wording of the rubric applied before. The change of 2 March 2026 only corrected the Dutch wording of § 7. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4ddd6b35-a1f8-476a-807a-9ad0401b0d7a

- inputSha256: `41e34bb78f3388059961039670486e83648a74658976de93c23feb532fb994ac`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-7aa01d120d3d5ec68ca58d4f (context), vat-royal-decree-3/p-fbf508876d0d8471419a933e (cited), vat-royal-decree-3/p-4c7776019885b982f6f4598c (cited), vat-royal-decree-3/p-8c1c6dc76e5e99c17b14fd8a (context), vat-royal-decree-3/p-71544cfb96ea595e46ca3f3a (context), vat-royal-decree-3/p-b4c7a46c0c15d2d8fd6d2382 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-4ddd6b35-a1f8-476a-807a-9ad0401b0d7a","kind":"definition","title":"Royal decree no. 3 on VAT deductions arts. 12-13: the general deduction ratio of VAT Code art. 46, § 1 is a percentage with as numerator the yearly total of operations giving a right to deduct and as denominator that total plus operations without a right to deduct, both excluding VAT; sales of used capital goods, incidental immovable and financial income, and foreign-establishment operations are left out","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-fbf508876d0d8471419a933e","quote":"met als teller, het totaalbedrag, vastgesteld per kalenderjaar, van de handelingen, waarvoor aanspraak op aftrek bestaat;"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-fbf508876d0d8471419a933e","quote":"met als noemer, het totaalbedrag, vastgesteld per kalenderjaar, zowel van de handelingen opgenomen in de teller als van de handelingen waarvoor geen aanspraak op aftrek bestaat."},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-fbf508876d0d8471419a933e","quote":"De van de handelingen geheven belasting is niet begrepen in de bedragen bedoeld in 1° en 2°."},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-4c7776019885b982f6f4598c","quote":"1° de opbrengst van het afstoten van bedrijfsmiddelen die door de belastingplichtige in zijn bedrijf werden gebruikt;"},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-4c7776019885b982f6f4598c","quote":"2° de opbrengsten van en de inkomsten uit onroerende en uit financiële verrichtingen, tenzij die verrichtingen behoren tot een specifieke economische activiteit van dien aard;"},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-4c7776019885b982f6f4598c","quote":"wanneer ze worden verricht door een bedrijfszetel die onderscheiden is van de in België gevestigde zetel"},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-b4c7a46c0c15d2d8fd6d2382","quote":"Wijzigt met ingang van 01.01.2012:\n- art. 21 (tweede lid, 3°, opgeheven)\n- titel: “Afdeling VI. – Bijzondere bepaling” (ingevoegd)\n- art. 21bis (ingevoegd)"},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-fbf508876d0d8471419a933e","quote":"artikel 12 is van toepassing met ingang van 01.01.1971"},{"id":"e9","sourceId":"vat-royal-decree-3","passageId":"p-4c7776019885b982f6f4598c","quote":"artikel 13, lid 1, 2° is van toepassing met ingang van 01.01.1993"}],"actor":{"text":"A mixed taxable person deducting under the general ratio.","evidenceIds":["e1"]},"action":{"text":"Calculates the general ratio per calendar year as defined.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Excluded: proceeds of disposing of capital goods used in the business; income from immovable and financial operations unless they are a specific economic activity; operations abroad by a separate establishment whose costs the Belgian seat does not bear directly.","evidenceIds":["e4","e5","e6"]}],"limitations":["Research package rq-8e4962b856c6241b9f957ba35c932aa7. Assigned passages cited: p-fbf508876d0d8471419a933e, p-4c7776019885b982f6f4598c.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","Calculation and rounding of the ratio are set by the Minister of Finance (not read).","For Flie: no feature; accounting matter.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e7","e8","e9"],"note":"The archived list of changes to royal decree no. 3 goes back to 1 January 2012 and names no change to arts. 12 and 13, so this wording applies at least from then. It is probably older: FisconetPlus dates art. 12 from 1 January 1971 and point 2° of art. 13 from 1 January 1993, but gives no date for the repeal of point 4° of art. 13."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5d8421d8-40f0-417d-9327-46af04576cae

- inputSha256: `6b561d1bcf7cbedd28640e171e8ad625499a80d4b4ad8d45fd3039192126ee17`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-a99ea70bbc14ed68f07b74f9 (context), vat-rates-royal-decree-20-coordinated/p-4245f0e983fd09cb389b3348 (cited), vat-rates-royal-decree-20-coordinated/p-f28ccbca03deb6c33de4c2c9 (context), vat-rates-table-a-xxxi/p-02740017e0d7acb82b1d6a76 (context), vat-rates-table-a-xxxi/p-8f708916146447fc63d156cd (cited), vat-rates-table-a-xxxi/p-b8234317afcb46006e975329 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d8421d8-40f0-417d-9327-46af04576cae","kind":"definition","title":"Rubric XXXI covers: converting, finishing, fitting out, repairing and maintaining (not cleaning) immovable property; supplying movable goods fixed so they become immovable; supplying and attaching parts of central heating or air conditioning, sanitary, electrical (not lighting fixtures and lamps), bell, fire and burglar alarm and house telephone installations; kitchen and bathroom cabinets, sinks, washbasins, hoods and fans; external shutters and roller blinds; wall and floor coverings; attaching, repairing and maintaining those goods; and making staff available for these works (royal decree no. 20, table A, rubric XXXI § 3)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4245f0e983fd09cb389b3348","quote":"het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;"},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4245f0e983fd09cb389b3348","quote":"prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;"},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4245f0e983fd09cb389b3348","quote":"van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4245f0e983fd09cb389b3348","quote":"van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;"},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4245f0e983fd09cb389b3348","quote":"van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;"},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4245f0e983fd09cb389b3348","quote":"die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4245f0e983fd09cb389b3348","quote":"de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen."},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4245f0e983fd09cb389b3348","quote":"van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw"},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4245f0e983fd09cb389b3348","quote":"van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;"},{"id":"e10","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4245f0e983fd09cb389b3348","quote":"van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;"},{"id":"e11","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4245f0e983fd09cb389b3348","quote":"het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;"},{"id":"e12","sourceId":"vat-rates-table-a-xxxi","passageId":"p-8f708916146447fc63d156cd","quote":"Tabel A, rubriek XXXI, met ingang van 01.01.1993 [het artikel werd gewijzigd (Art. 2, A t/m O, KB 29.12.1992)]"}],"actor":{"text":"Contractors and the tax administration applying rubric XXXI (and rubrics referring to its § 3, 3° to 6°).","evidenceIds":["e1"]},"action":{"text":"Treat as covered operations: works on immovable property (not cleaning); goods fixed so as to become immovable; supply and attachment of the listed installation parts and fixed kitchen or bathroom furniture and external shutters; supply and laying of wall and floor coverings; attaching, repairing and maintaining those goods; and making staff available for these operations.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"exceptions":[{"text":"Lighting fixtures and lamps are excluded from electrical-installation parts.","evidenceIds":["e4"]}],"limitations":["Research package rq-5c7493a8c152dfd6d6a978070b64bd00. Passages cited: p-4245f0e983fd09cb389b3348.","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","Several other rubrics (XXXII, XXXIII, XXXVI, XXXVII and table B X and XI) refer to \"rubriek XXXI, § 3, 3° tot 6°\"; this list therefore matters beyond rubric XXXI.","Second-opinion note: lk-6e4071da-627e-41f9-9efe-eafec4d8edc5 (from the per-rubric FisconetPlus page vat-rates-table-a-xxxi) summarises the same § 3 list and records that its wording is unchanged since 1 January 1993; this proposition gives the list in detail from the coordination.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-01-01","evidenceIds":["e12"],"note":"The list of operations in Table A, rubric XXXI, § 3 of royal decree no. 20 applies from 1 January 1993 (royal decree of 29 December 1992, art. 2). The text of § 3 is the same in every archived version since then, apart from spacing. The rate and dwelling conditions of the other paragraphs changed later and are covered by other records. The source is an unofficial FisconetPlus history."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5fa860c0-9733-4295-870d-02999252b09c

- inputSha256: `57fc382501c1874c2e60a4df48f8bc56f59df2d748266ebd5de76e6959b9dd95`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-19f7fc600bfeb259fa4d9e92 (context), vat-rates-royal-decree-20-coordinated/p-836fc34beeca72f146b36aa4 (cited), vat-rates-royal-decree-20-coordinated/p-8befb19796c04ce194973073 (context), vat-rates-royal-decree-20-coordinated/p-1ef8ab027ea0fddc98612ba8 (context), vat-rates-royal-decree-20-coordinated/p-56516fef9992820a566b7c26 (cited), vat-rates-royal-decree-20-coordinated/p-d916d78f32747bf92642d3da (context), vat-rates-royal-decree-20-coordinated/p-c300fe2d77c0b8f154142fdc (context), vat-rates-royal-decree-20-coordinated/p-0630e45742ee0dbba0fff7df (cited), vat-rates-royal-decree-20-coordinated/p-5adf841453ef5ebc44177ebd (context), vat-rates-royal-decree-20-coordinated/p-554072a0f5ac50a8a293c5f8 (cited), vat-rates-royal-decree-20-coordinated/p-3b406ed7601b3fe836becedf (context), vat-rates-table-a-xxxvii/p-fbe8718b968bf79978dadcc0 (context), vat-rates-table-a-xxxvii/p-e88556ca91b989798839e4c7 (cited), vat-rates-table-a-xxxvii/p-2b490b1a53ecb10ec4cf30ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5fa860c0-9733-4295-870d-02999252b09c","kind":"threshold","title":"Rubric XXXVII § 2: 6% VAT applies to demolishing a building and rebuilding a dwelling on the same cadastral parcel that the client lets as a dwelling to, or under a management mandate with, a social rental agency or approved social-housing body for at least fifteen years; the client sends a declaration to the Finance electronic address before VAT becomes chargeable and gives contractors a copy; VAT must become chargeable by 31 December of the year of first occupation; invoices state the justifying elements (royal decree no. 20, table A, rubric XXXVII § 2)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur aan of door tussenkomst van een in het tweede lid, 1°, bedoeld organisme en gelegen op hetzelfde kadastraal perceel als dat gebouw."},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;"},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"dat dat gebouw bedoeld is om gedurende een periode van ten minste vijftien jaar"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);"},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;"},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief."},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;"},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-56516fef9992820a566b7c26","quote":"blijven vervuld gedurende een periode die ten vroegste eindigt op 31 december van het vijftiende jaar volgend op het jaar van de eerste ingebruikneming of eerste inbezitneming van de woning."},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-56516fef9992820a566b7c26","quote":"tot beloop van een vijftiende per jaar."},{"id":"e10","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde."},{"id":"e11","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-0630e45742ee0dbba0fff7df","quote":"Tekst met ingang van 02.03.2026"},{"id":"e12","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"in het kader van een door de bouwheer toegekend beheersmandaat aan een sociaal verhuurkantoor"},{"id":"e13","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;"},{"id":"e14","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"gehele of gedeeltelijke reiniging van een woning;"},{"id":"e15","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen"},{"id":"e16","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling"},{"id":"e17","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-836fc34beeca72f146b36aa4","quote":"de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen;"},{"id":"e18","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-56516fef9992820a566b7c26","quote":"maakt de bouwheer of de verkrijger daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;"},{"id":"e19","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-56516fef9992820a566b7c26","quote":"stort de bouwheer of de verkrijger, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat"},{"id":"e20","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-56516fef9992820a566b7c26","quote":"De in het tweede lid, 2°, bedoelde storting wordt niet uitgevoerd bij elk behoorlijk verantwoord geval van overmacht dat de bouwheer of de verkrijger definitief verhindert nog te voldoen aan de voorwaarden"},{"id":"e21","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-554072a0f5ac50a8a293c5f8","quote":"- Bijlage, tabel A, rubriek XXXVII (taalfout in § 7, enkel in de Nederlandse tekst)"},{"id":"e22","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-554072a0f5ac50a8a293c5f8","quote":"Wijzigt met ingang van 02.03.2026"},{"id":"e23","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-e88556ca91b989798839e4c7","quote":"werd vervangen (Art. 53, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)"}],"actor":{"text":"Client (bouwheer) rebuilding a dwelling for long-term social letting; the contractors.","evidenceIds":["e1"]},"action":{"text":"The client sends the declaration before VAT becomes chargeable and gives each contractor a copy; contractors state the justifying elements on their invoices based on it.","evidenceIds":["e4","e6","e10","e17"]},"conditions":[{"text":"After the works the client lets the dwelling to, or via a management mandate with, a social rental agency, approved social-housing company or other legal person with a social purpose, for at least fifteen years.","evidenceIds":["e2","e3","e12"]}],"exceptions":[{"text":"Works not concerning the dwelling itself, pools and similar, cleaning and fossil-fuel heating parts are excluded; the declaration relieves the contractor except collusion or manifest non-compliance.","evidenceIds":["e6","e7","e13","e14","e15","e16"]},{"text":"The repayment under § 6 is not due in a duly justified case of force majeure that definitively prevents the client from still meeting the conditions.","evidenceIds":["e20"]}],"timing":[{"text":"VAT must become chargeable by 31 December of the year of first occupation. Under § 6 the letting condition must hold until at least 31 December of the fifteenth year after first occupation; on a change the client notifies within three months and repays one fifteenth of the benefit per remaining year.","evidenceIds":["e5","e8","e9","e18","e19"]},{"text":"The coordination labels the rubric text as the version from 2 March 2026 (a version note of the coordination, not a statement of when the regime started). The coordination's recent-changes list (an editorial note) says the change with effect from 2 March 2026 is a language correction in § 7 of the Dutch text only; lk-2a54079a-88ee-4434-820a-5de1c195729e (from the per-rubric FisconetPlus page vat-rates-table-a-xxxvii) records that the rubric was replaced from 29 July 2025.","evidenceIds":["e11","e21","e22"]}],"quantities":[{"text":"Minimum letting period fifteen years.","evidenceIds":["e3","e8"]}],"limitations":["Research package rq-5c7493a8c152dfd6d6a978070b64bd00. Passages cited: p-836fc34beeca72f146b36aa4. Context: § 6 p-56516fef9992820a566b7c26 and heading p-0630e45742ee0dbba0fff7df (outside the package).","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","Rubric XXXVII heading and \"Tekst met ingang van 02.03.2026\" read in p-0630e45742ee0dbba0fff7df (outside the package). Existing propositions on the 2024 bill (chamber-55-3697-016, for example lk-98fe4203-4ba9-42c9-a202-6077e6342cbd and lk-77ac6592-0c37-4daa-b121-88714e32f0c7) describe the earlier bill text and refer to a separate archived table source (vat-rates-table-a-xxxvii); this proposition records the current coordinated royal decree text. Earlier versions were not compared here.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e23"],"note":"Table A, rubric XXXVII of royal decree no. 20, including § 2, was replaced by art. 53 of the Act of 18 July 2025 with effect from 29 July 2025 (art. 55). An earlier wording of the rubric applied before. The change of 2 March 2026 only corrected the Dutch wording of § 7. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7fd2c282-17b7-4fc2-a876-16e52ab9b59c

- inputSha256: `aa3ffe47f3662477ab13e730d8cd2134a5cd1aa395cc5a70639a195276bdfc71`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-44c2554b119f8ea51352cd3b (cited), vat-rates-royal-decree-20-coordinated/p-6456e0ac094e7f462666a7f8 (cited), vat-rates-royal-decree-20-coordinated/p-b3a0810501b3431454e17e68 (context), vat-rates-royal-decree-20-coordinated/p-280be7304e76c2be3e558788 (cited), vat-rates-royal-decree-20-coordinated/p-81c62db74182524f007f0545 (cited), vat-rates-royal-decree-20-coordinated/p-f2c4d4ebb9d287c0237fbc08 (context), vat-rates-royal-decree-20-coordinated/p-a67a481e82d1660d21602595 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7fd2c282-17b7-4fc2-a876-16e52ab9b59c","kind":"threshold","title":"Table B rubric XI §§ 1, 3 and 4: 12% VAT also applies to the sale (and real rights) of private dwellings let to listed public or social bodies and housing complexes let to the persons of rubric X § 1, A, d), to immovable leasing and letting of them, and to the same operations for dwellings let under a management mandate given to such a body; each time the acquirer, client or lessee files a declaration co-signed by the body with the control office before chargeability, gives the supplier a copy and files a certified lease copy within a month, and the supplier states the declaration on the invoice and sends a copy to the control office by the last working day of the following month (royal decree no. 20, table B, rubric XI §§ 1, 3 and 4)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"Het verlaagd tarief van 12 %. is van toepassing op de leveringen van de nagenoemde goederen bedoeld in artikel 1, § 9, van het Wetboek"},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"de privéwoningen die worden verhuurd aan navolgende publiekrechtelijke of privaatrechtelijke rechtspersonen en die door hen worden bestemd om te worden verhuurd :"},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"uiterlijk de laatste werkdag van de maand die volgt op de maand waarin de factuur met toepassing van het verlaagd tarief van 12 %. werd uitgereikt, moet de vervreemder een kopie van deze factuur toesturen naar het controlekantoor waaronder hij ressorteert."},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-280be7304e76c2be3e558788","quote":"Het verlaagd tarief van 12 % is van toepassing op de onroerende financieringshuur of onroerende leasing"},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-81c62db74182524f007f0545","quote":"die worden verhuurd in het kader van een beheersmandaat toegekend aan een in paragraaf 1, eerste lid, 1°, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon."},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-81c62db74182524f007f0545","quote":"een voor eensluidend verklaard afschrift van het verhuurcontract voorleggen bij het controlekantoor bedoeld in de bepaling onder a) binnen de maand vanaf de ondertekening van het contract;"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"deze verklaring moet eveneens worden ondertekend door laatstgenoemde;"},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"en op de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen, die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek, van de belasting zijn vrijgesteld, wanneer die goederen bestemd zijn voor de huisvesting in het kader van het sociaal beleid :"},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"de woningcomplexen die worden verhuurd aan de personen bedoeld in rubriek X, § 1, A, punt d)."},{"id":"e10","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"vooraleer de belasting opeisbaar wordt overeenkomstig artikel 17 van het Wetboek, bij het controlekantoor belast met de belasting over de toegevoegde waarde in het ambtsgebied waar hij zijn woonplaats of maatschappelijke zetel heeft, een verklaring indienen"},{"id":"e11","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"aan de vervreemder een kopie van de verklaring bedoeld in de bepaling onder a) overhandigen;"},{"id":"e12","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"de door de vervreemder uitgereikte factuur en het dubbel dat hij moet bewaren moet de datum en het referentienummer vermelden van de verklaring alsook de aanduiding van het controlekantoor bedoeld in de bepaling onder 1°, a);"},{"id":"e13","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-280be7304e76c2be3e558788","quote":"en op de onroerende verhuur bedoeld in artikel 44, § 3, 2°, d), van het Wetboek, die betrekking hebben op de onder paragraaf 1, eerste lid, bedoelde privéwoningen en woningcomplexen"},{"id":"e14","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-81c62db74182524f007f0545","quote":"de eigenaar voor wie andere werken in onroerende staat worden uitgevoerd dan bedoeld in paragraaf 2, tweede lid, 1°, moet een voor eensluidend verklaard afschrift van het verhuurcontract aan de dienstverrichter overhandigen;"},{"id":"e15","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-81c62db74182524f007f0545","quote":"Het verlaagd tarief van 12 %. is van toepassing op de in paragraaf 1, eerste lid, paragraaf 2, eerste lid, en paragraaf 3, eerste lid, bedoelde handelingen"},{"id":"e16","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-44c2554b119f8ea51352cd3b","quote":"met ingang van 01.01.2022 (Art. 70, W 21.12.2022))"}],"actor":{"text":"Sellers, lessors and contractors dealing with dwellings for social-policy housing (private initiative); the acquirer, client or lessee.","evidenceIds":["e1","e8"]},"action":{"text":"Apply 12% with the declaration, copy, lease-filing and invoice-copy formalities. Under § 4 (management mandate), an owner for whom other immovable work than construction or conversion is done hands the contractor a certified copy of the lease.","evidenceIds":["e1","e3","e6","e7","e10","e11","e12","e14"]},"conditions":[{"text":"Private dwellings let to the listed public or social bodies that let them in turn, housing complexes let to the persons of rubric X § 1, A, d), or dwellings and complexes let under a management mandate granted to a body of § 1, first paragraph, 1° (§ 4 then covers the operations of §§ 1, 2 and 3).","evidenceIds":["e2","e5","e9","e15"]},{"text":"Leasing and letting of such dwellings are also covered.","evidenceIds":["e4","e13"]}],"timing":[{"text":"Invoice copy to the control office by the last working day of the month after issue; lease copy within one month of signing.","evidenceIds":["e3","e6"]}],"limitations":["Research package rq-5c7493a8c152dfd6d6a978070b64bd00. Passages cited: p-6456e0ac094e7f462666a7f8, p-280be7304e76c2be3e558788, p-81c62db74182524f007f0545.","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","Mostly relevant to developers and landlords rather than contractors; listed for completeness of rubric XI.","Decision review, 9 December 2026: §§ 6 and 7 of the rubric were read and are not restated here. § 6 (letting period ending no earlier than 31 December of the fifteenth year after first occupation, declaration and repayment on a change) is in lk-c893d134-e9e2-4442-bb29-c7a6b01bc90e; the § 7 exclusions for immovable work not concerning the dwelling itself and for pools and similar installations are in lk-14a97316-9355-43da-8d01-170daf9fd85a.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e16"],"note":"Latest start among the parts used: Table B, rubric XI, § 1, first paragraph, 1°, f) and h) of royal decree no. 20 was replaced by the Act of 21 December 2022 with retroactive effect from 1 January 2022 (published 29 December 2022). The rubric has existed since 1 January 2017 and § 3 was replaced on 1 January 2019, so an earlier wording applied before. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8769c1df-123f-476a-83c4-1e2c3800abe9

- inputSha256: `65e395799874d90ffd7982d3ffd3f03be43e142d408b391d5dcb2c650d5364d2`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-1c5de353d154afceb9a2dca9 (context), vat-rates-royal-decree-20-coordinated/p-cde110b7e2f393bdee75150c (cited), vat-rates-royal-decree-20-coordinated/p-4ca9dcfb590facf03d5942e5 (cited), vat-rates-royal-decree-20-coordinated/p-0262d7c03466708a4a7c9e0b (context), vat-rates-royal-decree-20-coordinated/p-21e4af51c7fdee1071492cea (cited), vat-rates-royal-decree-20-coordinated/p-6fd12c0456a2033b9c34343c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8769c1df-123f-476a-83c4-1e2c3800abe9","kind":"threshold","title":"Rubric XXXIII: 6% VAT applies to immovable work (and rubric XXXI § 3, 3° to 6° operations) on housing complexes for disabled persons, invoiced to the public or private manager of an institution housing disabled persons durably by day and/or night with support from a recognised fund or agency, with a prescribed invoice statement; immovable leasing and letting of such complexes to that manager is also covered; the current text applies to operations whose VAT becomes chargeable from 1 January 2024 (royal decree no. 20, table A, rubric XXXIII §§ 1 and 4)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-cde110b7e2f393bdee75150c","quote":"de handelingen moeten worden verricht aan woningcomplexen bestemd om te worden gebruikt voor huisvesting van gehandicapten;"},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-cde110b7e2f393bdee75150c","quote":"de handelingen moeten worden verstrekt en gefactureerd aan een publiekrechtelijke of privaatrechtelijke persoon die een instelling beheert die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, personen met een handicap huisvest en die om deze reden een tegemoetkoming geniet van een fonds of een agentschap voor personen met een handicap dat door de bevoegde overheid is erkend"},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-cde110b7e2f393bdee75150c","quote":"de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-21e4af51c7fdee1071492cea","quote":"die betrekking hebben op woningcomplexen bestemd om te worden gebruikt voor de huisvesting van gehandicapten, wanneer de afnemer een in paragraaf 1, eerste lid, 2°, genoemde publiekrechtelijke of privaatrechtelijke persoon is."},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-21e4af51c7fdee1071492cea","quote":"Dit hoofdstuk is van toepassing op de handelingen bedoeld in de rubrieken XXXI, § 2 en XXXIII, § 1, van tabel A en rubriek X, § 1, van tabel B van de bijlage bij hetzelfde besluit waarvoor de belasting overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek opeisbaar is vanaf 1 januari 2024."},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-cde110b7e2f393bdee75150c","quote":"is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 3°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-cde110b7e2f393bdee75150c","quote":"is het verlaagd tarief van toepassing op de werken in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van het reinigen, en op de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°:"},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4ca9dcfb590facf03d5942e5","quote":"werk in onroerende staat en de andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;"},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-4ca9dcfb590facf03d5942e5","quote":"werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties."},{"id":"e10","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-21e4af51c7fdee1071492cea","quote":"opeisbaar is vanaf 1 januari 2024. (Art. 33, W 23.11.2023)"}],"actor":{"text":"Contractor performing immovable work on housing complexes for disabled persons.","evidenceIds":["e1"]},"action":{"text":"Apply the reduced rate to immovable work (cleaning excluded) and the rubric XXXI § 3, 3° to 6° operations when the work is on such complexes and is supplied and invoiced to the manager of the institution; state the justifying elements and prescribed statement on the invoice and copy.","evidenceIds":["e7","e1","e2","e3"]},"conditions":[{"text":"Leasing and letting of such complexes to that manager also qualify (§ 4).","evidenceIds":["e4"]}],"exceptions":[{"text":"Cleaning is excluded (§ 1). Under § 2 the reduced rate never applies to immovable work and other immovable operations that do not concern the dwelling itself (such as cultivation works, garden laying and fencing) or that concern swimming pools, saunas, midget-golf courses, tennis courts and similar installations.","evidenceIds":["e7","e8","e9"]},{"text":"Except collusion, the contractor is relieved of rate liability if the customer does not contest the invoice in writing.","evidenceIds":["e6"]}],"timing":[{"text":"According to the coordination's editorial footnote, which reproduces art. 33 of the Act of 23 November 2023, the amendment of § 1 by that Act applies to operations whose VAT becomes chargeable from 1 January 2024. The footnote is an annotation, not rule text.","evidenceIds":["e5"]}],"limitations":["Research package rq-5c7493a8c152dfd6d6a978070b64bd00. Passages cited: p-cde110b7e2f393bdee75150c, p-21e4af51c7fdee1071492cea.","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","§ 2 (exclusions, p-4ca9dcfb590facf03d5942e5) was read in the second-opinion review and is now cited. § 3 (supplies of such buildings to the same manager, p-0262d7c034…) is not covered here. The Act of 23 November 2023 is not in the archive; its art. 33 is known only from the coordination footnote. The 6% rate follows from the rubric being in table A (art. 1 of the decree), which the cited passages call \"het verlaagd tarief\".","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e10"],"note":"Latest start among the parts used: the current wording of Table A, rubric XXXIII of royal decree no. 20 applies where VAT becomes chargeable from 1 January 2024 (Act of 23 November 2023, art. 33). Other parts are older, so an earlier wording applied before. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-88533db6-90f7-41aa-a521-fb9ebe4debb2

- inputSha256: `8b15f17bd9d343f1360533e0b43c946cd5e5f78a4a0f829891c39d1cc688c741`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-3f2d4a351db405ca734254d5 (cited), vat-royal-decree-3/p-e192b918912c58bb54ac8bcf (cited), vat-royal-decree-3/p-65d8ccfdb7a00dc9062fed54 (context), vat-royal-decree-3/p-96e5c53838d8badc82bf7844 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-88533db6-90f7-41aa-a521-fb9ebe4debb2","kind":"obligation","title":"Royal decree no. 3 on VAT deductions art. 10, § 1: during the revision period the deduction on a capital good must be revised when it is used wholly or partly for private purposes or operations without (or with a different) right to deduct, when the calculation factors change, when it is the object of an operation giving a right to deduct after a limited deduction, when it ceases to exist in the business (unless sold with deduction right, destroyed or stolen), or when the person loses taxable status or keeps only exempt operations for immovable capital goods","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-e192b918912c58bb54ac8bcf","quote":"De in het vorige artikel bedoelde herziening moet worden verricht wanneer gedurende het in dat artikel bedoelde tijdvak:"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-e192b918912c58bb54ac8bcf","quote":"1° het bedrijfsmiddel door de belastingplichtige geheel of gedeeltelijk wordt gebruikt voor privé-doeleinden of ter verwezenlijking van handelingen die geen recht op aftrek verlenen, of die recht op aftrek verlenen in een andere verhouding dan die welke als grondslag heeft gediend voor de oorspronkelijke aftrek"},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-e192b918912c58bb54ac8bcf","quote":"deze bepaling geldt evenwel niet wanneer het hele privé-gebruik aanleiding geeft tot een belastbare levering in de zin van artikel 12, § 1, 1° of 2°, van het Wetboek;"},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-e192b918912c58bb54ac8bcf","quote":"2° enige wijziging is ingetreden in de factoren die, met inachtneming van de uitgeoefende economische activiteit, aan de berekening van de aftrek gedaan voor het bedrijfsmiddel ten grondslag hebben gelegen;"},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-e192b918912c58bb54ac8bcf","quote":"4° het bedrijfsmiddel ophoudt in de onderneming te bestaan of wanneer het niet meer gebruikt wordt voor de BTW-eenheid ingevolge de uittreding van één van haar leden"},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-e192b918912c58bb54ac8bcf","quote":"tenzij wordt aangetoond dat zulks het gevolg is van een handeling die recht op aftrek verleent of dat het bedrijfsmiddel vernietigd of ontvreemd werd;"},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-e192b918912c58bb54ac8bcf","quote":"5° iemand de hoedanigheid van belastingplichtige verliest of wanneer hij toetreedt tot een BTW-eenheid, of nog slechts handelingen verricht die geen recht op aftrek verlenen wat betreft de aan herziening onderworpen onroerende goederen uit hun aard en de zakelijke rechten, tenzij die goederen het voorwerp hebben uitgemaakt van een levering die recht op aftrek verleent of die zakelijke rechten met toepassing van de belasting werden overgedragen of wederovergedragen."},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-e192b918912c58bb54ac8bcf","quote":"3° het bedrijfsmiddel het voorwerp is van een handeling die recht op aftrek verleent en in de mate waarin de aftrek van de belasting geheven op dat goed een beperking heeft ondergaan andere dan die voortspruitend uit artikel 45, § 2, van het Wetboek;"},{"id":"e9","sourceId":"vat-royal-decree-3","passageId":"p-e192b918912c58bb54ac8bcf","quote":"In het geval van het 3° wordt het bedrag van de belasting, dat ingevolge de herziening in aftrek mag worden gebracht, beperkt tot het bedrag dat wordt bekomen door de maatstaf van heffing voor de levering te vermenigvuldigen met het tarief waartegen de belasting, waarvan de aftrek wordt herzien, werd berekend."},{"id":"e10","sourceId":"vat-royal-decree-3","passageId":"p-3f2d4a351db405ca734254d5","quote":"artikel 10 is van toepassing met ingang van 01.04.2007"}],"actor":{"text":"A taxable person holding a capital good during its revision period.","evidenceIds":["e1"]},"action":{"text":"Revises the deduction on the capital good when one of the listed events occurs.","evidenceIds":["e1"]},"conditions":[{"text":"Use wholly or partly for private purposes or for operations without (or with a different) right to deduct; a change in the calculation factors; an operation giving a right to deduct after a limited deduction; the good ceasing to exist in the business; loss of taxable status, joining a VAT unit or performing only non-deductible operations for immovable capital goods.","evidenceIds":["e2","e4","e5","e7","e8"]}],"exceptions":[{"text":"Not for private use that is entirely taxed as a supply under VAT Code art. 12, § 1, 1° or 2°; not when the good leaves the business through an operation giving a right to deduct, or was destroyed or stolen (to be shown).","evidenceIds":["e3","e6"]},{"text":"In the 3° case a limit on the deduction that results from VAT Code art. 45, § 2 does not count. In the 5° case no revision where the immovable goods were the object of a supply giving a right to deduct or the real rights were transferred or retransferred with VAT.","evidenceIds":["e8","e7"]}],"quantities":[{"text":"In the 3° case the VAT that may be deducted through the revision is capped at the taxable amount of the supply multiplied by the rate at which the revised VAT was calculated.","evidenceIds":["e9"]}],"limitations":["Research package rq-8e4962b856c6241b9f957ba35c932aa7. Assigned passages cited: p-e192b918912c58bb54ac8bcf.","Source: royal decree no. 3 of 10 December 1969 on VAT deductions, FisconetPlus unofficial coordination no. 12, last amended with effect from 20 February 2026 by the Act of 10 February 2026. Unofficial consolidation; amendments after that date were not verified.","Art. 10, §§ 2-3 (passages p-65d8ccfdb7a00dc9062fed54 and p-4b2faffdc329d8048e5794e8) deal only with VAT units and were read but not summarised. Art. 10 applies from 1 April 2007 per FisconetPlus's heading.","For Flie: a destroyed or stolen machine or vehicle does not trigger revision if shown; an incident record in Flie's equipment log could support the company's own evidence, but Flie makes no VAT claim.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e10","e1"],"note":"Start of the current text of art. 10 of royal decree no. 3 (Act of 27 April 2007, art. 103). The start is the one FisconetPlus shows above the article. The revision periods to which it refers (art. 9) changed later. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived coordination (last changes 20 February 2026); later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8defe6bf-980c-401c-b61d-2e3aa72976c5

- inputSha256: `ab748cd53b5dea82ce8e22f14660b5f338ab6d35748bddc9e7eb24a23846076a`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-8befb19796c04ce194973073 (context), vat-rates-royal-decree-20-coordinated/p-8d7d4fc28e3cf4a49919a7c5 (cited), vat-rates-royal-decree-20-coordinated/p-1ef8ab027ea0fddc98612ba8 (context), vat-rates-royal-decree-20-coordinated/p-56516fef9992820a566b7c26 (cited), vat-rates-royal-decree-20-coordinated/p-d916d78f32747bf92642d3da (context), vat-rates-table-a-xxxvii/p-fbe8718b968bf79978dadcc0 (context), vat-rates-table-a-xxxvii/p-e88556ca91b989798839e4c7 (cited), vat-rates-table-a-xxxvii/p-2b490b1a53ecb10ec4cf30ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8defe6bf-980c-401c-b61d-2e3aa72976c5","kind":"threshold","title":"Rubric XXXVII § 4: 6% VAT applies to demolishing a building and rebuilding a dwelling on the same cadastral parcel that the client lets as a dwelling to a natural person who takes up domicile there without delay, with a total habitable surface of at most 200 m2, with the same declaration, copy and invoice rules and chargeability by 31 December of the year of first occupation; under § 6 the letting must last until at least the end of the fifteenth year (royal decree no. 20, table A, rubric XXXVII § 4)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur en gelegen op hetzelfde kadastraal perceel als dat gebouw."},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"door de bouwheer als woning wordt verhuurd aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;"},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);"},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;"},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-56516fef9992820a566b7c26","quote":"paragraaf 3, tweede lid, 1°, b) en c), en paragraaf 4, tweede lid, 1°, blijven vervuld gedurende een periode die ten vroegste eindigt op 31 december van het vijftiende jaar"},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief."},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde."},{"id":"e10","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen;"},{"id":"e11","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;"},{"id":"e12","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"gehele of gedeeltelijke reiniging van een woning;"},{"id":"e13","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen"},{"id":"e14","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-56516fef9992820a566b7c26","quote":"binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;"},{"id":"e15","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-56516fef9992820a566b7c26","quote":"stort de bouwheer of de verkrijger, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijftiende per jaar."},{"id":"e16","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-56516fef9992820a566b7c26","quote":"De in het tweede lid, 2°, bedoelde storting wordt niet uitgevoerd bij elk behoorlijk verantwoord geval van overmacht"},{"id":"e17","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-e88556ca91b989798839e4c7","quote":"werd vervangen (Art. 53, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)"}],"actor":{"text":"Client (bouwheer) rebuilding a dwelling to let to a private tenant; the contractors.","evidenceIds":["e1"]},"action":{"text":"The client sends the declaration (with a copy of the environmental permit and the contracting agreements) to the electronic address designated by the Minister of Finance before the VAT becomes chargeable and gives the contractors a copy; the contractors state on their invoices and copies, on the basis of that copy, that the elements justifying the reduced rate are present.","evidenceIds":["e9","e4","e10"]},"conditions":[{"text":"After the works the dwelling is let by the client to a natural person who takes up domicile without delay, with at most 200 m2 habitable surface.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The reduced rate does not apply to works not concerning the dwelling itself, to pools, saunas, midget-golf courses, tennis courts and similar installations, to cleaning, or to the supply with fixing of the specific part of a fossil-fuel central-heating installation.","evidenceIds":["e6","e11","e12","e13"]},{"text":"Except in case of collusion or evident non-compliance with the invoice rule, the client's declaration relieves the contractor of liability for the determination of the rate.","evidenceIds":["e8"]}],"timing":[{"text":"VAT chargeable by 31 December of the year of first occupation; letting condition maintained until at least 31 December of the fifteenth year after first occupation (§ 6).","evidenceIds":["e5","e7"]},{"text":"If the letting conditions cease during that period, the client reports it by a declaration within three months from the start of the change and, within the same period, repays the tax benefit for the year of the change and the remaining years at one fifteenth per year; no repayment is due in a duly justified case of force majeure (§ 6).","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"Maximum 200 m2; fifteen-year minimum letting period.","evidenceIds":["e3","e7"]}],"limitations":["Research package rq-5c7493a8c152dfd6d6a978070b64bd00. Passages cited: p-8d7d4fc28e3cf4a49919a7c5, p-56516fef9992820a566b7c26 (§ 6, outside the package).","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","Rubric XXXVII heading and \"Tekst met ingang van 02.03.2026\" read in p-0630e45742ee0dbba0fff7df (outside the package). Existing propositions on the 2024 bill (chamber-55-3697-016, for example lk-98fe4203-4ba9-42c9-a202-6077e6342cbd and lk-77ac6592-0c37-4daa-b121-88714e32f0c7) describe the earlier bill text and refer to a separate archived table source (vat-rates-table-a-xxxvii); this proposition records the current coordinated royal decree text. Earlier versions were not compared here.","Total habitable surface is defined in § 7 (p-d916d78f32747bf92642d3da, outside the package): sum of living rooms measured inside the walls, rooms of at least 4 m2 and 2 m high, rooms used for an economic activity included.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e17"],"note":"Table A, rubric XXXVII of royal decree no. 20, including § 4, was replaced by art. 53 of the Act of 18 July 2025 with effect from 29 July 2025 (art. 55). An earlier wording of the rubric applied before. The change of 2 March 2026 only corrected the Dutch wording of § 7. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b4477854-c051-499f-8ed2-6c9db09540ee

- inputSha256: `c5c8e2f6f45759131c53aff36c37111b3f741f53301d2eb40b785d790f5b269f`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-f28ccbca03deb6c33de4c2c9 (cited), vat-rates-royal-decree-20-coordinated/p-54bd1a2150684d7730f6fc65 (cited), vat-rates-royal-decree-20-coordinated/p-6125da915453c1945fe84ed3 (cited), vat-rates-royal-decree-20-coordinated/p-65d28fa39dd7f5087db0f0ea (context), vat-rates-royal-decree-20-coordinated/p-1c5de353d154afceb9a2dca9 (cited), vat-rates-royal-decree-20-coordinated/p-cde110b7e2f393bdee75150c (context), vat-rates-royal-decree-20-coordinated/p-4245f0e983fd09cb389b3348 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4477854-c051-499f-8ed2-6c9db09540ee","kind":"threshold","title":"Rubric XXXII: 6% VAT applies to immovable work (and rubric XXXI § 3, 3° to 6° operations) on a dwelling specifically adapted for private use by a disabled person, let by a regional or approved social housing company, a public body or a recognised non-profit, foundation or social-enterprise cooperative to a disabled person receiving support, when invoiced to such a body with a prescribed invoice statement (contractor relieved of rate liability without written contest within one month); immovable leasing and letting of such buildings to those bodies is also covered (royal decree no. 20, table A, rubric XXXII §§ 1 and 4)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-54bd1a2150684d7730f6fc65","quote":"is het verlaagd tarief van toepassing op de werken in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van het reinigen, en op de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°:"},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-54bd1a2150684d7730f6fc65","quote":"een gewestelijke huisvestingsmaatschappij of een door haar of door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting;"},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-54bd1a2150684d7730f6fc65","quote":"de handelingen moeten worden verricht aan een woning die, in ieder geval na de uitvoering ervan, specifiek aangepast is om door een gehandicapte als privé-woning te worden gebruikt;"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-54bd1a2150684d7730f6fc65","quote":"aan een persoon met een handicap die een tegemoetkoming geniet van een fonds of een agentschap voor personen met een handicap dat door de bevoegde overheid is erkend;"},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-54bd1a2150684d7730f6fc65","quote":"de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:"},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-54bd1a2150684d7730f6fc65","quote":"is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 4°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-1c5de353d154afceb9a2dca9","quote":"§ 4. Het verlaagd tarief is eveneens van toepassing op de onroerende financieringshuur of onroerende leasing bedoeld in artikel 44, § 3, 2°, b), van het Wetboek en op de onroerende verhuur bedoeld in artikel 44, § 3, 2°, d), van het Wetboek, die betrekking hebben op gebouwen die specifiek aangepast zijn om door een gehandicapte als privéwoning te worden gebruikt, wanneer de afnemer een in paragraaf 1, eerste lid, 1°, genoemde maatschappij of instelling is die deze gebouwen verhuurt aan de in paragraaf 1, eerste lid, 3°, genoemde gehandicapten"},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-54bd1a2150684d7730f6fc65","quote":"een provincie, een intercommunale, een gemeente, een intercommunaal openbaar centrum voor maatschappelijk welzijn of een openbaar centrum voor maatschappelijk welzijn;"},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6125da915453c1945fe84ed3","quote":"werk in onroerende staat en de andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;"},{"id":"e10","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6125da915453c1945fe84ed3","quote":"werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties."},{"id":"e11","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-54bd1a2150684d7730f6fc65","quote":"een vereniging zonder winstoogmerk, een stichting van openbaar nut of een coöperatieve vennootschap erkend als sociale onderneming"},{"id":"e12","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-54bd1a2150684d7730f6fc65","quote":"Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat"},{"id":"e13","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-f28ccbca03deb6c33de4c2c9","quote":"En § 1, eerste lid, 1°, a), werd vervangen (Art. 67, W 21.12.2022, B.S. 29.12.2022, pg. 102555, Numac: 2022043130) eveneens met ingang van 01.01.2022 (Art. 70, W 21.12.2022)"}],"actor":{"text":"Contractor performing immovable work for a social housing company, public body or recognised non-profit in the housing policy for disabled persons.","evidenceIds":["e1","e2","e8","e11"]},"action":{"text":"Apply the reduced rate to immovable work (cleaning excluded) and the rubric XXXI § 3, 3° to 6° operations when the work is on a dwelling specifically adapted (at least after the work) for private use by a disabled person, intended to be let by the body to a disabled person receiving support from a recognised fund or agency, and invoiced to that body; state the justifying elements and the prescribed statement on the invoice and copy.","evidenceIds":["e1","e3","e4","e5","e12"]},"conditions":[{"text":"Immovable financial leasing, leasing and letting of such buildings also qualify when the customer is one of the listed bodies that lets the buildings to the disabled persons meant in § 1, first paragraph, 3° (§ 4).","evidenceIds":["e7"]}],"exceptions":[{"text":"Cleaning is excluded (§ 1). Under § 2 the reduced rate never applies to immovable work and other immovable operations that do not concern the dwelling itself (such as cultivation works, garden laying and fencing) or that concern swimming pools, saunas, midget-golf courses, tennis courts and similar installations.","evidenceIds":["e1","e9","e10"]},{"text":"Except collusion, the contractor is relieved of rate liability if the customer does not contest the invoice in writing as the statement provides (within one month from receipt of the invoice).","evidenceIds":["e6","e12"]}],"limitations":["Research package rq-5c7493a8c152dfd6d6a978070b64bd00. Passages cited: p-54bd1a2150684d7730f6fc65, p-1c5de353d154afceb9a2dca9.","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","§ 2 (exclusions, p-6125da915453c1945fe84ed3) was read in the second-opinion review and is now cited. § 3 (supplies of such dwellings to the same bodies, p-65d28fa39d…) is not covered here. The prescribed statement is quoted only in part. The 6% rate follows from the rubric being in table A (art. 1 of the decree), which the cited passages call \"het verlaagd tarief\". An editorial footnote says that until 30 June 2022 the earlier certificates could be used instead of the invoice statement; that period has ended.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e13"],"note":"Table A, rubric XXXII of royal decree no. 20 was changed by the Acts of 27 December 2021 and 21 December 2022, both with effect from 1 January 2022; the second Act is retroactive (published 29 December 2022). An earlier wording applied before. Until 30 June 2022 the old certificate could still replace the invoice statement. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c381475b-69f8-4224-baeb-a5ebe079d6c4

- inputSha256: `b4c072834c871d82e1da423ddd2209d81975c353cc55f510844e74d6daf8df26`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-f4bd8f84065a13f5216c0a2a (context), vat-rates-royal-decree-20-coordinated/p-d3948dc55d5b40e7c952b5cd (cited), vat-rates-royal-decree-20-coordinated/p-f976c11a07282e62a04bf282 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c381475b-69f8-4224-baeb-a5ebe079d6c4","kind":"threshold","title":"The standard Belgian VAT rate is 21%; by way of exception the reduced rates are 6% for goods and services in table A, 12% for table B and 0% for table C of the annex; the 6% rate may not be applied to table A services that are an accessory part of a complex contract mainly covering other services (royal decree no. 20, art. 1)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-d3948dc55d5b40e7c952b5cd","quote":"Het normale tarief van de belasting over de toegevoegde waarde voor goederen en diensten bedoeld in het Wetboek bedraagt 21 pct."},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-d3948dc55d5b40e7c952b5cd","quote":"6 pct. voor de goederen en diensten opgenomen in tabel A van de bijlage bij dit besluit."},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-d3948dc55d5b40e7c952b5cd","quote":"Dit verlaagd tarief mag evenwel niet toegepast worden als de diensten bedoeld in tabel A bijkomstig deel uitmaken van een complexe overeenkomst die hoofdzakelijk andere diensten tot voorwerp heeft;"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-d3948dc55d5b40e7c952b5cd","quote":"12 pct. voor de goederen en diensten opgenomen in tabel B van de bijlage bij dit besluit."},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-d3948dc55d5b40e7c952b5cd","quote":"0 pct. voor de goederen en diensten opgenomen in tabel C van de bijlage bij dit besluit."},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-d3948dc55d5b40e7c952b5cd","quote":"werd aangevuld met de bepaling onder c), met ingang van 01.04.2019 (Art. 2, KB 13.04.2019, B.S. 26.04.2019, pg. 40552)"}],"actor":{"text":"Taxable persons supplying goods and services in Belgium, including construction contractors.","evidenceIds":["e1"]},"action":{"text":"Charge VAT at 21% unless the supply is listed in table A (6%), table B (12%) or table C (0%) of the annex.","evidenceIds":["e1","e2","e4","e5"]},"exceptions":[{"text":"The 6% rate does not apply to table A services forming an accessory part of a complex contract mainly about other services.","evidenceIds":["e3"]}],"quantities":[{"text":"Rates: 21%, 6%, 12%, 0%.","evidenceIds":["e1","e2","e4","e5"]}],"limitations":["Research package rq-1617a79328003048c829e930d1a18b4d. Passages cited: p-d3948dc55d5b40e7c952b5cd.","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","Arts. 1bis and 1bis/1 (temporary energy rates, expired 31 March 2023; p-f976c11a07282e62a04bf282) were read and add nothing current. Flie should let the company pick the rate per invoice line with the legal basis it chose; it must not decide eligibility.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e6"],"note":"Latest start among the parts used: art. 1 c) of royal decree no. 20, the 0% rate, was added by the royal decree of 13 April 2019 with effect from 1 April 2019. The rates of 21%, 12% and 6% are older. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c893d134-e9e2-4442-bb29-c7a6b01bc90e

- inputSha256: `70e4a1da08d942242741ab50f31d9904b5078953fb69364806c4f0521bd0006c`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-f2c4d4ebb9d287c0237fbc08 (context), vat-rates-royal-decree-20-coordinated/p-78fd320ddea9e926703c99f6 (cited), vat-rates-royal-decree-20-coordinated/p-fe139117ed4674d5cbe6c622 (context), vat-rates-royal-decree-20-coordinated/p-0b97220a5e7cbe3ffebb5d70 (context), vat-rates-royal-decree-20-coordinated/p-ae1833ad6702d4b50f05944e (cited), vat-rates-royal-decree-20-coordinated/p-f9552c60631db71667f36c6e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c893d134-e9e2-4442-bb29-c7a6b01bc90e","kind":"deadline","title":"Table B rubric XI § 6: for the 12% social-housing rate the agreed letting period must end no earlier than 31 December of the fifteenth year after first occupation, fixed at the start of the lease or management mandate; if the conditions cease during that period, the parties file a signed declaration with the VAT control office within the month after the change and the acquirer, client, owner or lessee repays the benefit for that year and the remaining years at one fifteenth per year (royal decree no. 20, table B, rubric XI § 6)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-78fd320ddea9e926703c99f6","quote":"Om het verlaagd tarief te kunnen genieten eindigt de voorziene verhuurtermijn ten vroegste op 31 december van het vijftiende jaar volgend op het jaar waarin de eerste ingebruikneming van de woning of het woningcomplex bedoeld in de paragrafen 1 tot 4 heeft plaats gevonden."},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-78fd320ddea9e926703c99f6","quote":"In de gevallen bedoeld in de paragrafen 1 tot 3 wordt die minimum verhuurtermijn bij de aanvang van de verhuurovereenkomst vastgelegd en in het geval bedoeld in paragraaf 4 wordt die termijn vastgelegd bij de aanvang van het beheersmandaat."},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-78fd320ddea9e926703c99f6","quote":"hiervan binnen de maand die volgt op deze wijziging een verklaring indienen"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-78fd320ddea9e926703c99f6","quote":"het belastingvoordeel dat hij heeft genoten, terugstorten aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijftiende per jaar."},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-78fd320ddea9e926703c99f6","quote":"enerzijds, de verwerver, de bouwheer, de eigenaar of de leasingnemer en, anderzijds, de hoofdhuurder of, in voorkomend geval, de beheerder en de huurder bij het controlekantoor belast met de belasting over de toegevoegde waarde"},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-78fd320ddea9e926703c99f6","quote":"deze verklaring moet eveneens door de betrokken partijen worden ondertekend;"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-78fd320ddea9e926703c99f6","quote":"de verwerver, de bouwheer, de eigenaar of de leasingnemer het belastingvoordeel dat hij heeft genoten, terugstorten aan de Staat"},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-ae1833ad6702d4b50f05944e","quote":"Wijzigt met ingang van 01.01.2017:"},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-ae1833ad6702d4b50f05944e","quote":"- Bijlage, tabel B, rubriek XI. Huisvesting in het kader van het sociaal beleid - Privé-initiatief (nieuwe rubriek ingevoegd)"}],"actor":{"text":"Acquirer, client-builder, owner or lessee who obtained 12% under rubric XI, and the main tenant or manager and tenant.","evidenceIds":["e5","e7"]},"action":{"text":"Fix a letting period ending no earlier than the minimum; on a change ending the conditions, file the signed declaration within the month and repay the benefit pro rata.","evidenceIds":["e1","e2","e5","e3","e6","e4"]},"timing":[{"text":"Letting period until at least 31 December of the fifteenth year after first occupation; declaration within the month following the change.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Repayment one fifteenth per remaining year.","evidenceIds":["e4"]}],"limitations":["Research package rq-3011c6cf6591973dfec1573bab12bf29. Passages cited: p-78fd320ddea9e926703c99f6.","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","Applies to the owner side, not to the contractor; Flie has no direct role.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e8","e9"],"note":"Table B, rubric XI of royal decree no. 20 was inserted with effect from 1 January 2017. The archived list of changes shows later changes to §§ 1 to 3 but none to § 6; the 2017 text itself is not archived, so this rests on that list. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### vat-royal-decree-3 p-e5b6ab64d9164db0526469d0 (cited by lk-04ed0e39-fbf6-49f3-8e99-9a749f069387)

```text
Artikel 1
(De tekst van KB nr. 3, artikel 1, § 2, tweede lid, werd gewijzigd met ingang van 16.05.2014 (Art. 6, KB 24.01.2015, B.S. 20.02.2015 - Ed. 2, pg. 13872, erratum B.S. 17.04.2015, pg. 22342, vervangen door erratum B.S. 27.04.2015, pg. 23413))
[historiek]
```

### vat-royal-decree-3 p-9e181ed803d7d2d68ed3d501 (cited by lk-04ed0e39-fbf6-49f3-8e99-9a749f069387)

```text
§ 1. Onder voorbehoud van de toepassing van artikel 45, §§ 1bis, 2 en 3, van het Wetboek van de belasting over de toegevoegde waarde, brengt de belastingplichtige, onder de voorwaarden gesteld bij de artikelen 2 tot 4 van dit besluit, de belasting in aftrek geheven van de goederen en diensten die hij bestemt voor het verrichten van in artikel 45, § 1, 1° tot 5°, van het Wetboek bedoelde handelingen.
Indien de belastingplichtige in de uitoefening van zijn economische activiteit andere handelingen verricht waarvoor geen aanspraak op aftrek bestaat, gedraagt hij zich, voor het vaststellen van de te verrichten aftrek, naar het bepaalde in de artikelen 46 en 48 van het Wetboek en 12 tot 21 van dit besluit.
```

### vat-royal-decree-3 p-4db812f83d36959ffa5a3577 (cited by lk-04ed0e39-fbf6-49f3-8e99-9a749f069387)

```text
§ 2. Voor aftrek komt in geen geval in aanmerking de belasting geheven van de goederen en diensten die een belastingplichtige bestemt voor privé-doeleinden of voor andere doeleinden dan die van zijn economische activiteit.
Wanneer een goed of een dienst bestemd is om gedeeltelijk voor zulke doeleinden te worden gebruikt, is het recht op aftrek naar verhouding van dat gebruik uitgesloten. Die verhouding dient door de belastingplichtige te worden bepaald onder controle van de administratie belast met de belasting over de toegevoegde waarde.
[Top]
```

### vat-royal-decree-3 p-290839df8e4912b3201c878f (cited by lk-04ed0e39-fbf6-49f3-8e99-9a749f069387)

```text
Artikel 2
(De tekst van KB nr. 3, artikel 2, werd vervangen met ingang van 01.01.2013 (Art. 4, K.B. 30.04.2013, B.S. 08.05.2013))
[historiek]
Het recht op aftrek ontstaat:
1° ten aanzien van de belasting geheven van de aan de belastingplichtige geleverde goederen en verleende diensten, op het tijdstip waarop de belasting opeisbaar wordt krachtens de artikelen 16, § 1, 17, 22, § 1 en 22bis van het Wetboek;
2° ten aanzien van de belasting geheven van een handeling die de belastingplichtige verricht voor de behoeften van zijn economische activiteit en die wordt gelijkgesteld met een levering door artikel 12, § 1, eerste lid, 3° en 4°, van het Wetboek, of met een dienst door artikel 19, § 2, eerste lid, 1°, of § 3, van het Wetboek, op het tijdstip waarop de belasting opeisbaar wordt krachtens de artikelen 16, § 1, 17, 22, § 1 en 22bis van het Wetboek;
3° ten aanzien van de belasting geheven van een invoer, op het tijdstip waarop die belasting opeisbaar wordt krachtens artikel 24 van het Wetboek;
4° ten aanzien van de belasting geheven van een intracommunautaire verwerving, op het tijdstip waarop die belasting opeisbaar wordt krachtens artikel 25sexies van het Wetboek;
5° ten aanzien van de belasting geheven van een handeling die de belastingplichtige verricht voor de behoeften van zijn economische activiteit en die wordt gelijkgesteld met een intracommunautaire verwerving door artikel 25quater van het Wetboek, op het tijdstip waarop de belasting opeisbaar wordt krachtens artikel 25sexies van het Wetboek;
6° ten aanzien van de belasting die verschuldigd is of voldaan wordt in de omstandigheden bedoeld in artikel 58, § 4, 7°, tweede lid, van het Wetboek, op het tijdstip bepaald in artikel 58, § 4, 7°, derde lid, van het Wetboek;
7° ten aanzien van de belasting geheven van een handeling bedoeld in artikel 7, § 3, van het koninklijk besluit nr. 54 met betrekking tot de andere regeling van entrepot dan douane-entrepot bedoeld in artikel 39quater van het Wetboek van de belasting over de toegevoegde waarde, op het tijdstip waarop die belasting opeisbaar wordt krachtens artikel 9 van datzelfde besluit.
[Top]
```

### vat-royal-decree-3 p-3ccd374d0a85ceb5fa1d11d0 (context by lk-04ed0e39-fbf6-49f3-8e99-9a749f069387)

```text
Artikel 3
(Tekst met ingang van 01.01.2026)[historiek]
```

### vat-royal-decree-3 p-24275a7bc2e28c35d1baa3b8 (context by lk-04ed0e39-fbf6-49f3-8e99-9a749f069387)

```text
art. 21bis – art. 21ter – art. 21quater - art. 22 - art. 23
EERSTE AFDELING.
Voorwaarden waaraan het uitoefenen van het recht op aftrek onderworpen is.
```

### vat-royal-decree-3 p-a31c7e1581abbd546cd69e2f (context by lk-0558e72e-2d66-410d-a1da-62e6d02c86f1)

```text
§ 3. [...]
[Top]
```

### vat-royal-decree-3 p-9bed6a4138af7f903fe35306 (cited by lk-0558e72e-2d66-410d-a1da-62e6d02c86f1)

```text
Artikel 4
(De tekst van KB nr. 3, artikel 4 is van toepassing met ingang van 07.07.2003 (Art. 1, KB 16.06.2003, B.S. 27.06.2003))
[historiek]
De belastingplichtige oefent zijn recht op aftrek globaal uit door op het totaalbedrag van de belasting verschuldigd voor een aangiftetijdvak, het totaalbedrag toe te rekenen van de belasting waarvoor het recht op aftrek tijdens hetzelfde tijdvak is ontstaan en uitgeoefend kan worden krachtens artikel 3.
Wanneer de formaliteiten waaraan het uitoefenen van het recht op aftrek onderworpen is, niet tijdig worden vervuld en, in het bijzonder, wanneer de in artikel 3, § 1, 1°, bedoelde factuur werd uitgereikt na het verstrijken van de termijn voorgeschreven door artikel 4, § 1, van het koninklijk besluit nr. 1 van 29 december 1992, wordt dat recht uitgeoefend in de aangifte met betrekking tot het tijdvak waarin de formaliteiten worden vervuld of in een aangifte betreffende een volgend tijdvak, ingediend vóór het verstrijken van het derde kalenderjaar volgend op dat waarin de af te trekken belasting opeisbaar is geworden.
[Top]
AFDELING II.
Herziening van de aftrek ten aanzien van andere belasting dan die geheven van bedrijfsmiddelen.
```

### vat-royal-decree-3 p-e7ffb5dbd2713ae788cabe24 (context by lk-0558e72e-2d66-410d-a1da-62e6d02c86f1)

```text
Artikel 5
(De tekst van KB nr. 3, artikel 5, werd vervangen met ingang van 01.01.2011 (Art. 2, KB 19.12.2010, B.S. 24.12.2010))
[historiek]
```

### vat-royal-decree-3 p-71544cfb96ea595e46ca3f3a (context by lk-0558e72e-2d66-410d-a1da-62e6d02c86f1, lk-4ddd6b35-a1f8-476a-807a-9ad0401b0d7a)

```text
art. 21ter (nieuw artikel ingevoegd)
```

### vat-royal-decree-3 p-b4c7a46c0c15d2d8fd6d2382 (cited by lk-0558e72e-2d66-410d-a1da-62e6d02c86f1, lk-4ddd6b35-a1f8-476a-807a-9ad0401b0d7a)

```text
art. 21quater (nieuw artikel ingevoegd)
* KB van 18.12.2015 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 3, 18 en 22 met betrekking tot de belasting over de toegevoegde waarde (B.S. 28.12.2015 – Ed. 2, pg. 79604)
Wijzigt met ingang van 07.01.2016:
- art. 3 (§ 1, 1° en 7°, gewijzigd)
* KB van 24.01.2015 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 7, 9, 10, 11, 15, 19, 23, 24, 27, 31, 46, 47, 48, 50, 54 en 56 met betrekking tot de belasting over de toegevoegde waarde en het koninklijk besluit van 7 juni 2007 tot uitvoering van de artikelen 84quinquies tot 84decies van het wetboek van de belasting over de toegevoegde waarde (B.S. 20.02.2015 - Ed. 2, pg. 13872, erratum B.S. 17.04.2015, pg. 22342)
Wijzigt met ingang van 16.05.2014:
- art. 1 (§ 2, tweede, gewijzigd)
* KB van 30.04.2013 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 7, 10, 13, 14, 18, 19, 20, 22, 23, 24, 31, 39, 46, 48, 51, 53, 54 en 56 met betrekking tot de belasting over de toegevoegde waarde (B.S. 08.05.2013)
Wijzigt met ingang van 01.01.2013:
- art. 2 (artikel vervangen)
- art. 3 (§ 1, 1°, 5° en 7°, gewijzigd) [enkel de Franse tekst]
- art. 4 (tweede lid, gewijzigd) [enkel de Franse tekst]
- art. 11 (§ 4, eerste en tweede lid gewijzigd)
* KB van 09.01.2012 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 3 van 10 december 1969 met betrekking tot de aftrekregeling voor de toepassing van de belasting over de toegevoegde waarde (B.S. 23.01.2012)
Wijzigt met ingang van 01.01.2012:
- art. 21 (tweede lid, 3°, opgeheven)
- titel: “Afdeling VI. – Bijzondere bepaling” (ingevoegd)
- art. 21bis (ingevoegd)
[Top]
```

### vat-royal-decree-3 p-335762c2347866f117593430 (context by lk-24a93dce-647f-4b6e-9473-f15aa675253d)

```text
Artikel 11
(De tekst van KB nr. 3, artikel 11, § 5, tweede lid, werd gewijzigd (Art. 27, KB 17.12.2023, B.S. 22.12.2023, pg. 120969, Numac : 2023048329) met ingang van 01.01.2024 (Art. 36, eerste lid, KB 17.12.2023))
[historiek]
```

### vat-royal-decree-3 p-b759e9d21fd65b3cd5946c95 (cited by lk-24a93dce-647f-4b6e-9473-f15aa675253d)

```text
§ 1. De herziening bedoeld in artikel 10, § 1, 1°, die wordt berekend op de wijze bepaald in artikel 1, § 2, wordt verricht tot beloop van een vijfde, een vijftiende of een vijfentwintigste, volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting, voor ieder jaar waarin een wijziging in het gebruik intreedt.
In het geval bedoeld in artikel 9, § 4, eerste lid, 2°, wordt de herziening bedoeld in het eerste lid voor het tijdvak vanaf 1 januari van het jaar waarin de wijziging in het gebruik zich heeft voorgedaan tot het vijfentwintigste jaar dat volgt op de ingebruikneming van het goed, jaarlijks verricht tot beloop van een bedrag dat het resultaat is van de breuk met:
1° in de teller: het totale bedrag van de in aftrek gebrachte belasting dat nog niet aan herziening werd onderworpen op het moment van de wijziging in het gebruik;
2° in de noemer: het aantal nog niet verlopen jaren van de herzieningstermijn van vijfentwintig jaar op het moment van de wijziging in het gebruik.
Wanneer het bedrijfsmiddel geheel wordt gebruikt voor privédoeleinden of ter verwezenlijking van handelingen die geen recht op aftrek verlenen, wordt de herziening in eenmaal verricht, voor het jaar waarin de wijziging in het gebruik intreedt en voor de nog te lopen jaren.
```

### vat-royal-decree-3 p-270816a87a37e238023dfc21 (cited by lk-24a93dce-647f-4b6e-9473-f15aa675253d)

```text
§ 2. De bij artikel 10, § 1, 2°, bedoelde herziening wordt ieder jaar verricht tot beloop van een vijfde, een vijftiende of een vijfentwintigste volgens het geval, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting, overeenkomstig de regelen gegeven door of ter uitvoering van de artikelen 12 tot 21 van dit besluit.
```

### vat-royal-decree-3 p-599ea006efc01c22d788d40c (cited by lk-24a93dce-647f-4b6e-9473-f15aa675253d)

```text
§ 3. De bij artikel 10, § 1, 3° tot 5° en § 2, bedoelde herziening wordt in eenmaal verricht voor het jaar waarin de oorzaak van de herziening zich heeft voorgedaan en voor de nog te lopen jaren van het herzieningstijdvak tot beloop, volgens het geval, van een vijfde, een vijftiende of een vijfentwintigste per jaar:
1° in de gevallen bedoeld in artikel 10, § 1, 3°, van het bedrag van de belasting welke de in die bepaling bedoelde beperking van de aftrek heeft ondergaan;
2° in de gevallen bedoeld in artikel 10, § 1, 4° en 5° en § 2, van het bedrag van de oorspronkelijk in aftrek gebrachte belasting.
```

### vat-royal-decree-3 p-130e82c07914090e3eba3078 (context by lk-24a93dce-647f-4b6e-9473-f15aa675253d)

```text
§ 4. De belastingplichtige die de aftrek van de belasting geheven van onroerende bedrijfsmiddelen heeft verricht, is gehouden de boeken, de stukken, de facturen, de contracten, de rekeninguittreksels en de andere stukken, vermeld in artikel 60, §§ 1 en 4, van het Wetboek met betrekking tot de handelingen opgesomd in artikel 9, § 2, tweede lid, gedurende vijftien jaar te bewaren.
Die termijn bedraagt vijfentwintig jaar voor de boeken, documenten, facturen, contracten, stukken, rekeninguittreksels en andere documenten die betrekking hebben op de handelingen opgesomd in artikel 9, § 3.
De bewaringstermijnen bedoeld in het eerste en het tweede lid beginnen te lopen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, hun datum wat stukken betreft of het laatste jaar waarin een geïnformatiseerd systeem als bedoeld in artikel 60, § 4, derde lid, van het Wetboek, wordt gebruikt.
De bewaringstermijn begint evenwel te lopen vanaf 1 januari van het jaar waarin het bedrijfsmiddel in gebruik werd genomen, wanneer dat tijdstip valt na die welke worden bepaald in het derde lid.
```

### vat-royal-decree-3 p-60b2fe31ad61302678134aec (cited by lk-24a93dce-647f-4b6e-9473-f15aa675253d, lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a, lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2)

```text
Artikel 23
(De tekst van KB nr. 3, artikel 23 is van toepassing met ingang van 01.01.1971 (KB 10.12.1969))
[historiek]
Onze Minister van Financiën is belast met de uitvoering van dit besluit.
[Top]
Recente wijzigingen
Wet 10 FEBRUARI 2026. - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde (1) (B.S. 20.02.2026 Numac: 2026001291)
Wijzigt met ingang van 20.02.2026:
-art.6 (volledig)
-art.9 (§§2,3)
KB 17 december 2025. - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde, bl. 99208, Numac:2025009888
Wijzigingen met ingang van 01.01.2026 (art.3) en 10.01.2026 (art. 14, art. 18bis en art. 18ter)
* KB 15.12.2024 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 7, 22, 23, 44 en 56 met betrekking tot de belasting over de toegevoegde waarde (B.S. 24.12.2024, pg. 141348, Numac : 2024011655)
Wijzigt met ingang van 03.01.2025:
- art. 14 (§ 2, tweede lid, gewijzigd - enkel de Nederlandstalige tekst)
- art. 16 (eerste lid, gewijzigd)
- art. 18bis (§ 2, eerste lid, 1°, vervangen)
* KB 17.12.2023 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 2bis, 3, 14, 19, 22, 31, 41 en 44 met betrekking tot de belasting over de toegevoegde waarde en tot uitstel van de datum van inwerkingtreding van de wet van 12 maart 2023 tot modernisering van de btw-ketting en van de inning van fiscale en niet-fiscale schuldvorderingen binnen de FOD Financiën (B.S. 22.12.2023, pg. 120969, Numac: 2023048329 - Errata B.S. 01.03.2024, pg. 28826, Numac: 2024001948)
Wijzigt met ingang van 01.01.2024:
- art. 11 (§ 5, tweede lid, gewijzigd)
```

### vat-royal-decree-3 p-366a776c4664c6d9debe0bb2 (cited by lk-24a93dce-647f-4b6e-9473-f15aa675253d, lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a, lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2)

```text
- art. 14 (artikel hersteld)
- art. 15 (artikel vervangen)
- art. 18bis (§ 1, tweede, derde en vierde lid, gewijzigd; § 2, inleidende zin en § 2, 1°, gewijzigd; § 2, aangevuld; § 4, eerste lid, vervangen; § 8, ingevoegd)
* KB van 26.10.2022 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 10, 19, 22 en 59 met betrekking tot de belasting over de toegevoegde waarde (B.S. 10.11.2022 - Ed. 2, pg. 82151, Numac: 2022042522)
Wijzigt met ingang van 01.01.2023:
- art. 18bis (nieuw artikel ingevoegd)
- art. 18ter (nieuw artikel ingevoegd)
* KB van 11.12.2019 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 3 en 44 met betrekking tot de belasting over de toegevoegde waarde wat de registers in het kader van de regeling inzake voorraad op afroep, de herzieningen inzake onroerende bedrijfsmiddelen en de niet-proportionele fiscale geldboeten met betrekking tot overtredingen inzake de verplichting tot indiening van de btw-opgave van de intracommunautaire handelingen en de lijst van de intracommunautaire leveringen van nieuwe vervoermiddelen, betreft (KB 11.12.2019, B.S. 23.11.2019, pg. 116136)
Wijzigt met ingang van 02.01.2020:
- art. 9 (§ 2, tweede lid, 2° en 3°, gewijzigd)
- art. 20 (leden 1, 2 en 3, gewijzigd)
* KB van 12.05.2019 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 3 en 14 met betrekking tot de belasting over de toegevoegde waarde wat de herzieningen betreft (B.S. 27.05.2019, pg. 50443)
Wijzigt met ingang van 27.05.2019:
- art. 9 (artikel vervangen)
- art. 11 (§ 1, vervangen, §§ 2 en 3 gewijzigd en § 4 vervangen)
- art. 16 (artikel vervangen)
- art. 20 (eerste lid vervangen)
```

### vat-royal-decree-3 p-e4511c83df1f8a6ae82ab4ea (context by lk-24a93dce-647f-4b6e-9473-f15aa675253d)

```text
art. 21bis (§ 1, tweede lid, gewijzigd)
```

### vat-revisions-royal-decree-2019-05-12 p-a5b2eea4771183055b2031ea (context by lk-24a93dce-647f-4b6e-9473-f15aa675253d)

```text
Art. 9. Artikel 9, § 1, van het voormeld koninklijk besluit nr. 3, zoals gewijzigd bij artikel 1 van dit besluit, is van toepassing op de bedrijfsmiddelen waarvoor het recht op aftrek van de btw geheven van die bedrijfsmiddelen ten vroegste op 1 januari 2019 voor de eerste keer is ontstaan.
De bedrijfsmiddelen waarvan het recht op aftrek van de btw geheven van die bedrijfsmiddelen is ontstaan vóór 1 januari 2019, blijven onderworpen aan artikel 9, § 1, van het voormeld koninklijk besluit nr. 3 in de versie van kracht vóór de inwerkingtreding van dit besluit.
```

### vat-revisions-royal-decree-2019-05-12 p-52d8c04a67113936adb40c8c (cited by lk-24a93dce-647f-4b6e-9473-f15aa675253d)

```text
Art. 10. Dit besluit treedt in werking op de datum van de bekendmaking in het Belgisch Staatsblad.
```

### vat-revisions-royal-decree-2019-05-12 p-e3ed351bfb75f0106dbc99cf (context by lk-24a93dce-647f-4b6e-9473-f15aa675253d)

```text
Art. 11. De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 3 juli 1969, Belgisch Staatsblad van 17 juli 1969;
Wet van 14 oktober 2018, Belgisch Staatsblad van 25 oktober 2018;
- Koninklijk besluit nr. 3 van 10 december 1969, Belgisch Staatsblad van 12 december 1969;
- Koninklijk besluit nr. 14 van 3 juni 1970, Belgisch Staatsblad van 5 juni 1970;
- Koninklijk besluit van 31 maart 1978, Belgisch Staatsblad van 11 april 1978;
- Koninklijk besluit van 25 februari 1996, Belgisch Staatsblad van 5 maart 1996;
- Koninklijk besluit van 19 december 2010, Belgisch Staatsblad van 24 december 2010;
- Koninklijk besluit van 9 januari 2012, Belgisch Staatsblad van 23 januari 2012;
- Koninklijk besluit van 30 april 2013, Belgisch Staatsblad van 8 mei 2013;
- Gecoördineerde wetten op de Raad van State, koninklijk besluit van 12 januari 1973, Belgisch Staatsblad van 21 maart 1973.
```

### vat-royal-decree-3 p-15f80c1e3ca89d620df78b63 (context by lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a)

```text
§ 8. Belastingplichtigen die ook werkzaamheden of handelingen verrichten die niet als in artikel 2 van het Wetboek bedoelde handelingen worden aangemerkt, delen de in paragraaf 2 bedoelde inlichtingen eveneens jaarlijks op dezelfde wijze mee.
[Top]
```

### vat-royal-decree-3 p-a2f7e15f9a55fe653a436b5a (cited by lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a)

```text
Artikel 18ter
(Tekst met ingang van 10.01.2026)[historiek]
```

### vat-royal-decree-3 p-1b8ec3d2c35559a971fdf49a (cited by lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a)

```text
§ 1. Overeenkomstig artikel 46, § 2, tweede lid, van het Wetboek, kan de bevoegde dienst van de administratie belast met de belasting over de toegevoegde waarde waaronder de in afdeling IV bedoelde belastingplichtige ressorteert bij een met redenen omklede beslissing verplichten de aftrek toe te passen volgens het werkelijk gebruik van de goederen en diensten of een deel ervan, wanneer de toepassing van het in artikel 12 bedoelde algemeen verhoudingsgetal voor de toepassing van de aftrek leidt tot ongelijkheden bij de toepassing van de belasting, wanneer:
1° de economische activiteit een afdeling met recht op aftrek en een afdeling zonder recht op aftrek omvat die duidelijk van elkaar te onderscheiden zijn, in het bijzonder wanneer voor elke afdeling een afzonderlijke boekhouding wordt gevoerd;
2° de belastingplichtige, op het tijdstip waarop hij goederen of diensten verkrijgt, kan bepalen voor welke afdeling van zijn economische activiteit de goederen of diensten uitsluitend zijn bestemd;
3° het in artikel 12 bedoelde algemeen verhoudingsgetal niet kan worden toegepast omdat het moeilijk of onmogelijk is de noemer te bepalen van de breuk waaruit dit verhoudingsgetal wordt afgeleid.
```

### vat-royal-decree-3 p-1bfae1778ed62c7fa70468b4 (cited by lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a)

```text
§ 2. Wanneer de administratie belast met de belasting over de toegevoegde waarde beslist de belastingplichtige te verplichten de aftrek toe te passen volgens het werkelijk gebruik van de goederen en diensten of een deel ervan, stelt zij de belastingplichtige bij aangetekende zending van haar besluit in kennis.
Die beslissing vermeldt de feitelijke gegevens die de beslissing rechtvaardigen, inzonderheid de in paragraaf 1 bedoelde omstandigheid of omstandigheden, alsmede de datum waarop ze uitwerking heeft.
Die beslissing heeft uitwerking op de eerste dag van het aangiftetijdvak waarin de kennisgeving van deze beslissing heeft plaatsgevonden.
Die beslissing kan uitwerking hebben vóór de in het derde lid bedoelde datum wanneer blijkt dat de gegevens die door de belastingplichtige zijn meegedeeld in de aangiften bedoeld in artikel 1, eerste lid, 2, eerste lid of 7bis, van het koninklijk besluit nr. 10 van 29 december 1992 met betrekking tot de uitoefeningsmodaliteiten van de keuzen, de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde of in de aangiften bedoeld in de artikelen 2, § 2 en 4, § 1, van koninklijk besluit nr. 55 van 9 maart 2007 met betrekking tot de regeling voor belastingplichtigen die een btw-eenheid vormen, onjuist zijn.
```

### vat-royal-decree-3 p-933cb9c3ba62f7088d9522c6 (cited by lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a)

```text
§ 3. De minister van Financiën is gemachtigd, in de in paragraaf 1 bedoelde gevallen, een bedrijfssector of een bepaalde groep belastingplichtigen door middel van een circulaire te verplichten de aftrek toe te passen volgens het werkelijk gebruik van alle of een deel van de goederen en diensten.
[Top]
```

### vat-royal-decree-3 p-f6e05fab88fc1d9dded70856 (context by lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a)

```text
Artikel 19
(De tekst van KB nr. 3, artikel 19, is van toepassing met ingang van 01.01.1971 (KB 10.12.1969))
[historiek]
De belastingplichtige die de aftrek verricht volgens het werkelijk gebruik van de goederen en diensten, krachtens artikel 46, § 2, van het Wetboek, moet die aftrek herzien wanneer de goederen en diensten niet worden gebruikt in de bedrijfsafdeling waarvoor ze bestemd waren.
Die herziening heeft de terugstorting tot gevolg van de oorspronkelijk in aftrek gebrachte belasting wanneer de goederen en diensten, geheel of gedeeltelijk, worden overgebracht van een bedrijfsafdeling waarvan de handelingen recht op aftrek geven naar een bedrijfsafdeling waarvan de handelingen geen recht op aftrek geven. Ze heeft een bijkomende aftrek tot gevolg in het tegenovergestelde geval. Ten aanzien van de belasting geheven van bedrijfsmiddelen wordt de herziening verricht overeenkomstig artikel 20.
[Top]
```

### vat-royal-decree-3 p-9297b53f86ef70b63e8403b3 (context by lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a, lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2)

```text
Artikel 22
(De tekst van KB nr. 3, artikel 22, is van toepassing met ingang van 01.01.1971 (KB 10.12.1969))
[historiek]
Dit besluit treedt in werking op dezelfde datum als de wet van 3 juli 1969 tot invoering van het Wetboek van de belasting over de toegevoegde waarde.
[Top]
```

### vat-royal-decree-3 p-def6ad8cdfdaa49ee81d8424 (context by lk-411b106a-aa8e-4a5d-92b1-9a417f899964)

```text
Artikel 16
(De tekst van KB nr. 3, artikel 16, eerste lid, werd gewijzigd met ingang van 03.01.2025 (Art. 12, KB 15.12.2024, B.S. 24.12.2024, pg. 141348, Numac: 2024011655))
[historiek]
Ten aanzien van de belasting geheven van bedrijfsmiddelen, wordt de oorspronkelijke aftrek verricht aan de hand van het voorlopig verhoudingsgetal van het jaar waarin het recht op aftrek ontstaat. Die aftrek wordt herzien, op de wijze bepaald in artikel 46, § 1, vijfde lid, van het Wetboek, aan de hand van het definitieve verhoudingsgetal van het jaar waarin het bedrijfsmiddel in gebruik werd genomen. Die eerste herziening heeft betrekking op het totaalbedrag van de oorspronkelijk in aftrek gebrachte belasting.
De volgende herzieningen hebben jaarlijks betrekking op een vijfde, een vijftiende of een vijfentwintigste, volgens het onderscheid gemaakt in artikel 9, naargelang de aard en het gebruik van het goed, van het bedrag van de overeenkomstig het eerste definitieve verhoudingsgetal in aftrek gebrachte belasting. De belastingplichtige verricht deze herzieningen door dat verhoudingsgetal te vergelijken met het definitieve verhoudingsgetal van ieder van de vier, veertien of vierentwintig in aanmerking te nemen jaren.
[Top]
```

### vat-royal-decree-3 p-a7c5a4c45d5e9d88b22bd4dc (cited by lk-411b106a-aa8e-4a5d-92b1-9a417f899964)

```text
Artikel 17
(De tekst van KB nr. 3, artikel 17 is van toepassing met ingang van 01.01.1971 (KB 10.12.1969))
[historiek]
```

### vat-royal-decree-3 p-a41eaf4cdcb3eafe9491d056 (cited by lk-411b106a-aa8e-4a5d-92b1-9a417f899964)

```text
§ 1. De belastingplichtige is ervan ontheven de bij de artikelen 15 en 16 bedoelde herziening te verrichten, wanneer het verschil tussen de in aanmerking te nemen verhoudingsgetallen niet tien percent bereikt.
Deze bepaling vindt geen toepassing in geval van herziening van een verhoudingsgetal dat voorlopig werd geraamd uitgaande van de exploitatievooruitzichten.
```

### vat-royal-decree-3 p-c516ceee66aee5d783a96545 (cited by lk-411b106a-aa8e-4a5d-92b1-9a417f899964, lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2)

```text
§ 2. De belastingplichtige kan afzien van de ontheffing van de herzieningsplicht waarin § 1 voorziet, op voorwaarde dat hij zulks doet voor ten minste vijf achtereenvolgende jaren en daarvan kennis geeft aan de administratie in het berekeningsblad waarvan sprake in artikel 15, laatste lid.
[Top]
```

### vat-royal-decree-3 p-4e113f74759e7e2e57f1a68f (cited by lk-411b106a-aa8e-4a5d-92b1-9a417f899964, lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2)

```text
Artikel 18
(De tekst van KB nr. 3, artikel 18, eerste lid is van toepassing met ingang van 01.01.2011 (Art. 6, KB 19.12.2010, B.S. 24.12.2010))
[historiek]
Door of vanwege de Minister van Financiën kan, in de door of namens hem te bepalen gevallen, worden afgeweken van de artikelen 5, § 1, 4°, 10, § 1, 5°, 12 en 15 tot 17.
De wijze van herziening van de aftrek wordt bepaald door of vanwege de Minister van Financiën:
1° Wanneer iemand die uitsluitend handelingen verricht die recht op aftrek verlenen, tevens handelingen begint te stellen die geen recht op aftrek verlenen of een gedeelte van zijn economische activiteit stopzet;
2° wanneer iemand die zowel handelingen verricht die recht op aftrek verlenen als handelingen die geen recht op aftrek verlenen, uitsluitend handelingen begint te stellen die recht op aftrek verlenen;
3° wanneer een persoon die zowel handelingen verricht die recht op aftrek verlenen als handelingen die geen recht of aftrek verlenen, overgaat van de bij de artikelen 19 tot 21 van dit besluit bedoelde regeling waarbij de aftrek geschiedt volgens het werkelijke gebruik van de goederen en diensten, naar de regeling waarbij de aftrek geschiedt volgens het algemeen verhoudingsgetal, en omgekeerd;
[Top]
AFDELING V.
Bepalingen met betrekking tot de aftrek volgens het werkelijk gebruik van de goederen en diensten.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2a1d8b1b1ae07aefa32c4e05 (context by lk-411b106a-aa8e-4a5d-92b1-9a417f899964)

```text
Article 16
(Le texte de l’AR n° 3, art. 16, alinéa 1er, est modifié à partir du 03.01.2025 (Art. 12, AR 15.12.2024, M.B. 24.12.2024, p. 141348, Numac :
2024011655))
Pour les taxes ayant grevé les biens d'investissement, la déduction initiale s'opère selon le prorata provisoire
de l'année au cours de laquelle le droit à déduction prend naissance. Elle est revue, de la manière prévue à
l'article 46, § 1, alinéa 5, du Code, selon le prorata définitif de l'année au cours de laquelle le bien
d'investissement a été mis en service. Cette première révision porte sur la totalité des taxes initialement
déduites.
Les révisions ultérieures portent annuellement sur un cinquième, un quinzième ou un vingt-cinquième,
suivant la distinction faite à l'article 9, selon la nature ou l'affectation du bien, du montant des taxes déduites
selon le premier prorata définitif. L'assujetti les effectue en comparant ce prorata et le prorata définitif de
chacune des quatre, quatorze ou vingt-quatre années à prendre en considération.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-919c51fa1c92eb134966ce91 (cited by lk-411b106a-aa8e-4a5d-92b1-9a417f899964)

```text
Article 17
(Le texte de l’AR n° 3, art. 17 est applicable à partir du 01.01.1971 (AR 10.12.1969))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-13ef5fc4b9b18ea93bfe19d9 (cited by lk-411b106a-aa8e-4a5d-92b1-9a417f899964)

```text
§ 1er. L'assujetti est dispensé d'opérer la révision prévue par les articles 15 et 16 lorsque la différence entre
les proratas à prendre en considération n'atteint pas dix pour cent. Cette disposition n'est pas applicable en
cas de révision d'un prorata estimé provisoirement d'après les prévisions d'exploitation.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0fc589c935fbfd436368cb3d (cited by lk-411b106a-aa8e-4a5d-92b1-9a417f899964)

```text
§ 2. L'assujetti peut renoncer à la dispense de révision prévue au § 1er, à condition que cette renonciation
s'étende sur cinq années consécutives au moins et qu'elle soit portée à la connaissance de l'administration
dans la feuille de calcul dont il s'agit à l'article 15, dernier alinéa.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-bcba80b05aeef0890e7dda7f (cited by lk-411b106a-aa8e-4a5d-92b1-9a417f899964)

```text
Article 18
(Le texte de l’AR n° 3, art. 18, al. 1 est applicable à partir du 01.01.2011 (Art. 6, AR 19.12.2010, M.B. 24.12.2010))
Le Ministre des Finances ou son délégué peuvent, dans les cas qu'ils déterminent, déroger aux articles 5, § 1,
4°, 10, § 1er, 5°, 12 et 15 à 17.
Ils fixent les modalités de la révision des déductions :
1° lorsqu'une personne qui réalise exclusivement des opérations ouvrant droit à déduction, commence à
réaliser aussi des opérations n'ouvrant pas droit à déduction ou cesse d'exercer une partie de son
activité économique;
- AR n° 3 / 11 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 3 -
2° lorsqu'une personne qui réalise à la fois des opérations ouvrant droit à déduction et des opérations
n'ouvrant pas droit à déduction, commence à réaliser uniquement des opérations ouvrant droit à
déduction;
3° lorsqu'une personne qui réalise à la fois des opérations ouvrant droit à déduction et des opérations
n'ouvrant pas droit à déduction, passe du régime des déductions selon l'affectation réelle des biens et
des services, visé aux articles 19 à 21 du présent arrêté, au régime des déductions selon le prorata
général, et inversement;
Section V
Dispositions concernant la déduction selon l'affectation réelle
des biens et des services.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-fb26a5af1e160da17ce28c6c (context by lk-411b106a-aa8e-4a5d-92b1-9a417f899964)

```text
Article 18bis
Texte à partir du 10.01.2026
```

### vat-royal-decree-3 p-f335057a1d01b2c3a2adc7c7 (cited by lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2)

```text
Artikel 18bis
(Tekst met ingang van 10.01.2026) [historiek]
```

### vat-royal-decree-3 p-a39ea699d1d6f307a0b8ce63 (cited by lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2)

```text
§ 1. Overeenkomstig artikel 46, § 2, eerste lid, van het Wetboek kan iedere belastingplichtige die in het kader van zijn economische activiteit ook andere handelingen verricht dan handelingen waarvoor op grond van artikel 45 van het Wetboek aanspraak op aftrek bestaat, in afwijking van afdeling IV, op grond van een voorafgaande kennisgeving aan de administratie belast met de belasting over de toegevoegde waarde, het recht op aftrek uitoefenen volgens het werkelijk gebruik van de goederen en diensten of een deel ervan.
De belastingplichtige verstuurt de in het eerste lid bedoelde kennisgeving uiterlijk vóór het einde van het eerste aangiftetijdvak van het lopende kalenderjaar door middel van de aangifte bedoeld in artikel 1, 2 of 7bis van koninklijk besluit nr. 10 van 29 december 1992, met betrekking tot de uitoefeningsmodaliteiten van de keuzen, de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde.
De belastingplichtige die zijn economische activiteit aanvangt of zodanig wijzigt dat hij tegelijk ook andere handelingen verricht dan handelingen waarvoor op grond van artikel 45 van het Wetboek aanspraak op aftrek bestaat, verstuurt in afwijking van het tweede lid, de in het eerste lid bedoelde kennisgeving volgens dezelfde modaliteiten vóór het einde van het aangiftetijdvak waarin de aanvang of de wijziging van zijn activiteit plaatsvindt.
De in het eerste lid bedoelde kennisgeving heeft uitwerking voor een onbepaalde duur vanaf 1 januari van het betrokken kalenderjaar of, in het in het derde lid bedoelde geval, vanaf de eerste dag van de aanvang of wijziging van zijn activiteit. De belastingplichtige kan ten vroegste op 31 december van het derde jaar dat volgt op de datum van uitwerking van die kennisgeving terug zijn recht op aftrek uitoefenen volgens het in artikel 46, § 1, van het Wetboek bedoelde algemeen verhoudingsgetal, door middel van de in paragraaf 4 bedoelde kennisgeving.
```

### vat-royal-decree-3 p-0206eed09bdd7a66095fd298 (cited by lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2)

```text
§ 2. De belastingplichtige die de in paragraaf 1 bedoelde kennisgeving doet, deelt bovendien jaarlijks de volgende gegevens mee bij de indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte met betrekking tot het eerste kwartaal of één van de eerste drie maanden van het lopende kalenderjaar:
1° in voorkomend geval, het in artikel 46, § 1, derde lid, van het Wetboek bedoelde definitieve algemeen verhoudingsgetal van het voorafgaande kalenderjaar;
2° het aandeel, uitgedrukt in procenten, overeenkomstig de door de belastingplichtige op het moment van de kennisgeving gehanteerde criteria, van de aan de belastingplichtige in rekening gebrachte belasting op de handelingen die:
a) uitsluitend worden gebruikt voor de bedrijfsafdeling of de bedrijfsafdelingen waarvan de handelingen volledig recht op aftrek verlenen;
b) uitsluitend worden gebruikt voor de bedrijfsafdeling of de bedrijfsafdelingen waarvan de handelingen geen recht op aftrek verlenen;
c) tegelijkertijd worden gebruikt voor de onder a) en b) vermelde bedrijfsafdelingen;
3° één of meerdere bijzondere verhoudingsgetallen die van toepassing zijn op de in de bepaling onder 2°, c), bedoelde handelingen en, bij toepassing van meerdere bijzondere verhoudingsgetallen, het globale resultaat van de toepassing van die bijzondere verhoudingsgetallen op de aan de belastingplichtige in rekening gebrachte belasting op de handelingen die tegelijkertijd worden gebruikt voor de onder de bepaling onder 2°, a) en b) vermelde bedrijfsafdelingen.
In afwijking van het eerste lid, deelt de belastingplichtige deze gegevens mee, in het in paragraaf 1, derde lid bedoelde geval, bij de indiening van de aangifte bedoeld in artikel 53, § 1, eerste lid, 2°, van het Wetboek met betrekking tot het kwartaal waarin de aanvang of de wijziging van zijn activiteit plaatsvindt of, indien hij deze aangifte maandelijks indient, met betrekking tot een van de eerste twee maanden na de aanvang of de wijziging van zijn activiteit.
```

### vat-royal-decree-3 p-9eb900ce133a2644c65ee883 (context by lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2)

```text
§ 3. De belastingplichtige die nalaat de in paragraaf 1 bedoelde kennisgeving of de in paragraaf 2 bedoelde mededeling te doen, kan het recht op aftrek niet uitoefenen volgens het werkelijk gebruik van de goederen en diensten of een deel ervan vóór 1 januari van het volgende kalenderjaar en op voorwaarde dat hij vooraf een kennisgeving heeft verstuurd overeenkomstig paragraaf 1, lid 1 en 2.
```

### vat-rates-royal-decree-20-coordinated p-0630e45742ee0dbba0fff7df (cited by lk-48b177b4-479a-4123-899c-9115c414bd08, lk-5fa860c0-9733-4295-870d-02999252b09c)

```text
§ 2. Het verlaagd tarief van 6 pct. is in geen geval van toepassing op :
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
XXXVII. Afbraak en heropbouw van woningen.
Tekst met ingang van 02.03.2026 [historiek]
```

### vat-rates-royal-decree-20-coordinated p-19f7fc600bfeb259fa4d9e92 (cited by lk-48b177b4-479a-4123-899c-9115c414bd08, lk-5fa860c0-9733-4295-870d-02999252b09c)

```text
§ 1. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot en met het achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-royal-decree-20-coordinated p-836fc34beeca72f146b36aa4 (cited by lk-48b177b4-479a-4123-899c-9115c414bd08, lk-5fa860c0-9733-4295-870d-02999252b09c)

```text
§ 2. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur aan of door tussenkomst van een in het tweede lid, 1°, bedoeld organisme en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken, door de bouwheer als woning wordt verhuurd:
a) aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
b) in het kader van een door de bouwheer toegekend beheersmandaat aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw evenals, het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om gedurende een periode van ten minste vijftien jaar aan of door bemiddeling van een sociaal verhuurkantoor dan wel aan of door bemiddeling van een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te verhuren als woning en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-royal-decree-20-coordinated p-c300fe2d77c0b8f154142fdc (context by lk-48b177b4-479a-4123-899c-9115c414bd08, lk-5fa860c0-9733-4295-870d-02999252b09c)

```text
§ 1. Het verlaagd tarief van zes percent is van toepassing op:
1° de leveringen van nagenoemde goederen bedoeld in artikel 1, § 9, van het Wetboek alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, wanneer die goederen bestemd zijn voor de huisvesting in het kader van het sociaal beleid:
a) privéwoningen die worden geleverd en gefactureerd aan de gewestelijke huisvestingsmaatschappijen en aan de door hen of door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappijen voor sociale huisvesting, aan het Vlaams Woningfonds, "le Fonds du Logement des familles nombreuses de Wallonie" en het Woningfonds van het Brussels Hoofdstedelijk Gewest en die door deze maatschappijen of fondsen worden bestemd om te worden verhuurd;
b) privéwoningen die worden geleverd en gefactureerd aan de gewestelijke huisvestingsmaatschappijen, aan de door hen of door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappijen voor sociale huisvesting, aan het Vlaams Woningfonds, "le Fonds du Logement des Familles nombreuses de Wallonie" en het Woningfonds van het Brussels Hoofdstedelijk Gewest en die door deze maatschappijen of fondsen worden bestemd om te worden verkocht;
c) privéwoningen die worden geleverd en gefactureerd door de gewestelijke huisvestingsmaatschappijen, door de door hen of door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappijen voor sociale huisvesting en door het Vlaams Woningfonds, "le Fonds du Logement des Familles nombreuses de Wallonie" en het Woningfonds van het Brussels Hoofdstedelijk Gewest;
2° werk in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van het reinigen, en de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°, van tabel A met betrekking tot de onder 1° genoemde privéwoningen mits die worden verstrekt en gefactureerd aan de gewestelijke huisvestingmaatschappijen, aan de door hen of door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappijen voor sociale huisvesting en aan het Vlaams Woningfonds, "le Fonds du Logement des Familles nombreuses de Wallonie" en het Woningfonds van het Brussels Hoofdstedelijk Gewest;
3° de onroerende financieringshuur of onroerende leasing bedoeld in artikel 44, § 3, 2°, b), van het Wetboek en de onroerende verhuur bedoeld in artikel 44, § 3, 2°, d), van het Wetboek, die betrekking hebben op de onder 1° bedoelde privéwoningen wanneer de afnemer een gewestelijke huisvestingsmaatschappij, een door die maatschappij of door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of het Vlaams Woningfonds, "le Fonds du Logement des Familles nombreuses de Wallonie" en het Woningfonds van het Brussels Hoofdstedelijk Gewest is.
```

### vat-rates-royal-decree-20-coordinated p-5adf841453ef5ebc44177ebd (context by lk-48b177b4-479a-4123-899c-9115c414bd08, lk-5fa860c0-9733-4295-870d-02999252b09c)

```text
§ 3. Het verlaagd tarief is van toepassing op digitale publicaties die:
1° beantwoorden aan de voorwaarden bedoeld in paragraaf 1, 1° tot 3°;
2° beantwoorden aan de voorwaarde bedoeld in paragraaf 1, 4°, of die geregeld en voldoende worden bijgewerkt en geactualiseerd, inzonderheid door het toevoegen van nieuwe persartikels.
```

### vat-rates-royal-decree-20-coordinated p-554072a0f5ac50a8a293c5f8 (cited by lk-48b177b4-479a-4123-899c-9115c414bd08, lk-5fa860c0-9733-4295-870d-02999252b09c)

```text
§ 4. Het verlaagd tarief is niet van toepassing op digitale publicaties bedoeld in paragraaf 2, 1° tot 10°.
[Top]
Recente wijzigingen
*14 FEBRUARI 2026. - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat de hervorming van bepaalde btw-tarieven in het kader van het meerjarig begrotingsakkoord betreft (1), Numac : 2026001322
Wijzigt met ingang van 01.03.2026
- Bijlage, tabel A, rubriek XII
- Bijlage, tabel A, rubriek XXX
- Bijlage, tabel B, rubriek III
- Bijlage, tabel B, rubriek IV
* 10 FEBRUARI 2026. - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde (1)
Wijzigt met ingang van 02.03.2026
- Bijlage, tabel A, rubriek XXXVII (taalfout in § 7, enkel in de Nederlandse tekst)
* 19 DECEMBER 2025. - Wet tot wijziging van het Wetboek van de belasting over de toegevoegde waarde betreffende de plaats van sommige diensten en betreffende de winstmargeregeling op de levering van kunstvoorwerpen, voorwerpen voor verzamelingen en antiquiteiten (1), Numac: 2025009849
Wijzigt met ingang van 31.12.2025
- Bijlage, tabel A, rubriek XXI
* KB van 18.12.2025 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat de warmtepompen betreft, bl. 99235, Numac: 202509889
Wijzigt met ingang van 01.01.2026
- KB nr. 20 art. 1quater
* Wet van 18.07.2025 – Programmawet (W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac : 2025005578)
Wijzigt met ingang van 29.07.2025:
```

### vat-rates-royal-decree-20-coordinated p-3b406ed7601b3fe836becedf (context by lk-48b177b4-479a-4123-899c-9115c414bd08, lk-5fa860c0-9733-4295-870d-02999252b09c)

```text
- Bijlage, tabel A, rubriek XXXI (§ 4, 3°, ingevoegd)
- Bijlage, tabel A, rubriek XXXVII (rubriek vervangen)
- Bijlage, tabel B, rubriek VIII (rubriek opgeheven)
* Wet van 10.12.2024 - Wet tot verlenging van de overgangsregeling voor de toepassing van het verlaagd btw-tarief van 6 % bij afbraak en heropbouw van een woning (B.S. 24.12.2024, pg. 141323, Numac : 2024011074)
Wijzigt met ingang van 24.12.2024:
- Bijlage, tabel A, rubriek XXXVII (§ 3, eerste lid, 2° en § 8, 2°, gewijzigd)
* Wet van 12.05.2024 - Wet houdende diverse fiscale bepalingen (B.S. 29.05.2024, pg. 65677, Numac: 2024004641 - Err. B.S. 08.07.2024, pg. 81276, Numac: 2024006422)
Wijzigt met ingang van 01.06.2024:
- Bijlage, tabel A, rubriek XXXVII (rubriek vervangen)
* Wet van 22.12.2023 – Programmawet (B.S. 29.12.2023, pg. 123984, Numac: 2023048600)
Wijzigt met ingang van 01.01.2024:
- art. 1quater (artikel vervallen)
- art. 1quater/1 (artikel vervangen)
- Bijlage, tabel A, rubriek XXXVII (rubriek vervangen)
En wijzigt met ingang van 01.07.2023:
- art. 1quater (§ 7, opgeheven)
* Wet van 23.11.2023 - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde en houdende bijzondere invorderingsregels van het Wetboek van de inkomstenbelastingen 1992 (B.S. 01.12.2023, pg. 111953, Numac : 2023047474)
Wijzigt met ingang van 01.01.2024:
- Bijlage, tabel A, rubriek XXXI (§ 2, gewijzigd)
- Bijlage, tabel A, rubriek XXXIII (§ 1, gewijzigd)
```

### vat-rates-table-a-xxxvii p-fbe8718b968bf79978dadcc0 (context by lk-48b177b4-479a-4123-899c-9115c414bd08, lk-4b0ef572-e1c6-427a-a231-72c89909e111, lk-5fa860c0-9733-4295-870d-02999252b09c, lk-8defe6bf-980c-401c-b61d-2e3aa72976c5)

```text
§ 7. Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkant van de opgaande muren.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle privatieve woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-table-a-xxxvii p-e88556ca91b989798839e4c7 (cited by lk-48b177b4-479a-4123-899c-9115c414bd08, lk-4b0ef572-e1c6-427a-a231-72c89909e111, lk-5fa860c0-9733-4295-870d-02999252b09c, lk-8defe6bf-980c-401c-b61d-2e3aa72976c5)

```text
§ 8. De in de paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde voorwaarde met betrekking tot de enige woning, wordt, voor elke door die bepalingen bedoelde handeling, afzonderlijk geëvalueerd in hoofde van elke bouwheer of elke koper, ongeacht de bestaande juridische verhoudingen tussen de verschillende kopers of bouwheren die bij de handeling betrokken zijn.
Als de in het eerste lid bedoelde afzonderlijke evaluatie tot gevolg heeft dat de maatstaf van heffing van de in paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde handelingen voor de toepassing van het tarief moet worden uitgesplitst, gebeurt die uitsplitsing naar verhouding van de eigendomsrechten van de bouwheren of de kopers in de heropgebouwde woning.
Voor de in paragraaf 1, tweede lid, 1°, bedoelde handelingen gebeurt de in het tweede lid bedoelde uitsplitsing op grond van een gezamenlijke schriftelijke verklaring van de bouwheren over hun eigendomsaandeel in de heropgebouwde woning die aan de aannemer wordt overhandigd. Die verklaring ontlast de aannemer van zijn aansprakelijkheid met betrekking tot de uitsplitsing van de maatstaf van heffing, behoudens samenspanning tussen de partijen.
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
(De tekst van KB nr. 20, Bijlage, Tabel A, rubriek XXXVII, werd vervangen (Art. 53, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025))
```

### vat-rates-table-a-xxxvii p-2b490b1a53ecb10ec4cf30ed (context by lk-48b177b4-479a-4123-899c-9115c414bd08, lk-4b0ef572-e1c6-427a-a231-72c89909e111, lk-5fa860c0-9733-4295-870d-02999252b09c, lk-8defe6bf-980c-401c-b61d-2e3aa72976c5)

```text
§ 1. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot en met het achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-royal-decree-20-coordinated p-8d7d4fc28e3cf4a49919a7c5 (cited by lk-4b0ef572-e1c6-427a-a231-72c89909e111, lk-8defe6bf-980c-401c-b61d-2e3aa72976c5)

```text
§ 4. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat na de uitvoering van de werken:
a) door de bouwheer als woning wordt verhuurd aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als woning te verhuren aan een natuurlijk persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2 en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-royal-decree-20-coordinated p-1ef8ab027ea0fddc98612ba8 (cited by lk-4b0ef572-e1c6-427a-a231-72c89909e111, lk-5fa860c0-9733-4295-870d-02999252b09c, lk-8defe6bf-980c-401c-b61d-2e3aa72976c5)

```text
§ 5. De voorwaarden bedoeld in paragraaf 1, tweede lid, 1° en paragraaf 3, tweede lid, 1°, a), blijven vervuld gedurende een periode die ten vroegste eindigt op:
1° wat de afbraak van een gebouw en heropbouw van een woning betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de bouwheer-natuurlijke persoon;
2° wat de levering van een woning en het bijhorend terrein en de vestiging, overdracht en wederoverdracht van zakelijke rechten op een woning en het bijhorend terrein die niet zijn vrijgesteld van de belasting overeenkomstig artikel 44, § 3, 1°, van het Wetboek, betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de verkrijger-natuurlijke persoon.
Indien zich tijdens de voormelde periode wijzigingen voordoen waardoor de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), niet meer vervuld zijn:
1° maakt de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
2° stort de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijfde per jaar.
De in het tweede lid, 2°, bedoelde terugstorting wordt niet uitgevoerd in geval van overlijden van de bouwheer-natuurlijke persoon of van de verkrijger-natuurlijke persoon of bij elk behoorlijk verantwoord geval van overmacht dat hem definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a).
```

### vat-rates-royal-decree-20-coordinated p-56516fef9992820a566b7c26 (cited by lk-4b0ef572-e1c6-427a-a231-72c89909e111, lk-5fa860c0-9733-4295-870d-02999252b09c, lk-8defe6bf-980c-401c-b61d-2e3aa72976c5)

```text
§ 6. De voorwaarden bedoeld in paragraaf 2, tweede lid, 1°, paragraaf 3, tweede lid, 1°, b) en c), en paragraaf 4, tweede lid, 1°, blijven vervuld gedurende een periode die ten vroegste eindigt op 31 december van het vijftiende jaar volgend op het jaar van de eerste ingebruikneming of eerste inbezitneming van de woning. Die minimumverhuurtermijn wordt, al naargelang het geval, vastgelegd in de met het sociaal verhuurkantoor dan wel met de door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of een andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk afgesloten verhuurovereenkomst of overeenkomst inzake het beheersmandaat, of vloeit voort uit de geregistreerde huurovereenkomst of de opeenvolgende geregistreerde huurovereenkomsten, gesloten met de huurder(s).
Indien zich tijdens de voormelde periode wijzigingen voordoen waardoor de voorwaarden bedoeld in respectievelijk paragraaf 2, tweede lid, 1°, paragraaf 3, tweede lid, 1°, b) en c), of paragraaf 4, tweede lid, 1°, niet meer vervuld zijn:
1° maakt de bouwheer of de verkrijger daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
2° stort de bouwheer of de verkrijger, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijftiende per jaar.
De in het tweede lid, 2°, bedoelde storting wordt niet uitgevoerd bij elk behoorlijk verantwoord geval van overmacht dat de bouwheer of de verkrijger definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 2, tweede lid, 1°, paragraaf 3, tweede lid, 1°, b) en c), en paragraaf 4, tweede lid, 1°.
```

### vat-royal-decree-3 p-7aa01d120d3d5ec68ca58d4f (context by lk-4ddd6b35-a1f8-476a-807a-9ad0401b0d7a)

```text
§ 6. De toepassing van dit artikel wordt geregeld door of vanwege de Minister van Financiën.
[Top]
AFDELING IV.
Bepalingen met betrekking tot de aftrek volgens het algemeen verhoudingsgetal.
```

### vat-royal-decree-3 p-fbf508876d0d8471419a933e (cited by lk-4ddd6b35-a1f8-476a-807a-9ad0401b0d7a)

```text
Artikel 12
(De tekst van KB nr. 3, artikel 12 is van toepassing met ingang van 01.01.1971 (KB 10.12.1969))
[historiek]
Het bij artikel 46, § 1, van het Wetboek bedoelde algemeen verhoudingsgetal is een breuk:
1° met als teller, het totaalbedrag, vastgesteld per kalenderjaar, van de handelingen, waarvoor aanspraak op aftrek bestaat;
2° met als noemer, het totaalbedrag, vastgesteld per kalenderjaar, zowel van de handelingen opgenomen in de teller als van de handelingen waarvoor geen aanspraak op aftrek bestaat.
De van de handelingen geheven belasting is niet begrepen in de bedragen bedoeld in 1° en 2°.
Het algemeen verhoudingsgetal wordt uitgedrukt in percenten. De wijze van berekening en afronding ervan wordt bepaald door of vanwege de Minister van Financiën.
[Top]
```

### vat-royal-decree-3 p-4c7776019885b982f6f4598c (cited by lk-4ddd6b35-a1f8-476a-807a-9ad0401b0d7a)

```text
Artikel 13
(De tekst van KB nr. 3, artikel 13, lid 1, 2° is van toepassing met ingang van 01.01.1993 (Art.10, KB 29.12.1992))
[historiek]
In afwijking van het vorige artikel worden voor de berekening van het algemeen verhoudingsgetal niet in aanmerking genomen:
1° de opbrengst van het afstoten van bedrijfsmiddelen die door de belastingplichtige in zijn bedrijf werden gebruikt;
2° de opbrengsten van en de inkomsten uit onroerende en uit financiële verrichtingen, tenzij die verrichtingen behoren tot een specifieke economische activiteit van dien aard;
3° het bedrag van de handelingen in het buitenland, wanneer ze worden verricht door een bedrijfszetel die onderscheiden is van de in België gevestigde zetel en de uitgaven met betrekking tot die handelingen niet rechtstreeks door deze laatste zetel worden gedragen.
4° [Opgeheven]
[Top]
```

### vat-royal-decree-3 p-8c1c6dc76e5e99c17b14fd8a (context by lk-4ddd6b35-a1f8-476a-807a-9ad0401b0d7a)

```text
Artikel 14
(Tekst met ingang van 10.01.2026)[historiek]
```

### vat-rates-royal-decree-20-coordinated p-a99ea70bbc14ed68f07b74f9 (context by lk-5d8421d8-40f0-417d-9327-46af04576cae)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dagverblijf, nachtverblijf of dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dagverblijf, nachtverblijf of dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dagverblijf, nachtverblijf of dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-royal-decree-20-coordinated p-4245f0e983fd09cb389b3348 (cited by lk-5d8421d8-40f0-417d-9327-46af04576cae, lk-b4477854-c051-499f-8ed2-6c9db09540ee)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-royal-decree-20-coordinated p-f28ccbca03deb6c33de4c2c9 (cited by lk-5d8421d8-40f0-417d-9327-46af04576cae, lk-b4477854-c051-499f-8ed2-6c9db09540ee)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
[Top]
XXXII. Privé-woningen voor gehandicapten. (*)
(De tekst van KB nr. 20, Tabel A, Rubriek XXXII, § 1, 1°, c, en 3°, werden gewijzigd (Art. 18, W 27.12.2021, B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac: 2021034489. Errata, B.S. 10.02.2022, pg. 9775) met ingang van 01.01.2022 (Art. 19, W 27.12.2021). En § 1, 4° werd vervangen; § 1 werd aangevuld met een lid en de §§ 3 en 4 werden gewijzigd (Art. 24, W 27.12.2021. Errata, B.S. 10.02.2022, pg. 9775) eveneens met ingang van 01.01.2022 (Art. 27, eerste lid, W 27.12.2021) - De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021). En § 1, eerste lid, 1°, a), werd vervangen (Art. 67, W 21.12.2022, B.S. 29.12.2022, pg. 102555, Numac: 2022043130) eveneens met ingang van 01.01.2022 (Art. 70, W 21.12.2022))
[historiek]
```

### vat-rates-table-a-xxxi p-02740017e0d7acb82b1d6a76 (context by lk-5d8421d8-40f0-417d-9327-46af04576cae)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-table-a-xxxi p-8f708916146447fc63d156cd (cited by lk-5d8421d8-40f0-417d-9327-46af04576cae)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
[Top]
Historiek van de wijzigingen
Tabel A, Rubriek XXXI, met ingang van 29.07.2025 (actuele versie) [§ 4, 3°, werd ingevoegd (Art. 52, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)]
Tabel A, Rubriek XXXI, met ingang van 01.01.2024 [§ 2, werd gewijzigd (Art. 30, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474) met ingang van 01.01.2024 - (Dit hoofdstuk is van toepassing op de handelingen bedoeld in de rubrieken XXXI, § 2 en XXXIII, § 1, van tabel A en rubriek X, § 1, van tabel B van de bijlage bij hetzelfde besluit waarvoor de belasting overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek opeisbaar is vanaf 1 januari 2024 (Art. 33, W 23.11.2023)]
Tabel A, Rubriek XXXI, met ingang van 03.11.2022 [§ 1, eerste lid, werd gewijzigd (Art. 24, W 16.10.2022, B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779)]
Tabel A, Rubriek XXXI, met ingang van 01.01.2022 [§ 1, 3° en 5°, werden vervangen en de paragraaf werd aangevuld met een lid (Art. 23, W 27.12.2021, B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac: 2021034489. Errata, B.S. 10.02.2022, pg. 9775) met ingang van 01.01.2020 (Art. 27, eerste lid, W 27.12.2021) - De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021)]
Tabel A, rubriek XXXI, met ingang van 01.01.2013 [§ 1, werd gewijzigd (Art. 24, KB 30.04.2013, B.S. 08.05.2013)]
Tabel A, rubriek XXXI, met ingang van 17.06.2010 [§ 1, 4°, werd gewijzigd (Art. 3, KB 02.06.2010, B.S. 07.06.2010)]
Tabel A, rubriek XXXI, met ingang van 01.01.2009 [§ 2, werd gewijzigd (Art. 5, KB 10.02.2009, B.S. 13.02.2009, bekrachtigd bij art. 22, W 27.03.2009, B.S. 07.04.2009)]
Tabel A, rubriek XXXI, met ingang van 01.11.1995 [§ 1, 3°, werd gewijzigd (Art. 2, A t/m C, KB 20.10.1995)]
Tabel A, rubriek XXXI, met ingang van 01.01.1993 [het artikel werd gewijzigd (Art. 2, A t/m O, KB 29.12.1992)]
Tabel A, Rubriek XXXI. Werk in onroerende staat met betrekking tot privé-woningen. (actuele versie)
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 4, 3°, werd ingevoegd (Art. 52, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025))
```

### vat-rates-table-a-xxxi p-b8234317afcb46006e975329 (context by lk-5d8421d8-40f0-417d-9327-46af04576cae)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
```

### vat-rates-royal-decree-20-coordinated p-8befb19796c04ce194973073 (context by lk-5fa860c0-9733-4295-870d-02999252b09c, lk-8defe6bf-980c-401c-b61d-2e3aa72976c5)

```text
§ 3. Het verlaagd tarief is van toepassing op de levering van woningen en het bijhorend terrein, alsook op de vestiging, overdracht of wederoverdracht van de zakelijke rechten in de zin van artikel 9, tweede lid, 2°, van het Wetboek, op een woning en het bijhorend terrein, die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, door de belastingplichtige die de afbraak van een gebouw en de daarmee gepaard gaande heropbouw heeft uitgevoerd van een woning gelegen op hetzelfde kadastraal perceel als dat gebouw, wanneer de op die handelingen verschuldigde belasting opeisbaar is geworden overeenkomstig artikel 17, § 1, van het Wetboek vanaf 1 juli 2025.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handeling bedoeld in het eerste lid heeft betrekking op een woning die, na de levering:
a) hetzij op het tijdstip van de eerste ingebruikneming of eerste inbezitneming als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte heeft van niet meer dan 175 m2;
b) hetzij door de verkrijger wordt verhuurd overeenkomstig paragraaf 2, tweede lid, 1° ;
c) hetzij door de verkrijger wordt verhuurd overeenkomstig paragraaf 4, tweede lid, 1°, a) en een totale bewoonbare oppervlakte heeft van niet meer dan 175 m2;
2° de leverancier:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 17, § 1, van het Wetboek, of, in geval van een verkoop op plan, vóór het tijdstip waarop het belastbare feit zich voordoet overeenkomstig artikel 16, § 1, eerste lid, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring, medeondertekend door de verkrijger van het gebouw, vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle verkopers en kopers van het heropgerichte gebouw, de respectievelijke aandelen van de kopers in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw het voorwerp uitmaakt van een handeling bedoeld in het eerste lid, bedoeld is om hetzij, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 175 m2, hetzij door de verkrijger aan een sociaal verhuurkantoor, dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te worden verhuurd of te worden verhuurd in het kader van een aan hen toegekend beheersmandaat, hetzij te worden verhuurd als woning aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 175 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en) met betrekking tot de afbraak van het gebouw en de heropbouw van de woning;
- het compromis of de authentieke akte met betrekking tot de in het eerste lid bedoelde handeling;
b) overhandigt een afschrift van de in de bepaling onder a) bedoelde verklaring aan zijn medecontractant(en);
3° de door de leverancier van de goederen uitgereikte facturen en de dubbels die hij bewaart alsook de overeenkomsten of de authentieke akten met betrekking tot de handelingen bedoeld in het eerste lid, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de medeondertekening van de verkrijger van de verklaring bedoeld in de bepaling onder 2°, a), de leverancier van de goederen van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de verkrijger-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij betrekt als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van ingebruikneming of inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op het gedeelte van de prijs van de levering dat betrekking heeft op:
1° zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
2° de specifieke elementen van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-royal-decree-20-coordinated p-d916d78f32747bf92642d3da (context by lk-5fa860c0-9733-4295-870d-02999252b09c, lk-8defe6bf-980c-401c-b61d-2e3aa72976c5)

```text
§ 7. Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkant van de opgaande muren.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle privatieve woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-royal-decree-20-coordinated p-44c2554b119f8ea51352cd3b (cited by lk-7fd2c282-17b7-4fc2-a876-16e52ab9b59c)

```text
§ 2. Het verlaagd tarief van 12 pct. is in geen geval van toepassing op:
1° werk in onroerende staat en de andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
XI. Huisvesting in het kader van het sociaal beleid - Privé-initiatief.
(De tekst van KB nr. 20, Tabel B, rubriek XI, § 1, eerste lid, 1°, f) en h), werd vervangen (Art. 69, W 21.12.2022, B.S. 29.12.2022, pg. 102555, Numac: 2022043130) met ingang van 01.01.2022 (Art. 70, W 21.12.2022))
[historiek]
(zie ook: Btw Verklaring nr. 110/1-2019 en Btw Verklaring-Wijzigingen nr. 110/1B-2022
```

### vat-rates-royal-decree-20-coordinated p-6456e0ac094e7f462666a7f8 (cited by lk-7fd2c282-17b7-4fc2-a876-16e52ab9b59c)

```text
§ 1. Het verlaagd tarief van 12 %. is van toepassing op de leveringen van de nagenoemde goederen bedoeld in artikel 1, § 9, van het Wetboek, en op de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen, die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek, van de belasting zijn vrijgesteld, wanneer die goederen bestemd zijn voor de huisvesting in het kader van het sociaal beleid :
1° de privéwoningen die worden verhuurd aan navolgende publiekrechtelijke of privaatrechtelijke rechtspersonen en die door hen worden bestemd om te worden verhuurd :
a) de provincies, de autonome provinciebedrijven en de provinciale extern verzelfstandigde agentschappen;
b) de intercommunales en andere intergemeentelijke samenwerkingsverbanden, de gemeenten, de autonome gemeentebedrijven en de gemeentelijke extern verzelfstandigde agentschappen;
c) de intercommunale openbare centra voor maatschappelijk welzijn en de openbare centra voor maatschappelijk welzijn;
d) de gemengde holdingmaatschappijen waarin de overheid een meerderheid heeft;
e) de sociale verhuurkantoren;
f) de gewestelijke huisvestingsmaatschappijen en de door hen of door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappijen voor sociale huisvesting;
g) het Vlaams Woningfonds, het "Fonds du Logement des familles nombreuses de Wallonie" en het Woningfonds van het Brusselse Hoofdstedelijk Gewest;
h) andere publiekrechtelijke en privaatrechtelijke rechtspersonen met sociaal oogmerk die door de bevoegde overheid inzake sociaal huisvestingsbeleid zijn erkend;
2° de woningcomplexen die worden verhuurd aan de personen bedoeld in rubriek X, § 1, A, punt d).
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden :
1° degene die een privéwoning, een woningcomplex of een zakelijk recht hierop verkrijgt in omstandigheden waarbij de belasting opeisbaar wordt, moet :
a) vooraleer de belasting opeisbaar wordt overeenkomstig artikel 17 van het Wetboek, bij het controlekantoor belast met de belasting over de toegevoegde waarde in het ambtsgebied waar hij zijn woonplaats of maatschappelijke zetel heeft, een verklaring indienen in de vorm bepaald door de minister van Financiën of zijn gemachtigde, dat in het kader van het sociaal beleid deze privéwoning of dit woningcomplex bestemd is om te worden verhuurd aan een in het eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon; deze verklaring moet eveneens worden ondertekend door laatstgenoemde;
b) aan de vervreemder een kopie van de verklaring bedoeld in de bepaling onder a) overhandigen;
c) een voor eensluidend verklaard afschrift van het verhuurcontract gesloten met een in het eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon voorleggen bij het controlekantoor bedoeld in de bepaling onder a), binnen de maand vanaf de ondertekening van het contract;
2° de door de vervreemder uitgereikte factuur en het dubbel dat hij moet bewaren moet de datum en het referentienummer vermelden van de verklaring alsook de aanduiding van het controlekantoor bedoeld in de bepaling onder 1°, a);
3° uiterlijk de laatste werkdag van de maand die volgt op de maand waarin de factuur met toepassing van het verlaagd tarief van 12 %. werd uitgereikt, moet de vervreemder een kopie van deze factuur toesturen naar het controlekantoor waaronder hij ressorteert.
```

### vat-rates-royal-decree-20-coordinated p-b3a0810501b3431454e17e68 (context by lk-7fd2c282-17b7-4fc2-a876-16e52ab9b59c)

```text
§ 2. Het verlaagd tarief van 12 %. is van toepassing op het werk in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van het reinigen, en op de gelijkgestelde handelingen bedoeld in rubriek XXXI, § 3, 3° tot en met 6°, van tabel A, met betrekking tot de in paragraaf 1, eerste lid, bedoelde privéwoningen en woningcomplexen, wanneer zij na de uitvoering van de werken, bestemd zijn voor de huisvesting in het kader van het sociaal beleid.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden :
1° de bouwheer die een privéwoning of een woningcomplex opricht of laat oprichten of voor wie werken in onroerende staat worden verricht die tot voorwerp hebben de gehele of gedeeltelijke omvorming van een gebouw tot één of meer privéwoningen onder omstandigheden die de belasting opeisbaar maken, moet :
a) vooraleer de belasting opeisbaar wordt overeenkomstig artikel 22bis van het Wetboek, bij het controlekantoor belast met de belasting over de toegevoegde waarde in het ambtsgebied waar hij zijn woonplaats of maatschappelijke zetel heeft, een verklaring indienen in de vorm bepaald door de minister van Financiën of zijn gemachtigde, dat in het kader van het sociaal beleid deze privéwoning of dit woningcomplex bestemd is om te worden verhuurd aan een in paragraaf 1, eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon; deze verklaring moet eveneens worden ondertekend door laatstgenoemde;
b) aan de dienstverrichter een kopie van de verklaring bedoeld in de bepaling onder a) overhandigen;
c) een voor eensluidend verklaard afschrift van het verhuurcontract gesloten met een in paragraaf 1, eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon, voorleggen bij het controlekantoor bedoeld in de bepaling onder a), binnen de maand vanaf de ondertekening van het contract;
2° de eigenaar of de hoofdhuurder van een privéwoning of een woningcomplex voor wie andere werken in onroerende staat dan bedoeld in de bepaling onder 1° worden verricht, is ertoe gehouden een voor eensluidend verklaard afschrift van het verhuurcontract dat in het kader van het sociaal beleid werd gesloten, te overhandigen aan de dienstverrichter;
3° in het geval bedoeld in de bepaling onder 1°, moet de dienstverrichter :
a) op de factuur die hij uitreikt en op het dubbel dat hij moet bewaren de datum en het referentienummer vermelden van de verklaring en de aanduiding van het controlekantoor, bedoeld in de bepaling onder 1°, a);
b) uiterlijk de laatste werkdag van de maand die volgt op de maand waarin de factuur met toepassing van het verlaagd tarief van 12 %. werd uitgereikt, een kopie van deze factuur toesturen naar het controlekantoor waaronder hij ressorteert;
4° in het geval bedoeld in de bepaling onder 2°, moet de dienstverrichter :
a) op de factuur die hij uitreikt en op het dubbel dat hij moet bewaren de datum vermelden van het verhuurcontract en de aanduiding van het controlekantoor, bedoeld in de bepaling onder 1°, a);
b) uiterlijk de laatste werkdag van de maand die volgt op de maand waarin de factuur met toepassing van het verlaagd tarief van 12 %. werd uitgereikt, een kopie van deze factuur toesturen naar het controlekantoor waaronder hij ressorteert.
```

### vat-rates-royal-decree-20-coordinated p-280be7304e76c2be3e558788 (cited by lk-7fd2c282-17b7-4fc2-a876-16e52ab9b59c)

```text
§ 3. Het verlaagd tarief van 12 % is van toepassing op de onroerende financieringshuur of onroerende leasing bedoeld in artikel 44, § 3, 2°, b), van het Wetboek en op de onroerende verhuur bedoeld in artikel 44, § 3, 2°, d), van het Wetboek, die betrekking hebben op de onder paragraaf 1, eerste lid, bedoelde privéwoningen en woningcomplexen, wanneer die bestemd zijn voor de huisvesting in het kader van het sociaal beleid.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de persoon die een privéwoning of een woningcomplex in leasing of in huur neemt in omstandigheden waarbij de belasting opeisbaar wordt, moet:
a) vooraleer de belasting opeisbaar wordt, overeenkomstig artikel 22bis van het Wetboek, bij het controlekantoor belast met de belasting over de toegevoegde waarde in het ambtsgebied waar hij zijn woonplaats of maatschappelijke zetel heeft, een verklaring indienen in de vorm bepaald door de minister van Financiën of zijn gemachtigde, dat in het kader van het sociaal beleid deze privéwoning of dit woningcomplex bestemd is om te worden verhuurd aan een in paragraaf 1, eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon; deze verklaring moet eveneens worden ondertekend door laatstgenoemde;
b) aan de leasinggever of de verhuurder een kopie van de verklaring bedoeld in de bepaling onder a) overhandigen;
c) een voor eensluidend verklaard afschrift van het verhuurcontract gesloten met een in paragraaf 1, eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon, voorleggen bij het controlekantoor bedoeld in de bepaling onder a) binnen de maand vanaf de ondertekening van het contract;
2° de door de leasinggever of de verhuurder uitgereikte factuur en het dubbel dat hij moet bewaren moet de datum en het referentienummer vermelden van de verklaring en de aanduiding van het controlekantoor bedoeld in de bepaling onder 1°, a);
3° uiterlijk de laatste werkdag van de maand die volgt op de maand waarin de factuur met toepassing van het verlaagd tarief van 12 % werd uitgereikt, moet de leasinggever of de verhuurder een kopie van deze factuur toesturen naar het controlekantoor waaronder hij ressorteert.
```

### vat-rates-royal-decree-20-coordinated p-81c62db74182524f007f0545 (cited by lk-7fd2c282-17b7-4fc2-a876-16e52ab9b59c)

```text
§ 4. Het verlaagd tarief van 12 %. is van toepassing op de in paragraaf 1, eerste lid, paragraaf 2, eerste lid, en paragraaf 3, eerste lid, bedoelde handelingen, met betrekking tot privéwoningen en woningcomplexen die bestemd zijn voor de huisvesting in het kader van het sociaal beleid en die worden verhuurd in het kader van een beheersmandaat toegekend aan een in paragraaf 1, eerste lid, 1°, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden :
1° de verwerver, de bouwheer of leasingnemer moet :
a) vooraleer de belasting opeisbaar wordt, overeenkomstig de artikelen 17 of 22bis van het Wetboek, bij het controlekantoor belast met de belasting over de toegevoegde waarde in het ambtsgebied waar hij zijn woonplaats of maatschappelijke zetel heeft, een verklaring indienen in de vorm bepaald door de minister van Financiën of zijn gemachtigde, dat in het kader van het sociaal beleid deze privéwoning of dit woningcomplex bestemd is om te worden verhuurd in het kader van een beheersmandaat toegekend aan een in paragraaf 1, eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon; deze verklaring moet eveneens worden ondertekend door laatstgenoemde;
b) aan de vervreemder, dienstverrichter of leasinggever een kopie van de verklaring bedoeld in de bepaling onder a) overhandigen;
c) een voor eensluidend verklaard afschrift van het verhuurcontract voorleggen bij het controlekantoor bedoeld in de bepaling onder a) binnen de maand vanaf de ondertekening van het contract;
2° de eigenaar voor wie andere werken in onroerende staat worden uitgevoerd dan bedoeld in paragraaf 2, tweede lid, 1°, moet een voor eensluidend verklaard afschrift van het verhuurcontract aan de dienstverrichter overhandigen;
3° al naargelang het geval moeten de voorwaarden bedoeld in paragraaf 1, tweede lid, 2° en 3°, paragraaf 2, tweede lid, 3° of 4°, of paragraaf 3, tweede lid, 2° en 3° eveneens vervuld zijn.
```

### vat-rates-royal-decree-20-coordinated p-f2c4d4ebb9d287c0237fbc08 (context by lk-7fd2c282-17b7-4fc2-a876-16e52ab9b59c, lk-c893d134-e9e2-4442-bb29-c7a6b01bc90e)

```text
§ 5. Voor zover de voorwaarden bedoeld in paragraaf 1, tweede lid, paragraaf 2, tweede lid, 1° en 3°, paragraaf 3, tweede lid, en paragraaf 4, tweede lid, vervuld zijn, en behalve in geval van samenspanning tussen partijen of het klaarblijkelijk niet naleven van deze rubriek, ontlast de verklaring van de verwerver, de bouwheer of de leasingnemer de vervreemder, de dienstverrichter of de leasinggever van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor zover de voorwaarden bedoeld in paragraaf 2, tweede lid, 2° en 4°, vervuld zijn, en behalve in geval van samenspanning tussen partijen of het klaarblijkelijk niet naleven van deze rubriek, ontlast het voor eensluidend verklaard afschrift van het verhuurcontract dat hem door de eigenaar werd overhandigd, de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-rates-royal-decree-20-coordinated p-a67a481e82d1660d21602595 (context by lk-7fd2c282-17b7-4fc2-a876-16e52ab9b59c)

```text
§ 1. Het verlaagd tarief van 12 pct., is van toepassing op:
A) de leveringen van nagenoemde goederen bedoeld in artikel 1, § 9, van het Wetboek alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, wanneer die goederen bestemd zijn voor de huisvesting in het kader van het sociaal beleid :
a) privé-woningen die worden geleverd en gefactureerd aan de provincies, de intercommunales, de gemeenten, de intercommunale openbare centra voor maatschappelijk welzijn, de openbare centra voor maatschappelijk welzijn en de gemengde holdingmaatschappijen waarin de overheid een meerderheid heeft, en die door deze instellingen of maatschappijen worden bestemd om te worden verhuurd;
b) privé-woningen die worden geleverd en gefactureerd aan de openbare centra voor maatschappelijk welzijn en die door deze centra worden bestemd om te worden verkocht;
c) privé-woningen die worden geleverd en gefactureerd door de openbare centra voor maatschappelijk welzijn;
d) woningcomplexen bestemd om te worden gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten en die worden geleverd en gefactureerd aan publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dagverblijf, nachtverblijf of dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid;
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dagverblijf, nachtverblijf of dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dagverblijf, nachtverblijf of dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft;
B) werk in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van het reinigen, en de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°, van tabel A met betrekking tot de onder A genoemde privé-woningen en woningcomplexen mits die worden verstrekt en gefactureerd aan de onder A genoemde publiekrechtelijke en privaatrechtelijke personen;
C) de onroerende financieringshuur of onroerende leasing bedoeld in artikel 44, § 3, 2°, b), van het Wetboek en de onroerende verhuur, bedoeld in artikel 44, § 3, 2°, d), van het Wetboek, die betrekking hebben op de onder A bedoelde privéwoningen en woningcomplexen wanneer de afnemer een onder A genoemde publiekrechtelijke of privaatrechtelijke persoon is.
```

### vat-rates-royal-decree-20-coordinated p-1c5de353d154afceb9a2dca9 (cited by lk-8769c1df-123f-476a-83c4-1e2c3800abe9, lk-b4477854-c051-499f-8ed2-6c9db09540ee)

```text
§ 4. Het verlaagd tarief is eveneens van toepassing op de onroerende financieringshuur of onroerende leasing bedoeld in artikel 44, § 3, 2°, b), van het Wetboek en op de onroerende verhuur bedoeld in artikel 44, § 3, 2°, d), van het Wetboek, die betrekking hebben op gebouwen die specifiek aangepast zijn om door een gehandicapte als privéwoning te worden gebruikt, wanneer de afnemer een in paragraaf 1, eerste lid, 1°, genoemde maatschappij of instelling is die deze gebouwen verhuurt aan de in paragraaf 1, eerste lid, 3°, genoemde gehandicapten.
(*) De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021. Errata, B.S. 10.02.2022, pg. 9775)
[Top]
XXXIII. Instellingen voor gehandicapten.
(De tekst van KB nr. 20, Tabel A, Rubriek XXXIII, § 1, werd gewijzigd (Art. 31, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474) met ingang van 01.01.2024 - (Dit hoofdstuk is van toepassing op de handelingen bedoeld in de rubrieken XXXI, § 2 en XXXIII, § 1, van tabel A en rubriek X, § 1, van tabel B van de bijlage bij hetzelfde besluit waarvoor de belasting overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek opeisbaar is vanaf 1 januari 2024 (Art. 33, W 23.11.2023)) (1)
[historiek]
```

### vat-rates-royal-decree-20-coordinated p-cde110b7e2f393bdee75150c (cited by lk-8769c1df-123f-476a-83c4-1e2c3800abe9, lk-b4477854-c051-499f-8ed2-6c9db09540ee)

```text
§ 1. Mits voldaan is aan de hierna gestelde voorwaarden, is het verlaagd tarief van toepassing op de werken in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van het reinigen, en op de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°:
1° de handelingen moeten worden verricht aan woningcomplexen bestemd om te worden gebruikt voor huisvesting van gehandicapten;
2° de handelingen moeten worden verstrekt en gefactureerd aan een publiekrechtelijke of privaatrechtelijke persoon die een instelling beheert die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, personen met een handicap huisvest en die om deze reden een tegemoetkoming geniet van een fonds of een agentschap voor personen met een handicap dat door de bevoegde overheid is erkend;
3° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat de werken (1) worden verricht aan woningcomplexen bestemd om te worden gebruikt voor huisvesting van gehandicapten en (2) worden verstrekt en gefactureerd aan een publiekrechtelijke of privaatrechtelijke persoon die een instelling beheert die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, personen met een handicap huisvest en die om deze reden een tegemoetkoming geniet van een fonds of een agentschap voor personen met een handicap dat door de bevoegde overheid is erkend. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 3°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 3°.
```

### vat-rates-royal-decree-20-coordinated p-4ca9dcfb590facf03d5942e5 (cited by lk-8769c1df-123f-476a-83c4-1e2c3800abe9)

```text
§ 2. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en de andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
```

### vat-rates-royal-decree-20-coordinated p-0262d7c03466708a4a7c9e0b (context by lk-8769c1df-123f-476a-83c4-1e2c3800abe9)

```text
§ 3. Het verlaagd tarief is eveneens van toepassing op de leveringen van goederen bedoeld in artikel 1, § 9, van het Wetboek alsook op de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, wanneer die gebouwen bestemd zijn om als woningcomplex te worden gebruikt voor de huisvesting van gehandicapten en ze worden geleverd en gefactureerd aan een in paragraaf 1, eerste lid, 2° bedoelde publiekrechtelijke of privaatrechtelijke persoon.
```

### vat-rates-royal-decree-20-coordinated p-21e4af51c7fdee1071492cea (cited by lk-8769c1df-123f-476a-83c4-1e2c3800abe9)

```text
§ 4. Het verlaagd tarief is eveneens van toepassing op de onroerende financieringshuur of onroerende leasing bedoeld in artikel 44, § 3, 2°, b), van het Wetboek en op de onroerende verhuur bedoeld in artikel 44, § 3, 2°, d), van het Wetboek, die betrekking hebben op woningcomplexen bestemd om te worden gebruikt voor de huisvesting van gehandicapten, wanneer de afnemer een in paragraaf 1, eerste lid, 2°, genoemde publiekrechtelijke of privaatrechtelijke persoon is.
(1) Dit hoofdstuk is van toepassing op de handelingen bedoeld in de rubrieken XXXI, § 2 en XXXIII, § 1, van tabel A en rubriek X, § 1, van tabel B van de bijlage bij hetzelfde besluit waarvoor de belasting overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek opeisbaar is vanaf 1 januari 2024. (Art. 33, W 23.11.2023)
[Top]
XXXIV. Diversen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXIV, cijfer 1, werd gewijzigd met ingang van 01.01.2018 (Art. 3, KB 10.12.2017, B.S. 22.12.2017, pg. 114288). Voorwaardelijk toekomstig recht beschikbaar (Art. 2, W 06.06.2019, BS 26.06.2019, p. 65569). De inwerkingtreding is onderworpen aan de instemming van de Europese Unie – zie de historiek)
[historiek]
1° De verhuur van goederen bedoeld in rubriek XXIII, cijfers 2 tot en met 8 en cijfer 11.
2° De diensten die gewoonlijk door begrafenisondernemers worden verstrekt in de normale uitoefening van hun beroepswerkzaamheid, met uitzondering van:
a) het verschaffen van spijzen of dranken om ter plaatse te worden verbruikt;
b) de diensten verstrekt door kelners, diensters en alle andere personen die tussenkomen bij het verschaffen van spijzen en dranken aan de verbruikers in omstandigheden die het verbruik ter plaatse mogelijk maken;
c) de diensten met betrekking tot de levering met plaatsing van grafkelders of -monumenten.
3° De opleiding van assistentiehonden, bedoeld in cijfer 9 van rubriek XXIII door een assistentiehondenschool die door de bevoegde overheid is erkend en de diensten verstrekt door dierenartsen aan deze assistentiehonden.
4° (opgeheven).
[Top]
XXXV. Diensten verricht door instellingen met sociaal oogmerk.
(De tekst van KB nr. 20, Bijlage, Tabel A, Rubriek XXXV, werd vervangen met ingang van 11.12.2023 (Art. 29, W 23.11.2023, B.S. 01.12.2023, pg. 111953, Numac: 2023047474))
[historiek]
```

### vat-rates-royal-decree-20-coordinated p-6fd12c0456a2033b9c34343c (context by lk-8769c1df-123f-476a-83c4-1e2c3800abe9)

```text
§ 1. Het verlaagd tarief van zes pct. is van toepassing op de diensten verricht door de in paragraaf 2 bedoelde instellingen onder de in paragraaf 3 opgenomen voorwaarden, met uitsluiting van:
1° in artikel 19, § 2, derde lid, van het Wetboek bedoelde werk in onroerende staat;
2° in de rubriek XXXI, § 3, 3° tot 6°, van tabel A bedoelde handelingen;
3° onderhoud en herstelling van in artikel 35 van het Wetboek bedoelde goederen, met inbegrip van de leveringen van onderdelen, uitrustingsstukken en toebehoren die worden gebruikt voor de uitvoering van die werken.
```

### vat-royal-decree-3 p-3f2d4a351db405ca734254d5 (cited by lk-88533db6-90f7-41aa-a521-fb9ebe4debb2)

```text
Artikel 10
(De tekst van KB nr. 3, artikel 10 is van toepassing met ingang van 01.04.2007 (Art. 103, W 27.04.2007, B.S. 08.05.2007 - Erratum B.S. 23.05.2007))
[historiek]
```

### vat-royal-decree-3 p-e192b918912c58bb54ac8bcf (cited by lk-88533db6-90f7-41aa-a521-fb9ebe4debb2)

```text
§ 1. De in het vorige artikel bedoelde herziening moet worden verricht wanneer gedurende het in dat artikel bedoelde tijdvak:
1° het bedrijfsmiddel door de belastingplichtige geheel of gedeeltelijk wordt gebruikt voor privé-doeleinden of ter verwezenlijking van handelingen die geen recht op aftrek verlenen, of die recht op aftrek verlenen in een andere verhouding dan die welke als grondslag heeft gediend voor de oorspronkelijke aftrek; deze bepaling geldt evenwel niet wanneer het hele privé-gebruik aanleiding geeft tot een belastbare levering in de zin van artikel 12, § 1, 1° of 2°, van het Wetboek;
2° enige wijziging is ingetreden in de factoren die, met inachtneming van de uitgeoefende economische activiteit, aan de berekening van de aftrek gedaan voor het bedrijfsmiddel ten grondslag hebben gelegen;
3° het bedrijfsmiddel het voorwerp is van een handeling die recht op aftrek verleent en in de mate waarin de aftrek van de belasting geheven op dat goed een beperking heeft ondergaan andere dan die voortspruitend uit artikel 45, § 2, van het Wetboek;
4° het bedrijfsmiddel ophoudt in de onderneming te bestaan of wanneer het niet meer gebruikt wordt voor de BTW-eenheid ingevolge de uittreding van één van haar leden, tenzij wordt aangetoond dat zulks het gevolg is van een handeling die recht op aftrek verleent of dat het bedrijfsmiddel vernietigd of ontvreemd werd;
5° iemand de hoedanigheid van belastingplichtige verliest of wanneer hij toetreedt tot een BTW-eenheid, of nog slechts handelingen verricht die geen recht op aftrek verlenen wat betreft de aan herziening onderworpen onroerende goederen uit hun aard en de zakelijke rechten, tenzij die goederen het voorwerp hebben uitgemaakt van een levering die recht op aftrek verleent of die zakelijke rechten met toepassing van de belasting werden overgedragen of wederovergedragen.
In het geval van het 3° wordt het bedrag van de belasting, dat ingevolge de herziening in aftrek mag worden gebracht, beperkt tot het bedrag dat wordt bekomen door de maatstaf van heffing voor de levering te vermenigvuldigen met het tarief waartegen de belasting, waarvan de aftrek wordt herzien, werd berekend.
```

### vat-royal-decree-3 p-65d8ccfdb7a00dc9062fed54 (context by lk-88533db6-90f7-41aa-a521-fb9ebe4debb2)

```text
§ 2. De herziening moet ook worden verricht wanneer gedurende het in het vorig artikel bedoelde tijdvak:
- het bedrijfsmiddel dat het voorwerp heeft uitgemaakt van de in § 1, eerste lid, 4°, bedoelde herziening, gebruikt wordt door het uittredend lid van de BTW-eenheid ter verwezenlijking van handelingen die recht op aftrek verlenen;
- het bedrijfsmiddel dat het voorwerp heeft uitgemaakt van de in § 1, eerste lid, 5°, bedoelde herziening, door de btw-eenheid gebruikt wordt ter verwezenlijking van handelingen die recht op aftrek verlenen.
```

### vat-royal-decree-3 p-96e5c53838d8badc82bf7844 (context by lk-88533db6-90f7-41aa-a521-fb9ebe4debb2)

```text
§ 4. Het tijdvak bedoeld in paragraaf 3 is van toepassing ongeacht eventuele latere wijzigingen in het gebruik van de bedoelde goederen wanneer die goederen het voorwerp hebben uitgemaakt van een verhuur bedoeld in artikel 44, § 3, 2°, d), van het Wetboek:
1° vanaf hun eerste ingebruikneming;
2° na hun eerste ingebruikneming maar binnen een tijdvak van vijftien jaar te rekenen vanaf 1 januari van het jaar van hun eerste ingebruikneming.
In de situatie bedoeld in het eerste lid, 2°, vervangt het tijdvak bedoeld in paragraaf 3 het tijdvak bedoeld in paragraaf 2 vanaf 1 januari van het jaar waarin de bedoelde goederen worden verhuurd onder de voorwaarden van artikel 44, § 3, 2°, d), van het Wetboek. Voor de berekening van het bedrag van de belasting die vanaf dat tijdstip voor herziening vatbaar is, wordt het tijdvak bedoeld in paragraaf 3 geacht een aanvang genomen te hebben vanaf 1 januari van het jaar waarin de betrokken goederen het voorwerp hebben uitgemaakt van de eerste ingebruikneming.
[Top]
```

### vat-rates-royal-decree-20-coordinated p-54bd1a2150684d7730f6fc65 (cited by lk-b4477854-c051-499f-8ed2-6c9db09540ee)

```text
§ 1. Mits voldaan is aan de hierna gestelde voorwaarden, is het verlaagd tarief van toepassing op de werken in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van het reinigen, en op de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°:
1° de handelingen moeten worden verstrekt en gefactureerd aan hetzij :
a) een gewestelijke huisvestingsmaatschappij of een door haar of door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting;
b) een provincie, een intercommunale, een gemeente, een intercommunaal openbaar centrum voor maatschappelijk welzijn of een openbaar centrum voor maatschappelijk welzijn;
c) een vereniging zonder winstoogmerk, een stichting van openbaar nut of een coöperatieve vennootschap erkend als sociale onderneming overeenkomstig artikel 8:5 van het Wetboek van vennootschappen en verenigingen die in het kader van het huisvestingsbeleid van personen met een handicap worden erkend door de bevoegde overheid of door een door haar opgericht agentschap of fonds voor personen met een handicap;
2° de handelingen moeten worden verricht aan een woning die, in ieder geval na de uitvoering ervan, specifiek aangepast is om door een gehandicapte als privé-woning te worden gebruikt;
3° de handelingen moeten worden verricht aan een woning die bestemd is om te worden verhuurd, door een onder 1° bedoelde instelling, maatschappij, vereniging zonder winstoogmerk, een stichting van openbaar nut of coöperatieve vennootschap erkend als sociale onderneming overeenkomstig artikel 8:5 van het Wetboek van vennootschappen en verenigingen aan een persoon met een handicap die een tegemoetkoming geniet van een fonds of een agentschap voor personen met een handicap dat door de bevoegde overheid is erkend;
4° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning die, in ieder geval na de uitvoering ervan, specifiek aangepast is om door een gehandicapte als privéwoning te worden gebruikt, (2) die woning bestemd is om te worden verhuurd, door één van de personen bedoeld in rubriek XXXII, § 1, 1°, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven en (3) die werken worden verstrekt en gefactureerd aan één van de personen bedoeld in rubriek XXXII, § 1, 1°, van tabel A van de bijlage bij het voormelde koninklijk besluit nr. 20 van 20 juli 1970. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 4°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 4°.
```

### vat-rates-royal-decree-20-coordinated p-6125da915453c1945fe84ed3 (cited by lk-b4477854-c051-499f-8ed2-6c9db09540ee)

```text
§ 2. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en de andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
```

### vat-rates-royal-decree-20-coordinated p-65d28fa39dd7f5087db0f0ea (context by lk-b4477854-c051-499f-8ed2-6c9db09540ee)

```text
§ 3. Het verlaagd tarief is eveneens van toepassing op de leveringen van goederen bedoeld in artikel 1, § 9, van het Wetboek alsook op de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, wanneer die goederen :
- speciﬁek zijn aangepast om door een gehandicapte als privé-woning te worden gebruikt;
- worden geleverd en gefactureerd aan de instellingen of maatschappijen bedoeld in paragraaf 1, eerste lid, 1°;
- en bestemd zijn om te worden verhuurd door deze instellingen of maatschappijen aan gehandicapten bedoeld in paragraaf 1, eerste lid, 3°.
```

### vat-rates-royal-decree-20-coordinated p-f4bd8f84065a13f5216c0a2a (context by lk-c381475b-69f8-4224-baeb-a5ebe079d6c4)

```text
VII.
Banden en binnenbanden.
VIII.
Brandstoffen (opgeheven bij W 18.07.2025)
IX.
Betaaltelevisie. (opgeheven bij W 28.12.2011)
X.
Huisvesting in het kader van het sociaal beleid
XI.
Huisvesting in het kader van het sociaal beleid - Privé-initiatief
Tabel C – Goederen en diensten onderworpen aan het tarief van 0 pct.
I.
Periodieke publicaties
[Top]
```

### vat-rates-royal-decree-20-coordinated p-d3948dc55d5b40e7c952b5cd (cited by lk-c381475b-69f8-4224-baeb-a5ebe079d6c4)

```text
Artikel 1
(De tekst van KB nr. 20, artikel 1, werd aangevuld met de bepaling onder c), met ingang van 01.04.2019 (Art. 2, KB 13.04.2019, B.S. 26.04.2019, pg. 40552))
[historiek]
Het normale tarief van de belasting over de toegevoegde waarde voor goederen en diensten bedoeld in het Wetboek bedraagt 21 pct.
In afwijking van het eerste lid wordt de belasting geheven tegen het verlaagd tarief van:
a) 6 pct. voor de goederen en diensten opgenomen in tabel A van de bijlage bij dit besluit. Dit verlaagd tarief mag evenwel niet toegepast worden als de diensten bedoeld in tabel A bijkomstig deel uitmaken van een complexe overeenkomst die hoofdzakelijk andere diensten tot voorwerp heeft;
b) 12 pct. voor de goederen en diensten opgenomen in tabel B van de bijlage bij dit besluit.
c) 0 pct. voor de goederen en diensten opgenomen in tabel C van de bijlage bij dit besluit.
[Top]
Tijdelijke bepalingen
```

### vat-rates-royal-decree-20-coordinated p-f976c11a07282e62a04bf282 (context by lk-c381475b-69f8-4224-baeb-a5ebe079d6c4)

```text
Artikel 1bis
(De tekst van KB nr. 20, artikel 1bis, is vervallen met ingang van 01.04.2023 - Het artikel was van toepassing t.e.m. 31.03.2023 (Art. 64, W 21.12.2022, B.S. 29.12.2022, pg. 102555, Numac: 2022043130). Het verlaagd tarief van 6 pct. voor de levering van elektriciteit, is vanaf 01.04.2023 opgenomen in tabel A, rubriek XIV, § 1, van de bijlage van KB nr. 20 (Art. 4, W 19.03.2023, B.S. 29.03.2023, pg. 34683, Numac: 2023030776))
[historiek]
(Vervallen)
[Top]
Artikel 1bis/1
(De tekst van KB nr. 20, artikel 1bis/1, is vervallen met ingang van 01.04.2023 - Het artikel was van toepassing t.e.m. 31.03.2023 (Art. 65, W 21.12.2022, B.S. 29.12.2022, pg. 102555, Numac: 2022043130). Het verlaagd tarief van 6 pct. voor de levering van aardgas en van warmte via warmtenetten, is vanaf 01.04.2023 opgenomen in tabel A, rubriek XIV, § 2, van de bijlage van KB nr. 20 (Art. 4, W 19.03.2023, B.S. 29.03.2023, pg. 34683, Numac: 2023030776))
[historiek]
(Vervallen)
[Top]
```

### vat-rates-royal-decree-20-coordinated p-78fd320ddea9e926703c99f6 (cited by lk-c893d134-e9e2-4442-bb29-c7a6b01bc90e)

```text
§ 6. Om het verlaagd tarief te kunnen genieten eindigt de voorziene verhuurtermijn ten vroegste op 31 december van het vijftiende jaar volgend op het jaar waarin de eerste ingebruikneming van de woning of het woningcomplex bedoeld in de paragrafen 1 tot 4 heeft plaats gevonden. In de gevallen bedoeld in de paragrafen 1 tot 3 wordt die minimum verhuurtermijn bij de aanvang van de verhuurovereenkomst vastgelegd en in het geval bedoeld in paragraaf 4 wordt die termijn vastgelegd bij de aanvang van het beheersmandaat.
Indien zich tijdens de voormelde termijn wijzigingen voordoen waardoor de voorwaarden bedoeld in paragraaf 1, eerste lid, paragraaf 2, eerste lid, paragraaf 3, eerste lid, of paragraaf 4, eerste lid, niet meer zijn vervuld, moet :
1° enerzijds, de verwerver, de bouwheer, de eigenaar of de leasingnemer en, anderzijds, de hoofdhuurder of, in voorkomend geval, de beheerder en de huurder bij het controlekantoor belast met de belasting over de toegevoegde waarde in het ambtsgebied waar zij hun woonplaats of maatschappelijke zetel hebben hiervan binnen de maand die volgt op deze wijziging een verklaring indienen in de vorm bepaald door de minister van Financiën of zijn gemachtigde; deze verklaring moet eveneens door de betrokken partijen worden ondertekend;
2° de verwerver, de bouwheer, de eigenaar of de leasingnemer het belastingvoordeel dat hij heeft genoten, terugstorten aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijftiende per jaar.
```

### vat-rates-royal-decree-20-coordinated p-fe139117ed4674d5cbe6c622 (context by lk-c893d134-e9e2-4442-bb29-c7a6b01bc90e)

```text
§ 7. Het verlaagd tarief is in geen geval van toepassing op :
1° werk in onroerende staat en de andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties."
[Top]
TABEL C - Goederen en diensten onderworpen aan het tarief van 0 pct.
(Tabel C, werd ingevoegd met ingang van 01.04.2019 (Art. 4, W 13.04.2019, B.S. 26.04.2019, pg. 40552)
I. Periodieke publicaties
(De tekst van KB nr. 20, Bijlage, Tabel C, rubriek I, werd ingevoegd met ingang van 01.04.2019 (Art. 4, W 13.04.2019, B.S. 26.04.2019, pg. 40552)
```

### vat-rates-royal-decree-20-coordinated p-0b97220a5e7cbe3ffebb5d70 (context by lk-c893d134-e9e2-4442-bb29-c7a6b01bc90e)

```text
- Bijlage, tabel C, rubriek I ( nieuwe rubriek ingevoegd in de nieuwe tabel C)
* Wet van 27.02.2019 - Wet tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat betreft het btw-tarief voor de levering van planten en bloemen bij tuinaanleg en -onderhoud (B.S. 14.03.2019, pg. 26797)
Wijzigt met ingang van 01.04.2019 :
- Bijlage, tabel A, rubriek VII ( bepalingen 13. en 14., vervangen)
* Wet van 14.10.2018 - Wet tot wijziging van het Wetboek van de belasting over de toegevoegde waarde wat de optionele belastingheffing inzake verhuur van uit hun aard onroerende goederen betreft en tot wijziging van het koninklijk besluit nr. 20, van 20 juli 1970, tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat het verlaagde btw-tarief inzake de belaste verhuur van uit hun aard onroerende goederen betreft (B.S. 25.10.2018, pg. 81448)
Wijzigt met ingang van 01.01.2019 :
- Bijlage, tabel A, rubriek XXXII ( § 4, vervangen)
- Bijlage, tabel A, rubriek XXXIII ( § 4, vervangen)
- Bijlage, tabel A, rubriek XXXVI ( § 1, 3°, vervangen)
- Bijlage, tabel A, rubriek XL ( 4°, vervangen)
- Bijlage, tabel B, rubriek X ( § 1, C), vervangen)
- Bijlage, tabel B, rubriek XI ( § 3, vervangen)
* KB van 10.12.2017 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat bepaalde producten bestemd voor de intieme hygiënische bescherming en de externe defibrillatoren betreft (B.S. 22.12.2017, pg. 114228)
Wijzigt met ingang van 01.01.2018 :
- Bijlage, tabel A, rubriek XXIII ( 2°, gewijzigd; rubriek aangevuld met de cijfers 10 en 11)
- Bijlage, tabel A, rubriek XXVI ( eerste lid, gewijzigd)
- Bijlage, tabel A, rubriek XXXIV ( cijfer 1, gewijzigd)
* Wet van 22.10.2017 – Wet houdende diverse fiscale bepalingen I (B.S. 10.11.2017, pg. 98213)
Bekrachtigt (art. 16, 1°) met ingang van 12.02.2016 de wijzigingen van de Bijlage, Tabel A, rubrieken XXIII; XXXIV en XXXVIII, bij het KB van 26.01.2016
Bekrachtigt (art. 16, 2°) met ingang van 01.01.2016 de wijzigingen van de Bijlage, Tabel A, rubriek XL, bij het KB van 03.08.2016
```

### vat-rates-royal-decree-20-coordinated p-ae1833ad6702d4b50f05944e (cited by lk-c893d134-e9e2-4442-bb29-c7a6b01bc90e)

```text
* Wet van 25.12.2016 - Programmawet (B.S. 29.12.2016, pg. 90879)
Wijzigt met ingang van 01.01.2017:
- Bijlage, tabel B, rubriek XI. Huisvesting in het kader van het sociaal beleid - Privé-initiatief (nieuwe rubriek ingevoegd)
* KB van 03.08.2016 - Erratum (B.S. 21.09.2016, pg. 63849)
Verbetert : enkel de tekst van het advies van de Raad van State, niet het KB zelf
* KB van 03.08.2016 - Errata (B.S. 31.08.2016, pg. 52546)
Verbetert :
- Bijlage, tabel A, rubriek XL ( 4°, erratum Nederlandse tekst)
* KB van 03.08.2016 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven wat de gebouwen voor leerlingenbegeleiding betreft (B.S. 19.08.2016 – Ed. 2, pg. 52546)
Wijzigt met ingang van 01.01.2016 :
- Bijlage, tabel A, rubriek XL ( volledige rubriek vervangen)
* Wet van 27.06.2016 - Wet tot wijziging van het Wetboek van de belasting over de toegevoegde waarde (B.S. 07.07.2016, pg. 42305)
Bekrachtigt met ingang van 01.09.2015 de wijzigingen van KB nr. 20 bij het KB 23.08.2015
* KB van 26.01.2016 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven, wat het werk in onroerende staat en de gelijkgestelde handelingen en de assistentiehonden betreft (B.S. 02.02.2016, pg. 7596)
Wijzigt met ingang van 12.02.2016 :
- Bijlage, tabel A, rubriek XXIII ( 9°, ingevoegd)
- Bijlage, tabel A, rubriek XXXIV ( 3°, hersteld)
- Bijlage, tabel A, rubriek XXXVIII ( § 1, 3°, gewijzigd)
* Wet van 26.12.2015 - Wet houdende maatregelen inzake versterking van jobcreatie en koopkracht (B.S. 30.12.2015, Ed. 2, pg. 80648)
Wijzigt met ingang van 01.01.2016 :
```

### vat-rates-royal-decree-20-coordinated p-f9552c60631db71667f36c6e (context by lk-c893d134-e9e2-4442-bb29-c7a6b01bc90e)

```text
- Bijlage, tabel A, rubriek XL ( invoering van de rubriek bij KB 14.12.2015 bekrachtigd)
* KB van 14.12.2015 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven (B.S. 15.12.2015, Ed. 2, pg. 74130)
Wijzigt met ingang van 01.01.2016 :
- Bijlage, tabel A, rubriek XL ( nieuwe rubriek ingevoegd)
* KB van 23.08.2015 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven (B.S. 31.08.2015, pg. 55460)
Wijzigt met ingang van 01.09.2015 :
- art. 1bis ( § 1, gewijzigd en § 3, ingevoegd)
* KB van 21.03.2014 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 4 en 20 met betrekking tot de belasting over de toegevoegde waarde (B.S. 27.03.2014, Ed. 2, pg. 26734)
Wijzigt met ingang van 01.04.2014 :
- art. 1bis ( het voorheen opgeheven artikel werd hersteld)
* KB van 21.12.2013 - Koninklijk besluit tot wijziging van het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven (B.S. 31.12.2013, pg. 103757)
Wijzigt met ingang van 01.01.2014 :
- Bijlage, tabel A, rubriek XXXII ( § 1, 1° en 3°, vervangen)
- Bijlage, tabel A, rubriek XXXIII ( § 1, 2°, vervangen)
- Bijlage, tabel A, rubriek XXXVI ( § 1, vervangen)
* KB van 30.04.2013 - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 7, 10, 13, 14, 18, 19, 20, 22, 23, 24, 31, 39, 46, 48, 51, 53, 54 en 56 met betrekking tot de belasting over de toegevoegde waarde (B.S. 08.05.2013)
Wijzigt met ingang van 01.01.2013 :
- Bijlage, tabel A, rubriek XXII ( gewijzigd) [enkel de Franse tekst]
- Bijlage, tabel A, rubriek XXVI ( gewijzigd) [enkel de Franse tekst]
- Bijlage, tabel A, rubriek XXXI ( gewijzigd)
```

