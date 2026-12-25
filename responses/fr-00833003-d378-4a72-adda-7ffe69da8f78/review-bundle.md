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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 17577545105c976f3807cf459ccd3919d1048073"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at 17577545105c976f3807cf459ccd3919d1048073"
 }
]
```

## lk-0b160003-a110-4e16-8016-00000000d420

- inputSha256: `2533f7390aac342b1ce4bb56fa47ece3b453ef39f4608216a60a3390259f4186`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2a8380afe148dd87f508d443 (cited), flemish-heritage-government-decree-2014/p-69c9bbbed96f5ceb486df204 (cited), flemish-heritage-government-decree-2014/p-02c51cb94b8fc2381a0d77b9 (context), flemish-heritage-government-decree-2014/p-96a71af4bde4dc3752af7341 (context), flemish-heritage-government-decree-2014/p-888c584b8aa8c1db66b30021 (cited), flemish-enforcement-framework-decree-2023-codex/p-35dead060dd53ed2a6223cde (context), flemish-enforcement-framework-decree-2023-codex/p-e25b2617549f239ff6b21ecf (cited), flemish-enforcement-framework-decree-2023-codex/p-d14bfaff509c05d9c6c3201d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d420","kind":"deadline","title":"Heritage restoration or security measure executed ex officio (Government decree Article 12.6.4, § 3): goods removed and stored and not claimed within ninety days may be sold, or given away or destroyed if sale is not possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-69c9bbbed96f5ceb486df204","versionId":"1538258","versionStart":"2026-02-06","quote":"§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-69c9bbbed96f5ceb486df204","versionId":"1538258","versionStart":"2026-02-06","quote":"De termijn van negentig dagen , vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden. In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-69c9bbbed96f5ceb486df204","versionId":"1538258","versionStart":"2026-02-06","quote":"Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-888c584b8aa8c1db66b30021","versionId":"1538258","versionStart":"2026-02-06","quote":"§1. Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie dat in een verslag van bewaring."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-888c584b8aa8c1db66b30021","versionId":"1538258","versionStart":"2026-02-06","quote":"Een afschrift van het verslag van bewaring wordt verstrekt aan degene die die zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende."},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2a8380afe148dd87f508d443","versionId":"1538258","versionStart":"2026-02-06","quote":"§2. De gerechtsdeurwaarder, de toezichthouder of de herstelinstantie zorgt voor de bewaring van de opgeslagen zaken en geeft die zaken terug aan de rechthebbende."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2a8380afe148dd87f508d443","versionId":"1538258","versionStart":"2026-02-06","quote":"De gerechtsdeurwaarder, de toezichthouder of de herstelinstantie, vermeld in het eerste lid, zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van de bewaring, zijn voldaan."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2a8380afe148dd87f508d443","versionId":"1538258","versionStart":"2026-02-06","quote":"Als geen van de rechthebbenden als herstelplichtige overtreder of als houder van rechten als vermeld in artikel 71, §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van de bewaring."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-e25b2617549f239ff6b21ecf","versionId":"1544797","versionStart":"2026-09-08","quote":"De gerechtsdeurwaarder, de herstelinstantie of de toezichthouder kunnen overgaan tot verzegeling van gebouwen, terreinen en wat zich daarin of daarop bevindt, of het meevoeren en opslaan van ter plaatse aanwezige zaken, als de ambtshalve uitvoering dat vereist."}],"actor":{"text":"Bailiff, supervisor or restoration authority that removed and stored the goods","evidenceIds":["e1","e4"]},"action":{"text":"May sell the removed and stored goods if the rightholder has not claimed them within ninety days after the removal. Only if a sale is not possible, may transfer ownership of the goods free of charge to a third party or have them destroyed.","evidenceIds":["e1"]},"conditions":[{"text":"The goods were removed and stored under the power of article 71, § 1, second paragraph, of the Flemish Enforcement Framework Decree of 14 July 2023, which the bailiff, the restoration authority or the supervisor may use when the ex officio execution requires it.","evidenceIds":["e4","e9"]},{"text":"The removal was recorded in a storage report. A copy of that report is given to the person who had the goods under control and, if the rightholder is another person and is known, to the rightholder.","evidenceIds":["e4","e5"]},{"text":"The rightholder has not claimed the goods within ninety days after the removal. Until then the bailiff, supervisor or restoration authority keeps the goods and returns them to the rightholder. It may suspend the release until the costs of the ex officio execution of the administrative restoration or security decision, including its preparation, and the storage costs have been paid. If no rightholder can be regarded as the offender liable for restoration or as a holder of rights referred to in article 71, § 2, second paragraph, of the Framework Decree, the release can be made dependent only on payment of the storage costs.","evidenceIds":["e1","e6","e7","e8"]}],"exceptions":[{"text":"The ninety days need not be awaited once the storage costs, plus the estimated costs of the sale, the free transfer or the destruction, become disproportionately high in relation to the value of the goods. In that case reasonable efforts are made to identify the rightholder and to inform them in time of the intended free transfer or destruction.","evidenceIds":["e2"]}],"timing":[{"text":"Ninety days after the removal, unless the exception for disproportionate costs applies.","evidenceIds":["e1","e2"]},{"text":"A sale, free transfer or destruction may never take place within fourteen days after the copy of the storage report of § 1 was provided, unless the goods are dangerous substances or substances that deteriorate earlier.","evidenceIds":["e3","e5"]}],"limitations":["Draft reading of archived Article 12.6.4. (Codex version 1538258; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Article 12.6.4 has three paragraphs; all three were read. The text does not define 'disproportionately high', does not say who receives the proceeds of a sale, and does not say how the rightholder is identified or informed. Those points are UNKNOWN. Article 71, § 2, second paragraph, of the Framework Decree, which defines the holders of rights, was not read for this record.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus reviews claude-w25-rev-a and claude-w25-rev-b, the scope (article 71, § 1, second paragraph, of the Framework Decree), the storage report and its copy (§ 1) and custody, return and suspension of release (§ 2) were added as conditions. The early-disposal exception now states the comparison with the value of the goods and limits the notice efforts to an intended free transfer or destruction. The fourteen-day bar now runs from the copy of the § 1 storage report, with the exception for dangerous substances or substances that deteriorate earlier. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."]}
```

## lk-0b160003-a110-4e16-8016-00000000d481

