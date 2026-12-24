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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.0,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-dd3dc444-744b-493e-bb82-4221acdd1193

- inputSha256: `87e1d31e72a2139094cd51e93987cfa87cae1776fda9b0588152985ef1307a26`
- dependencyDigests: `{}`
- passages: public-procurement-award-royal-decree-2017-04-18/p-fcf5b45a82d29e2e529e5cdc (context), public-procurement-award-royal-decree-2017-04-18/p-192d808ca745b0c4706b5b08 (cited), public-procurement-award-royal-decree-2017-04-18/p-552e2b0f3068709d0ce9e77e (cited), public-procurement-award-royal-decree-2017-04-18/p-d960735d9bbfe41437723566 (context), flemish-lez-annex-gazette-2017-05-09/p-d5df7cfde36ec3a8cf85bbea (context), flemish-lez-annex-gazette-2017-05-09/p-195f67827401392c3462faf6 (cited), flemish-lez-annex-gazette-2017-05-09/p-8f574f1e9cee4ec3c57628bd (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd3dc444-744b-493e-bb82-4221acdd1193","kind":"threshold","title":"Public works tenders, automatic abnormal price check (royal decree of 18 April 2017, art. 36 § 4, and Report to the King): in a works contract (or a services contract in a fraud-sensitive sector) awarded by open or restricted procedure on price alone, or on best price-quality ratio with the price weighing at least fifty percent (where the documents may set a percentage higher than fifteen), with at least four tenders taken into account, the contracting authority must run a price inquiry for every tender whose total amount is at least fifteen percent below the average of the tenders (the average excludes the lowest tender and the highest ones as set out in the decree); the Report adds that percentages above 30 % are generally less recommended where the documents set a percentage for price-quality awards","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"Als bij een opdracht voor werken of voor een opdracht voor diensten in een fraudegevoelige sector, geplaatst bij openbare of niet-openbare procedure de economisch meest voordelige offerte enkel ge"},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"voor zover minstens vier offertes in aanmerking genomen werden"},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"minstens vijftien procent onder het gemiddelde bedrag van de door de inschrijvers ingediende"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"door de laagste en de hoogste offerte uit te sluiten."},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-195f67827401392c3462faf6","quote":"en règle générale, les pourcentages supérieurs à 30 % sont"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-195f67827401392c3462faf6","quote":"sur les offres des soumissionnaires sélectionnés. Toutefois, en procédure"},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"waarbij het prijscriterium ten minste vijftig procent uitmaakt van het totaal gewicht van de gunningscriteria. In dit laatste geval kan de aanbestedende overheid echter in de opdrachtdocumenten een hoger percentage voorzien dan vijftien procent."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"De berekening van het gemiddelde van de bedragen is gebaseerd op alle offertes van de geselecteerde inschrijvers."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"indien het aantal offertes gelijk is aan of groter dan zeven, door zowel de laagste offerte uit te sluiten als de hoogste offertes die samen een vierde van het aantal ingediende offertes vormen"},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"The contracting authority awarding a works contract, and tenderers such as construction companies whose price is far below the average.","evidenceIds":["e1","e3"]},"action":{"text":"Run the price inquiry of art. 36 §§ 2-3 for every tender at least fifteen percent below the average tender amount.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Works contract (or services in a fraud-sensitive sector), open or restricted procedure, award on price alone or on best price-quality ratio with the price criterion at least fifty percent of the total weight, and at least four tenders taken into account.","evidenceIds":["e1","e2","e7"]},{"text":"The average is calculated on all tenders of the selected tenderers, excluding the lowest tender and the highest tenders that together make up a quarter of the tenders (with fewer than seven tenders, the lowest and the highest).","evidenceIds":["e4","e6","e8","e9"]},{"text":"In the price-quality case the contract documents may set a percentage higher than fifteen.","evidenceIds":["e7"]},{"text":"Where contract documents fix a percentage themselves, the Report states that percentages above 30 % are, as a rule, less recommended.","evidenceIds":["e5"]}],"quantities":[{"text":"At least fifteen percent below the average; at least four tenders.","evidenceIds":["e2","e3"]},{"text":"30 % (guidance on percentages in the Report).","evidenceIds":["e5"]}],"limitations":["Research batch P1-110 (packages on source flemish-lez-annex-gazette-2017-05-09). That archived Official Gazette edition of 9 May 2017 is registered as the Flemish low-emission-zone annex, but the assigned passages are the Report to the King on the royal decree of 18 April 2017 on the award of public contracts in the classic sectors; the LEZ annex itself was not part of these passages.","The Report to the King is explanatory, not binding, and explains the 2017 original wording. The operative wording quoted as context comes from the Justel consolidated Dutch text of the decree (no version dates in the archive); amendments after 2017 and the wording in force for a given contract notice were not verified beyond what the consolidated text shows.","Applies only to public contracts within the classic-sector award rules (contracting authority, procedure and estimated value of the specific tender decide); private works for private clients are outside it. The contract documents of each tender can deviate where the decree allows. Not legal advice.","Operative text p-192d808ca745b0c4706b5b08, p-552e2b0f3068709d0ce9e77e; Report passages p-195f67827401392c3462faf6. The price-quality case of § 4 is quoted from the consolidated text (updated to 14 January 2026), which shows no amendment marker in art. 36; the rule reads the same in the 2017 wording the Report explains and in that consolidated text."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e10"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f033175d-d7de-4e27-8a62-b99ccf2b066a

- inputSha256: `1abf19d6ffdb9e7ecc2c128fc8fac35e3d9d6d432a2631a5495b29a83e5081c2`
- dependencyDigests: `{"lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8": "f2ae6a28802fa63cedcf05723558ac20570c425a059c2048639e1ac06d14a8c2"}`
- passages: public-procurement-award-royal-decree-2017-04-18/p-192d808ca745b0c4706b5b08 (cited), public-procurement-award-royal-decree-2017-04-18/p-552e2b0f3068709d0ce9e77e (cited), public-procurement-award-royal-decree-2017-04-18/p-d960735d9bbfe41437723566 (context), public-procurement-award-royal-decree-2017-04-18/p-fcf5b45a82d29e2e529e5cdc (context), flemish-lez-annex-gazette-2017-05-09/p-8f574f1e9cee4ec3c57628bd (context), flemish-lez-annex-gazette-2017-05-09/p-c95a240340a5f2d86dc9650c (cited), flemish-lez-annex-gazette-2017-05-09/p-9e17d26807945dac8696752f (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f033175d-d7de-4e27-8a62-b99ccf2b066a","kind":"obligation","title":"Public contracts, rejection for breaches of federal social or labour law reported to the Social Intelligence and Investigation Service (royal decree of 18 April 2017 on award in the classic sectors, art. 36 § 3 and § 5, second paragraph): where a tender for a works, supplies or services contract is rejected because it is abnormally low as it does not meet the federal social or labour law obligations of art. 7, first paragraph, of the Act of 17 June 2016, the contracting authority informs the Social Intelligence and Investigation Service (SIOD) without delay, with the identification data of the tenderers concerned, the subject of the contract and the abnormal price or cost; unless the contract documents provide otherwise, not in the negotiated procedures of § 6 for works below EUR 500,000, and not for low-value contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"deelt de aanbestedende overheid dit onverwijld mee aan de Sociale inlichtingen- en opsporingsdienst, met opgave van de in het eerste lid bedoelde inlichtingen."},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"wordt geweerd omwille van de vaststelling dat deze abnormaal laag is omdat zij niet voldoet aan de in artikel 7, eerste lid, van de wet, bedoelde verplichtingen op het gebied van het federaal sociaal- of het arbeidsrecht"},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"Wanneer de offerte niet voldoet aan de verplichtingen op het gebied van het federaal sociaal- of het arbeidsrecht, deelt de aanbestedende overheid dit mee overeenkomstig paragraaf 5, tweede lid."},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"Deze mededeling bevat minstens de volgende inlichtingen : de identificatiegegevens van de betreffende inschrijvers, het voorwerp van de opdracht, alsook de abnormaal hoge of lage prijs dan wel kost."},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-c95a240340a5f2d86dc9650c","quote":"doit être contacté que lorsque l’offre est écartée sur base de la"},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e8","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten is het onderhavige artikel niet toepasselijk op de mededingingsprocedure met onderhandeling"},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"noch op de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, noch op de onderhandelingsprocedure zonder voorafgaande bekendmaking"},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"dan wel een opdracht voor werken waarvan de geraamde waarde lager is dan 500.000 euro."},{"id":"e13","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"voor zover het een opdracht voor leveringen of diensten betreft waarvan de geraamde waarde lager is dan de drempels voor de Europese bekendmaking"}],"actor":{"text":"The contracting authority that rejects a tender (for example of a construction company) as abnormally low for non-compliance with federal social or labour law.","evidenceIds":["e1"]},"action":{"text":"Informs the Social Intelligence and Investigation Service without delay, stating the information listed in § 5, first paragraph (identification data of the tenderers concerned, subject of the contract, abnormal price or cost).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Only for public contracts within the scope of Title 2 of the Act of 17 June 2016 (classic sectors), art. 4 § 1 of the decree.","evidenceIds":["e6"]},{"text":"Only where the rejection results from the finding that the tender is abnormally low because it does not meet federal social or labour law obligations; a rejection for breaches of environmental law obligations alone does not trigger this notification.","evidenceIds":["e2","e3"]},{"text":"The Report to the King (explanatory, not binding) confirms the Service is contacted only in that case.","evidenceIds":["e5"]}],"exceptions":[{"text":"Unless the contract documents provide otherwise, art. 36 does not apply in the competitive procedure with negotiation, the simplified negotiated procedure with prior publication or the negotiated procedure without prior publication, for a works contract with an estimated value below EUR 500,000, or a supplies or services contract below the thresholds for European publication (art. 36 § 6).","evidenceIds":["e10","e11","e12","e13"]},{"text":"Low-value contracts (estimated value below EUR 30,000, art. 92 of the Act of 17 June 2016) are subject only to arts. 6, 7 and 124 of the decree, so art. 36 does not apply to them (art. 4 § 3).","evidenceIds":["e7","e8"]}],"timing":[{"text":"Without delay ('onverwijld').","evidenceIds":["e1"]},{"text":"The decree, except art. 126, entered into force on 30 June 2017 (art. 133).","evidenceIds":["e9"]}],"limitations":["The operative text is quoted from the Justel consolidated Dutch text of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (public-procurement-award-royal-decree-2017-04-18, text updated to 14 January 2026; art. 36 carries no amendment marker) and the Act of 17 June 2016 (public-procurement-act-2016). The archive holds no version dates; force on 16 December 2026 and any amendment after the consolidation date were not verified against the Belgian Official Gazette. The Report to the King (archived in the Official Gazette issue of 9 May 2017, registered as flemish-lez-annex-gazette-2017-05-09) is explanatory, not binding.","Scope: art. 36 stands in Title 1, chapter 5 of the decree (correction of errors and examination of prices or costs) and covers works, supplies and services contracts within Title 2 of the Act of 17 June 2016 (art. 4 § 1). Art. 4 § 2 (social and other specific services) and § 4 (appointment of a lawyer) are not relevant to works contracts and are not covered. Private works for private clients are outside it. Not legal advice.","Transition: the decree entered into force on 30 June 2017 (art. 133); art. 131 brings the provisions of the Act not yet in force into force on that date for contracts published, or for which tenders are invited, from that date. Contracts published before 30 June 2017 fell under the royal decree of 15 July 2011 (repealed by art. 127 except chapter 10); which rules govern such a contract was not researched.","What the Service does with the information (inspection or prosecution) was not researched. The other § 5 notifications are in lk-369159f1-a86d-4715-afeb-f89d32d33b57 and lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4.","Negative scenario: a works contract with an estimated value of EUR 300,000 awarded by negotiated procedure without prior publication, whose contract documents do not apply art. 36, falls outside this rule (no inquiry or rejection under art. 36) under § 6 (the Report notes that general principles on abnormal prices still apply; see lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62); nor does it apply to a contract below EUR 30,000 (art. 4 § 3 of the decree, art. 92 of the Act).","LR5 improvement 2026-12-16: split from the compound record lk-78264fa1-cccc-4809-8702-18c766507328, which two blind Opus initial reviews (run-lr5-opus-w10-931b-a and -b, package lp-931b0ad05d4c438eb9fc010f) found joined the § 3 outcome with the separate § 5 notification duties, each with its own trigger and recipient, and lacked the § 6 and art. 4 § 3 exclusions; this record states one § 5 notification. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e9"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-78264fa1-cccc-4809-8702-18c766507328","evidenceIds":["e1"],"note":"Atomic successor: art. 36 § 5, second paragraph (notification to the Social Intelligence and Investigation Service)."},{"type":"DEPENDS_ON","target":"lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8","evidenceIds":["e2"],"note":"The notification follows a rejection of the tender under art. 36 § 3."}]}
```

## lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8

- inputSha256: `f2ae6a28802fa63cedcf05723558ac20570c425a059c2048639e1ac06d14a8c2`
- dependencyDigests: `{"lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e": "8642a1cebfaa5c5b63cc481018effb2b528d73f84f488cadfcfb9f4f6ff64d00"}`
- passages: public-procurement-award-royal-decree-2017-04-18/p-fcf5b45a82d29e2e529e5cdc (context), public-procurement-award-royal-decree-2017-04-18/p-192d808ca745b0c4706b5b08 (cited), public-procurement-award-royal-decree-2017-04-18/p-552e2b0f3068709d0ce9e77e (cited), flemish-lez-annex-gazette-2017-05-09/p-25d8b57b78fe783c12fca593 (context), flemish-lez-annex-gazette-2017-05-09/p-7e118850de06db6f3f36bf95 (cited), flemish-lez-annex-gazette-2017-05-09/p-cce81017a3fec9a2fabdd3f1 (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context), public-procurement-award-royal-decree-2017-04-18/p-d960735d9bbfe41437723566 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8","kind":"obligation","title":"Public contracts, outcome of the abnormal price or cost inquiry (royal decree of 18 April 2017 on award in the classic sectors, art. 36 § 3): after assessing the tenderer's justifications, the contracting authority either rejects the tender for substantial irregularity because the amount of one or more non-negligible items, or the total amount, is abnormal, or states in the award decision why the total amount is not abnormal; it also rejects the tender where the total amount is abnormally low because the tender does not meet the environmental, social or labour law obligations of art. 7, first paragraph, of the Act of 17 June 2016; unless the contract documents provide otherwise, not in the negotiated procedures of § 6 for works below EUR 500,000, and not for low-value contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"De aanbestedende overheid beoordeelt de ontvangen verantwoordingen en"},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"stelt ofwel vast dat het bedrag van een of meer niet-verwaarloosbare posten een abnormaal karakter vertoont"},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"ofwel, stelt vast dat het totale offertebedrag een abnormaal karakter vertoont"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"motiveert in de gunningsbeslissing dat het totale offertebedrag geen abnormaal karakter vertoont."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"De aanbestedende overheid wijst de offerte eveneens af wanneer zij heeft vastgesteld dat het totale offertebedrag abnormaal laag is omdat de offerte niet voldoet aan de in artikel 7, eerste lid, van de wet, bedoelde verplichtingen op het gebied van het milieu-, sociaal- of arbeidsrecht"},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-192d808ca745b0c4706b5b08","quote":"In het kader van beoordeling kan de aanbestedende overheid ook rekening houden met inlichtingen die niet afkomstig zijn van de inschrijver. Deze gegevens worden voorgelegd aan de inschrijver teneinde hem de kans te geven hierop te reageren."},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-7e118850de06db6f3f36bf95","quote":"A noter que le rejet de l’offre est obligatoire dans les cas où le pouvoir"},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e10","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten is het onderhavige artikel niet toepasselijk op de mededingingsprocedure met onderhandeling"},{"id":"e13","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"noch op de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, noch op de onderhandelingsprocedure zonder voorafgaande bekendmaking"},{"id":"e14","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"dan wel een opdracht voor werken waarvan de geraamde waarde lager is dan 500.000 euro."},{"id":"e15","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"voor zover het een opdracht voor leveringen of diensten betreft waarvan de geraamde waarde lager is dan de drempels voor de Europese bekendmaking"}],"actor":{"text":"The contracting authority that has questioned a tenderer (for example a construction company) on an abnormal price or cost under art. 36 §§ 1-2.","evidenceIds":["e1"]},"action":{"text":"Assesses the justifications received and either (1) finds that the amount of one or more non-negligible items is abnormal and rejects the tender for substantial irregularity, (2) finds that the total amount is abnormal and rejects the tender for substantial irregularity, or (3) states in the award decision the reasons why the total amount is not abnormal; it rejects the tender in any case where it has found that the total amount is abnormally low because the tender does not meet the art. 7, first paragraph, obligations in environmental, social or labour law.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Only for public contracts within the scope of Title 2 of the Act of 17 June 2016 (classic sectors), art. 4 § 1 of the decree.","evidenceIds":["e8"]},{"text":"In its assessment the authority may also use information not coming from the tenderer; that information is put to the tenderer so it can react.","evidenceIds":["e6"]},{"text":"The Report to the King (explanatory, not binding) stresses that rejection is mandatory where the abnormally low price or cost results from breaches of those obligations.","evidenceIds":["e7"]}],"exceptions":[{"text":"Unless the contract documents provide otherwise, art. 36 does not apply in the competitive procedure with negotiation, the simplified negotiated procedure with prior publication or the negotiated procedure without prior publication, for a works contract with an estimated value below EUR 500,000, or a supplies or services contract below the thresholds for European publication (art. 36 § 6).","evidenceIds":["e12","e13","e14","e15"]},{"text":"Low-value contracts (estimated value below EUR 30,000, art. 92 of the Act of 17 June 2016) are subject only to arts. 6, 7 and 124 of the decree, so art. 36 does not apply to them (art. 4 § 3).","evidenceIds":["e9","e10"]}],"timing":[{"text":"The decree, except art. 126, entered into force on 30 June 2017 (art. 133).","evidenceIds":["e11"]}],"limitations":["The operative text is quoted from the Justel consolidated Dutch text of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (public-procurement-award-royal-decree-2017-04-18, text updated to 14 January 2026; art. 36 carries no amendment marker) and the Act of 17 June 2016 (public-procurement-act-2016). The archive holds no version dates; force on 16 December 2026 and any amendment after the consolidation date were not verified against the Belgian Official Gazette. The Report to the King (archived in the Official Gazette issue of 9 May 2017, registered as flemish-lez-annex-gazette-2017-05-09) is explanatory, not binding.","Scope: art. 36 stands in Title 1, chapter 5 of the decree (correction of errors and examination of prices or costs) and covers works, supplies and services contracts within Title 2 of the Act of 17 June 2016 (art. 4 § 1). Art. 4 § 2 (social and other specific services) and § 4 (appointment of a lawyer) are not relevant to works contracts and are not covered. Private works for private clients are outside it. Not legal advice.","Transition: the decree entered into force on 30 June 2017 (art. 133); art. 131 brings the provisions of the Act not yet in force into force on that date for contracts published, or for which tenders are invited, from that date. Contracts published before 30 June 2017 fell under the royal decree of 15 July 2011 (repealed by art. 127 except chapter 10); which rules govern such a contract was not researched.","Not covered here: rejection of a tender that is abnormally low because of State aid the tenderer cannot show to be compatible with the internal market (art. 36 § 3, applicable only at or above the thresholds for European publication) and the notification of that rejection to the European Commission (§ 5, third paragraph). The notifications of rejections to the Auditor-General of the Belgian Competition Authority, the Social Intelligence and Investigation Service and the Commission for the recognition of contractors are separate records (lk-369159f1-a86d-4715-afeb-f89d32d33b57, lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4). The inquiry itself is lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e.","The operative § 3 lists the three outcomes and the mandatory rejection; the word 'only' of the earlier wording came from the Report's 'uniquement ... dans deux hypothèses' and is not used here.","Negative scenario: a works contract with an estimated value of EUR 300,000 awarded by negotiated procedure without prior publication, whose contract documents do not apply art. 36, falls outside this rule under § 6 (the Report notes that general principles on abnormal prices still apply; see lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62); nor does it apply to a contract below EUR 30,000 (art. 4 § 3 of the decree, art. 92 of the Act).","LR5 improvement 2026-12-16: split from the compound record lk-78264fa1-cccc-4809-8702-18c766507328, which two blind Opus initial reviews (run-lr5-opus-w10-931b-a and -b, package lp-931b0ad05d4c438eb9fc010f) found joined the § 3 outcome with the § 5 notification duties and lacked the § 6 and art. 4 § 3 exclusions; this record states the § 3 outcome, with the § 6 and low-value exclusions, the Title 2 scope and the entry into force. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e11"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-78264fa1-cccc-4809-8702-18c766507328","evidenceIds":["e4"],"note":"Atomic successor: art. 36 § 3 outcome of the inquiry and mandatory rejection."},{"type":"DEPENDS_ON","target":"lk-8d699a05-4cbb-4b5b-b043-57811aca4c8e","evidenceIds":["e1"],"note":"The § 3 assessment concerns the justifications received in the inquiry of art. 36 §§ 1-2."}]}
```

## lk-ec314bec-c404-4ca2-a521-8c0776b3607a

- inputSha256: `8ee408bdec42c4d48bb68d190761e94ed723a955dd08e31cb0f26c18bdd941ef`
- dependencyDigests: `{}`
- passages: qualified-archiving-standards-royal-decree-2019-03-29/p-4a155ffa94f06ef83fcf310d (context), qualified-archiving-standards-royal-decree-2019-03-29/p-b7a7958fc08f0c498c260f97 (cited), qualified-archiving-standards-royal-decree-2019-03-29/p-050108b87dc5c4a5958ced2e (cited), qualified-archiving-standards-royal-decree-2019-03-29/p-3f576ac116955090ec979639 (cited), qualified-archiving-standards-royal-decree-2019-03-29/p-b710e853118bfeae4326e109 (context), qualified-archiving-standards-royal-decree-2019-03-29/p-dbc4c63762c317734a930705 (context), qualified-archiving-standards-royal-decree-2019-03-29/p-9035d3f0bbb08ddea37fff9e (cited), qualified-archiving-standards-royal-decree-2019-03-29/p-41782e04c1b9982bd7621729 (context), economic-law-code-2013/p-d30daf3e73697471a327459f (context), economic-law-code-2013/p-9e32052aad257e1c941c1a8e (cited), economic-law-code-2013/p-0d39f5014fc3ce00917f7769 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec314bec-c404-4ca2-a521-8c0776b3607a","kind":"definition","title":"A qualified electronic archiving service that meets the standards listed in the annex to the royal decree of 29 March 2019 is presumed to comply with all or part of the requirements of title 2 and annex I of Book XII of the Code of Economic Law, as listed in that annex (royal decree of 29 March 2019, art. 1, under art. XII.28 § 3)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"qualified-archiving-standards-royal-decree-2019-03-29","passageId":"p-b7a7958fc08f0c498c260f97","quote":"De gekwalificeerde elektronische archiveringsdienst die voldoet aan de normen opgenomen in bijlage bij dit besluit, wordt geacht in overeenstemming te zijn met alle of een deel van de vereisten gesteld in de titel 2 en de bijlage I van boek XII van het Wetboek van economisch recht"},{"id":"e2","sourceId":"qualified-archiving-standards-royal-decree-2019-03-29","passageId":"p-b7a7958fc08f0c498c260f97","quote":"die eveneens zijn opgesomd in de bijlage bij dit besluit."},{"id":"e3","sourceId":"qualified-archiving-standards-royal-decree-2019-03-29","passageId":"p-3f576ac116955090ec979639","quote":"ISO 16175-2:2011 CoreTrustSeal:2018 Nestor Seal ISO 16363:2012 ISO 14641:2018 ISO/TR 13028:2010 AFNOR NF Z42026:2017"},{"id":"e4","sourceId":"qualified-archiving-standards-royal-decree-2019-03-29","passageId":"p-050108b87dc5c4a5958ced2e","quote":"Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e5","sourceId":"qualified-archiving-standards-royal-decree-2019-03-29","passageId":"p-9035d3f0bbb08ddea37fff9e","quote":"Publicatie: 16 april 2019"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-9e32052aad257e1c941c1a8e","quote":"kan de Koning de referentienummers vaststellen voor normen inzake de gekwalificeerde elektronische archiveringsdienst."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-9e32052aad257e1c941c1a8e","quote":"Indien de gekwalificeerde elektronische archiveringsdienst aan die normen voldoen, wordt aangenomen dat er overeenstemming is met alle of een deel van de in deze titel en in zijn bijlage I vastgestelde eisen."},{"id":"e8","sourceId":"qualified-archiving-standards-royal-decree-2019-03-29","passageId":"p-9035d3f0bbb08ddea37fff9e","quote":"Inwerkingtreding : 16 april 2019"}],"actor":{"text":"Qualified electronic archiving service (provider or self-operator) that meets standards listed in the annex to the royal decree of 29 March 2019.","evidenceIds":["e1"]},"action":{"text":"Is deemed to comply with all or part of the requirements of title 2 and annex I of Book XII of the Code of Economic Law, namely those listed against the standards in the annex to the decree, which sets reference numbers of standards under art. XII.28 § 3.","evidenceIds":["e1","e2","e6","e7"]},"conditions":[{"text":"The service meets the standards in the annex to the decree (ISO 16175-2:2011, CoreTrustSeal:2018, Nestor Seal, ISO 16363:2012, ISO 14641:2018, ISO/TR 13028:2010, AFNOR NF Z42026:2017), which the annex maps to individual requirements.","evidenceIds":["e1","e3"]}],"timing":[{"text":"The decree enters into force on the day of its publication in the Belgian Official Gazette, which the archived header gives as 16 April 2019.","evidenceIds":["e4","e5"]}],"limitations":["Split in LR5 from lk-8ea71f17-660b-49a7-a2eb-613aed6a00b9; passages: royal decree of 29 March 2019 arts. 1-3 and annex (qualified-archiving-standards-royal-decree-2019-03-29: p-b7a7958fc08f0c498c260f97, p-050108b87dc5c4a5958ced2e, p-3f576ac116955090ec979639, p-b710e853118bfeae4326e109, p-9035d3f0bbb08ddea37fff9e) and Code of Economic Law art. XII.28 § 3 (p-9e32052aad257e1c941c1a8e).","Legal basis: art. XII.28 § 3 of the Code lets the King set reference numbers of standards for qualified electronic archiving services, without prejudice to art. 34(2) of Regulation 910/2014, and specify the requirements presumed met; the royal decree of 29 March 2019 does so.","Source: archived Justel text of the royal decree of 29 March 2019 (Belgian Official Gazette 16 April 2019); later amendments, if any, were not verified against the Belgian Official Gazette. The annex is a table mapping each requirement to clauses of the listed standards; the extraction loses its layout, so which standard covers which requirement was not read reliably and stays unknown.","A recital of the decree (passage p-197691760ddefececf83ac2c), not an operative article, says that the decree does not oblige providers of a qualified electronic archiving service to follow the standards or be certified against them; the operative text only attaches a presumption.","The decree cites the 2014 text of Regulation (EU) 910/2014. Since Regulation (EU) 2024/1183, art. 45 undecies(2) provides for EU reference standards adopted by implementing act, with their own presumption (archived consolidation, passage p-8b537aa1944dc6bd1a3b1ba9); whether such acts were adopted and how they relate to this decree was not verified and stays unknown.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence or mid-word. Read the original article before relying on the wording.","For Flie: none directly; Flie is not a qualified archive.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w7-1b18-imp, after blind initial reviews run-lr5-opus-w7-1b18-a and -b, package lp-1b18d5372212e535e9a58d02): split from the compound record lk-8ea71f17-660b-49a7-a2eb-613aed6a00b9; this record states the presumption of conformity of art. 1 of the royal decree of 29 March 2019 only, with its legal basis and commencement. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8ea71f17-660b-49a7-a2eb-613aed6a00b9","evidenceIds":["e1","e3"],"note":"Successor of the compound record for the royal decree presumption, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-16","evidenceIds":["e4","e5","e8"],"note":"The royal decree of 29 March 2019 is in force from the day of its publication, 16 April 2019. Its legal basis in Book XII of the Code of Economic Law is older."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a49056dc-2674-4780-a926-ef016473d693

- inputSha256: `7367ccdd3cc822360b5db729dffcdd35a4664695004baddedf1f5ae99e8cc304`
- dependencyDigests: `{}`
- passages: regulation-987-2009/p-a27a636823ece7b84e615162 (context), regulation-987-2009/p-3581fd238b792b7c1d5b6601 (cited), regulation-987-2009/p-3bf2f908c0bf21c922a096f8 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-8bd48f146e30ee87d600803c (context), regulation-2026-2359/p-03652d63c24e17e44ded7747 (cited), regulation-2026-2359/p-03efcfb653f1483a0a809f93 (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a49056dc-2674-4780-a926-ef016473d693","kind":"obligation","title":"Regulation 987/2009 art. 3(2): persons covered by Regulation 883/2004 must provide the competent institution with all information, documents and supporting evidence needed to establish their situation, rights and obligations and the applicable legislation","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-987-2009","passageId":"p-3581fd238b792b7c1d5b6601","quote":"Degenen op wie de basisverordening van toepassing is, zijn verplicht het bevoegde orgaan alle informatie, documenten en bewijsstukken te verstrekken"},{"id":"e2","sourceId":"regulation-987-2009","passageId":"p-3581fd238b792b7c1d5b6601","quote":"alsook voor de vaststelling van de toepasselijke wetgeving en de daaruit voor hen voortvloeiende verplichtingen"},{"id":"e3","sourceId":"regulation-987-2009","passageId":"p-3581fd238b792b7c1d5b6601","quote":"verstrekken de bevoegde organen onverwijld, en in ieder geval binnen de termijnen voorgeschreven door de wetgeving van de betrokken lidstaat, de informatie en de documenten aan de betrokkenen"},{"id":"e4","sourceId":"regulation-987-2009","passageId":"p-3581fd238b792b7c1d5b6601","quote":"In geval van weigering vermeldt het de redenen voor deze weigering, de rechtsmiddelen en de beroepstermijnen."},{"id":"e5","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010"},{"id":"e6","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"artikel 97 wordt vervangen door:"},{"id":"e7","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"Ze treedt in werking op 1 mei 2010."},{"id":"e8","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e9","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."}],"actor":{"text":"Persons to whom Regulation 883/2004 applies.","evidenceIds":["e1"]},"action":{"text":"Provide the competent institution with all information, documents and supporting evidence needed to establish their (and their family's) situation, to establish and maintain their rights and obligations, and to determine the applicable legislation and the obligations that follow from it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"In return, competent institutions provide information and documents without delay and in any event within national time limits; a refusal states the reasons, remedies and appeal periods.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Applies from 1 May 2010 (art. 97). Art. 97 was replaced by Regulation (EU) 2026/2359 (published on 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 97 keeps entry into force on 1 May 2010 and sets later application dates for the provisions that regulation amends.","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Research package rq-4f27bd7e883c740b308cd11bea38a1b8. Passage p-3581fd238b792b7c1d5b6601 is art. 3 (paragraphs 1 and 3 on Member States' information and data-protection duties not proposed).","Source: Regulation (EC) No 987/2009 as originally published (OJ L 284 of 30 October 2009, Dutch text; title passage p-09865cf122d02e3395ece789). Art. 97 (context passage p-b578b7262175ca22893f0d3e) originally set entry into force on 1 May 2010. Checked 8 December 2026: the EUR-Lex consolidation of 1 January 2018 (regulation-987-2009-consolidated-2018-01-01; according to EUR-Lex the last one before 1 November 2026) is the current wording and lists the amending Regulations (EU) No 1244/2010, 465/2012, 1224/2012, 1372/2013, 1368/2014 and 2017/492; the consolidation of 1 November 2026 (regulation-987-2009-consolidated-2026-11-01) adds Regulation (EU) 2026/2359 (regulation-2026-2359, in force 1 November 2026), which replaces art. 97 with staggered application dates. That 2026 consolidation already prints wording that applies only from 2 November 2028 (for example arts. 14 to 16) without marking it as not yet applicable, so it is not cited here as current law. Regulation 883/2004 is archived in versions consolidated to 31 July 2019 and to 1 November 2026.","Art. 3(2) and (4) read the same in the 2009 text and in the consolidations of 1 January 2018 and 1 November 2026; art. 3(3) (data protection) was deleted by Regulation (EU) 2026/2359 from 1 November 2026 (new art. 97, second paragraph, point 1(c)).","EU regulation, directly applicable in every Member State (art. 97); no national transposition or binding royal decree is involved.","The text addresses 'persons concerned'; whether an employer counts as such in a given procedure is not stated here.","For Flie: supports keeping posting-related documents (A1, contract place of work, hours per country) retrievable for the administrator; any data kept must follow Flie's data-minimisation rules.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e5"],"note":"Regulation (EC) No 987/2009 entered into force on 1 May 2010 (art. 97). The archived consolidation of 1 November 2026 shows no amendment in art. 3(2), and Regulation (EU) 2026/2359 does not replace it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f19008c7-178f-4d5e-aad1-cc72ce84406a

- inputSha256: `11351cd9457c61df3c593373ac6358027918259baef624df7649d505d8394a96`
- dependencyDigests: `{}`
- passages: regulation-987-2009/p-f2aee2df6bd0260d31060a54 (context), regulation-987-2009/p-80f95feb08221d9fa39e9f97 (cited), regulation-987-2009/p-2b96f2ba3c5fc995d3443384 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-8bd48f146e30ee87d600803c (context), regulation-2026-2359/p-03652d63c24e17e44ded7747 (cited), regulation-2026-2359/p-03efcfb653f1483a0a809f93 (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f19008c7-178f-4d5e-aad1-cc72ce84406a","kind":"obligation","title":"Regulation 987/2009 art. 34(1): an accident at work (or first diagnosis of an occupational disease) in a Member State other than the competent State is declared or notified under the competent State's legislation, to the competent institution","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"regulation-987-2009","passageId":"p-80f95feb08221d9fa39e9f97","quote":"Indien een arbeidsongeval plaatsvindt of een beroepsziekte voor de eerste maal medisch wordt vastgesteld op het grondgebied van een andere dan de bevoegde lidstaat, en de nationale wetgeving in een aangifte of kennisgeving voorziet"},{"id":"e2","sourceId":"regulation-987-2009","passageId":"p-80f95feb08221d9fa39e9f97","quote":"wordt de aangifte of de kennisgeving van het arbeidsongeval of van de beroepsziekte gedaan overeenkomstig de wetgeving van de bevoegde lidstaat"},{"id":"e3","sourceId":"regulation-987-2009","passageId":"p-80f95feb08221d9fa39e9f97","quote":"onverminderd enige andersluidende toepasselijke wettelijke bepalingen die op het grondgebied van de lidstaat waar het arbeidsongeval plaatsvond"},{"id":"e4","sourceId":"regulation-987-2009","passageId":"p-80f95feb08221d9fa39e9f97","quote":"De aangifte of kennisgeving wordt gericht aan het bevoegde orgaan."},{"id":"e5","sourceId":"regulation-987-2009","passageId":"p-80f95feb08221d9fa39e9f97","quote":"zendt aan het bevoegde orgaan de op het grondgebied van deze lidstaat opgestelde geneeskundige verklaringen toe"},{"id":"e6","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010"},{"id":"e7","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"artikel 97 wordt vervangen door:"},{"id":"e8","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"Ze treedt in werking op 1 mei 2010."},{"id":"e9","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e10","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."}],"actor":{"text":"Whoever must declare or notify an accident at work or occupational disease under the competent State's legislation (who that is follows the competent State's legislation, which is not read here), when the accident happens or the disease is first diagnosed in another Member State.","evidenceIds":["e1","e2"]},"action":{"text":"Makes the declaration or notification in accordance with the legislation of the competent Member State and addresses it to the competent institution.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Applies where the national legislation provides for a declaration or notification.","evidenceIds":["e1"]}],"exceptions":[{"text":"Without prejudice to any other applicable legal provisions in force in the State where the accident occurred or the disease was first diagnosed, which then remain applicable.","evidenceIds":["e3"]}],"timing":[{"text":"The institution of the State where the accident happened sends the medical certificates drawn up there to the competent institution; applies from 1 May 2010. Art. 97 was replaced by Regulation (EU) 2026/2359 (published on 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 97 keeps entry into force on 1 May 2010 and sets later application dates for the provisions that regulation amends.","evidenceIds":["e5","e6","e7","e8","e9","e10"]}],"limitations":["Research package rq-4f27bd7e883c740b308cd11bea38a1b8. Passage p-80f95feb08221d9fa39e9f97 is art. 34 (paragraphs 3 to 5 on investigations and reports between institutions not proposed).","Source: Regulation (EC) No 987/2009 as originally published (OJ L 284 of 30 October 2009, Dutch text; title passage p-09865cf122d02e3395ece789). Art. 97 (context passage p-b578b7262175ca22893f0d3e) originally set entry into force on 1 May 2010. Checked 8 December 2026: the EUR-Lex consolidation of 1 January 2018 (regulation-987-2009-consolidated-2018-01-01; according to EUR-Lex the last one before 1 November 2026) is the current wording and lists the amending Regulations (EU) No 1244/2010, 465/2012, 1224/2012, 1372/2013, 1368/2014 and 2017/492; the consolidation of 1 November 2026 (regulation-987-2009-consolidated-2026-11-01) adds Regulation (EU) 2026/2359 (regulation-2026-2359, in force 1 November 2026), which replaces art. 97 with staggered application dates. That 2026 consolidation already prints wording that applies only from 2 November 2028 (for example arts. 14 to 16) without marking it as not yet applicable, so it is not cited here as current law. Regulation 883/2004 is archived in versions consolidated to 31 July 2019 and to 1 November 2026.","Checked 8 December 2026: art. 34 reads the same in the 2009 text and in the consolidations of 1 January 2018 and 1 November 2026.","EU regulation, directly applicable in every Member State (art. 97); no national transposition or binding royal decree is involved.","Who must declare, the deadline and the form follow the competent State's legislation (for Belgium the Accidents at Work Act and its declaration royal decree, not read here); the host State's own reporting rules may also apply.","For Flie: an incident on a foreign site for a Belgian-insured worker still follows the Belgian declaration route; Flie only records the incident and must not file it.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e6"],"note":"Regulation (EC) No 987/2009 entered into force on 1 May 2010 (art. 97). The archived consolidation of 1 November 2026 shows no amendment in art. 34(1) and (2), and Regulation (EU) 2026/2359 does not replace it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0dc93504-8efb-40f8-8f57-b0341169b3d2

- inputSha256: `7a5440a90d407185c7c29b15ce33b1f199f27e805b86fa2768212546877adc1a`
- dependencyDigests: `{}`
- passages: royal-decree-1974-04-18/p-3b339fa4ead9d3403e6bd58c (context), royal-decree-1974-04-18/p-1a3a0aea0b02f5cc1199aad9 (cited), royal-decree-1974-04-18/p-eaa5a941b4d0181223921aff (context), unemployment-royal-decree-1991/p-b9e0d9e7c15c333cbc355a35 (context), unemployment-royal-decree-1991/p-754a243ed6ab447205274a03 (cited), unemployment-royal-decree-1991/p-d7957e4052cbcde3a8e9c21c (context), rva-infoblad-e21-construction-economic/p-0c32fb329a34283647e0ab8c (context), rva-infoblad-e21-construction-economic/p-629c0ca711e62f962f1efa17 (cited), rva-infoblad-e21-construction-economic/p-ed711ae820276c04beac6130 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0dc93504-8efb-40f8-8f57-b0341169b3d2","kind":"financial","title":"Royal decree of 18 April 1974 (public holidays), art. 13: the employer keeps paying the wage for a public holiday that coincides with an unemployment day during temporary unemployment under arts. 49 to 51 of the Act of 3 July 1978, limited from the 26th (six-day week: 31st) unemployment day of the calendar year; RVA leaflet E21 (guidance) on not declaring public holidays as unemployment days","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"royal-decree-1974-04-18","passageId":"p-1a3a0aea0b02f5cc1199aad9","quote":"blijft de werkgever ertoe gehouden het loon te betalen van de feestdag die samenvalt met een werkloosheidsdag en die valt tijdens een regeling van gedeeltelijke werkloosheid bij toepassing van de artikelen 49 tot 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten."},{"id":"e2","sourceId":"royal-decree-1974-04-18","passageId":"p-1a3a0aea0b02f5cc1199aad9","quote":"is het loon verschuldigd door de werkgever beperkt tot het brutoloon van de feestdag, verminderd met de sociale zekerheidsbijdragen bedoeld in artikel 38,"},{"id":"e3","sourceId":"royal-decree-1974-04-18","passageId":"p-1a3a0aea0b02f5cc1199aad9","quote":"feestdagen die met een werkloosheidsdag samenvallen vanaf respectievelijk de 26e, 51e, 76e, 101e, 126e, 151e, 176e, 201e en 226e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar of vanaf respectievelijk de 31e, 61e, 91e, 121e, 151e, 181e, 211e, 241e, 271e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar wanneer het een arbeidsregeling van zes dagen per week betreft."},{"id":"e4","sourceId":"royal-decree-1974-04-18","passageId":"p-1a3a0aea0b02f5cc1199aad9","quote":"<KB 1984-01-06/30, art. 1, 003>"},{"id":"e5","sourceId":"royal-decree-1974-04-18","passageId":"p-1a3a0aea0b02f5cc1199aad9","quote":"<KB 1989-03-23/30, art. 1, 004; Inwerkingtreding : 1989-01-01>"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"het loon voor feestdagen, vervangingsdagen van een feestdag en feestdagen of vervangingsdagen tijdens een periode van tijdelijke werkloosheid;"},{"id":"e7","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-629c0ca711e62f962f1efa17","quote":"wettelijke feestdagen (of de vervangingsdagen ervan) die gelegen zijn in een periode van tijdelijke werkloosheid. U moet loon betalen voor die dagen."},{"id":"e8","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-629c0ca711e62f962f1efa17","quote":"Voor een aantal feestdagen (afhankelijk van het aantal dagen tijdelijke werkloosheid tijdens het betrokken kalenderjaar), geniet u een vermindering van sociale bijdragen;"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"Art. 46.<KB 2006-07-28/33, art. 3, 154; Inwerkingtreding : 01-08-2006>"}],"actor":{"text":"The employer of a worker whose contract is suspended under arts. 49 to 51 of the Act of 3 July 1978 (technical disruption, bad weather, economic reasons) when a public holiday coincides with an unemployment day.","evidenceIds":["e1"]},"action":{"text":"Keeps paying the wage for the public holiday that coincides with an unemployment day during a 'regeling van gedeeltelijke werkloosheid' (the decree's term) under arts. 49 to 51 of the Act (art. 13, § 1, of the royal decree of 18 April 1974).","evidenceIds":["e1"]},"conditions":[{"text":"For the unemployment rules this holiday wage counts as wage (art. 46, § 1, 2°, of the royal decree of 25 November 1991), so the worker is not 'without wage' on that day.","evidenceIds":["e6"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): public holidays (or their substitute days) within a period of temporary unemployment may not be declared as temporary-unemployment days, and wage must be paid for them.","evidenceIds":["e7"]}],"exceptions":[{"text":"By derogation from § 1, the wage due by the employer is limited to the gross wage of the holiday reduced by the social security contributions referred to in art. 38, § 2, of the Act of 29 June 1981, for one to nine holidays coinciding with an unemployment day from respectively the 26th, 51st, 76th, 101st, 126th, 151st, 176th, 201st and 226th day of unemployment in the same calendar year, or from the 31st, 61st, 91st, 121st, 151st, 181st, 211th, 241st and 271st day for a six-day working week (art. 13, § 2).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 13 was introduced in its present form by the royal decree of 6 January 1984 (the consolidation shows no entry-into-force date for it); § 2 has its present wording from the royal decree of 23 March 1989, in force 1 January 1989.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"RVA guidance (leaflet E21, not law): for a number of holidays, depending on the number of temporary-unemployment days in the calendar year, the employer has a reduction of social contributions; this is the leaflet's description of art. 13, § 2.","evidenceIds":["e8"]}],"limitations":["Royal decree of 18 April 1974 read in the archived Justel consolidation (royal-decree-1974-04-18, text updated to 14 February 2008); later amendments not verified. Section signs are damaged in the extraction, so quotes stop before them.","The decree uses the term 'regeling van gedeeltelijke werkloosheid' (partial unemployment arrangement) for unemployment under arts. 49 to 51; the passage read does not define it, so whether it covers every full suspension was not verified. Art. 12, 4°, a), of the same decree separately keeps the holiday wage for holidays in the fourteen days following the start of other suspensions defined by the employment-contract legislation; it is not stated as a claim here.","Not read: the Act of 4 January 1974 on public holidays (archived as public-holidays-act-1974) for any further rule, and the Act of 29 June 1981 (art. 38, § 2), whose contributions define the reduction. How the reduction is applied in practice was not verified.","RVA/ONEM employer leaflet E21 on temporary unemployment for economic reasons in construction (rva-infoblad-e21-construction-economic, archived update of 18 March 2025) is administrative guidance (INSTRUCTION), not law; later versions were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-11ed7d68-ff3b-4b48-9219-54200676283f, which two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b, package lp-209801bc84507e1f2521203b) found bundled independently amendable rules with different legal bases; this record holds one of them. Quotations re-checked against the archived texts; the original keeps its text and history. This record: public holidays during temporary unemployment (binding text leads; the leaflet is guidance).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-08-01","evidenceIds":["e9","e5"],"note":"Latest start among the parts this record states: Art. 46 § 1, 2° of the Royal Decree of 25 November 1991, replaced from 1 August 2006. Art. 13 § 2 of the Royal Decree of 18 April 1974 applies from 1 January 1989; the start of § 1 (Royal Decree of 6 January 1984) is not shown, but § 2 already refers to it. The RVA leaflet is undated as a rule and only guidance."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-11ed7d68-ff3b-4b48-9219-54200676283f","evidenceIds":["e7"],"note":"Atomic successor: wage for public holidays coinciding with temporary-unemployment days (royal decree of 18 April 1974, art. 13)."}]}
```

## lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9

- inputSha256: `dd95bd1097c8cbf13caa69e4f0cc0fa408afcd1d35d4928be8d105c0d0e605ee`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-03673d47b0730b3e3aeafe67 (context), royal-decree-2001-01-25/p-623820c552ae4b32b154f967 (cited), royal-decree-2001-01-25/p-1a9b39c769ce1c083b251f97 (cited), royal-decree-2001-01-25/p-2137592871ac992feaa1e6bb (cited), royal-decree-2001-01-25/p-8b1c726b0d922265b3cde408 (context), royal-decree-2001-01-25/p-76f01e0f552e04a22ac31050 (cited), royal-decree-2001-01-25/p-7c9fa23e110ce2cbde8bea54 (context), royal-decree-2001-01-25/p-93ef710549dbb421bd71f71e (context), royal-decree-2001-01-25/p-0c7d82b1610b5e55622f4b02 (cited), royal-decree-2001-01-25/p-2d8ef1a82ce644a9fe965346 (cited), royal-decree-2001-01-25/p-8cd18be837c0324bcaffcc77 (context), royal-decree-2001-01-25/p-d373101465cbb81e6d192977 (context), royal-decree-2001-01-25/p-b4b9f45ce052e83bdbb972fd (cited), royal-decree-2001-01-25/p-a30cb54e8f99c90d521a8185 (context), royal-decree-2001-01-25/p-ac8fda2df48d5831f9ca8471 (context), royal-decree-2001-01-25/p-ea095dfc416ed0905b5a8a78 (cited), royal-decree-2001-01-25/p-1e092bcd5a8b9b7e89490e66 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9","kind":"obligation","title":"Royal decree of 25 January 2001 arts. 4decies and 4undecies: on section II sites (a structure with a total area under 500 m² where at least two contractors intervene at the same time or one after another, other than the building or demolition of an annex V structure) the control management appoints one realisation coordinator before execution starts; failing a control management, the execution management does, or the first to contract with the principals, or with non-overlapping managements each in turn as they intervene, passing on the coordination instruments; works may not start or continue before the appointment except in force majeure","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-623820c552ae4b32b154f967","quote":"de uitvoering van de werken op de tijdelijke of mobiele bouwplaats stelt de bouwdirectie belast met de controle"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1a9b39c769ce1c083b251f97","quote":"§ 2. Bij ontstentenis van een bouwdirectie belast met de controle op de uitvoering valt, de in § 1 bedoelde"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1a9b39c769ce1c083b251f97","quote":"1° de bouwdirectie belast met de uitvoering;"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1a9b39c769ce1c083b251f97","quote":"2° ingeval er meerdere bouwdirecties belast met de uitvoering zijn, de bouwdirectie die als eerste een"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-1a9b39c769ce1c083b251f97","quote":"op de bouwplaats tussenkomen, de bouwdirectie die als eerste op de bouwplaats tussenkomt; bij beëindiging"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-1a9b39c769ce1c083b251f97","quote":"coördinatie met de nodige toelichtingen, over aan de bouwdirectie die haar opvolgt."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1a9b39c769ce1c083b251f97","quote":"opdrachtgever, die deze bewaart en ter beschikking houdt van de volgende tussenkomende bouwdirectie."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-76f01e0f552e04a22ac31050","quote":"overmacht mogen de werken op de tijdelijke of mobiele bouwplaatsen slechts aangevat of verdergezet worden"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-2137592871ac992feaa1e6bb","quote":"bouwdirectie belast met de controle op de uitvoering, respectievelijk de bouwdirectie of de bouwdirecties belast"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-0c7d82b1610b5e55622f4b02","quote":"totale oppervlakte kleiner is dan 500 m2 en waar werken worden uitgevoerd door ten minste twee aannemers,"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-2d8ef1a82ce644a9fe965346","quote":"§ 2. Het bouwen en het afbreken van bouwwerken opgenomen in de lijst vastgesteld in de bijlage V zijn van de"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-b4b9f45ce052e83bdbb972fd","quote":"gelijkgesteld met de tijdelijke of mobiele bouwplaatsen bedoeld in § 1, ongeacht de totale oppervlakte van het"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-ea095dfc416ed0905b5a8a78","quote":"1° de bruggen, tunnels, viaducten;"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-ea095dfc416ed0905b5a8a78","quote":"2° de aquaducten, watertorens;"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-ea095dfc416ed0905b5a8a78","quote":"3° de torens, pylonen;"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-ea095dfc416ed0905b5a8a78","quote":"4° fabriekschouwen"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-1a9b39c769ce1c083b251f97","quote":"Indien de instrumenten bij de coördinatie hen niet verstrekt worden, vragen de in het eerste lid, 3°, bedoelde"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-1a9b39c769ce1c083b251f97","quote":"bouwdirecties die niet als eerste op de bouwplaats tussenkomen, deze op bij al naargelang het geval, de"},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-2137592871ac992feaa1e6bb","quote":": 22-04-2006>"}],"actor":{"text":"Control management (bouwdirectie belast met de controle op de uitvoering) or, failing one, the execution management(s); an employer-principal may take this over.","evidenceIds":["e1","e2","e9"]},"action":{"text":"Appoints one realisation coordinator before execution of the works on the site starts.","evidenceIds":["e1"]},"conditions":[{"text":"Section II scope (art. 4): the site concerns a structure with a total area under 500 m² where works are carried out by at least two contractors intervening at the same time or one after another. The building and demolition of the structures listed in annex V (bridges, tunnels, viaducts, aqueducts, water towers, towers, pylons, factory chimneys) are excluded from section II (art. 4 § 2) and are treated as section III sites whatever their area (art. 4septiesdecies § 2), where the principal appoints the realisation coordinator under art. 15 (lk-c287f070-7a7e-4a7d-9013-24f6ed77944c).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]},{"text":"Without a control management the duty falls on the execution management; with several execution managements, on the first one to contract with the principals; where no management or its (sub)contractors intervene at the same time as another, on the first to intervene, passing to the next one when it ends.","evidenceIds":["e2","e3","e4","e5"]},{"text":"A management that ends its intervention hands the coordination instruments with explanations to the next management, or, if unknown, with a written explanation to the principal, who keeps them for the next management. A later management under 3° that has not been given the coordination instruments requests them from the previous management or the principal, as the case may be.","evidenceIds":["e6","e7","e17","e18"]}],"exceptions":[{"text":"An employer-principal may take over the obligation of the control or execution management (§ 2bis).","evidenceIds":["e9"]}],"timing":[{"text":"Except in force majeure, works may only start or continue after the realisation coordinator is appointed (art. 4undecies).","evidenceIds":["e8"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passage p-1a9b39c769ce1c083b251f97 (art. 4decies § 2); context passages p-623820c552ae4b32b154f967 (§ 1), p-2137592871ac992feaa1e6bb (§ 2bis) and p-76f01e0f552e04a22ac31050 (art. 4undecies). Context passages added after review: p-0c7d82b1610b5e55622f4b02 and p-2d8ef1a82ce644a9fe965346 (art. 4), p-b4b9f45ce052e83bdbb972fd (art. 4septiesdecies § 2) and p-ea095dfc416ed0905b5a8a78 (annex V).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","For a construction company as execution management on a small site with no architect or control management, the appointment duty can fall on the company itself. For Flie: Flie is not a coordination tool and does not decide whether a coordinator is needed. Site records could hold the coordinator's name and contract dates as the company's own data, and planning could warn the office if a second contractor is added to a single-contractor site.","On a site whose works are carried out by one single contractor, art. 4nonies makes this duty apply, except in force majeure, as soon as unforeseen circumstances lead the contractor or the principal to call on additional contractors, rather than before execution starts (lk-7e692a37-fa04-48c3-8cc4-e506703c1166). Negative scenario: a pylon of 300 m² built by two contractors is a section III site, so the principal appoints the realisation coordinator under art. 15 and this article does not apply.","LR5 improvement 2026-12-11: after two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b), the section II scope now states the art. 4 § 2 exclusion of annex V structures (which fall under section III and art. 15), the duty of later managements under § 2, 3° to request missing coordination instruments was added, and the later art. 4nonies trigger is noted.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-04-22","evidenceIds":["e19"],"note":"Latest marker in the quoted parts: art. 4decies § 2bis of the royal decree of 25 January 2001 (royal decree of 22 March 2006), in force 22 April 2006. The rest applies since 27 January 2005. The archived copy of the royal decree of 25 January 2001 runs to 14 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3f2a5045-aaa5-4cd8-991a-866a61859b51

- inputSha256: `cf6983bae7082dbb704ec2c9e85a700365f4c9606d8aa8c2d268f9a8970a2309`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-f3175e5f543a43c55c290c75 (context), royal-decree-2001-01-25/p-d373101465cbb81e6d192977 (cited), royal-decree-2001-01-25/p-b4b9f45ce052e83bdbb972fd (cited), royal-decree-2001-01-25/p-a30cb54e8f99c90d521a8185 (context), royal-decree-2001-01-25/p-ac8fda2df48d5831f9ca8471 (context), royal-decree-2001-01-25/p-ea095dfc416ed0905b5a8a78 (cited), royal-decree-2001-01-25/p-1e092bcd5a8b9b7e89490e66 (context), royal-decree-2001-01-25/p-69a981be0443adcdc99245c7 (context), royal-decree-2001-01-25/p-3ab875aa13c34c85a6763737 (cited), royal-decree-2001-01-25/p-7e6afc9f2d309c35ccf3c8ec (context), royal-decree-2001-01-25/p-12054195befbcb4ab8dd20e4 (context), royal-decree-2001-01-25/p-a6b12989051b9871e14a1cd4 (cited), royal-decree-2001-01-25/p-342aad87f9d2493660fbeae6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f2a5045-aaa5-4cd8-991a-866a61859b51","kind":"obligation","title":"Royal decree of 25 January 2001 arts. 15 and 16 § 2: on a section III site (at least two contractors on a structure of 500 m² or more, or the building or demolition of an annex V structure whatever its area), the principal appoints one realisation coordinator before execution of the works starts (several principals for whom works are carried out at the same place at the same time: one joint realisation coordinator by written agreement); except in force majeure, works may only start or continue after that appointment","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-d373101465cbb81e6d192977","quote":"uitgevoerd door ten minste twee aannemers, die tegelijkertijd of achtereenvolgens tussenkomen en die"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-d373101465cbb81e6d192977","quote":"betrekking hebben op bouwwerken waarvan de totale oppervlakte gelijk is aan of groter dan 500 m2."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-b4b9f45ce052e83bdbb972fd","quote":"gelijkgesteld met de tijdelijke of mobiele bouwplaatsen bedoeld in § 1, ongeacht de totale oppervlakte van het"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-ea095dfc416ed0905b5a8a78","quote":"1° de bruggen, tunnels, viaducten;"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-ea095dfc416ed0905b5a8a78","quote":"4° fabriekschouwen.\""},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-3ab875aa13c34c85a6763737","quote":"Vóór het begin van de uitvoering van de werken op de tijdelijke of mobiele bouwplaatsen stelt de"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-3ab875aa13c34c85a6763737","quote":"opdrachtgever één coördinator-verwezenlijking aan."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-3ab875aa13c34c85a6763737","quote":"gemeenschappelijke coördinator-verwezenlijking aan via een schriftelijke overeenkomst."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-a6b12989051b9871e14a1cd4","quote":"§ 2. Behalve in geval van overmacht mogen de werken op de tijdelijke of mobiele bouwplaatsen slechts aangevat"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-a6b12989051b9871e14a1cd4","quote":"of verdergezet worden na de aanstelling van de coördinator-verwezenlijking."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-d373101465cbb81e6d192977","quote":"<ingevoegd bij KB 2005-01-19/31, art. 5; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"The principal (opdrachtgever) of a section III site; where works are carried out at the same place at the same time for several principals, those principals together.","evidenceIds":["e7","e8"]},"action":{"text":"Appoint one realisation coordinator (one joint realisation coordinator by written agreement where there are several principals); the works may not be started or continued before that appointment.","evidenceIds":["e6","e7","e8","e9","e10"]},"conditions":[{"text":"Section III covers sites with at least two contractors intervening at the same time or one after another on structures with a total area of 500 m² or more (art. 4septiesdecies § 1), and, whatever the area, the building or demolition of the annex V structures (§ 2; annex V lists among others bridges, tunnels, viaducts and factory chimneys; the minister may change the list).","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"Force majeure: the bar on starting or continuing the works before the appointment (art. 16 § 2) does not apply in force majeure.","evidenceIds":["e9"]}],"timing":[{"text":"Before execution of the works starts (art. 15); works may only start or continue after the appointment (art. 16 § 2).","evidenceIds":["e6","e9","e10"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Passages p-3ab875aa13c34c85a6763737 (art. 15) and p-a6b12989051b9871e14a1cd4 (art. 16 § 2); context passages p-d373101465cbb81e6d192977 and p-b4b9f45ce052e83bdbb972fd (art. 4septiesdecies) and p-ea095dfc416ed0905b5a8a78 (annex V).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-c287f070-7a7e-4a7d-9013-24f6ed77944c, which the final reviews run-lr5-opus-w2-finF2-a and -b found to bundle the design and realisation appointments, the art. 16 § 1 permission, the art. 16 § 2 prohibition and a duplicate of the art. 14 trigger; this record states the section III realisation coordinator appointment of art. 15 with the start bar of art. 16 § 2, which only gives that appointment its effect. The original keeps its text and history.","Single-contractor works are stated in their own records and not repeated here: art. 13 (coordination is not continued during execution; arts. 42 and 43 apply) in lk-2bf03137-c4ca-47bc-83cc-586ac8e353e6, and the art. 14 trigger (appointment as soon as unforeseen circumstances bring additional contractors, except in force majeure) in lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277. The section II equivalent is lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9; the call for candidates is lk-64ffd61b-72a7-4b19-b9f2-8295f90b618a; the design coordinator appointment is lk-b2f64488-2aca-4267-8af3-666367cc816c.","Whether art. 16 § 2 binds the principal, the contractors or both is not stated in the text, which is impersonal ('mogen de werken ... slechts aangevat of verdergezet worden'); this record names no duty-holder for the bar.","For Flie: Flie is not a coordination tool and does not decide whether a coordinator is needed. Site records could hold the coordinator's name and contract dates as the company's own data; any reminder is information, not a block.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c287f070-7a7e-4a7d-9013-24f6ed77944c","evidenceIds":["e6","e7","e8","e9","e10"],"note":"Atomic successor: the section III realisation coordinator appointment of art. 15 with the art. 16 § 2 start bar."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e11"],"note":"Start Justel shows for the articles on section III sites, inserted or replaced by the royal decree of 19 January 2005; no later marker in the quoted parts. The archived copy of the royal decree of 25 January 2001 runs to 14 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4610a32d-2f0a-4211-a6e2-bdf5c3cf092b

- inputSha256: `0f954ff695d84d3198ac2370d3bf643a3fa2633e75c5e6236f04b8ee1a5d8349`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (context), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (cited), royal-decree-2001-01-25/p-88ce35842f9d6692666c258e (cited), royal-decree-2001-01-25/p-9d7c36e1fae7b94acc23d946 (cited), royal-decree-2001-01-25/p-93ef710549dbb421bd71f71e (cited), royal-decree-2001-01-25/p-0c7d82b1610b5e55622f4b02 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4610a32d-2f0a-4211-a6e2-bdf5c3cf092b","kind":"definition","title":"Royal decree of 25 January 2001 art. 3, 5°: the 'total area' that decides between the under-500 m² and 500 m²-or-more coordination regimes is the sum of horizontal floor areas of all levels of all constructions of the same project, measured between outer walls, excluding roof surfaces used only as roofing and earthworks done only to allow the construction; for renovation, extension, partial rebuilding or demolition only the rooms or zones where works are done count","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-4f77171c3a75f2a18bd8f873","quote":"(5° \"totale oppervlakte van een bouwwerk\" : de som van de horizontaal gemeten oppervlaktes van de"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4f77171c3a75f2a18bd8f873","quote":"Maken deel uit van eenzelfde bouwwerk, alle al dan niet aan elkaar palende constructies die deel uitmaken van"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-4f77171c3a75f2a18bd8f873","quote":"De oppervlakte van de niveaus wordt berekend tussen de buitenwanden, de oppervlakte ingenomen door de"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-88ce35842f9d6692666c258e","quote":"De dakvlakken die uitsluitend de functie van dakbedekking hebben worden niet opgenomen in de berekening"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-88ce35842f9d6692666c258e","quote":"van de grondwerken die uitsluitend uitgevoerd worden om de verwezenlijking van een bouwwerk mogelijk te"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-88ce35842f9d6692666c258e","quote":"Bij verbouwing, uitbreiding, gedeeltelijke wederopbouw, of afbraak van een bouwwerk worden voor de"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-88ce35842f9d6692666c258e","quote":"van de lokalen of zones waar één of meer van de werken, opgesomd in artikel 2, § 1, worden uitgevoerd."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-88ce35842f9d6692666c258e","quote":"verwezenlijking van een atrium of voor de doorgang van trappen, liften of technische leidingen, worden de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-9d7c36e1fae7b94acc23d946","quote":"<KB 2005-01-19/31, art. 2, 004; Inwerkingtreding :"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-93ef710549dbb421bd71f71e","quote":"27-01-2005>"}],"actor":{"text":"Principal, design management and coordinator determining which section of the decree applies to a site.","evidenceIds":["e1"]},"action":{"text":"Compute the total area of a structure as the sum of the horizontally measured areas of the levels of the structure to be built; all adjoining or separate constructions of the same project form one structure; level areas are measured between the outer walls, including the walls.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Floor openings (atria, stairs, lifts, technical ducts) are added to the floor areas.","evidenceIds":["e8"]},{"text":"For renovation, extension, partial rebuilding or demolition, only the areas, per level, of the rooms or zones where works listed in art. 2 § 1 are carried out are counted.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Roof surfaces whose only function is roofing, and earthworks done only to make the construction possible, are not counted.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passage p-4f77171c3a75f2a18bd8f873; context passage p-88ce35842f9d6692666c258e (rest of 5°). Where outer walls are absent, the vertical projection of the outer contours is used (same passage, not quoted).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","For Flie: the total area could be stored per site as entered by the office, with the 500 m² threshold shown as information; Flie does not measure or compute it.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e9","e10"],"note":"Start Justel shows for the wording of art. 3 given by the royal decree of 19 January 2005. In the archived copy the marker is split over two passages, so both are cited. The archived copy of the royal decree of 25 January 2001 runs to 14 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277

- inputSha256: `78312714545de655f7300d4a4c07afb347320ef70d53378618f0914634740a43`
- dependencyDigests: `{"lk-3f2a5045-aaa5-4cd8-991a-866a61859b51": "cf6983bae7082dbb704ec2c9e85a700365f4c9606d8aa8c2d268f9a8970a2309"}`
- passages: royal-decree-2001-01-25/p-fda5297d4e5befc15e6e61c9 (context), royal-decree-2001-01-25/p-69a981be0443adcdc99245c7 (cited), royal-decree-2001-01-25/p-3ab875aa13c34c85a6763737 (cited), royal-decree-2001-01-25/p-7e6afc9f2d309c35ccf3c8ec (context), royal-decree-2001-01-25/p-f3175e5f543a43c55c290c75 (context), royal-decree-2001-01-25/p-d373101465cbb81e6d192977 (cited), royal-decree-2001-01-25/p-b4b9f45ce052e83bdbb972fd (cited), royal-decree-2001-01-25/p-a30cb54e8f99c90d521a8185 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277","kind":"obligation","title":"Royal decree of 25 January 2001 art. 14: on a section III site (a structure of 500 m² or more, or the building or demolition of an annex V structure whatever its area) whose works are carried out by one single contractor, the principal's art. 15 duty to appoint one realisation coordinator must be complied with, except in force majeure, as soon as unforeseen circumstances lead the contractor or the principal to call on one or more additional contractors","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-69a981be0443adcdc99245c7","quote":"Art. 14. Wanneer de werken op de tijdelijke of mobiele bouwplaatsen door één enkele aannemer worden"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-69a981be0443adcdc99245c7","quote":"uitgevoerd, moet, behalve in geval van overmacht, de verplichting bedoeld in artikel 15 (...) worden nageleefd van"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-69a981be0443adcdc99245c7","quote":"zodra zich onvoorziene omstandigheden voordoen die de aannemer of de opdrachtgever ertoe aanzetten"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-69a981be0443adcdc99245c7","quote":"beroep te doen op één of meerdere bijkomende aannemers."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-3ab875aa13c34c85a6763737","quote":"opdrachtgever één coördinator-verwezenlijking aan."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-3ab875aa13c34c85a6763737","quote":"gemeenschappelijke coördinator-verwezenlijking aan via een schriftelijke overeenkomst."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-d373101465cbb81e6d192977","quote":"betrekking hebben op bouwwerken waarvan de totale oppervlakte gelijk is aan of groter dan 500 m2."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-b4b9f45ce052e83bdbb972fd","quote":"gelijkgesteld met de tijdelijke of mobiele bouwplaatsen bedoeld in § 1, ongeacht de totale oppervlakte van het"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-d373101465cbb81e6d192977","quote":"<ingevoegd bij KB 2005-01-19/31, art. 5; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"The principal (opdrachtgever), who holds the art. 15 duty; several principals for whom works are carried out at the same place at the same time appoint one joint realisation coordinator by written agreement. The contractor and the principal named in art. 14 are the parties whose call on extra contractors triggers the duty.","evidenceIds":["e2","e5","e6"]},"action":{"text":"Comply with the art. 15 duty, that is appoint one realisation coordinator.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The site falls under section III: works by at least two contractors on a structure with a total area of 500 m² or more (art. 4septiesdecies § 1), or the building or demolition of an annex V structure whatever its area (§ 2).","evidenceIds":["e7","e8"]},{"text":"The works were being carried out by one single contractor and unforeseen circumstances lead the contractor or the principal to call on one or more additional contractors.","evidenceIds":["e1","e3","e4"]}],"exceptions":[{"text":"Except in force majeure.","evidenceIds":["e2"]}],"timing":[{"text":"As soon as (zodra) the unforeseen circumstances arise.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Passage p-69a981be0443adcdc99245c7 (art. 14); context passages p-3ab875aa13c34c85a6763737 (art. 15), p-d373101465cbb81e6d192977 and p-b4b9f45ce052e83bdbb972fd (art. 4septiesdecies).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-3d4f208d-5311-4db1-9b92-c062b30c9ee4, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the section III trigger only, and corrects the actor: the duty-holder is the principal under art. 15, not the contractor. The original keeps its text and history.","Negative scenario: on a section II site (under 500 m², not an annex V structure) art. 4nonies and the art. 4decies duty-holders apply instead (lk-7e692a37-fa04-48c3-8cc4-e506703c1166).","For Flie: adding a subcontractor to a site planned for the company alone is the trigger; planning could show the office a reminder that the client may now need to appoint a realisation coordinator. The reminder is information, not a block.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3d4f208d-5311-4db1-9b92-c062b30c9ee4","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: the section III trigger of art. 14."},{"type":"DEPENDS_ON","target":"lk-3f2a5045-aaa5-4cd8-991a-866a61859b51","evidenceIds":["e2","e5"],"note":"Art. 14 refers to 'de verplichting bedoeld in artikel 15', which the target states."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e9"],"note":"Start Justel shows for the section III heading inserted by the royal decree of 19 January 2005, which limits art. 14 to these sites. The text of art. 14 itself carries no later marker. The archived copy of the royal decree of 25 January 2001 runs to 14 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155

- inputSha256: `3c4a273b14104271815f81fca015850940f0f31c54a335ad3bd57d6b6bf020c5`
- dependencyDigests: `{"lk-79448326-cb1b-4a88-9693-aeafd60330cd": "100a1cdd4e32e8d6fcaac4a9312ed3e603e5f19ca51953cbf1cbb1059c1c93db"}`
- passages: royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (context), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (cited), royal-decree-2001-01-25/p-7aa60028a47ea8f1f503c0e7 (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (cited), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (context), royal-decree-2001-01-25/p-690f0c25662182ebc683aafa (context), royal-decree-2023-04-07/p-b1e84b8714e043461d9307fc (context), royal-decree-2023-04-07/p-6fe996fac710615354b96193 (cited), royal-decree-2023-04-07/p-070ee5fd3b249d801c1a803e (context), royal-decree-2001-01-25/p-2b0ced39872dcafd6ed0587d (context), royal-decree-2001-01-25/p-9cb2071bf41fe9e9ee327f83 (cited), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (context), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context), royal-decree-2001-01-25/p-4b469f829a0567f0f3901665 (context), royal-decree-2001-01-25/p-7c382cb9ff13a4bfe59dbd07 (cited), royal-decree-2001-01-25/p-fb79ae6eddbc42fb278404ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155","kind":"obligation","title":"Royal decree of 25 January 2001 art. 50sexies (inserted by the royal decree of 7 April 2023, in force 15 April 2023): self-employed persons and employers who themselves carry out a professional activity on a temporary or mobile site also follow the basic safety training of art. 50bis and can show at any time that it meets the art. 50bis, § 1 objectives; the art. 50bis, § 2 presumptions (attestation of other training, or five years' site experience in the last ten) also apply to self-employed persons; not for EU-established employers and self-employed persons who show comparable training conditions (art. 50septies)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"volgen de zelfstandigen en de werkgevers, die zelf een"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en"},{"id":"e20","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"kunnen zij op elk ogenblik aantonen dat de door hen gevolgde opleiding beantwoordt aan de in artikel 50bis, § 1,"},{"id":"e21","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen."},{"id":"e22","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"Inwerkingtreding : 15-04-2023"},{"id":"e23","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het"},{"id":"e24","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"Deze opleiding heeft een totale duur van tenminste acht uur."},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op"},{"id":"e25","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"2° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie en die zelf een"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie."},{"id":"e26","sourceId":"royal-decree-2023-04-07","passageId":"p-6fe996fac710615354b96193","quote":"Dit besluit treedt in werking op 15 april 2023."},{"id":"e27","sourceId":"royal-decree-2023-04-07","passageId":"p-6fe996fac710615354b96193","quote":"dienen de personen die op 15 april 2023 reeds werkzaam zijn op tijdelijke of mobiele bouwplaatsen de basisveiligheidsopleiding te hebben gevolgd uiterlijk op 15 april 2024."},{"id":"e30","sourceId":"royal-decree-2001-01-25","passageId":"p-9cb2071bf41fe9e9ee327f83","quote":"Dit besluit is van toepassing op de tijdelijke of mobiele bouwplaatsen, namelijk de plaatsen waar de"},{"id":"e31","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"§ 2. Dit besluit is niet van toepassing op :"},{"id":"e32","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"1° de boor- en winningswerkzaamheden in de winningsindustrieën;"},{"id":"e33","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"2° de montage van installaties, inzonderheid, productie-, transformatie-, transport- en behandelingsinstallaties"},{"id":"e34","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"en de tussenkomsten op deze installaties, met uitzondering van de werken bedoeld in § 1, 6°, en van de werken"},{"id":"e35","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"die betrekking hebben op de funderingen, op de beton- en de metselwerken en op de dragende structuren;"},{"id":"e36","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e37","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e38","sourceId":"royal-decree-2001-01-25","passageId":"p-7c382cb9ff13a4bfe59dbd07","quote":"Afdeling VI. - Bepalingen van toepassing op alle bouwplaatsen."}],"actor":{"text":"Self-employed persons and employers who themselves carry out a professional activity on a temporary or mobile construction site.","evidenceIds":["e19","e10"]},"action":{"text":"Follow the basic safety training referred to in art. 50bis and be able to show at any time that the training followed meets the objectives of art. 50bis, § 1, third paragraph.","evidenceIds":["e19","e10","e20"]},"conditions":[{"text":"Scope of the royal decree (art. 2): temporary or mobile sites are the places where the building or civil-engineering works listed in art. 2, § 1 are carried out. The decree does not apply to (1°) drilling and extraction in the extractive industries, or (2°) the assembly of installations, in particular production, transformation, transport and treatment installations, and interventions on them, except utility-line works of § 1, 6° and works on foundations, concrete and masonry and load-bearing structures. For works carried out by a single contractor in an establishment where the client employs workers (§ 2, 3°), section VI, which contains arts. 50bis to 50septies, still applies.","evidenceIds":["e30","e31","e32","e33","e34","e35","e36","e37","e38"]}],"exceptions":[{"text":"Presumptions (art. 50sexies, second paragraph, applying art. 50bis, § 2): a self-employed person is presumed to have the basic safety training if either (1°) he holds an attestation showing that he acquired the knowledge of art. 50bis, § 1 through another training, or (2°) he can show at least five years' experience in the last ten years from work on a temporary or mobile site. The text extends these presumptions to self-employed persons only; it does not say so for working employers.","evidenceIds":["e21","e23","e24"]},{"text":"EU exemption (art. 50septies, 2° and 3°): the art. 50sexies duty does not apply to employers established in another EU member state who themselves work on the site, or to self-employed persons established in another EU member state, if they can show that comparable basic-safety-training conditions set in another member state are met.","evidenceIds":["e15","e16","e25","e18"]}],"timing":[{"text":"In force 15 April 2023 (inserted by the royal decree of 7 April 2023). Without prejudice to the art. 50bis, § 2 presumptions, persons already working on temporary or mobile sites on 15 April 2023 had to have followed the basic safety training by 15 April 2024 (royal decree of 7 April 2023, art. 3). The one-month deadline and repetition rule of art. 50bis, § 3 are worded for workers and employers; the decree states no separate deadline for art. 50sexies.","evidenceIds":["e22","e26","e27"]}],"quantities":[{"text":"The art. 50bis training referred to has a total duration of at least eight hours (art. 50bis, § 1).","evidenceIds":["e10","e12"]}],"limitations":["Evidence: archived consolidated text of the royal decree of 25 January 2001 (royal-decree-2001-01-25, consolidated to amendments published by 14 April 2023) and the royal decree of 7 April 2023 (Justel). Amendments after the archive date were not checked; current force not certified.","Whether art. 50bis, § 3 (training before or within one month of starting, regular repetition) applies by analogy to self-employed persons and working employers is not stated in the text and is not inferred here. The contractor's own duty to its workers is lk-79448326-cb1b-4a88-9693-aeafd60330cd.","Sector collective agreements (art. 50quinquies) may add rules for their joint committee; they bind workers and employers in that committee and are recorded in their own propositions.","For Flie: a company may record a training or presumption document per working partner or self-employed subcontractor before site assignment; an unknown training state is not proof of non-compliance and the worker check-in must not be blocked on it.","LR5 improvement 2026-12-15: created as a successor of lk-62a7f441-f130-46d8-b255-b67d4586673e after the initial reviews run-lr5-opus-w5-82fa-a and run-lr5-opus-w5-82fa-b (ATOMICITY, EXCEPTIONS, SCOPE, TIME); the art. 50sexies duty, its presumptions, the art. 50septies exemption, the art. 2 scope and the 2023 transition were re-read against the archived texts cited here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-62a7f441-f130-46d8-b255-b67d4586673e","evidenceIds":["e19","e10","e12","e15","e16","e18"],"note":"The binding art. 50sexies duty taken out of the compound FAQ-and-decree record, with its original evidence."},{"type":"DEPENDS_ON","target":"lk-79448326-cb1b-4a88-9693-aeafd60330cd","evidenceIds":["e10","e20"],"note":"Art. 50sexies refers to the basic safety training and objectives of art. 50bis, § 1, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e22","e26"],"note":"Art. 50sexies was inserted in the royal decree of 25 January 2001 by the royal decree of 7 April 2023, in force 15 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5704440a-0572-4ec2-b9c0-4db1c1f05d19

- inputSha256: `5618047b57f1d96d5713a6ea5f80c73d2cba71d4deaa303604399b7841fd3848`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-38e66059a38d70cbfdddf3b5 (context), royal-decree-2001-01-25/p-1b49285059cee186b00f7756 (cited), royal-decree-2001-01-25/p-f5e155fedd2591854bfb6a15 (cited), royal-decree-2001-01-25/p-58fc689bfb0dffd26eb4cff0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5704440a-0572-4ec2-b9c0-4db1c1f05d19","kind":"obligation","title":"Royal decree of 25 January 2001 art. 30: the principal makes the safety and health plan a separate, titled part of the specifications, price request or contract documents and ensures bidders attach a document describing how they will take the plan into account and a separate price calculation for the prevention measures and means it prescribes; principals of art. 29 sites are exempt, and contracting authorities need to require these attachments only where the design coordinator shows they are necessary","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-1b49285059cee186b00f7756","quote":"Art. 30. De opdrachtgever neemt de nodige maatregelen opdat het veiligheids- en gezondheidsplan deel zou"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1b49285059cee186b00f7756","quote":"uitmaken van, al naargelang het geval, het bijzonder bestek, de prijsaanvraag of de contractuele documenten en"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1b49285059cee186b00f7756","quote":"1° de kandidaten bij hun offertes een document voegen dat verwijst naar het veiligheids- en gezondheidsplan"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1b49285059cee186b00f7756","quote":"2° de kandidaten bij hun offertes een afzonderlijke prijsberekening voegen in verband met de door het"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-1b49285059cee186b00f7756","quote":"veiligheids- en gezondheidsplan bepaalde preventiemaatregelen en -middelen, inbegrepen de buitengewone"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-1b49285059cee186b00f7756","quote":"[1 De opdrachtgevers van de tijdelijke of mobiele bouwplaatsen waarop de bepalingen van artikel 29 van"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1b49285059cee186b00f7756","quote":"document en de afzonderlijke prijsberekening van het tweede lid, 1° en 2°, voegen, indien de coördinator-"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-f5e155fedd2591854bfb6a15","quote":"veiligheids- en gezondheidsplan daadwerkelijk kunnen worden toegepast, en voor zover hij de onderdelen"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-f5e155fedd2591854bfb6a15","quote":"(1)<KB 2011-07-15/11, art. 159, 009; Inwerkingtreding : 01-07-2013, voor de overheidsopdrachten, de"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-1b49285059cee186b00f7756","quote":"daarin als een afzonderlijk en als dusdanig betiteld deel wordt opgenomen."}],"actor":{"text":"Principal (opdrachtgever) of a site with a safety and health plan; bidders (kandidaten) for the works.","evidenceIds":["e1","e3"]},"action":{"text":"The principal includes the safety and health plan as a separate, titled part of the special specifications, price request or contract documents, and ensures bidders attach to their offers a document referring to the plan and describing how they will carry out the works to take it into account, and a separate price calculation for the prevention measures and means set by the plan, including exceptional personal protective measures and means.","evidenceIds":["e1","e2","e10","e3","e4","e5"]},"exceptions":[{"text":"Principals of sites under art. 29 (written agreement instead of a plan) are exempt.","evidenceIds":["e6"]},{"text":"A contracting authority (law of 15 June 2006, art. 2) must only require the document and separate price calculation if the design coordinator shows they are necessary for the plan's measures to be applied, and specifies the parts for which they are needed.","evidenceIds":["e7","e8"]}],"timing":[{"text":"The contracting-authority rule applies to public contracts published (or invited without publication) from 1 July 2013.","evidenceIds":["e9"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Assigned (first passage in the first package, second in the second) passages p-1b49285059cee186b00f7756 (art. 30, the version after Justel's 'TOEKOMSTIG RECHT' marker; the earlier version is p-38e66059a38d70cbfdddf3b5) and p-f5e155fedd2591854bfb6a15 (its end and footnote).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","For Flie: when the company prices a job on a site with a plan, its quote may need a separate safety price calculation and a method document. A quote template with a separate 'safety and health plan measures' section, off by default, would support this; Flie does not judge conformity.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-07-01","evidenceIds":["e9"],"note":"Latest marker in the quoted parts: the rule for contracting authorities in art. 30 (royal decree of 15 July 2011), in force 1 July 2013 for public contracts published or invited from that date. The rest applies since 27 January 2005. The archived copy of the royal decree of 25 January 2001 runs to 14 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6d0baa2c-b9ef-4e08-85c9-05ee12091912

- inputSha256: `08e2011fc1269e9655c7a454f0b799d212421d6786f4f81b4e9d938101dd276f`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-283b4c50158b9588e1124213 (context), royal-decree-2001-01-25/p-03ac2b16bda7c29c69602a4a (cited), royal-decree-2001-01-25/p-8c7f076c220486e7cc56ab1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d0baa2c-b9ef-4e08-85c9-05ee12091912","kind":"obligation","title":"Royal decree of 25 January 2001 art. 29: on small coordinator sites (section II) without art. 26 § 1 or § 2 works, the intervening parties conclude, on the proposal of the first coordinator, a written agreement with clear arrangements on all simultaneous or successive works naming the contractors and each work's execution period, and the detailed prevention measures with who takes them; a principal that is a contracting authority may choose a simplified plan instead (for public contracts published from 1 July 2013)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-03ac2b16bda7c29c69602a4a","quote":"bouwplaatsen bedoeld in artikel 26, § 3, en waarop de bepalingen van de afdeling II van toepassing zijn, sluiten de"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-03ac2b16bda7c29c69602a4a","quote":"tussenkomende partijen, op voorstel van de coördinator die het eerst tussenkomt, een schriftelijke"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-03ac2b16bda7c29c69602a4a","quote":"1° duidelijke afspraken betreffende alle werkzaamheden die gelijktijdig of achtereenvolgens zullen uitgevoerd"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-03ac2b16bda7c29c69602a4a","quote":"worden met vermelding van de aannemers die ze zullen uitvoeren en de uitvoeringstermijn van elk van de"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-03ac2b16bda7c29c69602a4a","quote":"2° de gedetailleerde vaststelling van de preventiemaatregelen die zullen getroffen worden met de identificatie"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-03ac2b16bda7c29c69602a4a","quote":"[1 De opdrachtgever die een aanbestedende overheid is in de zin van artikel 2 van de wet overheidsopdrachten"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-03ac2b16bda7c29c69602a4a","quote":"een overeenkomst zoals bedoeld in dit artikel.]1"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-03ac2b16bda7c29c69602a4a","quote":"(1)<KB 2011-07-15/11, art. 158, 009; Inwerkingtreding : 01-07-2013, voor de overheidsopdrachten, de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-03ac2b16bda7c29c69602a4a","quote":"In toepassing van artikel 17 van de wet, zijn de uitvoeringstermijnen bedoeld in vorig lid, 1°, vastgesteld"}],"actor":{"text":"Intervening parties (principal, managements, contractors) on a section II site falling under art. 26 § 3.","evidenceIds":["e1","e2"]},"action":{"text":"Conclude, on the proposal of the coordinator who intervenes first, a written agreement containing at least clear arrangements on all works carried out at the same time or one after another, with the contractors who will do them and each work's execution period, and the detailed prevention measures with the managements, contractors and, where relevant, principals responsible for them.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The execution periods are set taking account of the general prevention principles (Welfare Act art. 17).","evidenceIds":["e9"]}],"exceptions":[{"text":"A principal that is a contracting authority under art. 2 of the public procurement law of 15 June 2006 may choose between a (simplified) safety and health plan under art. 28 and such an agreement.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The contracting-authority option applies to public contracts published (or invited without publication) from 1 July 2013.","evidenceIds":["e8"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passage p-03ac2b16bda7c29c69602a4a: the Justel copy shows art. 29 twice: an earlier version (p-283b4c50158b9588e1124213) followed by the marker 'TOEKOMSTIG RECHT' (future law), then this version with the contracting-authority paragraph; its footnote gives entry into force on 1 July 2013 for contracts published from then. Whether Justel's future-law marking still reflects an unresolved commencement was not verified.","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","The law of 15 June 2006 has been replaced by the public procurement law of 17 June 2016; how the reference is read today was not verified.","For Flie: small multi-contractor sites without a plan run on this written agreement; storing it per site, with the agreed execution periods next to the planning, would let supervisors see who works when.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-07-01","evidenceIds":["e8"],"note":"Latest marker in the quoted parts: the rule for contracting authorities in art. 29 (royal decree of 15 July 2011), in force 1 July 2013 for public contracts published or invited from that date. The rest applies since 27 January 2005. The archived copy of the royal decree of 25 January 2001 runs to 14 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-81b5363c-e0cf-4976-b079-1c61381f098d

- inputSha256: `4b9cf7ab2cc49cec49cb95e5e0794c7b87a56c699962e138b15b10b249b4a73c`
- dependencyDigests: `{"lk-9974d3ef-3a93-4e14-8b36-d91679397788": "7367542a3180bd22c3add2212560cab8e379fbc5f9d4b4a68e33384012d5b8d6", "lk-a091a9d5-72be-41c8-9844-bd6c49afa97f": "ea41010914e75d4efed28688247de021a6f643bfd17554b8b64c2e9ffbd13651"}`
- passages: royal-decree-2001-01-25/p-8e8debbd1d1feb4b50acc372 (context), royal-decree-2001-01-25/p-913872b327d5a9814302c3ad (cited), royal-decree-2001-01-25/p-0f4606835126f87e9d3f74f4 (cited), royal-decree-2001-01-25/p-7092f955a5290a0809fe068b (cited), royal-decree-2001-01-25/p-3d77d0624c7c5b29482aa6be (cited), royal-decree-2001-01-25/p-e8766fc70822f688ad426252 (context), royal-decree-2001-01-25/p-dd0c419931ba278b48d23e00 (context), royal-decree-2001-01-25/p-88f22802df89078f9b211037 (cited), royal-decree-2001-01-25/p-eb91722476b6047e1b55d175 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81b5363c-e0cf-4976-b079-1c61381f098d","kind":"exception","title":"Royal decree of 25 January 2001 art. 65ter § 2: on sites under 500 m² for which an architect is legally required, by derogation from § 1 the realisation coordinator (not the design coordinator) may be a person meeting art. 65quater § 2 on sites referred to in art. 26 § 1 or § 2, or a person meeting art. 65quater § 2 or art. 65quinquies on sites referred to in art. 26 § 3","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-913872b327d5a9814302c3ad","quote":"van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale oppervlakte"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-913872b327d5a9814302c3ad","quote":"kleiner dan 500 m2."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-913872b327d5a9814302c3ad","quote":"Tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk vereist is."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-0f4606835126f87e9d3f74f4","quote":"functie van coördinator-ontwerp en van coördinator-verwezenlijking uitgeoefend door personen die voldoen aan"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-3d77d0624c7c5b29482aa6be","quote":"§ 2. In afwijking van de bepalingen van § 1 mag de functie van coördinator-verwezenlijking uitgeoefend worden"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-3d77d0624c7c5b29482aa6be","quote":"1° op een tijdelijke of mobiele bouwplaats bedoeld in artikel 26, § 1, of artikel 26, § 2, voldoen zij aan de"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-3d77d0624c7c5b29482aa6be","quote":"bepalingen van artikel 65quater, § 2;"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-3d77d0624c7c5b29482aa6be","quote":"2° op een tijdelijke of mobiele bouwplaats bedoeld in artikel 26, § 3, voldoen zijn aan de bepalingen van artikel"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-3d77d0624c7c5b29482aa6be","quote":"65quater, § 2 of artikel 65quinquies."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-88f22802df89078f9b211037","quote":"§ 3. (Voor de andere tijdelijke of mobiele bouwplaatsen dan deze bedoeld in § 1 en § 2 en waarvoor een"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-7092f955a5290a0809fe068b","quote":"<KB 2006-03-22/45, art. 9, 006; Inwerkingtreding : 22-04-2006>"}],"actor":{"text":"A person meeting art. 65quater § 2 or, on art. 26 § 3 sites, art. 65quinquies, acting as realisation coordinator.","evidenceIds":["e5","e6","e7","e8","e9"]},"action":{"text":"May act as realisation coordinator, by derogation from art. 65ter § 1, which otherwise requires the qualifications of subsection I (certification excepted) for both the design and the realisation coordinator.","evidenceIds":["e4","e5"]},"conditions":[{"text":"The site has a total area under 500 m² (art. 65bis) and an architect is legally required for it.","evidenceIds":["e1","e2","e3"]},{"text":"On a site referred to in art. 26 § 1 or § 2, the person meets art. 65quater § 2.","evidenceIds":["e6","e7"]},{"text":"On a site referred to in art. 26 § 3 (other coordinator sites than those of § 1 and § 2), the person meets art. 65quater § 2 or art. 65quinquies.","evidenceIds":["e8","e9","e10"]}],"limitations":["Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Passage p-3d77d0624c7c5b29482aa6be (art. 65ter § 2); context passages p-913872b327d5a9814302c3ad (art. 65bis and heading), p-0f4606835126f87e9d3f74f4 (art. 65ter § 1) and p-88f22802df89078f9b211037 (art. 26 § 3).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-30f5b11f-ba0d-435c-9cec-645f1ed2b1e3, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the art. 65ter § 2 derogation, which covers only the realisation coordinator; the original title said the person 'may act as coordinator' on all sites under 500 m². The original keeps its text and history.","Negative scenario: on an architect-required site the design coordinator cannot be appointed under this derogation; art. 4bis and art. 65ter § 1 apply (lk-e5d9eab7-449f-447f-a8af-c59e57b88337). The reference to art. 65quinquies is to the whole article; how its site conditions apply on architect-required sites was not resolved here.","Separate duties of every coordinator are not stated here: continuous refresher training (art. 65septies, lk-cbc4dc49-e196-4c10-8347-bb454f255ce8); art. 65sexies on liability insurance was repealed by the Act of 9 May 2019 according to the archived annotation, and that Act was not read.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-30f5b11f-ba0d-435c-9cec-645f1ed2b1e3","evidenceIds":["e5","e6","e8"],"note":"Atomic successor: the art. 65ter § 2 derogation for the realisation coordinator on architect-required sites."},{"type":"DEPENDS_ON","target":"lk-9974d3ef-3a93-4e14-8b36-d91679397788","evidenceIds":["e7","e9"],"note":"Art. 65ter § 2 requires the person to meet 'de bepalingen van artikel 65quater, § 2', stated in the target."},{"type":"DEPENDS_ON","target":"lk-a091a9d5-72be-41c8-9844-bd6c49afa97f","evidenceIds":["e9"],"note":"On art. 26 § 3 sites art. 65ter § 2, 2° also admits persons meeting art. 65quinquies, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-04-22","evidenceIds":["e11"],"note":"Latest marker among the parts used: the words on certification in art. 65ter § 1 (royal decree of 22 March 2006), in force 22 April 2006. The derogation in § 2 applies since 27 January 2005. The archived copy of the royal decree of 25 January 2001 runs to 14 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b2f64488-2aca-4267-8af3-666367cc816c

- inputSha256: `e88da453585f6054a972e920ecded63426d0126207df7a1f2db901ed9d386343`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-f3175e5f543a43c55c290c75 (context), royal-decree-2001-01-25/p-d373101465cbb81e6d192977 (cited), royal-decree-2001-01-25/p-b4b9f45ce052e83bdbb972fd (cited), royal-decree-2001-01-25/p-a30cb54e8f99c90d521a8185 (cited), royal-decree-2001-01-25/p-ac8fda2df48d5831f9ca8471 (context), royal-decree-2001-01-25/p-ea095dfc416ed0905b5a8a78 (cited), royal-decree-2001-01-25/p-1e092bcd5a8b9b7e89490e66 (context), royal-decree-2001-01-25/p-781bba62f5b59b4d5e0842c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2f64488-2aca-4267-8af3-666367cc816c","kind":"obligation","title":"Royal decree of 25 January 2001 art. 5: on a section III site (at least two contractors on a structure of 500 m² or more, or the building or demolition of an annex V structure whatever its area), unless it is certain that only one contractor will carry out the works, the principal appoints one design coordinator during the study phase of the design; several principals for whom works are carried out at the same place at the same time appoint one joint design coordinator by written agreement","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-d373101465cbb81e6d192977","quote":"uitgevoerd door ten minste twee aannemers, die tegelijkertijd of achtereenvolgens tussenkomen en die"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-d373101465cbb81e6d192977","quote":"betrekking hebben op bouwwerken waarvan de totale oppervlakte gelijk is aan of groter dan 500 m2."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-b4b9f45ce052e83bdbb972fd","quote":"gelijkgesteld met de tijdelijke of mobiele bouwplaatsen bedoeld in § 1, ongeacht de totale oppervlakte van het"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-ea095dfc416ed0905b5a8a78","quote":"1° de bruggen, tunnels, viaducten;"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-ea095dfc416ed0905b5a8a78","quote":"4° fabriekschouwen.\""},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-a30cb54e8f99c90d521a8185","quote":"Behalve indien met zekerheid vaststaat dat de werken op de tijdelijke of mobiele bouwplaats door één"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-a30cb54e8f99c90d521a8185","quote":"enkele aannemer zullen worden uitgevoerd, stelt de opdrachtgever tijdens de studiefase van het ontwerp van het"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-a30cb54e8f99c90d521a8185","quote":"bouwwerk één coördinator-ontwerp aan."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-a30cb54e8f99c90d521a8185","quote":"één gemeenschapplijke coördinator-ontwerp aan via een schriftelijke overeenkomst."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-d373101465cbb81e6d192977","quote":"<ingevoegd bij KB 2005-01-19/31, art. 5; Inwerkingtreding : 27-01-2005>"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-a30cb54e8f99c90d521a8185","quote":"<KB 2005-01-19/31, art. 6, 004; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"The principal (opdrachtgever) of a section III site; where works are carried out at the same place at the same time for several principals, those principals together.","evidenceIds":["e7","e9"]},"action":{"text":"Appoint one design coordinator (one joint design coordinator by written agreement where there are several principals).","evidenceIds":["e7","e8","e9"]},"conditions":[{"text":"Section III covers sites with at least two contractors intervening at the same time or one after another on structures with a total area of 500 m² or more (art. 4septiesdecies § 1), and, whatever the area, the building or demolition of the annex V structures (§ 2; annex V lists among others bridges, tunnels, viaducts and factory chimneys; the minister may change the list).","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"Not where it is certain that the works on the site will be carried out by one single contractor.","evidenceIds":["e6","e7"]}],"timing":[{"text":"During the study phase of the design of the structure.","evidenceIds":["e7"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Passage p-a30cb54e8f99c90d521a8185 (art. 5); context passages p-d373101465cbb81e6d192977 and p-b4b9f45ce052e83bdbb972fd (art. 4septiesdecies) and p-ea095dfc416ed0905b5a8a78 (annex V).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-c287f070-7a7e-4a7d-9013-24f6ed77944c, which the final reviews run-lr5-opus-w2-finF2-a and -b found to bundle the design and realisation appointments, the art. 16 § 1 permission, the art. 16 § 2 prohibition and a duplicate of the art. 14 trigger; this record states the section III design coordinator appointment of art. 5 only. The original keeps its text and history.","Related rules not stated here: art. 6 (the design management may not start or continue the project design until the design coordinator is appointed) binds a different actor; arts. 8 to 12 govern adjuncts, the written agreement and the design coordinator's tasks; the qualifications are in section VII. The section II equivalent is lk-e5d9eab7-449f-447f-a8af-c59e57b88337; the realisation coordinator appointment is lk-3f2a5045-aaa5-4cd8-991a-866a61859b51.","For Flie: Flie is not a coordination tool and does not decide whether a coordinator is needed; site records could hold the coordinator's name as the company's own data.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c287f070-7a7e-4a7d-9013-24f6ed77944c","evidenceIds":["e6","e7","e8","e9"],"note":"Atomic successor: the section III design coordinator appointment of art. 5."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e10","e11"],"note":"Start Justel shows for the wording of art. 5 and the section III heading given by the royal decree of 19 January 2005. The archived copy of the royal decree of 25 January 2001 runs to 14 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cbc4dc49-e196-4c10-8347-bb454f255ce8

- inputSha256: `191f86ef2c85452776389ea7ced15d8cd799943ce168be8d0a0b8ca4649078df`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-1db9f2d29f8d00612443d65f (context), royal-decree-2001-01-25/p-8e8debbd1d1feb4b50acc372 (cited), royal-decree-2001-01-25/p-913872b327d5a9814302c3ad (context), royal-decree-2001-01-25/p-3c00d35ecc1ad58212fc7ae8 (context), royal-decree-2001-01-25/p-47b31d0a52d32a5a01cb02ce (cited), royal-decree-2001-01-25/p-78d72411973288293d996604 (context), royal-decree-2001-01-25/p-8dc5a8e266dad7e6fb41da6b (context), royal-decree-2001-01-25/p-d6b91f0492a224ec7ee81bcd (cited), royal-decree-2001-01-25/p-36c7df92215318a0b2340204 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cbc4dc49-e196-4c10-8347-bb454f255ce8","kind":"obligation","title":"Royal decree of 25 January 2001 arts. 65 and 65septies: except persons qualified only under art. 56 § 2, design and realisation coordinators on sites of 500 m² or more must be able to prove certification under NBN EN ISO 17024 by an accredited certification body (deadline 31 December 2009); all coordinators keep up to date by continuous refresher training, and certified coordinators need at least 5 hours a year or 15 hours over three years, a condition for renewing the certificate","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-8e8debbd1d1feb4b50acc372","quote":"bedoeld in artikel 56, § 2, moet de persoon die de functie van coördinator-ontwerp of coördinator-verwezenlijking"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-8e8debbd1d1feb4b50acc372","quote":"uitoefent, in staat zijn om het bewijs te leveren gecertificeerd te zijn volgens de norm NBN EN ISO 17024 (deze"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-8e8debbd1d1feb4b50acc372","quote":"Het in het eerste lid bedoelde bewijs moet kunnen voorgelegd worden uiterlijk op (31 december 2009)."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-8e8debbd1d1feb4b50acc372","quote":"instelling die specifiek voor het uitvoeren van de certificatie van personen geaccrediteerd is door het Belgisch"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-47b31d0a52d32a5a01cb02ce","quote":"er zorg voor dat zij zich voortdurend bijscholen."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-47b31d0a52d32a5a01cb02ce","quote":"totaal aantal uren van de bijscholing ten minste 5 uur per jaar of 15 uur over een periode van drie jaar en vormt"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-47b31d0a52d32a5a01cb02ce","quote":"deze bijscholing een vereiste voor het verlengen van het certificaat."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-d6b91f0492a224ec7ee81bcd","quote":"oppervlakte gelijk aan of groter dan 500 m2."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-8e8debbd1d1feb4b50acc372","quote":"17/38, art. 1, 008; Inwerkingtreding : 17-06-2007>"}],"actor":{"text":"Design and realisation coordinators on sites of 500 m² or more, other than persons qualified only under art. 56 § 2.","evidenceIds":["e1","e8"]},"action":{"text":"Can prove certification under NBN EN ISO 17024, by a certificate from a certification body accredited by the Belgian accreditation system or an equivalent EEA body.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"All design and realisation coordinators keep themselves continuously up to date on safety and health techniques and rules on temporary or mobile sites.","evidenceIds":["e5"]}],"timing":[{"text":"Proof of certification had to be available by 31 December 2009.","evidenceIds":["e3"]}],"quantities":[{"text":"For certified coordinators: at least 5 hours of refresher training a year or 15 hours over three years, required to renew the certificate.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Assigned passages p-8e8debbd1d1feb4b50acc372 (art. 65) and p-47b31d0a52d32a5a01cb02ce (art. 65septies).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Art. 65ter § 1 exempts small sites requiring an architect from certification; art. 65sexies (insurance) was repealed by the law of 9 May 2019 (passage p-3c00d35ecc1ad58212fc7ae8, not assigned).","For Flie: a certificate expiry and refresher-hours record per coordinator employed by the company would be the company's own data; Flie does not verify certification.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-31","evidenceIds":["e3","e9"],"note":"Last day by which the proof of certification had to be available under art. 65septies, chosen cautiously. That time limit was set by a wording in force 17 June 2007; the articles themselves apply since 27 January 2005, so the duty partly existed earlier. The archived copy of the royal decree of 25 January 2001 runs to 14 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ce9fe105-5271-4f7c-b52a-b0f0dda61673

- inputSha256: `a67212f83f10a7d5d0c438ca95a82666300a403b60bceb02bcaff514b8267f29`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context), royal-decree-2001-01-25/p-88ce35842f9d6692666c258e (cited), royal-decree-2001-01-25/p-9d7c36e1fae7b94acc23d946 (cited), royal-decree-2001-01-25/p-93ef710549dbb421bd71f71e (cited), royal-decree-2001-01-25/p-0c7d82b1610b5e55622f4b02 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce9fe105-5271-4f7c-b52a-b0f0dda61673","kind":"definition","title":"Royal decree of 25 January 2001 art. 3, 6° to 9°: the coordination instruments are the safety and health plan (prevention measures from risk analyses, including risks from interaction and succession of parties, nearby activities and later works), the coordination journal kept by the coordinator, the post-intervention file for later works, and the coordination structure","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-88ce35842f9d6692666c258e","quote":"6° \"veiligheids- en gezondheidsplan\" : document of het geheel van documenten waarvan de inhoud"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-9d7c36e1fae7b94acc23d946","quote":"e) de uitvoering van mogelijke latere werkzaamheden aan het bouwwerk;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-9d7c36e1fae7b94acc23d946","quote":"7° \"coördinatiedagboek\" : document of geheel van documenten waarvan de inhoud beantwoordt aan de bijlage"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-9d7c36e1fae7b94acc23d946","quote":"I, deel B, en dat door de coördinator wordt bijgehouden en dat de gegevens en bemerkingen vermeldt"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-9d7c36e1fae7b94acc23d946","quote":"8° \"postinterventiedossier\" : dossier waarvan de inhoud beantwoordt aan de bijlage I, deel C, en dat de voor de"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-9d7c36e1fae7b94acc23d946","quote":"veiligheid en de gezondheid nuttige elementen bevat waarmee bij eventuele latere werkzaamheden moet worden"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-9d7c36e1fae7b94acc23d946","quote":"9° \"coördinatiestructuur\" : orgaan waarvan de samenstelling beantwoordt aan de bijlage I, deel D, en dat"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-88ce35842f9d6692666c258e","quote":"b) de wederzijdse inwerking van activiteiten van de diverse tussenkomende partijen die tegelijkertijd op de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-9d7c36e1fae7b94acc23d946","quote":"b) te zorgen voor een efficiënt overleg tussen de tussenkomende partijen omtrent de toepassing van de"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-9d7c36e1fae7b94acc23d946","quote":"<KB 2005-01-19/31, art. 2, 004; Inwerkingtreding :"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-93ef710549dbb421bd71f71e","quote":"27-01-2005>"}],"actor":{"text":"No actor: art. 3, 6° to 9° are definitions used throughout the decree. The operative articles determine who must draw up, keep, adapt or hand over each instrument and when it is required; the coordination journal definition itself names the coordinator as its keeper.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Defines four coordination instruments: (6°) the safety and health plan, a document or set of documents whose content meets annex I part A and which contains the prevention measures determined on the basis of risk analyses to prevent the risks to which workers may be exposed as a result of a) the nature of the structure, b) the interaction of activities of parties present simultaneously, c) the succession of activities of parties where an intervention leaves risks for later parties, d) the interaction with installations or other activities on or near the site, and e) possible later works on the structure; (7°) the coordination journal, a document or set of documents meeting annex I part B, kept by the coordinator, recording data and remarks on the coordination and events on the site; (8°) the post-intervention file, meeting annex I part C, containing the safety and health elements to be taken into account in possible later works, adapted to the characteristics of the structure; (9°) the coordination structure, a body whose composition meets annex I part D and which contributes to organising safety and health coordination on the site, in particular by a) simplifying information, consultation and communication between the parties, b) ensuring efficient consultation on applying the prevention measures, c) settling any dispute or ambiguity about compliance with the prevention measures on the site and d) giving advice on safety and health.","evidenceIds":["e1","e8","e2","e3","e4","e5","e6","e7","e9"]},"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passage p-9d7c36e1fae7b94acc23d946; context passage p-88ce35842f9d6692666c258e (6°, a to d). Definitions 1° to 4° (law, intervening party, design and realisation coordinators) are in the assigned passage p-4f77171c3a75f2a18bd8f873 and are not restated.","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","For Flie: these are the names Flie should use if it stores coordination documents per site (plan, journal extract, post-intervention file). Flie keeps them as company documents, not as the coordinator's official instrument.","Whether a given site must have each instrument is not stated by these definitions: for example art. 29 provides a written agreement instead of a plan on certain art. 26 § 3 sites, a coordination structure is required only where art. 37 applies, and the design coordinator's journal is 'eventuele' (art. 4sexies, 7°). Those articles are recorded separately and were not restated here.","LR5 improvement 2026-12-12: after two blind reviews (run-lr5-opus-w3-075e-a and -b), the imperative action and the actor list ('all parties ... use the instruments') were replaced by the definitions themselves, since art. 3, 6° to 9° impose no duty; the risk list of 6° and the tasks of the coordination structure (9°, a to d, now worded closer to the text) moved from conditions into the definition content.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e10","e11"],"note":"Start Justel shows for the wording of art. 3 given by the royal decree of 19 January 2005. In the archived copy the marker is split over two passages, so both are cited. The archived copy of the royal decree of 25 January 2001 runs to 14 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-defe0d2e-0040-4152-9d5f-1f15b27f515a

- inputSha256: `5894756d392e7da68b59e937f6135ccd3a763e34ddd728ad865fec4da8a3c916`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-812995b097f33e6cce53d502 (context), royal-decree-2001-01-25/p-dd0c419931ba278b48d23e00 (cited), royal-decree-2001-01-25/p-88f22802df89078f9b211037 (cited), royal-decree-2001-01-25/p-eb91722476b6047e1b55d175 (context), royal-decree-2001-01-25/p-c3677a48c5e8bf95089ed9bc (cited), royal-decree-2001-01-25/p-2d8d65b4f6f5ff751cf52588 (cited), royal-decree-2001-01-25/p-283b4c50158b9588e1124213 (cited), royal-decree-2001-01-25/p-03ac2b16bda7c29c69602a4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-defe0d2e-0040-4152-9d5f-1f15b27f515a","kind":"threshold","title":"Royal decree of 25 January 2001 art. 26 §§ 2-3 and arts. 27-29: on coordinator sites a safety and health plan is also required when the presumed duration exceeds 30 working days with more than 20 workers at the same time at some moment, or the presumed volume exceeds 500 man-days (related works under a continuous or bundled assignment count as one site); other coordinator sites need a simplified plan (section III) or a written agreement between the parties (section II)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-dd0c419931ba278b48d23e00","quote":"1° hetzij, de vermoedelijke duur van de werkzaamheden langer is dan dertig werkdagen en waar op één of meer"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-dd0c419931ba278b48d23e00","quote":"ogenblikken meer dan twintig werknemers tegelijkertijd aan het werk zijn;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-dd0c419931ba278b48d23e00","quote":"2° hetzij, het vermoedelijke werkvolume groter is dan 500 mandagen.)"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-dd0c419931ba278b48d23e00","quote":"continue opdracht of van een pakket opdrachten zonder onderling verband, wordt het geheel van de werken die"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-dd0c419931ba278b48d23e00","quote":"een onderling verband hebben, als een afzonderlijke tijdelijke of mobiele bouwplaats beschouwd."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-88f22802df89078f9b211037","quote":"van een veiligheids- en gezondheidsplan of een schriftelijke overeenkomst verplicht overeenkomstig de"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-88f22802df89078f9b211037","quote":"bepalingen van artikel 27, § 2, respectievelijk artikel 29.)"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-c3677a48c5e8bf95089ed9bc","quote":"III van toepassing zijn, wordt gebruik gemaakt van een vereenvoudigd veiligheids- en gezondheidsplan waarvan"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-2d8d65b4f6f5ff751cf52588","quote":"toepassing zijn, wordt gebruik gemaakt van een vereenvoudigd veiligheids- en gezondheidsplan waarvan de"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-283b4c50158b9588e1124213","quote":"bouwplaatsen bedoeld in artikel 26, § 3, en waarop de bepalingen van de afdeling II van toepassing zijn, sluiten de"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-283b4c50158b9588e1124213","quote":"tussenkomende partijen, op voorstel van de coördinator die het eerst tussenkomt, een schriftelijke"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-dd0c419931ba278b48d23e00","quote":"verwezenlijking moet worden aangesteld, is het opstellen en het bijhouden van een veiligheids- en"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-dd0c419931ba278b48d23e00","quote":"Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"Parties responsible for the safety and health plan on a temporary or mobile site for which a coordinator must be appointed.","evidenceIds":["e12"]},"action":{"text":"Draw up and keep a safety and health plan where the presumed duration of the works exceeds thirty working days with more than twenty workers working at the same time at one or more moments, or where the presumed volume exceeds 500 man-days.","evidenceIds":["e12","e1","e2","e3"]},"conditions":[{"text":"For sites under a continuous assignment or a package of unrelated assignments, the set of related works is treated as a separate site for this size test.","evidenceIds":["e4","e5"]},{"text":"On other coordinator sites a safety and health plan or a written agreement is required: a simplified plan (annex I part A section II) for section III sites, a written agreement under art. 29 for section II sites, concluded by the intervening parties on the proposal of the coordinator who intervenes first; section II sites meeting § 1 or § 2 also use the simplified plan (art. 28).","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"quantities":[{"text":"More than 30 working days and more than 20 workers simultaneously, or more than 500 man-days.","evidenceIds":["e1","e2","e3"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passages p-dd0c419931ba278b48d23e00 (art. 26 § 2) and p-88f22802df89078f9b211037 (art. 26 § 3); context passages p-c3677a48c5e8bf95089ed9bc (art. 27 § 2) and p-2d8d65b4f6f5ff751cf52588 (art. 28).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","The same size test drives the prior notice of art. 45, 2°. lk-9b7519fb-0ca3-4803-9a2d-834b0406800b cites art. 26 § 2 only in a cross-check limitation of a parliamentary-document proposition; this is the first proposition on the article itself.","For Flie: planned crew size and planned man-days from work orders could give the office an indication against these thresholds; the presumed figures are the company's estimate, and Flie must present any indication as such.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e13"],"note":"Start Justel shows for the present wording of the rules on when a safety and health plan is required (royal decree of 19 January 2005). The later change of 1 July 2013 in art. 29 concerns the contracting-authority rule, recorded separately. The archived copy of the royal decree of 25 January 2001 runs to 14 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a

- inputSha256: `76b262ac87ac82aed07ac7ad9b39831fc971a26a66f1847129873421b49edcfc`
- dependencyDigests: `{"lk-eaed5143-e23d-4a30-8b76-016ae9e6b671": "70f0b50024fbac1ee38f112ab307f67f6fdf1f5a48790d644050071e8a420070"}`
- passages: royal-decree-38-1967/p-d301edbd4b275159c069ac56 (context), royal-decree-38-1967/p-e2fba2723173ccba9091b246 (cited), royal-decree-38-1967/p-4c6c87b18309417acc0e3a2c (context), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context), royal-decree-38-1967/p-c287c94742d6a704410f9234 (cited), royal-decree-38-1967/p-1021c54531de4522bf34e157 (context), royal-decree-38-1967/p-ea1fb4337703c7a8a84c0742 (context), royal-decree-38-1967/p-ab88a441f6e72d3673616af4 (cited), royal-decree-38-1967/p-79e03f34c9e05ef215393aee (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (context), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (cited), programme-act-2023-12-22/p-fd19196207bd85e22342d353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a","kind":"financial","title":"Royal decree no. 38 art. 17bis § 1ter (in force 1 July 2024): a company that performs art. 30bis construction works and does not, or not correctly, register its working partners in the KBO within the art. 23bis/1 time limits incurs an administrative fine of EUR 500 to 4,000 per established infringement, for which each director or manager who did not (correctly) carry out the formalities is jointly and severally liable","jurisdiction":"BE","regulatoryIds":["REG-96ac678f-1845-4ae9-9916-89baa3ad985f"],"evidence":[{"id":"e1","sourceId":"royal-decree-38-1967","passageId":"p-e2fba2723173ccba9091b246","quote":"§ 1ter. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de"},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-e2fba2723173ccba9091b246","quote":"vennootschap die de formaliteiten betreffende de werkend vennoot voorzien in artikel 23bis/1 niet of niet correct"},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-e2fba2723173ccba9091b246","quote":"heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een"},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-e2fba2723173ccba9091b246","quote":"bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon"},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-e2fba2723173ccba9091b246","quote":"Zijn hoofdelijk gehouden tot de betaling van die administratieve geldboete, elke bestuurder of zaakvoerder van"},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-e2fba2723173ccba9091b246","quote":"de vennootschap die de formaliteiten betreffende de werkend vennoot, waarvan sprake in het eerste lid, niet of"},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-ab88a441f6e72d3673616af4","quote":"Belgische belasting der niet-inwoners die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet"},{"id":"e9","sourceId":"programme-act-2023-12-22","passageId":"p-5294aead765ac16d3fcd1313","quote":"De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1"}],"actor":{"text":"A company within art. 23bis/1 of royal decree no. 38 (subject to Belgian corporate tax or non-resident tax and performing works within art. 30bis, § 1, 1°, a) of the Act of 27 June 1969) that did not, or not correctly, complete the working-partner formalities of that article within its time limits; jointly and severally, each of its directors or managers who did not, or not correctly, carry out those formalities.","evidenceIds":["e2","e3","e8","e5","e6"]},"action":{"text":"Incurs an administrative fine of EUR 500 to 4,000 per established infringement; each director or manager of the company who did not (correctly) carry out the working-partner formalities is jointly and severally liable for paying it.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"The infringement is established by a competent official of the RSVZ (National Institute for the Social Security of the Self-employed) or by a person referred to in art. 23bis.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Paragraph inserted by the Programme Act of 22 December 2023, art. 66, in force 1 July 2024 (Justel note).","evidenceIds":["e7"]},{"text":"Transitional: for working partners already active on 1 July 2024 or starting in that semester, art. 78 § 1 of the Programme Act set the time limit at the end of the semester of entry into force (recorded in lk-44b538b8-f7ee-4d5f-8d4d-6da301ee38c1), so the fine concerns a failure to meet that limit for them.","evidenceIds":["e9"]}],"quantities":[{"text":"EUR 500 minimum and EUR 4,000 maximum per established infringement; the paragraph has no indexation clause (unlike § 1quinquies).","evidenceIds":["e1"]}],"limitations":["Source: royal decree no. 38 (royal-decree-38-1967), Justel consolidation with amendments published up to 1 June 2026 (copy dated 9 June 2026), art. 17bis as amended by the Programme Act of 22 December 2023, art. 66; the enacted amending article is also archived (programme-act-2023-12-22 p-094699b71f8780533071e873, same wording). Later amendments after 1 June 2026 were not verified.","Scope: only companies within art. 23bis/1 (corporate or non-resident tax, art. 30bis § 1, 1°, a) construction works). Negative scenario: a self-employed sole trader has no working partners; for helpers the separate fine of § 1quater applies (lk-38b625cf-1e6e-4292-9345-5716467c54a1), without directors' liability. The duty itself is stated in lk-eaed5143-e23d-4a30-8b76-016ae9e6b671. Whether an infringement exists depends on facts Flie cannot verify.","Linked rules recorded separately: reduction below the minimum for mitigating circumstances (art. 17bis § 2; lk-ac994167-27c1-4535-bf45-ce95bb4e8173) and the repeat fine of EUR 1,000 to 8,000 (art. 17bis § 2/1; lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5). For a § 1ter fine the competent social insurance fund is the one the company is (or was last) affiliated with under art. 89 § 1 of the Act of 30 December 1992 (art. 17ter, p-c86bfa37bb258569bb146e84).","This is an administrative fine imposed by the RSVZ official referred to in art. 17ter, not a criminal fine; the twelve-month limit for notifying a possible fine runs from the establishment of the infringement (art. 17ter, recorded in lk-3f7d26fc-e47c-41cb-82ef-45180635a8fd). Under art. 17bis § 2 the official may also grant full or partial suspension of payment (uitstel) if no other administrative fine was imposed in the previous five years; that rule is not stated as a separate record. Unpaid fines count as social debts for the RSVZ withholding (art. 15/1, § 1, 5°).","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w15-7785-imp): successor created by splitting lk-9516ac11-7b2f-41dc-9cc9-7f09a7244e6b (company fine of § 1ter with the directors' joint liability), after the blind Opus initial review run-lr5-opus-w15-7785-a (SPLIT); it also supersedes the bill-based lk-a4c3b6d1-3dfa-4286-a019-26a11aa59431. The consolidated royal decree no. 38 now leads and the in-force date 1 July 2024 is stated."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9516ac11-7b2f-41dc-9cc9-7f09a7244e6b","evidenceIds":["e1","e5"],"note":"Atomic successor for the company fine of art. 17bis § 1ter and the directors' joint liability, from the consolidated royal decree no. 38."},{"type":"SUPERSEDES","target":"lk-a4c3b6d1-3dfa-4286-a019-26a11aa59431","evidenceIds":["e1","e7"],"note":"The bill text (DOC 55 3697/016) recorded in the target was enacted unchanged as art. 17bis § 1ter by the Programme Act of 22 December 2023, art. 66, in force 1 July 2024; this record states the binding text."},{"type":"DEPENDS_ON","target":"lk-eaed5143-e23d-4a30-8b76-016ae9e6b671","evidenceIds":["e2","e3"],"note":"The fine sanctions not, or not correctly, completing the working-partner formalities of art. 23bis/1 within its time limits, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e7"],"note":"The quoted wording of royal decree no. 38 of 27 July 1967 is in force from 1 July 2024 (Act of 22 December 2023, art. 66). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### public-procurement-award-royal-decree-2017-04-18 p-fcf5b45a82d29e2e529e5cdc (context by lk-dd3dc444-744b-493e-bb82-4221acdd1193, lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Art. 35. De aanbestedende overheid onderwerpt de ingediende offertes aan een prijs-of kostenonderzoek. Daartoe kan de aanbestedende overheid, overeenkomstig artikel 84, tweede lid, van de wet, de inschrijvers verzoeken alle nodige inlichtingen te verstrekken.
```

### public-procurement-award-royal-decree-2017-04-18 p-192d808ca745b0c4706b5b08 (cited by lk-dd3dc444-744b-493e-bb82-4221acdd1193, lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Art. 36. § 1. Indien uit het prijs- of kostenonderzoek overeenkomstig artikel 35 blijkt dat er prijzen of kosten worden aangeboden die abnormaal laag of hoog lijken, voert de aanbestedende overheid een bevraging van deze laatste uit. Wanneer gebruik wordt gemaakt van de mededingingsprocedure met onderhandeling, de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking en de onderhandelingsprocedure zonder voorafgaande bekendmaking, wordt de bevraging uitgevoerd op de laatst ingediende offertes. Dit belet niet dat de aanbestedende overheid deze bevraging reeds kan verrichten in een vroeger stadium van de procedure.
§ 2. Bij de prijzen- of kostenbevraging verzoekt de aanbestedende overheid de inschrijver om de nodige schriftelijke verantwoording over de samenstelling van de abnormaal geachte prijs of kost te verstrekken binnen een termijn van twaalf dagen, tenzij de uitnodiging een langere termijn bepaalt. Wanneer echter gebruik wordt gemaakt van de onderhandelingsprocedure zonder voorafgaande bekendmaking, kan de aanbestedende overheid, mits uitdrukkelijk gemotiveerde bepaling in de opdrachtdocumenten, in een kortere termijn voorzien.
De inschrijver draagt de bewijslast van de verzending van de verantwoording.
De verantwoording houdt met name verband met :
1° de doelmatigheid van het bouwproces, van het productieproces van de producten of van de dienstverlening;
2° de gekozen technische oplossingen of de uitzonderlijk gunstige omstandigheden waarvan de inschrijver kan profiteren bij de uitvoering van de werken, de levering van de producten of het verlenen van de diensten;
3° de originaliteit van de door de inschrijver aangeboden werken, producten of diensten;
4° de eventuele ontvangst van rechtmatig toegekende overheidssteun door de inschrijver.
In het kader van de in het eerste lid bedoelde prijzen- of kostenbevraging verzoekt de aanbestedende overheid de inschrijver om de schriftelijke verantwoordingen over te maken inzake de eerbiediging van de verplichtingen bedoeld in artikel 7, eerste lid, van de wet, die van toepassing zijn in de domeinen van het sociaal, arbeids- en milieurecht, met inbegrip van de verplichtingen die van toepassing zijn op het vlak van welzijn, lonen en sociale zekerheid.
De aanbestedende overheid is er echter niet toe gehouden om verantwoordingen te vragen voor prijzen voor verwaarloosbare posten.
Zo nodig ondervraagt de aanbestedende overheid de inschrijver opnieuw. Dit gebeurt schriftelijk. In dit geval kan de termijn van twaalf dagen worden ingekort.
§ 3. De aanbestedende overheid beoordeelt de ontvangen verantwoordingen en :
1° stelt ofwel vast dat het bedrag van een of meer niet-verwaarloosbare posten een abnormaal karakter vertoont en weert de offerte omwille van de substantiële onregelmatigheid waarmee deze behept is;
2° ofwel, stelt vast dat het totale offertebedrag een abnormaal karakter vertoont en weert de offerte omwille van de substantiële onregelmatigheid waarmee deze behept is;
3° ofwel, motiveert in de gunningsbeslissing dat het totale offertebedrag geen abnormaal karakter vertoont.
De aanbestedende overheid wijst de offerte eveneens af wanneer zij heeft vastgesteld dat het totale offertebedrag abnormaal laag is omdat de offerte niet voldoet aan de in artikel 7, eerste lid, van de wet, bedoelde verplichtingen op het gebied van het milieu-, sociaal- of arbeidsrecht omwille van de substantiële onregelmatigheid waarmee deze behept is. Wanneer de offerte niet voldoet aan de verplichtingen op het gebied van het federaal sociaal- of het arbeidsrecht, deelt de aanbestedende overheid dit mee overeenkomstig paragraaf 5, tweede lid.
In het kader van beoordeling kan de aanbestedende overheid ook rekening houden met inlichtingen die niet afkomstig zijn van de inschrijver. Deze gegevens worden voorgelegd aan de inschrijver teneinde hem de kans te geven hierop te reageren.
Wanneer een aanbestedende overheid vaststelt dat een offerte abnormaal laag lijkt ten gevolge van door de inschrijver verkregen overheidssteun, kan de offerte alleen op die grond worden afgewezen na overleg met de inschrijver en deze niet binnen een door de aanbestedende overheid gestelde toereikende termijn kan aantonen dat de betrokken steun verenigbaar is met de interne markt, in de zin van artikel 107 van het Verdrag betreffende de Werking van de Europese Unie. Wanneer de aanbestedende overheid in een dergelijke situatie een offerte afwijst, deelt zij dit mee overeenkomstig paragraaf 5, derde lid. Onderhavig lid is enkel van toepassing voor de opdrachten waarvan het geraamd bedrag gelijk is aan of hoger dan de drempels voor de Europese bekendmaking.
§ 4. Als bij een opdracht voor werken of voor een opdracht voor diensten in een fraudegevoelige sector, geplaatst bij openbare of niet-openbare procedure de economisch meest voordelige offerte enkel geëvalueerd wordt op basis van de prijs, en voor zover minstens vier offertes in aanmerking genomen werden overeenkomstig de derde en vierde leden, voert de aanbestedende overheid een prijzen- of kostenbevraging uit overeenkomstig de paragrafen 2 en 3, voor elke offerte waarvan het totale offertebedrag minstens vijftien procent onder het gemiddelde bedrag van de door de inschrijvers ingediende offertes ligt. Hetzelfde geldt voor de opdrachten voor werken en voor de opdrachten voor diensten in een fraudegevoelige sector, geplaatst bij openbare of niet-openbare procedure wanneer de economisch meest voordelige offerte geëvalueerd wordt op basis van de beste prijs-kwaliteitsverhouding waarbij het prijscriterium ten minste vijftig procent uitmaakt van het totaal gewicht van de gunningscriteria. In dit laatste geval kan de aanbestedende overheid echter in de opdrachtdocumenten een hoger percentage voorzien dan vijftien procent.
Het gemiddelde van de bedragen wordt als volgt berekend :
```

### public-procurement-award-royal-decree-2017-04-18 p-552e2b0f3068709d0ce9e77e (cited by lk-dd3dc444-744b-493e-bb82-4221acdd1193, lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
1° indien het aantal offertes gelijk is aan of groter dan zeven, door zowel de laagste offerte uit te sluiten als de hoogste offertes die samen een vierde van het aantal ingediende offertes vormen. Indien dit aantal niet deelbaar is door vier, wordt het vierde naar de hogere eenheid afgerond;
2° indien het aantal offertes lager ligt dan zeven, door de laagste en de hoogste offerte uit te sluiten.
De berekening van het gemiddelde van de bedragen is gebaseerd op alle offertes van de geselecteerde inschrijvers. Wat de openbare procedure betreft mag deze berekening eveneens gebeuren op basis van de offertes van de voorlopig geselecteerde inschrijvers overeenkomstig artikel 75.
In het kader van deze berekening kan de aanbestedende overheid echter beslissen om geen rekening te houden met de manifest onregelmatige offertes.
De opdrachtdocumenten kunnen deze paragraaf toepasselijk maken voor opdrachten voor leveringen of opdrachten voor andere diensten dan deze bedoeld in artikel 2, 13°, geplaatst bij openbare of niet-openbare procedure en waarbij de economisch meest voordelige offerte enkel geëvalueerd wordt op basis van de prijs.
§ 5. Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd op basis van een abnormale prijs dan wel kost, deelt de aanbestedende overheid dat onverwijld mee aan de Auditeur-generaal van de Belgische Mededingingsautoriteit. Deze mededeling bevat minstens de volgende inlichtingen : de identificatiegegevens van de betreffende inschrijvers, het voorwerp van de opdracht, alsook de abnormaal hoge of lage prijs dan wel kost.
Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd omwille van de vaststelling dat deze abnormaal laag is omdat zij niet voldoet aan de in artikel 7, eerste lid, van de wet, bedoelde verplichtingen op het gebied van het federaal sociaal- of het arbeidsrecht, deelt de aanbestedende overheid dit onverwijld mee aan de Sociale inlichtingen- en opsporingsdienst, met opgave van de in het eerste lid bedoelde inlichtingen.
Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd omwille van de vaststelling dat deze abnormaal laag is ingevolge niet met de interne markt verenigbare overheidssteun, stelt de aanbestedende overheid de Europese Commissie daarvan onverwijld in kennis. Een kopij van deze kennisgeving wordt eveneens onverwijld doorgestuurd naar het in artikel 163, § 2, van de wet, bedoelde aanspreekpunt.
Wanneer een offerte in het kader van een overheidsopdracht voor werken wordt geweerd op basis van een abnormaal lage prijs dan wel kost, wordt ook de Commissie voor de erkenning van aannemers onverwijld daarvan op de hoogte gebracht.
§ 6. Behoudens andersluidende bepaling in de opdrachtdocumenten is het onderhavige artikel niet toepasselijk op de mededingingsprocedure met onderhandeling, noch op de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, noch op de onderhandelingsprocedure zonder voorafgaande bekendmaking, voor zover het een opdracht voor leveringen of diensten betreft waarvan de geraamde waarde lager is dan de drempels voor de Europese bekendmaking dan wel een opdracht voor werken waarvan de geraamde waarde lager is dan 500.000 euro.
```

### public-procurement-award-royal-decree-2017-04-18 p-d960735d9bbfe41437723566 (context by lk-dd3dc444-744b-493e-bb82-4221acdd1193, lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Art. 37. De aanbestedende overheid kan personen aanwijzen voor het uitvoeren van alle verificaties van de boekhoudkundige stukken en alle onderzoeken ter plaatse, teneinde de juistheid na te gaan van de gegevens verstrekt in het kader van het in de artikelen 35 of 36 bedoelde onderzoek of bevraging.
De aanbestedende overheid mag de aldus ingewonnen inlichtingen voor andere doeleinden gebruiken dan voor het onderzoek van de prijzen of kosten in de loop van de betrokken plaatsingsprocedure. Zij mag deze inlichtingen zo nodig ook gebruiken tijdens de uitvoeringsfase van de betrokken opdracht.
HOOFDSTUK 6. - Het Uniform Europees Aanbestedingsdocument (UEA) en de impliciete verklaring op erewoord
```

### flemish-lez-annex-gazette-2017-05-09 p-d5df7cfde36ec3a8cf85bbea (context by lk-dd3dc444-744b-493e-bb82-4221acdd1193)

```text
pourcent des critères d’attribution.
L’extension de l’obligation précitée cadre dans le contexte de la lutte De uitbreiding van de voormelde verplichting kadert in de context
contre le dumping social. En effet, il est souvent constaté que le facteur van de strijd tegen de sociale dumping. Er wordt immers vaak
« salaire » constitue une part non négligeable du prix dans les secteurs vastgesteld dat de factor “loon” een niet onbelangrijk onderdeel
à forte intensité de main-d’œuvre. A toutes fins utiles, il est rappelé que voorstelt in arbeidsintensieve sectoren. Voor zover nuttig, wordt
le dumping social se produit essentiellement dans les secteurs à forte herinnerd aan het feit dat de sociale dumping zich vooral voordoet in
intensité de main-d’œuvre où règne une concurrence forte au niveau de arbeidsintensieve sectoren, waar een sterke prijsconcurrentie heerst
des prix ainsi que des abus par rapport aux règles européennes de en waar misbruiken heersen ten opzichte van de Europese detache-
détachement (travailleurs étrangers payés à des salaires ne respectant ringsregels (buitenlandse arbeiders met lonen die de Belgische mini-
pas le exigences minimales belges, ...). male vereisten niet eerbiedigen, ...).
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55357
Lorsque l’offre économiquement la plus avantageuse est évaluée sur Wanneer de economisch meest voordelige offerte enkel geëvalueerd
la base du seul prix, le pourcentage à prendre en compte pour wordt op basis van de prijs, blijft het percentage dat in aanmerking
déterminer si le prix est anormalement bas, reste fixé à quinze pourcent. wordt genomen om uit te maken of een prijs abnormaal laag is, bepaald
Lorsque la pondération du prix représente au moins cinquante op vijftien procent. Ook wanneer het gewicht van de prijs minstens
pourcent des critères d’attribution, ce pourcentage est également fixé à vijftig procent van de gunningscriteria uitmaakt, wordt dit percentage
quinze pourcent, mais le pouvoir adjudicateur peut y déroger dans les vastgelegd op vijftien procent, maar de aanbestedende overheid kan
documents du marché et ainsi prévoir un pourcentage plus élevé. Le hiervan afwijken in de opdrachtdocumenten en aldus een hoger
pouvoir adjudicateur dispose ainsi de la possibilité de fixer le percentage voorzien. De aanbestedende overheid beschikt aldus over
pourcentage en fonction de la nature et des caractéristiques du marché. de mogelijkheid om het percentage te bepalen in functie van de aard en
```

### flemish-lez-annex-gazette-2017-05-09 p-195f67827401392c3462faf6 (cited by lk-dd3dc444-744b-493e-bb82-4221acdd1193)

```text
A titre d’exemple, quelques lignes directrices peuvent être formulées. de karakteristieken van de opdracht. Toch kunnen, bij wijze van
Un pourcentage légèrement plus élevé ne sera indiqué que lorsque le voorbeeld, een aantal richtsnoeren worden aangereikt. Zo zal in
poids du critère « prix » est très important par rapport aux autres principe slechts een licht verhoogd percentage nodig zijn wanneer het
critères (par exemple 90 % pour le critère du prix). Par contre, lorsque gewicht van het prijscriterium sterk doorweegt ten opzichte van de
le critère « prix » se rapproche de 50 %, le pourcentage à prendre en andere criteria (bijvoorbeeld 90 % voor het prijscriterium). Wanneer het
compte pourrait être significativement plus élevé. Même s’ils ne sont criterium prijs aanleunt bij de 50 %, zou het percentage dat in
pas interdits, en règle générale, les pourcentages supérieurs à 30 % sont aanmerking wordt genomen aanzienlijk hoger kunnen liggen. Zelfs al
moins recommandés. Il est bien évident que la fixation du pourcentage worden percentages hoger dan 30 % niet verboden, deze zullen
approprié dépend de la nature et des caractéristiques du marché et est doorgaans genomen minder aangewezen zijn. Vanzelfsprekend hangt
ainsi laissé à l’appréciation du pouvoir adjudicateur. de bepaling van het gepast percentage af van de aard en karakteristie-
ken van de opdracht. Zodoende wordt de bepaling van het gepast
percentage overgelaten aan de keuze van de aanbestedende overheid.
Une clarification est apportée à propos des offres qu’il convient de Tevens wordt een verduidelijking gegeven wat betreft de offertes die
prendre en considération pour le calcul de la moyenne des montants in aanmerking dienen genomen te worden voor de berekening van het
des offres déposées. Il est précisé que le calcul de la moyenne se fonde gemiddelde bedrag van de ingediende offertes. De berekening van het
sur les offres des soumissionnaires sélectionnés. Toutefois, en procédure gemiddelde is gebaseerd op de offertes van de geselecteerde inschrij-
ouverte, le calcul s’effectue sur la base des offres des soumissionnaires vers. Niettemin gebeurt de berekening, in de openbare procedure, op
provisoirement sélectionnés. Pour de plus amples informations à ce basis van de offertes van de voorlopig geselecteerde inschrijvers. Voor
sujet il est renvoyé au commentaire relatif à l’article 75. nadere toelichting hieromtrent wordt verwezen naar de commentaar bij
```

### flemish-lez-annex-gazette-2017-05-09 p-8f574f1e9cee4ec3c57628bd (context by lk-dd3dc444-744b-493e-bb82-4221acdd1193, lk-f033175d-d7de-4e27-8a62-b99ccf2b066a)

```text
artikel 75.
Enfin, il convient d’insister sur le fait qu’il est possible pour le Tenslotte past het aan te dringen op het feit dat het mogelijk is voor
pouvoir adjudicateur de ne pas tenir compte des offres manifestement de aanbestedende overheid om geen rekening te houden met manifest
irrégulières. onregelmatige offertes.
Quant au paragraphe 5, il reprend partiellement le paragraphe 3 de Paragraaf 5 neemt paragraaf 3 van artikel 99 van koninklijk besluit
l’article 99 de l’arrêté royal du 15 juillet 2011. Le paragraphe 5 précité van 15 juli 2011 gedeeltelijk over. De voormelde paragraaf bepaalt dat
prévoit que l’Autorité belge de Concurrence, la Commission d’agréa- de Belgische Mededingingsautoriteit, de Commissie voor de erkenning
tion des entrepreneurs, le Service d’information et de recherche sociale van aannemers, de Sociale Inlichtingen- en Opsporingsdienst van de
du Service Public Fédéral Emploi, la Commission européenne et le Federale Overheidsdienst Werkgelegenheid, de Europese Commissie
point de contact sont informés de l’écartement de l’offre sur la base d’un en het aanspreekpunt worden ingelicht van de wering van de offerte op
prix ou d’un coût anormalement bas ou de la constatation d’un prix ou basis van een abnormaal lage prijs of kost. Sommige van de hierboven
d’un coût anormalement élevé. Certaines des institutions susmention- bedoelde instellingen moeten ook worden ingelicht in geval van wering
nées doivent également être informées en cas de rejet en raison d’un omwille van een abnormaal hoge prijs of kost. Het is de bedoeling dat
prix ou d’un coût anormalement élevés. Le but pour les autorités de aangewezen overheden de problemen waarmee bepaalde activitei-
désignées est de connaître les problèmes auxquels certains secteurs tensectoren worden geconfronteerd zouden kennen en verhelpen. Niet
d’activités sont confrontés et ainsi d’y remédier. Toutes les autorités alle voormelde overheden worden systematisch gecontacteerd. Dat is
précitées ne seront pas systématiquement contactées. Ce n’est le cas que slechts het geval voor de Belgische Mededingingsautoriteit en, voor de
pour l’Autorité belge de la Concurrence et, en ce qui concerne les opdrachten voor werken, voor de Commissie voor de erkenning van
marchés de travaux, la Commission d’Agréation des entrepreneurs aannemers (voor zover het een wering wegens abnormaal lage prijs of
(pour autant qu’il s’agisse d’un rejet dû à un prix ou un coût kost betreft). De hoger vermelde Sociale inlichtingen –en opsporings-
```

### public-procurement-award-royal-decree-2017-04-18 p-bd5f373e33eabc4f9caef8d0 (context by lk-dd3dc444-744b-493e-bb82-4221acdd1193, lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Art. 132.Voor de overheidsopdrachten die onder het toepassingsveld van titel 2 van de wet vallen, [1 treedt artikel 14, § 1, eerste lid, van de wet]1 in werking op een van de volgende data voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf de desbetreffende datum wordt uitgenodigd tot het indienen van een offerte :
1° 30 juni 2017, wanneer deze bepalingen worden toegepast door aankoopcentrales;
2° 30 juni 2017 voor de opdrachten waarbij gebruik wordt gemaakt van dynamische aankoopsystemen, elektronische veilingen of elektronische catalogi;
3° 18 oktober 2018 voor de opdrachten, andere dan onder 1° of 2°, waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking;
4° 1 januari 2020 voor de opdrachten, andere dan onder 1° of 2°, waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking.
[1 Voor de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen, treedt artikel 73, § 2, van de wet in werking op 18 april 2018 voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte.]1
----------
(1)<KB 2018-04-15/01, art. 44, 003; Inwerkingtreding : 18-04-2018>
```

### public-procurement-award-royal-decree-2017-04-18 p-9f3d2d98d91bc5050790b0f1 (cited by lk-dd3dc444-744b-493e-bb82-4221acdd1193, lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Art. 133. Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017.
```

### public-procurement-award-royal-decree-2017-04-18 p-044948be79411f54376923de (context by lk-dd3dc444-744b-493e-bb82-4221acdd1193, lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Artikel 126 treedt in werking op 1 mei 2018.
Slotbepaling
```

### flemish-lez-annex-gazette-2017-05-09 p-c95a240340a5f2d86dc9650c (cited by lk-f033175d-d7de-4e27-8a62-b99ccf2b066a)

```text
anormalement bas). Le Service d’information et de recherche sociale ne dienst van zijn kant moet slechts gecontacteerd worden wanneer de
doit être contacté que lorsque l’offre est écartée sur base de la offerte wordt geweerd omwille van de vaststelling dat deze abnormaal
constatation qu’elle est anormalement basse suite au non-respect des laag is omdat zij niet voldoet aan de verplichtingen op het vlak van het
obligations en matière de droit social et du travail fédéral. L’approche federaal sociaal- of arbeidsrecht. De aanpak is gelijkaardig wat de
est similaire en ce qui concerne le rejet sur base de la constatation de wering betreft omwille van vaststelling van abnormaal lage offerteprij-
prix de l’offre anormalement bas suite au non-respect des règles du zen ingevolge de niet-eerbiediging van de interne marktregels inzake
marché intérieur concernant les aides d’état. overheidssteun.
Le paragraphe 6 précise que l’article 36 n’est applicable ni à la Paragraaf 6 bepaalt dat artikel 36 niet toepasselijk is op de
procédure concurrentielle avec négociation, ni à la procédure négociée mededingingsprocedure met onderhandeling, noch op de vereenvou-
directe avec publication préalable, ni à la procédure négociée sans digde onderhandelingsprocedure met voorafgaande bekendmaking,
publication préalable pour autant qu’il s’agisse d’un marché dont le noch op de onderhandelingsprocedure zonder voorafgaande bekend-
montant estimé est inférieur aux seuils européens pour les marchés de making, voor zover het om een opdracht gaat waarvan het geraamde
fournitures et de services et inférieur à 500.000 euros pour les marchés bedrag lager ligt dan de Europese drempels wat de opdrachten voor
de travaux. Il est toutefois possible d’y déroger par le biais d’une leveringen en diensten betreft en lager dan 500.000 euro wat de
disposition en ce sens dans les documents du marché. opdrachten voor werken betreft. Niettemin is het mogelijk om hiervan
af te wijken door het invoegen van een bepaling in die zin in de
opdrachtdocumenten.
Il est toutefois important de rappeler que bien que l’article 36 ne soit Het is niettemin belangrijk er aan te herinneren dat alhoewel
pas applicable aux procédures susmentionnées, il ne faut pas considé- artikel 36 niet van toepassing is op de hoger vermelde procedures, toch
rer qu’aucune règle n’existe en la matière. La problématique est niet dient geconcludeerd te worden dat er geen regels bestaan in dit
```

### flemish-lez-annex-gazette-2017-05-09 p-9e17d26807945dac8696752f (context by lk-f033175d-d7de-4e27-8a62-b99ccf2b066a)

```text
cependant abordée différemment. En effet, la présente disposition doit domein. De problematiek is echter op een andere manier aangepakt.
être lue en combinaison avec l’article 76 relatif à la régularité des offres. Onderhavige bepaling moet immers gelezen worden in combinatie met
Une marge de manœuvre est toutefois laissée au pouvoir adjudicateur artikel 76 betreffende de regelmatigheid van de offertes. De aanbested-
en cas d’irrégularité substantielle. Il peut au choix soit déclarer nulle ende overheid beschikt niettemin over een maneuvreerruimte in het
l’offre affectée d’une irrégularité substantielle, soit la faire régulariser. Il geval van een substantiële onregelmatigheid. Zij kan, naar keuze, ofwel
en va de même si l’offre est affectée de plusieurs irrégularités non de offerte die behept is met een substantiële onregelmatigheid nietig
substantielles lorsque celles-ci, du fait de leur cumul ou de leur verklaren, ofwel deze laten regulariseren. Hetzelfde geldt voor de
combinaison, sont de nature à avoir les effets visés au paragraphe 1er, offertes die behept zijn met meerdere niet-substantiële onregelmatighe-
alinéa 3 de l’article 76. den wanneer deze ingevolge de opeenstapeling of combinatie ervan,
van aard zijn een weerslag te hebben zoals bedoeld in de eerste
paragraaf, derde lid van artikel 76.
Enfin, il convient de rappeler que le paragraphe 6 n’est pas Tot slot moet erop worden gewezen dat de zesde paragraaf niet van
d’application aux marchés passés par le biais d’un dialogue compétitif toepassing is op de opdrachten die worden geplaatst door middel van
ou d’un partenariat d’innovation. een concurrentiegerichte dialoog of een innovatiepartnerschap.
55358 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
```

### public-procurement-award-royal-decree-2017-04-18 p-7e3b8c2acc112715b69d320d (context by lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Art. 3. Tenzij indien anders wordt vermeld in onderhavig besluit is elk bedrag vermeld in dit besluit een bedrag zonder belasting over de toegevoegde waarde.
Afdeling 4. - Toepassingsgebied
```

### public-procurement-award-royal-decree-2017-04-18 p-75eaaf94e46e3ca9e5eb684e (cited by lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Art. 4. § 1. Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen.
§ 2. De volgende artikelen zijn van toepassing op de overheidsopdrachten voor sociale en andere specifieke diensten opgesomd in bijlage III van de wet :
1° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 74, 128 en 129 wanneer de aanbestedende overheid beslist de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 1°, van de wet;
2° alleen de artikelen 6 tot 8, 10, 11, 18, § 2, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de onderhandelingsprocedure zonder voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 2°, van de wet;
3° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de procedure sui generis met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 4°, van de wet;
4° alle artikelen die van toepassing zijn op de gekozen plaatsingsprocedure of aankooptechniek wanneer de aanbestedende overheid beslist artikel 89, § 1, eerste lid, 3°, van de wet toe te passen.
De aanbestedende overheid kan andere bepalingen van dit besluit toepasselijk maken op de overheidsopdrachten inzake sociale en andere specifieke diensten. Daartoe vermeldt zij de bedoelde andere bepalingen in de opdrachtdocumenten.
§ 3. Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde.
§ 4. Alleen artikel 125, en de artikelen die door deze bepaling van toepassing worden verklaard, zijn van toepassing op de in artikel 28, § 1, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte.
```

### public-procurement-award-royal-decree-2017-04-18 p-bd3872d580ca33f148430de1 (context by lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Art. 5. Een niet-limitatieve lijst van publiekrechtelijke instellingen in de zin van artikel 2, 1°, c, van de wet is opgenomen in bijlage 1 van dit besluit.
HOOFDSTUK 2. - Raming van het bedrag van de opdracht
```

### public-procurement-act-2016 p-83af246847663cbd56876e01 (context by lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Art. 91. De Federale Staat, de gemeenschappen en de gewesten, alsook de door hen bepaalde aanbestedende overheden, kunnen de deelname aan hun respectieve plaatsingsprocedures voor overheidsopdrachten voor diensten die uitsluitend betrekking hebben op diensten op het gebied van gezondheid, sociale en culturele diensten als bedoeld in artikel 88 en die vallen onder de CPV-codes 75121000-0, 75122000-7, 75123000-4, 79622000-0, 79624000-4, 79625000-1, 80110000-8, 80300000-7, 80420000-4, 80430000-7, 80511000-9, 80520000-5, 80590000-6, van 85000000-9 tot en met 85323000-9, 92500000-6, 92600000-7, 98133000-4, 98133110-8, aan bepaalde organisaties voorbehouden.
Een organisatie als bedoeld in het eerste lid moet aan alle hierna volgende voorwaarden voldoen :
1° haar doel is het vervullen van een opdracht van algemeen belang die verband houdt met de in het eerste lid bedoelde diensten;
2° winsten worden opnieuw geïnvesteerd met het oogmerk het doel van de organisatie te behartigen. Wanneer winsten worden uitgekeerd of herverdeeld, dan moet dit op grond van participatieve overwegingen geschieden;
3° de beheers- of eigendomsstructuren van de organisatie die de opdracht uitvoert, zijn gebaseerd op werknemersaandeelhouderschap of beginselen van participatie, of vergen de actieve participatie van werknemers, gebruikers of belanghebbenden, en
4° door de betrokken aanbestedende overheid is uit hoofde van dit artikel in de laatste drie jaar aan de organisatie geen opdracht voor de diensten in kwestie gegund.
De opdracht heeft een maximale looptijd van drie jaar.
In de aankondiging van een opdracht of de vooraankondiging wordt naar dit artikel verwezen.
HOOFDSTUK 7. - Overheidsopdrachten van beperkte waarde
Bepalingen die van toepassing zijn op overheidsopdrachten van beperkte waarde - Aanvaarde factuur
```

### public-procurement-act-2016 p-a87745043ee071a5a07da9ba (cited by lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Art. 92. De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan :
1° de bepalingen van titel 1, met uitzondering van de artikelen 12 [2 tot 12/8]2 en 14;
2° de bepalingen inzake het personeel en materieel toepassingsgebied bedoeld in hoofdstuk 1 van titel 2;
[1 3° artikel 165, § 2.]1
Deze opdrachten kunnen tot stand komen via een aanvaarde factuur.
----------
(1)<W 2023-02-08/01, art. 6, 004; Inwerkingtreding : 01-01-2025>
(2)<W 2023-12-22/14, art. 7, 005; Inwerkingtreding : 01-01-2024>
TITEL 3. - Overheidsopdrachten in de speciale sectoren
HOOFDSTUK I. - Toepassingsgebied
Afdeling 1. - Toepassingsgebied ratione personae
Toepassingsgebied - Algemeen
```

### public-procurement-act-2016 p-199e7ee7728e013c1e9386d0 (context by lk-f033175d-d7de-4e27-8a62-b99ccf2b066a, lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Art. 93. De aanbestedende entiteiten bedoeld in artikel 2, 4°, zijn onderworpen aan de toepassing van deze titel, indien ze één van de in de artikelen 96 tot 102 bedoelde activiteiten uitoefenen.
Een niet-limitatieve lijst van de overheidsbedrijven wordt opgesteld door de Koning.
Toepassingsgebied in functie van de geraamde waarde van de opdracht
```

### flemish-lez-annex-gazette-2017-05-09 p-25d8b57b78fe783c12fca593 (context by lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
te worden;
- soit que le montant total de l’offre présente un caractère anormal. - ofwel dat het totaal bedrag van de offerte een abnormaal karakter
Une telle offre est ainsi entachée d’une irrégularité substantielle et doit vertoont. Een dergelijke offerte is behept met een substantiële onregel-
être écartée; matigheid en dient bijgevolg geweerd te worden;
- soit que le montant total de l’offre ne présente pas de caractère - ofwel dat het totaal bedrag van de offerte geen abnormaal karakter
anormal. Une motivation en ce sens doit dès lors être insérée dans la vertoont. In dit geval zal een motivering in die zin ingelast worden in
décision d’attribution. de gunningsbeslissing.
Il convient de souligner que le pouvoir adjudicateur peut constater, Er wordt tevens op gewezen dat de aanbestedende overheid voor één
dans une seule et même offre, qu’un (ou plusieurs) poste(s) non en dezelfde offerte kan vaststellen dat een of meer niet-verwaarloosbare
négligeable(s) présente(nt) un caractère anormal, de même que le posten een abnormaal karakter vertonen en dat dit eveneens het geval
montant total de l’offre. is wat het totale offertebedrag betreft.
Il convient également de souligner que le soumissionnaire peut Het past er de aandacht op te vestigen dat de inschrijver moeilijkhe-
éprouver des difficultés à donner les informations nécessaires à la den kan ondervinden om de nodige rechtvaardiging van zijn prijs of
justification de son prix ou de son coût. Seraient ainsi considérées kost te verstrekken. Worden aldus als onvoldoende beschouwd de
comme insuffisantes la simple confirmation du prix sans explication, la simpele bevestiging van de prijs zonder uitleg, een verwarde, vage of
justification confuse, vague ou imprécise,... Le pouvoir adjudicateur onduidelijke rechtvaardiging,... De aanbestedende overheid kan in een
peut, dans un tel cas, justifier ledit prix ou coût en tenant compte de ses dergelijk geval deze prijs of kost zelf rechtvaardigen rekening hou-
connaissances propres ou d’autres d’informations qui ne provien- dende met haar eigen kennis of met andere informatie die niet van de
draient pas du soumissionnaire. Il devra également soumettre ces inschrijver komt. Zij zal evenwel de gegevens moeten voorleggen aan
données au soumissionnaire afin de lui donner la possibilité d’y réagir de inschrijver teneinde hem de kans te geven hierop te reageren,
```

### flemish-lez-annex-gazette-2017-05-09 p-7e118850de06db6f3f36bf95 (cited by lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
et ce, avant qu’il ne prenne sa décision. Cette obligation découle de vooraleer hij zijn beslissing neemt. Deze verplichting vloeit voort uit
l’article 69.3 de la directive 2014/24/UE, dans lequel il est prévu que le artikel 69.3 van richtlijn 2014/24/EU, waarin is bepaald dat de
pouvoir adjudicateur doive organiser une consultation avec le soumis- aanbestedende overheid bij de beoordeling in overleg moet treden met
sionnaire. De cette manière, il est garanti que les droits de la défense de inschrijver. Op die wijze wordt daarenboven gegarandeerd dat de
seront respectés. En outre, il est rappelé que le principe de l’égalité est rechten van de verdediging worden nageleefd. Er wordt aan herinnerd
également d’application dans ce contexte. dat het gelijkheidsbeginsel ook in deze context van toepassing is.
A noter que le rejet de l’offre est obligatoire dans les cas où le pouvoir Er wordt op gewezen dat het weigeren van een offerte verplicht is
adjudicateur constate que le prix ou le coût anormalement bas est dû à indien de aanbestedende overheid vaststelt dat de abnormaal lage prijs
des manquements aux obligations en matière de droit environnemen- of kost te wijten is aan het niet nakomen van de verplichtingen op het
tal, social ou du travail visées à l’article 7, alinéa 1er, de la loi. vlak van het milieu-, sociaal of arbeidsrecht zoals bedoeld in artikel 7,
eerste lid, van de wet.
En outre, lorsque le pouvoir adjudicateur constate qu’une offre parait Bovendien kan een aanbestedende overheid, die vaststelt dat een
anormalement basse du fait de l’obtention d’une aide d’État, il ne peut abnormaal lage offerte werd ingediend ingevolge het bekomen van
rejeter cette offre pour cette seule raison sauf si, en réinterrogeant le overheidssteun, deze offerte niet verwerpen om die enige reden,
soumissionnaire, ce dernier ne peut démontrer, dans un délai suffisant behalve wanneer de inschrijver, na herondervraging, niet kan aantonen,
fixé par le pouvoir adjudicateur, que l’aide reçue est compatible avec le binnen een redelijke termijn die door de aanbestedende overheid wordt
Traité sur le fonctionnement de l’Union européenne. La présente toegekend, dat de verkregen steun verenigbaar is met het Verdrag over
disposition n’est toutefois pas applicable aux marchés dont le montant de werking van de Europese Unie. Deze bepaling is echter niet van
estimé est inférieur aux seuils européens. toepassing op de opdrachten waarvan het geraamd bedrag lager ligt
dan de drempels voor de Europese bekendmaking.
```

### flemish-lez-annex-gazette-2017-05-09 p-cce81017a3fec9a2fabdd3f1 (context by lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8)

```text
Cet examen et réexamen se font par écrit, ce qui correspond à De bevraging en herbevraging gebeuren schriftelijk. Dit stemt
l’approche de l’article 14, § 4, de la loi, sur base duquel la communi- overeen met de aanpak van artikel 14, § 4, van de wet, op grond
cation orale est uniquement autorisée pour autant qu’il s’agisse de waarvan mondelinge communicatie slechts toegestaan is voor zover
communications qui n’ont pas trait à des éléments essentiels de la het mededelingen betreft die geen betrekking op essentiële elementen
procédure de passation et sous certaines conditions. L’examen des prix van de plaatsingsprocedure, en onder bepaalde voorwaarden. Het
anormaux a trait à des éléments essentiels de la procédure. abnormaal prijzenonderzoek heeft betrekking op essentiële elementen
van de procedure.
Le paragraphe 4 contient un régime spécifique de vérification du Paragraaf 4 bevat een specifieke regeling voor het onderzoek van het
montant total de l’offre pour les marchés de travaux ou de services dans totale offertebedrag voor opdrachten voor werken of diensten in een
un secteur sensible à la fraude passés par procédure ouverte ou fraudegevoelige sector geplaatst via een openbare of niet-openbare
restreinte et dont l’offre économiquement la plus avantageuse est procedure en waarvan de economisch meest voordelige offerte enkel
uniquement évaluée sur la base du prix ou lorsque la pondération du geëvalueerd is op de prijs of wanneer het gewicht van de prijs minstens
prix représente au moins cinquante pourcent des critères d’attribution. vijftig procent van de gunningscriteria uitmaakt. De opdrachtdocumen-
A noter que les documents du marché peuvent néanmoins étendre le ten kunnen het toepassingsgebied van deze paragraaf echter uitbreiden
champ d’application de ce paragraphe aux marchés de fournitures ou tot de opdrachten voor leveringen of voor diensten, andere dan de
de services, autres que les services relevant d’un secteur sensible à la diensten in een fraudegevoelige sector. In tegenstelling tot het konink-
fraude. Contrairement à l’arrêté royal du 15 juillet 2011, le présent lijk besluit van 15 juli 2011, wordt deze verplichting in onderhavig
projet étend donc cette obligation à deux hypothèses supplémentaires, ontwerp aldus uitgebreid naar de opdrachten voor diensten in een
à savoir les marchés de services dans un secteur sensible à la fraude et fraudegevoelige sector en naar de opdrachten waarvan het gewicht van
les marchés dont la pondération du prix représente au moins cinquante de prijs minstens vijftig percent van de gunningscriteria uitmaakt.
```

### qualified-archiving-standards-royal-decree-2019-03-29 p-4a155ffa94f06ef83fcf310d (context by lk-ec314bec-c404-4ca2-a521-8c0776b3607a)

```text
Tekst
```

### qualified-archiving-standards-royal-decree-2019-03-29 p-b7a7958fc08f0c498c260f97 (cited by lk-ec314bec-c404-4ca2-a521-8c0776b3607a)

```text
Artikel 1. De gekwalificeerde elektronische archiveringsdienst die voldoet aan de normen opgenomen in bijlage bij dit besluit, wordt geacht in overeenstemming te zijn met alle of een deel van de vereisten gesteld in de titel 2 en de bijlage I van boek XII van het Wetboek van economisch recht, die eveneens zijn opgesomd in de bijlage bij dit besluit.
```

### qualified-archiving-standards-royal-decree-2019-03-29 p-050108b87dc5c4a5958ced2e (cited by lk-ec314bec-c404-4ca2-a521-8c0776b3607a)

```text
Art. 2. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
```

### qualified-archiving-standards-royal-decree-2019-03-29 p-3f576ac116955090ec979639 (cited by lk-ec314bec-c404-4ca2-a521-8c0776b3607a)

```text
Art. 3. De minister bevoegd voor Economie en Consumenten, de minister bevoegd voor Justitie en de minister bevoegd voor Digitale Agenda zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
BIJLAGE.
Art. N. Bijlage bij het koninklijk besluit van 29 maart 2019 tot vaststelling van de referentienummers voor normen inzake de gekwalificeerde elektronische archiveringsdienst
Liste des numéros de références des normes en vertu de l'article XII.28, § 3 du Code de droit économique /
Lijst van referentienummers van de normen krachtens artikel XII,28, § 3 van het Wetboek van economisch recht
Conservation de données électroniques/Bewaren van elektronische gegevens Numérisation de documents papiers/
Digitaliseren van papieren documenten
Sources légales/rechtsbronnen
CDE/WER/R/V Normes techniques/Technische normen
ISO 16175-2:2011 CoreTrustSeal:2018 Nestor Seal ISO 16363:2012 ISO 14641:2018 ISO/TR 13028:2010 AFNOR NF Z42026:2017
CDE/WER, art. I.18, 17° 1.3 Annexe/
Bijlage A - A.3
CDE/WER, art. I.18, 17° 1.1
R/V. art. 5 5.1.2
5.1.3
R/V. art.15
R/V. art. 19.1
R/V. art. 19.2
CDE/WER, art. I.18, 18° et/en art. XII.28. 5.1.1
R/V. art. 21 3.3.6
```

### qualified-archiving-standards-royal-decree-2019-03-29 p-b710e853118bfeae4326e109 (context by lk-ec314bec-c404-4ca2-a521-8c0776b3607a)

```text
R/V. art. 20.1. 3.3.6
R/V. art. 24.2.b) 3.2.1
R/V. art. 24.2.c) + CDE, Annexe I, k)/
WER, Bijlage I, k) 3.4
3.4.1
3.4.2
R/V. art. 24.2.e) 4.3.2.1 5.4 R9
R15
R16 C33
C34 3.2.1
3.3.2.1
3.3.4
4.6.1
4.6.2.1
5.1.1
5.1.1.1
5.1.1.2
5.1.1.3 4.2
5.2
14.2 6 7.1
```

### qualified-archiving-standards-royal-decree-2019-03-29 p-dbc4c63762c317734a930705 (context by lk-ec314bec-c404-4ca2-a521-8c0776b3607a)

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
Dossiernummer : 2019032918
Naar boven
Naar boven
```

### qualified-archiving-standards-royal-decree-2019-03-29 p-9035d3f0bbb08ddea37fff9e (cited by lk-ec314bec-c404-4ca2-a521-8c0776b3607a)

```text
Titel
2019011763
29 MAART 2019. - Koninklijk besluit tot vaststelling van de referentienummers voor normen inzake de gekwalificeerde elektronische archiveringsdienst
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 16 april 2019
Nummer: 2019011763
bladzijde: 38643
Dossiernummer: 2019-03-29/18
Inwerkingtreding : 16 april 2019
```

### qualified-archiving-standards-royal-decree-2019-03-29 p-41782e04c1b9982bd7621729 (context by lk-ec314bec-c404-4ca2-a521-8c0776b3607a)

```text
Inhoudstafel
```

### economic-law-code-2013 p-d30daf3e73697471a327459f (context by lk-ec314bec-c404-4ca2-a521-8c0776b3607a)

```text
Art. XII.27. [1 Een verlener van elektronische archiveringsdiensten voldoet aan de bepalingen van verordening 910/2014 die van toepassing zijn op de niet-gekwalificeerde verleners van vertrouwensdiensten.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 10, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-9e32052aad257e1c941c1a8e (cited by lk-ec314bec-c404-4ca2-a521-8c0776b3607a)

```text
Art. XII.28. [1 � 1. Een gekwalificeerde verlener van elektronische archiveringsdiensten en een openbare instantie of een natuurlijke persoon of een rechtspersoon die voor eigen rekening een gekwalificeerde elektronische archiveringsdienst uitbaat, voldoen aan de bepalingen van verordening 910/2014 die van toepassing zijn op de gekwalificeerde verleners van vertrouwensdiensten en aan de eisen bedoeld in deze titel en in zijn bijlage I.
� 2. In afwijking van paragraaf 1, wordt een openbare instantie of een natuurlijke persoon of rechtspersoon die voor eigen rekening een gekwalificeerde elektronische archiveringsdienst uitbaat, vrijgesteld van de eisen bedoeld in de artikelen 20, paragraaf 1, 21 en 24, paragraaf 2, a), d) en i) van verordening 910/2014, evenals van de eisen bedoeld in de bepalingen onder e), i), j) en k) van bijlage I van deze titel. Wel moet aan het toezichthoudend orgaan, alvorens met de uitbating van de dienst begonnen wordt, volgende informatie worden verstrekt :
1� naam of firmanaam;
2� geografisch adres waar de dienst gevestigd of gedomicilieerd is;
3� contactgegevens waarmee hij snel kan worden gecontacteerd, met inbegrip van het elektronische postadres;
4� ondernemingsnummer;
5� een evaluatieverslag opgemaakt op eigen kosten door een conformiteitsbeoordelingsinstantie, waarin wordt bevestigd dat aan de eisen van verordening 910/2014, van deze titel en van bijlage I is voldaan.
Het toezichthoudend orgaan levert een ontvangstbewijs af binnen de vijf werkdagen nadat de informatie ontvangen werd. Als hij zulks nuttig acht, kan het toezichthoudend orgaan op basis van het evaluatieverslag overgaan tot een controle.
� 3. Onverminderd artikel 34, paragraaf 2, van verordening 910/2014, kan de Koning de referentienummers vaststellen voor normen inzake de gekwalificeerde elektronische archiveringsdienst. Indien de gekwalificeerde elektronische archiveringsdienst aan die normen voldoen, wordt aangenomen dat er overeenstemming is met alle of een deel van de in deze titel en in zijn bijlage I vastgestelde eisen. Desgevallend specifieert de Koning de eisen waarvan wordt aangenomen dat ze voldoen.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 11, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-0d39f5014fc3ce00917f7769 (context by lk-ec314bec-c404-4ca2-a521-8c0776b3607a)

```text
Art. XII.29. [1 Artikel 13 van verordening 910/2014 is van toepassing op de verlener van gekwalificeerde en van niet gekwalificeerde elektronische archiveringsdiensten omwille van een tekortkoming aan de verplichtingen bepaald in verordening 910/2014, in deze titel en in zijn bijlage I.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 12, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 4. - [1 Eisen betreffende de diensten van gekwalificeerde elektronische aangetekende zending]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 13, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### regulation-987-2009 p-a27a636823ece7b84e615162 (context by lk-a49056dc-2674-4780-a926-ef016473d693)

```text
Artikel 2
Tussen de organen uit te wisselen informatie en wijze waarop deze uitwisseling moet plaatsvinden
1. Voor de toepassing van de toepassingsverordening wordt de uitwisseling tussen de autoriteiten en organen van de lidstaten en de personen die onder de basisverordening vallen, gebaseerd op de beginselen van openbare dienstverlening, efficiëntie, actieve bijstand, snelle verstrekking en toegankelijkheid, inclusief e-toegankelijkheid, met name voor mensen met een handicap en ouderen.
2. Door de organen worden onverwijld alle gegevens verstrekt of uitgewisseld die nodig zijn voor de vaststelling van de rechten en plichten van degenen op wie de basisverordening van toepassing is. De uitwisseling van deze gegevens tussen de lidstaten geschiedt hetzij rechtstreeks tussen de organen zelf, hetzij indirect via de verbindingsorganen.
3. Informatie, documenten en aanvragen die de verzekerde bij vergissing heeft toegezonden aan een orgaan in een andere lidstaat dan die waar het volgens de toepassingsverordening aangewezen orgaan is gevestigd, moeten onverwijld door het eerste orgaan worden doorgestuurd aan het volgens de toepassingsverordening aangewezen orgaan, onder vermelding van de datum waarop zij oorspronkelijk zijn ingediend. Deze datum is bindend voor het aangewezen orgaan. De organen van een lidstaat worden echter niet aansprakelijk gesteld of geacht een beslissing te hebben genomen op grond van het feit dat zij nagelaten hebben te handelen omdat de organen van een andere lidstaat informatie, documenten of aanvragen laattijdig hebben doorgegeven.
4. Indien de gegevens indirect via het verbindingsorgaan van de aangewezen lidstaat worden overgebracht, gaan de termijnen voor het beantwoorden van aanvragen in op de datum waarop het verbindingsorgaan de aanvraag heeft ontvangen, alsof de aanvraag was ontvangen door het orgaan in deze lidstaat.
```

### regulation-987-2009 p-3581fd238b792b7c1d5b6601 (cited by lk-a49056dc-2674-4780-a926-ef016473d693)

```text
Artikel 3
Tussen de betrokkenen en de organen uit te wisselen informatie en wijze van uitwisseling
1. De lidstaten zien erop toe dat de noodzakelijke informatie ter beschikking van de betrokken personen wordt gesteld om hen op de hoogte te brengen van de veranderingen die bij deze basisverordening en de toepassingsverordening worden doorgevoerd, om hen in staat te stellen hun rechten geldend te maken. Zij zorgen ook voor gebruikersvriendelijke diensten.
2. Degenen op wie de basisverordening van toepassing is, zijn verplicht het bevoegde orgaan alle informatie, documenten en bewijsstukken te verstrekken die nodig zijn voor de vaststelling van hun situatie of van die van hun gezin, voor de vaststelling en het behoud van hun rechten en plichten, alsook voor de vaststelling van de toepasselijke wetgeving en de daaruit voor hen voortvloeiende verplichtingen.
3. Bij het overeenkomstig hun eigen wetgeving verzamelen, doorgeven en verwerken van persoonsgegevens voor de uitvoering van de basisverordening zorgen de lidstaten ervoor dat de betrokkenen hun rechten ten aanzien van de bescherming van persoonsgegevens ten volle kunnen uitoefenen, overeenkomstig de communautaire bepalingen inzake de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens.
4. Voor zover dit nodig is voor de toepassing van de basisverordening en de toepassingsverordening, verstrekken de bevoegde organen onverwijld, en in ieder geval binnen de termijnen voorgeschreven door de wetgeving van de betrokken lidstaat, de informatie en de documenten aan de betrokkenen.
Het betrokken orgaan stelt de aanvrager die in een andere lidstaat woont of verblijft, rechtstreeks dan wel via het verbindingsorgaan van de lidstaat van woonplaats of verblijf van zijn beslissing in kennis. In geval van weigering vermeldt het de redenen voor deze weigering, de rechtsmiddelen en de beroepstermijnen. Van deze beslissing wordt een kopie gestuurd naar de andere betrokken organen.
```

### regulation-987-2009 p-3bf2f908c0bf21c922a096f8 (context by lk-a49056dc-2674-4780-a926-ef016473d693)

```text
Artikel 4
Vorm en wijze van uitwisseling van gegevens
1. De Administratieve Commissie stelt de structuur, de inhoud en de opmaak van de documenten en de gestructureerde elektronische documenten vast, alsmede gedetailleerde instructies voor de wijze waarop deze worden uitgewisseld.
2. De gegevensuitwisseling tussen de organen of verbindingsorganen geschiedt langs elektronische weg, hetzij direct, hetzij indirect via de toegangspunten, in een gemeenschappelijke beveiligde omgeving die borg staat voor de vertrouwelijkheid en de bescherming van de uitgewisselde gegevens.
3. In hun communicatie met de betrokkenen maken de bevoegde organen gebruik van de per geval passende regelingen en geven zij daarbij zo veel mogelijk de voorkeur aan elektronische media. De Administratieve Commissie stelt de praktische regelingen vast voor het langs elektronische weg toezenden van informatie, documenten of beslissingen aan de betrokkene.
```

### regulation-987-2009 p-028f40dfd592b6be383566e4 (context by lk-a49056dc-2674-4780-a926-ef016473d693, lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
Artikel 96
Intrekking
1. Verordening (EEG) nr. 574/72 wordt met ingang van 1 mei 2010 ingetrokken.
Verordening (EEG) nr. 574/72 blijft evenwel van kracht en behoudt haar rechtsgevolgen voor de toepassing van:
a)
Verordening (EG) nr. 859/2003 van de Raad van 14 mei 2003 tot uitbreiding van de bepalingen van Verordening (EEG) nr. 1408/71 en Verordening (EEG) nr. 574/72 tot onderdanen van derde landen die enkel door hun nationaliteit nog niet onder deze bepalingen vallen (6), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
b)
Verordening (EEG) nr. 1661/85 van de Raad van 13 juni 1985 tot vaststelling van de technische aanpassingen van de communautaire regelingen op het gebied van de sociale zekerheid van migrerende werknemers met betrekking tot Groenland (7), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
c)
de Overeenkomst betreffende de Europese Economische Ruimte (8), de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen (9), alsmede andere overeenkomsten die een verwijzing bevatten naar Verordening (EEG) nr. 574/72, zulks zolang deze overeenkomsten niet worden gewijzigd als gevolg van deze verordening.
2. Verwijzingen naar Verordening (EEG) nr. 574/72 in Richtlijn 98/49/EG van de Raad van 29 juni 1998 betreffende de bescherming van de rechten op aanvullend pensioen van werknemers en zelfstandigen die zich binnen de Gemeenschap verplaatsen (10), en meer in het algemeen in alle andere handelingen van de Gemeenschap, moeten worden gelezen als verwijzingen naar de toepassingsverordening.
```

### regulation-987-2009 p-b578b7262175ca22893f0d3e (cited by lk-a49056dc-2674-4780-a926-ef016473d693, lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
Artikel 97
Bekendmaking en inwerkingtreding
Deze verordening wordt bekendgemaakt in het Publicatieblad van de Europese Unie en treedt in werking op 1 mei 2010.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 16 september 2009.
Voor het Europees Parlement
De voorzitter
J. BUZEK
Voor de Raad
De voorzitster
C. MALMSTRÖM
(1) PB L 166 van 30.4.2004, blz. 1.
(2) PB C 324 van 30.12.2006, blz. 59.
(3) Advies van het Europees Parlement van 9 juli 2008 (nog niet bekendgemaakt in het Publicatieblad), gemeenschappelijk standpunt van de Raad van 17 december 2008 (PB C 38 E van 17.2.2009, blz. 26) en standpunt van het Europees Parlement van 22 april 2009. Besluit van de Raad van 27 juli 2009.
(4) PB L 150 van 10.6.2008, blz. 28.
(5) PB L 74 van 27.3.1972, blz. 1.
(6) PB L 124 van 20.5.2003, blz. 1.
(7) PB L 160 van 20.6.1985, blz. 7.
(8) PB L 1 van 3.1.1994, blz. 1.
(9) PB L 114 van 30.4.2002, blz. 6.
```

### regulation-987-2009 p-8d5425b180f77fa04e981c41 (context by lk-a49056dc-2674-4780-a926-ef016473d693, lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
(10) PB L 209 van 25.7.1998, blz. 46.
BIJLAGE 1
Van kracht gebleven toepassingsbepalingen van bilaterale overeenkomsten, en nieuwe bilaterale uitvoeringsovereenkomsten
(bedoeld in artikel 8, lid 1, en artikel 9, lid 2, van de toepassingsverordening)
BELGIË — DENEMARKEN
Briefwisseling van 8 mei 2006 en 21 juni 2006 betreffende de overeenkomst inzake de vergoeding van het werkelijke bedrag van de prestatie die is verleend aan de gezinsleden van een in België verzekerde persoon die al dan niet in loondienst werkzaam is, in het geval dat het gezinslid in Denemarken verblijft, en aan in België verzekerde, maar in Denemarken verblijvende gepensioneerden en/of hun gezinsleden
BELGIË — DUITSLAND
Akkoord van 29 januari 1969 betreffende de inning en terugvordering van socialezekerheidsbijdragen
BELGIË — IERLAND
Briefwisseling van 19 mei 1981 en 28 juli 1981 betreffende artikel 36, lid 3, en artikel 70, lid 3, van Verordening (EEG) nr. 1408/71 (wederzijds afzien van vergoeding van de kosten van verstrekkingen en werkloosheidsuitkeringen uit hoofde van de hoofdstukken 1 en 6 van titel III van Verordening (EEG) nr. 1408/71) en artikel 105, lid 2, van Verordening (EEG) nr. 574/72 (wederzijds afzien van vergoeding van de kosten van administratieve en medische controles)
BELGIË — SPANJE
Overeenkomst van 25 mei 1999 over de vergoeding van de uitgaven voor verstrekkingen die verleend zijn overeenkomstig de Verordeningen (EEG) nr. 1408/71 en (EEG) nr. 574/72
BELGIË — FRANKRIJK
a)
Akkoord van 4 juli 1984 inzake de geneeskundige controles van in het ene land verblijvende en in het andere land tewerkgestelde grensarbeiders
b)
Overeenkomst van 14 mei 1976 betreffende het afzien van vergoeding van de kosten van administratieve en medische controle, gesloten op grond van artikel 105, lid 2, van Verordening (EEG) nr. 574/72
c)
Akkoord van 3 oktober 1977 ter uitvoering van artikel 92 van Verordening (EEG) nr. 1408/71 (inning van socialezekerheidspremies)
d)
```

### regulation-2026-2359 p-8bd48f146e30ee87d600803c (context by lk-a49056dc-2674-4780-a926-ef016473d693, lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
artikel 96 wordt als volgt gewijzigd:
a)
in lid 1, tweede alinea, wordt de aanhef vervangen door:
“Met uitzondering van artikel 107 blijft Verordening (EEG) nr. 574/72 evenwel van kracht en behoudt zij haar rechtsgevolgen voor de toepassing van:”
;
b)
het volgende lid wordt ingevoegd:
“1 bis. Voor de toepassing van de in lid 1 van dit artikel bedoelde wetgeving zijn de regels inzake de omrekening van valuta onderworpen aan artikel 90.”
;
52)
```