- inputSha256: `92428e98d11a744311d8bf4147b12a6268527271124702e37f9217632ce97d13`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-69c9bbbed96f5ceb486df204 (context), flemish-heritage-government-decree-2014/p-02c51cb94b8fc2381a0d77b9 (cited), flemish-heritage-government-decree-2014/p-1ee2ae6b22200c6ad057c0c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d481","kind":"financial","title":"Heritage administrative prosecution (Government decree Article 12.7.1): 60% of the proceeds collected yearly by the Flemish authorities go to the municipality of the establishment when local staff drew up the report","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02c51cb94b8fc2381a0d77b9","versionId":"1538259","versionStart":"2026-02-06","quote":"Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of inbreuk als vermeld in artikel 11.2.2 en 11.2.4 van het Onroerenderfgoeddecreet van 12 juli 2013, artikel 13/1 en 13/2 van het decreet van 29 maart 2002 tot bescherming van varend erfgoed, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02c51cb94b8fc2381a0d77b9","versionId":"1538259","versionStart":"2026-02-06","quote":"Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis is geïnd."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-02c51cb94b8fc2381a0d77b9","versionId":"1538259","versionStart":"2026-02-06","quote":"In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden."}],"actor":{"text":"Municipality in which the establishment (vaststelling) took place","evidenceIds":["e1"]},"action":{"text":"Receives 60% of the proceeds collected yearly by the Flemish authorities from the administrative prosecution of the offences and infringements of articles 11.2.2 and 11.2.4 of the Immovable Heritage Decree of 12 July 2013, articles 13/1 and 13/2 of the decree of 29 March 2002 on the protection of nautical heritage, and articles 103 and 104 of the Flemish Enforcement Framework Decree of 14 July 2023.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Municipal staff, staff of an intermunicipal partnership or staff of the local police drew up the official report (proces-verbaal) or the establishment report on which the administrative prosecution is based.","evidenceIds":["e1"]}],"quantities":[{"text":"60% of the proceeds collected yearly. Proceeds are the money collected after deduction of the costs of its forced recovery.","evidenceIds":["e2","e3"]}],"limitations":["Draft reading of archived Article 12.7.1. (Codex version 1538259; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","This record states how collected proceeds are shared between the Flemish authorities and a municipality. It creates no fine and no payment duty for an offender, a contractor or any other person. Proceeds of other prosecutions, and cases where other staff drew up the report, are not covered. The text does not say how or when the municipality's share is paid; that is UNKNOWN.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus review claude-20261223-rv2d, the action now names the listed offences and infringements whose administrative prosecution yields the proceeds, the yearly collection by the Flemish authorities and the municipality of the establishment; the report condition and the definition of proceeds are stated separately. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."]}
```

## lk-0b160003-a110-4e16-8016-00000000d7a1

- inputSha256: `05524494933a47de633934527c050d025c6dc9d95c695f8b61fc637ac0d9d56f`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-fdc6de8f31d40275c970a804 (context), flemish-heritage-government-decree-2014/p-36d769862251ffbb050f7b50 (cited), flemish-heritage-government-decree-2014/p-44b62fc537ca20622ba62e10 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d7a1","kind":"reference","title":"Heritage project call (Government decree Article 10.3.6): the minister launches the call at least on the agency website and fixes all ten listed elements in it","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"In de projectoproep bepaalt de minister al de volgende elementen:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"1° het thema, de doelstellingen en de doelgroep van de oproep;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"2° het subsidiepercentage;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"3° het maximumbedrag van de subsidie;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"4° de subsidiabele en niet-subsidiabele projectkosten;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"5° de maximale duurtijd en de uiterste startdatum van de projecten;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"6° het totaalbudget dat beschikbaar is om de oproep tot projectsubsidieaanvragen te financieren;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"7° de deelnemingsvoorwaarden;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"8° de beoordelingscriteria, eventueel aangevuld met bijkomende beoordelingscriteria zoals vermeld in artikel 10.3.8, tweede lid;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"9° de volgende elementen van de aanvraag- en selectieprocedure:"},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"a) de indieningstermijn voor het aanvraagdossier;"},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"b) de dossiersamenstelling van de subsidieaanvraag;"},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"c) de selectieprocedure, en in voorkomend geval, de samenstelling en de nadere regels voor de werking en de organisatie van de jury;"},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"d) de uiterste datum van de selectiebeslissing vermeld in artikel 10.3.10;"},{"id":"e16","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"e) de wijze van openbaarmaking van de geselecteerde projecten;"},{"id":"e17","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"10° de eventuele nadere regels over:"},{"id":"e18","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"a) de uitvoering van en de rapportage over de voortgang van het project en de termijn waarin het inhoudelijk en financiële eindrapport vermeld in artikel 10.3.13, moet worden ingediend;"},{"id":"e19","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-36d769862251ffbb050f7b50","versionId":"1542446","versionStart":"2026-04-15","quote":"b) het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie."},{"id":"e20","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e21","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"Minister","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Must launch a project call under article 10.3.2 at least on the agency's website, and must fix all of the following in the call: (1) the theme, objectives and target group; (2) the subsidy rate; (3) the maximum subsidy amount; (4) the eligible and non-eligible project costs; (5) the maximum duration and latest start date of the projects; (6) the total budget available for the call; (7) the participation conditions; (8) the assessment criteria, possibly supplemented with additional criteria as referred to in article 10.3.8, second paragraph; (9) for the application and selection procedure: the filing term for the application dossier, the composition of the application dossier, the selection procedure and, where applicable, the composition and the working and organisation rules of the jury, the latest date of the selection decision of article 10.3.10, and how the selected projects are made public; (10) any further rules on the execution of the project and progress reporting, the term for filing the substantive and financial final report of article 10.3.13, supervision of the use of the subsidy and its payment.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]},"conditions":[{"text":"The call is launched on or after 15 April 2026. A call launched before that date follows the rules that applied before it.","evidenceIds":["e20","e21"]}],"limitations":["Draft reading of archived Article 10.3.6. (Codex version 1542446; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Article 10.3.6 got this wording from article 7 of the government decree of 3 April 2026, which enters into force on 15 April 2026 (its article 32). The text of article 10.3.6 in force before that date is not archived, so the content of calls launched earlier is UNKNOWN. Item 10 covers only further rules that the minister chooses to set.","The decision to launch the call needs the prior advice of the Finance Inspectorate (article 10.3.10/1, 1°, in lk-d76bd5d6-b22a-456b-a46f-b7de8f372739); the advice before a grant above EUR 500,000 is a separate rule (lk-59cfc5fe-cdfa-444f-a809-f1aaa0b321c6). The limits of the rate are in lk-4fbf01be-8364-4297-993d-3db84b8afbc5. No call is archived, so the values that a given call fixes are UNKNOWN.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus reviews claude-20261223-rv16a, claude-w25-rev-a and claude-w25-rev-b, the action now lists all ten elements of the second paragraph, and the transitional rule of articles 30 and 32 of the decree of 3 April 2026 was added as a condition. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."]}
```

## lk-0b160003-a110-4e16-8016-00000000dacd

- inputSha256: `2cb5def5ddb05656689bcabbfa2e73f4220992f990dee05866a6e575e8a60ff1`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-f16daf121e88784c9277c1ae (context), flemish-heritage-government-decree-2014/p-4316a6e3300c809ae3e128b7 (cited), flemish-heritage-government-decree-2014/p-03782631fcdef38084e23b09 (context), flemish-heritage-government-decree-2014/p-ca54d8aa75914a4a9fd26891 (context), flemish-heritage-government-decree-2014/p-b372020f58867e622e9a5aab (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dacd","kind":"reference","title":"Heritage call project subsidy (Government decree Article 10.3.13, § 4): the minister may set further rules in the call on payment, the balance and the content of the final reports","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4316a6e3300c809ae3e128b7","versionId":"1542459","versionStart":"2026-04-15","quote":"§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b372020f58867e622e9a5aab","versionId":"1542459","versionStart":"2026-04-15","quote":"§2. In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in de projectoproep, die ingaat op de dag na de afloop van het project een inhoudelijk eindrapport aan het agentschap, dat minstens de volgende gegevens bevat:"},{"id":"e3","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"Minister, in the project call","evidenceIds":["e1"]},"action":{"text":"May set, in the project call, further rules on the payment of the subsidy, the calculation of the balance, and the mandatory statements and documents in the substantive final report and the financial final report of § 2.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is a project subsidy after a project call; the beneficiary files the final reports of § 2 within the term fixed in the call.","evidenceIds":["e1","e2"]},{"text":"The call is launched on or after 15 April 2026. A call launched before that date follows the rules that applied before it.","evidenceIds":["e3","e4"]}],"limitations":["Draft reading of archived Article 10.3.13. (Codex version 1542459; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","This record states only the power of § 4. The rules that apply without further rules in the call are in § 1 (advance of 70% at the start), § 2 (minimum content of the substantive and financial final reports), § 3 (further explanations or proof on request) and § 5 (recovery of overpayments) of article 10.3.13. Article 10.3.13 was replaced by article 14 of the government decree of 3 April 2026, in force on 15 April 2026 (its article 32); the earlier text is not archived, so the rules for calls launched before that date are UNKNOWN.","The project subsidy that the minister grants on his own initiative for exceptional, unforeseen or urgent projects (article 10.3.19) is not granted after a call; its payment and final reports follow article 10.3.19, § 6, with the term set in the award decision.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus reviews claude-20261223-rv16a, claude-w25-rev-a and claude-w25-rev-b, the transitional rule of articles 30 and 32 of the decree of 3 April 2026 was added as a condition, the power was tied to the call and the reports of § 2, and the special subsidy of article 10.3.19 was distinguished. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."]}
```

## lk-0b160003-a110-4e16-8016-00000000dbfb

- inputSha256: `1085770a18ee8f2f8d9e72079ff1a69da04c40f584918ae0864e94d4bf91cc7f`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-1ab3c055b908df02664e0955 (context), flemish-heritage-government-decree-2014/p-9a60d94269add89c9e541fa6 (cited), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (context), flemish-heritage-government-decree-2014/p-be734c063d02f2506550a9ae (context), flemish-heritage-government-decree-2014/p-b8fa338279a7a83515644b12 (cited), flemish-heritage-government-decree-2014/p-e400b4feb485097dc06fd806 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-8e56c51853073279b592c147 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-1a51062051e48937fcf499a0 (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-24f4694476a9501aaf3902f6 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dbfb","kind":"threshold","title":"Special heritage project subsidy for exceptional, unforeseen or urgent projects (Government decree Article 10.3.19, § 5): Finance Inspectorate advice before a grant above EUR 500,000","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9a60d94269add89c9e541fa6","versionId":"1542462","versionStart":"2026-04-15","quote":"§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b8fa338279a7a83515644b12","versionId":"1542462","versionStart":"2026-04-15","quote":"§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."},{"id":"e3","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-1a51062051e48937fcf499a0","quote":"Art. 16. Aan hoofdstuk 10 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 2 september 2022, wordt een afdeling 4, die bestaat uit een artikel 10.3.19 toegevoegd die luidt als volgt:"},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"Minister, who grants the subsidy by ministerial decision","evidenceIds":["e1","e2"]},"action":{"text":"Must obtain the prior advice of the Finance Inspectorate before granting the subsidy by ministerial decision if the subsidy granted is higher than EUR 500,000.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is the project subsidy that the minister grants on his own initiative, within the budget credits, to projects of an exceptional, unforeseen or urgent nature that fit the policy objectives of the Immovable Heritage policy note (§ 1).","evidenceIds":["e2"]}],"exceptions":[{"text":"For a subsidy of EUR 500,000 or less, § 5 requires no advice before the grant.","evidenceIds":["e1"]}],"timing":[{"text":"Article 10.3.19 was inserted by article 16 of the government decree of 3 April 2026, which enters into force on 15 April 2026.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Threshold: a granted amount higher than EUR 500,000.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 10.3.19. (Codex version 1542462; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","This rule does not apply to project subsidies after a call, for which article 10.3.10/1 sets the advice rules (lk-d76bd5d6-b22a-456b-a46f-b7de8f372739 and lk-59cfc5fe-cdfa-444f-a809-f1aaa0b321c6). § 5 says nothing about other financial controls; whether others apply is UNKNOWN here, and the government decree Vlaamse Codex Overheidsfinanciën of 17 May 2019 is not archived.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus reviews claude-20261223-rv16a, claude-w25-rev-a and claude-w25-rev-b, the title and a condition now name the special subsidy of § 1, the call subsidies are distinguished, and the start date is taken from articles 16 and 32 of the decree of 3 April 2026. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."]}
```

## lk-0b160003-a110-4e16-8016-00000000dccf