### regulation-2026-2359 p-03652d63c24e17e44ded7747 (cited by lk-a49056dc-2674-4780-a926-ef016473d693, lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
artikel 97 wordt vervangen door:
“Artikel 97
Datum van inwerkingtreding en toepassing
Deze verordening wordt bekendgemaakt in het Publicatieblad van de Europese Unie. Ze treedt in werking op 1 mei 2010.
Niettegenstaande de eerste alinea, gelden de volgende datums van toepassing:
1)
de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf die datum:
a)
```

### regulation-2026-2359 p-03efcfb653f1483a0a809f93 (context by lk-a49056dc-2674-4780-a926-ef016473d693, lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
artikel 1, lid 2;
b)
```

### regulation-2026-2359 p-3eba7a516d8ad24555e2dd47 (cited by lk-a49056dc-2674-4780-a926-ef016473d693, lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
Publicatieblad
van de Europese Unie
NL
L-serie
2026/2359
27.10.2026
VERORDENING (EU) 2026/2359 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 oktober 2026
tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004
(Voor de EER en Zwitserland relevante tekst)
HET EUROPEES PARLEMENT EN DE RAAD VAN DE EUROPESE UNIE,
Gezien het Verdrag betreffende de werking van de Europese Unie, en met name artikel 48,
Gezien het voorstel van de Europese Commissie,
Na toezending van het ontwerp van wetgevingshandeling aan de nationale parlementen,
Gezien het advies van het Europees Economisch en Sociaal Comité (1),
Gezien het advies van het Comité van de Regio’s (2),
Handelend volgens de gewone wetgevingsprocedure (3),
Overwegende hetgeen volgt:
(1)
Met ingang van 1 mei 2010 is op basis van de Verordeningen (EG) nr. 883/2004 (4) en (EG) nr. 987/2009 (5) van het Europees Parlement en de Raad een gemoderniseerd stelsel voor de coördinatie van de sociale zekerheid van toepassing geworden.
```

### regulation-2026-2359 p-5f855b04f36f14c23623f72a (context by lk-a49056dc-2674-4780-a926-ef016473d693, lk-f19008c7-178f-4d5e-aad1-cc72ce84406a; excerpt; retrieve the complete passage with source.passages)

```text
(2)
De Verordeningen (EG) nr. 883/2004 en (EG) nr. 987/2009 zijn gewijzigd bij Verordening (EU) nr. 465/2012 van het Europees Parlement en de Raad (6), met name op het gebied van de vaststelling van de toepasselijke wetgeving en werkloosheidsuitkeringen, en om technische aanpassingen aan te brengen in de verwijzingen naar nationale wetgeving in de bijlagen bij Verordening (EG) nr. 883/2004.
(3)
Uit evaluaties en discussies in de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels (de “Administratieve Commissie”) is naar voren gekomen dat het moderniseringsproces op het gebied van prestaties bij langdurige zorg, werkloosheidsuitkeringen en gezinsbijslagen moet worden voortgezet om de regels met betrekking tot die prestaties eerlijker, duidelijker en gemakkelijker toepasbaar te maken door middel van uitwisseling van ervaringen en uitwisseling van goede administratieve praktijken. Om dergelijke uitwisselingen te vergemakkelijken, moet het gebruik van nieuwe technologieën ook worden bevorderd.
(4)
Het blijft van essentieel belang dat de coördinatieregels gelijke tred houden met de veranderende juridische en maatschappelijke context waarin zij functioneren, en wel door het burgers gemakkelijker te maken hun rechten uit te oefenen en tegelijk te zorgen voor juridische duidelijkheid, een eerlijke en billijke verdeling van de financiële lasten tussen de organen van de betrokken lidstaten, administratieve eenvoud en uitvoerbaarheid van de regels.
(5)
Prestaties bij langdurige zorg zijn tot dusver niet expliciet opgenomen in de materiële werkingssfeer van Verordening (EG) nr. 883/2004, maar worden in beginsel gecoördineerd overeenkomstig de regels die gelden voor prestaties bij ziekte, wat heeft geleid tot rechtsonzekerheid voor zowel de organen als de personen die aanspraak maken op prestaties bij langdurige zorg. Er moet binnen die verordening een stabiel juridisch kader worden ontwikkeld dat passend is voor prestaties bij langdurige zorg, waarbij de coördinatie als prestaties bij ziekte als algemene regel behouden blijft, met inbegrip van een duidelijke definitie en een lijst van dergelijke prestaties.
(6)
Op het gebied van werkloosheidsuitkeringen moeten de regels voor de samentelling van tijdvakken van verzekering door alle lidstaten op dezelfde wijze worden toegepast.
(7)
Om er zeker van te zijn dat er een reële band bestaat tussen de werkloze en de arbeidsmarkt van de lidstaat die de werkloosheidsuitkering toekent, moet voor de regels inzake de samentelling van tijdvakken met het oog op de toekenning van het recht op een werkloosheidsuitkering, met uitzondering van volledig werkloze grensoverschrijdende werknemers als bedoeld in artikel 65, leden 2, 3 en 5, van Verordening (EG) nr. 883/2004, de voorwaarde gelden dat de verzekerde laatstelijk een ononderbroken tijdvak van ten minste één maand verzekerd is geweest, werkzaamheden in loondienst of anders dan in loondienst heeft verricht in die lidstaat, en aldus gedurende een vooraf bepaald tijdvak heeft bijgedragen aan de financiering van de werkloosheidsregeling van die lidstaat. Indien een dergelijk tijdvak niet in de lidstaat van meest recente verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst is vervuld, moet de vorige lidstaat waar die persoon een tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst heeft vervuld, bevoegd worden, mits de persoon een ononderbroken tijdvak van ten minste één maand in die lidstaat heeft vervuld. Inschrijving bij de diensten voor arbeidsvoorziening van de lidstaat van laatste verzekering moet hetzelfde effect hebben als inschrijving bij de diensten voor arbeidsvoorziening van de lidstaat waar de werkloze persoon voorheen verzekerd was. Indien de persoon het vereiste tijdvak in geen van die lidstaten heeft vervuld, moet de lidstaat van meest recente verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst bevoegd worden.
(8)
Teneinde werklozen die naar een andere lidstaat verhuizen meer mogelijkheden te geven om naar werk te zoeken, betere kansen te bieden om te herintegreren op de arbeidsmarkt en om discrepanties tussen gevraagde en aangeboden vaardigheden, over de grenzen heen, aan te pakken, moeten de lidstaten kunnen besluiten de periode waarin werkloosheidsuitkeringen kunnen worden meegenomen, te verlengen tot het einde van de periode waarin de persoon recht heeft op een uitkering.
(9)
Werklozen die tijdens hun meest recente werkzaamheden in een andere dan de bevoegde lidstaat woonden en die in die andere lidstaat blijven wonen of daarnaar terugkeren, moeten een uitkering ontvangen overeenkomstig de wetgeving van de bevoegde lidstaat, mits zij in de lidstaat van hun meest recente werkzaamheden ononderbroken tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van ten minste 22 weken hebben vervuld (het “tijdvak van aansluiting”, ook wel “affiliatieperiode” genoemd). Voor de berekening van het tijdvak van aansluiting mogen alleen ononderbroken tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst die uit hoofde van de wetgeving van de bevoegde lidstaat zijn vervuld, in aanmerking worden genomen. Afhankelijk van de voltooiing van het tijdvak van aansluiting is het aan de bevoegde lidstaat om te beoordelen of de persoon voldoet aan de in de nationale wetgeving van die lidstaat vastgelegde voorwaarden voor het recht op een werkloosheidsuitkering, alsof hij of zij in die lidstaat woonde. De persoon moet voldoen aan de verplichtingen die zijn vastgelegd in de toepasselijke wetgeving van de bevoegde lidstaat. Indien de persoon besluit zich ter beschikking te stellen van de diensten voor arbeidsvoorziening van een andere lidstaat om daar werk te zoeken, moet hij of zij voldoen aan de voorwaarden in de wetgeving van die andere lidstaat en zich onderwerpen aan de 
[... 2364 more characters]
```

### regulation-2026-2359 p-bcf8c9f9d9ee50354c493b2f (context by lk-a49056dc-2674-4780-a926-ef016473d693, lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
artikel 64 in de versie die in werking treedt op 1 november 2026, is van toepassing vanaf 1 januari 2027.
Niettegenstaande de punten 1) en 2) van de tweede alinea van dit artikel met betrekking tot personen voor wie, gedurende hun laatste werkzaamheden in loondienst of werkzaamheden anders dan in loondienst, Luxemburg de bevoegde lidstaat was, zijn de artikelen 56 en 70 en bijlage 5, in de versie die van kracht was vóór 1 november 2026, van toepassing tot en met 2 november 2031. Gedurende die periode is artikel 56 bis niet van toepassing op Luxemburg.
Luxemburg kan de Commissie ervan in kennis stellen dat het noodzakelijk is de in de derde alinea bedoelde termijn te verlengen tot en met 2 november 2033. Een dergelijke kennisgeving van verlenging wordt binnen een redelijke termijn vóór het einde van de in de derde alinea bedoelde termijn gedaan. De kennisgeving wordt bekendgemaakt in het Publicatieblad van de Europese Unie.”
;
53)
de bijlagen bij Verordening (EG) nr. 987/2009 worden gewijzigd overeenkomstig bijlage II bij deze verordening.
```

### regulation-2026-2359 p-f30b80ea110fc729dcc4e466 (cited by lk-a49056dc-2674-4780-a926-ef016473d693, lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
Artikel 3
Inwerkingtreding en datum van toepassing
Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 7 oktober 2026.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
T. BYRNE
(1) PB C 345 van 13.10.2017, blz. 85.
(2) PB C 342 van 12.10.2017, blz. 65.
(3) Standpunt van het Europees Parlement van 7 juli 2026 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 28 september 2026.
(4) Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de coördinatie van de socialezekerheidsstelsels (PB L 166 van 30.4.2004, blz. 1, ELI: http://data.europa.eu/eli/reg/2004/883/oj).
(5) Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad van 16 september 2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels (PB L 284 van 30.10.2009, blz. 1, ELI: http://data.europa.eu/eli/reg/2009/987/oj).
(6) Verordening (EU) nr. 465/2012 van het Europees Parlement en de Raad van 22 mei 2012 tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 (PB L 149 van 8.6.2012, blz. 4, ELI: http://data.europa.eu/eli/reg/2012/465/oj).
(7) Arrest van het Hof van Justitie van 13 juni 2014, Wiering, C-347/12, ECLI:EU:C:2014:300.
(8) PB L 123 van 12.5.2016, blz. 1, ELI: http://data.europa.eu/eli/agree_interinstit/2016/512/oj.
(9) Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) (PB L 119 van 4.5.2016, blz. 1, ELI: http://data.europa.eu/eli/reg/2016/679/oj).
```

### regulation-2026-2359 p-705b0bf70ec5b9cf8ac465e8 (context by lk-a49056dc-2674-4780-a926-ef016473d693, lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
(10) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13, ELI: http://data.europa.eu/eli/reg/2011/182/oj).
(11) Richtlijn 2008/55/EG van de Raad van 26 mei 2008 betreffende de wederzijdse bijstand inzake de invordering van schuldvorderingen die voortvloeien uit bepaalde bijdragen, rechten en belastingen, alsmede uit andere maatregelen (PB L 150 van 10.6.2008, blz. 28, ELI: http://data.europa.eu/eli/dir/2008/55/oj).
(12) Richtlijn 2010/24/EU van de Raad van 16 maart 2010 betreffende de wederzijdse bijstand inzake de invordering van schuldvorderingen die voortvloeien uit belastingen, rechten en andere maatregelen (PB L 84 van 31.3.2010, blz. 1, ELI: http://data.europa.eu/eli/dir/2010/24/oj).
(13) Het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland is sinds 31 januari 2020 geen lidstaat meer. Op grond van het Akkoord inzake de terugtrekking van het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland uit de Europese Unie en de Europese Gemeenschap voor Atoomenergie blijven de Verordeningen (EG) nr. 883/2004 en (EG) nr. 987/2009 van toepassing op en in het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland met betrekking tot de in de artikelen 30, 32 en 33 van dat akkoord bedoelde personen.
(14) Verordening (EG) nr. 45/2001 van het Europees Parlement en de Raad van 18 december 2000 betreffende de bescherming van natuurlĳke personen in verband met de verwerking van persoonsgegevens door de communautaire instellingen en organen en betreffende het vrĳe verkeer van die gegevens (PB L 8 van 12.1.2001, blz. 1, ELI: http://data.europa.eu/eli/reg/2001/45/oj).
BIJLAGE I
Wijzigingen van de bijlagen bij Verordening (EG) nr. 883/2004
De bijlagen bij Verordening (EG) nr. 883/2004 worden als volgt gewijzigd:
1)
bijlage I wordt als volgt gewijzigd:
a)
deel I wordt als volgt gewijzigd:
i)
de volgende rubriek wordt ingevoegd na de rubriek “BULGARIJE”:
“TSJECHIË
Voorschotten op onderhoudsverplichtingen volgens de Wet inzake voorschotten op onderhoudsverplichtingen (nr. 588/2020 Coll.)”;
ii)
de rubriek “ESTLAND” wordt vervangen door:
“ESTLAND
Onderhoudsverplichtingen uit hoofde van de Wet gezinsbijslagen van 1 januari 2017”;
```

### regulation-987-2009 p-f2aee2df6bd0260d31060a54 (context by lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
Artikel 33
Recht op verstrekkingen en uitkeringen voor degene die in een andere dan de bevoegde lidstaat woont of verblijft
1. De in de artikelen 24 tot en met 27 van de toepassingsverordening vastgestelde procedures zijn van overeenkomstige toepassing op artikel 36 van de basisverordening.
2. Indien op grond van de nationale wetgeving van de lidstaat van woonplaats of verblijf specifieke verstrekkingen worden gedaan in verband met arbeidsongeval en beroepsziekte, stelt het orgaan van deze lidstaat het bevoegde orgaan hiervan onverwijld op de hoogte.
```

### regulation-987-2009 p-80f95feb08221d9fa39e9f97 (cited by lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
Artikel 34
Procedure in geval van een arbeidsongeval of beroepsziekte in een andere dan de bevoegde lidstaat
1. Indien een arbeidsongeval plaatsvindt of een beroepsziekte voor de eerste maal medisch wordt vastgesteld op het grondgebied van een andere dan de bevoegde lidstaat, en de nationale wetgeving in een aangifte of kennisgeving voorziet, wordt de aangifte of de kennisgeving van het arbeidsongeval of van de beroepsziekte gedaan overeenkomstig de wetgeving van de bevoegde lidstaat, in voorkomend geval onverminderd enige andersluidende toepasselijke wettelijke bepalingen die op het grondgebied van de lidstaat waar het arbeidsongeval plaatsvond of waar de beroepsziekte voor de eerste maal medisch werd vastgesteld, gelden en die in dat geval van toepassing blijven. De aangifte of kennisgeving wordt gericht aan het bevoegde orgaan.
2. Het orgaan van de lidstaat op het grondgebied waarvan het arbeidsongeval plaatsvond of waar de beroepsziekte voor de eerste maal medisch werd vastgesteld, zendt aan het bevoegde orgaan de op het grondgebied van deze lidstaat opgestelde geneeskundige verklaringen toe.
3. Indien wegens een ongeval op weg van of naar het werk dat op het grondgebied van een andere lidstaat dan de bevoegde lidstaat heeft plaatsgevonden, op dat grondgebied een onderzoek moet worden verricht om een mogelijk recht op de desbetreffende prestaties vast te stellen, kan het bevoegde orgaan hiertoe een persoon aanwijzen, waarna het de autoriteiten van eerstgenoemde lidstaat van deze aanwijzing in kennis stelt. De organen werken samen om alle nuttige informatie te onderzoeken en om de verslagen en andere documenten in verband met het ongeval te raadplegen.
4. Het bevoegde orgaan ontvangt, na afloop van de behandeling, op verzoek een uitvoerig verslag, vergezeld van de geneeskundige verklaringen betreffende de blijvende gevolgen van het ongeval of de ziekte en in het bijzonder de huidige toestand van de getroffene alsmede de genezing of de stabilisering van de letsels. De honoraria worden betaald door het orgaan van de woonplaats of de plaats van verblijf, naargelang het geval, overeenkomstig het door dit orgaan toegepaste tarief, maar komen voor rekening van het bevoegde orgaan.
5. Op verzoek van het bevoegde orgaan van de woon- of de verblijfplaats geeft het bevoegde orgaan in voorkomend geval kennis van de beslissing waarin de datum van de genezing of van de stabilisering der letsels wordt vastgesteld, alsmede, indien van toepassing, van de beslissing betreffende de toekenning van een rente.
```

### regulation-987-2009 p-2b96f2ba3c5fc995d3443384 (context by lk-f19008c7-178f-4d5e-aad1-cc72ce84406a)

```text
Artikel 35
Geschillen naar aanleiding van de vraag of het ongeval of de ziekte al dan niet het gevolg is van de uitoefening van een beroep
1. Indien het bevoegde orgaan betwist dat in het kader van artikel 36, lid 2, van de basisverordening de wetgeving inzake arbeidsongevallen of beroepsziekten van toepassing is, stelt het het orgaan van de woon- of van de verblijfplaats, dat de verstrekkingen heeft verleend, hiervan onverwijld in kennis; de verstrekkingen worden dan als verstrekkingen van de ziekteverzekering beschouwd.
2. Wanneer hieromtrent een definitieve beslissing is genomen, stelt het bevoegde orgaan het orgaan van de woon- of de verblijfplaats dat de verstrekkingen heeft verleend, hiervan onverwijld in kennis.
Indien niet is komen vast te staan dat van een arbeidsongeval of beroepsziekte sprake is, worden de verstrekkingen waarop de betrokkene recht heeft, voortgezet als verstrekkingen bij ziekte.
Indien is komen vast te staan dat van een arbeidsongeval of beroepsziekte sprake is, worden met ingang van de dag waarop het arbeidsongeval heeft plaatsgevonden of de beroepsziekte voor de eerste maal medisch werd vastgesteld, de aan betrokkene toegekende verstrekkingen beschouwd als verstrekkingen wegens arbeidsongeval of beroepsziekte.
3. De tweede alinea van artikel 6, lid 5, van de toepassingsverordening is van overeenkomstige toepassing.
```

### royal-decree-1974-04-18 p-3b339fa4ead9d3403e6bd58c (context by lk-0dc93504-8efb-40f8-8f57-b0341169b3d2)

```text
Art. 12. De werknemer behoudt het recht op het loon voor de feestdagen die vallen :
1� in de duur van de vakantie die wordt toegekend bij toepassing van de wettelijke of conventionele bepalingen met betrekking tot de jaarlijkse vakantie van de werknemers;
2� in de duur van de wederoproeping onder de wapens, behalve wanneer die gebeurt om tuchtredenen;
3� in de periode van dertig dagen die volgt op de aanvang van de schorsing der uitvoering van de arbeidsovereenkomst, zo die schorsing het gevolg is van :
a) een ziekte of een ongeval;
b) een arbeidsongeval of een beroepsziekte die een algehele arbeidsongeschiktheid medebrengt;
c) een periode van zwangerschaps- of bevallingsrust;
d) een werkstaking of een uitsluiting die beantwoordt aan de voorwaarden die daaromtrent in artikel 11 worden bepaald;
4� in de periode van veertien dagen die volgt op de aanvang van :
a) de overige schorsingen der uitvoering van de overeenkomst, die omschreven worden bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;
b) de schorsing van de verrichting van de arbeid wegens de tijdelijke gevolgen van een geval van overmacht.
```

### royal-decree-1974-04-18 p-1a3a0aea0b02f5cc1199aad9 (cited by lk-0dc93504-8efb-40f8-8f57-b0341169b3d2)

```text
Art. 13. <KB 1984-01-06/30, art. 1, 003> � 1. Onverminderd de toepassing van de bepalingen van dit hoofdstuk, blijft de werkgever ertoe gehouden het loon te betalen van de feestdag die samenvalt met een werkloosheidsdag en die valt tijdens een regeling van gedeeltelijke werkloosheid bij toepassing van de artikelen 49 tot 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
� 2. (In afwijking op � 1, is het loon verschuldigd door de werkgever beperkt tot het brutoloon van de feestdag, verminderd met de sociale zekerheidsbijdragen bedoeld in artikel 38, � 2, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid der werknemers voor ��n, twee, drie, vier, vijf, zes, zeven, acht, negen feestdagen die met een werkloosheidsdag samenvallen vanaf respectievelijk de 26e, 51e, 76e, 101e, 126e, 151e, 176e, 201e en 226e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar of vanaf respectievelijk de 31e, 61e, 91e, 121e, 151e, 181e, 211e, 241e, 271e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar wanneer het een arbeidsregeling van zes dagen per week betreft.) <KB 1989-03-23/30, art. 1, 004; Inwerkingtreding : 1989-01-01>
� 3. (opgeheven) <KB 1989-03-23/30, art. 2, 004; Inwerkingtreding : 1989-01-01>
```

### royal-decree-1974-04-18 p-eaa5a941b4d0181223921aff (context by lk-0dc93504-8efb-40f8-8f57-b0341169b3d2)

```text
Art. 14. <KB 1989-03-23/30, art. 3, 004; Inwerkingtreding : 1989-01-01> (De werkgever blijft gehouden tot betaling van :
1� het loon voor ��n feestdag die valt in de periode van veertien dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van vijftien dagen tot ��n maand in dienst van de onderneming is gebleven;
2� het loon voor de feestdagen die vallen in de periode van dertig dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van meer dan ��n maand in dienst van de onderneming is gebleven.
Gelden niet als onderbreking van de in het eerste lid bedoelde perioden van tewerkstelling, de dagen waarop gewoonlijk niet wordt gewerkt. Deze dagen worden mee in aanmerking genomen voor de bepaling van de duur van de periode van tewerkstelling.) <KB 1999-05-25/48, art. 1, 005; Inwerkingtreding : 29-06-1999>
Behalve in het geval waarin de arbeidsovereenkomst zou be�indigd worden ten gevolge van een staking, is de bepaling van het eerste lid niet van toepassing wanneer de werknemer de arbeidsovereenkomst be�indigt zonder een dringende reden of wanneer de werkgever ze om een dringende reden be�indigt.
De verplichting tot betaling van het loon houdt in elk geval op zodra de werknemer begint te arbeiden voor een nieuwe werkgever.
```

### unemployment-royal-decree-1991 p-b9e0d9e7c15c333cbc355a35 (context by lk-0dc93504-8efb-40f8-8f57-b0341169b3d2)

```text
Art. 45bis. <Ingevoegd bij KB 2006-07-28/33, art. 2; Inwerkingtreding : 01-08-2006> § 1. Een uitkeringsgerechtigde werkloze kan, in afwijking van de artikelen 44, 45 en 46 met behoud van uitkeringen vrijwilligerswerk in de zin van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers uitoefenen, op voorwaarde dat hij dit voorafgaandelijk schriftelijk aangeeft bij het werkloosheidsbureau.
De voorafgaandelijke aangifte vermeldt de identiteit van de werkloze en van de organisatie, de aard, de duur, de frequentie en de plaats van het werk en de toegekende materiële of financiële voordelen. Zij wordt door beide partijen ondertekend.
Deze voorafgaandelijke aangifte kan terzijde geschoven worden wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens wordt tegengesproken.
§ 2. De directeur kan de uitoefening van de activiteit verbieden of slechts aanvaarden binnen bepaalde perken indien hij vaststelt dat één of meer van de volgende punten vervuld is :
1° de activiteit niet of niet langer de kenmerken vertoont van vrijwilligerswerk als bedoeld in de voormelde wet;
2° de activiteit gezien haar aard, omvang en frequentie of gezien het kader waarin zij wordt uitgeoefend, niet of niet langer de kenmerken vertoont van een activiteit die in het verenigingsleven gewoonlijk door vrijwilligers wordt verricht;
3° de toegekende materiële of financiële voordelen, overeenkomstig de voormelde wet van 3 juli 2005, of van de fiscale wetgeving, niet geneutraliseerd kunnen worden;
4° de beschikbaarheid voor de arbeidsmarkt van de werkloze beduidend zou verminderen, behalve indien de werkloze vrijgesteld is van de verplichting beschikbaar te zijn voor de arbeidsmarkt.5
Het akkoord van de directeur geldt voor onbepaalde duur, behalve indien :
1° de activiteit volgens de aangifte slechts uitgeoefend wordt gedurende een bepaalde duur, in welk geval het akkoord voor een bepaalde duur geldt;
2° de directeur het noodzakelijk acht na verloop van 12 maanden in functie van de criteria opgenomen in het eerste lid opnieuw na te gaan of de activiteit nog als vrijwilligerswerk kan beschouwd worden, in welk geval de aangifte geldt voor een periode van twaalf maanden. In geval van verdere uitoefening van het vrijwilligerswerk na deze twaalf maanden moet de werkloze een nieuwe aangifte indienen overeenkomstig § 1.
Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn.
Een eventuele beslissing houdende een verbod of een beperking, heeft slechts gevolgen voor de toekomst, behalve indien de activiteit niet onbezoldigd was.
De directeur maakt een kopie van zijn beslissing over aan de werkloze en aan de organisatie bedoeld in § 1, tweede lid.
§ 3. Indien de Rijksdienst op eigen initiatief of op vraag van een belanghebbende, op algemene wijze vaststelt dat de betreffende activiteiten beantwoorden aan de definitie van vrijwilligerswerk, dat de uitoefening van de activiteit de beschikbaarheid voor de arbeidsmarkt niet in de weg staat en dat de toegekende materiële of financiële voordelen geen beletsel vormen voor de toekenning van werkloosheidsuitkeringen, dan kan hij op algemene voorafgaandelijke wijze de uitoefening van het vrijwilligerswerk toelaten en vrijstelling van aangifte van de betreffende activiteiten overeenkomstig § 1 verlenen.
```

### unemployment-royal-decree-1991 p-754a243ed6ab447205274a03 (cited by lk-0dc93504-8efb-40f8-8f57-b0341169b3d2)

```text
Art. 46.<KB 2006-07-28/33, art. 3, 154; Inwerkingtreding : 01-08-2006> § 1. Wordt voor de toepassing van artikel 44 inzonderheid als loon beschouwd :
1° het loon gewaarborgd door de wetgeving met betrekking tot de arbeidsovereenkomsten, door een collectieve arbeidsovereenkomst die de onderneming bindt en door de wetgeving betreffende de bezoldiging door een openbare overheid;
2° het loon voor feestdagen, vervangingsdagen van een feestdag en feestdagen of vervangingsdagen tijdens een periode van tijdelijke werkloosheid;
3° het vakantiegeld;
4° de bezoldiging voor een schoolvakantieperiode, ontvangen door de leerkracht, tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap;
5° de vergoeding waarop de werknemer aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, [4 met inbegrip van de vergoedingen in het kader van het niet-concurrentiebeding en van de uitwinningsvergoeding,]4 met uitzondering van de vergoeding wegens morele schade en de vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering;
6° [5 de voordelen die worden toegekend aan de werknemer in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, ongeacht de betalingswijze en het tijdstip waarop deze voordelen worden toegekend;]5
[3 7° de vergoeding bedoeld in artikel 19, § 1, vijfde lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]3
De Minister kan na advies van het beheerscomité bepalen :
1° het tijdstip waarop de werkloze de dagen gedekt door vakantiegeld of door de bezoldiging bedoeld in het eerste lid, 3° en 4° moet uitputten alsmede de wijze waarop het aantal dagen dat door deze bezoldiging gedekt is wordt berekend;
2° in welke gevallen en onder welke voorwaarden het voordeel bedoeld in het eerste lid, 6°, niet als loon wordt beschouwd.
Voor de toepassing van het eerste lid, 5°, wordt beschouwd als een vergoeding voor morele schade, de vergoeding toegekend ter compensatie van de extra-patrimoniale schade die het gevolg is van een foutief gedrag in hoofde van de gewezen werkgever, en die dus niet in de plaats kan treden van de voordelen toegekend in het kader van een normale ontslagregeling.
Voor de toepassing van het eerste lid, 5°, wordt beschouwd als een vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering, de vergoeding of het gedeelte van de vergoeding, toegekend ingevolge de uitdiensttreding van een onvrijwillig werkloze, indien de navermelde voorwaarden vervuld zijn :
- de vergoeding werd door de partijen niet als opzeggingsvergoeding aangemerkt;
- de vergoeding of het gedeelte van de vergoeding kan niet in de plaats treden van de voordelen toegekend in het kader van een normale ontslagregeling, aangezien deze laatste voordelen daadwerkelijk werden toegekend.
[4 ...]4
§ 2. Voor de toepassing van artikel 44 wordt de werknemer geacht een loon te hebben ontvangen voor de dagen inhaalrust.
De mobiliteitsvergoeding die toegekend wordt aan de werkman die ressorteert onder het paritair comité van het bouwbedrijf, wordt niet als loon beschouwd, indien zij betrekking heeft op een dag waarvoor de werkman die het werk niet kan aanvatten, krachtens de uitvoeringsbesluiten van artikel 27, tweede lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, geen recht heeft op loon.
§ 3. Worden voor de toepassing van artikel 44 niet beschouwd als loon, de inkomsten voortvloeiend uit :
1° een mandaat van gemeenteraadslid of een mandaat van provincieraadslid;
```

### unemployment-royal-decree-1991 p-d7957e4052cbcde3a8e9c21c (context by lk-0dc93504-8efb-40f8-8f57-b0341169b3d2)

```text
2° een mandaat van lid van een openbaar centrum voor maatschappelijk welzijn;
3° een functie van rechter in sociale zaken;
4° [8 ...]8
5° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
[6 6° een mandaat van lid van het bijzonder comité voor de sociale dienst, krachtens het Vlaams decreet over het lokaal bestuur van 22 december 2017;]6
[7 7° een mandaat als lid van een adviesorgaan in de culturele sectoren aangewezen door de gemeenschappen krachtens de decreten die die sectoren regelen, of een mandaat als lid van de Commissie Kunstenaars ingesteld bij de programmawet (I) van 24 december 2002, tot een totaalbedrag van 1225,32 euro per jaar toegekend voor één of meerdere mandaten.
Het mandaat wordt aangegeven volgens de regels bepaald door de Rijksdienst op het ogenblik van de uitkeringsaanvraag of later, uiterlijk op de laatste dag van de kalendermaand die volgt op deze van de eerste uitoefening van het mandaat in de loop van een maand waarvoor een werkloosheidsuitkering wordt gevraagd.
Het bedrag van 1225,32 euro wordt gekoppeld aan de spilindex 103,14, geldend op 1 juni 1999 (basis 1996 = 100), volgens de regels bepaald in artikel 113.]7
[1 § 4. Voor de toepassing van § 1, eerste lid, 5°, wordt de vergoeding waarop de werknemer aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, met uitzondering van de vergoeding wegens morele schade en de vergoeding toegekend ter aanvulling van de werkloosheidsuitkering, geacht een aantal maanden te dekken dat wordt vastgesteld overeenkomstig deze paragraaf.
[3 De door de werkgever verschuldigde bedragen, in voorkomend geval samengeteld]3, exclusief het bedrag dat in voorkomend geval toegekend wordt aan de werknemer in toepassing van de wetgeving inzake jaarlijkse vakantie, en exclusief het bedrag dat betrekking heeft op een eindejaarspremie, wordt gedeeld door het normale loon waarop de werknemer gerechtigd zou zijn voor een tewerkstelling gedurende één maand.
Het voormelde resultaat wordt geproportioneerd indien het bedrag betrekking heeft op een periode waarvoor de werknemer normaal recht zou gehad hebben op één van de hierna vermelde uitkeringen, indien de arbeidsovereenkomst niet ware beëindigd :
1° een onderbrekingsuitkering ingevolge een vermindering van de arbeidsprestaties, voor zover de vergoeding die aan de werknemer verschuldigd is, niet werd berekend op het loon dat vooraf gaat aan de vermindering;
2° de deeltijdse werknemer met behoud van rechten die een inkomensgarantie-uitkering geniet;
3° [2 de vrijwillig deeltijdse werknemer die gedurende de werkhervatting in toepassing van artikel 104, § 1bis, gerechtigd is op een inkomensgarantie-uitkering;]2
4° de deeltijdse werknemer bedoeld in het koninklijk besluit van 30 juli 1994 betreffende het halftijds brugpensioen.
De proportionering geschiedt door het voormelde resultaat :
1° te vermenigvuldigen met de factor Q, zoals bedoeld in artikel 99, 1°, en te delen door de wekelijkse arbeidsduur die voorafging aan de vermindering, in de hypothese bedoeld in het vorige lid, 1°;
2° te vermenigvuldigen met de tewerkstellingsbreuk Q/S, zoals bedoeld in artikel 99, 1° en 2°, die geldt op het tijdstip van de uitdiensttreding in de hypotheses bedoeld in het vorige lid, 2° en 4°;
3° te vermenigvuldigen met Q/(S x n/12), in functie van de tewerkstellingsbreuk Q/S, zoals bedoeld in artikel 99, 1° en 2°, die geldt op het tijdstip van de uitdiensttreding, in de hypotheses bedoeld in het vorige lid, 3°. In dit geval correspondeert "n" met het aantal halve uitkeringen waarop de werknemer gerechtigd is overeenkomstig artikel 103.
De rest van het resultaat van de berekening overeenkomstig de vorige leden wordt omgezet naar een aantal kalenderdagen door vermenigvuldiging met 30, waarbij het resultaat van deze laatste berekening wordt afgerond naar de hogere eenheid.]1
```

### rva-infoblad-e21-construction-economic p-0c32fb329a34283647e0ab8c (context by lk-0dc93504-8efb-40f8-8f57-b0341169b3d2)

```text
Hoe en waarom een ASR scenario 5 verrichten?
U verricht de elektronische aangifte via de portaalsite van de sociale zekerheid (http://www.socialsecurity.be > Onderneming> Sociale risico's > ASR > werkloosheid > scenario 5 'Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden') of via batch en u overhandigt een print van de elektronische aangifte aan de arbeider.
Meer informatie over het invullen van de factor Q en S en het theoretisch gemiddeld brutoloon, vindt u in het infoblad voor werkgevers nr. E14 ‘Het formulier C4 - werkloosheidsbewijs’.
U vermeldt het aantal uren dat de arbeider tijdelijk werkloos is gesteld samen met de gepaste code naargelang van de aard van tijdelijke werkloosheid.
Aan de hand van de controlekaart C 3.2A en de ASR scenario 5, kunnen de uitbetalingsinstelling en de RVA het aantal uitkeringen berekenen waarop de arbeider recht heeft.
```

### rva-infoblad-e21-construction-economic p-629c0ca711e62f962f1efa17 (cited by lk-0dc93504-8efb-40f8-8f57-b0341169b3d2)

```text
Welke dagen mag u niet opgeven als dagen tijdelijke werkloosheid?
U mag de arbeiders niet tijdelijk werkloos stellen op de volgende dagen:
wettelijke feestdagen (of de vervangingsdagen ervan) die gelegen zijn in een periode van tijdelijke werkloosheid. U moet loon betalen voor die dagen. Voor een aantal feestdagen (afhankelijk van het aantal dagen tijdelijke werkloosheid tijdens het betrokken kalenderjaar), geniet u een vermindering van sociale bijdragen;
dagen waarvoor u loon (bv. 7 dagen loon in geval van laattijdige mededeling zonder regularisatie) of gewaarborgd dagloon (in toepassing van artikel 27 van de wet op de arbeidsovereenkomsten) moet betalen;
dagen waarop de arbeider normaal niet werkt (bv. zaterdag als dat de normale inactiviteitsdag is);
volledig verworven inhaalrustdagen waarop de arbeider recht heeft ingevolge arbeid op een zondag, een feestdag of het presteren van overuren. De arbeider moet eerst die dagen inhaalrust uitputten alvorens hij tijdelijk werkloos kan worden gesteld wegens economische oorzaken (artikel 51 bis van de wet op de arbeidsovereenkomsten). Dat geldt ook voor volledige inhaalrustdagen verworven ingevolge overschrijdingen van de arbeidsduur in het kader van de invoering van flexibele arbeidsregelingen.
De volgende inhaalrustdagen moeten niet eerst worden uitgeput:
inhaalrust die niet ten minste een volledige dag bedraagt;
inhaalrust – individueel of collectief vastgelegd – toegekend in het kader van arbeidsduurvermindering.
Opgelet: u kan de arbeider slechts tijdelijk werkloos stellen voor een volledige arbeidsdag, d.w.z. voor het totaal aantal uren waarop hij normaal die dag zou hebben gewerkt. Zo is het bijvoorbeeld niet mogelijk een arbeider, die normaal 8 uur per dag werkt, voor 4 uur tijdelijk werkloos te stellen.
```

### rva-infoblad-e21-construction-economic p-ed711ae820276c04beac6130 (context by lk-0dc93504-8efb-40f8-8f57-b0341169b3d2)

```text
Hoeveel ASR scenario's 5 moet u verrichten?
U levert in principe slechts één formulier af of doet slechts één ASR per maand en per arbeider, ook indien er in de loop van de maand meerdere vormen van tijdelijke werkloosheid zijn.
```

### royal-decree-2001-01-25 p-03673d47b0730b3e3aeafe67 (context by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9)

```text
Art. 4nonies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> Wanneer de werken op
de tijdelijke of mobiele bouwplaats door één enkele aannemer worden uitgevoerd, moet, behalve in geval van
overmacht, de verplichting bedoeld in artikel 4decies worden nageleefd van zodra zich onvoorziene
omstandigheden voordoen die de aannemer of de opdrachtgever ertoe aanzetten beroep te doen op één of
meerdere bijkomende aannemers.
```

### royal-decree-2001-01-25 p-623820c552ae4b32b154f967 (cited by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9)

```text
Art. 4decies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> § 1. Vóór het begin van
de uitvoering van de werken op de tijdelijke of mobiele bouwplaats stelt de bouwdirectie belast met de controle
op de uitvoering één coördinator-verwezenlijking aan.
```

### royal-decree-2001-01-25 p-1a9b39c769ce1c083b251f97 (cited by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9)

```text
§ 2. Bij ontstentenis van een bouwdirectie belast met de controle op de uitvoering valt, de in § 1 bedoelde
verplichting ten laste van :
1° de bouwdirectie belast met de uitvoering;
2° ingeval er meerdere bouwdirecties belast met de uitvoering zijn, de bouwdirectie die als eerste een
overeenkomst afsluit met de opdrachtgevers;
3° ingeval er meerdere bouwdirecties belast met de uitvoering zijn, en waarbij geen bouwdirectie, noch haar
aannemers of haar onderaannemers gelijktijdig met andere bouwdirecties, hun aannemers of onderaannemers
op de bouwplaats tussenkomen, de bouwdirectie die als eerste op de bouwplaats tussenkomt; bij beëindiging
van haar tussenkomst gaat voormelde verplichting over naar de volgende bouwdirectie tot beëindiging van haar
tussenkomst en gaat alzo verder over van de ene bouwdirectie op de volgende, tot de beëindiging van het
project.
De in vorig lid, 3°, bedoelde bouwdirectie die haar tussenkomst beëindigt, maakt de instrumenten bij de
coördinatie met de nodige toelichtingen, over aan de bouwdirectie die haar opvolgt. Indien deze bouwdirectie
door haar niet gekend is, maakt zij de instrumenten bij de coördinatie met een schriftelijke toelichting over aan de
opdrachtgever, die deze bewaart en ter beschikking houdt van de volgende tussenkomende bouwdirectie.
Indien de instrumenten bij de coördinatie hen niet verstrekt worden, vragen de in het eerste lid, 3°, bedoelde
bouwdirecties die niet als eerste op de bouwplaats tussenkomen, deze op bij al naargelang het geval, de
voorgaande bouwdirectie of de opdrachtgever.
(§ 2bis. In afwijking van § 1 en § 2, mag een opdrachtgever die werkgever is, de verplichting van de
Pagina 6 van 37 Copyright Belgisch S taatsblad 18-04-2023
```

### royal-decree-2001-01-25 p-2137592871ac992feaa1e6bb (cited by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9)

```text
bouwdirectie belast met de controle op de uitvoering, respectievelijk de bouwdirectie of de bouwdirecties belast
met de uitvoering te zijnen laste nemen. In dit geval vervult de opdrachtgever alle verplichtingen van deze
bouwdirectie of bouwdirecties bedoeld in deze onderafdeling.) <KB 2006-03-22/45, art. 2, 006; Inwerkingtreding
: 22-04-2006>
```

### royal-decree-2001-01-25 p-8b1c726b0d922265b3cde408 (context by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9)

```text
§ 3. De functie van coördinator-verwezenlijking wordt uitgeoefend door :
1° hetzij een architect die voldoet aan de bepalingen van artikel 65ter, § 1;
2° hetzij een coördinator-verwezenlijking die voldoet aan de bepalingen van artikel 65ter, § 1;
3° hetzij een bouwdirectie belast met de uitvoering of een aannemer die voldoen aan de bepalingen van artikel
65ter, § 2.
```

### royal-decree-2001-01-25 p-76f01e0f552e04a22ac31050 (cited by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9)

```text
Art. 4undecies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> Behalve in geval van
overmacht mogen de werken op de tijdelijke of mobiele bouwplaatsen slechts aangevat of verdergezet worden
na de aanstelling van de coördinator-verwezenlijking.
```

### royal-decree-2001-01-25 p-7c9fa23e110ce2cbde8bea54 (context by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9)

```text
Art. 4duodecies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> § 1. De
bouwdirectie belast met de aanstelling van de coördinator-verwezenlijking ziet er op toe dat deze in het bezit
gesteld wordt van een exemplaar van het veiligheids- en gezondheidsplan, van het eventuele coördinatiedagboek
en van het postinterventiedossier.
```

### royal-decree-2001-01-25 p-93ef710549dbb421bd71f71e (cited by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9, lk-4610a32d-2f0a-4211-a6e2-bdf5c3cf092b, lk-ce9fe105-5271-4f7c-b52a-b0f0dda61673)

```text
27-01-2005>
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
Pagina 4 van 37 Copyright Belgisch S taatsblad 18-04-2023
meerdere aannemers.) <KB 2005-01-19/31, art. 3, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-0c7d82b1610b5e55622f4b02 (cited by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9, lk-4610a32d-2f0a-4211-a6e2-bdf5c3cf092b, lk-ce9fe105-5271-4f7c-b52a-b0f0dda61673)

```text
Art. 4. <KB 2005-01-19/31, art. 3, 004; Inwerkingtreding : 27-01-2005> § 1. De bepalingen van deze afdeling
zijn van toepassing op de tijdelijke of mobiele bouwplaatsen die betrekking hebben op bouwwerken waarvan de
totale oppervlakte kleiner is dan 500 m2 en waar werken worden uitgevoerd door ten minste twee aannemers,
die tegelijkertijd of achtereenvolgens tussenkomen.
```

### royal-decree-2001-01-25 p-2d8ef1a82ce644a9fe965346 (cited by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9)

```text
§ 2. Het bouwen en het afbreken van bouwwerken opgenomen in de lijst vastgesteld in de bijlage V zijn van de
toepassing van de bepalingen van deze afdeling uitgesloten.
Onderafdeling I. - De coördinatie van het ontwerp van het bouwwerk. <Ingevoegd bij KB 2005-01-19/31, art. 3;
Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-8cd18be837c0324bcaffcc77 (context by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9)

```text
Art. 4bis. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> Behalve indien met
zekerheid vaststaat dat de werken op de tijdelijke of mobiele bouwplaats door één enkele aannemer zullen
worden uitgevoerd, stelt de bouwdirectie belast met het ontwerp tijdens de studiefase van het ontwerp van het
bouwwerk één coördinator-ontwerp aan.
(In afwijking van vorig lid mag een opdrachtgever die werkgever is, de verplichting van de bouwdirectie belast
met het ontwerp te zijnen laste nemen. In dit geval vervult de opdrachtgever alle verplichtingen van de
bouwdirectie belast met het ontwerp bedoeld in deze onderafdeling.) <KB 2006-03-22/45, art. 1, 006;
Inwerkingtreding : 22-04-2006>
Indien het ontwerp van het bouwwerk de medewerking van een architect wettelijk vereist, wordt de functie van
coördinator-ontwerp uitgeoefend door :
1° hetzij een architect die voldoet aan de bepalingen van artikel 65ter, § 1;
2° hetzij een coördinator-ontwerp die voldoet aan de bepalingen van artikel 65ter, § 1;
3° hetzij een coördinator-verwezenlijking met een continue praktische beroepservaring van ten minste drie jaar
als coördinator-verwezenlijking en die voldoet aan de bepalingen van artikel 65ter, § 1.
Indien het ontwerp van het bouwwerk wettelijk niet de medewerking van een architect vereist, wordt de functie
van coördinator-ontwerp uitgeoefend door :
1° hetzij één van de in het tweede lid bedoelde personen;
2° hetzij een bouwdirectie belast met de uitvoering of een aannemer die voldoen aan de bepalingen van, al
naargelang het geval, artikel 65quater, § 2 of artikel 65quinquies, 3°.
```

### royal-decree-2001-01-25 p-d373101465cbb81e6d192977 (cited by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9, lk-3f2a5045-aaa5-4cd8-991a-866a61859b51, lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277, lk-b2f64488-2aca-4267-8af3-666367cc816c)

```text
Art. 4septiesdecies. <ingevoegd bij KB 2005-01-19/31, art. 5; Inwerkingtreding : 27-01-2005> § 1. De
bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden
uitgevoerd door ten minste twee aannemers, die tegelijkertijd of achtereenvolgens tussenkomen en die
betrekking hebben op bouwwerken waarvan de totale oppervlakte gelijk is aan of groter dan 500 m2.
```

### royal-decree-2001-01-25 p-b4b9f45ce052e83bdbb972fd (cited by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9, lk-3f2a5045-aaa5-4cd8-991a-866a61859b51, lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277, lk-b2f64488-2aca-4267-8af3-666367cc816c)

```text
§ 2. Het bouwen en het afbreken van bouwwerken opgenomen in de lijst vastgesteld in de bijlage V wordt
gelijkgesteld met de tijdelijke of mobiele bouwplaatsen bedoeld in § 1, ongeacht de totale oppervlakte van het
bouwwerk.
De Minister bevoegd inzake het welzijn op het werk kan de in vorig lid bedoelde lijst wijzigen.
Onderafdeling I. - De coördinatie van het ontwerp van het bouwwerk.
```

### royal-decree-2001-01-25 p-a30cb54e8f99c90d521a8185 (cited by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9, lk-3f2a5045-aaa5-4cd8-991a-866a61859b51, lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277, lk-b2f64488-2aca-4267-8af3-666367cc816c)

```text
Art. 5. (...) Behalve indien met zekerheid vaststaat dat de werken op de tijdelijke of mobiele bouwplaats door één
enkele aannemer zullen worden uitgevoerd, stelt de opdrachtgever tijdens de studiefase van het ontwerp van het
bouwwerk één coördinator-ontwerp aan. <KB 2005-01-19/31, art. 6, 004; Inwerkingtreding : 27-01-2005>
Wanneer op een zelfde plaats gelijktijdig bouwwerken of werken van burgerlijke bouwkunde worden uitgevoerd
voor rekening van meerdere opdrachtgevers, stellen zij tijdens de studiefase van het ontwerp van het bouwwerk
één gemeenschapplijke coördinator-ontwerp aan via een schriftelijke overeenkomst.
```

### royal-decree-2001-01-25 p-ac8fda2df48d5831f9ca8471 (context by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9, lk-3f2a5045-aaa5-4cd8-991a-866a61859b51, lk-b2f64488-2aca-4267-8af3-666367cc816c)

```text
artikel 58, § 4, eerste lid, 4°, b;
2° daartoe werken de organisatoren van deze examens een pakket uit van ten minste tien verschillende
opgaven van praktijkgevallen van tijdelijke of mobiele bouwplaatsen waar een coördinatiestructuur vereist is in
uitvoering van artikel 37, eerste lid.
De opgaven zijn derwijze opgesteld dat zij de nodige elementen en randvoorwaarden bevatten, opdat een
examinandus op basis hiervan een praktijkgeval van coördinatieproject kan uitwerken;
3° de examinandus selecteert uit het pakket voorgestelde opgaven, aan de hand van een blinde keuze, een
opgave die hij tot coördinatieproject uitwerkt;
4° de examinandus verdedigt zijn coördinatieproject voor de examenjury binnen een termijn van minimum
vijftien kalenderdagen, die de dertig kalenderdagen evenwel niet overschrijdt;
5° de organisatoren van de examens wijzigen de opgaven voldoende frequent om verspreiding ervan te
vermijden.
B. Voor de erkende cursus van de specifieke aanvullende vorming en het erkend specifiek examen van niveau
B, gelden de volgende nadere regelen :
1° slechts examinandi die geslaagd zijn voor het deel van het examen, bedoeld in artikel 58, § 3, eerste lid, 4°, a,
respectievelijk het deel van het examen, bedoeld in artikel 58, § 4, eerste lid, 4°, a, worden toegelaten een
coördinatieproject op te stellen en te verdedigen, zoals bedoeld in artikel 58, § 3, eerste lid, 4°, b, respectievelijk
```

### royal-decree-2001-01-25 p-ea095dfc416ed0905b5a8a78 (cited by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9, lk-3f2a5045-aaa5-4cd8-991a-866a61859b51, lk-b2f64488-2aca-4267-8af3-666367cc816c)

```text
artikel 58, § 4, eerste lid, 4°, b;
2° daartoe werken de organisatoren van deze examens een pakket uit van ten minste tien verschillende
opgaven van praktijkgevallen van tijdelijke of mobiele bouwplaatsen waar geen coördinatiestructuur vereist is in
uitvoering van artikel 37, eerste lid.
De opgaven zijn derwijze opgesteld dat zij de nodige elementen en randvoorwaarden bevatten, opdat een
examinandus op basis hiervan een praktijkgeval van coördinatieproject kan uitwerken;
3° de examinandus selecteert uit het pakket voorgestelde opgaven, aan de hand van een blinde keuze, een
opgave die hij tot coördinatieproject uitwerkt;
4° de examinandus verdedigt zijn coördinatieproject voor de examenjury binnen een termijn van minimum
vijftien kalenderdagen, die de dertig kalenderdagen evenwel niet overschrijdt;
5° de organisatoren van de examens wijzigen de opgaven voldoende frequent om verspreiding ervan te
vermijden.
----------
(1)<KB 2018-09-06/13, art. 51, 010; Inwerkingtreding : 01-01-2017>
Art. N5. Bijlage V. - Lijst van bouwwerken bedoeld in artikel 4septies decies, § 2. <Ingevoegd bij KB 2005-01-
19/31, art. 41; Inwerkingtreding : 27-01-2005>
1° de bruggen, tunnels, viaducten;
2° de aquaducten, watertorens;
3° de torens, pylonen;
4° fabriekschouwen."
```

### royal-decree-2001-01-25 p-1e092bcd5a8b9b7e89490e66 (context by lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9, lk-3f2a5045-aaa5-4cd8-991a-866a61859b51, lk-b2f64488-2aca-4267-8af3-666367cc816c)

```text
Pagina 37 van 37 Copyright Belgisch S taatsblad 18-04-2023
```

### royal-decree-2001-01-25 p-f3175e5f543a43c55c290c75 (context by lk-3f2a5045-aaa5-4cd8-991a-866a61859b51, lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277, lk-b2f64488-2aca-4267-8af3-666367cc816c)

```text
Art. 4sexiesdecies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> De opdracht van
de coördinator-verwezenlijking wordt beëindigd door de overdracht van de documenten bedoeld in artikel
4quinquies decies, 5°.
Afdeling III. - (Bouwwerken met een totale oppervlakte gelijk aan of groter dan 500 m2 of die behoren tot de
bijlage V, en waar werken worden uitgevoerd door meerdere aannemers.) <KB 2005-01-19/31, art. 4, 004;
Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-69a981be0443adcdc99245c7 (cited by lk-3f2a5045-aaa5-4cd8-991a-866a61859b51, lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277)

```text
Art. 14. Wanneer de werken op de tijdelijke of mobiele bouwplaatsen door één enkele aannemer worden
uitgevoerd, moet, behalve in geval van overmacht, de verplichting bedoeld in artikel 15 (...) worden nageleefd van
zodra zich onvoorziene omstandigheden voordoen die de aannemer of de opdrachtgever ertoe aanzetten
beroep te doen op één of meerdere bijkomende aannemers. <KB 2005-01-19/31, art. 11, 004; Inwerkingtreding
: 27-01-2005>
```

### royal-decree-2001-01-25 p-3ab875aa13c34c85a6763737 (cited by lk-3f2a5045-aaa5-4cd8-991a-866a61859b51, lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277)

```text
Art. 15. (...) Vóór het begin van de uitvoering van de werken op de tijdelijke of mobiele bouwplaatsen stelt de
opdrachtgever één coördinator-verwezenlijking aan. <KB 2005-01-19/31, art. 12, 004; Inwerkingtreding : 27-01-
2005>
Wanneer op een zelfde plaats gelijktijdig bouwwerken of werken van burgerlijke bouwkunde worden uitgevoerd
voor rekening van meerdere opdrachtgevers, stellen zij vóór het begin van de uitvoering van de werken één
gemeenschappelijke coördinator-verwezenlijking aan via een schriftelijke overeenkomst.
Pagina 9 van 37 Copyright Belgisch S taatsblad 18-04-2023
```

### royal-decree-2001-01-25 p-7e6afc9f2d309c35ccf3c8ec (context by lk-3f2a5045-aaa5-4cd8-991a-866a61859b51, lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277)

```text
§ 2. (...) <KB 2005-01-19/31, art. 12, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-12054195befbcb4ab8dd20e4 (context by lk-3f2a5045-aaa5-4cd8-991a-866a61859b51)

```text
Art. 16. § 1. De opdrachtgever kan een oproep doen tot kandidaten voor de functie van coördinator-
verwezenlijking aan de hand van een bestek dat specifiek is opgesteld voor de uitoefening van de
coördinatieopdracht.
De opdrachtgever die evenwel een oproep tot kandidaten voor de functie van coördinator-verwezenlijking doet
aan de hand van een voor de opdracht van de werken opgesteld bestek, moet alle taken in verband met de
coördinatieopdracht beschrijven in een afzonderlijke post van dit bestek.
```

### royal-decree-2001-01-25 p-a6b12989051b9871e14a1cd4 (cited by lk-3f2a5045-aaa5-4cd8-991a-866a61859b51)

```text
§ 2. Behalve in geval van overmacht mogen de werken op de tijdelijke of mobiele bouwplaatsen slechts aangevat
of verdergezet worden na de aanstelling van de coördinator-verwezenlijking.
```

### royal-decree-2001-01-25 p-342aad87f9d2493660fbeae6 (context by lk-3f2a5045-aaa5-4cd8-991a-866a61859b51)

```text
Art. 17. § 1. De (opdrachtgevers) zien er op toe dat die coördinator in het bezit gesteld wordt van een
exemplaar van het veiligheids- en gezondheidsplan, van het coördinatiedagboek en van het
postinterventiedossier. <KB 2005-01-19/31, art. 13, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-34cdaf24face9d2c58c859b6 (cited by lk-4610a32d-2f0a-4211-a6e2-bdf5c3cf092b, lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
§ 2. Dit besluit is niet van toepassing op :
1° de boor- en winningswerkzaamheden in de winningsindustrieën;
2° de montage van installaties, inzonderheid, productie-, transformatie-, transport- en behandelingsinstallaties
en de tussenkomsten op deze installaties, met uitzondering van de werken bedoeld in § 1, 6°, en van de werken
Pagina 3 van 37 Copyright Belgisch S taatsblad 18-04-2023
die betrekking hebben op de funderingen, op de beton- en de metselwerken en op de dragende structuren;
3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de
opdrachtgever werknemers tewerkstelt.
De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°.
```

### royal-decree-2001-01-25 p-4f77171c3a75f2a18bd8f873 (cited by lk-4610a32d-2f0a-4211-a6e2-bdf5c3cf092b, lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155, lk-ce9fe105-5271-4f7c-b52a-b0f0dda61673)

```text
Art. 3. Voor de toepassing van dit besluit, wordt verstaan onder :
1° "wet" : de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun
werk;
2° "tussenkomende partij" : elke persoon bedoeld in artikel 14 van de wet, met uitzondering van de
werknemers;
3° "coördinator-ontwerp" : "coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het
ontwerp van het bouwwerk", bedoeld in de wet;
4° "coördinator-verwezenlijking" : "coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het
bouwwerk", bedoeld in de wet.
(5° "totale oppervlakte van een bouwwerk" : de som van de horizontaal gemeten oppervlaktes van de
verschillende niveaus van het te verwezenlijken bouwwerk.
Maken deel uit van eenzelfde bouwwerk, alle al dan niet aan elkaar palende constructies die deel uitmaken van
eenzelfde project.
De oppervlakte van de niveaus wordt berekend tussen de buitenwanden, de oppervlakte ingenomen door de
wanden zelf inbegrepen.
Op de niveaus waar de buitenwanden van een bouwwerk of van een deel ervan, geheel of gedeeltelijk afwezig
zijn, of in de gevallen waar het bouwwerk van dergelijke aard is dat het niet toelaat één of meer niveaus te
definiëren, worden de oppervlaktes begrensd door de verticale projectie van de buitenste contouren van het
bouwwerk.
Op de plaatsen waar openingen in de vloer van een niveau zijn aangebracht, inzonderheid voor de
```

### royal-decree-2001-01-25 p-88ce35842f9d6692666c258e (cited by lk-4610a32d-2f0a-4211-a6e2-bdf5c3cf092b, lk-ce9fe105-5271-4f7c-b52a-b0f0dda61673)

```text
verwezenlijking van een atrium of voor de doorgang van trappen, liften of technische leidingen, worden de
oppervlaktes van deze openingen opgeteld bij de vloeroppervlaktes.
De dakvlakken die uitsluitend de functie van dakbedekking hebben worden niet opgenomen in de berekening
van de totale oppervlakte van het bouwwerk.
Worden evenmin opgenomen in de berekening van de totale oppervlakte van het bouwwerk, de oppervlaktes
van de grondwerken die uitsluitend uitgevoerd worden om de verwezenlijking van een bouwwerk mogelijk te
maken.
Bij verbouwing, uitbreiding, gedeeltelijke wederopbouw, of afbraak van een bouwwerk worden voor de
berekening van de totale oppervlakte van het bouwwerk, per niveau, enkel de oppervlaktes in rekening gebracht
van de lokalen of zones waar één of meer van de werken, opgesomd in artikel 2, § 1, worden uitgevoerd.
6° "veiligheids- en gezondheidsplan" : document of het geheel van documenten waarvan de inhoud
beantwoordt aan de bijlage I, deel A, en dat de op basis van risicoanalyses vastgestelde preventiemaatregelen
bevat ter voorkoming van de risico's waaraan de werknemers kunnen blootgesteld worden als gevolg van :
a) de aard van het bouwwerk;
b) de wederzijdse inwerking van activiteiten van de diverse tussenkomende partijen die tegelijkertijd op de
tijdelijke of mobiele bouwplaats aanwezig zijn;
c) de opeenvolging van activiteiten van de diverse tussenkomende partijen op een tijdelijke of mobiele
bouwplaats wanneer een tussenkomst, na het beëindigen ervan, risico's laat bestaan voor de andere
tussenkomende partijen die later zullen tussenkomen;
d) de wederzijdse inwerking van alle installaties of alle andere activiteiten op of in de nabijheid van de site waar
```

### royal-decree-2001-01-25 p-9d7c36e1fae7b94acc23d946 (cited by lk-4610a32d-2f0a-4211-a6e2-bdf5c3cf092b, lk-ce9fe105-5271-4f7c-b52a-b0f0dda61673)

```text
de tijdelijke of mobiele bouwplaats is gevestigd, inzonderheid het openbaar of privaat goederen- of
personenvervoer, het aanvatten of de voortzetting van het gebruik van een gebouw of de voortzetting van
eender welke exploitatie;
e) de uitvoering van mogelijke latere werkzaamheden aan het bouwwerk;
7° "coördinatiedagboek" : document of geheel van documenten waarvan de inhoud beantwoordt aan de bijlage
I, deel B, en dat door de coördinator wordt bijgehouden en dat de gegevens en bemerkingen vermeldt
betreffende de coördinatie en gebeurtenissen op de bouwplaats;
8° "postinterventiedossier" : dossier waarvan de inhoud beantwoordt aan de bijlage I, deel C, en dat de voor de
veiligheid en de gezondheid nuttige elementen bevat waarmee bij eventuele latere werkzaamheden moet worden
rekening gehouden en dat aangepast is aan de kenmerken van het bouwwerk;
9° "coördinatiestructuur" : orgaan waarvan de samenstelling beantwoordt aan de bijlage I, deel D, en dat
bijdraagt tot de organisatie van de coördinatie inzake veiligheid en gezondheid op de bouwplaats door
inzonderheid :
a) te zorgen voor de vereenvoudiging van de informatie en de raadpleging van de verschillende tussenkomende
partijen evenals van hun onderlinge communicatie;
b) te zorgen voor een efficiënt overleg tussen de tussenkomende partijen omtrent de toepassing van de
preventiemaatregelen op de bouwplaats;
c) te zorgen voor de regeling van elke betwisting of onduidelijkheid inzake de naleving van de
preventiemaatregelen op de bouwplaats;
d) adviezen inzake veiligheid en gezondheid uit te brengen.) <KB 2005-01-19/31, art. 2, 004; Inwerkingtreding :
```

### royal-decree-2001-01-25 p-fda5297d4e5befc15e6e61c9 (context by lk-4dfd8f8a-eb70-4246-91cc-f3a10763a277)

```text
Art. 13. De coördinatie, uitgevoerd in de loop van het ontwerp van het bouwwerk, wordt tijdens de
verwezenlijking van het bouwwerk niet verdergezet, wanneer alle werken door één enkele aannemer worden
uitgevoerd.
In dit geval passen de opdrachtgever en de aannemer de voorschriften van de artikelen 42 en 43 toe.
```

### royal-decree-2001-01-25 p-b2a40388aa5d26d62593c74e (context by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Art. 50quinquies. [1 De inhoud en de nadere regels betreffende de in artikel 50bis bedoelde
basisveiligheidsopleiding kunnen vastgesteld worden in een collectieve arbeidsovereenkomst die gesloten wordt
in elk paritair comité dat bevoegd is voor de werkgevers en werknemers die activiteiten uitvoeren op de
bouwplaats, waardoor zij vallen onder het ressort van dat paritair comité.
Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve
arbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het
volgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de
basisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven.
Indien de in het eerste lid bedoelde paritaire comités beschikken over een sectorale vormingsinstelling, kan
deze instelling belast worden met het organiseren en geven van deze basisveiligheidsopleiding
De vormingsinstellingen bedoeld in het derde lid zijn verplicht om ook zelfstandigen toe te laten tot de
basisveiligheidsopleiding die zij verstrekken.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-b9ec8569322046c04afae798 (cited by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Art. 50sexies. [1 Teneinde hun eigen welzijn op het werk alsook dat van de andere op de tijdelijke of mobiele
bouwplaats aanwezige personen te vrijwaren, volgen de zelfstandigen en de werkgevers, die zelf een
beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en
kunnen zij op elk ogenblik aantonen dat de door hen gevolgde opleiding beantwoordt aan de in artikel 50bis, § 1,
derde lid, beoogde doelstellingen.
De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-7aa60028a47ea8f1f503c0e7 (cited by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1
tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt
voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op
tijdelijke of mobiele bouwplaatsen vastgesteld in een andere lidstaat van de Europese Unie:
1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun
werknemers;
2° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie en die zelf een
beroepsactiviteit op de bouwplaats uitoefenen;
3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie.
Indien werkgevers die zelf een beroepsactiviteit op de bouwplaats uitoefenen, werknemers van werkgevers of
zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie er voor kiezen, geheel of gedeeltelijk,
Pagina 17 van 37 Copyright Belgisch S taatsblad 18-04-2023
een basisveiligheidsopleiding te volgen die georganiseerd wordt door een in artikel 50quinquies, derde lid
bedoelde vormingsinstelling worden zij bij de toepassing van de bepalingen vastgesteld in een collectieve
arbeidsovereenkomst, zoals bedoeld in artikel 50quinquies, op dezelfde wijze behandeld als de Belgische
werkgever, werknemers en zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (cited by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te
beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is
vervuld:
1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het
volgen van een andere opleiding;
2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven
Pagina 16 van 37 Copyright Belgisch S taatsblad 18-04-2023
door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (context by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (context by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```

### royal-decree-2001-01-25 p-690f0c25662182ebc683aafa (context by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Art. 51. In geval van gelijktijdige of achtereenvolgende aanwezigheid op eenzelfde bouwplaats van minstens
twee aannemers, met inbegrip van de zelfstandigen, moeten deze samenwerken bij de uitvoering van de
maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk.
Rekening houdend met de aard van de activiteiten, coördineren de aannemers hun optreden met het oog op de
voorkoming van en de bescherming tegen beroepsrisico's.
Wanneer het gaat om werkgevers moeten deze hun respectievelijke werknemers en hun vertegenwoordigers
over deze risico's en de preventiemaatregelen inlichten.
```

### royal-decree-2023-04-07 p-b1e84b8714e043461d9307fc (context by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Art. 2. - In bijlage I, deel A, afdeling III Niet limitatieve lijst van de preventieregels en -maatregelen bedoeld in afdeling I, eerste lid, 3�, a., bij hetzelfde besluit worden de volgende wijzigingen aangebracht:
1� In punt 7� worden de woorden "evenals de algemene regels betreffende het verspreiden van informatie, instructies en bevelen aan deze personen" vervangen door de woorden "evenals de algemene regels betreffende de verbale en non-verbale communicatie op de bouwplaats en de algemene regels inzake het toezicht op de tenuitvoerlegging ervan, inzonderheid, met het oog op:
a) het verspreiden van informatie, instructies en bevelen aan deze personen, zodat deze te allen tijde begrepen worden en daadwerkelijk kunnen worden toegepast;
b) de mogelijkheid voor deze personen om zich door middel van geschikte communicatiemiddelen verstaanbaar te maken;
c) het maken van praktische afspraken over de communicatie en verstaanbaarheid, wanneer deze personen zich in een meertalige omgeving bevinden."
2� In punt 8� worden de woorden "evenals deze betreffende de informatie van de werknemers en het verspreiden van de instructies die voor hen bestemd zijn" vervangen door de woorden "evenals algemene regels betreffende de verbale en non-verbale communicatie op de bouwplaats, inzonderheid met het oog op:
a) het verspreiden van informatie, instructies en bevelen aan de werknemers, zodat deze te allen tijde begrepen worden en daadwerkelijk kunnen worden toegepast;
b) de mogelijkheid voor deze werknemers om zich door middel van geschikte communicatiemiddelen verstaanbaar te maken;
c) het maken van praktische afspraken over de communicatie en verstaanbaarheid, wanneer deze werknemers zich in een meertalige omgeving bevinden."
```

### royal-decree-2023-04-07 p-6fe996fac710615354b96193 (cited by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Art. 3. - Dit besluit treedt in werking op 15 april 2023.
Zonder afbreuk te doen aan de toepassing van de bepaling van artikel 50bis, � 2 van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, dienen de personen die op 15 april 2023 reeds werkzaam zijn op tijdelijke of mobiele bouwplaatsen de basisveiligheidsopleiding te hebben gevolgd uiterlijk op 15 april 2024.
```

### royal-decree-2023-04-07 p-070ee5fd3b249d801c1a803e (context by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Art. 4. - De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### royal-decree-2001-01-25 p-2b0ced39872dcafd6ed0587d (context by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werknemers en de daarmee gelijkgestelde
personen bedoeld in artikel 2, § 1, van de wet, evenals op de personen die betrokken zijn bij de werkzaamheden
betreffende tijdelijke of mobiele bouwplaatsen bedoeld in artikel 2, § 2, en artikel 14 van de wet.
```

### royal-decree-2001-01-25 p-9cb2071bf41fe9e9ee327f83 (cited by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Art. 2. § 1. Dit besluit is van toepassing op de tijdelijke of mobiele bouwplaatsen, namelijk de plaatsen waar de
volgende bouwwerken of werken van burgerlijke bouwkunde worden uitgevoerd :
1° graafwerken;
2° grondwerken;
3° funderings- en verstevigingswerken;
4° waterbouwkundige werken;
5° wegenwerken;
6° plaatsing van nutsleidingen, inzonderheid, riolen, gasleidingen, elektriciteitskabels, en tussenkomsten op
deze leidingen, voorafgegaan door andere in deze paragraaf bedoelde werken;
7° bouwwerken;
8° montage en demontage van, inzonderheid, geprefabriceerde elementen, liggers en kolommen;
9° inrichtings- of uitrustingswerken;
10° verbouwingswerken;
11° vernieuwbouw;
12° herstellingswerken;
13° ontmantelingswerken;
14° sloopwerken;
15° instandhoudingswerken;
16° onderhouds-, schilder- en reinigingswerken;
17° saneringswerken;
```

### royal-decree-2001-01-25 p-6b6a8712294abc2b1d4bb171 (context by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
18° afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten 1° tot 17°.
```

### royal-decree-2001-01-25 p-4b469f829a0567f0f3901665 (context by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Art. 43. § 1. (Een postinterventiedossier wordt opgesteld overeenkomstig de bepalingen van artikel 36.) <KB
2005-01-19/31, art. 34, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-7c382cb9ff13a4bfe59dbd07 (cited by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
§ 2. Het in § 1 bedoelde postinterventiedossier wordt opgesteld door de opdrachtgever of door een door hem
aangestelde derde.
De opdrachtgever ziet er tevens op toe dat het postinterventiedossier wordt aangepast aan de eventuele
wijzigingen die tijdens de verwezenlijking van het bouwwerk aan het project worden aangebracht.
Afdeling VI. - Bepalingen van toepassing op alle bouwplaatsen.
Onderafdeling I. - Toepassingsgebied.
```

### royal-decree-2001-01-25 p-fb79ae6eddbc42fb278404ff (context by lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155)

```text
Art. 44. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar
werken door één of meerdere aannemers worden uitgevoerd.
Onderafdeling II. - Voorafgaande kennisgeving.
```

### royal-decree-2001-01-25 p-38e66059a38d70cbfdddf3b5 (context by lk-5704440a-0572-4ec2-b9c0-4db1c1f05d19)

```text
Art. 30.De opdrachtgever neemt de nodige maatregelen opdat het veiligheids- en gezondheidsplan deel zou
uitmaken van, al naargelang het geval, het bijzonder bestek, de prijsaanvraag of de contractuele documenten en
daarin als een afzonderlijk en als dusdanig betiteld deel wordt opgenomen.
Opdat de maatregelen vastgesteld in het veiligheids- en gezondheidsplan daadwerkelijk zouden kunnen
toegepast worden bij de uitvoering van de werken, zorgt hij ervoor dat :
1° de kandidaten bij hun offertes een document voegen dat verwijst naar het veiligheids- en gezondheidsplan
en waarin zij beschrijven op welke wijze zij het bouwwerk zullen uitvoeren om rekening te houden met dit
Pagina 12 van 37 Copyright Belgisch S taatsblad 18-04-2023
veiligheids- en gezondheidsplan;
2° de kandidaten bij hun offertes een afzonderlijke prijsberekening voegen in verband met de door het
veiligheids- en gezondheidsplan bepaalde preventiemaatregelen en -middelen, inbegrepen de buitengewone
individuele beschermingsmaatregelen en -middelen;
3° de coördinator-ontwerp zijn taak, bedoeld in [de artikelen 4sexies, 5°, en 11, 4°], kan volbrengen. <KB
2005-01-19/31, art. 24, 004; Inwerkingtreding : 27-01-2005>
[De opdrachtgevers van de tijdelijke of mobiele bouwplaatsen waarop de bepalingen van artikel 29 van
toepassing zijn, zijn van de toepassing van dit artikel vrijgesteld.] <KB 2005-01-19/31, art. 24, 004;
Inwerkingtreding : 27-01-2005>
[
TOEKOMSTIG RECHT
[
```

### royal-decree-2001-01-25 p-1b49285059cee186b00f7756 (cited by lk-5704440a-0572-4ec2-b9c0-4db1c1f05d19)

```text
Art. 30. De opdrachtgever neemt de nodige maatregelen opdat het veiligheids- en gezondheidsplan deel zou
uitmaken van, al naargelang het geval, het bijzonder bestek, de prijsaanvraag of de contractuele documenten en
daarin als een afzonderlijk en als dusdanig betiteld deel wordt opgenomen.
Opdat de maatregelen vastgesteld in het veiligheids- en gezondheidsplan daadwerkelijk zouden kunnen
toegepast worden bij de uitvoering van de werken, zorgt hij ervoor dat :
1° de kandidaten bij hun offertes een document voegen dat verwijst naar het veiligheids- en gezondheidsplan
en waarin zij beschrijven op welke wijze zij het bouwwerk zullen uitvoeren om rekening te houden met dit
veiligheids- en gezondheidsplan;
2° de kandidaten bij hun offertes een afzonderlijke prijsberekening voegen in verband met de door het
veiligheids- en gezondheidsplan bepaalde preventiemaatregelen en -middelen, inbegrepen de buitengewone
individuele beschermingsmaatregelen en -middelen;
3° de coördinator-ontwerp zijn taak, bedoeld in [de artikelen 4sexies, 5°, en 11, 4°], kan volbrengen. <KB
2005-01-19/31, art. 24, 004; Inwerkingtreding : 27-01-2005>
[1 De opdrachtgevers van de tijdelijke of mobiele bouwplaatsen waarop de bepalingen van artikel 29 van
toepassing zijn, zijn vrijgesteld van de toepassing van de voorgaande leden.]1
[1 Onverminderd de toepassing van het vorige lid en wanneer de opdrachtgever een aanbestedende overheid is
in de zin van artikel 2 van de wet overheidsopdrachten en bepaalde opdracht voor werken, leveringen en
diensten van 15 juni 2006, is zij enkel verplicht om voor te schrijven dat de inschrijvers bij hun offerte het
document en de afzonderlijke prijsberekening van het tweede lid, 1° en 2°, voegen, indien de coördinator-
ontwerp aantoont dat dit document of deze prijsberekening noodzakelijk is opdat de maatregelen bepaald in het
```

### royal-decree-2001-01-25 p-f5e155fedd2591854bfb6a15 (cited by lk-5704440a-0572-4ec2-b9c0-4db1c1f05d19)

```text
veiligheids- en gezondheidsplan daadwerkelijk kunnen worden toegepast, en voor zover hij de onderdelen
verduidelijkt waarvoor dat document of die prijsberekening nodig is.]1
----------
(1)<KB 2011-07-15/11, art. 159, 009; Inwerkingtreding : 01-07-2013, voor de overheidsopdrachten, de
opdrachten en de concessies voor openbare werken die vanaf die datum worden bekendgemaakt of hadden
moeten worden bekendgemaakt in het Publicatieblad van de Europese Unie of in het Bulletin der Aanbestedingen,
alsook voor de overheidsopdrachten, de opdrachten en de concessies voor openbare werken waarvoor, bij
ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het
indienen van een aanvraag tot deelneming of van een offerte.>
Onderafdeling II. - Het coördinatiedagboek.
```

### royal-decree-2001-01-25 p-58fc689bfb0dffd26eb4cff0 (context by lk-5704440a-0572-4ec2-b9c0-4db1c1f05d19)

```text
Art. 31. <KB 2005-01-19/31, art. 25, 004; Inwerkingtreding : 27-01-2005> Het coördinatiedagboek is verplicht
op alle tijdelijke of mobiele bouwplaatsen bedoeld in afdeling III waarvoor een coördinator-ontwerp of een
coördinator-verwezenlijking moet worden aangesteld.
In afwijking van vorig lid mag de coördinator op de tijdelijke of mobiele bouwplaatsen van de afdeling III, die
tevens bouwplaatsen zijn bedoeld in artikel 26, § 3, de toepassing van de bepalingen betreffende het
coördinatiedagboek beperken tot het schriftelijk in kennis stellen van de betrokkenen van hun eventuele
gedragingen, handelingen, keuzen of nalatigheden die in strijd zijn met de algemene preventieprincipes.
```

### royal-decree-2001-01-25 p-283b4c50158b9588e1124213 (cited by lk-6d0baa2c-b9ef-4e08-85c9-05ee12091912, lk-defe0d2e-0040-4152-9d5f-1f15b27f515a)

```text
Art. 29.<KB 2005-01-19/31, art. 23, 004; Inwerkingtreding : 27-01-2005> Voor de tijdelijke of mobiele
bouwplaatsen bedoeld in artikel 26, § 3, en waarop de bepalingen van de afdeling II van toepassing zijn, sluiten de
tussenkomende partijen, op voorstel van de coördinator die het eerst tussenkomt, een schriftelijke
overeenkomst af, waarin ten minste de volgende bedingen zijn opgenomen :
1° duidelijke afspraken betreffende alle werkzaamheden die gelijktijdig of achtereenvolgens zullen uitgevoerd
worden met vermelding van de aannemers die ze zullen uitvoeren en de uitvoeringstermijn van elk van de
werkzaamheden;
2° de gedetailleerde vaststelling van de preventiemaatregelen die zullen getroffen worden met de identificatie
van de bouwdirecties, de aannemers, en in voorkomend geval, de opdrachtgevers die zullen instaan voor het
treffen van deze maatregelen.
In toepassing van artikel 17 van de wet, zijn de uitvoeringstermijnen bedoeld in vorig lid, 1°, vastgesteld
rekening houdend met de toepassing van de algemene preventieprincipes.
[
TOEKOMSTIG RECHT
[
```

### royal-decree-2001-01-25 p-03ac2b16bda7c29c69602a4a (cited by lk-6d0baa2c-b9ef-4e08-85c9-05ee12091912, lk-defe0d2e-0040-4152-9d5f-1f15b27f515a)

```text
Art. 29. <KB 2005-01-19/31, art. 23, 004; Inwerkingtreding : 27-01-2005> Voor de tijdelijke of mobiele
bouwplaatsen bedoeld in artikel 26, § 3, en waarop de bepalingen van de afdeling II van toepassing zijn, sluiten de
tussenkomende partijen, op voorstel van de coördinator die het eerst tussenkomt, een schriftelijke
overeenkomst af, waarin ten minste de volgende bedingen zijn opgenomen :
1° duidelijke afspraken betreffende alle werkzaamheden die gelijktijdig of achtereenvolgens zullen uitgevoerd
worden met vermelding van de aannemers die ze zullen uitvoeren en de uitvoeringstermijn van elk van de
werkzaamheden;
2° de gedetailleerde vaststelling van de preventiemaatregelen die zullen getroffen worden met de identificatie
van de bouwdirecties, de aannemers, en in voorkomend geval, de opdrachtgevers die zullen instaan voor het
treffen van deze maatregelen.
In toepassing van artikel 17 van de wet, zijn de uitvoeringstermijnen bedoeld in vorig lid, 1°, vastgesteld
rekening houdend met de toepassing van de algemene preventieprincipes.
[1 De opdrachtgever die een aanbestedende overheid is in de zin van artikel 2 van de wet overheidsopdrachten
en bepaalde opdrachten voor werken, leveringen en diensten, van 15 juni 2006 heeft de keuze tussen het
opstellen en het opvolgen van een veiligheids- en gezondheidsplan overeenkomstig artikel 28 of het sluiten van
een overeenkomst zoals bedoeld in dit artikel.]1
----------
(1)<KB 2011-07-15/11, art. 158, 009; Inwerkingtreding : 01-07-2013, voor de overheidsopdrachten, de
opdrachten en de concessies voor openbare werken die vanaf die datum worden bekendgemaakt of hadden
moeten worden bekendgemaakt in het Publicatieblad van de Europese Unie of in het Bulletin der Aanbestedingen,
```

### royal-decree-2001-01-25 p-8c7f076c220486e7cc56ab1d (context by lk-6d0baa2c-b9ef-4e08-85c9-05ee12091912)

```text
alsook voor de overheidsopdrachten, de opdrachten en de concessies voor openbare werken waarvoor, bij
ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het
indienen van een aanvraag tot deelneming of van een offerte.>
```

### royal-decree-2001-01-25 p-8e8debbd1d1feb4b50acc372 (cited by lk-81b5363c-e0cf-4976-b079-1c61381f098d, lk-cbc4dc49-e196-4c10-8347-bb454f255ce8)

```text
Art. 65. <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005> Met uitzondering van de personen
bedoeld in artikel 56, § 2, moet de persoon die de functie van coördinator-ontwerp of coördinator-verwezenlijking
uitoefent, in staat zijn om het bewijs te leveren gecertificeerd te zijn volgens de norm NBN EN ISO 17024 (deze
norm kan bekomen worden bij het Belgisch Instituut voor Normalisatie).
Het in vorig lid bedoelde bewijs wordt geleverd aan de hand van een certificaat, uitgereikt door een certificatie-
instelling die specifiek voor het uitvoeren van de certificatie van personen geaccrediteerd is door het Belgisch
Accreditatiesysteem, overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van certificatie- en
keuringsinstellingen alsmede van beproevingslaboratoria, of door een gelijkwaardige accreditatie-instelling
opgericht binnen de Europese Economische Ruimte.
Het in het eerste lid bedoelde bewijs moet kunnen voorgelegd worden uiterlijk op (31 december 2009). <KB
2007-05-17/38, art. 1, 008; Inwerkingtreding : 17-06-2007>
Uiterlijk op (31 december 2008) moet de in het eerste lid bedoelde persoon een door de certificatie-instelling
verstrekt ontvangstbewijs kunnen voorleggen waaruit blijkt dat hij bij die instelling een aanvraagdossier heeft
ingediend om als coördinator-ontwerp of coördinator-verwezenlijking te worden gecertificeerd. <KB 2007-05-
17/38, art. 1, 008; Inwerkingtreding : 17-06-2007>
(De Minister die het Welzijn van de werknemers in zijn bevoegdheid heeft, stelt het certificatieschema vast.) <KB
2006-03-22/45, art. 8, 006; Inwerkingtreding : 22-04-2006>
Onderafdeling II. - Tijdelijke of mobiele bouwplaatsen met een totale oppervlakte kleiner dan 500 m2.
<Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-913872b327d5a9814302c3ad (cited by lk-81b5363c-e0cf-4976-b079-1c61381f098d, lk-cbc4dc49-e196-4c10-8347-bb454f255ce8)

```text
Art. 65bis. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> De bepalingen
van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale oppervlakte
kleiner dan 500 m2.
Pagina 23 van 37 Copyright Belgisch S taatsblad 18-04-2023
Tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk vereist is. <Ingevoegd
bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-0f4606835126f87e9d3f74f4 (cited by lk-81b5363c-e0cf-4976-b079-1c61381f098d)

```text
Art. 65ter. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> § 1. Voor de
tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk vereist is, wordt de
functie van coördinator-ontwerp en van coördinator-verwezenlijking uitgeoefend door personen die voldoen aan
de voorwaarden van de onderafdeling I, (de certificatie uitgezonderd en) met dien verstande dat de personen
bedoeld in artikel 56, § 2, slechts deze functies mogen uitoefenen op bouwplaatsen waar geen werkzaamheden
uitgevoerd worden opgesomd in artikel 26, § 1 en waarvan de omvang kleiner dan de omvang gedefinieerd in
```

### royal-decree-2001-01-25 p-7092f955a5290a0809fe068b (cited by lk-81b5363c-e0cf-4976-b079-1c61381f098d)

```text
artikel 26, § 2. <KB 2006-03-22/45, art. 9, 006; Inwerkingtreding : 22-04-2006>
```

### royal-decree-2001-01-25 p-3d77d0624c7c5b29482aa6be (cited by lk-81b5363c-e0cf-4976-b079-1c61381f098d)

```text
§ 2. In afwijking van de bepalingen van § 1 mag de functie van coördinator-verwezenlijking uitgeoefend worden
door personen die aan de volgende voorwaarden voldoen :
1° op een tijdelijke of mobiele bouwplaats bedoeld in artikel 26, § 1, of artikel 26, § 2, voldoen zij aan de
bepalingen van artikel 65quater, § 2;
2° op een tijdelijke of mobiele bouwplaats bedoeld in artikel 26, § 3, voldoen zijn aan de bepalingen van artikel
65quater, § 2 of artikel 65quinquies.
Tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is.
<Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-e8766fc70822f688ad426252 (context by lk-81b5363c-e0cf-4976-b079-1c61381f098d)

```text
Art. 65quater. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> § 1. Op de
tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is en waar
ofwel werkzaamheden uitgevoerd worden opgesomd in artikel 26, § 1, ofwel de omvang van de werkzaamheden
ten minste gelijk is aan de omvang gedefinieerd in artikel 26, § 2, wordt de functie van coördinator-ontwerp en
van coördinator-verwezenlijking uitgeoefend door de personen bedoeld in artikel 65ter, § 1, met uitzondering van
de personen bedoeld in artikel 56, § 2.
```

### royal-decree-2001-01-25 p-dd0c419931ba278b48d23e00 (cited by lk-81b5363c-e0cf-4976-b079-1c61381f098d, lk-defe0d2e-0040-4152-9d5f-1f15b27f515a)

```text
§ 2. (Voor de tijdelijke of mobiele bouwplaatsen waarvoor een coördinator-ontwerp of een coördinator-
verwezenlijking moet worden aangesteld, is het opstellen en het bijhouden van een veiligheids- en
gezondheidsplan bovendien verplicht wanneer de omvang van de bouwplaats van aard is dat :
1° hetzij, de vermoedelijke duur van de werkzaamheden langer is dan dertig werkdagen en waar op één of meer
ogenblikken meer dan twintig werknemers tegelijkertijd aan het werk zijn;
2° hetzij, het vermoedelijke werkvolume groter is dan 500 mandagen.) <KB 2005-01-19/31, art. 20, 004;
Inwerkingtreding : 27-01-2005>
Voor de bepaling van de omvang van tijdelijke of mobiele bouwplaatsen die het voorwerp uitmaken van een
Pagina 11 van 37 Copyright Belgisch S taatsblad 18-04-2023
continue opdracht of van een pakket opdrachten zonder onderling verband, wordt het geheel van de werken die
een onderling verband hebben, als een afzonderlijke tijdelijke of mobiele bouwplaats beschouwd.
```

### royal-decree-2001-01-25 p-88f22802df89078f9b211037 (cited by lk-81b5363c-e0cf-4976-b079-1c61381f098d, lk-defe0d2e-0040-4152-9d5f-1f15b27f515a)

```text
§ 3. (Voor de andere tijdelijke of mobiele bouwplaatsen dan deze bedoeld in § 1 en § 2 en waarvoor een
coördinator-ontwerp of een coördinator-verwezenlijking moet worden aangesteld, is het opstellen en bijhouden
van een veiligheids- en gezondheidsplan of een schriftelijke overeenkomst verplicht overeenkomstig de
bepalingen van artikel 27, § 2, respectievelijk artikel 29.) <KB 2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-
01-2005>
```

### royal-decree-2001-01-25 p-eb91722476b6047e1b55d175 (context by lk-81b5363c-e0cf-4976-b079-1c61381f098d, lk-defe0d2e-0040-4152-9d5f-1f15b27f515a)

```text
Art. 27. <KB 2005-01-19/31, art. 21, 004; Inwerkingtreding : 27-01-2005> § 1. Voor de tijdelijke of mobiele
bouwplaatsen bedoeld in artikel 26, § 1, of artikel 26, § 2, en waarop de bepalingen van de afdeling III van
toepassing zijn, beantwoordt de inhoud van het veiligheids- en gezondheidsplan ten minste aan de bijlage I, deel
A, afdeling I.
```

### royal-decree-2001-01-25 p-781bba62f5b59b4d5e0842c2 (context by lk-b2f64488-2aca-4267-8af3-666367cc816c)

```text
§ 2. (...) <KB 2005-01-19/31, art. 6, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-1db9f2d29f8d00612443d65f (context by lk-cbc4dc49-e196-4c10-8347-bb454f255ce8)

```text
§ 2. Voor de toepassing van de bepalingen van § 1, 2° en 3° en in afwijking van de bepalingen van de artikelen
56, § 1, 58, § 3, 5°, a en 58, § 4, 5°, a, worden de personen die het bewijs kunnen leveren dat zij op de datum
van inwerkingtreding van dit besluit beschikken over een beroepservaring, bedoeld in artikel 57, van ten minste
15 jaar, vrijgesteld van de diplomavereisten vastgesteld in artikel 56.
(Certificatie). <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-3c00d35ecc1ad58212fc7ae8 (context by lk-cbc4dc49-e196-4c10-8347-bb454f255ce8)

```text
Art. 65sexies.
<Opgeheven bij W 2019-05-09/16, art. 21, 011; Inwerkingtreding : 01-07-2019>
Bijscholing. <Ingevoegd bij KB 2005-01-19/31, art. 37, 15°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-47b31d0a52d32a5a01cb02ce (cited by lk-cbc4dc49-e196-4c10-8347-bb454f255ce8)

```text
Art. 65septies. <Ingevoegd bij KB 2005-01-19/31, art. 37, 15°, 004; Inwerkingtreding : 27-01-2005> Teneinde
op de hoogte te blijven van de evolutie van de technieken en de regelgeving inzake de veiligheid en de gezondheid
op de tijdelijke of mobiele bouwplaatsen dragen de coördinatoren-ontwerp en de coördinatoren-verwezenlijking
er zorg voor dat zij zich voortdurend bijscholen.
Deze bijscholing gebeurt door het deelnemen aan kennisverrijkende initiatieven in de vorig lid bedoelde
domeinen, ingericht op privé-initiatief dan wel op initiatief van de overheid, inzonderheid specifieke
bijscholingscursussen of studiedagen.
Voor de coördinatoren die gecertificeerd moeten zijn overeenkomstig de bepalingen van artikel 65, bedraagt het
totaal aantal uren van de bijscholing ten minste 5 uur per jaar of 15 uur over een periode van drie jaar en vormt
deze bijscholing een vereiste voor het verlengen van het certificaat.
Afdeling VIII. - Slotbepalingen.
```

### royal-decree-2001-01-25 p-78d72411973288293d996604 (context by lk-cbc4dc49-e196-4c10-8347-bb454f255ce8)

```text
Art. 66. Worden opgeheven in het Algemeen Reglement voor de arbeidsbescherming :
1° artikel 437bis, ingevoegd bij het koninklijk besluit van 29 november 1982;
2° artikel 462tredecies, ingevoegd bij het koninklijk besluit van 30 december 1959.
```

### royal-decree-2001-01-25 p-8dc5a8e266dad7e6fb41da6b (context by lk-cbc4dc49-e196-4c10-8347-bb454f255ce8)

```text
art. 36, 004; Inwerkingtreding : 27-01-2005>
De in vorig lid bedoelde kennisgeving wordt gedaan binnen de vijftien kalenderdagen na de dag van het ongeval
en omvat ten minste volgende elementen :
1° de naam, de voornaam en het adres van het slachtoffer;
2° de datum van het ongeval;
3° het adres van de tijdelijke of mobiele bouwplaats, waar het ongeval zich heeft voorgedaan;
Pagina 18 van 37 Copyright Belgisch S taatsblad 18-04-2023
4° een bondige beschrijving van de opgelopen letsels;
5° een bondige beschrijving van de wijze waarop het ongeval is gebeurd;
6° de vermoedelijke duur van de arbeidsongeschiktheid.
(Voor de toepassing van dit artikel wordt onder ernstig arbeidsongeval verstaan, het ernstig arbeidsongeval
omschreven in artikel 26 van het koninklijk besluit van 27 maart 1998 betreffende het beleid inzake het welzijn
van de werknemers bij de uitvoering van hun werk.) <KB 2005-01-19/31, art. 36, 004; Inwerkingtreding : 27-01-
2005>
Afdeling VII. - Voorwaarden voor de uitoefening van de functie van coördinator.
Onderafdeling I. - (Tijdelijke of mobiele bouwplaatsen met een totale oppervlakte gelijk aan of groter dan 500
m2.) <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-d6b91f0492a224ec7ee81bcd (cited by lk-cbc4dc49-e196-4c10-8347-bb454f255ce8)

```text
Art. 55. <Nieuw art. 55 ingevoegd bij KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005> De
bepalingen van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale
oppervlakte gelijk aan of groter dan 500 m2.
Basisvorming en nuttige beroepservaring. <Ingevoegd bij KB 2005-01-19/31, art. 37; Inwerkingtreding : 27-01-
2005>
```

### royal-decree-2001-01-25 p-36c7df92215318a0b2340204 (context by lk-cbc4dc49-e196-4c10-8347-bb454f255ce8)

```text
Art. 56. § 1. De personen die de functie van coördinator willen uitoefenen op een tijdelijke of mobiele bouwplaats
waar een veiligheids- en gezondheidsplan vereist is in toepassing van artikel 26, § 1 of § 2, moeten het bewijs
kunnen leveren dat zij voldoen aan de volgende vereisten inzake nuttige beroepservaring en diploma's :
1° twee jaar beroepservaring voor de houders van een diploma van ingenieur of een einddiploma van het hoger
technisch onderwijs van universitair niveau of van het hoger technisch of kunstonderwijs van het lange type;
2° vijf jaar beroepservaring voor de houders van een einddiploma van het hoger technisch onderwijs van het
korte type;
3° tien jaar beroepservaring voor de houders van een diploma van het hoger secundair onderwijs.
```

### royal-decree-2001-01-25 p-812995b097f33e6cce53d502 (context by lk-defe0d2e-0040-4152-9d5f-1f15b27f515a)

```text
2005-01-19/31, art. 20, 004; Inwerkingtreding : 27-01-2005>
Voor de toepassing van het eerste lid, 1° worden inzonderheid als bijzonder vergrote gevaren beschouwd :
a) het graven van sleuven of putten van meer dan 1,20 m diepte en het werken aan of in deze putten;
b) het werken in de onmiddellijke nabijheid van materialen zoals drijfzand of slib;
c) het werken met een valgevaar van een hoogte van 5 m of meer.
```

### royal-decree-2001-01-25 p-c3677a48c5e8bf95089ed9bc (cited by lk-defe0d2e-0040-4152-9d5f-1f15b27f515a)

```text
§ 2. Voor de tijdelijke of mobiele bouwplaatsen bedoeld artikel 26, § 3 en waarop de bepalingen van de afdeling
III van toepassing zijn, wordt gebruik gemaakt van een vereenvoudigd veiligheids- en gezondheidsplan waarvan
de inhoud ten minste beantwoordt aan de bijlage I, deel A, afdeling II.
```

### royal-decree-2001-01-25 p-2d8d65b4f6f5ff751cf52588 (cited by lk-defe0d2e-0040-4152-9d5f-1f15b27f515a)

```text
Art. 28. <KB 2005-01-19/31, art. 22, 004; Inwerkingtreding : 27-01-2005> Voor de tijdelijke of mobiele
bouwplaatsen bedoeld in artikel 26, § 1, of artikel 26, § 2, en waarop de bepalingen van de afdeling II van
toepassing zijn, wordt gebruik gemaakt van een vereenvoudigd veiligheids- en gezondheidsplan waarvan de
inhoud ten minste beantwoordt aan de bijlage I, deel A, afdeling II.
```

### royal-decree-38-1967 p-d301edbd4b275159c069ac56 (context by lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a)

```text
artikel 20, § 3, zonder effectief te zijn aangesloten overeenkomstig artikel 10, § 1, eerste lid;
2° waarvan vastgesteld wordt door een persoon bedoeld in artikel 23bis dat hij een andere zelfstandige
beroepsactiviteit uitoefent dan deze vermeld in de Kruispuntbank van ondernemingen krachtens artikel 6 van de
wet van 16 januari 2003 tot oprichting van een Kruispuntbank van ondernemingen, tot modernisering van het
handelsregister, tot oprichting van erkende ondernemingsloketten en houdende diverse bepalingen, en die niet
reeds ten gevolge van deze genoemde feiten aan een administratieve of strafrechtelijke sanctie onderworpen
wordt krachtens de artikelen 25 of 62 van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van
ondernemingen, tot modernisering van het handelsregister, tot oprichting van erkende ondernemingsloketten en
houdende diverse bepalingen;
3° waarvan het inkomen, bedoeld in artikel 11, § 2, naar boven toe werd aangepast ingevolge de vaststelling,
gedaan door de administratie der belastingen, van een geval van fiscale fraude.
```

### royal-decree-38-1967 p-e2fba2723173ccba9091b246 (cited by lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a)

```text
§ 1bis. [4 Loopt een administratieve geldboete op gelijk aan tweemaal het bedrag van de voorlopige
kwartaalbijdrage bedoeld in [6 artikel 13bis, § 2, 1°]6, elke persoon die een attest van aansluiting bij een sociaal
Pagina 17 van 38 Copyright Belgisch S taatsblad 09-06-2026
verzekeringsfonds voor zelfstandigen vraagt om een verblijfstitel van langer dan 3 maanden te bekomen en voor
wie wordt vastgesteld door een bevoegd ambtenaar van het Rijksinstituut voor sociale verzekeringen der
zelfstandigen of door een persoon bedoeld in artikel 23bis, dat hij zich bij dat fonds heeft aangesloten zonder
een beroepsactiviteit aan te vatten.
Zijn hoofdelijk gehouden tot de betaling van die administratieve geldboete :
1° de natuurlijke persoon die valselijk verklaard heeft door de pleger van de inbreuk geholpen te worden, in de
zin van artikel 6;
2° de rechtspersoon die valselijk verklaard heeft dat de pleger van de inbreuk in zijn schoot een zelfstandige
beroepsactiviteit uitoefent als werkend vennoot of als mandataris.]4
[5 § 1ter. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de
vennootschap die de formaliteiten betreffende de werkend vennoot voorzien in artikel 23bis/1 niet of niet correct
heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een
bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon
bedoeld in artikel 23bis.
Zijn hoofdelijk gehouden tot de betaling van die administratieve geldboete, elke bestuurder of zaakvoerder van
de vennootschap die de formaliteiten betreffende de werkend vennoot, waarvan sprake in het eerste lid, niet of
niet correct heeft uitgevoerd.]5
```

### royal-decree-38-1967 p-4c6c87b18309417acc0e3a2c (context by lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a)

```text
[5 § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de
zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld
binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde
ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in
```

### royal-decree-38-1967 p-0f8b25bafad149baef83f111 (context by lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a)

```text
§ 3. Voor de toepassing van § 1, 3°, bepaalt de Koning wat dient te worden verstaan onder " vaststelling van
een geval van fiscale fraude ".
```

### royal-decree-38-1967 p-c287c94742d6a704410f9234 (cited by lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a)

```text
§ 4. De sanctie bedoeld in § 1, 2° en 3°, is niet van toepassing op de zelfstandigen die tegelijk een
vervangingsinkomen ontvangen en die ten gevolge van deze genoemde feiten tijdelijk het recht op dit
vervangingsinkomen verliezen of om die reden aan een andere administratieve of strafrechtelijke sanctie
onderworpen zijn.]1
----------
(1)<Ingevoegd bij W 2009-12-23/04, art. 87, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2012-12-27/06, art. 42, 057; Inwerkingtreding : 10-01-2013>
(3)<W 2015-08-10/03, art. 20, 064; Inwerkingtreding : 28-08-2015>
(4)<W 2016-07-01/01, art. 14, 069; Inwerkingtreding : 01-07-2016. Temporeel toepassingsgebied en
overgangsbepalingen: art. 18 >
(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>
(6)<W 2025-07-18/06, art. 240, 099; Inwerkingtreding : 01-10-2025>
```

### royal-decree-38-1967 p-1021c54531de4522bf34e157 (context by lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a)

```text
Art. 17ter.[1 De administratieve geldboete waarvan sprake in het vorige artikel wordt opgelegd door de houder
van de managementfunctie van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, bedoeld in
```

### royal-decree-38-1967 p-ea1fb4337703c7a8a84c0742 (context by lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a)

```text
Art. 23bis.<W 2008-12-22/32, art. 201, 052; Inwerkingtreding : 08-01-2009> § 1. De openbare en private
instellingen evenals natuurlijke personen en rechtspersonen, zijn verplicht aan de behoorlijk gemachtigde
ambtenaren van het Rijksinstituut en van [4 de Directie-generaal Zelfstandigen van de Federale Overheidsdienst
Sociale Zekerheid]4 alle nodige inlichtingen mede te delen, en inzage te verlenen in boeken, registers,
documenten, banden of gelijk welke andere informatiedragers met het oog op de toepassing van het sociaal
statuut der zelfstandigen.
De door deze ambtenaren opgestelde stukken hebben bewijskracht tot het tegendeel is bewezen. Het bewijs
van het tegendeel kan met alle rechtsmiddelen worden geleverd.
[1 De vaststellingen gedaan door de sociale inspecteurs van de andere sociale inspectiediensten, bedoeld in [3
het Sociaal Strafwetboek]3, de officieren van gerechtelijke politie of door de ambtenaren belast met het toezicht
op de naleving van andere wetgevingen kunnen met hun bewijskracht gebruikt worden door de ambtenaren van
het Rijksinstituut.]1
```

### royal-decree-38-1967 p-ab88a441f6e72d3673616af4 (cited by lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a)

```text
§ 2. [2 De sociaal inspecteurs en de sociaal controleurs van het Rijksinstituut]2 zien toe op de naleving van de
verplichtingen die voortvloeien uit de toepassing van dit besluit en van de stelsels bedoeld in artikel 18. Onder
meer vergewissen zij zich ervan of de zelfstandigen die gehouden zijn zich aan te sluiten bij een sociale
verzekeringskas voor zelfstandigen deze verplichting naleven.
[2 De sociaal inspecteurs en de sociaal controleurs van het Rijksinstituut oefenen dit toezicht uit
overeenkomstig de bepalingen van [3 het Sociaal Strafwetboek]3.]2
[2 ...]2
[2 ...]2
[2 ...]2
----------
(1)<W 2009-12-23/04, art. 93, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2010-04-28/01, art. 88, 055; Inwerkingtreding : 20-05-2010>
(3)<W 2016-02-29/09, art. 76, 068; Inwerkingtreding : 01-05-2016>
(4)<W 2019-05-07/07, art. 5, 083; Inwerkingtreding : 01-04-2019>
Art. 23bis/1. [1 De vennootschappen die onderworpen zijn aan de Belgische vennootschapsbelasting of de
Belgische belasting der niet-inwoners die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet
van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun werkende vennoten in te schrijven
en bij te werken in de Kruispuntbank van Ondernemingen. Deze inlichtingen zijn de identificatiegegevens van de
werkend vennoot, namelijk de naam, de voornaam, het rijksregisternummer of bis-nummer van de werkend
```

### royal-decree-38-1967 p-79e03f34c9e05ef215393aee (context by lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a)

```text
vennoot, alsook de begin- en einddatum van zijn activiteit als werkend vennoot in de vennootschap.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
Vóór het ogenblik waarop de werkend vennoot zijn activiteiten in de vennootschap begint als werkend vennoot
en, in geval van het einde van deze activiteit, ten laatste binnen vijftien dagen volgend op de datum van dit einde,
delen de vennootschappen via elektronische weg de in het eerste lid bedoelde inlichtingen mee aan de
Kruispuntbank van Ondernemingen.
Voor de toepassing van dit artikel dient beschouwd te worden als werkend vennoot, iedere houder van
minstens één aandeel in een vennootschap bedoeld in het eerste lid, die in België persoonlijk een reële activiteit
uitoefent binnen die vennootschap zonder dat hij, voor deze activiteit, aangegeven wordt in het stelsel van de
loontrekkenden op het ogenblik waarop deze activiteit wordt uitgeoefend.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 69, 098; Inwerkingtreding : 01-07-2024>
Art. 23bis/2. [1 De zelfstandigen die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet van
27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid
der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun helpers in te schrijven en bij te werken in de
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (context by lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (cited by lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-fd19196207bd85e22342d353 (context by lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a)

```text
Art. 79. In artikel 20 van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen, laatst gewijzigd bij de wet van 7 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1, vierde lid wordt aangevuld met d), luidende:
"d) hun aangeslotenen te sensibiliseren en te ondersteunen om hun mentaal welzijn op het werk te bevorderen.";
2° een paragraaf 2bis/1wordt ingevoegd, luidende:
" § 2bis/1. Teneinde het mentaal welzijn van hun aangeslotenen bij het uitoefenen van hun beroepsactiviteit te bevorderen, dienen een aantal diensten te worden ingevuld door de in § 1 bedoelde kassen en de in § 3 bedoelde Nationale Hulpkas.
Deze diensten omvatten:
1° sensibilisering en promotie;
2° vroege detectie en screening;
3° secundaire preventie;
4° begeleiding naar aangepaste hulp of ondersteuning;
5° opleiding van de medewerkers van hun eerstelijns-- dienstverlening.
De diensten bedoeld in het tweede lid, 1°, 4° en 5° zijn verplicht.
De Koning kan het aantal verplichte diensten uitbreiden met de diensten vermeld in het tweede lid, 2° en/of 3°.
De in het tweede lid bedoelde diensten beantwoorden aan de volgende criteria:
1° ze zijn vraaggestuurd en gedifferentieerd op basis van de noden op het terrein, rekening houdend met de verschillende beroepscategorieën en fases binnen de loopbaan van de zelfstandige;
2° ze zijn gericht op de ondersteuning van de individuele zelfstandige of ze stimuleren de interactie en uitwisseling tussen zelfstandigen op lokaal, regionaal en/of nationaal niveau;
3° ze houden rekening met de werk- en/of privé-- omgeving;
4° ze kaderen binnen een gebundelde aanpak waarbij er samenwerking is met andere actoren;
5° ze zijn kwaliteitsvol met aandacht voor toegankelijkheid, lage financiële drempels, wetenschappelijk onderbouwd karakter en efficiënt inzetten van middelen en de klanttevredenheid.
De uitvoering door de kassen van de in het tweede lid vermelde diensten wordt begeleid, opgevolgd en geëvalueerd door de dienst Externe Audit bedoeld in artikel 21, § 9, onder toezicht van het Toezichtcomité Externe Audit, bedoeld in artikel 21, § 10, overeenkomstig de bepalingen van artikel 20, § 2. De evaluatie gebeurt op basis van de in het vijfde lid vernoemde criteria.
```