- inputSha256: `17ce1393a494007520501da99a23d393f39b0d51ad7265cfd49d4078c0f26d62`
- dependencyDigests: `{"lk-2378e5c4-7746-4bef-8c61-ef82401d3720": "f68e6b9ed365bd144e734a5d50dca77419b0e91f0ebd4198537dffcfb3839184"}`
- passages: flemish-heritage-government-decree-2014/p-11cbe1d587dac6ab61569ad9 (context), flemish-heritage-government-decree-2014/p-176f37940c6bc8c09f702a42 (cited), flemish-heritage-government-decree-2014/p-4bfb23d3c2d746b86d67265e (context), flemish-heritage-enforcement-amendment-2025-12-12/p-cd6db0c94c6649c3c3afb6f5 (context), flemish-heritage-enforcement-amendment-2025-12-12/p-f7803da689f4f51ac6950899 (cited), flemish-heritage-enforcement-amendment-2025-12-12/p-dd9534522ebe12fff9e18543 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dccf","kind":"exception","title":"Heritage enforcement (Government decree Article 12.4.1, § 11): persons with the necessary knowledge and qualities but without the required training may be appointed as supervisor or heritage inspector for one non-renewable five-year term","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-176f37940c6bc8c09f702a42","versionId":"1549970","versionStart":"2026-09-08","quote":"§11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder of inspecteur Onroerend Erfgoed voor een niet-verlengbare termijn van vijf jaar."},{"id":"e2","sourceId":"flemish-heritage-enforcement-amendment-2025-12-12","passageId":"p-f7803da689f4f51ac6950899","quote":"§ 11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder voor een niet-verlengbare termijn van vijf jaar."}],"actor":{"text":"Authority that appoints heritage supervisors or heritage inspectors (not named in § 11)","evidenceIds":["e1"]},"action":{"text":"May, by way of derogation from § 2 and without prejudice to § 9, appoint persons who have the necessary knowledge and qualities but have not yet followed the required training as supervisor or as heritage inspector (inspecteur Onroerend Erfgoed) for a non-renewable term of five years.","evidenceIds":["e1"]},"timing":[{"text":"One term of five years, which cannot be renewed.","evidenceIds":["e1"]},{"text":"In the text of the amending government decree of 12 December 2025, § 11 allowed the appointment only as supervisor. The appointment as heritage inspector appears in Codex version 1549970 (publisher start 2026-09-08, not verified).","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived Article 12.4.1. (Codex version 1549970; publisher start 2026-09-08T00:00:00, end unspecified). The publisher dates are not a verified effective period.","In the archived amending government decree of 12 December 2025, § 11 allowed the appointment only as supervisor (toezichthouder). The words 'or heritage inspector' appear in Codex version 1549970 (publisher start 2026-09-08); the act that added them is not archived, so the inspector part is read only from the Codex consolidation and its start date is not verified. The entry into force of the decree of 12 December 2025 was not checked in its text.","§ 11 derogates only from § 2. It does not concern the training for the capacity of judicial police officer (§ 5). The start of the training requirements (§ 9, first paragraph) is in lk-2378e5c4-7746-4bef-8c61-ef82401d3720, which also repeats this derogation as an exception. No record holds the § 2 rule itself.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus reviews claude-20261223-rv16a, claude-w25-rev-a and claude-w25-rev-b, 'suitably knowledgeable' was replaced by the necessary knowledge and qualities, the version history of the inspector part was added, and the record is linked to the § 9 start rule. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-2378e5c4-7746-4bef-8c61-ef82401d3720","evidenceIds":["e1"],"note":"§ 11 applies without prejudice to § 9, whose first paragraph sets when the training requirements start to apply."}],"unresolvedReferences":[{"type":"EXCEPTION_TO","citation":"Heritage government decree of 16 May 2014, article 12.4.1, § 2 (training required before designation as supervisor)","sourceId":"flemish-heritage-government-decree-2014","evidenceIds":["e1"],"note":"No record states the § 2 rule yet."}]}
```

## lk-0b160003-a110-4e16-8016-00000000dcd0

- inputSha256: `33ce464cdf995716a79271122bcfec0a8dbe42696fddf9d6224754b5d9731617`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-176f37940c6bc8c09f702a42 (context), flemish-heritage-government-decree-2014/p-4bfb23d3c2d746b86d67265e (cited), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-db8b6f8a68e5627f32f44734 (context), flemish-heritage-government-decree-2014/p-4ef9199cb1359aa130dce4bf (cited), flemish-heritage-government-decree-2014/p-1688a50bc23bd59c321a8563 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000dcd0","kind":"obligation","title":"Heritage enforcement (Government decree Article 12.4.1, § 12): supervisors attend continuing training on the six subjects of § 2 when summoned","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4bfb23d3c2d746b86d67265e","versionId":"1549970","versionStart":"2026-09-08","quote":"§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4bfb23d3c2d746b86d67265e","versionId":"1549970","versionStart":"2026-09-08","quote":"Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"1° het proportionele gebruik van de bevoegdheden voor het toezicht en de opsporing, vermeld in de hoofdstuk 2 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"2° processen-verbaal en verslagen van vaststelling opstellen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"3° communicatievaardigheden en conflictbeheersing;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"4° verdachten en getuigen verhoren;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"5° het gebruik van de bevoegdheid om beveiligingsmaatregelen op te leggen, vermeld in hoofdstuk 5 van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ef9199cb1359aa130dce4bf","versionId":"1549970","versionStart":"2026-09-08","quote":"6° de kennis van het onroerend en varend erfgoed en de relevante regelgeving."}],"actor":{"text":"Heritage supervisors, including the supervisors referred to in article 107, first paragraph, of the Flemish Enforcement Framework Decree of 14 July 2023","evidenceIds":["e1"]},"action":{"text":"Must attend continuing training on the subjects of § 2, first paragraph, 1° to 6° (the proportionate use of the supervision and investigation powers of chapter 2 of the Framework Decree; drawing up official reports and establishment reports; communication skills and conflict management; questioning suspects and witnesses; the use of the power to impose security measures of chapter 5 of the Framework Decree; knowledge of immovable and nautical heritage and the relevant rules) when the Justice and Enforcement Agency or the heritage agency summons them.","evidenceIds":["e1","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The Justice and Enforcement Agency or the heritage agency has summoned the supervisor for the training.","evidenceIds":["e1"]}],"exceptions":[{"text":"§ 12 does not apply to staff of the operational framework of the police services referred to in article 2 of the Police Function Act of 5 August 1992.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 12.4.1. (Codex version 1549970; publisher start 2026-09-08T00:00:00, end unspecified). The publisher dates are not a verified effective period.","§ 12 is continuing training on summons. The initial training required before designation (§ 2) and its start (§ 9, first paragraph, lk-2378e5c4-7746-4bef-8c61-ef82401d3720) are separate rules, as is the duty of staff already in office and early appointees to follow training when summoned (§ 9, third paragraph, lk-d7bae88c-e777-4bf4-98f8-dd110065bd4b). The text sets no frequency or length for the continuing training; that is UNKNOWN. § 12 has the same wording in the archived amending government decree of 12 December 2025.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923, the action now lists the six subjects of § 2, includes the supervisors of article 107, first paragraph, of the Framework Decree, and states the police exclusion as an exception; § 12 is distinguished from the initial training. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."]}
```

## lk-0b160003-a110-4e16-8016-00000000df0d

- inputSha256: `d13524d0d037e6847e1f2ad1438e080dfd65afd6aaf6c3ca1a5ed76886fe0bdb`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-20c4ef40ed914b607787d283 (context), flemish-heritage-government-decree-2014/p-47d40336cadd2450c2e15833 (cited), flemish-heritage-government-decree-2014/p-5e530d66130fbff37ba374e3 (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (cited), flemish-heritage-government-decree-2014/p-372eff048513144bfb73cd84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000df0d","kind":"reference","title":"Heritage operating subsidy for foundations and associations (Government decree Article 10.1.48, first paragraph): minimum content of the award decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"Het toekenningsbesluit van de werkingssubsidie, vermeld in artikel 10.1.44, bevat minstens de volgende elementen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"1° de beoogde doelstellingen die met de subsidie ondersteund worden;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"2° de activiteiten waarmee de beoogde doelstellingen gerealiseerd worden;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"3° de indicatoren voor de evaluatie;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"4° de periode waarin de gesubsidieerde activiteiten plaatsvinden;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"5° het bedrag van de subsidie en de eventuele indexering van de subsidie;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"6° de subsidiabele en niet-subsidiabele kosten;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"7° de eventuele nadere regels voor de rapportering, het toezicht en de evaluatie van de subsidie;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"8° de eventuele specifieke modaliteiten over de uitbetaling;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-47d40336cadd2450c2e15833","versionId":"1553523","versionStart":"2026-12-03","quote":"9° de eventuele nadere voorwaarden voor het gebruik van de subsidie en voor de gesubsidieerde activiteiten."},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3528b61912dac75c02e06467","versionId":"1553519","versionStart":"2026-12-03","quote":"Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid."}],"actor":{"text":"Minister, who grants the operating subsidy of article 10.1.44","evidenceIds":["e1","e11"]},"action":{"text":"The award decision of the operating subsidy contains at least: (1) the objectives supported by the subsidy; (2) the activities through which those objectives are achieved; (3) the indicators for the evaluation; (4) the period in which the subsidised activities take place; (5) the amount of the subsidy and any indexation; (6) the eligible and non-eligible costs; (7) any further rules for reporting, supervision and evaluation of the subsidy; (8) any specific payment arrangements; (9) any further conditions for the use of the subsidy and for the subsidised activities.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"The subsidy is the operating subsidy that the minister grants on his own initiative, within the budget credits, to a foundation or association with legal personality whose structural work aims among other things to contribute to Flemish immovable heritage policy (article 10.1.44).","evidenceIds":["e11"]}],"limitations":["Draft reading of archived Article 10.1.48. (Codex version 1553523; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","This record covers only the first paragraph of article 10.1.48. The criteria for fixing the amount (second paragraph), the adjustment of the action plan and cost estimate (third paragraph) and the minister's power to adjust multi-year amounts (fourth paragraph) are separate rules not stated here. The exclusions of article 10.1.44 for certain public bodies and other legal persons are not stated here. The archived government decree of 16 October 2026 contains this text; its entry into force was not verified here.","LR5 improvement 2026-12-25: after the GPT-6.2 review chatgpt-p1-016-20261213-1923 and the Opus reviews claude-20261223-rv16a, claude-w25-rev-a and claude-w25-rev-b, the action now lists all nine minimum elements, the minister is named as actor and the operating subsidy of article 10.1.44 is stated as a condition. Quotations were checked against the archived text.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-2a8380afe148dd87f508d443 (cited by lk-0b160003-a110-4e16-8016-00000000d420)

```text
§2. De gerechtsdeurwaarder, de toezichthouder of de herstelinstantie zorgt voor de bewaring van de opgeslagen zaken en geeft die zaken terug aan de rechthebbende.
De gerechtsdeurwaarder, de toezichthouder of de herstelinstantie, vermeld in het eerste lid, zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van de bewaring, zijn voldaan. Als geen van de rechthebbenden als herstelplichtige overtreder of als houder van rechten als vermeld in artikel 71, §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van de bewaring.
```

### flemish-heritage-government-decree-2014 p-69c9bbbed96f5ceb486df204 (cited by lk-0b160003-a110-4e16-8016-00000000d420, lk-0b160003-a110-4e16-8016-00000000d481)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen , vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden. In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-heritage-government-decree-2014 p-02c51cb94b8fc2381a0d77b9 (cited by lk-0b160003-a110-4e16-8016-00000000d420, lk-0b160003-a110-4e16-8016-00000000d481)

```text
Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of inbreuk als vermeld in artikel 11.2.2 en 11.2.4 van het Onroerenderfgoeddecreet van 12 juli 2013, artikel 13/1 en 13/2 van het decreet van 29 maart 2002 tot bescherming van varend erfgoed, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld.
Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis is geïnd.
In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden.
```

### flemish-heritage-government-decree-2014 p-96a71af4bde4dc3752af7341 (context by lk-0b160003-a110-4e16-8016-00000000d420)

```text
De monetaire waardering, vermeld in artikel 48, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, gebeurt voor publieke schade aan belangen die door het Onroerenderfgoeddecreet van 12 juli 2013 worden beschermd, en die zijn opgenomen in de bijlage die bij dit besluit is gevoegd, op basis van de regels en de forfaitaire bedragen, vermeld in de bijlage die bij dit besluit is gevoegd.
```

### flemish-heritage-government-decree-2014 p-888c584b8aa8c1db66b30021 (cited by lk-0b160003-a110-4e16-8016-00000000d420)

```text
§1. Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie dat in een verslag van bewaring. Een afschrift van het verslag van bewaring wordt verstrekt aan degene die die zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende.
```

### flemish-enforcement-framework-decree-2023-codex p-35dead060dd53ed2a6223cde (context by lk-0b160003-a110-4e16-8016-00000000d420)

```text
§7. Als een onregelmatigheid is hersteld bij financieel equivalent, wordt ze gedoogd door de Vlaamse regelgeving waarvan de miskenning aanleiding heeft gegeven tot het opleggen van die maatregel.
```

### flemish-enforcement-framework-decree-2023-codex p-e25b2617549f239ff6b21ecf (cited by lk-0b160003-a110-4e16-8016-00000000d420)

```text
§1. De ambtshalve uitvoering van gerechtelijk of bestuurlijk opgelegde publieke herstel- en beveiligingsmaatregelen gebeurt onder toezicht van de herstelinstantie of een gerechtsdeurwaarder. In geval van een mondeling beveiligingsbevel dat is uitgesproken door een toezichthouder, gebeurt de ambtshalve uitvoering onder toezicht van die toezichthouder tot aan de bekrachtiging van het bevel door de herstelinstantie, waarna die laatste het toezicht op de uitvoering overneemt.
De gerechtsdeurwaarder, de herstelinstantie of de toezichthouder kunnen overgaan tot verzegeling van gebouwen, terreinen en wat zich daarin of daarop bevindt, of het meevoeren en opslaan van ter plaatse aanwezige zaken, als de ambtshalve uitvoering dat vereist. De Vlaamse Regering kan de nadere regels bepalen voor de bewaring, teruggave en, indien noodzakelijk, eigendomsoverdracht om niet of vernietiging van de meegevoerde zaken aan de rechthebbenden.
Naar aanleiding van een ambtshalve uitvoering hebben personen die daarvoor zijn aangewezen door, naargelang het geval, de gerechtsdeurwaarder, de herstelinstantie of de toezichthouder, toegang tot elke plaats als dat redelijkerwijs noodzakelijk is voor de vervulling van hun taak.
```

### flemish-enforcement-framework-decree-2023-codex p-d14bfaff509c05d9c6c3201d (context by lk-0b160003-a110-4e16-8016-00000000d420)

```text
§2. Iedereen is gehouden om de regelmatige uitvoering van publieke herstel- en beveiligingsmaatregelen die conform dit decreet zijn opgelegd in bestuurlijke herstel- en beveiligingsbeslissingen, herstelschikkingen en gerechtelijke beslissingen, door de herstelplichtige of de bevoegde herstelinstantie te gedogen, onverminderd het recht tot het instellen van derdenverzet of een beroep als vermeld in artikel 55, 68 of 74.
De kosten verbonden aan de uitvoering van publieke herstel- en beveiligingsmaatregelen kunnen ook worden verhaald op de houders van rechten op het goed waarop de maatregelen betrekking hebben, ten belope van de verrijking die de uitvoering van de maatregelen hen rechtstreeks heeft opgeleverd.
De uitvoering van uitvoerbare publieke herstel- en beveiligingsmaatregelen is vrijgesteld van die vergunningen, toelatingen of machtigingen die zijn ingesteld door Vlaamse regelgeving waarvan de miskenning aanleiding heeft gegeven tot het opleggen van die maatregelen.
```

### flemish-heritage-government-decree-2014 p-1ee2ae6b22200c6ad057c0c8 (context by lk-0b160003-a110-4e16-8016-00000000d481)

```text
De minister en de Vlaamse minister, bevoegd voor justitie en handhaving, stellen, elk wat hem of haar betreft, de algemene beleidslijnen, vermeld in artikel 76, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, vast bij ministerieel besluit als ze alleen de gewenste toepassing of de voorgenomen interpretatie betreffen van de regels voor de handhavingvan het Onroerenderfgoeddecreet van 12 juli 2013 en het decreet van 29 maart 2002 tot bescherming van varend erfgoed.
De algemene beleidslijnen, vermeld in het eerste lid, kunnen worden aangevuld en geconcretiseerd in een handhavingsprogramma Onroerend Erfgoed.
Het handhavingsprogramma Onroerend Erfgoed wordt vastgesteld door de Vlaamse regering. Het goedgekeurde handhavingsprogramma Onroerend Erfgoed wordt bekendgemaakt op de website van het agentschap. De minister kan het handhavingsprogramma Onroerend Erfgoed verder aanvullen of verfijnen.
De minister rapporteert periodiek, en minstens in het tweede en vijfde jaar van de regeerperiode, over de uitvoering van de beleidslijnen en het handhavingsprogramma Onroerend Erfgoed, vermeld in het eerste tot en met derde lid, in een handhavingsrapport Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-fdc6de8f31d40275c970a804 (context by lk-0b160003-a110-4e16-8016-00000000d7a1)

```text
...
```

### flemish-heritage-government-decree-2014 p-36d769862251ffbb050f7b50 (cited by lk-0b160003-a110-4e16-8016-00000000d7a1)

```text
De minister lanceert een projectoproep als vermeld in artikel 10.3.2, minstens op de website van het agentschap.
In de projectoproep bepaalt de minister al de volgende elementen:
1° het thema, de doelstellingen en de doelgroep van de oproep;
2° het subsidiepercentage;
3° het maximumbedrag van de subsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van de projecten;
6° het totaalbudget dat beschikbaar is om de oproep tot projectsubsidieaanvragen te financieren;
7° de deelnemingsvoorwaarden;
8° de beoordelingscriteria, eventueel aangevuld met bijkomende beoordelingscriteria zoals vermeld in artikel 10.3.8, tweede lid;
9° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijn voor het aanvraagdossier;
b) de dossiersamenstelling van de subsidieaanvraag;
c) de selectieprocedure, en in voorkomend geval, de samenstelling en de nadere regels voor de werking en de organisatie van de jury;
d) de uiterste datum van de selectiebeslissing vermeld in artikel 10.3.10;
e) de wijze van openbaarmaking van de geselecteerde projecten;
10° de eventuele nadere regels over:
a) de uitvoering van en de rapportage over de voortgang van het project en de termijn waarin het inhoudelijk en financiële eindrapport vermeld in artikel 10.3.13, moet worden ingediend;
b) het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-44b62fc537ca20622ba62e10 (context by lk-0b160003-a110-4e16-8016-00000000d7a1)

```text
Uiterlijk vóór de indieningstermijn in de projectoproep is verstreken, dient de aanvrager schriftelijk of via het daarvoor voorziene digitale platform een aanvraagdossier in bij het agentschap.
Het aanvraagdossier bevat al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een inhoudelijke beschrijving van het project, die al de volgende gegevens bevat:
a) een omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project;
b) een omschrijving van een of meer doelgroepen;
c) een uitwerking van de doelstellingen en de visie van het project in functie van de beoogde meerwaarde voor de doelgroep(en);
3° een motivatie waaruit blijkt dat het project voldoet aan de deelnemingsvoorwaarden, het thema en de doelstellingen vermeld in de projectoproep;
4° een plan van aanpak, dat al de volgende gegevens bevat:
a) de totale uitvoeringstermijn van het project;
b) een stappenplan met timing en opgave van de verschillende fasen, de beoogde tussentijdse resultaten en de mijlpalen van het project;
c) de uitvoerders van het project en de personen of organisaties die erbij betrokken zijn of zullen worden in functie van hun bijdrage in de verschillende fasen;
5° een financieel plan, dat al de volgende gegevens bevat:
a) de hoofdlijnen van de begroting voor het project;
b) een raming van de benodigde personeels- en werkingsmiddelen;
c) de financieringswijze van alle kosten die inherent zijn aan het project;
d) de opgave van subsidies die al zijn verkregen, of die nog te verwachten of nog aan te vragen zijn, en die de aanvrager op grond van andere wetgeving of reglementering dan dit besluit heeft verkregen of kan verkrijgen, en welke andere actoren het project mee bekostigen.
Het agentschap gaat na of het aanvraagdossier alle elementen, vermeld in het tweede lid, bevat en of de aanvraag voldoet aan de deelnemingsvoorwaarden vermeld in de projectoproep. Als het agentschap vaststelt dat de aanvraag niet alle elementen vermeld in het tweede lid bevat, kan het agentschap de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. In de projectoproep vermeld in artikel 10.3.2, kan de termijn bepaald worden waarin het agentschap om ontbrekende gegevens of documenten kan verzoeken.
Als de aanvrager nalaat de ontbrekende gegevens of documenten in te dienen binnen de termijn vermeld in het verzoek tot aanvulling, vermeld in het derde lid of niet voldoet aan de deelnemingsvoorwaarden, wordt de aanvraag onontvankelijk verklaard . Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-576f7b8ec00a882e8d499a04 (context by lk-0b160003-a110-4e16-8016-00000000d7a1, lk-0b160003-a110-4e16-8016-00000000dacd)

```text
Art. 29. Aan artikel 9 van hetzelfde besluit wordt een zesde lid toegevoegd, dat luidt als volgt:
"In afwijking van het eerste en tweede lid kan de samenwerkingsovereenkomst voor bijzondere opdrachten als vermeld in artikel 6, tweede lid van het decreet van 23 november 2023 specifieke subsidiepercentages en subsidiabele en niet-subsidiabele kosten bepalen.".
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-7dd6385670316275e32659bc (cited by lk-0b160003-a110-4e16-8016-00000000d7a1, lk-0b160003-a110-4e16-8016-00000000dacd)

```text
Art. 30. Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-c21912fa6039338795468ed4 (context by lk-0b160003-a110-4e16-8016-00000000d7a1, lk-0b160003-a110-4e16-8016-00000000dacd, lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
Art. 31. Ontvankelijke premieaanvragen op basis van het Varenderfgoedbesluit van 27 november 2015, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-d371d3dc3db90efbb37f2f9c (cited by lk-0b160003-a110-4e16-8016-00000000d7a1, lk-0b160003-a110-4e16-8016-00000000dacd, lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
Art. 32. Dit besluit treedt in werking op 15 april 2026.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-5227b720824589aaaee1f0bc (context by lk-0b160003-a110-4e16-8016-00000000d7a1, lk-0b160003-a110-4e16-8016-00000000dacd, lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
Art. 33. De Vlaamse minister, bevoegd voor het onroerend erfgoed, is belast met de uitvoering van dit besluit.
```

### flemish-heritage-government-decree-2014 p-f16daf121e88784c9277c1ae (context by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§3. Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen over het inhoudelijke en financiële eindrapport, vermeld in paragraaf 2, en de documenten die daarbij zijn gevoegd.
In het verzoek, vermeld in het eerste lid, bepaalt het agentschap de termijn waarin de begunstigde die verduidelijkingen of bewijstukken moet verstrekken. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie voor de niet-verantwoorde kosten verminderd worden.
```

### flemish-heritage-government-decree-2014 p-4316a6e3300c809ae3e128b7 (cited by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§4. De minister kan in de projectoproep de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in paragraaf 2.
```

### flemish-heritage-government-decree-2014 p-03782631fcdef38084e23b09 (context by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§5. Teveel uitbetaalde bedragen worden teruggevorderd.
```

### flemish-heritage-government-decree-2014 p-ca54d8aa75914a4a9fd26891 (context by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§1. Een voorschot van 70 % van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project.
```

### flemish-heritage-government-decree-2014 p-b372020f58867e622e9a5aab (cited by lk-0b160003-a110-4e16-8016-00000000dacd)

```text
§2. In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in de projectoproep, die ingaat op de dag na de afloop van het project een inhoudelijk eindrapport aan het agentschap, dat minstens de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten zijn gemaakt;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
```

### flemish-heritage-government-decree-2014 p-1ab3c055b908df02664e0955 (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§4. Het ministerieel besluit tot toekenning van de projectsubsidie bevat al de volgende elementen:
1° de doelstellingen en doelgroep van de projectsubsidie;
2° het subsidiepercentage dat minstens 60% en maximaal 100% bedraagt;
3° het maximumbedrag van de projectsubsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van het project, en de eventuele modaliteiten voor verlenging;
6° de eventuele nadere regels voor de uitvoering en de rapportage over de voortgang van het project;
7° de termijn waarin de begunstigde een inhoudelijk eindrapport en een financieel eindrapport als vermeld in paragraaf 6 moet bezorgen aan het agentschap en de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-9a60d94269add89c9e541fa6 (cited by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
```

### flemish-heritage-government-decree-2014 p-e72595d9cb3b4855121149cf (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project.
In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten werden aangewend;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen met betrekking tot het inhoudelijke en financiële eindrapport, vermeld in het tweede en derde lid, en de documenten die daarbij zijn gevoegd. In dat verzoek bepaalt het agentschap de termijn waarin dat moet gebeuren. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie met betrekking voor de niet-verantwoorde kosten verminderd worden.
De minister kan in het besluit tot toekenning de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in het tweede en derde lid.
```

### flemish-heritage-government-decree-2014 p-be734c063d02f2506550a9ae (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
...
```

### flemish-heritage-government-decree-2014 p-b8fa338279a7a83515644b12 (cited by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-e400b4feb485097dc06fd806 (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring.
De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-8e56c51853073279b592c147 (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
Art. 15. In hetzelfde besluit worden de volgende artikelen opgeheven:
1° artikel 10.3.14;
2° artikel 10.3.15, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-1a51062051e48937fcf499a0 (cited by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
Art. 16. Aan hoofdstuk 10 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 2 september 2022, wordt een afdeling 4, die bestaat uit een artikel 10.3.19 toegevoegd die luidt als volgt:
"Afdeling 4. Projectsubsidies voor projecten met een uitzonderlijk, onvoorzien of urgent karakter
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-24f4694476a9501aaf3902f6 (context by lk-0b160003-a110-4e16-8016-00000000dbfb)

```text
Art. 10.3.19. § 1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
§ 2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring.
De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
§ 3. De begunstigde van de projectsubsidie bezorgt voorafgaand aan de toekenning schriftelijk aan het agentschap een inhoudelijke beschrijving van het project, de omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project, een plan van aanpak en een financieel plan.
§ 4. Het ministerieel besluit tot toekenning van de projectsubsidie bevat al de volgende elementen:
1° de doelstellingen en doelgroep van de projectsubsidie;
2° het subsidiepercentage dat minstens 60% en maximaal 100% bedraagt;
3° het maximumbedrag van de projectsubsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van het project, en de eventuele modaliteiten voor verlenging;
6° de eventuele nadere regels voor de uitvoering en de rapportage over de voortgang van het project;
7° de termijn waarin de begunstigde een inhoudelijk eindrapport en een financieel eindrapport als vermeld in paragraaf 6 moet bezorgen aan het agentschap en de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
§ 5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
§ 6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project.
In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
```

### flemish-heritage-government-decree-2014 p-11cbe1d587dac6ab61569ad9 (context by lk-0b160003-a110-4e16-8016-00000000dccf)

```text
§10. De Vlaamse minister, bevoegd voor justitie en handhaving, kan opleidingen die zijn georganiseerd vóór de opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5, van toepassing waren, gelijkstellen met alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De Vlaamse minister, bevoegd voor justitie en handhaving, kan een lijst bepalen met gelijkwaardige diploma’s en getuigschriften, waarvan de houders vrijgesteld zijn van alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De minister kan in dezelfde zin als in het eerste en tweede lid beslissen, voor wat betreft de module, vermeld in paragraaf 2, 6°.
```

### flemish-heritage-government-decree-2014 p-176f37940c6bc8c09f702a42 (cited by lk-0b160003-a110-4e16-8016-00000000dccf, lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
§11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder of inspecteur Onroerend Erfgoed voor een niet-verlengbare termijn van vijf jaar.
```

### flemish-heritage-government-decree-2014 p-4bfb23d3c2d746b86d67265e (cited by lk-0b160003-a110-4e16-8016-00000000dccf, lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
```

### flemish-heritage-enforcement-amendment-2025-12-12 p-cd6db0c94c6649c3c3afb6f5 (context by lk-0b160003-a110-4e16-8016-00000000dccf)

```text
Art. 12.4.1. § 1. In dit artikel wordt verstaan onder Agentschap Justitie en Handhaving: het agentschap, opgericht bij het besluit van de Vlaamse Regering van 3 september 2021 tot oprichting van het intern verzelfstandigd agentschap "Agentschap Justitie en Handhaving".
§ 2. Personen kunnen alleen worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, als ze een opleiding hebben gevolgd die al de volgende modules omvat:
1° het proportionele gebruik van de bevoegdheden voor het toezicht en de opsporing, vermeld in de hoofdstuk 2 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° processen-verbaal en verslagen van vaststelling opstellen;
3° communicatievaardigheden en conflictbeheersing;
4° verdachten en getuigen verhoren;
5° het gebruik van de bevoegdheid om beveiligingsmaatregelen op te leggen, vermeld in hoofdstuk 5 van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
6° de kennis van het onroerend en varend erfgoed en de relevante regelgeving.
§ 3. De modules, vermeld in paragraaf 2, 1° tot en met 5°, worden aangeboden door instellingen die daarvoor erkend zijn door de Vlaamse minister, bevoegd voor justitie en handhaving.
§ 4. De module, vermeld in paragraaf 2, 6°, wordt aangeboden door het agentschap of door instellingen die daarvoor erkend zijn door de minister, en kan aangepast worden naargelang het profiel van de toezichthouder.
§ 5. Toezichthouders kunnen alleen worden bekleed met de hoedanigheden van officier van gerechtelijke politie of van officier van gerechtelijke politie - hulpofficier van de procureur des Konings, als ze een opleiding hebben gevolgd over het gebruik van de specifieke bevoegdheden die verbonden zijn aan die hoedanigheden, die wordt aangeboden door instellingen die daarvoor erkend zijn door de Vlaamse minister, bevoegd voor justitie en handhaving.
§ 6. Personeelsleden kunnen alleen als inspecteur Onroerend Erfgoed worden aangewezen als ze de opleidingen, vermeld in paragraaf 2 en 5, hebben gevolgd.
§ 7. Met het oog op hun erkenning richten de instellingen, vermeld in paragraaf 3 tot en met 5, een aanvraag tot de bevoegde minister, waarin ze aantonen dat al de volgende erkenningsvoorwaarden zijn vervuld:
1° ze beschikken over gekwalificeerde medewerkers;
2° ze beschikken over de nodige lokalen en materiële uitrusting;
3° ze beschikken over leerplannen die een adequate invulling geven aan de leerdoelen van de modules, vermeld in paragraaf 2.
De bevoegde minister kan de erkenningsvoorwaarden, vermeld in het eerste lid, nader bepalen.
De bevoegde minister kan de erkenning van de instellingen, vermeld in paragraaf 3 tot en met 5, opheffen als de instelling in kwestie niet meer voldoet aan de erkenningsvoorwaarden, vermeld in het eerste lid. De besluiten van de bevoegde minister over de erkenning of opheffing van de erkenning van de voormelde instellingen worden bekendgemaakt op de website van het Agentschap Justitie en Handhaving of het agentschap.
Wijzigingen van leerplannen, als vermeld in het eerste lid, 3°, voor de modules, vermeld in paragraaf 2, 1° tot en met 5°, worden ter goedkeuring voorgelegd aan het Agentschap Justitie en Handhaving, en wijzigingen van de leerplannen, als vermeld in het eerste lid, 3°, voor de module, vermeld in paragraaf 2, 6°, worden ter goedkeuring voorgelegd aan het agentschap.
§ 8. Het agentschap of de instellingen die de opleiding of de modules, vermeld in paragraaf 2 en 5, hebben verstrekt, verlenen een attest als bewijs dat de opleidingen of modules zijn gevolgd.
```

### flemish-heritage-enforcement-amendment-2025-12-12 p-f7803da689f4f51ac6950899 (cited by lk-0b160003-a110-4e16-8016-00000000dccf)

```text
§ 9. De opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5 en 6, worden van toepassing één jaar nadat één of meer instellingen erkend zijn conform paragraaf 3 en 5.
De opleidingsvereisten, vermeld in paragraaf 2 en 5, gelden niet voor de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
De opleidingsvereisten, vermeld in paragraaf 2, 5 en en 6, gelden niet voor de personen, vermeld in artikel 107, eerste en tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en artikel 12.3.17 van het Onroerenderfgoeddecreet van 12 juli 2013. Die personen volgen niettemin de modules en opleidingen, vermeld in dit artikel, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
§ 10. De Vlaamse minister, bevoegd voor justitie en handhaving, kan opleidingen die zijn georganiseerd vóór de opleidingsvereisten, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5, van toepassing waren, gelijkstellen met alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De Vlaamse minister, bevoegd voor justitie en handhaving, kan een lijst bepalen met gelijkwaardige diploma's en getuigschriften, waarvan de houders vrijgesteld zijn van alle of bepaalde opleidingen of modules, vermeld in paragraaf 2, 1° tot en met 5°, en paragraaf 5.
De minister kan in dezelfde zin als in het eerste en tweede lid beslissen, voor wat betreft de module, vermeld in paragraaf 2, 6°.
§ 11. In afwijking van paragraaf 2 en met behoud van de toepassing van paragraaf 9 kunnen personen die over de nodige kennis en eigenschappen beschikken maar de vereiste opleiding nog niet hebben gevolgd, worden aangesteld als toezichthouder voor een niet-verlengbare termijn van vijf jaar.
§ 12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
Afdeling 5. - Beboetingsinstantie
```

### flemish-heritage-enforcement-amendment-2025-12-12 p-dd9534522ebe12fff9e18543 (context by lk-0b160003-a110-4e16-8016-00000000dccf)

```text
Art. 12.5.1. De minister, of de gemachtigde van de minister, wijst de personeelsleden van het agentschap aan die optreden als beboetingsinstantie.
Afdeling 6. - Herstel
Onderafdeling 1. - Herstelschikkingen
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (context by lk-0b160003-a110-4e16-8016-00000000dcd0, lk-0b160003-a110-4e16-8016-00000000df0d)

```text
De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier, dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of de vereniging;
9° alle relevante documenten over de aanstelling van de ontwerper, of de motivatie waarom er geen ontwerper hoeft te worden aangesteld;
10° in voorkomend geval, de bijkomende documenten die zijn opgesomd in de dossiersamenstelling in de oproep;
In de oproep bepaalt de minister de nadere regels voor de inhoud en de uiterste indieningsdatum voor het premiedossier.
```

### flemish-heritage-government-decree-2014 p-db8b6f8a68e5627f32f44734 (context by lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
§1. In dit artikel wordt verstaan onder Agentschap Justitie en Handhaving: het agentschap, opgericht bij het besluit van de Vlaamse Regering van 3 september 2021 tot oprichting van het intern verzelfstandigd agentschap "Agentschap Justitie en Handhaving".
```

### flemish-heritage-government-decree-2014 p-4ef9199cb1359aa130dce4bf (cited by lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
§2. Personen kunnen alleen worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, als ze een opleiding hebben gevolgd die al de volgende modules omvat:
1° het proportionele gebruik van de bevoegdheden voor het toezicht en de opsporing, vermeld in de hoofdstuk 2 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° processen-verbaal en verslagen van vaststelling opstellen;
3° communicatievaardigheden en conflictbeheersing;
4° verdachten en getuigen verhoren;
5° het gebruik van de bevoegdheid om beveiligingsmaatregelen op te leggen, vermeld in hoofdstuk 5 van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
6° de kennis van het onroerend en varend erfgoed en de relevante regelgeving.
```

### flemish-heritage-government-decree-2014 p-1688a50bc23bd59c321a8563 (context by lk-0b160003-a110-4e16-8016-00000000dcd0)

```text
§3. De modules, vermeld in paragraaf 2, 1° tot en met 5°, worden aangeboden door instellingen die daarvoor erkend zijn door de Vlaamse minister, bevoegd voor justitie en handhaving.
```

### flemish-heritage-government-decree-2014 p-20c4ef40ed914b607787d283 (context by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, bezorgt de volgende stukken voorafgaand aan de toekenning schriftelijk aan het agentschap:
1° een actieplan, dat minstens een beschrijving bevat van de doelstellingen en de activiteiten, en waarin de indicatoren zijn opgenomen;
2° een globale kostenraming. Als ook andere overheidsbijdragen aangevraagd worden, voegt de begunstigde een volledig overzicht van die andere overheidsbijdragen bij de globale kostenraming.
```

### flemish-heritage-government-decree-2014 p-47d40336cadd2450c2e15833 (cited by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
Het toekenningsbesluit van de werkingssubsidie, vermeld in artikel 10.1.44, bevat minstens de volgende elementen:
1° de beoogde doelstellingen die met de subsidie ondersteund worden;
2° de activiteiten waarmee de beoogde doelstellingen gerealiseerd worden;
3° de indicatoren voor de evaluatie;
4° de periode waarin de gesubsidieerde activiteiten plaatsvinden;
5° het bedrag van de subsidie en de eventuele indexering van de subsidie;
6° de subsidiabele en niet-subsidiabele kosten;
7° de eventuele nadere regels voor de rapportering, het toezicht en de evaluatie van de subsidie;
8° de eventuele specifieke modaliteiten over de uitbetaling;
9° de eventuele nadere voorwaarden voor het gebruik van de subsidie en voor de gesubsidieerde activiteiten.
Bij de bepaling van het bedrag van de werkingssubsidie, vermeld in het eerste lid, 5°, worden minstens de volgende criteria in overweging genomen:
1° de wijze waarop en mate waarin de gesubsidieerde activiteiten bijdragen aan het Vlaamse onroerenderfgoedbeleid;
2° de haalbaarheid, het realiteitsgehalte en de transparantie van de kostenraming, vermeld in artikel 10.1.47, 2°.
Gedurende de looptijd van een subsidieperiode kan de begunstigde het actieplan en de kostenraming, vermeld in artikel 10.1.47, aanpassen na goedkeuring of op verzoek van de minister. Als de aanpassing geen budgettaire impact heeft en als alleen het actieplan gewijzigd wordt, is alleen de toelating van het agentschap vereist.
De minister kan de bedragen, vermeld in het eerste lid, 5°, gedurende de looptijd van een meerjarige subsidie bijstellen omdat er beleidswijzigingen of besparingsmaatregelen zijn.
```

### flemish-heritage-government-decree-2014 p-5e530d66130fbff37ba374e3 (context by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, engageert zich om het belang van het gebruik van het Nederlands te erkennen bij de uitvoering van de gesubsidieerde activiteiten.
```

### flemish-heritage-government-decree-2014 p-3528b61912dac75c02e06467 (cited by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid.
De volgende rechtspersonen komen ongeacht hun rechtsvorm niet in aanmerking:
1° de Belgische staat, federale instellingen en andere deelstaten dan de Vlaamse overheid;
2° de Vlaamse overheid;
3° een provincie of een autonoom provinciebedrijf;
4° een gemeente;
5° de erkende Vlaamse Erfgoednetwerken die zijn erkend conform het decreet van 23 november 2023 over Vlaamse erfgoednetwerken;
6° de erkende onroerenderfgoedgemeenten, de erkende intergemeentelijke onroerenderfgoeddiensten en de erkende onroerenderfgoeddepots, die zijn erkend conform het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-372eff048513144bfb73cd84 (context by lk-0b160003-a110-4e16-8016-00000000df0d)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, kan toegekend worden voor een periode van minimaal een jaar en maximaal vijf jaar.
```

