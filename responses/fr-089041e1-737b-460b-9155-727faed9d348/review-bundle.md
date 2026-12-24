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
  "seconds": 14.4,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 }
]
```

## lk-04d6f150-79c4-439e-beda-f3322143847b

- inputSha256: `97102b233df049ec4b8ad10363520e83ea52b252e100bc154eacfd883abe1c73`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-61861b5da819039e74010f41 (context), royal-decree-2007-12-27-gazette/p-12b6669db38da66f7694134d (cited), royal-decree-2007-12-27-gazette/p-1b47df2dcaa3b614d76a4cdb (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), royal-decree-2007-12-27/p-c965d1374b1549b8d5246d64 (cited), royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (cited), royal-decree-2007-12-27/p-a54ee50b6b3feac572865b74 (context), royal-decree-2007-12-27/p-39545a52db508118056192e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-04d6f150-79c4-439e-beda-f3322143847b","kind":"obligation","title":"Royal decree 27 December 2007 art. 23, first paragraph, original wording (applied from 1 January 2008 until 31 August 2013): paying the social-security withholding to RSZ","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-12b6669db38da66f7694134d","quote":"vermelde wet van 27 juni 1969 ingehouden sommen moeten, gelijktij-"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-12b6669db38da66f7694134d","quote":"dig met de betaling gedaan aan de aannemer of de onderaannemer, op"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-12b6669db38da66f7694134d","quote":"een bijzondere postrekening van de Rijksdienst voor Sociale Zekerheid"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-12b6669db38da66f7694134d","quote":"adres van de aannemer of onderaannemer ook de woorden ″Art. 30bis″,"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-12b6669db38da66f7694134d","quote":"alsmede de datum, het nummer en het bedrag, exclusief belasting over"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Dit besluit treedt in werking op 1 januari 2008 met"},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-043dc82d3e2cb88de31fdf2c","quote":"(1)<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>"},{"id":"e8","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"ook de woorden [1 Art. 30bis of 30ter volgens het geval]1, alsmede de\ndatum, [1 de referentie]1 en het bedrag"},{"id":"e9","sourceId":"royal-decree-2007-12-27","passageId":"p-043dc82d3e2cb88de31fdf2c","quote":"(2)<KB 2026-02-04/02, art. 3, 012; Inwerkingtreding : 15-12-2025>"}],"actor":{"text":"Principal, contractor or subcontractor who withheld sums under art. 30bis §4 of the Act of 27 June 1969.","evidenceIds":["e1"]},"action":{"text":"Under the original wording (until 31 August 2013): pay the withheld sums to a special postal account of RSZ, stating the (sub)contractor's name, enterprise number and where applicable address, the words \"Art. 30bis\", and the invoice date, number and amount excluding VAT.","evidenceIds":["e3","e4","e5"]},"timing":[{"text":"At the same time as the payment to the contractor or subcontractor.","evidenceIds":["e1","e2"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The later amendments shown in the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) are described below; amendments after that date were not checked.","The withholding rate and trigger are in art. 30bis §4 of the Act, not in this passage. Research proposition based on the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Current wording 2026-12-08: the archived consolidated text (royal-decree-2007-12-27) differs from the first publication cited here: art. 23, first paragraph, now covers sums withheld under art. 30bis § 4 and art. 30ter § 4, requires the words 'Art. 30bis of 30ter volgens het geval' and the invoice's 'referentie' instead of its number (royal decree of 17 July 2013, art. 4, in force 1 September 2013), and names 'de Staatsrekening' of RSZ instead of a special postal account (royal decree of 4 February 2026, art. 3, in force 15 December 2025). The claims describe the 2007 wording only; do not use the postal account or the 2007 mentions as current.","Follow-up 2026-12-09: the current wording of art. 23, first paragraph (State account of RSZ, 'Art. 30bis of 30ter', invoice reference) is stated in lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56, citing the consolidated text royal-decree-2007-12-27; RSZ's allocation of the payment (art. 24) is in lk-9f9b860f-684f-4c3c-a814-8a698180cfdf. This proposition's claims remain the 2007 wording."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e6"],"note":"Art. 43 of the decree as published: in force on 1 January 2008 (the exclusions listed there do not concern art. 23)."},"applicationUntil":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e7","e8","e9"],"note":"Exclusive: the first paragraph was amended by the royal decree of 17 July 2013, art. 4, in force 1 September 2013 (art. 30ter added, invoice reference instead of number); the last day of the 2007 wording is 31 August 2013. The special postal account itself was replaced by the State account of RSZ only from 15 December 2025 (royal decree of 4 February 2026, art. 3)."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"HISTORICAL","reason":"The 2007 wording of art. 23, first paragraph, applied until 31 August 2013: the royal decree of 17 July 2013, art. 4, amended it from 1 September 2013, and the special postal account was replaced by the State account of RSZ from 15 December 2025 (royal decree of 4 February 2026, art. 3). The current wording is in lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56; that record has no successor edge to this one, so none is claimed."}}
```

## lk-14fad8d6-f6b0-425d-8d98-6d385ca05ab1

- inputSha256: `2284b3401b45bb4e5a80b74e2b88e2087f77565c3389dc5594647db9362d8bac`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-c27f516f8ba061fe80fedcee (context), royal-decree-2007-12-27-gazette/p-4c965ae89185548123f35deb (cited), royal-decree-2007-12-27-gazette/p-7092b0b16fc1422e3b900667 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), royal-decree-2007-12-27/p-ffbb68dc8202299e1a1a0c14 (context), royal-decree-2007-12-27/p-50922e6c6af405d324353960 (cited), royal-decree-2007-12-27/p-6f180d02a8a4d740c76cd78a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-14fad8d6-f6b0-425d-8d98-6d385ca05ab1","kind":"exception","title":"Historical (repealed with effect from 12 November 2020): royal decree 27 December 2007 art. 28: RSZ exemption from the surcharge on an unpaid art. 30bis withholding","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-4c965ae89185548123f35deb","quote":"Art. 28. De Rijksdienst voor Sociale Zekerheid kan gehele vrijstel-"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-4c965ae89185548123f35deb","quote":"ling verlenen van de bijslag die komt bovenop de alsnog te betalen"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-4c965ae89185548123f35deb","quote":"27 juni 1969, wanneer de aannemer en de onderaannemers geen"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-4c965ae89185548123f35deb","quote":"Vrijstelling van 50 pct. van deze opslag kan worden verleend"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-4c965ae89185548123f35deb","quote":"wanneer de niet-betaling het gevolg is van uitzonderlijke omstandig-"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Dit besluit treedt in werking op 1 januari 2008 met"},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-50922e6c6af405d324353960","quote":"<Opgeheven bij W 2022-02-28/04, art. 22, 011; Inwerkingtreding : 12-11-2020>"}],"actor":{"text":"RSZ, deciding on the surcharge of art. 30bis §5 added to a withholding still to be paid.","evidenceIds":["e1","e2"]},"action":{"text":"Under art. 28, until its repeal: could grant full exemption from the surcharge, or a 50% exemption.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Full exemption: the contractor and the subcontractors are not debtors of social security contributions.","evidenceIds":["e3"]},{"text":"50% exemption: the non-payment results from exceptional circumstances.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"100% or 50% of the surcharge.","evidenceIds":["e1","e4"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The repeal is taken from the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026).","Discretionary ('kan') while in force; the surcharge amount is set in the Act, not here. Research proposition based on the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Language versions 2026-12-08: the two language versions of the first publication differ on the full-exemption condition: the Dutch text cited says 'de aannemer en de onderaannemers' (and), the French text in the same passage says 'l'entrepreneur ou les sous-traitants' (or); the condition claim follows the Dutch.","Follow-up 2026-12-09: art. 28 is shown as repealed by the Act of 28 February 2022 (W 2022-02-28/04, art. 22), in force 12 November 2020, in the consolidated text royal-decree-2007-12-27 (passage p-50922e6c6af405d324353960); no current article of the decree replaces it. The surcharge and its reduction or exemption now follow from art. 30bis, § 5, of the Act of 27 June 1969 (lk-849308a8, lk-0f8a2b7a), whose grounds differ (social-security-act-1969, p-d256381376ae461ceb970f84): RSZ may reduce the surcharge to 20% of its original amount depending on the file, or grant full exemption in case of force majeure or where neither party to the contract has social debts when the surcharge is applied; the 50% exemption for exceptional circumstances no longer exists."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e6"],"note":"Art. 43 of the decree as published: in force on 1 January 2008 (the exclusions listed there do not concern art. 28)."},"applicationUntil":{"status":"KNOWN","value":"2020-11-12","evidenceIds":["e7"],"note":"Exclusive: art. 28 was repealed by the Act of 28 February 2022, art. 22, with effect from 12 November 2020; the last day is 11 November 2020."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"HISTORICAL","reason":"Art. 28 was repealed by the Act of 28 February 2022, art. 22, with effect from 12 November 2020. The reduction of and exemption from the surcharge now follow from art. 30bis, § 5, of the Act of 27 June 1969; no article of the decree replaces art. 28."}}
```

## lk-1d03b9ac-7087-448d-8b51-6aa666b3bead

- inputSha256: `2c2e7068900459070b03f75344b74033a8b55150c76276a577865b5ce9f028c2`
- dependencyDigests: `{}`
- passages: pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (context), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-00407e8b060a8b7ea89297ad (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (context), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d03b9ac-7087-448d-8b51-6aa666b3bead","kind":"obligation","title":"PC 124 wage-scales CAO 2014 art. 6, fourth paragraph (generally binding, royal decree of 10 April 2015): an employer paying above the minimum adds the agreed increases, including quarterly index adjustments, to all wages actually paid","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt."},{"id":"e2","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum."},{"id":"e3","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen"},{"id":"e4","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden"},{"id":"e5","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-efd654be7d561dbf05b1eae7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e6","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging."}],"actor":{"text":"A PC 124 employer that pays its workers wages higher than the art. 4 minimum wages of the wage-scales agreement of 12 June 2014.","evidenceIds":["e1"]},"action":{"text":"Must add the increases fixed by agreement, including the quarterly adjustments resulting from the link of the minimum wages to the health index, to all wages actually paid at the moment the change takes effect.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only where the employer pays higher wages; otherwise the employer complies by paying the art. 4 minimum wages (the sentence before e1 is expressly 'without prejudice to' this rule).","evidenceIds":["e1","e3"]}],"timing":[{"text":"Increases to minimum and actual wages take effect on the date stated in art. 4; in undertakings whose pay periods do not start on the first day of the month, adjustments resulting from the link to the health index take effect from the first pay period after the change (art. 6, second paragraph). Agreement in force from 1 July 2014, replacing chapters 2, 5, 6, 7 and 8 of the 2011 working-conditions agreement; generally binding by royal decree of 10 April 2015.","evidenceIds":["e2","e4","e5","e6"]}],"limitations":["This record states the current text of the rule that historical proposition lk-350a901b-b074-4ac6-b67f-f6455c9fae30 records from art. 15 of the 2011 working-conditions agreement (chapter 6, replaced from 1 July 2014). The other sentences of art. 6 are already stated from the 2014 text in lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd (index adjustments from the first pay period, compliance with the art. 4 minimum), lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1 (pay day, final pay, new-employer rule) and lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101 (stamp cards, equal pay); except for the start of the index adjustments, given in the timing, they are not repeated.","Instrument: the deposited agreement (123027/CO/124, archived as pc124-cao-2014-06-12-wage-scales) is a sectoral collective agreement, not legislation; the source cited is the royal decree of 10 April 2015 declaring it generally binding, with the agreement as annex (Gazette 6 May 2015 per the archived page footer, not read from the decree text). The Gazette annex wording of art. 6 matches the deposited Dutch text read from the PDF.","Later amendments: the archived binding decrees of 12 December 2016, 31 January 2018, 3 December 2019 and 26 June 2022 bind agreements that add §§ 2 to 5 to art. 4 (further increases of minimum and actual wages); those of 8 January 2024 and 15 September 2026 replace art. 10 and insert art. 8/1. None of them amends art. 6, as far as their amending articles were scanned on 9 December 2026. Agreements after the 2026 amendment were not looked for. The art. 4 amounts and dates themselves were not read for this proposition.","Whether a wage above the minimum that results from an individual contract or a company agreement is a 'hoger loon' in this sense, and how the increase is computed when the higher wage is not hourly, is not addressed by the text and was not researched.","For Flie: wages and indexation belong to payroll, which Flie exports; Flie should not compute indexed actual wages.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-6bb085be-f14a-4607-8377-04acd857dc07

- inputSha256: `73a7b19c49fb1fd5ce400dc59521029665e0947fcdabb9bd326784c676e8c4bd`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-7108203ffceec1c9d0494415 (context), programme-act-2006-12-27/p-36b798a508a2a69aa05bf051 (cited), programme-act-2006-12-27/p-f5ea0ab9f4a550c0ddaf3a60 (cited), programme-act-2006-12-27/p-99ed02cb476a0226e91e353f (context), programme-act-2006-12-27/p-71c9f12b0696dcd733a5e372 (context), programme-act-2006-12-27/p-9eb04eef86ec9d283eeb5a83 (cited), programme-act-2006-12-27/p-dd0f8836e7f8069299c1bf02 (context), labour-relations-commission-annual-report-2023/p-f41d707a3b87d586a891fcb6 (context), labour-relations-commission-annual-report-2023/p-37d321e1b3a0b0cca9f045b3 (cited), labour-relations-commission-annual-report-2023/p-06af2bb9e340670d7f591f89 (cited), labour-relations-commission-annual-report-2023/p-71e905d61bbc49066f9a951c (context), construction-labour-relations-royal-decree-2013-06-07/p-7703eab45d89716f788bdc62 (context), construction-labour-relations-royal-decree-2013-06-07/p-fda8de635dd50658c7f425a3 (cited), construction-labour-relations-royal-decree-2013-06-07/p-46bc135223c6fec54420a15c (cited), construction-labour-relations-royal-decree-2013-06-07/p-dc00b2de2b37863536feddda (context), joint-committees-royal-decree-1978-07-05/p-99f071de0f1f3e4e2a77b531 (context), joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (cited), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), joint-subcommittees-royal-decree-1985-03-13/p-bb3918a86ed5971323250df1 (context), joint-subcommittees-royal-decree-1985-03-13/p-9972530511d59e4ff1b0966e (cited), joint-subcommittees-royal-decree-1985-03-13/p-8965a4b8e62645e9a98440ca (context), joint-committee-royal-decree-1973-05-18/p-a74c224de0380077f9dbcac7 (context), joint-committee-royal-decree-1973-05-18/p-44b867ececa1090eb17ca268 (cited), joint-committee-royal-decree-1973-05-18/p-6053895cd1aba1a1757b0c7a (context), joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6bb085be-f14a-4607-8377-04acd857dc07","kind":"definition","title":"Programme Act (I) 2006 arts. 337/1-337/2 (Labour Relations Act): in construction (works of art. 20 § 2 Royal Decree No. 1 on VAT), security, transport and cleaning, a relationship is rebuttably presumed an employment contract if more than half of nine economic-dependency criteria are met (from 1 January 2013); family relationships excluded (for construction relationships within the scope of the royal decree of 7 June 2013 the criteria are replaced by that decree's own)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"Dit hoofdstuk is van toepassing op de arbeidsrelaties die bestaan in het raam van"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"de uitoefening van de werkzaamheden die zijn vermeld in artikel 20"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"worden weerlegbaar vermoed een arbeidsovereenkomst te zijn wanneer uit de analyse van de arbeidsrelatie blijkt dat meer dan de helft van de hiernavolgende criteria zijn vervuld"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"ontstentenis van enig financieel of economisch risico in hoofde van diegene die de werkzaamheden uitvoert"},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de prestaties geleverd door diegene die de werkzaamheden uitvoert;"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"het zelf geen werkgever zijn van persoonlijk en vrij aangeworven personeel of het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan te werven of zich te laten vervangen;"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"in ruimtes werken waarvan men niet de eigenaar of de huurder is of werken met materiaal dat ter beschikking wordt gesteld, gefinancierd of gewaarborgd door de medecontractant."},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"Wanneer blijkt dat meer dan de helft van de criteria, vermeld in de eerste paragraaf niet zijn vervuld, wordt de arbeidsrelatie, weerlegbaar vermoed een zelfstandigenovereenkomst te zijn."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"Dit vermoeden kan worden weerlegd door alle middelen van recht, onder andere op basis van de in deze wet bepaalde algemene criteria."},{"id":"e11","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"Dit hoofdstuk is niet van toepassing op de familiale arbeidsrelaties."},{"id":"e12","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"de arbeidsrelaties tussen bloedverwanten en aanverwanten tot de derde graad en tussen wettelijk samenwonenden"},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"meer dan 50 procent van de aandelen bezitten van de bedoelde vennootschap."},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-9eb04eef86ec9d283eeb5a83","quote":"met uitzondering van de artikelen 329, 337/2"},{"id":"e15","sourceId":"programme-act-2006-12-27","passageId":"p-9eb04eef86ec9d283eeb5a83","quote":"die in werking treden op 1 januari 2013"},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"specifieke criteria bepalen die eigen zijn aan"},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"het vervoer van goederen en of personen voor rekening van derden"},{"id":"e18","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"De in de eerste paragraaf bepaalde lijst kan door de Koning worden uitgebreid"},{"id":"e19","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"opgesomd in artikel 20, §2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de"},{"id":"e20","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"Artikel 2. De criteria bedoeld in artikel 337/2, §1, van de wet worden vervangen als volgt:"},{"id":"e21","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"en die de in de eerste paragraaf bepaalde criteria vervangen of aanvullen."},{"id":"e22","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op"},{"id":"e23","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"De criteria bedoeld in artikel 337/2"},{"id":"e24","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"nadat het advies werd ingewonnen van"},{"id":"e25","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"Deze drie organen verstrekken hun adviezen binnen vier maanden nadat het verzoek werd gedaan"},{"id":"e26","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"slechts bij een besluit vastgesteld na overleg in de Ministerraad onder de toepassing van dit hoofdstuk brengen"},{"id":"e27","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"volgens dezelfde procedure als deze bepaald in artikel 335"},{"id":"e28","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e29","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"voor de stoffering en de houtbewerking"},{"id":"e30","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e31","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"voor het bouwbedrijf en tot vaststelling van het aantal leden ervan"},{"id":"e32","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomit"},{"id":"e33","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn"},{"id":"e34","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978"},{"id":"e35","sourceId":"programme-act-2006-12-27","passageId":"p-9eb04eef86ec9d283eeb5a83","quote":"De Koning kan voor de artikelen 329, 337/2"},{"id":"e36","sourceId":"programme-act-2006-12-27","passageId":"p-9eb04eef86ec9d283eeb5a83","quote":"een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid."},{"id":"e37","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"de uitoefening van de activiteit die erin bestaat om voor rekening van derden alle soorten bewakings- en/of toezichtsdiensten uit te oefenen;"},{"id":"e38","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"met uitzondering van de ambulancediensten en het vervoer van personen met een handicap;"},{"id":"e39","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"De activiteiten die vallen onder het toepassingsgebied van het paritair comit"},{"id":"e40","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"voor de schoonmaak, die nog niet beoogd worden in 1"},{"id":"e41","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :"},{"id":"e42","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten,"},{"id":"e43","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"Er wordt een paritair comité opgericht \"Paritair Comité voor de stoffering en de houtbewerking\" genaamd"},{"id":"e44","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"Er wordt een paritair comité opgericht, genaamd \"Paritair Comité voor het bouwbedrijf\""}],"actor":{"text":"Parties to a labour relationship in the performance of works listed in art. 20 § 2 of Royal Decree No. 1 of 29 December 1992 on VAT (construction and other immovable works), in security and surveillance services for third parties, in transport of goods or persons for third parties (except ambulance services and transport of persons with a disability), or in activities within the scope of the joint committee for cleaning that are not already covered as such works, and the institutions assessing it.","evidenceIds":["e1","e2","e3","e17","e37","e38","e39","e40"]},"action":{"text":"The relationship is rebuttably presumed to be an employment contract when more than half of nine criteria are met, including absence of any financial or economic risk, guaranteed fixed pay regardless of results, not being an employer of personally and freely recruited staff or lacking the possibility to recruit staff or be replaced for the agreed work (either suffices for this criterion), and working in premises or with equipment provided, financed or guaranteed by the other party; when more than half are not met, it is rebuttably presumed to be self-employment.","evidenceIds":["e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"Either presumption can be rebutted by any legal means, among others on the basis of the general criteria of the Act.","evidenceIds":["e10"]},{"text":"The King may set specific criteria for one or more sectors, professions, categories of professions or professional activities that replace or complete the nine criteria, by the same procedure as art. 335. Extending the list of sectors (art. 337/1 § 2) follows its own procedure: advice of the board of the federal steering office of the social intelligence and investigation service, of the competent joint committees or subcommittees (or the National Labour Council) and of the High Council for the Self-employed and SMEs, given within four months of the minister's request; without a concurring unanimous advice within that period, the King can extend the list only by a decree deliberated in the Council of Ministers.","evidenceIds":["e16","e21","e27","e18","e24","e25","e26"]},{"text":"For labour relations concerning art. 20 § 2 RD No. 1 works that also fall within the scope of art. 1 of the royal decree of 18 May 1973 (joint committee for upholstery and woodworking), art. 1 of the royal decree of 4 March 1975 (joint committee for the construction industry), art. 1 § 1, 1) of the royal decree of 5 July 1978 (joint committee for metal, machine and electrical construction), or art. 1, 1) of the royal decree of 13 March 1985 (joint subcommittee for electricians: installation and distribution; not the other joint subcommittees of that decree), the royal decree of 7 June 2013, taken under art. 337/2 § 3, replaces the nine criteria of § 1 with nine construction-specific criteria (see lk-109ac083-a305-425a-a366-743a8d0f4081).","evidenceIds":["e19","e20","e21","e16","e22","e23","e28","e29","e30","e31","e32","e33","e34","e41","e42","e43","e44"]}],"exceptions":[{"text":"Not applicable to family labour relationships: between relatives by blood or marriage up to the third degree and legal cohabitants, and between a company and a natural person related in that way to whoever alone or together holds more than 50 percent of its shares.","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"Art. 337/2 §§ 1 and 2 entered into force on 1 January 2013 (art. 343 as amended by the Act of 25 August 2012), unless the King set an earlier date, which art. 343, second paragraph, allows; chapter V/1 was inserted by that Act.","evidenceIds":["e14","e15","e35","e36"]}],"quantities":[{"text":"More than half of the nine criteria (that is, at least five).","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-10: the timing now states the King's power under art. 343, second paragraph, to set an earlier entry-into-force date for art. 337/2 §§ 1 and 2; whether a royal decree used that power was not checked.","LR5 improvement 2026-12-10: the scope of the royal decree of 7 June 2013 is stated as that decree's art. 1 § 2 words it: it names only art. 1, 1) of the royal decree of 13 March 1985, not all of the joint subcommittees of that decree. The four joint-committee decrees are archived and name the committees: art. 1 of the royal decree of 18 May 1973 the joint committee for upholstery and woodworking (joint-committee-royal-decree-1973-05-18), art. 1 of the royal decree of 4 March 1975 the joint committee for the construction industry (joint-committee-pc124-royal-decree-1975), art. 1, § 1, 1 of the royal decree of 5 July 1978 the joint committee for metal, machine and electrical construction (joint-committees-royal-decree-1978-07-05), and art. 1, 1 of the royal decree of 13 March 1985 the joint subcommittee for electricians: installation and distribution (joint-subcommittees-royal-decree-1985-03-13). Criterion g) is stated as the alternative the text gives ('of het ontbreken van'), and the separate advisory procedure for extending the list of sectors (art. 337/1 § 2) is distinguished from the art. 335 procedure for specific criteria.","Research package rq-657f25877a5179ca189c6a43a4add823. Real articles: art. 337/1 (scope) and art. 337/2 (presumption) of Title XIII, read with art. 343 (entry into force).","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. Title XIII is the 'Labour Relations Act' (arbeidsrelatiewet); it is legislation, so no generally-binding royal decree is involved.","The works of art. 20 § 2 RD No. 1 are in the archived vat-royal-decree-1-art-20 (FisconetPlus, text from 1 January 2024; § 2: all work in immovable property within the meaning of VAT Code art. 19 § 2, plus listed supply-and-attach operations such as heating, sanitary and electrical installations, and the provision of staff for such work). For relationships in those works that also fall within art. 1 of the royal decree of 18 May 1973, art. 1 of the royal decree of 4 March 1975, art. 1 § 1, 1) of the royal decree of 5 July 1978 or art. 1, 1) of the royal decree of 13 March 1985, the royal decree of 7 June 2013 replaces the nine criteria of art. 337/2 § 1 with nine construction-specific criteria (proposition lk-109ac083-a305-425a-a366-743a8d0f4081). That decree is archived as published in the Official Gazette of 25 June 2013 (construction-labour-relations-royal-decree-2013-06-07) and matches the Administrative Commission's reproduction (labour-relations-commission-annual-report-2023) apart from typography; it entered into force on 5 July 2013 (tenth day after publication) and Justel's consolidated page (read 9 December 2026, not archived) shows no amendment. Royal decrees with specific criteria for the other sectors (security, transport, cleaning) were not read.","'At least five' is a derived reading of 'more than half of' nine criteria.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: directly relevant to construction subcontracting with self-employed workers. Flie may let the office record answers to the applicable criteria for a subcontractor engagement as a self-assessment aid with a warning (for construction relationships within the 2013 decree's scope, that decree's nine criteria instead of the statutory nine), but must not present the result as a legal qualification or block an engagement on it.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-6c92090c-6c28-48df-b379-c858c73b7630

- inputSha256: `d0fe02127e5c67fee6bda58ec254432bc948ff811b030781fa3ba32efc3a7ebd`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (context), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (cited), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c92090c-6c28-48df-b379-c858c73b7630","kind":"obligation","title":"Act of 8 December 2013, art. 31sexies as inserted (applicable 1 April 2014 to 31 December 2026): each person must register presence on site immediately and daily; employer supplies compatible registration means; off-site registration exception (repealed from 1 January 2027)","actor":{"text":"Each person listed in art. 31bis § 1 presenting on a covered site; employers; execution directorate, contractors or subcontractors engaging self-employed persons.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Register own presence on the site; employers deliver a registration means compatible with the on-site device to their workers; whoever engages a self-employed person delivers the means to that person.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Covered site: a temporary or mobile site within art. 31bis, § 2, where the total amount of works excluding VAT is at least €500,000 since 1 March 2016 (€800,000 before; lk-6df412f6-e660-42d0-a5d9-636afcb042d9, current text lk-35dba91e-200a-4627-ae4d-00bff61477f4).","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"If registration takes place elsewhere than on the site, the personal on-site duty in § 1 does not apply; the responsible persons must ensure registration actually happens with equivalent guarantees, checked by the Minister of Work. This applies until 31 December 2026: § 3 is repealed from 1 January 2027 (Programme Act of 30 May 2026, art. 127, 4°).","evidenceIds":["e4","e5","e6","e9"]},{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Wellbeing Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e16","e17","e18","e19","e20"]}],"timing":[{"text":"Immediately and daily on presenting at the site.","evidenceIds":["e1"]},{"text":"The 'daily' wording and the off-site exception apply until 31 December 2026. From 1 January 2027 the Programme Act of 30 May 2026, art. 127 (chapter 1 of title 6, in force on that date under royal decree of 16 September 2026, art. 8) deletes 'en dagelijks' and repeals § 3; the 2027 text (registration at each arrival and departure, own registration means when the social security online application is used) is stated in lk-47f4364c-db3f-4846-b262-8988321a843c.","evidenceIds":["e8","e9","e10","e11","e12","e13"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel text of the Act of 8 December 2013 (NUMAC 2013012282, Belgian Official Gazette 20 December 2013, erratum 4 April 2014). Art. 16: arts. 2 to 5 in force 1 January 2014, arts. 6 to 14 on 1 April 2014, arts. 1, 15 and 16 on publication. This is the original amending act; the provisions it inserted have since been amended (notably by the Programme Acts of 26 December 2022 and 30 May 2026); the current consolidated Welfare Act and Act of 27 June 1969 must be checked.","The King's determinations are not in this source. Cross-check 2026-12-08: royal-decree-2014-02-11 arts. 15 and 16 (passages p-f912da2f754f71af75f9143b, p-2e8ae3f48a88e0b23afd6aae) make the notifying contractor ensure that the client, the public-procurement representative, the design and control directorates and the safety coordinator hold a compatible means, or register them by another automatic method, and require the on-site device to accept the eID, the electronic residence card, the L1 receipt and other RSZ-accepted documents. Current force not certified.","Contradiction (from 1 January 2027): the archived consolidated welfare-act-1996 art. 31sexies § 1 (passage p-8e9bd7ac6be1801242e271d9, Justel text updated to 1 June 2026) shows 'en dagelijks' deleted by the Programme Act of 30 May 2026, art. 127, annotated in force 1 January 2027; programme-act-2026 art. 127 also adds 'bij elke aankomst en vertrek' (registration at each arrival and departure), which the archived Justel consolidation does not display, while the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) does. royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) puts that chapter in force on 1 January 2027. 'Daily' registration is therefore not the wording of the archived consolidated text from that date. Current force not certified.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct any article of the Programme Act of 30 May 2026, so the later amendments mentioned above are not affected by it; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified. The Liantis article (passage p-21f732a0a8e2cc773b8ef4da) also describes the Programme Act of 30 May 2026 regime as registration at arrival and at departure on temporary or mobile sites with works of at least EUR 500,000 excluding VAT, excluding cleaning activities, with no prior registration, for workers, self-employed persons and subcontractors; this matches the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round I; guidance, not law): the RSZ leaflet rsz-ciao-leaflet-construction (passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) lists two ways to register: by smartphone, through the employer's own app, through a QR code or web link from the employer leading to the 'Check in and out at work' online service, or directly in that service (sign-in with itsme or the MyGov app, for non-Belgians eIDAS or e-mail TOTP, with geolocation switched on); or automatically with a badge or another means chosen by the employer. hrpbw-advice-281-check-out-construction (passage p-d84646e9001b33a9e79f8fb3; opinion, not law) notes that, without advance registration, foreign workers may be unable to register when no registration device is on site because the mobile app was then technically not usable for them, and asks for formally fixed solutions. Whether each listed means meets the legal 'own means' and equivalent-method rules is not settled by these texts.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-0641e6d451465f0caf204963 and p-1bf8629313e90e92cfb2937d) and rsz-ciao-who (passage p-1a5c618601d342f94901b74c) say that under 'Check in and out at work' workers, self-employed persons, agency workers, job students and trainees register their own presence immediately and on site, that registration cannot be made in advance, and that for works in immovable property an IN is registered on arrival and an OUT on leaving the workplace, without registering rest breaks, from 1 April 2027. Apart from the date this matches Programme Act 2026 art. 127 and royal-decree-2026-09-16 as summarised above. Contradiction: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131 give 1 January 2027; guidance does not move a commencement set by law, no archived legal text sets 1 April 2027, and the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-f4204a25ab33f47b40264dd8) tells employers, contractors and undertakings with a contract with a client to make a registration system available to the subcontractors they engage, or agree by mutual consent that the contractor and any subcontractors apply an alternative registration method; to ensure that the data for their undertaking are actually and correctly registered and sent to the database; to give their workers a registration means compatible with the registration device at the workplace; and to inform their staff of the procedure. Passage p-1a5c618601d342f94901b74c adds that self-employed persons who engage subcontractors are bound by the same rules as employers. This restates the chain, transmission and compatible-means duties of welfare-act-1996 arts. 31quater to 31sexies and settles nothing beyond them. Current force not certified.","Contradiction (from the commencement of Programme Act 2026 art. 127): programme-act-2026 art. 127, 4° (passage p-28c919c227d4b4a905e3c395) reads 'paragraaf 3 wordt opgeheven', repealing art. 31sexies § 3; the archived consolidated welfare-act-1996 art. 31sexies (passage p-8e9bd7ac6be1801242e271d9, Justel text updated to 1 June 2026) shows § 3 as '[3 ...]3', annotated W 2026-05-30/01, art. 127, in force 1 January 2027. The off-site registration exception stated here (and in the title) is therefore not in the archived consolidated text from that date; the line above on 'daily' does not cover it. social-penal-code-2010 art. 132, first paragraph, 9° to 11° (passage p-b1d77c0e52bdc7abce03cc72) still refers to art. 31sexies § 3. Current force not certified.","Cross-check 2026-12-09 (bill memorandum, not law; chamber-doc-56-1378-001-programme-act-bill passages p-cc1ac5656cb7c8a297212a25 and p-976cc57040869f2d6e6edf55): the memorandum says the repealed § 3 of art. 31sexies is the possibility to register from a place other than the site, which answers the exception line as to intent. On 'own means' it says the worker registers himself with means supplied by the employer 'such as a QR code or another method', that an employer who met his duties is not answerable for a worker's forgetting, error or refusal, and that no smartphone need be supplied. Unsettled: this is intent; no archived legal text decides whether an employer's own automated system satisfies the last paragraph of § 2.","LR5 improvement 2026-12-10: the claims stated the 2013 text of art. 31sexies without an end. Title, exception and timing are now bounded to 1 April 2014 to 31 December 2026, legalValidity is set with the amending and commencement texts, a covered-site condition (art. 31bis, § 2) is added, and the 2027 text is linked (lk-47f4364c-db3f-4846-b262-8988321a843c) rather than restated. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies. The amendments of 25 February 2023 (Act of 26 December 2022, art. 9) only add data-protection advice to the King's powers in § 2."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren."},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat."},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel"},{"id":"e4","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is"},{"id":"e5","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"In dat geval treffen de in"},{"id":"e6","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."},{"id":"e7","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;"},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 3 wordt opgeheven."},{"id":"e10","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e11","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"TITEL 6. - Strijd tegen sociale fraude"},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e17","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e18","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e19","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e20","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e7"],"note":"Art. 16, 2° of the Act: arts. 6 to 14, including art. 11 that inserts art. 31sexies, in force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e9","e10","e11","e12","e13"],"note":"Exclusive, for the 'daily' wording and the off-site exception of § 3; the duty to supply a compatible registration means in § 2 continues, with an own-means paragraph added. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies."},"verifiedOn":"2026-12-10"}}
```

## lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c

- inputSha256: `00d5562ab0cac3c2c8036c5c0131b78fe7b34671dfeb48185e754e9d33f195ca`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-2d48060660ea96eb7bf9df23 (context), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (cited), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (cited), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), programme-act-2026/p-6393a50b6bff817441c78085 (context), programme-act-2026/p-53b2450c31c8663d5ce8efed (cited), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (cited), programme-act-2026/p-28c919c227d4b4a905e3c395 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c","kind":"obligation","title":"Act of 8 December 2013, arts. 31quater and 31quinquies as inserted (applicable 1 April 2014 to 31 December 2026): execution directorate, contractors and subcontractors must make the registration system available down the chain or apply an equivalent method, and ensure registration before entering the site","actor":{"text":"Execution directorate (or assimilated declaring contractor), each contractor and each subcontractor in the chain.","evidenceIds":["e1","e2"]},"action":{"text":"Make the registration system available to the next link (or agree on an equivalent method), use it and pass it on; be responsible for delivery, installation and proper functioning of an on-site device, or take measures for equivalent guarantees when registering elsewhere; ensure that each person entering the site on their behalf is registered.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Covered site: a temporary or mobile site within art. 31bis, § 2, where the total amount of works excluding VAT is at least €500,000 since 1 March 2016 (€800,000 before; lk-6df412f6-e660-42d0-a5d9-636afcb042d9, current text lk-35dba91e-200a-4627-ae4d-00bff61477f4).","evidenceIds":["e13","e14"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Wellbeing Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e15","e16","e17","e18","e19"]}],"timing":[{"text":"Before the person enters the site (text applicable until 31 December 2026).","evidenceIds":["e5"]},{"text":"These texts apply until 31 December 2026. From 1 January 2027 (Programme Act of 30 May 2026, chapter 1 of title 6, in force on that date under royal decree of 16 September 2026, art. 8): art. 125 replaces art. 31quater, § 2, first paragraph by an unconditional responsibility for delivery, placement and proper functioning of the on-site device and repeals the second paragraph (registration elsewhere with the same guarantees), stated in lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc; art. 126 replaces the result duty of art. 31quinquies, third paragraph ('ensures that each person ... is registered before entering') by a duty to take the necessary measures so that each person can register before entering or leaving the site, and adds immediate transmission, stated in lk-8d0d007c-fcb1-432b-9199-299fdf755dfe.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel text of the Act of 8 December 2013 (NUMAC 2013012282, Belgian Official Gazette 20 December 2013, erratum 4 April 2014). Art. 16: arts. 2 to 5 in force 1 January 2014, arts. 6 to 14 on 1 April 2014, arts. 1, 15 and 16 on publication. This is the original amending act; the provisions it inserted have since been amended (notably by the Programme Acts of 26 December 2022 and 30 May 2026); the current consolidated Welfare Act and Act of 27 June 1969 must be checked.","Art. 31quinquies (art. 10 of the Act) is cited from the neighbouring passage for the 'before entering' timing.","Cross-check 2026-12-08: welfare-act-1996 art. 31quater (passage p-08e7192b9c52777d0f568d10, Justel text updated to 1 June 2026): § 1 places the duty on the execution directorate, each contractor it engages and every subsequent subcontractor; § 2, as replaced by the Programme Act of 30 May 2026, art. 125 (annotated in force 1 January 2027), makes those persons responsible for delivery, placement and proper functioning of the device and repeals the second paragraph. Current force not certified.","Cross-check 2026-12-08: welfare-act-1996 art. 31quinquies (passage p-d8919dc1c0c81555db9cadb4), as amended by art. 126 of that Act, requires immediate transmission and that each person can register before entering or leaving the site. Current force not certified.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct any article of the Programme Act of 30 May 2026, so the later amendments mentioned above are not affected by it; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified. The Liantis article (passage p-21f732a0a8e2cc773b8ef4da) also describes the Programme Act of 30 May 2026 regime as registration at arrival and at departure on temporary or mobile sites with works of at least EUR 500,000 excluding VAT, excluding cleaning activities, with no prior registration, for workers, self-employed persons and subcontractors; this matches the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-f4204a25ab33f47b40264dd8) tells employers, contractors and undertakings with a contract with a client to make a registration system available to the subcontractors they engage, or agree by mutual consent that the contractor and any subcontractors apply an alternative registration method; to ensure that the data for their undertaking are actually and correctly registered and sent to the database; to give their workers a registration means compatible with the registration device at the workplace; and to inform their staff of the procedure. Passage p-1a5c618601d342f94901b74c adds that self-employed persons who engage subcontractors are bound by the same rules as employers. This restates the chain, transmission and compatible-means duties of welfare-act-1996 arts. 31quater to 31sexies and settles nothing beyond them. Current force not certified.","Contradiction (from the commencement of Programme Act 2026 art. 125): programme-act-2026 art. 125 (passage p-53b2450c31c8663d5ce8efed) replaces the first paragraph of art. 31quater § 2 by an unconditional duty ('De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.') and provides 'het tweede lid wordt opgeheven'; the archived consolidated welfare-act-1996 art. 31quater § 2 (passage p-08e7192b9c52777d0f568d10, annotated W 2026-05-30/01, art. 125, in force 1 January 2027) shows that sentence and '[3 ...]3' in place of the second paragraph. The condition 'where registration uses a device on site' and the off-site 'same guarantees' branch stated in this proposition's action (the repealed second paragraph is that off-site branch) are not in the archived consolidated text from that date. Current force not certified.","LR5 improvement 2026-12-10: the claims stated the 2013 texts of arts. 31quater and 31quinquies without an end. Title and timing are now bounded to 1 April 2014 to 31 December 2026, legalValidity is set with the amending and commencement texts, a covered-site condition (art. 31bis, § 2) is added, and the 2027 texts are linked (lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe) rather than restated. The change from a result duty to a means duty in art. 31quinquies matters for liability from 1 January 2027. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies. The amendments of 25 February 2023 (Act of 26 December 2022, arts. 7 and 8) only add data-protection advice to the King's powers."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-bd136e3cdc14d2d1361e6f8d","quote":"De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze"},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-bd136e3cdc14d2d1361e6f8d","quote":"Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet"},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-bd136e3cdc14d2d1361e6f8d","quote":"zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e4","sourceId":"presence-registration-act-2013-12-08","passageId":"p-bd136e3cdc14d2d1361e6f8d","quote":"Indien de registratie gebeurt op een andere plaats treffen zij de nodige maatregelen opdat deze registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."},{"id":"e5","sourceId":"presence-registration-act-2013-12-08","passageId":"p-4f62e14a21f716067c3ed15c","quote":"Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden."},{"id":"e6","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"het tweede lid wordt opgeheven."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e9","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e10","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"TITEL 6. - Strijd tegen sociale fraude"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e17","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e18","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e19","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e6"],"note":"Art. 16, 2° of the Act: arts. 6 to 14, including arts. 9 and 10 that insert arts. 31quater and 31quinquies, in force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7","e8","e9","e10","e11","e12"],"note":"Exclusive, for the device paragraph of art. 31quater, § 2 and the third paragraph of art. 31quinquies as stated; the chain duty of art. 31quater, § 1 continues unchanged. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies."},"verifiedOn":"2026-12-10"}}
```

## lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99

- inputSha256: `c87cecad0b40cd2c1f08a362c90fb90af57c82aef6871a609dd9a277affab2f9`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (context), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (cited), programme-act-2023-12-22/p-094699b71f8780533071e873 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), rsvz-withholding-press-release-2026-09-28/p-d4fe553620b0324611b8bafb (cited), rsvz-withholding-press-release-2026-09-28/p-9821f76d7f3ab432c9559aba (cited), rsvz-withholding-press-release-2026-09-28/p-0a19892e5d747a06f79f40d9 (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99","kind":"obligation","title":"Principal or contractor paying for article 30bis works must withhold 15% (excl. VAT) and pay it to RSVZ when the payee is listed with self-employed social debts","actor":{"text":"A principal paying a contractor, and a contractor paying a subcontractor, all or part of the price for works within paragraph 1 (the principal: enacted and consolidated § 6, first paragraph; the contractor: second paragraph).","evidenceIds":["e1","e2","e6","e8"]},"action":{"text":"At the payment, withhold 15 percent of the amount owed, excluding VAT, and pay it to RSVZ according to rules set by the King. The article also continues to apply in bankruptcy or any other concurrence of creditors, and in case of assignment, garnishment, pledge, giving in payment or a direct claim under article 5.110 of the Civil Code (§ 8).","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"At the moment of payment it has been established, on the basis of the publicly accessible database, that the payee has social debts (art. 15/1, § 6; since art. 142 of the Programme Act of 30 May 2026, in force 11 June 2026, the consolidated § 6 refers to the database of § 4). A (sub)contractor is listed in that database, which has evidential force for the § 6 duty, after RSVZ's notice and fifteen calendar days without settlement or a payment plan with the social insurance fund (consolidated § 4).","evidenceIds":["e1","e2","e6","e7","e8","e9"]},{"text":"The works are works within art. 15/1, § 1, 1°, that is the works of art. 30bis, § 1, 1°, a) of the Act of 27 June 1969, which include the delivery of ready-mix concrete. The RSVZ release of 28 September 2026 (guidance) speaks of a co-contractor performing works in immovable property; register Q-e694eb3e conflict 62 records the narrower guidance reading against the law, with the law reading as the default and any other value a company value.","evidenceIds":["e16","e17","e18"]}],"exceptions":[{"text":"Does not apply to a principal who is a natural person having the works carried out exclusively for private purposes.","evidenceIds":["e4","e10"]},{"text":"Not counted as social debts (§ 1, 5°): amounts totalling at most EUR 558.55, a base amount linked to the index of art. 14, § 1 and adjusted on 1 January each year, so not to be applied nominally (for 2026 the art. 14, § 1 fraction is 676.50/142.75 under the royal decree of 25 November 2025, art. 1, 2°, which applied to 558.55 gives EUR 2,647.00; the RSVZ press release of 28 September 2026, guidance and not law, states the same EUR 2,647), amounts not yet due when RSVZ checks, amounts under a correctly observed payment plan, and amounts where the debtor already has a debt under art. 30bis or 30ter of the Act of 27 June 1969 and under art. 55 of the Recovery Code (see lk-581d76b9 for the reading of 'en').","evidenceIds":["e11","e12","e13","e14","e15","e21","e22","e24","e25"]}],"timing":[{"text":"Assessed at the moment of each payment; the King sets the period within which the amount is imputed on the social debts and the period and rules for refunding any excess, and the transfer to the competent social insurance fund(s). The RSVZ release (guidance) words it as a check before payment of the invoice.","evidenceIds":["e1","e3","e18"]},{"text":"Art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023; the archived consolidation of royal decree no. 38 gives 1 July 2024 as its entry into force.","evidenceIds":["e23"]}],"quantities":[{"text":"15 percent of the amount owed, excluding value added tax. The RSVZ release (guidance), which attributes the duty to the Programme Act of 22 December 2023, says 15% of the invoice amount excluding VAT, paid to RSVZ.","evidenceIds":["e1","e2","e6","e19","e20"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; later amendments of Royal Decree no. 38 were checked on 2026-12-10: art. 142 of the Programme Act of 30 May 2026 (in force 11 June 2026) replaced § 4 and repointed §§ 5 and 6 to the § 4 database (e6, e7); the French text in the Belgian Official Gazette and the Code of Economic Law were not checked.","Cross-check 2026-12-08: royal-decree-2024-07-17 art. 2, inserting art. 53bis/2 in the general regulation of 19 December 1967 (passage p-b9d6773462014da9695788aa), requires the withheld amount to be paid at the same time as the payment to the (sub)contractor and exclusively by transfer to the bank account of the RSVZ ('het Rijksinstituut'), with the information needed for allocation; arts. 53bis/3-53bis/4 (p-443122627e71cf3172e5c7c5) govern allocation to funds within 10 working days and refunds. Art. 3 (p-f0991cc899676379ce52ffa8) and the Justel header (p-2dd29c1cbcebe8f1d9358d0a, in force 1 July 2024) tie its commencement to Title 5 chapter 1 of the Programme Act of 22 December 2023. Current force not certified. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified.","Flie does not process invoices or payments; any feature should at most surface an office-side reminder to check the official RSVZ service, never compute or claim a withholding as done.","The enacted article 15/1 text in this archive provides a withholding-and-transfer obligation and an administrative fine; it does not itself contain a joint and several liability of the principal for the contractor's self-employed social debts comparable to article 30bis of the Law of 27 June 1969. Do not infer such liability from this proposition; the only liability reference is to amounts owed as jointly liable under article 15, paragraph 1, third paragraph, of Royal Decree no. 38 (a pre-existing company liability for partners' contributions).","Contradiction: royal-decree-2024-07-17 art. 53bis/2 (passage p-b9d6773462014da9695788aa) says the withheld amount is paid exclusively by transfer to the RSVZ's bank account, whereas RSZ guidance (rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b) says the social part, including the RSVZ part, must be paid to the RSZ account 'Retenue Sociale Inhoudingen' and cannot be paid directly to the RSVZ. No archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-08: check-inhoudingsplicht-service (p-da377294603a9bb0e83d0da3), the FOD Financiën and RSZ check-service page (not law, undated), names only FOD Financiën and/or RSZ as recipients of withheld amounts and refers to RSZ and RSVZ websites for social debts (p-cdd7d06a747d6d00ebdd8a10); this fits the RSZ guidance that the RSVZ part is paid through RSZ, but does not settle the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account).","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) says the 15% is 'doorgestort aan het RSVZ', that the online check gives the account number and payment reference for a red status, and advises paying the withholding first and the balance afterwards; securex-withholding-construction-cleaning-faq (p-a1d5522ba97ace5ef7908e48) says only that the amount is paid 'rechtstreeks aan de administratie'. Neither names the account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (RSVZ account) and the RSZ guidance (RSZ account), and as private commentary they weigh less than the RSZ guidance. DLPA's 'withholding first, balance afterwards' is advice; art. 53bis/2 (p-b9d6773462014da9695788aa) requires payment at the same time as the payment to the (sub)contractor.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-7c1d5dff22339172a4742dfb) says a principal that does not apply the RSVZ withholding can also be held liable for the (sub)contractor's debts, whereas royal-decree-38-1967 art. 15/1 (p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) contains no joint liability of the principal and art. 17bis, § 1quinquies (p-480d18105e50960318975559) provides only the fine. No archived text found supports DLPA's statement; it is private commentary and does not override the law text.","Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-f5c7e25726db037a69f898c1) says the principal withholds 15% of the invoice amount excluding VAT and pays it over to RSVZ, which passes it on to the (sub)contractor's social insurance fund, and that the application shows 15% (RSVZ debts only), 35% (RSZ debts) or 50% (both) in its 'Sociale zekerheid' section and computes the amount. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d082c6a7417e8b179ec0c412) says the base is 15% excluding VAT whether VAT is charged or reverse-charged (example: EUR 8,000 invoice, EUR 1,200 withheld, EUR 6,800 paid), paid at the same time as the invoice with the structured communication the online service generates, unique per withholding; INASTI then allocates the amounts among the funds and refunds any excess under chapter IIbis of the general regulation (royal-decree-2024-07-17). Neither names the bank account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account, p-b9d6773462014da9695788aa) and the RSZ guidance (payment through the RSZ account).","Cross-check 2026-12-08: news-rsvz-withholding-2026-09-28 (news.belgium.be publication of RSVZ's press release of 28 September 2026, the same text as rsvz-withholding-press-release-2026-09-28; guidance, not law) (p-f90ddb39f1584f59a7917a9b) says principals, contractors and subcontractors check before paying the invoice whether the co-contractor has self-employed social debts and, if so, withhold 15% of the invoice amount excluding VAT and pay it 'aan het RSVZ'; for a red status the check platform gives the information needed to make the payment (p-e4615daee3c18eaa21b435ab). This fits royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ, p-b9d6773462014da9695788aa), but the press release names no bank account, so it does not settle the conflict with the RSZ guidance that the RSVZ part is paid through the RSZ account (rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b); the law text governs. Current force not certified.","Note (2026-12-08): whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start.","Cross-check 2026-12-09 (RSZ notice, web page and OpenAPI file; guidance and a technical contract, not law; rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560, p-3b47ea8befe15ace3cfdb5c0; rsz-withholding-billretainment-webservice-page p-e98e921627d5e7089f18a3f5; rsz-withholding-billretainment-rest-openapi-v2, no indexed passage, member 'billretainmentV2.1 extern.yaml'): RSZ counts RSVZ debts among the 'sociale schulden', returns one social percentage (0, 15, 35 or 50) and one structured communication, and has the whole social withholding paid to the RSZ account 'Retenue Sociale Inhoudingen' (BE76 6790 0001 9295). These are three further RSZ sources on the guidance side of the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment exclusively to the RSVZ account). Guidance against law: the conflict remains unsettled, and no archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-09 (RSZ notice, not law; rsz-withholding-contractors-clients-notice p-336c6516056c7f964822f266): RSZ states that 'De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen voorziet geen beperking': the certificate that the same notice describes for limiting the RSZ withholding has no RSVZ counterpart. This matches art. 15/1, § 6 as enacted (programme-act-2023-12-22 p-79932ee0d71129741260fe12), which provides only for refund of any excess; the full 15% is withheld whatever the size of the debt.","Cross-check 2026-12-10 (Council of State advice 74.803 of 10 November 2023 on the preliminary draft, not law; council-of-state-advice-74803-programme-act-2023 passage p-ecee34de15814329a7994ff8): the Council describes the draft art. 15/1 as requiring the principal to withhold fifteen per cent 'en te storten aan het Rijksinstituut' (the RSVZ), and notes that, unlike arts. 30bis and 30ter of the Act of 27 June 1969, the withholding is 'niet beperkt tot het bedrag van de schulden' of the contractor. This only restates the draft wording that was enacted as art. 15/1, § 6 (payment to the RSVZ under rules set by the King); the advice predates the royal decree of 17 July 2024 and the RSZ guidance, says nothing about the bank account and takes no side in the account conflict, which stays unsettled.","The consolidated § 6 is quoted as e6: its first paragraph refers to the publicly accessible database 'bedoeld in paragraaf 4' (a database with evidential value in which a debtor is listed only after notice and fifteen calendar days; see lk-2927c93f-04ea-4a12-93be-570ac89d159b), whereas the enacted wording quoted as e1 refers to the database of paragraph 2. The second paragraph of § 6 (contractor paying a subcontractor, quoted as e2) says 'een voor het publiek toegankelijke gegevensbank' without a paragraph reference, in both versions.","Overlap: this record combines both payers; the consolidated text is also carried per payer by lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a (principal) and lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c (contractor), and the same duty as bill text by lk-6269f266-f26d-419c-bed4-074fe42cdc1a. The exclusions from 'social debts' (art. 15/1, § 1, 5°) are in lk-06568953-81fa-433e-a50f-d0e96f0af424 and lk-581d76b9-3466-41bc-acbe-1a7546151bda. No canonical record among them has been chosen.","LR5 improvement 2026-12-11: lk-e89abbb2-1201-48ea-80f7-3e1f67de779b, which stated the same § 6 duty from the consolidated royal decree no. 38 and the RSVZ press release of 28 September 2026, is superseded by this record (SUPERSEDES edge). Its evidence is merged as e8 to e20: the consolidated § 6 second paragraph (e8), § 4 listing (e9), consolidated § 7 (e10), the § 1, 5° exclusions (e11 to e15, added as an exception), the § 1, 1° definition of works with art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 (e16, e17, added as a condition with register Q-e694eb3e conflict 62) and the release's wording as guidance (e18 to e20). The RSVZ release's start ('end of October') and payee statements are covered by the limitations above.","LR5 improvement 2026-12-11: the exception called EUR 558.55 '(indexed)' only; it now says, from royal decree no. 38, that 558.55 is a base amount linked to the index and adjusted every 1 January, with the 2026 fraction of the royal decree of 25 November 2025 (rsvz-index-royal-decree-2025-11-25). That decree fixes the fraction for calculating the 2026 contributions and does not itself mention art. 15/1 or the resulting amount; EUR 2,647.00 is therefore a calculation, confirmed by the RSVZ press release (guidance, not law).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the entry into force shown in the consolidated text was added to the timing."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning bepaalde regels."},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut, volgens de door de Koning bepaalde regels."},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden, alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het bedrag van de sociale schulden overschrijden.\nDe Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder verschillende sociale verzekeringsfondsen."},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e5","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.\"."},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\naannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek\ntoegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning\nbepaalde regels."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\nonderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek\ntoegankelijke gegevensbank, dat hij sociale schulden heeft"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving\nde sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de\nsociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het\npubliek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting."},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:"},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro."},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het\nmoment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2\nnagaat of er sociale schulden zijn;"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28\ndecember 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening"},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975"},{"id":"e18","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-d4fe553620b0324611b8bafb","quote":"Deze verplichting schrijft voor dat opdrachtgevers, aannemers en\nonderaannemers voor de betaling van de factuur moeten nagaan of hun medecontractant, die werken in\nonroerende staat uitoefent, sociale schulden heeft in het sociaal statuut van de zelfstandigen."},{"id":"e19","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-d4fe553620b0324611b8bafb","quote":"dan moet 15 % van het factuurbedrag exclusief btw worden ingehouden en aan het RSVZ worden\ngestort."},{"id":"e20","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-d4fe553620b0324611b8bafb","quote":"De programmawet van 22 december 2023 voerde een inhoudingsplicht in op facturen in het sociaal\nstatuut van de zelfstandigen"},{"id":"e21","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar"},{"id":"e22","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-9821f76d7f3ab432c9559aba","quote":"Ook leiden schulden waarvan het bedrag onder de wettelijke drempel\nblijft (2.647 euro voor 2026) niet tot de toepassing van de regeling."},{"id":"e23","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e24","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75."},{"id":"e25","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Dit koninklijk besluit treedt in werking op 1 januari 2026."}],"relationships":[{"type":"SUPERSEDES","target":"lk-e89abbb2-1201-48ea-80f7-3e1f67de779b","evidenceIds":["e1","e2","e6","e8"],"note":"Same art. 15/1, § 6 duty of royal decree no. 38 (database listing at payment, 15% of the amount owed excluding VAT, payment to RSVZ); the duplicate's evidence and exceptions are merged here."}]}
```

## lk-9c245777-4bd8-40a0-b16b-6098eb3df50e

- inputSha256: `ba5ed2d7ba10b582cf3ce7627a4a1d5d7aa2361784d864a8bec17940bb54e93a`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context), programme-act-2026/p-587d581d25b32660052c249d (cited), programme-act-2026/p-4df8eb6e6b3ae8ca743eaf10 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9c245777-4bd8-40a0-b16b-6098eb3df50e","kind":"financial","title":"Wage index moderation: indexation of base wages for reference wages above EUR 4,000 has effect only up to 2 percent of the reference wage capped at EUR 4,000 until the moderation effect is reached (Programme Act 2026, arts. 56 to 63)","actor":{"text":"Employers and workers bound by an employment contract under the Act of 27 June 1969 (and listed public-sector and other persons), and sector or company wage scales within the Act of 5 December 1968, where the reference wage exceeds EUR 4,000.","evidenceIds":["e1","e2","e6"]},"action":{"text":"From 1 June 2026, legal, regulatory and contractual provisions linking scale and real base wages to an indexation mechanism have effect only up to 2 percent of the reference wage capped at EUR 4,000, until the moderation effect (cumulative index of 2% since the start of the period) is reached; afterwards indexation again has full effect and any index above 2% at that moment applies to the full reference wage. A second moderation period applies from 1 January 2028 on the same terms, with the EUR 4,000 limit then linked to the pivot index of 1 June 2026.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"For workers paid by the hour, the monthly reference wage is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three; part-time wages are converted to full time.","evidenceIds":["e6"]},{"text":"Whether the EUR 4,000 is exceeded is assessed at the moment the indexation mechanism is applied.","evidenceIds":["e2"]},{"text":"The reference wage of a person who enters service after the start of the first moderation period is deemed to have undergone the index adjustments since the start of that period (art. 59, § 6); the same applies, for the second period, to a person who enters service with the employer concerned after 1 January 2028 (art. 60, § 6; that date moves with a date set by the King under art. 60, § 7). The 2 percent count therefore does not start again at the hiring date.","evidenceIds":["e8","e9"]}],"timing":[{"text":"First moderation period from 1 June 2026; second from 1 January 2028 or a date set by the King under art. 60, § 7; chapter in force on the day of publication in the Gazette (art. 63).","evidenceIds":["e3","e5","e7"]}],"quantities":[{"text":"Threshold and cap EUR 4,000 reference wage per month (full-time); moderation 2 percent per period.","evidenceIds":["e2","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","Wording 'slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro' is reproduced. No implementing royal decree (art. 62) or end-of-period decision of the King was found in the archive (search for 'loonmatiging', 'indexmatiging' and '4.000'). pc124-minimum-wages-2026 (FOD WASO page last edited 8 October 2026, p-f05d945692af1c368dbca72d) records a PC 124 indexation of 0.834833 pct. in October 2026 and says sector-CAO indexation applies only to minimum wages; it does not mention the moderation, so how PC 124 applies it to hourly scales remains not established.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 56 to 63; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm, fisconet-faq-shift-night-work-one-third-norm and fisconet-commentary-art-275-5-cit92 concern only the art. 275/5 withholding exemptions and do not address this measure.","Cross-check 2026-12-09 (bill and supplementary committee report, not law; chamber-doc-56-1378-001-programme-act-bill passage p-0ff4819b44e85e12e7d67159, chamber-doc-56-1378-039-supplementary-report-social-affairs passages p-c84ea3ebbb0883e1a371b391 and p-075d8ca3be83e31b25820ed5): the index chapters were bill arts. 52 to 84 and are Act arts. 56 to 88 (bill art. 55 is Act art. 59). The bill already set the first moderation period from 1 June 2026. In the second reading of 21 May 2026 the committee adopted the articles and rejected the amendments. Wording not compared line by line.","LR5 improvement 2026-12-11: the title said indexation 'has effect only on 2% of a reference wage', which can be read as indexing 2% of the wage; art. 59, § 1 ('slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro') means effect only up to 2 percent of the reference wage capped at EUR 4,000. The title now follows the action. Claims unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-385220488e8a6cbcf6a31f8f","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen"},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-587d581d25b32660052c249d","quote":"Art. 63. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode."},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028."}]}
```

## lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672

- inputSha256: `5209aa7ce727e4fa95ac423f77245976cdb5399d2520616f313f8380ddf7f08d`
- dependencyDigests: `{}`
- passages: recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (context), recovery-code-art-55/p-bb3b7b39b51fa15c5cb201df (cited), recovery-code-art-55/p-2bba2ae34f1f7d38f95a79c2 (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (context), recovery-code-art-54/p-2972ee5f2782dd611601d0cd (context), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672","kind":"exception","title":"Recovery code article 55, § 4: correct withholding releases the principal or contractor from the joint liability of article 54, §§ 1 and 2","actor":{"text":"Principal or contractor paying a (sub)contractor with fiscal and non-fiscal debts at the moment of payment.","evidenceIds":["e1"]},"action":{"text":"When the 15% withholding and payment over were correctly made at every payment of part or all of the price, the article 54, §§ 1 and 2 joint liability is not applied; when they were not, any amounts paid over are deducted from the amount for which the principal or contractor is held liable.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Correct withholding and payment at each payment, not only some payments.","evidenceIds":["e1"]}],"exceptions":[{"text":"Article 55, § 4 names only the joint liability of article 54, §§ 1 and 2. It does not name the separate stepped liability of article 54, § 8, under which the principal, the contractor and every intervening subcontractor are jointly and severally liable when sums claimed from a subcontractor under §§ 1 and 2 are not or not fully paid (lk-1fa9d88c-d368-4d76-b1ba-3a1b01dc88aa). Whether correct withholding on one's own payments also releases from § 8 is not stated in § 4.","evidenceIds":["e1","e4","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FisconetPlus consolidated Dutch text of the Code on amicable and forced recovery of fiscal and non-fiscal claims (Wetboek Invordering, inserted by the Act of 13 April 2019, Numac 2019041000); the archived page states entry into force on 1 January 2020. The French text, the authentic Belgian Official Gazette publication and later amendments were not checked; current applicability unverified."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e2","sourceId":"recovery-code-art-55","passageId":"p-bb3b7b39b51fa15c5cb201df","quote":"worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e3","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden"},{"id":"e4","sourceId":"recovery-code-art-54","passageId":"p-db38d9a6a5ee242177fc6071","quote":"Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever"},{"id":"e5","sourceId":"recovery-code-art-54","passageId":"p-db38d9a6a5ee242177fc6071","quote":"alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn."}]}
```

## lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8

- inputSha256: `21d12559981e92cd950dbc22b1c2d4fcc4ed7b699d37d67d83df892c2f4c6d9a`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-0a435abcce8474a14871713b (context), programme-act-2006-12-27/p-ae015b05e67ae1587cd732cb (cited), programme-act-2006-12-27/p-25bc857620e632a8490f3651 (context), programme-act-2006-12-27/p-685753d800d434167cdc1872 (context), programme-act-2006-12-27/p-d9fdfc4e1925d1945ef5e028 (cited), programme-act-2006-12-27/p-2a2d0363ae77470bf744394d (context), social-security-principles-act-1981/p-5bf438201134e4bdd5e648fc (context), social-security-principles-act-1981/p-ef22a1323e68ee2b45c96faf (cited), social-security-principles-act-1981/p-6a856e865636f15bfbaa0f8c (context), social-security-principles-act-1981/p-d48fdc9b893a024b32ece90c (context), social-security-principles-act-1981/p-98d4334e48577c8559e3f01d (cited), social-security-principles-act-1981/p-60fb0cad2dc58da9692e1136 (cited), social-security-principles-act-1981/p-ae364cf33bc4d22f12bb500e (context), annual-holidays-royal-decree-1967/p-b7ee548cc312a08296f8ac7e (context), annual-holidays-royal-decree-1967/p-774c94e04414badb26e18144 (cited), annual-holidays-royal-decree-1967/p-bd9b0845db93614fff882821 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8","kind":"obligation","title":"Art. 23bis of the Act of 29 June 1981 (inserted by Programme Act (I) 2006 art. 176): single departure holiday pay of a white-collar worker is wages for social security contributions when paid and is declared by both the paying and the new employer (from 1 January 2007); temporary and agency workers and, from 1 January 2014, certain public-sector contract staff are excepted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"In de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, zoals laatst gewijzigd bij de wet van 28 juli 2006, wordt een artikel 23bis ingevoegd"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"wordt het normaal loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-d9fdfc4e1925d1945ef5e028","quote":"Dit hoofdstuk treedt in werking op 1 januari 2007 voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft."},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-ae015b05e67ae1587cd732cb","quote":"zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met"},{"id":"e9","sourceId":"social-security-principles-act-1981","passageId":"p-ef22a1323e68ee2b45c96faf","quote":"tekstbijwerking tot 01-06-2026"},{"id":"e10","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"<Ingevoegd bij W 2006-12-27/30, art. 176; Inwerkingtreding : 01-01-2007"},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"de bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987"},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"de bedienden tewerkgesteld als gesubsidieerde contractuele onder de voorwaarden van hoofdstuk 2 van titel III van de programmawet van 30 december 1988;"},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"de bedienden tewerkgesteld ter vervanging van de ambtenaren die de loopbaanonderbreking genieten"},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;"},{"id":"e16","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;"},{"id":"e17","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"de gesubsidieerde contractuelen tewerkgesteld onder de voorwaarden van het koninklijk besluit nr. 474 van 28 oktober 1986"},{"id":"e18","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"de werknemers tewerkgesteld met toepassing van artikel 60"},{"id":"e19","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"Wanneer de bediende die valt onder de uitzonderingen bedoeld in het eerste lid, vakantie neemt, wordt het normale loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon."},{"id":"e20","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld"},{"id":"e21","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met"},{"id":"e22","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"die vallen onder de uitzonderingen vermeld in paragraaf 2"},{"id":"e23","sourceId":"social-security-principles-act-1981","passageId":"p-60fb0cad2dc58da9692e1136","quote":"(1)<W 2015-07-20/13, art. 12, 112; Inwerkingtreding : 01-01-2014>"},{"id":"e24","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967"},{"id":"e25","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, § 1, 1°, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001"},{"id":"e26","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek,"}],"actor":{"text":"The employer that pays departure holiday pay to a white-collar worker (bediende) under art. 46 of the royal decree of 30 March 1967, that is when the contract ends, but also when the worker is called up for military service or starts a career break under art. 100 of the Act of 22 January 1985 or a period of time credit referred to in art. 46 § 1 (art. 3, § 1, 1° of collective agreement no. 77bis); and the employer employing that worker when the covered holiday days are taken.","evidenceIds":["e1","e6","e20","e24","e25","e26"]},"action":{"text":"Treats the single departure holiday pay as wages for social security contributions at the moment it is paid, and declares it: both the paying employer and the employer employing the worker when the covered days are taken must declare it.","evidenceIds":["e3","e6","e11","e20"]},"conditions":[{"text":"Single departure holiday pay is the part of departure holiday pay corresponding to 7.67% of the pay referred to in art. 46 of the royal decree of 30 March 1967.","evidenceIds":["e2"]},{"text":"When the later employer has deducted the departure holiday pay from the holiday pay (arts. 48-49 of the 1967 decree), contributions are due on the normal pay for the holiday days, reduced by the deducted single departure holiday pay and by amounts on which contributions were already paid.","evidenceIds":["e8","e21"]}],"exceptions":[{"text":"Not for single departure holiday pay of white-collar workers employed under a temporary or agency work contract (Act of 24 July 1987) and, since 1 January 2014, of: subsidised contract staff under the Programme Act of 30 December 1988 and under royal decree No. 474 of 28 October 1986, replacements of civil servants on career break, staff referred to in arts. 9 § 1, 10quater § 1 and 12 § 1 of the Act of 10 April 1995 on work redistribution in the public sector, replacements under the Act of 19 July 2012 on the four-day week and part-time work from 50 or 55 in the public sector, and workers employed under art. 60 § 7 of the CPAS Act. For these workers the normal pay for the covered holiday days is wages when the holiday is taken, and the deduction rule of § 4 does not apply.","evidenceIds":["e4","e5","e12","e13","e14","e15","e16","e17","e18","e19","e22","e23"]}],"timing":[{"text":"From 1 January 2007, for departure holiday pay paid after 31 December 2006.","evidenceIds":["e7"]},{"text":"The consolidated text (updated to 1 June 2026) shows one amendment of art. 23bis: the Act of 20 July 2015 (art. 12), in force 1 January 2014, which extended the exceptions in § 2 and § 4. No change taking effect on 1 January 2024 or later appears.","evidenceIds":["e9","e10","e23"]}],"quantities":[{"text":"7.67% of the pay referred to in art. 46 of the royal decree of 30 March 1967 (single departure holiday pay).","evidenceIds":["e2"]}],"limitations":["Research package rq-961af47ce79863919bdd4fd6384f98d6. Real article: art. 176 (inserting art. 23bis §§ 1-4 in the Act of 29 June 1981), with art. 187 (entry into force).","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved.","Current text read in the Justel consolidation of the Act of 29 June 1981 (social-security-principles-act-1981, text updated to 1 June 2026): art. 23bis §§ 1-6 match the 2006 insertion except that the Act of 20 July 2015, art. 12 (in force 1 January 2014, so with retroactive effect) replaced the single temporary/agency-work exception in § 2 by a list of seven categories (1° unchanged, 2° to 7° public-sector contract and replacement staff) and changed the § 4 exclusion to refer to those exceptions. No amendment taking effect on 1 January 2024 or later is annotated. § 6 lets the King change the article by decree after advice of the National Labour Council; none is annotated. Art. 46 § 1 of the royal decree of 30 March 1967 is cited here only for the cases in which departure holiday pay is due; changes to its calculation were not checked. That text still names collective agreement no. 77bis for time credit; how it applies to time credit under a later agreement was not checked.","Existing propositions lk-3d5b81a2, lk-1673d337 and lk-ba7a5c93 cover the calculation of departure holiday pay under art. 46 of the 1967 decree; this proposition covers only its contribution and declaration treatment.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: concerns white-collar office staff of a construction company (blue-collar holiday pay runs through the holiday fund). It is payroll and DmfA work for the social secretariat; Flie at most shows departure holiday pay as a payroll export item and must not calculate contributions.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88

- inputSha256: `7dabfeb697828f9b76502c22cd3c4c23d051c786912b91eb904b7ff42acdd6d1`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-b0568dcc185d4c86a3d400bb (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-948013620fc8ef188e242203 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9bf0845b30ceb160c39d9220 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-3c723680a539f7f1bf3f34d1 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-2109e81955699d9c951b60e1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-51baf6717d5dbd4c165b16f4 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-529eb1e5026491ad1fa4269b (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-4f766f064a00ed0a02fd4ad1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-b906e9b405fd296b0b473222 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-835b2c9ad791b50810309f9d (context), pc124-dredging-binding-royal-decree-2014-02-21/p-83d69724943f608b0c938a41 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-732a35d0ce4bc3572b452ca1 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-7992372b030b85a5940e165f (cited), pc124-wage-scales-cao-binding-2015-04-10/p-af16c06ac84c0dffaf60f039 (context), pc124-wage-scales-cao-binding-2015-04-10/p-559ea82fb4991c1eda4dda4c (cited), pc124-wage-scales-cao-binding-2015-04-10/p-8434fbfd7071750e6c344477 (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-801aaba49d1d31ea97643de5 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-a2740c39a6fd8e047bba761b (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-678ef1314d89a07e1761b99f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (context), pc124-dredging-binding-royal-decree-2014-02-21/p-1ec3a6c108d4c166b9866019 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-c7221b6ba3eed084566aa24e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88","kind":"reference","title":"PC 124 working-conditions CAO: dredging and ready-mix concrete supplementary agreements","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-948013620fc8ef188e242203","quote":"Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-948013620fc8ef188e242203","quote":"Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-948013620fc8ef188e242203","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst."},{"id":"e4","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-2109e81955699d9c951b60e1","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 juni 2013"},{"id":"e5","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-51baf6717d5dbd4c165b16f4","quote":"Gegeven te Brussel, 21 februari 2014."},{"id":"e6","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-4f766f064a00ed0a02fd4ad1","quote":"Inhoudstafel van 5 augustus 2014"},{"id":"e7","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-529eb1e5026491ad1fa4269b","quote":"waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken."},{"id":"e8","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-83d69724943f608b0c938a41","quote":"Art. 23. Deze collectieve arbeidsovereenkomst treedt in werking op 1 augustus 2013."},{"id":"e9","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-83d69724943f608b0c938a41","quote":"Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde duur"},{"id":"e10","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"Gegeven te Brussel, 18 mei 2008."},{"id":"e11","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"35496 BELGISCH STAATSBLAD — 03.07.2008"},{"id":"e12","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e13","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e14","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006. Zij kan worden"},{"id":"e15","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"Gegeven te Brussel, 13 juni 2010."},{"id":"e16","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"54222 BELGISCH STAATSBLAD — 20.08.2010"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"96323/CO/124"},{"id":"e18","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-68f439d28bc7cbd10352b8cb","quote":"199091"},{"id":"e19","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"montant de 6,00 € est accordée lorsque le"},{"id":"e20","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-aa493a0d36f8041619027106","quote":"montant de 6,50 € est accordée lorsque le"},{"id":"e21","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-7992372b030b85a5940e165f","quote":"entre en vigueur le 1er avril 2026."},{"id":"e22","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-7992372b030b85a5940e165f","quote":"en vigueur le 1er avril 2027."},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-948013620fc8ef188e242203","quote":"met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken."},{"id":"e24","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders"},{"id":"e25","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst."},{"id":"e26","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124)."},{"id":"e27","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"en vervangt de hoofdstukken 3, 4 en 9 van de CAO"},{"id":"e28","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-801aaba49d1d31ea97643de5","quote":"HOOFDSTUK I. - Toepassingsgebied"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e31","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"123049/CO/124"},{"id":"e32","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e33","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"123377/CO/124"},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2df1826967734ad49ebf559c","quote":"HOOFDSTUK XVIII. - Geldigheidsduur"},{"id":"e35","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-1ec3a6c108d4c166b9866019","quote":"Art. 3. Dit hoofdstuk genomen in uitvoering van artikel 3 van de collectieve arbeidsovereenkomst gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden"}],"actor":{"text":"Workers on board dredging equipment, workers on spoil sites (the dump) after dyke construction, except those preparing the dump or raising the dykes, and workers in ready-mix concrete plants producing and supplying ready-mixed concrete to third parties, under PC 124.","evidenceIds":["e1","e2","e23"]},"action":{"text":"Certain working conditions for these workers are governed by separate supplementary agreements; the general working-conditions agreement applies to cases they do not cover.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Dredging: the PC 124 agreement of 13 June 2013 (116029/CO/124), applying to PC 124 undertakings whose usual activity is dredging, in force 1 August 2013 for an indefinite period, was made generally binding by the royal decree of 21 February 2014 (Belgian Official Gazette of 5 August 2014). Its chapter II (wages and working conditions) states that it implements art. 3 of the working-conditions agreement (art. 3).","evidenceIds":["e4","e5","e6","e7","e8","e9","e35"]},{"text":"Ready-mixed concrete: the PC 124 agreement on new work regimes (80435/CO/124), applying to workers of undertakings that produce and/or deliver ready-mixed concrete and their employers, in force 1 July 2006 for an indefinite period, was made generally binding by the royal decree of 18 May 2008 (Belgian Official Gazette of 3 July 2008); its amendment of 8 October 2009 (96323/CO/124) by the royal decree of 13 June 2010 (Gazette of 20 August 2010).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17"]}],"timing":[{"text":"The PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) amends the ready-mixed concrete agreement from 1 April 2026: the meal allowance of its art. 11 becomes EUR 6.00 (additional allowance EUR 3.25), and EUR 6.50 (EUR 3.75) from 1 April 2027.","evidenceIds":["e18","e19","e20","e21","e22"]},{"text":"Art. 3 (chapter I) still stands: from 1 July 2014 the 2014 agreements replace chapters 2, 5, 6, 7 and 8 (wage-scale agreement of 12 June 2014, art. 11), chapters 3, 4 and 9 (worker-categories agreement of 12 June 2014, art. 15), chapters X, XII and XIII (wage-supplements agreement of 12 June 2014, 123049/CO/124, art. 8), chapter XV (travel agreement of 12 June 2014, 123377/CO/124, art. 11) and chapters XI, XIV, XVI and XVII (working-conditions agreement 123026, art. 8) of the 2011 agreement, so that only chapter I (scope) and chapter XVIII (duration) are not replaced; and the wage-scale agreement of 12 June 2014 (generally binding by royal decree of 10 April 2015) restates the same carve-out in its own art. 3, keeping the general agreement for cases not covered.","evidenceIds":["e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). The general agreement has been largely replaced by later PC 124 agreements from 1 July 2014 (chapters II to XVII; see the timing entry); art. 3, in chapter I, is not among the replaced chapters and is restated in art. 3 of the wage-scale agreement of 12 June 2014.","[Corrected 2026-12-10: the supplementary agreements are now identified; see the follow-up of 2026-12-10.]","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the supplementary agreements are now archived and identified: dredging agreement 116029/CO/124 with its binding royal decree of 21 February 2014 (pc124-dredging-binding-royal-decree-2014-02-21, Justel/Gazette page with the agreement annexed; also pc124-cao-2013-06-13-dredging-conditions, deposited text, and a French copy), and the ready-mixed concrete agreement 80435/CO/124 with its binding royal decrees of 18 May 2008 and 13 June 2010 for the 2009 amendment (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18, -amendment-cao-binding-2010-06-13; deposited texts pc124-cao-2006-06-22-ready-mixed-work-regimes and pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment). Two conditions and a timing entry quote them. The 2011 text does not name the 'aanvullende overeenkomsten' of art. 3. For dredging the link is stated in the agreement itself: its scope is undertakings whose usual activity is dredging, and its art. 3 says that its chapter II implements art. 3 of the working-conditions agreement for workers on board dredging equipment and on the dump, with the same exclusion. For ready-mixed concrete the match is this reader's identification, because that agreement concerns new work regimes and does not mention art. 3. The binding decree dates the ready-mix agreement 26 June 2006, the deposited text and the 2026 amendment 22 June 2006. The 2026 amendment (199091/CO/124) is deposited text only; no royal decree making it generally binding is archived, so its meal-allowance amounts bind only as an agreement for now. The contents of the two agreements are not part of this record: rules of the ready-mix agreement are recorded for example in lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287 and lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, and the wage rules of the dredging agreement in lk-cdf16042-0bae-485c-9609-f7a238c273ed.","LR5 improvement 2026-12-11: the open point 'whether art. 3 itself still stands was not checked' (and the unverified chapter list 'III, IV, IX, XI, XIV to XVII') was replaced by the replacement clauses of the 2014 agreements and art. 3 of the wage-scale agreement of 12 June 2014 (timing entry); the actor now carries art. 3's exclusion of dump-preparation and dyke-raising workers and the 'to third parties' limit for concrete plants. The 2026 amending agreement 199091 describes 80435 as 'already amended' by 96323 only (lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)."]}
```

## lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887

- inputSha256: `c332c833e1e35a2cd6a8aef872f51c54f2e366b18ed6b03da8596a9ac93a3cf5`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-b16239fa7e5b7dacb5f8046a (context), programme-act-2022-12-26/p-6db135e4eb3f35149dec6fb9 (cited), programme-act-2022-12-26/p-07c15ba6bd7cd876368ff73a (cited), programme-act-2022-12-26/p-7a8ba394d30c01cd4d4566f6 (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887","kind":"obligation","title":"Contractors and subcontractors for cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2° must use and pass down the presence registration system and keep the device working","actor":{"text":"Every contractor engaged by an undertaking or public service for cleaning/maintenance activities (including one performing the work personally) and every subcontractor at any level.","evidenceIds":["e1","e2"]},"action":{"text":"Use the registration system; the contractor makes it available to its subcontractors and each subcontractor uses the system made available to it and passes it on to its own subcontractors (or applies an equivalent automatic method); the persons in article 34 are responsible for delivery, installation and proper operation of the registration device at the workplace.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"Contractor and subcontractors may agree mutually to apply another equivalent registration method under article 24 section 1 first paragraph 2.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-ca7a5fa56c2b3d01fc9fceec) says the 'Check in and out at work' service is for now used for certain cleaning activities; passage p-f4204a25ab33f47b40264dd8 tells employers and contractors to make a registration system available to their subcontractors or agree an alternative registration method, to ensure their own data are correctly registered and sent, to give workers a compatible registration means and to inform staff, and passage p-1a5c618601d342f94901b74c says organisations using an agency worker must make the registration means available to that worker and/or fix the registration method by contract. This restates the duties of the archived programme-act-2022-12-26 chapter and settles nothing beyond them. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-6db135e4eb3f35149dec6fb9","quote":"Elke aannemer op wie een onderneming of een overheidsdienst een beroep doet voor onderhouds- en/of reinigingsactiviteiten is ertoe gehouden het registratiesysteem te gebruiken."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-6db135e4eb3f35149dec6fb9","quote":"Dit geldt ook voor de aannemer die zelf persoonlijk onderhouds- en/of reinigingsactiviteiten verricht."},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-6db135e4eb3f35149dec6fb9","quote":"Elke onderaannemer op wie een aannemer bedoeld in het eerste lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-07c15ba6bd7cd876368ff73a","quote":"De in artikel 34 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de arbeidsplaats."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-6db135e4eb3f35149dec6fb9","quote":"tenzij er onderling werd overeengekomen dat de aannemer en zijn eventuele onderaannemers een andere gelijkwaardige registratiewijze"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 34, Art. 35. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5

- inputSha256: `8efb707d8a203fd0c25e48d6d45af6e054b5e9ab73de5ebf304427f7d1fa3654`
- dependencyDigests: `{}`
- passages: royal-decree-1974-04-18/p-fce5811fb01679579b25d22f (context), royal-decree-1974-04-18/p-4be8c88b9873a8fc07ccee37 (cited), royal-decree-1974-04-18/p-281b12b68ebb9a0235507e31 (context), royal-decree-1974-04-18/p-cc4c193a9bbd16927ad85d89 (context), royal-decree-1974-04-18/p-d8d77d7092eecf5d04fad503 (cited), royal-decree-1974-04-18/p-2bb3f827087fe27af07f8232 (context), royal-decree-1974-04-18/p-c1350d64abdc0d32c40f32d5 (context), royal-decree-1974-04-18/p-e799380183306ec5f30bb9b1 (cited), royal-decree-1974-04-18/p-db7e52db2677454f22c87610 (cited), royal-decree-1974-04-18/p-3b339fa4ead9d3403e6bd58c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5","kind":"financial","title":"Royal decree 18 April 1974 art. 5: a worker paid by the piece or by the task receives for a public holiday the pay earned in the four weeks before the holiday divided by the days worked in that period (special rules for home workers)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"Wanneer de werknemer per stuk of per taak wordt betaald, heeft hij recht op de betaling van een loon dat overeenstemt met het loon dat hij gedurende de vier weken die de feestdag voorafgaan, heeft verdiend, gedeeld door het aantal dagen waarop hij gedurende deze periode heeft gewerkt."},{"id":"e2","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"In bijzondere omstandigheden, kunnen andere berekeningsmodaliteiten door Ons worden voorgeschreven."},{"id":"e3","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"Wanneer het een huisarbeider betreft, wordt elke werkdag beschouwd als een dag waarop hij werkelijk heeft gewerkt met uitzondering van :"},{"id":"e4","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"de dagen onvrijwillige werkloosheid die aanleiding hebben gegeven tot uitbetaling van werkloosheidsuitkeringen;"},{"id":"e5","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"de dagen arbeidsongeschiktheid die aanleiding hebben gegeven tot uitbetaling van de vergoedingen inzake ziekte- en invaliditeitsverzekering;"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"Om die uitzonderingen te genieten moet de werknemer de bovenbedoelde omstandigheden aan zijn werkgever bewijzen."},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-d8d77d7092eecf5d04fad503","quote":"Inwerkingtreding : 24 april 1974"},{"id":"e8","sourceId":"royal-decree-1974-04-18","passageId":"p-4be8c88b9873a8fc07ccee37","quote":"de carensdagen bepaald bij artikel 1 van het koninklijk besluit van 31 december 1963"},{"id":"e9","sourceId":"royal-decree-1974-04-18","passageId":"p-e799380183306ec5f30bb9b1","quote":"De werknemer heeft geen recht op het loon voor een feestdag, wanneer hij zonder rechtvaardiging afwezig is geweest op de gewone arbeidsdag welke aan die feestdag voorafgaat of erop volgt."},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"Als gerechtvaardigd wordt beschouwd, het afwezig zijn dat ontstaat door :"},{"id":"e11","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"dient de werknemer wil hij zijn afwezigheid niet als ongerechtvaardigd beschouwd zien, zijn werkgever of diens vertegenwoordiger van zijn afwezigheid te verwittigen."}],"actor":{"text":"Employer of a worker paid by the piece or by the task.","evidenceIds":["e1"]},"action":{"text":"Pays for each public holiday the pay the worker earned in the four weeks before the holiday, divided by the number of days the worker worked in that period.","evidenceIds":["e1"]},"conditions":[{"text":"For a home worker, every working day counts as a day actually worked except days of involuntary unemployment with unemployment benefit, days of incapacity with sickness-insurance benefit, and waiting days followed by such incapacity; the worker must prove these circumstances to the employer.","evidenceIds":["e3","e4","e5","e6","e8"]}],"exceptions":[{"text":"The King may prescribe other calculation methods in special circumstances.","evidenceIds":["e2"]},{"text":"No pay is due for a public holiday when the worker was absent without justification on the ordinary working day before or after it (art. 10). Art. 11 lists the absences that count as justified and requires the worker to notify the employer of the absence.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"In force since 24 April 1974 (consolidated text to 14 February 2008).","evidenceIds":["e7"]}],"quantities":[{"text":"Reference period: four weeks before the holiday; divisor: days worked in that period.","evidenceIds":["e1"]}],"limitations":["Research package rq-b09204f5561a570a5615fa43d6654d71. Passage p-4be8c88b9873a8fc07ccee37 is art. 5. Arts. 2 to 4 (general rule, hourly pay, pay per performance; same source, outside this package) set the other calculation methods: the pay includes cash premiums and benefits in kind.","Royal decree of 18 April 1974 laying down the general implementing rules of the Act of 4 January 1974 on public holidays (Belgian Official Gazette 24 April 1974, in force 24 April 1974), archived Justel consolidated Dutch text with updates to 14 February 2008 (title passage p-d8d77d7092eecf5d04fad503). It is legislation (royal decree); no binding-decree question arises. Amendments after 14 February 2008, if any, were not checked; the Justel note shows only text updates to that date.","The archived HTML renders the degree sign and some accented letters as U+FFFD; quotes avoid those characters or keep them exactly as extracted.","For Flie: only relevant if the company pays piece or task rates; Flie does not compute holiday pay but a payroll export would need the four-week earnings and days worked.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a

- inputSha256: `0dbe410de9afc3d929933bd2459673738b9dcc88dc4f06b8876d2e58c951357c`
- dependencyDigests: `{"lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e": "340d4ec22c2182952d59e98956f76453a973822ec71df531c32ab47f0acee649"}`
- passages: public-procurement-act-2016/p-f7d24fd69c20041bfe9d5698 (context), public-procurement-act-2016/p-fdbf943c15acaf6f12a06d14 (cited), public-procurement-act-2016/p-ff9db88ad678df660ad612b3 (context), public-procurement-award-royal-decree-2017-04-18/p-dd1abbbe8eba569f4e9c555b (context), public-procurement-award-royal-decree-2017-04-18/p-1e2472f6449727724a0f92d9 (cited), public-procurement-award-royal-decree-2017-04-18/p-1ba4b37dde6bdfced1c23de8 (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-act-2016/p-e2bad6f675c139df59307d7e (context), public-procurement-act-2016/p-05ef94cff7628ce3e4929b6c (cited), public-procurement-act-2016/p-fda56fc67e1bde69dc46bd2f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a","kind":"obligation","title":"Public contracts in the classic sectors, reliance on the capacities of other entities (Public Procurement Act of 17 June 2016, art. 78, with royal decree of 18 April 2017, art. 73): an economic operator may rely for a given contract on the economic and financial standing and the technical and professional ability of other entities, subject to the royal decree's conditions: it must show it will have their resources (notably by their commitment), may rely on others' educational and professional qualifications or relevant professional experience only if those entities will perform the works or services concerned, and must state the part of the contract and the entities relied on; the authority checks those entities against the selection criteria and exclusion grounds and must (or, for optional exclusion grounds, may) require their replacement, without prejudice to corrective measures under art. 70 of the Act, failing which the operator is not selected; where it relies on them for economic and financial criteria, the authority may require joint and several liability for execution, effective only if the entity accepts it in writing (otherwise the capacity cannot be relied on), without prejudice to other joint-liability regimes for social, tax or wage debts; for works, services and siting or installation work, the authority may require certain critical tasks to be performed directly by the tenderer itself or by a member of the tendering combination","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"Een ondernemer kan, in voorkomend geval en voor een bepaalde opdracht, zich beroepen op de economische en financi"},{"id":"e2","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"kan de aanbestedende overheid eisen dat de ondernemer en die entiteiten hoofdelijk aansprakelijk zijn voor de uitvoering van de opdracht, voor zover deze mogelijkheid om hoofdelijke aansprakelijkheid te eisen niet werd uitgesloten in de opdrachtdocumenten."},{"id":"e3","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"Om uitwerking te hebben dient de hoofdelijke aansprakelijkheid evenwel schriftelijk aanvaard te worden door de entiteit op wiens draagkracht beroep wordt gedaan. Indien de voormelde schriftelijke aanvaarding niet wordt gegeven, kan de kandidaat of inschrijver zich niet op de draagkracht van die entiteit beroepen."},{"id":"e4","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"Het onderhavig lid doet geen afbreuk aan krachtens andere wetten ingestelde hoofdelijke aansprakelijkheidsregelingen, met name op het vlak van sociale, fiscale of loonschulden."},{"id":"e5","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"In het geval van overheidsopdrachten voor werken, diensten en plaatsings- of installatiewerkzaamheden in het kader van een opdracht voor leveringen kan de aanbestedende overheid eisen dat bepaalde kritieke taken rechtstreeks door de inschrijver zelf worden verricht"},{"id":"e6","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"of wanneer de offerte door een combinatie van ondernemers als bedoeld in artikel 8,"},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"bedoelde criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, mogen de ondernemers zich evenwel slechts beroepen op de draagkracht van andere entiteiten wanneer laatstgenoemde de werken of diensten waarvoor die draagkracht vereist is, zal uitvoeren."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"toont hij ten behoeve van de aanbestedende overheid aan dat hij zal kunnen beschikken over de nodige middelen, met name door overlegging van een verbintenis daartoe van deze andere entiteiten."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"De aanbestedende overheid eist dat de ondernemer een entiteit waartegen gronden tot uitsluiting bestaan als bedoeld in de artikelen 67 en 68 van de wet of die niet voldoet aan een toe te passen selectiecriterium, vervangt."},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"De aanbestedende overheid kan bovendien eisen dat de ondernemer een entiteit waarbij er niet-verplichte uitsluitingsgronden als bedoeld in artikel 69 van de wet aanwezig zijn, vervangt. Het niet ingaan op een verzoek tot vervanging geeft aanleiding tot een beslissing tot niet-selectie."},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"Hij vermeldt tevens voor welk deel van de opdracht hij beroep doet op deze draagkracht, alsook welke andere entiteiten hij voorstelt."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e13","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"De Koning kan de nadere materi"},{"id":"e14","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"Art. 92. De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan :"},{"id":"e15","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"de bepalingen inzake het personeel en materieel toepassingsgebied bedoeld in hoofdstuk 1 van titel 2;"},{"id":"e16","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"onverminderd de mogelijkheid tot corrigerende maatregelen overeenkomstig artikel 70 van de wet."},{"id":"e17","sourceId":"public-procurement-act-2016","passageId":"p-05ef94cff7628ce3e4929b6c","quote":"Elke kandidaat of inschrijver die in een van de in de artikelen 67 of 69 bedoelde situaties verkeert, mag bewijzen dat de maatregelen die hij heeft genomen voldoende zijn om zijn betrouwbaarheid aan te tonen ondanks de toepasselijke uitsluitingsgrond."}],"actor":{"text":"An economic operator (tenderer) relying on other entities such as subcontractors or group companies; the contracting authority.","evidenceIds":["e1","e2"]},"action":{"text":"The operator may rely on other entities' capacities for a given contract under the conditions of royal decree art. 73; the authority verifies the entities, requires or may require their replacement, may require joint and several liability for economic and financial criteria and may require critical tasks to be done by the tenderer itself or, for a combination of operators, by one of its members.","evidenceIds":["e1","e2","e5","e6","e9","e10"]},"conditions":[{"text":"The authority may require joint liability only if the contract documents did not exclude that possibility; it is effective only if the entity relied on accepts it in writing, and without that acceptance its capacity cannot be relied on.","evidenceIds":["e2","e3"]},{"text":"Royal decree of 18 April 2017, art. 73, § 1 (made under the King's power in the last paragraph of art. 78): for the criteria on educational and professional qualifications (RD art. 68, § 4, 6°) or relevant professional experience, the operator may rely on other entities only where those entities will perform the works or services for which that capacity is required.","evidenceIds":["e7","e13"]},{"text":"The operator must show the contracting authority that it will have the necessary resources, notably by producing the other entities' commitment to that effect.","evidenceIds":["e8"]},{"text":"The authority checks whether the entities relied on meet the selection criteria and whether exclusion grounds apply to them; it must require replacement of an entity under an exclusion ground of art. 67 or 68 of the Act (mandatory grounds; tax and social-security debts) or failing an applicable selection criterion, and may require replacement of an entity under an optional exclusion ground of art. 69; not replacing the entity on request leads to a non-selection decision. This is without prejudice to the possibility of corrective measures under art. 70 of the Act: in the situations of arts. 67 and 69 (art. 70 does not name the tax and social-security debts of art. 68) sufficient measures may be proved to show reliability despite the exclusion ground.","evidenceIds":["e9","e10","e16","e17"]},{"text":"The candidate or tenderer states for which part of the contract it relies on the other entities and which entities it proposes (RD art. 73, § 2; detail and ESPD rules in lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e).","evidenceIds":["e11"]}],"exceptions":[{"text":"Other statutory joint-liability regimes for social, tax or wage debts continue to apply.","evidenceIds":["e4"]},{"text":"For contracts of limited value (estimated value below EUR 30,000; chapter 7 of title 2 of the Act), neither art. 78 of the Act nor art. 73 of the royal decree applies: art. 92 of the Act subjects them exclusively to title 1 (except arts. 12 to 12/8 and 14), the scope provisions of chapter 1 of title 2 and art. 165, § 2, while art. 78 is in chapter 4 of title 2; of the royal decree only arts. 6, 7 and 124 apply.","evidenceIds":["e12","e14","e15"]}],"limitations":["Research package rq-60be6be118ce9d795391ae127e359de5. Assigned passages p-fdbf943c15acaf6f12a06d14.","Source: Justel consolidated Dutch text of the Public Procurement Act of 17 June 2016 (Justel note: text updated to 16 February 2026). Force on 9 December 2026 and later amendments were not verified. The implementing royal decree of 18 April 2017 (classic sectors, Justel consolidated text, no version dates in the archive) was read for art. 73 and art. 4; its thresholds and other provisions were not reviewed here.","The Act governs the award (and some execution aspects) of public contracts by contracting authorities; private construction contracts are outside it.","Art. 71 of the Act (selection criteria: professional suitability, economic and financial standing, technical and professional ability) was read as context; the detailed selection-criteria articles 67 to 70 of the royal decree were not reviewed here.","For Flie: subcontractors working on a public-works site can be recorded in Flie with their company details; a contractual requirement that certain critical tasks be done by the company's own staff could be shown to the office as a site note, not enforced on workers.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: added the binding conditions of royal decree of 18 April 2017 art. 73, §§ 1 and 2 (resource proof, performance requirement for qualifications and experience, verification and replacement of entities with non-selection, statement of the part and entities) and the art. 4, § 3 limited-value exclusion; narrowed title and action to classic sectors with these conditions; replaced the stale limitation that the implementing royal decrees were not read; linked lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e."],"relationships":[{"type":"DEPENDS_ON","target":"lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e","evidenceIds":["e13","e11"],"note":"Art. 78 leaves the detailed rules to the King; royal decree art. 73 sets them, and the target records its detailed duties (resource proof, part and entities, separate ESPD per entity, replacement)."}]}
```

## lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426

- inputSha256: `5ff16038b97c77184cffd72db2167e3c7dc74c066fe26f1ec79d7225e61a3b64`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-ee08ed2f68b95b4bcaf935f1 (context), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (cited), pc124-cao-2026-07-02-rest-days/p-153ebf54326a9a1a58166e7b (cited), pc124-cao-2026-07-02-rest-days/p-050ea9750804db43f089030d (cited), pc124-cao-2026-07-02-rest-days/p-765ef5c26c137eee7503429b (cited), pc124-cao-2026-07-02-rest-days/p-16b28aaf460b2aeeee17c393 (cited), pc124-cao-2026-07-02-rest-days/p-ef14e3b6199bdd0c02ca804d (cited), pc124-cao-2026-07-02-rest-days/p-e72824f537129fe39b9fc29e (cited), pc124-cao-2026-07-02-rest-days/p-78edadedb095c624f30e634f (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited), pc124-cao-2026-07-02-rest-days/p-484d43d3114f13e8a1ad6189 (context), pc124-cao-2026-07-02-rest-days/p-dbaf41ad8bc31479443fefae (cited), pc124-cao-2026-07-02-rest-days/p-a94bf975356e4547e441caec (cited), pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426","kind":"obligation","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 arts. 1-3): six collective rest days per year besides the royal decree no. 213 days; 2027 dates by regime A (Flanders, German-speaking municipalities) or B (Wallonia), Brussels decided at company level","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-3083ccfa31ebbd64494e812b","quote":"Arbeidsduurvermindering Réduction de la durée du travail"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"komst is vantoepassing op de werkgevers van de travail s'applique aux employeurs des"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-050ea9750804db43f089030d","quote":"Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-050ea9750804db43f089030d","quote":"koninklijk besluit nr. 213van 26 september 1983 royal n° 213 du 26 septembre 1983 relatif à la"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-765ef5c26c137eee7503429b","quote":"artikel 1 bedoelde arbeiders recht op 6 droit à 6 jours de repos pour chaque année de la"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-765ef5c26c137eee7503429b","quote":"rustdagen voor elkjaarin de periode 2027-2028. période 2027-2028."},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Artikel 3. Voor 2027 moeten de rustdagen Article 3. Pour 2027, les jours de repos visés à"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Dinsdag 30 maart 2027; Le mardi 30 mars 2027;"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Woensdag 31 maart 2027; Le mercredi 31 mars 2027;"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Dinsdag 4 mei 2027; Le mardi 4 mai 2027 ;"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Woensdag 5 mei 2027; Le mercredi 5 mai 2027;"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;"},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Vrijdag 31 december 2027. Le vendredi 31 décembre 2027."},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ef14e3b6199bdd0c02ca804d","quote":"vestigingseenheden, gelegen in het Vlaamse d'établissement, situées dans la Région"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ef14e3b6199bdd0c02ca804d","quote":"Duitstalige Gemeenschap, van de Communauté germanophone, des entreprises"},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ef14e3b6199bdd0c02ca804d","quote":"Gewest (met uitzondering van de gemeenten die Wallonne des entreprises visées à l'article 1er (à"},{"id":"e18","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ef14e3b6199bdd0c02ca804d","quote":"afwijking bepaald op ondernemingsvlak"},{"id":"e19","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e72824f537129fe39b9fc29e","quote":"gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des"},{"id":"e20","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e72824f537129fe39b9fc29e","quote":"toepasselijke regime (A of B) bepaald op applicable (A ou B) est déterminé au niveau de"},{"id":"e21","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e22","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e23","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."},{"id":"e24","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers"},{"id":"e25","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"van intense activiteit kennen op het ogenblik une période d'intense activité à l'époque de"},{"id":"e26","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"2° Wanneer zij belast zijn met de klantendienst 2° Lorsqu'ils sont chargés du service à la"},{"id":"e27","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"bij handelaars in bouwmaterialen, met clientèle des négociants en matériaux de\nuitzondering van het vervoer; construction, à l'exclusion du transport ;"},{"id":"e28","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"3° In de gevallen waar arbeid op zondag is 3° Dans les cas où le travail est autorisé le"},{"id":"e29","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"tewerkgesteld, hebben recht op inhaalrust. Deze et 6 ont droit au repos compensatoire. Ces jours"}],"actor":{"text":"Employers of undertakings under Joint Committee 124 (construction) and the blue-collar workers they employ; also temporary agency workers placed with such an undertaking and the agency that places them.","evidenceIds":["e2","e3"]},"action":{"text":"Grant 6 collective rest days for each of the years 2027 and 2028 as working-time reduction, in addition to the rest days fixed under art. 2 of royal decree no. 213 of 26 September 1983; in 2027 the days must be taken on the dates of regime A or regime B.","evidenceIds":["e1","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Regime A applies to workers employed in establishment units in the Flemish Region and in the municipalities of the German-speaking Community; regime B to workers employed in establishment units in the Walloon Region (except the German-speaking municipalities); in both cases unless a company-level derogation under art. 4 applies.","evidenceIds":["e15","e16","e17","e18"]},{"text":"For workers employed in establishment units in the Brussels-Capital Region the applicable regime (A or B) is determined at company level under art. 5.","evidenceIds":["e19","e20"]}],"exceptions":[{"text":"Workers may be employed on these rest days only in the three cases of art. 7, second paragraph: when the undertaking usually has a period of intense activity at the time the rest days are granted, when they are in charge of customer service at building-materials traders (transport excluded), and in the cases where Sunday work is allowed under art. 12 of the Labour Act of 16 March 1971 (lk-5710f24c-c262-4165-be7d-16643ad09367). They then have a right to compensatory rest within the periods of art. 8 (lk-98628534-b3b9-40be-a772-20a71cb5b72d).","evidenceIds":["e24","e25","e26","e27","e28","e29"]}],"timing":[{"text":"2027 regime A: Tuesday 30 and Wednesday 31 March 2027 and 28, 29, 30 and 31 December 2027. 2027 regime B: Tuesday 4 and Wednesday 5 May 2027 and 28, 29, 30 and 31 December 2027.","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"The agreement is in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e21","e22"]}],"quantities":[{"text":"6 rest days per calendar year in 2027 and in 2028.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passages cited: p-3083ccfa31ebbd64494e812b (title), p-153ebf54326a9a1a58166e7b (art. 1), p-16b28aaf460b2aeeee17c393, p-ef14e3b6199bdd0c02ca804d and p-e72824f537129fe39b9fc29e (art. 3), p-df0c2846f757a89324db3862 (art. 19). Art. 2 (p-050ea9750804db43f089030d, p-765ef5c26c137eee7503429b) is a context passage; the index splits it and labels the second half 'Art. 1'.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","The 6 rest days of royal decree no. 213 for 2027 and 2028 are fixed separately by the royal decree of 4 October 2026 (archived as pc124-rest-days-royal-decree-2026-10-04; for example 2-5 and 12 November and 24 December 2027); they are covered by batch P1-042 and are not part of this proposition. Together a PC 124 worker would have 12 collective rest days per year, but that total is an inference, not a statement in either text.","Regime B dates in December 2027 are 28-31 December like regime A; the intermediate lines for 29 and 30 December were read but not all quoted.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: the 2027 rest-day calendar depends on the region of the establishment unit where the worker is employed (not the site), with a company-level choice for Brussels and an opt-out under art. 4; the Brussels regime and any art. 4 choice must be an administrator setting, never guessed.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: whom agreement 200903/CO/124 binds while it is not generally binding. Under art. 19 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-384076158ee5caffb9ca3388) it binds, from its entry into force on 1 November 2026, the signatory organisations, their member employers and all workers of a bound employer. Under art. 26 (passage p-a697d61c3b1144682431b98f) its clauses on individual relations between employer and worker also bind the other employers and workers of PC 124 within its scope, fifteen days after the Gazette deposit notice (17 August 2026, cao-deposit-notice-2026-08-17, passage p-d7775e56fefc91e4569c3343; so in practice from 1 November 2026), unless the individual employment contract contains a contrary written clause. Which of its clauses are clauses on individual relations (rather than collective ones, such as company-level choices and notifications) is not settled here. A binding royal decree, if published, may take effect up to one year back (art. 32) and would remove the contrary-clause opt-out. No claim changed.","The dates for 2028 are fixed by art. 6 and have their own record, lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d: 31 October, 2 and 3 November and 27, 28 and 29 December 2028."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e23"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e23"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-cdf16042-0bae-485c-9609-f7a238c273ed

- inputSha256: `fce811b0bf5f700f6aac61727141893eaeaaf9d151e432d443fb29daa42087cd`
- dependencyDigests: `{}`
- passages: pc124-minimum-wages-2026/p-725db387d7dcc078637b1cec (context), pc124-minimum-wages-2026/p-f05d945692af1c368dbca72d (cited), pc124-minimum-wages-2026/p-535ece6e007827b015d42115 (context), pc124-minimum-wages-2026/p-6eac5af87b072bbd76189866 (context), pc124-minimum-wages-2026/p-8ef5530aac2a40f14c624623 (cited), pc124-minimum-wages-2026/p-657514fd8c67748467b9cd31 (context), pc124-cao-2013-06-13-dredging-conditions/p-ec46a32fd3561b59ab9ebe70 (context), pc124-cao-2013-06-13-dredging-conditions/p-f417fa8d68d52dfbec6b85a3 (cited), pc124-cao-2013-06-13-dredging-conditions/p-df2b300056cda7bb14eea197 (context), pc124-cao-2013-06-13-dredging-conditions/p-07f377dc2c14d722ea25c5d5 (context), pc124-cao-2013-06-13-dredging-conditions/p-fddad3cf716c63b397b7017a (cited), pc124-cao-2013-06-13-dredging-conditions/p-843e9779ca542f25a95fdfe2 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-4f766f064a00ed0a02fd4ad1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-3c723680a539f7f1bf3f34d1 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-2109e81955699d9c951b60e1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-51baf6717d5dbd4c165b16f4 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-529eb1e5026491ad1fa4269b (context), pc124-dredging-binding-royal-decree-2014-02-21/p-835b2c9ad791b50810309f9d (context), pc124-dredging-binding-royal-decree-2014-02-21/p-83d69724943f608b0c938a41 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-732a35d0ce4bc3572b452ca1 (context), pc124-cao-2013-06-13-dredging-conditions/p-187ebc2438781e8ef3f6fd9f (context), pc124-cao-2013-06-13-dredging-conditions/p-637b9f57f2678e79518c7936 (cited), pc124-cao-2013-06-13-dredging-conditions/p-654ffba2f48510e762d16c0b (context), pc124-dredging-binding-royal-decree-2014-02-21/p-1ec3a6c108d4c166b9866019 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-c7221b6ba3eed084566aa24e (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-e1bce366edea9824e1ae2bd4 (context), pc124-dredging-binding-royal-decree-2014-02-21-fr/p-77df2446dc12d4b6f9701cff (context), pc124-dredging-binding-royal-decree-2014-02-21-fr/p-f1add0623ade89446129103a (cited), pc124-dredging-binding-royal-decree-2014-02-21-fr/p-f5335060b0bb55e8985d12a0 (context), pc124-dredging-binding-royal-decree-2014-02-21-fr/p-621c5d5cf70b7768fec23b45 (context), pc124-dredging-binding-royal-decree-2014-02-21-fr/p-8a7e0cfa6edf5cddeb1b90b1 (cited), pc124-dredging-binding-royal-decree-2014-02-21-fr/p-5c7e4bf3e9de249b11a96896 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-b906e9b405fd296b0b473222 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-a1d75ec1ff6129b17ca663a6 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-de596aa1e535c9f47289e1d2 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-e3793630c9eaab00312b3124 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-144d8c996ebbe9f4c1eb2ab5 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-cccc1acf11550cebf4167fb7 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6780e0cfdd15b51e9c38671c (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (context), pc124-wage-scales-cao-binding-2015-04-10/p-af16c06ac84c0dffaf60f039 (context), pc124-wage-scales-cao-binding-2015-04-10/p-559ea82fb4991c1eda4dda4c (cited), pc124-wage-scales-cao-binding-2015-04-10/p-8434fbfd7071750e6c344477 (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cdf16042-0bae-485c-9609-f7a238c273ed","kind":"reference","title":"FOD WASO minimum-wage database (instruction): wages of PC 124 dredging, dump and ready-mix concrete plant workers are regulated by supplementary agreements (dredging: CAO of 13 June 2013, 116029, generally binding by royal decree of 21 February 2014; ready-mix: CAO 80435), which build on the general PC 124 category wages; the general agreement governs cases they do not cover","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"De lonen van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel"},{"id":"e2","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"en van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden, worden geregeld in andere overeenkomsten dan die waarvan de lonen hier worden vermeld."},{"id":"e3","sourceId":"pc124-minimum-wages-2026","passageId":"p-8ef5530aac2a40f14c624623","quote":"Toepassingsgebied: werkliedenpersoneel in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken"},{"id":"e4","sourceId":"pc124-minimum-wages-2026","passageId":"p-8ef5530aac2a40f14c624623","quote":"Datum ondertekening: 13/06/2013"},{"id":"e5","sourceId":"pc124-minimum-wages-2026","passageId":"p-8ef5530aac2a40f14c624623","quote":"Registratienummer: 116029"},{"id":"e6","sourceId":"pc124-minimum-wages-2026","passageId":"p-8ef5530aac2a40f14c624623","quote":"Datum koninklijk besluit: 21/02/2014"},{"id":"e7","sourceId":"pc124-minimum-wages-2026","passageId":"p-8ef5530aac2a40f14c624623","quote":"Datum Belgisch Staatsblad: 05/08/2014"},{"id":"e8","sourceId":"pc124-minimum-wages-2026","passageId":"p-8ef5530aac2a40f14c624623","quote":"loon- en arbeidsvoorwaarden"},{"id":"e9","sourceId":"pc124-cao-2013-06-13-dredging-conditions","passageId":"p-f417fa8d68d52dfbec6b85a3","quote":"activiteit bestaat in het uitvoeren van baggerwerken."},{"id":"e10","sourceId":"pc124-cao-2013-06-13-dredging-conditions","passageId":"p-fddad3cf716c63b397b7017a","quote":"Artikel 23. Deze cao treedt in werking op 1 augustus"},{"id":"e11","sourceId":"pc124-cao-2013-06-13-dredging-conditions","passageId":"p-fddad3cf716c63b397b7017a","quote":"Zij vervangt de cao van 10 januari 2013 tot vast-"},{"id":"e12","sourceId":"pc124-cao-2013-06-13-dredging-conditions","passageId":"p-fddad3cf716c63b397b7017a","quote":"Deze cao wordt gesloten voor onbepaalde duur, met"},{"id":"e13","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-4f766f064a00ed0a02fd4ad1","quote":"Inhoudstafel van 5 augustus 2014"},{"id":"e14","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-2109e81955699d9c951b60e1","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 juni 2013"},{"id":"e15","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-51baf6717d5dbd4c165b16f4","quote":"(Overeenkomst geregistreerd op 10 juli 2013 onder het nummer 116029/CO/124)"},{"id":"e16","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-83d69724943f608b0c938a41","quote":"Art. 23. Deze collectieve arbeidsovereenkomst treedt in werking op 1 augustus 2013."},{"id":"e17","sourceId":"pc124-cao-2013-06-13-dredging-conditions","passageId":"p-637b9f57f2678e79518c7936","quote":"Tweede WTK IV Mécanicien en second IV"},{"id":"e18","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-c7221b6ba3eed084566aa24e","quote":"- Cutterzuigers van 1 500 PK en meer en baggermolens van 600 liter en meer emmerinhoud :"},{"id":"e19","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-c7221b6ba3eed084566aa24e","quote":"Tweede WTK - Mécanicien en second III"},{"id":"e20","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21-fr","passageId":"p-f1add0623ade89446129103a","quote":"(Convention enregistrée le 10 juillet 2013 sous le numéro 116029/CO/124)"},{"id":"e21","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21-fr","passageId":"p-8a7e0cfa6edf5cddeb1b90b1","quote":"- Cutters de 1 500 CV et plus et dragues à godets de 600 litres et plus :"},{"id":"e22","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21-fr","passageId":"p-8a7e0cfa6edf5cddeb1b90b1","quote":"Tweede WTK - Mécanicien en second III"},{"id":"e24","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-1ec3a6c108d4c166b9866019","quote":"Voor de bij deze aanvullende collectieve arbeidsovereenkomst niet beoogde gevallen geldt de collectieve overeenkomst."},{"id":"e25","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-c7221b6ba3eed084566aa24e","quote":"Art. 4. Het loon van de arbeiders wordt als volgt vastgesteld :"},{"id":"e26","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-c7221b6ba3eed084566aa24e","quote":"Eerste stuurman - Premier officier IV + 15 pct./p.c."},{"id":"e27","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-de596aa1e535c9f47289e1d2","quote":"vermenigvuldigd met het uurloon van de arbeider van categorie II, vastgesteld door de collectieve overeenkomst, verhoogd met 5 pct."},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-cccc1acf11550cebf4167fb7","quote":"Art. 10. Een loontoeslag van 10 pct. berekend op het baremieke"},{"id":"e29","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e30","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders"},{"id":"e31","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden."},{"id":"e32","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst."},{"id":"e33","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124)."},{"id":"e34","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Zij wordt gesloten voor een onbepaalde tijd"},{"id":"e35","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-de596aa1e535c9f47289e1d2","quote":"verhoogd met 5 pct. behalve wanneer de wacht gedaan wordt in stromen, rivieren en kanalen bevaarbaar voor schepen van 650 ton en minder. In dat geval wordt een vergoeding betaald gelijk aan het aantal wachturen, vermenigvuldigd met het uurloon van de arbeider van categorie I, vastgesteld in de collectieve overeenkomst."},{"id":"e36","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-1ec3a6c108d4c166b9866019","quote":"Art. 3. Dit hoofdstuk genomen in uitvoering van artikel 3 van de collectieve arbeidsovereenkomst gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden, hieronder genoemd \"collectieve overeenkomst\", regelt de arbeidsvoorwaarden van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, voor welke doeleinden dit ook wordt gebruikt."},{"id":"e37","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-de596aa1e535c9f47289e1d2","quote":"Wanneer gedurende de wachturen bepaalde taken aan boord worden opgedragen aan een arbeider van categorie II, III of IV die met de wacht belast is, wordt de hieraan door deze arbeider bestede tijd vergoed tegen het uurloon van zijn kwalificatie."},{"id":"e38","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-de596aa1e535c9f47289e1d2","quote":"b) In uitzonderlijke gevallen waarin een wacht aan boord overdag en 's nachts moet worden verzekerd, met andere woorden, wanneer het personeel niet werkt ten gevolge van het slecht weder of van tijdelijk stilleggen van het werk, ontvangen de met deze wacht belaste arbeiders een vergoeding gelijk aan het loon van de categorie waartoe ze behoren."}],"actor":{"text":"PC 124 employers of workers on board dredging equipment, workers on the dump after the dikes are built (except dump preparation and dike raising) and workers of ready-mix concrete plants supplying third parties.","evidenceIds":["e1","e2"]},"action":{"text":"For these workers the supplementary agreements set specific wage conditions on top of the general PC 124 category minimums, which still apply to cases they do not cover: the dredging agreement fixes each function's wage, per vessel type, as a PC 124 category with or without a percentage supplement (art. 4) and pays standby on board at the category II hourly wage of the general agreement increased by 5%, or at the category I hourly wage where the standby is on streams, rivers and canals navigable for vessels of 650 tonnes or less (art. 9, a), except that the time a category II, III or IV worker on watch spends on tasks ordered on board is paid at the hourly wage of the worker's own qualification (art. 9, a, second paragraph) and that, where exceptionally a watch on board must be kept day and night because the crew does not work owing to bad weather or a temporary stoppage of the work, the workers on watch are paid the wage of the category to which they belong (art. 9, b); the ready-mix concrete agreement grants supplements calculated on the scale hourly wage (art. 10). The page's statement that their wages are 'regulated in other agreements' does not mean the general category minimums are displaced.","evidenceIds":["e1","e2","e3","e4","e8","e36","e24","e25","e26","e27","e28","e29","e30","e31","e32","e35","e37","e38"]},"timing":[{"text":"Dredging agreement: signed 13 June 2013, registration 116029; generally binding by royal decree of 21 February 2014, Official Gazette 5 August 2014 (as listed on the page).","evidenceIds":["e4","e5","e6","e7"]},{"text":"Dredging agreement (deposited text): applies to PC 124 employers and workers whose usual activity is dredging (art. 1); in force 1 August 2013 for an indefinite period, replacing the agreement of 10 January 2013 (113954) (art. 23).","evidenceIds":["e9","e10","e11","e12"]},{"text":"Royal decree of 21 February 2014 (Official Gazette 5 August 2014), art. 1: the annexed dredging agreement of 13 June 2013 (registered 10 July 2013 under 116029/CO/124) is declared generally binding; the annex keeps the entry into force of 1 August 2013 (art. 23).","evidenceIds":["e13","e14","e15","e16"]},{"text":"The carve-out in force: art. 3 of the PC 124 wage-scale agreement of 12 June 2014 (generally binding by royal decree of 10 April 2015), in force from 1 July 2014 for an indefinite period, restates it and keeps the general agreement for cases the supplementary agreements do not cover; that agreement replaces chapters 2, 5, 6, 7 and 8 of the working-conditions agreement of 13 October 2011 (art. 11).","evidenceIds":["e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Art. 4 wage table, cutter suction dredgers of 1,500 hp or more and bucket dredgers of 600 litres or more, second engineer ('Tweede WTK', 'Mécanicien en second'): category IV in the deposited agreement; category III in the Gazette annex of the royal decree of 21 February 2014, in both its Dutch and its French publication (documentation only; see limitations).","evidenceIds":["e17","e18","e19","e20","e21","e22"]}],"limitations":["Research package rq-b2f2ab07cb0133622279bc9be33d56a9 (batch P1-041). Assigned passages: p-f05d945692af1c368dbca72d and p-8ef5530aac2a40f14c624623 (metadata pop-up of the dredging agreement; it ends with the start of the next entry, the wage-scale agreement of 12 June 2014, continued in p-657514fd8c67748467b9cd31).","Administrative database page of the FPS Employment (instruction), not legislation. The dredging agreement is now archived as pc124-cao-2013-06-13-dredging-conditions (deposited text, 116029/CO/124); art. 4 sets the wages of the functions on each type of vessel as PC 124 categories with percentage supplements. Its binding royal decree (21 February 2014, Official Gazette 5 August 2014, numac 2014012000) is now archived as pc124-dredging-binding-royal-decree-2014-02-21 and confirms the date on the page and in FOD WASO's agreement search read 8 December 2026. FOD WASO's agreement search found no later dredging agreement on 8 December 2026; that search is not archived. The ready-mix concrete agreement is not identified on the page; it is the PC 124 agreement on new work regimes 80435/CO/124 (generally binding by royal decree of 18 May 2008), amended by 96323/CO/124 and 199091/CO/124 (see lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88).","The same carve-out appears in art. 3 of the 2009-2010 and 2011 working-conditions agreements (lk-b2ec4db5 for 2011 and lk-2903c68b for 2009-2010) and, in force, in art. 3 of the PC 124 agreements of 12 June 2014 on sectoral wage scales and on worker categories (cited here from the Gazette annex of the royal decree of 10 April 2015 binding the wage-scale agreement). The dredging agreement's art. 3 refers to art. 3 of the working-conditions agreement; the ready-mix agreement 80435 applies to undertakings that produce and/or supply ready-mixed concrete, while art. 3 speaks of plants that produce and supply it to third parties.","For Flie: a company in dredging or ready-mix concrete still uses the general PC 124 category minimums as the base for those workers; Flie should let the administrator mark such workers and record the function-to-category mapping with its percentage supplement (dredging) and the agreements' own supplements (for example the ready-mix early, late and night supplements), not a separate wage table.","Text difference between the deposited agreement and the Gazette annex (documentation only; the wage table is not used by Flie): in the art. 4 table for cutter suction dredgers of 1,500 hp or more and bucket dredgers of 600 litres or more, the deposited text gives the second engineer ('Tweede WTK', 'Mécanicien en second') category IV in both language columns (passage p-637b9f57f2678e79518c7936 of pc124-cao-2013-06-13-dredging-conditions, extracted line 42: 'Tweede WTK IV Mécanicien en second IV'; checked visually on PDF page 2), while the Dutch Gazette annex of the binding royal decree lists 'Tweede WTK - Mécanicien en second' in category III (passage p-c7221b6ba3eed084566aa24e of pc124-dredging-binding-royal-decree-2014-02-21, block 65). A word-level comparison of the rest of the Dutch texts on 9 December 2026 found editorial differences only ('pct./p.c.' for '%', 'collectieve arbeidsovereenkomst' for 'cao'). The French Gazette text of the same decree (pc124-dredging-binding-royal-decree-2014-02-21-fr, read 9 December 2026) prints the same bilingual table and also lists 'Tweede WTK - Mécanicien en second' in category III (passage p-8a7e0cfa6edf5cddeb1b90b1, block 65; evidence e21 and e22); a row-by-row comparison of the art. 4 table in the Dutch and French Gazette texts found identical function rows and categories, only the vessel-type headings being translated. So both Gazette publications give category III and only the deposited agreement gives category IV; the difference is between the agreement as deposited and as published, not between languages. Which reading is binding (the agreement as concluded, or as published in the annex) was not analysed.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-dredging-binding-royal-decree-2014-02-21, pc124-dredging-binding-royal-decree-2014-02-21-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the standby pay of art. 9 of the dredging agreement, a) and b), is stated in full."]}
```

## lk-d56c9991-e973-482e-a213-5946826ecaba

- inputSha256: `a016edd6e0e79d394a06b0948508378cc9e7ef3d8ff24023fc9fab730483f0e6`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-587d581d25b32660052c249d (context), programme-act-2026/p-4df8eb6e6b3ae8ca743eaf10 (cited), programme-act-2026/p-7c4e56fc5084585270ae07bf (cited), programme-act-2026/p-0508e827558d43cef5ed79b5 (cited), programme-act-2026/p-4719469082b383c2fdae2f72 (context), programme-act-2026/p-bd126c5d4d10c23d5d776219 (cited), programme-act-2026/p-a34e890bd49b0a755903302c (context), programme-act-2026/p-ee8f6b1ddcbc60874b6d2328 (context), programme-act-2026/p-fc9508bb7ae58df5a07f76a1 (cited), programme-act-2026/p-c04341b770cb6572fc1aa2aa (context), social-security-principles-act-1981/p-5bf438201134e4bdd5e648fc (context), social-security-principles-act-1981/p-ef22a1323e68ee2b45c96faf (cited), social-security-principles-act-1981/p-6a856e865636f15bfbaa0f8c (context), social-security-principles-act-1981/p-314ac3c57ec1927ffae9b5a3 (context), social-security-principles-act-1981/p-fac2b299e90d5da30c5f3746 (cited), social-security-principles-act-1981/p-72683a7678a26b353292b6ef (cited), social-security-principles-act-1981/p-9ff1001e8a92d80c756ea288 (context), social-security-principles-act-1981/p-42d67396e8f055f754387a38 (cited), social-security-principles-act-1981/p-257daa01d24597abbcc89922 (context), social-security-principles-act-1981/p-55fc8a3e786fbe58d706d3a7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d56c9991-e973-482e-a213-5946826ecaba","kind":"financial","title":"Special wage moderation contribution owed to RSZ on moderated wages during the moderation periods (Programme Act 2026, arts. 64 to 72)","actor":{"text":"Employers and paying third parties (including the sector Funds for subsistence security) paying wages subject to RSZ contributions on which the wage moderation of art. 59 was applied. Scope of the chapter (art. 65): private-sector employers, employees and assimilated persons subject to all branches of social security as referred to in art. 21, § 1, of the Act of 29 June 1981; employers and employees under the merchant-navy seafarers' social security schemes; the appointed, trainee, contractual and auxiliary staff of the public-sector employers referred to in art. 57, § 2, 3°; and paying third parties. The King may extend or limit this scope by decree deliberated in the Council of Ministers.","evidenceIds":["e1","e2","e6","e7","e8","e9","e10"]},"action":{"text":"Owe RSZ, for each month of the first moderation period, a special wage moderation contribution equal to half of the yield of the moderation, calculated by the statutory formula using the reference wage, EUR 4,000 x (1 + index figure), the performance fraction and the global employer contribution; they calculate it and declare it to RSZ under chapter IV, section 1, of the Act of 27 June 1969, and RSZ collects it with the contributions for the quarter.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The performance fraction a is J/D for full-time workers with incomplete performance and H/U for part-time workers, rounded to two decimals (0.005 rounded up) and never above 1; J is working days, H declared hours, D the month's maximum working days, U the full-time monthly hours.","evidenceIds":["e3"]}],"timing":[{"text":"Each month of the first moderation period, starting 1 June 2026 (art. 64, 4°); art. 67 sets the equivalent for the second period; chapter in force on the day of publication in the Gazette (art. 72).","evidenceIds":["e1","e5"]},{"text":"Related, separate contribution: art. 73 inserts art. 38, § 3vicies ter into the Act of 29 June 1981 (consolidated Justel text updated to 1 June 2026; annotated W 2026-05-30/01, art. 73, in force 1 June 2026), under which employers, assimilated persons and the paying third parties of art. 64 owe, to consolidate the wage moderation, a consolidated special wage moderation contribution on wages above EUR 4,000, calculated as the King sets by decree deliberated in the Council of Ministers. A provisional consolidated contribution is owed from the first day of the quarter following the quarter in which the moderation effect of art. 59 was reached for all wages subject to an indexation mechanism, and a definitive one from the first day of the quarter following the quarter in which the moderation effect of art. 60 was so reached, both as determined by royal decree deliberated in the Council of Ministers. NSSO collects the contribution quarterly. No royal decree determining when these effects were reached was found in the archive, so the calendar dates are unknown.","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"quantities":[{"text":"Contribution equals half of the moderation yield.","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","Art. 67 (second period formula), art. 69 (general social security rules) and art. 73 (consolidated contribution, new art. 38, § 3vicies ter of the Act of 29 June 1981) are summarised from neighbouring passages only. The Act of 29 June 1981 is not archived, and no royal decree under art. 68 (detailed calculation and declaration rules) was found in the archive. [Corrected 2026-12-11: the Act of 29 June 1981 is now archived as social-security-principles-act-1981 (Justel, text updated to 1 June 2026) and contains art. 38, § 3vicies ter as inserted by art. 73; see the timing entry added on 2026-12-11. No royal decree under art. 68 or under § 3vicies ter was found.]","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 64 to 73; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm, fisconet-faq-shift-night-work-one-third-norm and fisconet-commentary-art-275-5-cit92 concern only the art. 275/5 withholding exemptions and do not address this measure.","Cross-check 2026-12-09 (bill and supplementary committee report, not law; chamber-doc-56-1378-001-programme-act-bill passage p-0ff4819b44e85e12e7d67159, chamber-doc-56-1378-039-supplementary-report-social-affairs passages p-c84ea3ebbb0883e1a371b391 and p-075d8ca3be83e31b25820ed5): the index chapters were bill arts. 52 to 84 and are Act arts. 56 to 88 (bill art. 55 is Act art. 59). The bill already set the first moderation period from 1 June 2026. In the second reading of 21 May 2026 the committee adopted the articles and rejected the amendments. Wording not compared line by line.","LR5 improvement 2026-12-11: the limitation said the Act of 29 June 1981 was not archived; it is archived as social-security-principles-act-1981 and shows art. 38, § 3vicies ter as inserted by Programme Act art. 73 (in force 1 June 2026); a timing entry quoting it was added and the stale line corrected. The actor now also states the scope of art. 65 (private sector subject to all branches, seafarers, public-sector staff of art. 57, § 2, 3°, paying third parties; the King may extend or limit it), quoted."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"betalende derde: partij die in naam en voor rekening van de werkgever loon uitbetaalt waarop bijdragen verschuldigd zijn aan de Rijksdienst voor Sociale Zekerheid en dat het voorwerp uitmaakt van indexering, met inbegrip van de Fondsen voor bestaanszekerheid"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-0508e827558d43cef5ed79b5","quote":"een bijzondere loonmatigingsbijdrage verschuldigd ten bedrage van de helft van de opbrengst van de loonmatiging, berekend als volgt:"},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-4df8eb6e6b3ae8ca743eaf10","quote":"- voor de voltijdse werknemers met onvolledige prestaties: a = J/D;\n- voor de deeltijdse werknemers: a = H/U.\nDe prestatiebreuk a wordt afgerond tot het tweede cijfer na de komma, 0,005 wordt naar boven afgerond, en is steeds kleiner dan of gelijk aan 1;"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-bd126c5d4d10c23d5d776219","quote":"De bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid samen met de bijdragen voor het betreffende kwartaal ge"},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-fc9508bb7ae58df5a07f76a1","quote":"Art. 72. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op alle werknemers, werkgevers en hiermee gelijkgestelde personen uit de private sector die onderworpen zijn aan alle takken van sociale zekerheid als bedoeld in artikel 21,"},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de werkgevers, werknemers en hiermee gelijkgestelde personen die vallen onder de regelingen betreffende de sociale zekerheid van zeelieden ter koopvaardij."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, onder de voorwaarden die Hij bepaalt, het toepassingsgebied van dit hoofdstuk uitbreiden of beperken."},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector bedoeld in artikel 57,"},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-7c4e56fc5084585270ae07bf","quote":"alsook op de betalende derden."},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-ef22a1323e68ee2b45c96faf","quote":"Raadpleging van vroegere versies vanaf 13-04-1984 en tekstbijwerking tot 01-06-2026"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-fac2b299e90d5da30c5f3746","quote":"zijn de werkgevers en hiermee gelijkgestelde personen, alsook de betalende derden bedoeld in artikel 64 van de voormelde wet van 30 mei 2026 ter consolidatie van de loonmatiging bedoeld in titel 3, hoofdstuk 1, van de voormelde wet van 30 mei 2026 een geconsolideerde bijzondere loonmatigingsbijdrage verschuldigd op de door hen verschuldigde lonen die het bedrag van 4000 euro overschrijden, overeenkomstig de berekeningswijze bepaald door de Koning"},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-42d67396e8f055f754387a38","quote":"(62)<W 2026-05-30/01, art. 73, 154; Inwerkingtreding : 01-06-2026>"},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-72683a7678a26b353292b6ef","quote":"Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad."},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-72683a7678a26b353292b6ef","quote":"Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is"},{"id":"e16","sourceId":"social-security-principles-act-1981","passageId":"p-72683a7678a26b353292b6ef","quote":"De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestri"}]}
```

## lk-d8754177-9107-4a75-923f-1a5f9580bb7b

- inputSha256: `2e9e8a51c3f4a6b577f9ec79b8bd4e3730d6279bbfdc06a58415579f7603b30d`
- dependencyDigests: `{}`
- passages: public-procurement-award-royal-decree-2017-04-18/p-e007068f5693bd9acf58c3ab (context), public-procurement-award-royal-decree-2017-04-18/p-70892b4281a5390678168990 (cited), public-procurement-award-royal-decree-2017-04-18/p-526e5aa7836de52d1d487c02 (cited), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-f0c15bc1e16f582291251d72 (context), public-procurement-act-2016/p-2b9cdc842c16c8eee9f2de68 (context), public-procurement-act-2016/p-fd92ecc085d585d5e7f887f6 (cited), public-procurement-act-2016/p-e2bad6f675c139df59307d7e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d8754177-9107-4a75-923f-1a5f9580bb7b","kind":"threshold","title":"Public contracts, tax debts of candidates and tenderers (royal decree of 18 April 2017 on award in the classic sectors, art. 63): a candidate or tenderer that has not paid its tax debts is excluded under art. 68 of the Act, but not if its debt is not more than EUR 3,000 or it has a payment deferral whose instalments it strictly observes; the contracting authority checks the tax situation through the Telemarc application within twenty days after the deadline for requests or tenders, otherwise asks for a recent certificate of the competent Belgian or foreign authority; if the certificate does not show the operator is in order, it may use the one-time regularisation of art. 68 of the Act, and with tax debts above EUR 3,000 it avoids exclusion by showing certain, payable claims free of third-party commitments on contracting authorities or public enterprises at least equal to the debt less EUR 3,000; in doubt the authority questions the FPS Finance, so far as it issues the certificates asked for; it may verify other tax debts if the contract documents say which and with which documents","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"De kandidaat of inschrijver die niet voldaan heeft aan zijn verplichtingen inzake betaling van zijn fiscale schulden, wordt uitgesloten van de toegang tot een plaatsingsprocedure, overeenkomstig artikel 68 van de wet."},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"De toegang tot de procedure wordt evenwel niet ontzegd aan een kandidaat of inschrijver die geen schuld heeft van meer dan 3.000 euro of die voor die schuld uitstel van betaling heeft verkregen en de afbetalingen daarvan strikt in acht neemt."},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"De aanbestedende overheid verifieert de fiscale toestand van de kandidaten of inschrijvers op basis van de attesten die elektronisch beschikbaar zijn voor de aanbestedende overheid via de Telemarc-toepassing"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"Deze verificatie gebeurt binnen de twintig dagen na de uiterste datum voor het indienen van de aanvragen tot deelneming of de offertes."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"Het in het eerste lid bedoelde recente attest wordt uitgereikt door de bevoegde Belgische en/of buitenlandse overheid en bevestigt dat de kandidaat of inschrijver aan zijn fiscale verplichtingen heeft voldaan overeenkomstig de wettelijke bepalingen van het land waar hij gevestigd is."},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"kan de kandidaat of inschrijver beroep doen op de eenmalige regularisatie als bedoeld in artikel 68"},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"Indien de kandidaat of inschrijver fiscale schulden heeft van meer dan 3.000 euro, toont hij aan, teneinde niet te worden uitgesloten, dat hij op een aanbestedende overheid of op een overheidsbedrijf, een of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn voor een bedrag dat minstens gelijk is aan zijn schuld verminderd met 3.000 euro."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"Als er nog twijfel blijft bestaan, gaat de aanbestedende overheid na of de ondernemer zijn fiscale verplichtingen heeft nageleefd door de Federale Overheidsdienst Financi"},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"De aanbestedende overheid kan overgaan tot de verificatie van de naleving van de betaling van andere dan de in paragraaf 4 bedoelde fiscale schulden. In dat geval preciseert ze in de opdrachtdocumenten welke andere fiscale schulden ze wenst te onderzoeken alsook aan de hand van welke documenten."},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"verzoekt de aanbestedende overheid de kandidaat of inschrijver rechtstreeks een recent attest voor te leggen waaruit blijkt dat hij aan zijn fiscale verplichtingen voldoet."},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-70892b4281a5390678168990","quote":"te ondervragen voor zover die de door de aanbestedende overheid gevraagde attesten uitreikt."},{"id":"e13","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"Art. 92. De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan :"},{"id":"e14","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-526e5aa7836de52d1d487c02","quote":"De bepalingen van deze afdeling zijn individueel toepasselijk op :"},{"id":"e15","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-526e5aa7836de52d1d487c02","quote":"alle deelnemers die samen een offerte indienen als combinatie van ondernemers; en"},{"id":"e16","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-526e5aa7836de52d1d487c02","quote":"de derden op wiens draagkracht wordt beroep gedaan overeenkomstig artikel 73,"},{"id":"e17","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-526e5aa7836de52d1d487c02","quote":"alle deelnemers die samen een aanvraag tot deelneming indienen en de intentie hebben om, ingeval van selectie, een combinatie van ondernemers op te richten;"},{"id":"e18","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"Behalve om dwingende redenen van algemeen belang en behoudens het in paragraaf 3 vermelde geval, sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit"},{"id":"e19","sourceId":"public-procurement-act-2016","passageId":"p-fd92ecc085d585d5e7f887f6","quote":"Dit artikel is niet langer van toepassing indien de kandidaat of inschrijver zijn verplichtingen is nagekomen door de verschuldigde belastingen of socialezekerheidsbijdragen, met inbegrip van lopende rente of boeten, indien toepasselijk, te betalen of een bindende regeling tot betaling daarvan aan te gaan"}],"actor":{"text":"Candidates and tenderers for public contracts in the classic sectors, and the contracting authority that checks them. The rules apply individually to every participant in a combination of economic operators (formed, or intended in case of selection) and to every third party whose capacity is relied on under art. 73, § 1 (art. 64).","evidenceIds":["e1","e3","e14","e17","e15","e16"]},"action":{"text":"A candidate or tenderer with unpaid tax debts is excluded from the award procedure, unless the debt is not more than EUR 3,000 or a payment deferral is strictly observed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The authority checks the tax situation through Telemarc or a similar free application in another Member State; where that does not settle it, it asks the operator directly for a recent certificate of the competent Belgian or foreign authority.","evidenceIds":["e3","e10","e5"]},{"text":"If doubt remains, the authority questions the FPS Finance, so far as that service issues the certificates the authority asks for.","evidenceIds":["e8","e12"]},{"text":"The authority may verify other tax debts only if the contract documents state which debts and which documents.","evidenceIds":["e9"]}],"exceptions":[{"text":"If the certificate does not show the operator is in order, it may use the one-time regularisation of art. 68 of the Act.","evidenceIds":["e6"]},{"text":"With tax debts above EUR 3,000, exclusion is avoided by showing certain, payable claims free of third-party commitments on a contracting authority or public enterprise of at least the debt less EUR 3,000.","evidenceIds":["e7"]},{"text":"The article does not apply to contracts of limited value (estimated value below EUR 30,000 under art. 92 of the Act), to which only arts. 6, 7 and 124 of the decree apply.","evidenceIds":["e11","e13"]},{"text":"The exclusion follows art. 68 of the Act and so does not apply for overriding reasons of public interest (art. 68, § 1), or if the taxes (with interest and fines) were paid or a binding payment arrangement was concluded before the request to participate or, in open procedures, the tender deadline (art. 68, § 3).","evidenceIds":["e1","e18","e19"]}],"timing":[{"text":"The check is made within twenty days after the deadline for requests to participate or tenders.","evidenceIds":["e4"]}],"quantities":[{"text":"Tolerated tax debt: not more than EUR 3,000; claims shown must be at least the debt less EUR 3,000.","evidenceIds":["e2","e7"]}],"limitations":["Follow-up of P1-075 on 9 December 2026 with a newly archived source (no research package). Cited passages: p-70892b4281a5390678168990, p-75eaaf94e46e3ca9e5eb684e. Art. 92 of the Act (public-procurement-act-2016, p-a87745043ee071a5a07da9ba) was read for the EUR 30,000 amount, art. 64 of the decree (p-526e5aa7836de52d1d487c02) for the persons checked individually and art. 68 of the Act (p-fd92ecc085d585d5e7f887f6) for its exceptions.","Source: Justel consolidated Dutch text of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (published 9 May 2017, in force 30 June 2017; Justel note: text updated to 14 January 2026). Only the operative articles were used, not the Report to the King in the same file. The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes stop before them. Force on 9 December 2026 and amendments after 14 January 2026 were not verified.","The decree applies only to public contracts within title 2 of the Public Procurement Act of 17 June 2016 (classic sectors; art. 4 § 1); private works for private clients are outside it. The notice and contract documents of a specific tender must be read.","Art. 68 of the Act (exclusion ground, five working days for the one-time regularisation, debts paid or payment plan agreed before the deadline) is lk-84cae946-c9b8-42c1-9ded-911c2b0151e8; the social-security counterpart is lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef. Which tax debts § 4 covers is not stated in the article beyond the reference to FPS Finance; regional taxes were not checked. Joint-liability withholding on invoices for tax debts is a separate regime (REG-d2071c64).","For Flie: Flie does not check a company's tax account and has no Telemarc access; an office could keep the company's own tax certificates and their dates as documents.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1

- inputSha256: `f2bb179cb17810ee8e417081291c838a79543ad371b51fe75c2f899e22d9acb7`
- dependencyDigests: `{}`
- passages: pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (context), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-00407e8b060a8b7ea89297ad (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (context), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (context), pc124-stamps-cao-binding-2014-04-28/p-c2ff1f919cfa03878d81dd12 (context), pc124-stamps-cao-binding-2014-04-28/p-43d5c786f145b7d240f499d4 (cited), pc124-stamps-cao-binding-2014-04-28/p-86b0d51516299fee0733f35e (cited), pc124-stamps-cao-binding-2014-04-28/p-cea96cc76c8a7e296a9d3b4d (context), pc124-stamps-cao-binding-2014-04-28/p-59206bc2ca404f7f97f6fb10 (cited), pc124-stamps-cao-binding-2014-04-28/p-fa9133424e4ebd4d8ab067ee (context), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (context), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (cited), pc124-stamps-cao-binding-2014-04-28/p-f9b1e9865fdddb8948c9df9f (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1","kind":"obligation","title":"PC 124 wage-scales CAO 2014 art. 6 (generally binding, royal decree of 10 April 2015): wages paid before the end of the pay day; on dismissal, final pay at the latest four days after notice ends; the worker must also be given the stamped bad-weather and loyalty cards, which the collection body sends under the stamps agreement of 12 September 2013 (also in lk-ec262ecf); no duty to match a previous employer's higher wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"De uitbetaling van het loon aan de arbeiders geschiedt normaal v"},{"id":"e2","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"r het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald."},{"id":"e3","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn."},{"id":"e4","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen."},{"id":"e5","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4."},{"id":"e6","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt"},{"id":"e7","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014"},{"id":"e8","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-efd654be7d561dbf05b1eae7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e9","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn \"weerverletkaart\" en zijn \"getrouwheidskaart\" voorzien van de nodige zegels, overhandigd worden."},{"id":"e10","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-43d5c786f145b7d240f499d4","quote":"Op het einde van het dienstjaar maakt het in artikel 6 bedoelde inningsorganisme het in artikel 10, 1ste lid bedoelde document op en stuurt het naar de arbeider, uiterlijk op :"},{"id":"e11","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-43d5c786f145b7d240f499d4","quote":"1° 31 oktober volgend op het einde van het in artikel 11, 2e lid, 1°, vastgestelde dienstjaar, als het de getrouwheidszegel betreft;"},{"id":"e12","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-43d5c786f145b7d240f499d4","quote":"2° 29 april volgend op het einde van het in artikel 11, 2e lid, 2°, vastgestelde dienstjaar, als het de weerverletzegel betreft."},{"id":"e13","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-59206bc2ca404f7f97f6fb10","quote":"1° 1 juli en 30 juni van het volgende jaar, wat de getrouwheidszegels betreft;"},{"id":"e14","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-59206bc2ca404f7f97f6fb10","quote":"2° 1 januari en 31 december van hetzelfde jaar, wat de weerverletzegels betreft."},{"id":"e15","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-86b0d51516299fee0733f35e","quote":"wordt, in afwijking op het vorige artikel, het in artikel 10, 1e lid bedoelde document aan de werkgever of diens vertegenwoordiger in België opgestuurd."},{"id":"e16","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-86b0d51516299fee0733f35e","quote":"De buitenlandse werkgever of diens vertegenwoordigers in België zijn gehouden het document aan de betrokken arbeiders te overhandigen"},{"id":"e17","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-e95e3a7d1f0bdd36b33230ed","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e18","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e19","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer paying manual workers (arbeiders).","evidenceIds":["e1","e6"]},"action":{"text":"Pays the wage normally before the end of the working day on which pay is due under the work rules; on dismissal, settles the wage due at the end of the notice period or at the latest within four days after it. Art. 6 adds, without naming who does so, that the worker must also be given the bad-weather and loyalty cards with the necessary stamps within the periods set by the agreement concerned; under that agreement (stamps agreement of 12 September 2013, 117345/CO/124, art. 13) the collection body, not the employer, draws up the document with the stamps and sends it to the worker.","evidenceIds":["e1","e2","e3","e9","e10"]},"conditions":[{"text":"The dismissal settlement applies without prejudice to the Wage Protection Act of 12 April 1965.","evidenceIds":["e3"]}],"exceptions":[{"text":"A new employer is not obliged to pay a worker the higher wage he received from a previous employer; hiring may always take place at the strict art. 4 minimum amounts, and the employer complies once it pays the art. 4 wages (higher wages are at the employer's discretion, subject to the rule that agreed increases are added to actual wages).","evidenceIds":["e4","e5","e6"]},{"text":"For workers posted to Belgium by a foreign employer, the collection body sends the stamp document to the employer or its representative in Belgium, who must hand it to the workers by the same dates (stamps agreement, art. 14).","evidenceIds":["e15","e16"]}],"timing":[{"text":"Final pay: end of notice period, at the latest four days after it. Agreement in force 1 July 2014, indefinite; generally binding by royal decree of 10 April 2015 (Gazette 6 May 2015).","evidenceIds":["e3","e7","e8"]},{"text":"Stamp documents (stamps agreement, arts. 11 and 13): sent to the worker at the end of the reference year, not at the dismissal: loyalty stamps by 31 October after the year 1 July to 30 June, bad-weather stamps by 29 April after the calendar year.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"The stamps agreement is in force from 1 September 2013 and was made generally binding by the royal decree of 28 April 2014 (Belgian Official Gazette of 19 August 2014). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 September 2013.","evidenceIds":["e17","e18","e19","e20","e21"]}],"quantities":[{"text":"Four days after the end of the notice period.","evidenceIds":["e3"]}],"limitations":["Research package rq-3f492a019aea9fcaef5ca9d4a6ec7f6a. Passage p-e2b8c5b88e47eeee9a034075 is art. 6 of the annexed PC 124 CAO of 12 June 2014 on sectoral wage scales (123027/CO/124); p-069a7d65cf9989efc6ed0de6 (art. 11) and p-efd654be7d561dbf05b1eae7 (decree art. 1) are context.","Instrument: the deposited PC 124 agreement is a sectoral collective agreement; this source is the royal decree of 10 April 2015 declaring it generally binding (archived as pc124-wage-scales-cao-binding-2015-04-10; Gazette 6 May 2015 per the archived page footer). Art. 11: in force 1 July 2014 for an indefinite period, replacing chapters 2, 5, 6, 7 and 8 of the CAO of 13 October 2011 (106851/CO/124). The archived amending agreements (binding decrees of 12 December 2016, 31 January 2018, 3 December 2019, 26 June 2022, 8 January 2024 and 15 September 2026) amend arts. 4 and 10 or insert art. 8/1; none of them amends art. 6, as far as their amending articles were scanned.","Overlap: the same wording in the 2011 conditions agreement is recorded in existing propositions lk-c6ec76a3-1089-4218-ad4f-398493c09b68 (payment timing and final pay, 2011 text) and lk-350a901b-b074-4ac6-b67f-f6455c9fae30 (increases and the new-employer rule, 2011 text); the index-linking and minimum-compliance sentences of the 2014 text are in lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd, and the stamp cards and equal pay in lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101. This proposition records the 2014 replacement text in its generally binding form for the payment-timing, final-pay and new-employer rules, which no existing proposition states from the 2014 text.","Art. 6 speaks of the 'weerverletkaart' and the 'getrouwheidskaart' provided with stamps; the stamps agreement of 12 September 2013 (archived as pc124-stamps-cao-binding-2014-04-28) speaks of a document with the stamps that the collection body makes per employer (arts. 10 and 13). Reading art. 6 as referring to that document follows from its words 'desbetreffende overeenkomst'; art. 6 does not name the agreement. The amending agreement of 14 February 2019 (archived as pc124-stamps-cao-binding-2019-06-23) changes only art. 1 of the stamps agreement, not arts. 13 and 14. The art. 4 wage amounts were not read for this proposition.","For Flie, pay-day and final-pay deadlines belong to payroll, which Flie exports; Flie should not compute wages owed on dismissal.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the clause on the stamped bad-weather and loyalty cards (e9), which follows the dismissal sentence of art. 6, is named in the title. It duplicates lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101, which is the primary record for the stamp cards; the clause and its evidence are kept here so that the dismissal rules of art. 6 read together, and any change to the stamp-card rule must be made in both records."]}
```

## lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89

- inputSha256: `5472859a918a358d7dad97df84a045ab0aef07d9359dd7a566837873d155d4ae`
- dependencyDigests: `{}`
- passages: pc200-cao-2025-09-11-construction-white-collar-pension/p-16d61760480ab78232eb2d10 (cited), pc200-cao-2025-09-11-construction-white-collar-pension/p-6c98c6803c77f1ee4bf27f3a (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-29d75c374689b84e997fab85 (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-7b08dfbd335b036a065fe454 (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-366a1694db94c97fb1b8748e (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-d7a2c70040adb821ce24129c (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-7f6c4f25e168c46852076071 (context), pc200-cao-2025-09-11-construction-white-collar-pension/p-af80d2df0f31afdf17895d20 (cited), pc200-cao-2025-09-11-construction-white-collar-pension/p-35915c67895f55555d7a2b00 (cited), pc200-cao-2025-09-11-construction-white-collar-pension/p-02453ef9d839eced1f9d39e0 (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-e46c43c7b632a676560af09f (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-fa208103d8c486fc8f3b4d54 (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-e6bb0c60b2fadfdcd2489558 (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-ec0d2f64432b495c0dfbd91f (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-7803a5beb92e6770f9abadff (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-17a532824c3ecaee7cbd8350 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-d14b29893114de825791bf1c (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-20e05e9cb495fc4d3db1dc71 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cba0f2e6063c52bce540eb86 (context), pc200-pension-binding-royal-decree-2025-08-29/p-f9741516433e976c13896263 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-ef21cba3e604c6fff2f2dad2 (context), pc200-pension-binding-royal-decree-2025-08-29/p-6e2f8d09255341a390ff601f (cited), pc200-pension-binding-royal-decree-2025-08-29/p-442eec56a905a90168046243 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-fecacf755ae153bc67d6f950 (context), pc200-pension-binding-royal-decree-2025-08-29/p-e2fba0b44943d9d6875a157b (context), pc200-pension-binding-royal-decree-2025-08-29/p-92660ca9d1390e4355ac2640 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-52d95bf356eb0e5a354abf4d (context), pc200-pension-binding-royal-decree-2026-03-01/p-3c6e9e9b9ffd2d3e2eb77446 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-c1a5f77a0e869f3d63ac406c (context), pc200-pension-binding-royal-decree-2026-03-01/p-6789bf04c4eb374275870312 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-e144dbb45576abdbb13e0588 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-0e56a54fd3ebd06863cbe1fd (context), pc200-pension-binding-royal-decree-2026-03-01/p-c36516ca13e7520d9f8a9d03 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-eae6eee0c290259a98aedabd (context), pc200-pension-binding-royal-decree-2025-08-29/p-3df1f5fab22c1387e0182833 (context), pc200-pension-binding-royal-decree-2025-08-29/p-f20deb30ba712eb6ca2d55e8 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-4e4410fa8efecd357e316d32 (context), pc200-pension-binding-royal-decree-2025-08-29/p-fb35debc8dcff33105da45b0 (context), pc200-pension-binding-royal-decree-2025-08-29/p-fa19c87496731ddf5a20fa86 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-d407d2f03b77bf31ad0d399d (context), pc200-pension-binding-royal-decree-2025-08-29/p-c65b2a08fd4d86685d7a3de6 (context), pc200-pension-binding-royal-decree-2025-08-29/p-53df2c7a5c3642992b1c948f (cited), pc200-pension-binding-royal-decree-2025-08-29/p-35a283af671aea619a1675b6 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-949f951921da063c949e0111 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89","kind":"financial","title":"PC 200 construction white-collar sector pension in 2026 (CAO 13 March 2025, 192922, art. 11, as amended by CAO 11 September 2025, 195635, art. 2): global employer contribution 2.23% of the reference salary, collected by RSZ; reference salary = gross salary under DmfA codes 1, 3, 4, 14 and 15 x 1.0368","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-16d61760480ab78232eb2d10","quote":"passing op de Werkgevers en de Bedienden Onder-"},{"id":"e2","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-16d61760480ab78232eb2d10","quote":"nemingsactiviteit Bouw die ressorteren onder het"},{"id":"e3","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7b08dfbd335b036a065fe454","quote":"§2 Met ingang van 1 januari 2026 wordt de"},{"id":"e4","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7b08dfbd335b036a065fe454","quote":"2,23 % van het referteloon."},{"id":"e5","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7b08dfbd335b036a065fe454","quote":"bijdrage van 8,86%, is gelijk aan 2,105%"},{"id":"e6","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-366a1694db94c97fb1b8748e","quote":"0,085% van het referteloon;"},{"id":"e7","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-366a1694db94c97fb1b8748e","quote":"beheerskosten, gelijk aan 0,04% van het"},{"id":"e8","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-366a1694db94c97fb1b8748e","quote":"De vermenigvuldiging met de factor 1,0368"},{"id":"e9","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-d7a2c70040adb821ce24129c","quote":"§3 De globale patronale bijdrage, zal door de"},{"id":"e10","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-d7a2c70040adb821ce24129c","quote":"Rijksdienst voor Sociale Zekerheid (RSZ),"},{"id":"e11","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-6c98c6803c77f1ee4bf27f3a","quote":"DmfA bezoldigingscode 15."},{"id":"e12","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-6c98c6803c77f1ee4bf27f3a","quote":"Bijgevolg is het referteloon, zoals vermeld in artikel"},{"id":"e13","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-af80d2df0f31afdf17895d20","quote":"aangegeven met DmfA bezoldigingscodes 1,3,4, 14"},{"id":"e14","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-af80d2df0f31afdf17895d20","quote":"en 15, zoals dit uitdrukkelijk blijkt uit de betrokken"},{"id":"e15","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-af80d2df0f31afdf17895d20","quote":"1,0368."},{"id":"e16","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-35915c67895f55555d7a2b00","quote":"werking op 1 januari 2026 en wordt gesloten voor on-"},{"id":"e17","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-fa208103d8c486fc8f3b4d54","quote":"in werking op 1 januari 2026 en wordt gesloten"},{"id":"e18","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-fa208103d8c486fc8f3b4d54","quote":"Deze collectieve arbeidsovereenkomst vervangt"},{"id":"e19","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7803a5beb92e6770f9abadff","quote":"1,80% van het referteloon voor een"},{"id":"e20","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7803a5beb92e6770f9abadff","quote":"kwartaal, vanaf 1 januari 2026;"},{"id":"e21","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"in werking op 1 januari 2027 en wordt gesloten"},{"id":"e22","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"Deze collectieve arbeidsovereenkomst vervangt"},{"id":"e23","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"192922/CO/200) die de collectieve"},{"id":"e24","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-f9741516433e976c13896263","quote":"Inhoudstafel van 2 oktober 2025"},{"id":"e25","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-6e2f8d09255341a390ff601f","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 maart 2025"},{"id":"e26","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-442eec56a905a90168046243","quote":"(Overeenkomst geregistreerd op 7 april 2025 onder het nummer 192922/CO/200)"},{"id":"e27","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-92660ca9d1390e4355ac2640","quote":"opgetrokken naar 2,23 pct. van het referteloon."},{"id":"e28","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-3c6e9e9b9ffd2d3e2eb77446","quote":"Inhoudstafel van 13 maart 2026"},{"id":"e29","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-6789bf04c4eb374275870312","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2025"},{"id":"e30","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-e144dbb45576abdbb13e0588","quote":"(Overeenkomst geregistreerd op 6 oktober 2025 onder het nummer 195635/CO/200)"},{"id":"e31","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-c36516ca13e7520d9f8a9d03","quote":"brutoloon aangegeven met DmfA-bezoldigingscodes 1, 3, 4, 14 en 15, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e32","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-c36516ca13e7520d9f8a9d03","quote":"zoals vermeld in artikel 4.28 van het Pensioenreglement"},{"id":"e33","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-f20deb30ba712eb6ca2d55e8","quote":"alsook vanaf 1 januari 2024 met DmfA bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e34","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fa19c87496731ddf5a20fa86","quote":"De Werkgevers, die voor al hun Bedienden Ondernemingsactiviteit Bouw uiterlijk op 1 januari 2023 in de betrokken Technische Bedrijfseenheid reeds voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw, worden uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw"},{"id":"e35","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fa19c87496731ddf5a20fa86","quote":"op voorwaarde dat zij aantonen dat zij op dat moment voor al hun Bedienden Ondernemingsactiviteit Bouw in de betrokken Technische Bedrijfseenheid voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn"},{"id":"e36","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fa19c87496731ddf5a20fa86","quote":"in zoverre en voor zolang de ondernemingspensioenstelsels van de betrokken Werkgevers te allen tijde gelijkwaardig zijn"},{"id":"e37","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-53df2c7a5c3642992b1c948f","quote":"moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest"},{"id":"e38","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-53df2c7a5c3642992b1c948f","quote":"maar uiterlijk op 15 september 2025 geen (geldig) verzoek tot verdere uitsluiting (met verklaring van de Werkgever en actuarieel attest) hebben ingediend bij de Inrichter, zijn vanaf 1 januari 2026 niet langer uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw."},{"id":"e39","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging"}],"actor":{"text":"Employers and white-collar employees in construction business activity ('Bedienden Ondernemingsactiviteit Bouw') under the auxiliary joint committee for white-collar workers (PC 200) within the scope of the sector pension agreement of 13 March 2025 (192922/CO/200).","evidenceIds":["e1","e2"]},"action":{"text":"From 1 January 2026 the employer owes, for each active member of the sector pension scheme, a global employer contribution of 2.23% of the reference salary, collected by RSZ under art. 7 of the Act of 7 January 1958 on subsistence funds.","evidenceIds":["e3","e4","e9","e10","e27"]},"conditions":[{"text":"Reference salary (art. 11 of 192922 and art. 4.28 of the pension rules, as amended by art. 2 of 195635): the gross salary subject to social security contributions declared under DmfA remuneration codes 1, 3, 4, 14 and 15, as shown in the quarterly RSZ/DmfA declaration, multiplied by 1.0368. Code 15 is the new DmfA code created after the change in the law on annual holidays for workers who fall ill during their holiday and on holiday pay for carried-over days.","evidenceIds":["e11","e12","e13","e14","e15","e31","e32","e33"]}],"exceptions":[{"text":"Exclusion (art. 10 § 1 of 192922): employers that, by 1 January 2023 at the latest, already provided for all their construction-activity white-collar employees in the technical business unit concerned one or more company-level supplementary pension schemes at least equivalent to the sector scheme are excluded from its scope, under the rules of annex 2; employers founded, or first falling within the scheme because of changed circumstances, on or after 1 January 2023 may also be excluded if they prove such an equivalent scheme at that time. The exclusion lasts only as long as the company scheme stays equivalent and the annex 2 conditions are met.","evidenceIds":["e34","e35","e36"]},{"text":"An earlier exclusion does not continue by itself in 2026 (annex 2, art. 4 § 1): the employer had to send the organiser of the scheme its declaration and an actuarial certificate by registered letter by 15 September 2025; excluded employers without a valid request by that date have fallen under the sector scheme since 1 January 2026. Employers founded or first falling within the scheme on or after 1 January 2023 must send the documents within 6 months of the founding or change (annex 2, art. 4 § 2).","evidenceIds":["e37","e38","e39"]}],"timing":[{"text":"Agreement 192922 in force 1 January 2026 for an indefinite period (art. 12 § 1); it replaces the agreements of 8 December 2022 (177842/CO/200) and 14 September 2023 (182603/CO/200). Amending agreement 195635 in force 1 January 2026 for an indefinite period (art. 3 § 1).","evidenceIds":["e16","e17","e18"]},{"text":"From 1 January 2027 the agreement of 8 October 2026 (202739/CO/200) replaces 192922 (its art. 12 § 1).","evidenceIds":["e21","e22","e23"]},{"text":"Agreement 192922 generally binding by royal decree of 29 August 2025 (Official Gazette 2 October 2025), whose annex reproduces it (registered 7 April 2025) with its annexed pension rules; amending agreement 195635 generally binding by royal decree of 1 March 2026 (Official Gazette 13 March 2026), whose annex reproduces it (registered 6 October 2025).","evidenceIds":["e24","e25","e26","e28","e29","e30"]}],"quantities":[{"text":"2.23% in total, split into 2.105% for the pension commitment (pension contribution, buffer and the 8.86% special RSZ contribution), 0.085% for the solidarity commitment and 0.04% for management costs; the multiplication by 1.0368 is implemented by raising those percentages accordingly.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Pension contribution credited to the members' individual accounts: 1.80% of the reference salary per quarter from 1 January 2026 (art. 11 § 4).","evidenceIds":["e19","e20"]}],"limitations":["Sources: deposited PC 200 agreements of 13 March 2025 (192922/CO/200, pc200-cao-2025-03-13-construction-white-collar-pension) and 11 September 2025 (195635/CO/200, pc200-cao-2025-09-11-construction-white-collar-pension); collective agreements, not legislation. Binding royal decrees, now archived and confirming FOD WASO's agreement search read 8 December 2026: 29 August 2025 (Official Gazette 2 October 2025, numac 2025005287, pc200-pension-binding-royal-decree-2025-08-29) for 192922 and 1 March 2026 (Official Gazette 13 March 2026, numac 2025203576, pc200-pension-binding-royal-decree-2026-03-01) for 195635. The Gazette annexes match the deposited texts quoted here (compared 9 December 2026; the Gazette writes 'pct.' for '%').","Art. 11 § 1 of 192922 describes the 2023-2025 financing (1.28% plus 0.02% for management costs) and the reference salary with codes 1, 3, 4 and 14; art. 2 of 195635 restates the reference salary with code 15. 192922 does not name the agreement of 20 February 2024 (186314/CO/200, see lk-54f4d192), whose code-14 rule it restates. Which payments DmfA code 15 covers is not stated beyond the reason given in art. 2 of 195635.","Applies only to 2026: the agreement of 8 October 2026 (202739/CO/200) replaces 192922 from 1 January 2027 and keeps the 2.23% until 1 January 2030 (see lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4); its binding royal decree had not been issued on 8 December 2026.","For Flie: concerns PC 200 white-collar staff of construction companies, not PC 124 manual workers. RSZ collects the contribution through the DmfA, which Flie does not produce; Flie computes no pension and at most shows these values as reference with their source.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments on one extracted line and keep extraction errors exactly as extracted. Check the original PDF visually before relying on numbers.","What the amending agreements change: the agreement of 20 February 2024 (186314, lk-54f4d192) added DmfA code 14 to the reference salary from 1 January 2024 (after the royal decree of 28 September 2023 on the offsetting of white-collar departure holiday pay); the agreement of 11 September 2025 (195635) adds code 15 from 1 January 2026 to both art. 11 of 192922 and art. 4.28 of the pension rules. Art. 4.28 (i) of the pension rules as annexed to 192922 in the Gazette (evidence e33) still lists codes 1, 3, 4 and 14 only; 195635 amends it from the same date, so the 2026 reference salary includes code 15. The multiplier 1.0368 is unchanged throughout.","The equivalence test for company schemes (annex 2 of 192922, art. 3, passages p-cccdca6b0766c20fca88d735 to p-4de35b16a1217acba2b8fd3a of pc200-pension-binding-royal-decree-2025-08-29) is not stated in this record.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5

- inputSha256: `f9ac42252739324903c9e96920c44b8c7d8c9a6e20668fb35ce931433a1a28ee`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-07c15ba6bd7cd876368ff73a (context), programme-act-2022-12-26/p-7a8ba394d30c01cd4d4566f6 (cited), programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5","kind":"obligation","title":"Each contractor and subcontractor for cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2° must ensure correct registration and real-time start/end and break registration by its people","actor":{"text":"Each contractor and each subcontractor in the cleaning/maintenance chain.","evidenceIds":["e1"]},"action":{"text":"Ensure that the article 25 data relating to its undertaking are actually and correctly registered and transmitted to the database; take measures so that its co-contractor (subcontractor) does likewise; and ensure that every natural person working on its behalf registers the start and end of activities and rest breaks.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"Registration of start, end and rest breaks must occur at the moment the activities begin and end.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out; it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","Measures under the second paragraph may be further determined by royal decree after Data Protection Authority advice. Cross-check 2026-12-08: no such decree was found in the archive; cleaning-attendance-royal-decree-2024 executes only arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph (title, passage p-dbf311161c031ea68e7eb3f6).","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passage p-6022d6527defab1c947d7bf2) says that since 1 September 2024 the IN is registered when the person starts the work and the OUT at the end of the activity, and that rest breaks must also be registered, citing programme-act-2022-12-26 title 4, chapter 1 (passage p-bf2d5860fa9e4739d2bb0668). This matches the archived chapter and settles nothing beyond it. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-7a8ba394d30c01cd4d4566f6","quote":"Elke aannemer en elke onderaannemer zorgt ervoor dat de in artikel 25"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-7a8ba394d30c01cd4d4566f6","quote":"neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank."},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-7a8ba394d30c01cd4d4566f6","quote":"het begin en het einde van zijn activiteiten op de arbeidsplaats evenals de rustpauzes registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen."},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 36. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2007-12-27-gazette p-61861b5da819039e74010f41 (context by lk-04d6f150-79c4-439e-beda-f3322143847b)

```text
§ 3. Lorsque le montant versé est entièrement ou partiellement affecté § 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend
conformément au susdit article 406, §§ 1er et 2, le receveur en avise le overeenkomstig het voornoemde artikel 406, §§ 1 en 2, geeft de
demandeur dans le délai visé au § 2 en mentionnant toutes les données ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de
relatives aux dettes apurées. » . aanvrager met vermelding van alle gegevens omtrent de aangezuiverde
schulden. » .
Section 2. — Sécurité sociale Afdeling 2. — Sociale Zekerheid
```

### royal-decree-2007-12-27-gazette p-12b6669db38da66f7694134d (cited by lk-04d6f150-79c4-439e-beda-f3322143847b)

```text
Art. 23. Les sommes retenues conformément à l’article 30bis, § 4, de Art. 23. De overeenkomstig artikel 30bis, § 4, van de in artikel 1
la loi du 27 juin 1969 précitée à l’article 1er, doivent être versées, en vermelde wet van 27 juni 1969 ingehouden sommen moeten, gelijktij-
même temps que le paiement fait à l’entrepreneur ou au sous-traitant, dig met de betaling gedaan aan de aannemer of de onderaannemer, op
à un compte courant postal spécial de l’Office national de sécurité een bijzondere postrekening van de Rijksdienst voor Sociale Zekerheid
sociale. Le bulletin de versement ou de virement doit mentionner, outre gestort worden. Op het stortings- of overschrijvingsformulier moeten,
le nom, le numéro d’entreprise et le cas échéant l’adresse de l’entrepre- naast de naam, het ondernemingsnummer en in voorkomend geval het
neur ou du sous-traitant, les mots ″Art. 30bis″, et la date, le numéro et adres van de aannemer of onderaannemer ook de woorden ″Art. 30bis″,
le montant, non compris la taxe sur la valeur ajoutée, de la facture à alsmede de datum, het nummer en het bedrag, exclusief belasting over
laquelle se rapporte le versement. de toegevoegde waarde, van de factuur worden vermeld waarop de
storting betrekking heeft.
L’attestation visée à l’article 30bis, § 4, alinéa 6, est valable pendant les Het in artikel 30bis, § 4, zesde lid, bedoelde attest is geldig gedurende
20 jours qui suivent sa délivrance par l’Office national de Sécurité twintig dagen volgend op de uitreiking ervan door de Rijksdienst voor
sociale. Sociale Zekerheid.
Simultanément au versement visé à l’alinéa premier, le commettant, Gelijktijdig met de in het eerste lid bedoelde storting bezorgt de
l’entrepreneur ou le sous-traitant fait parvenir, par lettre séparée, les opdrachtgever, de aannemer of de onderaannemer bij afzonderlijke
renseignements nécessaires à l’Office national au moyen d’un formu- brief aan de Rijksdienst de nodige inlichtingen door middel van een
laire, dûment signé et complété, qui est mis à sa disposition par l’Office door die dienst ter beschikking gesteld formulier dat hij naar behoren
national. Sans préjudice des autres renseignements qui peuvent être invult en ondertekent. Onverminderd de andere inlichtingen welke
demandés par l’Office national, il mentionne sur le formulaire le door de Rijksdienst kunnen worden gevraagd, vermeldt hij op het
numéro d’identification du travail, octroyé conformément à l’article 30 formulier het, overeenkomstig artikel 30 van dit besluit, toegekende
```

### royal-decree-2007-12-27-gazette p-1b47df2dcaa3b614d76a4cdb (context by lk-04d6f150-79c4-439e-beda-f3322143847b)

```text
du présent arrêté, le montant versé ainsi que l’entrepreneur ou le identificatienummer van het werk, het gestorte bedrag evenals welke
sous-traitant et le stade du travail auxquels se rapporte le montant. Il aannemer of onderaannemer en welk stadium van het werk dit bedrag
joint à ce formulaire une copie de la facture dont le paiement fait l’objet betreft. Bij dit formulier voegt hij een kopie van de factuur waarvan de
de la retenue. betaling het voorwerp van de inhouding uitmaakt.
Lorsque le versement est effectué par un établissement de crédit ou Wanneer de storting wordt gedaan door een kredietinstelling of een
un autre tiers, il y a lieu, en outre, de faire état du nom et de l’adresse andere derde moet bovendien melding worden gemaakt van de naam
de la personne tenue au versement et le cas échéant du numéro en het adres van de persoon die gehouden is de storting te doen en in
d’entreprise de l’entreprise de cette personne. voorkomend geval het ondernemingsnummer van diens onderneming.
L’Office national peut, le cas échéant, demander des renseignements De Rijksdienst kan desgevallend bijkomende inlichtingen of de
supplémentaires ou la production de documents dont il apparaît que voorlegging van documenten vragen waaruit moet blijken dat het
les dispositions de l’article 30bis, § 4, précité, ont été appliquées bepaalde in voormeld artikel 30bis, § 4, correct werd toegepast.
correctement.
```

### royal-decree-2007-12-27-gazette p-fc00c2c49022fdb24a8d0bef (context by lk-04d6f150-79c4-439e-beda-f3322143847b, lk-14fad8d6-f6b0-425d-8d98-6d385ca05ab1)

```text
Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs, est 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
abrogé. betreffende de maatschappelijke zekerheid der arbeiders, wordt opge-
heven.
CHAPITRE IX. — Entrée en vigueur HOOFDSTUK IX. — Inwerkingtreding
```

### royal-decree-2007-12-27-gazette p-b74ad4a3ac742c2d167ca9b0 (cited by lk-04d6f150-79c4-439e-beda-f3322143847b, lk-14fad8d6-f6b0-425d-8d98-6d385ca05ab1)

```text
Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à Art. 43. Dit besluit treedt in werking op 1 januari 2008 met
l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die
qui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend
la date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als
à l’article 9, § 1er, dernier alinéa. bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27-gazette p-7b8825f6ded670931aa1e7e7 (context by lk-04d6f150-79c4-439e-beda-f3322143847b, lk-14fad8d6-f6b0-425d-8d98-6d385ca05ab1)

```text
Art. 44. Notre Ministre qui a les Finances dans ses attributions, Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister
Notre Ministre qui a la Banque-Carrefour des Entreprises dans ses die bevoegd is voor de Kruispuntbank van Ondernemingen, Onze
attributions, Notre Ministre qui a les Affaires sociales dans ses Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd
attributions, Notre Ministre qui a les Guichets d’entreprises dans ses is voor de Ondernemingsloketten en Onze Minister die bevoegd is voor
attributions et Notre Ministre qui a l’Emploi dans ses attributions sont Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit
chargés, chacun en ce qui le concerne, de l’exécution du présent arrêté. besluit.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Vice-Premier Ministre et Ministre des Finances, De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Moniteur belge, rue de Louvain 40-42, 1000 Bruxelles. − Belgisch Staatsblad, Leuvenseweg 40-42, 1000 Brussel.
Conseiller/Adviseur : A. VAN DAMME
```

### royal-decree-2007-12-27 p-c965d1374b1549b8d5246d64 (cited by lk-04d6f150-79c4-439e-beda-f3322143847b)

```text
Art. 23.De overeenkomstig [1 de artikelen 30bis, § 4, en 30ter, § 4,]1 van de in artikel 1 vermelde wet van 27 juni
1969 ingehouden sommen moeten, gelijktijdig met de betaling gedaan aan de aannemer of de onderaannemer,
op [2 de Staatsrekening ]2van de Rijksdienst voor Sociale Zekerheid gestort worden. Op het stortings- of
overschrijvingsformulier moeten, naast de naam, het ondernemingsnummer en in voorkomend geval het adres
van de aannemer of onderaannemer ook de woorden [1 Art. 30bis of 30ter volgens het geval]1, alsmede de
datum, [1 de referentie]1 en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur worden
vermeld waarop de storting betrekking heeft.
Het in [1 de artikelen 30bis, § 4, zesde lid, en 30ter, § 4, zesde lid,]1, bedoelde attest is geldig gedurende twintig
dagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid.
[1 In voorkomend geval bezorgt de opdrachtgever, de aannemer of de onderaannemer, gelijktijdig met de in het
Pagina 5 van 9 Copyright Belgisch S taatsblad 18-02-2026
eerste lid bedoelde storting, aan de Rijksdienst alle nodige inlichtingen voor de aanrekening van die storting, en
dit onverminderd de inlichtingen waarover de Rijksdienst moet kunnen beschikken om de betalingen van
inhoudingen toe te wijzen.]1
Wanneer de storting wordt gedaan door een kredietinstelling of een andere derde moet bovendien melding
worden gemaakt van de naam en het adres van de persoon die gehouden is de storting te doen en in
voorkomend geval het ondernemingsnummer van diens onderneming.
De Rijksdienst kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit
moet blijken dat het bepaalde in [1 de voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 correct werd toegepast.
----------
```

### royal-decree-2007-12-27 p-043dc82d3e2cb88de31fdf2c (cited by lk-04d6f150-79c4-439e-beda-f3322143847b)

```text
(1)<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 3, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2007-12-27 p-a54ee50b6b3feac572865b74 (context by lk-04d6f150-79c4-439e-beda-f3322143847b)

```text
Art. 24.De Rijksdienst voor Sociale Zekerheid rekent het bedrag aan van de gestorte inhouding, bedoeld in[1 de
voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 op basis van de inlichtingen verstrekt door de opdrachtgever,
aannemer of onderaannemer overeenkomstig artikel 23. Die aanrekening geschiedt op de schulden tot en met
het kwartaal dat voorafgaat aan dat waarin de bedragen worden gestort.
De aanrekening bedoeld bij het eerste lid wordt, binnen de tien werkdagen volgend op de ontvangst door de
Rijksdienst [1 van de inlichtingen bedoeld bij artikel 23, derde lid]1, uitgevoerd en aan de betrokken aannemer of
onderaannemer medegedeeld.
De aanrekening aan iedere aannemer of onderaannemer wordt geboekt op de datum waarop [2 de
Staatsrekening]2 van de Rijksdienst gecrediteerd is.
----------
(1)<KB 2013-07-17/22, art. 5, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 4, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2007-12-27 p-39545a52db508118056192e9 (context by lk-04d6f150-79c4-439e-beda-f3322143847b)

```text
§ 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend overeenkomstig het voornoemde artikel
406, §§ 1 en 2, geeft de ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de aanvrager met
vermelding van alle gegevens omtrent de aangezuiverde schulden. ".
Afdeling 2. - Sociale Zekerheid.
```

### royal-decree-2007-12-27-gazette p-c27f516f8ba061fe80fedcee (context by lk-14fad8d6-f6b0-425d-8d98-6d385ca05ab1)

```text
Art. 27. L’article 210, AR/CIR 92, remplacé par l’arrêté royal du Art. 27. Artikel 210, KB/WIB 92, vervangen door het koninklijk
26 décembre 1998, est remplacé comme suit : besluit van 26 december 1998, wordt vervangen als volgt :
« Art. 210. Lorsque le versement imposé par l’article 403 du même « Art. 210. Wanneer de in artikel 403, van hetzelfde Wetboek
Code n’a pas été effectué, l’amende visée à l’article 404 dudit Code, opgelegde storting niet is verricht, wordt de in artikel 404 van dat
est réduite, pour trois infractions au maximum, au huitième, au quart Wetboek bedoelde administratieve boete, voor ten hoogste drie over-
ou à la moitié de l’amende selon qu’il s’agit respectivement d’une tredingen, verminderd tot een achtste, een vierde of de helft van die
première, d’une deuxième ou d’une troisième infraction à condition boete naargelang het respectievelijk een eerste, een tweede of een derde
que celui qui n’a pas effectué le versement ait conclu un contrat avec un overtreding betreft, op voorwaarde dat de degene die de storting niet
entrepreneur qui, au moment de la conclusion du contrat, n’avait pas heeft verricht, een overeenkomst had afgesloten met een aannemer die
de dettes fiscales, et qu’au moment de la constatation de l’infraction, op het ogenblik van het afsluiten ervan geen fiscale schulden had, en
cet entrepreneur : dat die aannemer op het ogenblik van de vaststelling van de
overtreding :
1° soit, n’avait plus de dettes fiscales; 1° ofwel, geen fiscale schulden meer heeft;
66288 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
2° soit, ait encore des dettes fiscales et que celui qui n’a pas effectué 2° ofwel, nog steeds fiscale schulden heeft en degene die de storting
le versement, ait effectué celui-ci à la demande de l’administration dans niet heeft verricht, op verzoek van de administratie alsnog de vereiste
le délai fixé par elle, et que la preuve de ce versement soit produite. » storting heeft uitgevoerd binnen de door haar opgelegde termijn en het
. bewijs van storting wordt overgelegd. » .
Section 2. — Sécurité sociale Afdeling 2. — Sociale Zekerheid
```

### royal-decree-2007-12-27-gazette p-4c965ae89185548123f35deb (cited by lk-14fad8d6-f6b0-425d-8d98-6d385ca05ab1)

```text
Art. 28. L’Office national de Sécurité sociale peut accorder dispense Art. 28. De Rijksdienst voor Sociale Zekerheid kan gehele vrijstel-
totale de la majoration, qui vient s’ajouter à la retenue encore à verser, ling verlenen van de bijslag die komt bovenop de alsnog te betalen
prévue par l’article 30bis, § 5, de la loi du 27 juin 1969 précitée, lorsque inhouding, bepaald in artikel 30bis, § 5, van vermelde wet van
l’entrepreneur ou les sous-traitants ne sont pas débiteurs de cotisations 27 juni 1969, wanneer de aannemer en de onderaannemers geen
de sécurité sociale. schuldenaar zijn van bijdragen voor sociale zekerheid.
Dispense de 50 p.c. de ladite majoration peut être accordée lorsque le Vrijstelling van 50 pct. van deze opslag kan worden verleend
non-paiement est la conséquence de circonstances exceptionnelles. wanneer de niet-betaling het gevolg is van uitzonderlijke omstandig-
heden.
```

### royal-decree-2007-12-27-gazette p-7092b0b16fc1422e3b900667 (context by lk-14fad8d6-f6b0-425d-8d98-6d385ca05ab1)

```text
Art. 29. L’Office national de Sécurité sociale peut exonérer l’entre- Art. 29. De Rijksdienst voor Sociale Zekerheid kan de aannemer of
preneur ou celui qui y est assimilé et les sous-traitants du paiement des diegene die met hem wordt gelijkgesteld en de onderaannemers
sommes appliquées en vertu de l’article 30bis, § 8, de la loi du vrijstellen van betaling van de sommen die krachtens artikel 30bis, § 8,
27 juin 1969 précitée à l’article 1er, lorsqu’ils établissent qu’ils ont été van de in artikel 1 vermelde wet van 27 juni 1969, worden toegepast,
dans l’impossibilité de remplir leurs obligations dans les délais en wanneer zij aantonen dat zij in de onmogelijkheid verkeerden hun
raison d’un cas de force majeure dûment justifié. verplichtingen binnen een redelijke termijn na te komen ingevolge een
geval van verantwoorde overmacht.
L’exonération peut également être accordée lorsqu’il s’agit d’une De vrijstelling kan ook worden toegekend wanneer het gaat om een
première infraction à cette disposition dans le chef du contrevenant et eerste overtreding op die bepalingen ten name van de overtreders en
pour autant qu’en rapport avec les travaux non renseignés conformé- voor zover geen enkele inbreuk op de wetgeving inzake sociale
ment au prescrit de l’article 30bis, § 7, de la loi précitée, aucune zekerheid of inzake werkloosheid of op de sociale wetgeving werd
infraction à la législation de la sécurité sociale ou du chômage ou à la vastgesteld die verband houdt met de werken die niet overeenkomstig
législation sociale n’a été constatée. artikel 30bis, § 7, van de genoemde wet werden gemeld.
La somme appliquée en vertu de l’article 30bis, § 8, de ladite loi, peut De krachtens artikel 30bis, § 8, van die wet toegepaste som kan tot
être diminuée de 50 p.c. lorsque le non-respect de l’obligation de 50 pct. worden verminderd wanneer de niet-naleving van de verplich-
l’entrepreneur ou celui qui y est assimilé et du sous-traitant qui a fait ting van de aannemer of diegene die met hem wordt gelijkgesteld en de
appel à un autre sous-traitant peut être considéré comme exceptionnel onderaannemer die een beroep heeft gedaan op een andere onderaan-
et qu’ils se sont conformés aux obligations prescrites par la loi du nemer als uitzonderlijk kan worden beschouwd en voor zover ze de
27 juin 1969 et ses arrêtés d’exécution, ainsi qu’aux obligations verplichtingen naleven die zijn voorgeschreven door de wet van
prescrites par l’arrêté royal du 5 novembre 2002 instaurant une 27 juni 1969 en de desbetreffende uitvoeringsbesluiten, alsook de
```

### royal-decree-2007-12-27 p-ffbb68dc8202299e1a1a0c14 (context by lk-14fad8d6-f6b0-425d-8d98-6d385ca05ab1)

```text
artikel 404 van dat Wetboek bedoelde administratieve boete, voor ten hoogste drie overtredingen, verminderd
Pagina 6 van 9 Copyright Belgisch S taatsblad 18-02-2026
tot een achtste, een vierde of de helft van die boete naargelang het respectievelijk een eerste, een tweede of een
derde overtreding betreft, op voorwaarde dat de degene die de storting niet heeft verricht, een overeenkomst
had afgesloten met een aannemer die op het ogenblik van het afsluiten ervan geen fiscale schulden had, en dat
die aannemer op het ogenblik van de vaststelling van de overtreding :
1° ofwel, geen fiscale schulden meer heeft;
2° ofwel, nog steeds fiscale schulden heeft en degene die de storting niet heeft verricht, op verzoek van de
administratie alsnog de vereiste storting heeft uitgevoerd binnen de door haar opgelegde termijn en het bewijs
van storting wordt overgelegd. ".
Afdeling 2. - Sociale Zekerheid.
```

### royal-decree-2007-12-27 p-50922e6c6af405d324353960 (cited by lk-14fad8d6-f6b0-425d-8d98-6d385ca05ab1)

```text
Art. 28.
<Opgeheven bij W 2022-02-28/04, art. 22, 011; Inwerkingtreding : 12-11-2020>
```

### royal-decree-2007-12-27 p-6f180d02a8a4d740c76cd78a (context by lk-14fad8d6-f6b0-425d-8d98-6d385ca05ab1)

```text
Art. 29.De Rijksdienst voor Sociale Zekerheid kan de aannemer of diegene die met hem wordt gelijkgesteld en
de onderaannemers vrijstellen van betaling van de sommen die krachtens [1 de artikelen 30bis, § 8, en 30ter, §
8,]1 van de in artikel 1 vermelde wet van 27 juni 1969, worden toegepast, wanneer zij aantonen dat zij in de
onmogelijkheid verkeerden hun verplichtingen binnen een redelijke termijn na te komen ingevolge een geval van
verantwoorde overmacht.
De vrijstelling kan ook worden toegekend wanneer het gaat om een eerste overtreding op die bepalingen ten
name van de overtreders en voor zover geen enkele inbreuk op de wetgeving inzake sociale zekerheid of inzake
werkloosheid of op de sociale wetgeving werd vastgesteld die verband houdt met de werken die niet
overeenkomstig [1 de artikelen 30bis, § 7, en 30ter, § 7,]1 van de genoemde wet werden gemeld.
De krachtens [1 de artikelen 30bis, § 8, en 30ter, § 8, ]1 van die wet toegepaste som kan tot 50 pct. worden
verminderd wanneer de niet-naleving van de verplichting van de aannemer of diegene die met hem wordt
gelijkgesteld en de onderaannemer die een beroep heeft gedaan op een andere onderaannemer als uitzonderlijk
kan worden beschouwd en voor zover ze de verplichtingen naleven die zijn voorgeschreven door de wet van 27
juni 1969 en de desbetreffende uitvoeringsbesluiten, alsook de verplichtingen voorgeschreven door het koninklijk
besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van
```

### pc124-wage-scales-cao-binding-2015-04-10 p-5872aa79f2686d24bb20b939 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 5. De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigden met het gemiddelde van de viermaandelijkse indexcijfer van juli en augustus, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met het feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK IV. - Verschillende modaliteiten
```

### pc124-wage-scales-cao-binding-2015-04-10 p-e2b8c5b88e47eeee9a034075 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 6. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal vóór het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK V. - Vaststelling van de lonen
```

### pc124-wage-scales-cao-binding-2015-04-10 p-00407e8b060a8b7ea89297ad (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 7. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiders-categorieën);
b) de leeftijd van de jonge arbeiders (zie artikel 9).
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-wage-scales-cao-binding-2015-04-10 p-d5eba4aea34d80da9eaa7685 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2015-04-10 p-efd654be7d561dbf05b1eae7 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-39ac4e92aa0e38a268a17fbc (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Sectorale loonschalen
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### programme-act-2006-12-27 p-7108203ffceec1c9d0494415 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 337.
<Opgeheven bij W 2012-08-25/07, art. 16, 015; Inwerkingtreding : 21-09-2012>
Hoofdstuk V/1. [1 Vermoeden betreffende de aard van de arbeidsrelatie.]1
----------
(1)<Ingevoegd bij W 2012-08-25/07, art. 8, 015; Inwerkingtreding : 21-09-2012>
```

### programme-act-2006-12-27 p-36b798a508a2a69aa05bf051 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 337/1.[1 � 1. Dit hoofdstuk is van toepassing op de arbeidsrelaties die bestaan in het raam van :
1� de uitoefening van de werkzaamheden die zijn vermeld in artikel 20, � 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
2� de uitoefening van de activiteit die erin bestaat om voor rekening van derden alle soorten bewakings- en/of toezichtsdiensten uit te oefenen;
3� het vervoer van goederen en of personen voor rekening van derden, met uitzondering van de ambulancediensten en het vervoer van personen met een handicap;
4� De activiteiten die vallen onder het toepassingsgebied van het paritair comit� voor de schoonmaak, die nog niet beoogd worden in 1�.
� 2. De in de eerste paragraaf bepaalde lijst kan door de Koning worden uitgebreid, nadat het advies werd ingewonnen van :
1) het Directiecomit� van het Federaal aansturingsbureau van de sociale inlichtingen en opsporingsdienst zoals bepaald in artikel 6 van het Sociaal Strafwetboek,
2) de bevoegde paritaire comit�s of subcomit�s. Dit advies wordt gegeven door de Nationale Arbeidsraad wanneer verschillende paritaire comit�s bevoegd zijn. Bij ontstentenis van bevoegd of werkend paritair comit� of subcomit� wordt dit advies gegeven door de Nationale Arbeidsraad,
3) de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld.
Deze drie organen verstrekken hun adviezen binnen vier maanden nadat het verzoek werd gedaan door de Minister bevoegd voor Werk, de Minister bevoegd voor Sociale Zaken of de Minister bevoegd voor [2 het sociaal statuut der zelfstandigen]2.
Indien binnen de gestelde termijn geen eensluidend eenparig advies werd verstrekt, kan de Koning de betrokken sector(en), beroep(en), categorie(�n) van beroepen of beroepsactiviteit(en), slechts bij een besluit vastgesteld na overleg in de Ministerraad onder de toepassing van dit hoofdstuk brengen.
De in het tweede lid bedoelde ministers kunnen de in het eerste lid vermelde organen hetzij op hun eigen initiatief hetzij op vraag van het bevoegde paritaire comit� of subcomit�, de Nationale Arbeidsraad, de Hoge Raad voor de Zelfstandigen en de K.M.O.of van de organisaties die erin vertegenwoordigd zijn, verzoeken hun adviezen te verstrekken.
Indien de bevoegde ministers gelijktijdig meerdere verzoeken ontvangen om een advies te vragen aan de in het eerste lid vermelde organen, bepalen ze een kalender voor de indiening van de desbetreffende adviesaanvragen.
� 3. Dit hoofdstuk is niet van toepassing op de familiale arbeidsrelaties.
Wordt begrepen onder familiale arbeidsrelaties :
a) de arbeidsrelaties tussen bloedverwanten en aanverwanten tot de derde graad en tussen wettelijk samenwonenden zoals bedoeld in de wet van 23 november 1998 tot invoering van de wettelijke samenwoning;
b) de arbeidsrelaties tussen een vennootschap en een natuurlijk persoon, waarbij de natuurlijk persoon een bloedverwant of aanverwant is tot de derde graad van, of wettelijk samenwoont met, hetzij degene die alleen hetzij zij die samen, meer dan 50 procent van de aandelen bezitten van de bedoelde vennootschap.]1
----------
(1)<Ingevoegd bij W 2012-08-25/07, art. 9, 015; Inwerkingtreding : 21-09-2012>
(2)<W 2019-05-07/07, art. 35, 036; Inwerkingtreding : 01-04-2019>
```

### programme-act-2006-12-27 p-f5ea0ab9f4a550c0ddaf3a60 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 337/2. [1 � 1. De in artikel 337/1 bedoelde arbeidsrelaties, worden weerlegbaar vermoed een arbeidsovereenkomst te zijn wanneer uit de analyse van de arbeidsrelatie blijkt dat meer dan de helft van de hiernavolgende criteria zijn vervuld :
a) ontstentenis van enig financieel of economisch risico in hoofde van diegene die de werkzaamheden uitvoert, zoals dit onder meer het geval is :
- bij ontstentenis van een persoonlijke en substanti�le investering in de onderneming met eigen middelen, of,
- bij ontstentenis van een persoonlijke en substanti�le deelname in de winsten en de verliezen van de onderneming;
b) ontstentenis van verantwoordelijkheid en beslissingsmacht aangaande de financi�le middelen van de onderneming in hoofde van diegene die de werkzaamheden uitvoert;
c) ontstentenis van beslissingsmacht over het aankoopbeleid van de onderneming in hoofde van diegene die de werkzaamheden uitvoert;
d) ontstentenis van beslissingsmacht over het prijsbeleid van de onderneming in hoofde van diegene die de werkzaamheden uitvoert, behoudens wanneer de prijzen wettelijk zijn vastgelegd;
e) de ontstentenis van resultaatsverbintenis betreffende de overeengekomen arbeid;
f) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de prestaties geleverd door diegene die de werkzaamheden uitvoert;
g) het zelf geen werkgever zijn van persoonlijk en vrij aangeworven personeel of het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan te werven of zich te laten vervangen;
h) het zich niet voordoen als een onderneming ten overstaan van andere personen of hoofdzakelijk of gewoonlijk voor ��n medecontractant werken;
i) in ruimtes werken waarvan men niet de eigenaar of de huurder is of werken met materiaal dat ter beschikking wordt gesteld, gefinancierd of gewaarborgd door de medecontractant.
� 2. Wanneer blijkt dat meer dan de helft van de criteria, vermeld in de eerste paragraaf niet zijn vervuld, wordt de arbeidsrelatie, weerlegbaar vermoed een zelfstandigenovereenkomst te zijn.
Dit vermoeden kan worden weerlegd door alle middelen van recht, onder andere op basis van de in deze wet bepaalde algemene criteria.
� 3. De Koning kan volgens dezelfde procedure als deze bepaald in artikel 335, specifieke criteria bepalen die eigen zijn aan ��n of meerdere sectoren, ��n of meerdere beroepen of ��n meerdere categorie�n van beroepenof ��n of meerdere beroepsactiviteiten die Hij bepaalt, en die de in de eerste paragraaf bepaalde criteria vervangen of aanvullen.
Deze criteria dienen elementen te bevatten die verband houden met een socio-economische afhankelijkheid of juridische ondergeschiktheid.]1
----------
(1)<Ingevoegd bij W 2012-08-25/07, art. 10, 015; Inwerkingtreding : 21-09-2012>
HOOFDSTUK V/2. [1 - Vermoeden betreffende de aard van de arbeidsrelatie voor de digitale platformen die opdrachten geven.]1
----------
```

### programme-act-2006-12-27 p-99ed02cb476a0226e91e353f (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
(1)<Ingevoegd bij W 2022-10-03/06, art. 14, 044; Inwerkingtreding : 01-01-2023>
```

### programme-act-2006-12-27 p-71c9f12b0696dcd733a5e372 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 342/1. [1 Het hoofdstuk V/II zal het voorwerp uitmaken van een tussentijdse evaluatie een jaar na diens inwerkingtreding en een definitieve evaluatie twee jaar na diens inwerkingtreding.
Deze evaluaties zullen worden uitgevoerd door de Nationale Arbeidsraad, het Algemeen beheerscomit� voor het sociaal statuut der zelfstandigen en de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Ondernemingen, in overleg met de Federale Overheidsdienst Werk, Arbeid en Sociaal overleg, de Rijsdienst voor Sociale Zekerheid, het Rijksinstituut voor de sociale verzekering der zelfstandigen, de Federale Overheidsdienst Sociale Zekerheid en de Sociale inlichtingen- en opsporingsdienst.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 17, 044; Inwerkingtreding : 01-01-2023>
HOOFDSTUK VIII. - Inwerkingtreding.
```

### programme-act-2006-12-27 p-9eb04eef86ec9d283eeb5a83 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 343.Deze titel treedt in werking op de eerste dag van de maand na de maand waarin zij in het Belgisch Staatsblad is verschenen, [2 met uitzondering van de artikelen 329, 337/2 � 1 en 2, 338, 339, 341 die in werking treden op 1 januari 2013]2.
[2 De Koning kan voor de artikelen 329, 337/2 �� 1 en 2, 338, 339, 341 een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.]2
----------
(1)<W 2011-07-04/03, art. 23, 012; Inwerkingtreding : 01-01-2010>
(2)<W 2012-08-25/07, art. 15, 015; Inwerkingtreding : 01-01-2012>
TITEL XIV. - Diverse bepalingen.
HOOFDSTUK I. - Landsverdediging.
```

### programme-act-2006-12-27 p-dd0f8836e7f8069299c1bf02 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 344. Voor de militairen die krachtens de wet van 16 juli 2005 houdende de overplaatsing van sommige militairen naar een openbare werkgever, overgeplaatst worden, enerzijds naar het administratief en logistiek kader van de politiediensten en, anderzijds, naar de Federale Overheidsdienst Financi�n in het kader van de strijd tegen de namaak, neemt het Ministerie van Landsverdediging, tussen het ogenblik van de overplaatsing en het einde van de maand tijdens welke de militair de volle leeftijd van 56 jaar bereikt, ��n derde van de aan de militair verschuldigde wedde ten laste, zoals vastgesteld op het ogenblik van de overplaatsing en die vervolgens geen andere wijzigingen ondergaat dan degene die voortvloeien uit de toepassing van de koppeling aan de mobiliteitsregeling toepasselijk op de wedden van het personeel der federale overheidsdiensten.
HOOFDSTUK II. - Oprichting van een Fonds betreffende de organisatie van het verkeer van uitzonderlijk vervoer.
```

### labour-relations-commission-annual-report-2023 p-f41d707a3b87d586a891fcb6 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Artikel 1. §1. Voor de toepassing van dit besluit moet worden verstaan onder:
1. “de wet“: de programmawet (I) van 27 december 2006;
2. “de onderneming“: de onderneming die de werken uitvoert of de onderneming die de werken uitvoert
en waarin de persoon die de werken uitvoert aandelen bezit.
```

### labour-relations-commission-annual-report-2023 p-37d321e1b3a0b0cca9f045b3 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
§2. Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op één van de activiteiten
opgesomd in artikel 20, §2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook
binnen het toepassingsgebied van één van de volgende bepalingen vallen:
1. artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming
en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
2. artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming
en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal
leden ervan;
3. artikel 1, §1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de
benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal
leden ervan;
4. artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de
benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-,
machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
```

### labour-relations-commission-annual-report-2023 p-06af2bb9e340670d7f591f89 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Artikel 2. De criteria bedoeld in artikel 337/2, §1, van de wet worden vervangen als volgt:
a) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van enig financieel of economisch
risico,zoals dit onder meer het geval is:
1. bij ontstentenis van een persoonlijke en substantiële investering in de onderneming met eigen
middelen, of,
2. bij ontstentenis van een persoonlijke en substantiële deelname in de winsten en de verliezen van
de onderneming, of,
3. bij ontstentenis van persoonlijke aansprakelijkheid, die geen betrekking heeft op bedrog, een zware
fout of een lichte gewoonlijke fout, in voorkomend geval met name beoordeeld in functie van het
bestek of van iedere andere verbintenis ten aanzien de gerealiseerde werken;
b) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van verantwoordelijkheid en
beslissingsmacht aangaande de financiële middelen van de onderneming, zoals dit onder meer het geval
is inzake de uitgaven, ontvangsten, investeringen of aanwending van de al dan niet eigen middelen van
de onderneming;
c) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van beslissingsmacht over het
aankoop en prijsbeleid van de onderneming of van vrijheid in het identificeren van mogelijke klanten, het
onderhandelen of het afsluiten van contracten;
d) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de
prestaties;
geleverd door diegene die de werkzaamheden uitvoert. Voor de toepassing van dit criterium mag geen
```

### labour-relations-commission-annual-report-2023 p-71e905d61bbc49066f9a951c (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
rekening gehouden worden met vaste voorschotten om materiaal en grondstoffen aan te kopen;
e) het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan
te werven of zich te laten vervangen;
45
JAARVERSLAG 2023 De Administratieve Commissie ter regeling van de arbeidsrelatie
f) het zich niet voordoen als een onderneming ten overstaan van andere personen of van zijn medecontractant,
zoals met name het geval is wanneer geen gebruik wordt gemaakt van bepaalde zichtbare elementen die
kenmerkend zijn voor de onderneming, zoals logo’s, belettering op voertuigen, uithangborden of publicitaire
slogans;
g) werken hoofdzakelijk of gewoonlijk voor één medecontractant;
h) werken in ruimtes die zich buiten de werf bevinden of met materiaal waarvan men geen eigenaar of
huurder is, zoals met name het geval is wanneer gewerkt wordt in ruimtes die aangewend worden als opslag-
of werkplaats, of met voertuigen, materieel of gereedschap waarvan de uitvoerder van de werken geen
eigenaar is, die hij niet heeft geleased of die hem door de medecontractant werden ter beschikking gesteld;
i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant of van de
onderneming waarin de uitvoerder van de werken de hoedanigheid van werkende vennoot heeft.
```

### construction-labour-relations-royal-decree-2013-06-07 p-7703eab45d89716f788bdc62 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Artikel 1. § 1. Voor de toepassing van dit besluit moet worden verstaan onder :
1° « de wet » : de programmawet (I) van 27 december 2006;
2° « de onderneming » : de onderneming die de werken uitvoert of de onderneming die de werken uitvoert en waarin de persoon die de werken uitvoert aandelen bezit.
```

### construction-labour-relations-royal-decree-2013-06-07 p-fda8de635dd50658c7f425a3 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
§ 2. Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op één van de activiteiten opgesomd in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van één van de volgende bepalingen vallen :
1° artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
2° artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
3° artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan;
4° artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
```

### construction-labour-relations-royal-decree-2013-06-07 p-46bc135223c6fec54420a15c (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 2. De criteria bedoeld in artikel 337/2, § 1, van de wet worden vervangen als volgt :
a) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van enig financieel of economisch risico, zoals dit onder meer het geval is :
1° bij ontstentenis van een persoonlijke en substantiële investering in de onderneming met eigen middelen, of,
2° bij ontstentenis van een persoonlijke en substantiële deelname in de winsten en de verliezen van de onderneming, of,
3° bij ontstentenis van persoonlijke aansprakelijkheid, die geen betrekking heeft op bedrog, een zware fout of een lichte gewoonlijke fout, in voorkomend geval met name beoordeeld in functie van het bestek of van iedere andere verbintenis ten aanzien de gerealiseerde werken;
b) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van verantwoordelijkheid en beslissingsmacht aangaande de financiële middelen van de onderneming, zoals dit onder meer het geval is inzake de uitgaven, ontvangsten, investeringen of aanwending van de al dan niet eigen middelen van de onderneming;
c) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van beslissingsmacht over het aankoop- en prijsbeleid van de onderneming of van vrijheid in het identificeren van mogelijke klanten, het onderhandelen of het afsluiten van contracten;
d) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de prestaties geleverd door diegene die de werkzaamheden uitvoert. Voor de toepassing van dit criterium mag geen rekening gehouden worden met vaste voorschotten om materiaal en grondstoffen aan te kopen;
e) het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan te werven of zich te laten vervangen;
f) het zich niet voordoen als een onderneming ten overstaan van andere personen of van zijn medecontractant, zoals met name het geval is wanneer geen gebruik wordt gemaakt van bepaalde zichtbare elementen die kenmerkend zijn voor de onderneming, zoals logo's, belettering op voertuigen, uithangborden of publicitaire slogans;
g) werken hoofdzakelijk of gewoonlijk voor één medecontractant;
h) werken in ruimtes die zich buiten de werf bevinden of met materiaal waarvan men geen eigenaar of huurder is, zoals met name het geval is wanneer gewerkt wordt in ruimtes die aangewend worden als opslag- of werkplaats, of met voertuigen, materieel of gereedschap waarvan de uitvoerder van de werken geen eigenaar is, die hij niet heeft geleased of die hem door de medecontractant werden ter beschikking gesteld;
i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant of van de onderneming waarin de uitvoerder van de werken de hoedanigheid van werkende vennoot heeft.
```

### construction-labour-relations-royal-decree-2013-06-07 p-dc00b2de2b37863536feddda (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 3. De Eerste Minister, de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Zelfstandigen en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 juni 2013.
ALBERT
Van Koningswege :
De Eerste Minister,
E. DI RUPO
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Zelfstandigen,
Mevr. S. LARUELLE
De Minister van Werk,
Mevr. M. DE CONINCK
De Staatssecretaris voor de Bestrijding van sociale en fiscale fraude,
J. CROMBEZ
_______
Nota
(1) Verwijzingen naar het Belgisch Staatsblad :
Wet van 27 december 2006, Belgisch Staatsblad van 28 december 2006.
Wet van 25 augustus 2012, Belgisch Staatsblad van 11 september 2012.
```

### joint-committees-royal-decree-1978-07-05 p-99f071de0f1f3e4e2a77b531 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Tekst
```

### joint-committees-royal-decree-1978-07-05 p-c4853f5050fa1c3503282af3 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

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

### joint-committees-royal-decree-1978-07-05 p-ab82b7d3c741c795ad0fdce5 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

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

### joint-subcommittees-royal-decree-1985-03-13 p-bb3918a86ed5971323250df1 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Tekst
```

### joint-subcommittees-royal-decree-1985-03-13 p-9972530511d59e4ff1b0966e (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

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

### joint-subcommittees-royal-decree-1985-03-13 p-8965a4b8e62645e9a98440ca (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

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

### joint-committee-royal-decree-1973-05-18 p-a74c224de0380077f9dbcac7 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Tekst
```

### joint-committee-royal-decree-1973-05-18 p-44b867ececa1090eb17ca268 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Artikel 1.<KB 1987-03-11/30, art. 1, 003; Inwerkingtreding : 29-03-1987> Er wordt een paritair comité opgericht "Paritair Comité voor de stoffering en de houtbewerking" genaamd, [1 bevoegd voor de werknemers in het algemeen en de werkgevers uit volgende bedrijfstakken of ondernemingen]1 :
1° het vervaardigen en afwerken van meubelen en van hun versiering, ongeacht de aangewende techniek, metalen meubelen uitgezonderd;
onder "meubelen" wordt verstaan elk voorwerp dat of elke toerusting die deel uitmaakt van een woning of van om het even welk ander gebouw, ondermeer :
a) zetels,
b) kinder-, tuin-, school-, strand-, kampeer-, laboratorium-, kliniek-, kerk-, keuken-, kantoor-, radio- en T.V.-meubelen,
c) isothermische meubelen,
d) hakborden en meubelen voor slagerijen,
e) toonbanken,
f) piano's, orgels, harmoniums en andere houten muziekinstrumenten,
2° het ineenzetten en het afwerken van matrassen uit rubber of uit soortgelijke vervangingsstoffen wanneer deze activiteiten verricht worden in ondernemingen waar meubelen vervaardigd worden;
3° het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen en met dien verstande dat de arbeidsvoorwaarden, geldig voor de ondernemingen die tot het ressort van het Paritair Comité voor het bouwbedrijf behoren, van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;
(4° het vervaardigen van panelen en parkettegels, het vervaardigen van triplex, multiplex en strookhout en het vervaardigen van panelen uit veredeld hout;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
5° het vervaardigen van lijkkisten;
(6° het verhuren en/of het plaatsen van alle materieel, met uitzondering van geluids-, beeld-, signalisatie- en belichtingsinstallaties, voor het inrichten van beurzen, tentoonstellingen, feestelijkheden;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
(7° het vervaardigen, ongeacht de aangewende techniek, het verhuren en/of het plaatsen van stands, toneel-, feest- of televisiedecors, tribunes;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
8° de kistenmakerijen, de klompenmakerijen, de kuiperijen, het vaatwerk en de wagenmakerijen;
9° de mandenmakerijen, met inbegrip van elke vervaardiging uit teenwilg, rotan, riet of uit enig andere vervangingsstof;
10° het vervaardigen van brandhout;
11° het vervaardigen van voorwerpen uit kurk of uit kurkagglomeraat;
12° het vervaardigen van, de handel in en het plaatsen van lijsten en van lijstwerk;
```

### joint-committee-royal-decree-1973-05-18 p-6053895cd1aba1a1757b0c7a (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
13° het vervaardigen van borstels en van penselen, met inbegrip van het bereiden van de vezels en van het haar;
14° het vervaardigen van sportartikelen, met inbegrip van duivensportartikelen, van turn- en visgereedschap, uit hout, rotan of uit enig andere vervangingsstof;
(15° de groot- en/of kleinhandel, met inbegrip van de in- en uitvoer, in niet-metalen meubelen, met of zonder verdere afwerking, levering, plaatsing, onderhoud, herstelling en voor zover de onderneming niet ressorteert onder het Paritair Comité voor de grote kleinhandelszaken of het Paritair Comité voor de warenhuizen.) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
16° het vervaardigen van speelgoed en van kinderwagens tenzij het geraamte hiervan uit metaal, plastiek of uit enig andere vervangingsstof is vervaardigd en de bewerking of de montage van voormelde voorwerpen een techniek of een vakkennis vereisen eigen aan de metaal-, machine- en electrische bouw;
17° de houtdraaierijen, ondermeer het vervaardigen van :
a) hakken en schoenleesten uit hout of uit vervangingsstoffen,
b) onderdelen uit hout of uit vervangingsstoffen voor de textielnijverheid,
c) houten pijpen,
d) ladders,
e) kapstokken,
f) houten modellen,
g) riemschijven,
h) andere kleine voorwerpen uit hout, houtmeel of uit enig andere vervangingsstof wanneer de bewerking hiervan een techniek of een vakkennis vereist eigen aan de houtbewerking,
18° het vervaardigen van stoppen, met uitzondering van deze in metaal of in plastiek;
19° het opslaan van meubelen, op voorwaarde dat die activiteit in ondergeschikte orde niet tot een vervoersactiviteit behoort (en deze activiteit een onlosmakelijk onderdeel vormt van een productie- of handelsactiviteit); <KB 2007-05-07/45, art. 1, 1°, 005; Inwerkingtreding : 10-06-2007>
20° het vervaardigen van houtvezels en houtwol;
21° het vervaardigen of het laten vervaardigen, ongeacht de aangewende techniek, of het verhandelen, en dit in alle stadia van de afwerking, van verpakkingen in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex, ondermeer van kisten en kratten, fruit- en groentenkisten, laadborden, kabelhaspels, vaten, schotten en van enig ander voorwerp dat rechtstreeks of onrechtstreeks betrekking heeft op voormelde voorbeelden van verpakking;
voor de toepassing van het eerste lid wordt onder "ondernemingen die verpakkingen laten vervaardigen" verstaan, de ondernemingen waarvan de hoofdactiviteit bestaat in het vervaardigen van verpakkingen maar die daarvoor gedeeltelijk een beroep doen op onderaannemers;
het terugwinnen, het opslaan (op voorwaarde dat deze activiteit een onlosmakelijk onderdeel vormt van een productie- of handelsactiviteit), het herstellen [1 , het verhuren]1 of het verhandelen van de in het eerste lid bedoelde verpakkingen of het laten verrichten van voormelde activiteiten door derden; <KB 2007-05-07/45, art. 1, 2°, 005; Inwerkingtreding : 10-06-2007>
de ondernemingen, met uitsluiting van deze die tot het ressort van het Paritair Comité voor het havenbedrijf behoren, waarvan de werklieden in hoofdzaak tewerkgesteld zijn aan het vervaardigen, ongeacht de aangewende techniek en dit in alle stadia van de afwerking, van industriële verpakkingen, in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex, met het oog op de opslag, het vervoer of de distributie van goederen.
```

### joint-committee-pc124-royal-decree-1975 p-c5ed7ba1b23ee2969a6c8b21 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Tekst
```

### joint-committee-pc124-royal-decree-1975 p-129ba479b0bc458ff2ed14b8 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Artikel 1.Er wordt een paritair comité opgericht, genaamd "Paritair Comité voor het bouwbedrijf", dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :
a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :
- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;
- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;
(- de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair comité afhangen; (Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>
- de ondernemingen in onroerende goederen). <KB 15-10-1982>
(- de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen, met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair Comité ressorteren.
Onder groothandel in bouwmaterialen wordt verstaan : aankopen, verkopen, vervoeren, op voorraad houden, verpakken en alle andere activiteiten die met handeldrijven in bouwmaterialen verband houden.
Onder bouwmaterialen wordt verstaan : de grondstoffen, afgewerkte materialen, benodigdheden voor het optrekken, onderhouden of herstellen van bouwwerken;
- de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen; en dit ongeacht de gebruikte technieken en ongeacht de gebruikte producten, met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten alsook de exploitatie, de industriële behandeling en terugwinning van afvalstoffen, nevenproducten en bezinksels door fysico-chemische en/of chemische procédés;
- de studiebureaus voor grondonderzoek en stabiliteitsstudies;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :
- zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
- baggerwerken;
- (grondwerk en/of graafwerk, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand, reinigen van het grondwater dat ontstaat naar aanleiding van grond- en/of graafwerken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
- metsel- en betonwerk, het metselen van ketels, nijverheidsovens en ander dergelijk werk, alsook het leggen van riolen en het bouwen van fabrieksschoorstenen;
- de fabricage en tevens het plaatsen van prefabelementen, zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
- het plaatsen van prefabelementen;
```

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
- het restaureren, reinigen en wassen van gevels en monumenten;
- (slopings- en slechtingswerken met inbegrip van de afbraak en/of de verwijdering van asbest of van asbesthoudende materialen); <KB 1995-03-16/32, art. 1, 004; Inwerkingtreding : 29-03-1995>
- asfalteren en bitumeren;
- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;
- stukadoors- en pleisterwerk;
- voegwerk;
- stuc- en staffwerk;
- (thermische en/of akoestische isoleringen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- dakbedekkingen;
- timmerwerk, met uitzondering van het monteren van metalen gebinten;
- glas-, spiegel- en glas-in-loodwerk en het verwerken van alle doorschijnende of doorzichtige materialen (benevens het inzetten van vensterglas, veiligheidsglas, spiegels, glas in lood en alle andere doorschijnende of doorzichtige materialen, het bouwen van wanden en daken van glasbeton, het voorbereidend en bijkomend werk dat voor de uitvoering ervan nodig is);
- schilderen, stofferen en behangen;
- marmerwerk;
- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;
- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;
- aanleggen en onderhoud van spoorwegen;
- oprichten van steigers;
- het geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken, tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
- aanleggen van allerlei ondergrondse leidingen, zoals watervoorziening, elektrische kabels;
- (...) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
```

### presence-registration-act-2013-12-08 p-4f62e14a21f716067c3ed15c (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 10. In dezelfde afdeling 4, wordt een artikel 31quinquies ingevoegd, luidende :
"Art. 31quinquies. Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.".
```

### presence-registration-act-2013-12-08 p-91d278f8b0e1fb6715456796 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 11. In dezelfde afdeling 4 wordt een artikel 31sexies ingevoegd, luidende :
"Art. 31sexies. § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
§ 3. Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is § 1 niet van toepassing.
In dat geval treffen de in § 2, eerste tot derde lid bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De minister van Werk controleert of de registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."
```

### presence-registration-act-2013-12-08 p-7d8f1e7afa149161d40947d5 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 12. In dezelfde afdeling 4 wordt een artikel 31septies ingevoegd, luidende :
"Art. 31septies. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.".
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1° de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2° de artikelen 6 tot 14 treden in werking op 1 april 2014;
3° de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Art. 9. Le ministre qui a l’Emploi dans ses attributions, le ministre
Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding qui a les Affaires sociales dans ses attributions et le ministre qui a la
zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit. Lutte contre la Fraude sociale dans ses attributions sont chargés, chacun
en ce qui le concerne, de l’exécution du présent arrêté.
Gegeven te Brussel, 16 september 2026. Donné à Bruxelles, le 16 septembre 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
De Minister van Sociale Zaken, Le Ministre des Affaires sociales,
F. VANDENBROUCKE F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding, Le Ministre de la Lutte contre la Fraude sociale,
R. BEENDERS R. BEENDERS
*
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/006891] [C − 2026/006891]
7 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 7 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 12 maart 2002 betreffende de nadere regels 12 mars 2002 relatif aux modalités de pose de câbles qui pénètrent
voor het leggen van kabels die in de territoriale zee of het nationaal dans la mer territoriale ou dans le territoire national ou qui sont
```

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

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

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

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

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 22.Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1� "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 23 van dit hoofdstuk;
2� [1 "activiteit van reiniging en/of onderhoud": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1, � 1, vijfde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en dit ongeacht het paritair comit� waartoe de onderneming die deze activiteit uitvoert, behoort;]1
3� "arbeidsplaats": elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht;
4� "registratiesysteem": elektronisch aanwezigheids- registratiesysteem;
5� "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;
- de aannemer, bedoeld in artikel 30bis, � 7, vijfde lid, a) en b), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6� "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
----------
(1)<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Toepassingsgebied
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630, lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c, lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### presence-registration-act-2013-12-08 p-2d48060660ea96eb7bf9df23 (context by lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
§ 3. Na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.".
```

### presence-registration-act-2013-12-08 p-bd136e3cdc14d2d1361e6f8d (cited by lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 9. In dezelfde afdeling 4, wordt een artikel 31quater ingevoegd, luidende :
"Art. 31quater. § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. Indien de registratie gebeurt via een registratieapparaat op de bouwplaats, zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.
Indien de registratie gebeurt op een andere plaats treffen zij de nodige maatregelen opdat deze registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, de maatregelen bedoeld in deze paragraaf nader bepalen."
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (cited by lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### programme-act-2023-12-22 p-b42e1df68b467648f98073f6 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:
"Art. 15/1. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1, derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2 nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen.
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen, beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel te vatten.
```

### programme-act-2023-12-22 p-79932ee0d71129741260fe12 (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
§ 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt. De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan de in § 4 bedoelde verplichting, kan de opdrachtgever of aannemer aan de hand van de gegevens bedoeld in paragraaf 2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit artikel.
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden, alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder verschillende sociale verzekeringsfondsen.
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### programme-act-2023-12-22 p-094699b71f8780533071e873 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Art. 66. In artikel 17bis van hetzelfde besluit, ingevoegd bij de wet van 23 december 2009 en laatst gewijzigd bij de wet van 1 juli 2016, worden de volgende wijzigingen aangebracht:
1° een paragraaf 1ter wordt ingevoegd, luidende:
" § 1ter. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de vennootschap die de formaliteiten betreffende de werkend vennoot voorzien in artikel 23bis/1 niet of niet correct heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in artikel 23bis.
Zijn hoofdelijk gehouden tot de betaling van die administratieve geldboete, elke bestuurder of zaakvoerder van de vennootschap die de formaliteiten betreffende de werkend vennoot, waarvan sprake in het eerste lid, niet of niet correct heeft uitgevoerd";
2° een paragraaf 1quater wordt ingevoegd, luidende:
" § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in artikel 23bis.";
3° een paragraaf 1quinquies wordt ingevoegd, luidende:
" § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast.";
4° in paragraaf 2 wordt het eerste lid vervangen als volgt:
"De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in § 1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.";
5° een paragraaf 2/1 wordt ingevoegd, luidende:
" § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000 euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.".
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### royal-decree-38-1967 p-0816f0ee3c579c91e09a22ad (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de
openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en
de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor
de sociale verzekeringen der zelfstandigen.
```

### royal-decree-38-1967 p-128cadafd96d426933a3f9ca (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 4. [2. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer
of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met
een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending
waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving
de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de
sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het
publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als
schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het
vorige lid ]2.
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, § 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, § 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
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
17) teelt van andere meerjarige gewassen;
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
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
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### rsvz-withholding-press-release-2026-09-28 p-d4fe553620b0324611b8bafb (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
1/3
28 sep 2026 -10:00
Inhoudingsplicht op facturen: het RSVZ begeleidt de ondernemingen voor de regeling
ingaat
Vanaf 1 oktober 2026 zal het RSVZ ondernemingen in de bouw- en schoonmaaksector informeren die
mogelijk aan de inhoudingsplicht op facturen in het kader van het sociaal statuut van de
zelfstandigen onderworpen zullen zijn. Deze voorbereidende fase moet hen de mogelijkheid bieden
hun situatie te beoordelen en deze, indien nodig, in orde te brengen voordat de regeling van kracht
wordt.
Wat is de inhoudingsplicht?
De programmawet van 22 december 2023 voerde een inhoudingsplicht in op facturen in het sociaal
statuut van de zelfstandigen voor de ondernemingen die in bouw- en schoonmaaksector (onroerende
werkzaamheden) actief zijn. Deze verplichting schrijft voor dat opdrachtgevers, aannemers en
onderaannemers voor de betaling van de factuur moeten nagaan of hun medecontractant, die werken in
onroerende staat uitoefent, sociale schulden heeft in het sociaal statuut van de zelfstandigen. Is dat het
geval, dan moet 15 % van het factuurbedrag exclusief btw worden ingehouden en aan het RSVZ worden
gestort.
Deze maatregel sluit aan bij het al bestaand systeem van inhoudingen voor sociale schulden bij de RSZ en
voor ﬁscale schulden bij de FOD Financiën.
Wat is een sociale schuld?
```

### rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Een sociale schuld omvat voornamelijk onbetaalde sociale bijdragen als zelfstandige, bepaalde
administratieve geldboetes of de jaarlijkse vennootschapsbijdrage. Schulden die onder een nageleefd
afbetalingsplan vallen of waarover een geschil loopt voor de rechtbanken, tellen niet mee voor de
toepassing van de inhoudingsplicht. Ook leiden schulden waarvan het bedrag onder de wettelijke drempel
blijft (2.647 euro voor 2026) niet tot de toepassing van de regeling.
Waarschuwingsbrieven vanaf 1 oktober 2026
Om de regeling geleidelijk in te voeren, verstuurt het RSVZ vanaf 1 oktober 2026 waarschuwingsbrieven
naar ondernemingen die mogelijk onder de inhoudingsplicht zullen vallen. Deze brieven worden
maandelijks verstuurd, bij voorkeur via de e-Box, en informeren de ondernemingen over hun situatie
voordat de status van schuldenaar eventueel in werking treedt.
Het doel is duidelijk: de betrokken ondernemingen in staat stellen om tijdig de nodige maatregelen te
2/3
nemen en, waar mogelijk, de toepassing van de inhoudingsplicht te vermijden.
Controleer uw situatie in enkele muisklikken
De inhoudingsplicht treedt eind oktober in werking. Ondernemingen, opdrachtgevers, aannemers en
onderaannemers kunnen op elk moment de status van een onderneming raadplegen
via www.checkinhoudingsplicht.be. Er zijn drie mogelijke statussen:
Groen: er is geen inhouding verplicht;
Grijs: de onderneming valt niet onder het toepassingsgebied van de regelgeving;
Rood: er is een inhouding op facturen verplicht.
```

### rsvz-withholding-press-release-2026-09-28 p-0a19892e5d747a06f79f40d9 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Via het platform kan onmiddellijk worden nagegaan of een inhouding moet worden toegepast. Is dat het
geval is, dan wordt ook de nodige informatie gegeven om de betaling uit te voeren.
De rode status geldt alleen op het moment van raadpleging. De groene en grijze status blijven
daarentegen geldig tot de volgende maandelijkse update, tenzij de inhoudingplicht eindigt en de status
onmiddellijk wordt aangepast.
Het RSVZ ondersteunt de ondernemingen
Met deze voorafgaande communicatie wil het RSVZ de betrokken ondernemingen begeleiden bij het
begrijpen van deze nieuwe regelgeving en hen de mogelijkheid bieden hun situatie te regulariseren vóór
de daadwerkelijke inwerkingtreding van de maatregel.
Voor vragen over sociale schulden in het sociaal statuut van de zelfstandigen kunnen ondernemingen
terecht bij hun socialeverzekeringsfonds.
Voor alle vragen over de inhoudingsplicht in het sociaal statuut van de zelfstandigen kunnen
ondernemingen contact opnemen met de bevoegde dienst van het RSVZ via mailbox-ecl-ori@rsvz-
inasti.fgov.be of op 0800 12 018 (NL: code 4545).
Meer informatie over de inhoudingsplicht: www.rsvz.be
3/3
"Met deze voorafgaande informatiefase kiest het RSVZ
voor transparantie en begeleiding. Ons doel is om de
betrokken ondernemingen in staat te stellen te
anticiperen op deze nieuwe verplichting, hun situatie te
```

### rsvz-index-royal-decree-2025-11-25 p-36536957895e4e7b599e5155 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Tekst
```

### rsvz-index-royal-decree-2025-11-25 p-81cb17e8ca081ab0a73e28b2 (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:
1° wordt de breuk bedoeld in artikel 11, § 3, derde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, vervangen bij de wet van 22 november 2013, vastgesteld op 676,50/630,85;
2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75.
```

### rsvz-index-royal-decree-2025-11-25 p-cb7f929800f8beb7018a62ca (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026.
```

### rsvz-index-royal-decree-2025-11-25 p-0efdaa1f225394d0a34901c7 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Zelfstandigen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### programme-act-2026 p-587d581d25b32660052c249d (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e, lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 63. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
HOOFDSTUK 2. - Bijzondere loonmatigingsbijdrage verschuldigd tijdens de eerste en tweede matigingsperiode
```

### programme-act-2026 p-4df8eb6e6b3ae8ca743eaf10 (cited by lk-9c245777-4bd8-40a0-b16b-6098eb3df50e, lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 64. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage, bedoeld in artikel 38, § 3bis, van dezelfde wet;
2° betalende derde: partij die in naam en voor rekening van de werkgever loon uitbetaalt waarop bijdragen verschuldigd zijn aan de Rijksdienst voor Sociale Zekerheid en dat het voorwerp uitmaakt van indexering, met inbegrip van de Fondsen voor bestaanszekerheid bedoeld bij de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid;
3° referteloon: het basisloon op voltijdse basis bedoeld in artikel 56, eerste lid, 1° :
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij besluit vastgesteld na overleg in de Ministerraad;
6° indexcijfer: de som van de sedert de aanvang van de betrokken matigingsperiode toegepaste indexeringspercentages overeenkomstig de wettelijke, reglementaire en statutaire bepalingen, de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen;
7° prestatiebreuk a de verhouding tussen de geleverde arbeidsprestaties van de werknemer (factor J) en die van een voltijdse referentiepersoon, bepaald als volgt:
- voor de voltijdse werknemers met onvolledige prestaties: a = J/D;
- voor de deeltijdse werknemers: a = H/U.
De prestatiebreuk a wordt afgerond tot het tweede cijfer na de komma, 0,005 wordt naar boven afgerond, en is steeds kleiner dan of gelijk aan 1;
8° J: het aantal arbeidsdagen bedoeld in artikel 24 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitsluiting van de vakantiedagen voor handarbeiders, en met uitsluiting van de in artikel 3, 5°, van de wet van 16 november 2015 houdende divere bepalingen inzake sociale zaken bedoelde overuren in de horeca-sector en met uitsluiting van de vakantiedagen opgenomen na het vakantiejaar in toepassing van artikel 64, 1° /1, van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
9° H: het aantal voor een deeltijdse werknemer aangegeven arbeidsuren overeenkomstig de factor J;
10° D: het maximumaantal arbeidsdagen voor de betrokken maand in de onderneming en in de betrokken werktijdregeling (werktijdregeling van 5 dagen per week en andere werktijdregeling voor werknemers die gemiddeld meer dan 5 dagen per week werken);
11° U: het aantal arbeidsuren voor de betrokken maand van een voltijdse werknemer die hetzelfde werk in dezelfde onderneming of, bij ontstentenis, in dezelfde sector verricht;
12° voltijdse werknemer met volledige prestaties: de voltijds tewerkgestelde werknemer voor wie J gelijk is aan D;
13° voltijdse werknemer met onvolledige prestaties: de voltijds tewerkgestelde werknemer voor wie J kleiner is dan D;
14° deeltijdse werknemer: de werknemer wiens wekelijkse arbeidsduur lager is dan bij een voltijdse werknemer van dezelfde categorie in dezelfde onderneming en de volgende werknemers, die voor de toepassing van de bepalingen van dit hoofdstuk met deeltijdse werknemers worden gelijkgesteld:
- de werknemers die bij een werkgever gedurende een maand gedeeltelijk voltijds en gedeeltelijk deeltijds zijn tewerkgesteld; en,
- de voltijdse werknemers voor wie de prestaties in uren moeten worden aangegeven bij de Rijksdienst voor Sociale Zekerheid.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (context by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-55 p-bb3b7b39b51fa15c5cb201df (cited by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 4. Wanneer de in de paragrafen 1 en 2 bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, wordt de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in paragrafen 1 en 2 bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, worden bij de toepassing van de in artikel 54, §§ 1 en 2, bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
```

### recovery-code-art-55 p-2bba2ae34f1f7d38f95a79c2 (context by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 5. Teneinde het bestaan van fiscale en niet-fiscale schulden in hoofde van de medecontractant te kunnen vaststellen, stelt de Federale Overheidsdienst Financiën een gegevensbank ter beschikking van het publiek die bewijskracht heeft voor de toepassing van de artikelen 54 en 55.
Wanneer de opdrachtgever of aannemer met behulp van die gegevensbank vaststelt dat hij de in de paragrafen 1 en 2 vermelde inhoudingen moet doen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft. Dit attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de fiscale en niet-fiscale schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het attest niet binnen de maand na de aanvraag overlegt, is de opdrachtgever of de aannemer ertoe gehouden 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten.
```

### recovery-code-art-55 p-09cd636441a49a7fcd17daae (context by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-55 p-0092b24d6492a5a0f04cfbbd (cited by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-0efd8e5d3aecc5d521db4e14 (context by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 2. De aannemer die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-54 p-2972ee5f2782dd611601d0cd (context by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 7. De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

### recovery-code-art-54 p-db38d9a6a5ee242177fc6071 (cited by lk-ad315efe-6d5d-4c45-8f11-c0b0ccc73672)

```text
§ 8. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn.
De in het eerste lid vermelde aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van de paragrafen 1 en 2 worden gevorderd, niet of niet volledig heeft betaald.
Ze wordt in getrapte volgorde toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, en in de laatste plaats ten opzichte van de in het eerste lid bedoelde opdrachtgever, wanneer de in het tweede lid vermelde aannemer nagelaten heeft de van hem gevorderde sommen binnen dertig dagen na de betekening van een dwangbevel te vereffenen.
```

### programme-act-2006-12-27 p-0a435abcce8474a14871713b (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 175. Dit hoofdstuk treedt in werking op 1 januari 2007.
HOOFDSTUK XI. - Onderwerping van het enkel vertrekvakantiegeld aan de gewone socialezekerheidsbijdragen.
Afdeling 1. - Wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
```

### programme-act-2006-12-27 p-ae015b05e67ae1587cd732cb (cited by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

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

### programme-act-2006-12-27 p-25bc857620e632a8490f3651 (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 177. Artikel 41 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers, vervangen bij het koninklijk besluit van 22 juni 2004 en gewijzigd bij het koninklijk besluit van 14 februari 2006, wordt aangevuld als volgt :
" 17� de vakantiedagen die reeds gedekt worden door het enkel vertrekvakantiegeld met toepassing van artikel 46 op het ogenblik dat die vakantiedagen opgenomen worden. "
```

### programme-act-2006-12-27 p-685753d800d434167cdc1872 (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 186. De Koning kan de bepalingen van artikelen 183 en 185 wijzigen, aanvullen en opheffen.
```

### programme-act-2006-12-27 p-d9fdfc4e1925d1945ef5e028 (cited by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 187. Dit hoofdstuk treedt in werking op 1 januari 2007 voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft.
HOOFDSTUK XII. - Wetenschappelijk onderzoek.
```

### programme-act-2006-12-27 p-2a2d0363ae77470bf744394d (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 188. In de zin van dit hoofdstuk, wordt verstaan onder :
1� " werkgevers actief in de sector van het fundamenteel onderzoek " : le Fonds national de la recherche scientifique (FNRS), het Fonds voor Wetenschappelijk Onderzoek - Vlaanderen (FWO);
2� " werknemers " : de onderzoekers in dienst genomen om fundamenteel onderzoek te doen. De onderzoekers moeten de begunstigde zijn van een mandaat van doctorandus of post-doctorandus;
3� " fundamenteel onderzoek " : een activiteit die het verleggen van de wetenschappelijke en technische kennis zonder industri�le of commerci�le doelstellingen beoogt.
```

### social-security-principles-act-1981 p-5bf438201134e4bdd5e648fc (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8, lk-d56c9991-e973-482e-a213-5946826ecaba)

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
Dossiernummer : 1981062902
Naar boven
Naar boven
```

### social-security-principles-act-1981 p-ef22a1323e68ee2b45c96faf (cited by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8, lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Titel
1981001048
29 JUNI 1981. - Wet houdende de algemene beginselen van de sociale zekerheid voor werknemers. (NOTA : Raadpleging van vroegere versies vanaf 13-04-1984 en tekstbijwerking tot 01-06-2026)
Bron: Sociale Voorzorg
Publicatie: 2 juli 1981
Nummer: 1981001048
bladzijde: 8575
Dossiernummer: 1981-06-29/02
Inwerkingtreding :
1 juli 1981 (ART. 26) (ART. 35 - ART. 37)
1 januari 1982 (ART. 23) (ART. 38)
11 augustus 1996 (ART. 22) (ART. 29)
onbepaald (ART. (41))
Deze tekst wijzigt de volgende tekst:
1983021212
153 gearchiveerde versies
502 uitvoeringbesluiten
```

### social-security-principles-act-1981 p-6a856e865636f15bfbaa0f8c (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8, lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Inhoudstafel
HOOFDSTUK I. - Begripsbepalingen en toepassingsgebied.
```

### social-security-principles-act-1981 p-d48fdc9b893a024b32ece90c (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 23.De sociale zekerheidsbijdragen worden berekend op basis van het loon van de werknemer.
Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij een in Ministerraad overlegd besluit, verruimen of beperken. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het in artikel 38, § 3novies, bepaalde bedrag.) <W 2008-07-24/35, art. 165, 080; Inwerkingtreding : 01-01-2008>
[3 Het flexiloon als bedoeld in artikel 3, 2°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]3
[4 De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever, kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover hij beschikt.]1
Bij wet kan het loon echter voor het geheel van de sociale zekerheid of voor één of meer regelingen ervan of voor bepaalde categorieën van werknemers worden aangepast door toepassing van een coëfficiënt, die rekening houdt met het belang van de factor arbeid in het geheel van de produktiekosten. Het loon kan ook geheel of gedeeltelijk worden vervangen door een andere basis van berekening op grond van de aangewende produktiefaktoren in de onderneming of de resultaten ervan.
(De bijdragen bedoeld in artikel 38, § 2, 1° tot 4° en [2 § 3, 1° of 2° of 3°]2 worden met het oog op de verdeling onder de regelingen en takken bedoeld in artikel 21, § 2 samengevoegd tot een globale bijdrage, met uitzondering van de patronale sociale zekerheidsbijdragen [6 , met uitzondering van de patronale sociale zekerheidsbijdragen, berekend op het tweede deel van de vergoeding bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]6. (...).) <KB 1997-08-08/42, art. 7, 037; Inwerkingtreding : 01-07-1997> <W 2002-12-24/31, art. 217, 059; Inwerkingtreding : 01-01-2005>
----------
(1)<W 2009-12-23/04, art. 65, 087; Inwerkingtreding : 01-01-2010>
(2)<W 2014-04-25/77, art. 50, 106; Inwerkingtreding : 01-01-2015>
(3)<W 2015-11-16/05, art. 15, 113; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 21, 128; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 21, 132; Inwerkingtreding : 01-03-2019>
(6)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-98d4334e48577c8559e3f01d (cited by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 23bis.<Ingevoegd bij W 2006-12-27/30, art. 176; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Voor de toepassing van dit artikel dient te worden verstaan onder :
1° bediende : de hoofdarbeider bedoeld in artikel 9 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971;
2° vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
3° enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46 van het voornoemd koninklijk besluit van 30 maart 1967;
4° dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die wedden zijn bedoeld bij artikel 46 van voormeld koninklijk besluit van 30 maart 1967.
§ 2. In afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald, met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan [1 1° de bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° de bedienden tewerkgesteld als gesubsidieerde contractuele onder de voorwaarden van hoofdstuk 2 van titel III van de programmawet van 30 december 1988;
3° de bedienden tewerkgesteld ter vervanging van de ambtenaren die de loopbaanonderbreking genieten, ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de bedienden bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de bedienden tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de gesubsidieerde contractuelen tewerkgesteld onder de voorwaarden van het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
7° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn onder de voorwaarden van het koninklijk besluit van 2 april 1998 tot uitvoering van artikel 33 van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid.]1
[1 Wanneer de bediende die valt onder de uitzonderingen bedoeld in het eerste lid, vakantie neemt, wordt het normale loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon.]1
§ 3. Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld, onder de voorwaarden bedoeld in artikel 21 van wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
§ 4. Zonder afbreuk te doen aan de toepassing van artikel 2, eerste lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, wat de bedienden betreft voor wie de aftrek werd verricht bedoeld bij de artikelen 48 of 49 van het voornoemd koninklijk besluit van 30 maart 1967, zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met :
1° het bedrag van het enkel vertrekvakantiegeld dat hierop in mindering werd gebracht;
2° het bedrag waarop reeds bijdragen zijn betaald bij toepassing van artikel 19, § 1, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het vorig lid zijn niet van toepassing op werknemers [1 die vallen onder de uitzonderingen vermeld in paragraaf 2]1.
§ 5. De in artikel 39 bedoelde inhouding is eveneens van toepassing op het in § 1, 4°, bedoelde deel van het vakantiegeld, met uitzondering van het deel dat overeenstemt met het dubbel vertrekvakantiegeld vanaf de derde dag van de vierde week.
§ 6. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de bepalingen van dit artikel wijzigen, aanvullen en opheffen.
```

### social-security-principles-act-1981 p-60fb0cad2dc58da9692e1136 (cited by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
----------
(1)<W 2015-07-20/13, art. 12, 112; Inwerkingtreding : 01-01-2014>
```

### social-security-principles-act-1981 p-ae364cf33bc4d22f12bb500e (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8; excerpt; retrieve the complete passage with source.passages)

```text
Art. 24.<KB 1997-08-08/42, art. 8, 037; Inwerkingtreding : 01-07-1997> § 1. De opbrengst van de geglobaliseerde geldmiddelen, bedoeld in artikel 22, § 2, a) wordt, na voorafneming van de bestuurskosten van de Rijksdienst voor Sociale Zekerheid, met inbegrip van de leningslasten, verdeeld onder de regelingen en takken van het Globaal Beheer, opgesomd in artikel 21, § 2. Deze verdeling gebeurt op basis van de te financieren thesauriebehoeften van de hiervoor bedoelde regelingen en takken. Het bedrag van de te financieren thesauriebehoeften van deze regelingen en takken is gelijk aan het verschil op thesauriebasis tussen de uitgaven - lopende en kapitaalsverrichtingen met uitsluiting van de beleggingsverrichtingen - en de eigen inkomsten, bedoeld in artikel 22, § 2, b).
[2 Wanneer een deel of het geheel van een tak wordt onttrokken aan het toepassingsgebied van het globaal beheer, worden de te financieren behoeften overeenkomend met de rechten waarvan de betaling op vervaldag komt na de datum van de onttrekking, maar die krachtens de geldende boekhoudregels geboekt worden in de resultatenrekening van het jaar dat de onttrekking voorafgaat, in rekening gebracht om de te financieren behoeften van het jaar dat de onttrekking voorafgaat te bepalen.]2
(§ 1bis. Vanaf het boekjaar 2008, in afwijking van de bepalingen van § 1, onverminderd de dekking van de behoeften van de dagelijkse thesaurie, is het gedeelte van de geglobaliseerde geldmiddelen verschuldigd voor de financiering van de verplichte verzekering voor geneeskundige verzorging, voor het boekjaar, beperkt overeenkomstig de bepalingen van deze paragraaf.
Het bedrag verschuldigd voor een boekjaar N krachtens deze beperking is gelijk aan het bedrag verschuldigd, overeenkomstig deze paragraaf, voor het voorgaande boekjaar N-1, waarop het percentage van de stijging van de beschikbare effectieve inkomsten uit bijdragen tussen het boekjaar N-1 en het boekjaar N-2 wordt toegepast. Het boekjaar N is het lopende boekjaar, het boekjaar N-1 is het voorgaande boekjaar en het boekjaar N-2 is het boekjaar dat aan N-1 voorafgaat.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, een gedeelte van het bedrag verschuldigd krachtens het vorige lid neutraliseren. De neutralisatie heeft tot doel de weerslag op het stijgingspercentage van de beschikbare effectieve inkomsten uit bijdragen van beslissingen genomen door de federale overheid en die hogere inkomsten uit bijdragen voor de financiering van nieuwe initiatieven beogen, teniet te doen.
De Koning kan ook bij een besluit vastgesteld na overleg in de Ministerraad het stijgingspercentage van de beschikbare effectieve inkomsten uit bijdragen voor de berekening van het in het tweede lid bedoelde bedrag corrigeren, en dit enkel met als doel de negatieve weerslag van een beleidswijziging op voormeld stijgingspercentage van de sociale bijdragen te beperken of te neutraliseren. Deze correctie kan bovendien slechts worden toegepast indien de weerslag van de beleidswijziging op de financiering van het globaal beheer volledig en bruto gecompenseerd werd.
Voor de toepassing van deze paragraaf zijn de beschikbare effectieve inkomsten uit bijdragen van een boekjaar de som van de volgende beschikbare effectieve opbrengsten van bijdragen :
- de opbrengst van de globale bijdrage bedoeld in artikel 23, vierde lid, en in artikel 1, § 5 van de wet van 1 augustus 1985 houdende sociale bepalingen, en in artikel 3, § 6 van de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij;
- de opbrengst van de bijdrage bedoeld in artikel 38, § 3, eerste lid, 9° en in artikel 3, § 3, eerste lid, 7°, van de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij;
- de opbrengst van de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis;
- de opbrengst van de bijzondere bijdrage bedoeld in artikel 38, § 3ter en in artikel 3, § 3ter van de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij;
- de opbrengst van de bijzondere bijdrage voor de sociale zekerheid, bedoeld in artikel 106 tot en met 112 van de wet van 30 maart 1994 houdende sociale bepalingen;
- de opbrengst van de bijzondere bijdrage ten laste van de werkgever op het conventioneel brugpensioen, bedoeld in artikel 141 van de wet van 29 december 1990 houdende sociale bepalingen;
- de opbrengst van de bijzondere compenserende maandelijkse werkgeversbijdrage, bedoeld in artikel 11 van de wet van 3 april 1995 houdende maatregelen tot bevordering van de tewerkstelling;
- de opbrengst van de bijzondere bijdrage bedoeld in artikel 2 van het koninklijk besluit van 27 november 1996 tot instelling van een bijzondere werkgeversbijdrage ter financiering van het stelsel van de tijdelijke werkloosheid en de anciënniteitstoeslag voor oudere werklozen, in toepassing van artikel 3, § 1, 4° van de wet van 26 juli 1996 strekkende tot realisatie van de budgettaire voorwaarden tot deelname van België aan de Europese Economische en Monetaire Unie;
- de opbrengst van de solidariteitsbijdrage voor het persoonlijk gebruik van een door de werkgever ter beschikking gesteld voertuig, bedoeld in artikel 38, § 3quater;
- de opbrengst van de solidariteitsbijdrage voor de tewerkstelling van studenten die niet onderworpen zijn aan het stelsel van sociale zekerheid van de werknemers, bedoeld in artikel 1 van het koninklijk besluit van 23 december 1996 houdende maatregelen met het oog op de invoering van een solidariteitsbijdrage op de tewerkstelling van studenten die niet onderworpen zijn aan het stelsel van sociale zekerheid van de werknemers;
[15 - de opbrengst van de solidariteitsbijdrage voor de tewerkstelling van werknemers die niet onderworpen zijn aan de sociale zekerheid voor werknemers, krachtens artikel 17sexies van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de b
[... 720 more characters]
```

### annual-holidays-royal-decree-1967 p-b7ee548cc312a08296f8ac7e (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 45. Behalve in de gevallen bedoeld bij de artikelen 46 en 47, betaalt de werkgever aan zijn bediende (of aan zijn leerling-bediende) : <KB 1995-05-15/48, art. 7, 019; Inwerkingtreding : 10-12-1995>
op de gewone datum het deel van het vakantiegeld beoogd bij artikel 38, 1°, en/of met de andere commissiegelden der maand waarin de hoofdvakantie ingaat, het deel bedoeld bij artikel 39, eerste lid;
wanneer de hoofdvakantie wordt verleend, het deel van het vakantiegeld bedoeld bij artikel 38, 2°, (en/of artikel 39, derde lid.) <KB 1993-12-23/46, art. 2, 017; Inwerkingtreding : 20-05-1990>
```

### annual-holidays-royal-decree-1967 p-774c94e04414badb26e18144 (cited by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Art. 46.<W 2006-12-27/30, art. 179, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, § 1, 1°, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001 in vervanging van de collectieve arbeidsovereenkomst nr 77 van 14 februari 2001 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse betrekking, zoals beoogd in artikel 103bis van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
[6 § 1/1. Voor de betaalde voetbalspelers die gebonden zijn door een arbeidsovereenkomst volgens de wet van 24 februari 1978 betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars wordt het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld als volgt berekend:
1° Het enkel vertrekvakantiegeld is gelijk aan de helft van:
- Voor het vast gedeelte van de wedde: per werkelijk gepresteerde of ermee gelijkgestelde maand in de loop van het vakantiejaar bij de huidige werkgever een toeslag gelijk aan 1/12 van 100 pct. van de normaal verdiende vaste brutowedde van de maand van vertrek;
- Voor het veranderlijk gedeelte van de wedde: per gepresteerde of daarmee gelijkgestelde maand tijdens het vakantiejaar bij de huidige werkgever een toeslag van 1/12 van de volledige contractuele of overeengekomen bruto winstpremie van de eerste ploeg in de Belgische nationale competitie van toepassing op de eerste competitiewedstrijd van het nieuwe seizoen in het vakantiedienstjaar, ongeacht het feit of de speler effectief aan deze wedstrijd heeft deelgenomen. In geval de betaalde voetbalspeler op dat ogenblik niet in dienst was van de huidige werkgever dient de berekening te gebeuren op de eerste normale verschuldigde winstpremie.
Het enkel vertrekvakantiegeld bedraagt echter minimum 1/12 van het minimumloon voor betaalde voetbalspelers.
In geval van onvolledige prestaties tijdens een maand gebeurt de berekening pro rata de werkelijke gepresteerde of gelijkgestelde dagen in de loop van die maand.
2° Het bedrag van het dubbel vertrekvakantiegeld is gelijk aan het bedrag van het enkel vertrekvakantiegeld.]6
§ 2. In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :
1° de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;
2° de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in § 3;
3° de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;
4° de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
5° in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen.
[3 6° de brutobedragen van het uitbetaald aanvullend vakantiegeld;
7° het aantal dagen aanvullende vakantie reeds opgenomen door de bediende en het arbeidsstelsel waarin deze vakantiedagen werden opgenomen;]3
[7 8° het aantal overgedragen vakantiedagen krachtens artikel 64, 1°/1;]7
[8 9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.]8
```

### annual-holidays-royal-decree-1967 p-bd9b0845db93614fff882821 (context by lk-b1ae1a11-ff4a-4c4d-8955-33a9bba2dea8)

```text
Wat de bediende interimaris betreft bedoeld bij artikel 3, 3°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar; indien zijn laatste tewerkstelling in hoedanigheid van interimaris echter voorkomt voor het einde van het vakantiedienstjaar, dient het attest hem afgeleverd bij het einde van deze tewerkstelling.
§ 3. [5 Wanneer een bediende, die tewerkgesteld is bij een zelfde werkgever, zijn gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het vakantiejaar, de betaling van het vakantiegeld zoals vermeld in de volgende leden.
De werkgever betaalt de bediende het enkel vakantiegeld met betrekking tot de niet opgenomen vakantiedagen. Dit enkel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking, verminderd met het enkel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.
De werkgever betaalt eveneens met de uitbetaling van de maand december van het vakantiejaar, het dubbel vakantiegeld. Dit dubbel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen, verminderd met het dubbel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.]5
De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt.
[1 De vorige leden zijn niet van toepassing op de maatregelen voor arbeidsduurverkorting vermeld in de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis [2 en op de maatregelen inzake arbeidsduurvermindering zoals [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4.]2]1
----------
(1)<KB 2009-12-30/06, art. 9, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2012-03-04/15, art. 3, 047; Inwerkingtreding : 01-02-2011>
(3)<KB 2012-06-19/03, art. 3, 048; Inwerkingtreding : 01-04-2012>
(4)<KB 2013-08-30/31, art. 7, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-11-07/26, art. 1, 052; Inwerkingtreding : 01-01-2014>
(6)<KB 2022-11-23/02, art. 1, 062; Inwerkingtreding : 01-01-2022; Opheffing : 01-01-2023>
(7)<KB 2023-02-08/08, art. 3, 063; Inwerkingtreding : 01-01-2023>
(8)<KB 2023-09-28/06, art. 1, 064; Inwerkingtreding : 01-01-2023>
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b0568dcc185d4c86a3d400bb (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-948013620fc8ef188e242203 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst.
HOOFDSTUK II. - Lonen, basisschalen
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9bf0845b30ceb160c39d9220 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 4. De minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, zijn per 1 januari 2011 als volgt vastgesteld :
Categorie I 12,429 EUR Catégorie I 12,429 EUR
Categorie I A 13,049 EUR Catégorie I A 13,049 EUR
Categorie II 13,249 EUR Catégorie II 13,249 EUR
Categorie II A 13,911 EUR Catégorie II A 13,911 EUR
Categorie III 14,090 EUR Catégorie III 14,090 EUR
Categorie IV 14,958 EUR Catégorie IV 14,958 EUR
De minimumlonen en de effectieve lonen wordt met 0,3 pct. verhoogd op 1 januari 2012.
De samenloop op 1 januari 2012 van de kwartaalaanpassing ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer en de conventionele verhoging wordt als volgt geregeld :
- de kwartaalaanpassing ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer wordt berekend op de minimumlonen voor het 4e kwartaal 2011 (conform artikel 14 van deze collectieve arbeidsovereenkomst);
- de conventionele verhoging wordt berekend op de lonen geldig op 31 december 2011;
- de totale verhoging op 1 januari 2012 is gelijk aan de som van het resultaat van de beide berekeningen.
HOOFDSTUK III. - Categorieën van arbeiders : definities
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-3c723680a539f7f1bf3f34d1 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
21 FEBRUARI 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-2109e81955699d9c951b60e1 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-51baf6717d5dbd4c165b16f4 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 21 februari 2014.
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
Collectieve arbeidsovereenkomst van 13 juni 2013
Vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken (Overeenkomst geregistreerd op 10 juli 2013 onder het nummer 116029/CO/124)
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-529eb1e5026491ad1fa4269b (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen, behorend tot het Paritair Comité voor het bouwbedrijf, waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken.
HOOFDSTUK I. - Minimumleeftijd
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-4f766f064a00ed0a02fd4ad1 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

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
Inhoudstafel van 5 augustus 2014
Numac : 2014012000
2014012000
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-b906e9b405fd296b0b473222 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 2. Jeugdige arbeiders beneden 16 jaar mogen niet aan boord van baggermaterieel tewerkgesteld worden.
HOOFDSTUK II. - Loon- en arbeidsvoorwaarden
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-835b2c9ad791b50810309f9d (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 22. Alle voornoemde bepalingen doen geen afbreuk aan de algemeen reeds van toepassing zijnde wetgeving en vigerende bepalingen ter zake.
HOOFDSTUK V. - Inwerkingtreding
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-83d69724943f608b0c938a41 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 23. Deze collectieve arbeidsovereenkomst treedt in werking op 1 augustus 2013.
Zij vervangt de collectieve arbeidsovereenkomst van 10 januari 2013 tot vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken (registratienummer : 113954/CO/124).
Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde duur, met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 21 februari 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-732a35d0ce4bc3572b452ca1 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2014-08-05&lg_txt=n&numac_search=2014012000 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 5 augustus 2014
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

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-666ea0bd8932b84f56b5ad24 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2006, geslo- du 26 juin 2006, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, tot uitwerking van paritaire de la construction, concernant la mise en œuvre de nouveaux
nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorte- régimes de travail dans certaines entreprises ressortissant à la Commis-
ren onder het Paritair Comité voor het bouwbedrijf. sion paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1704ad5484a9f18c80b6c444 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargée de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 18 mei 2008. Donné à Bruxelles, le 18 mai 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2006 Convention collective de travail du 26 juin 2006
Uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemin- Mise en œuvre de nouveaux régimes de travail dans certaines
gen die ressorteren onder het Paritair Comité voor het bouwbedrijf entreprises ressortissant à la Commission paritaire de la construc-
(Overeenkomst geregistreerd op 19 juli 2007 onder het num- tion (Convention enregistrée le 19 juillet 2007 sous le
mer 80435/CO/124) numéro 80435/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7106f84ffa33bb2975393248 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, is van toepassing Article 1er. La présente convention collective de travail est applica-
op : ble :
1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen 1° aux ouvriers et ouvrières occupés dans les entreprises qui
die stortklaar beton produceren en/of leveren; produisent et/ou fournissent du béton prêt à l’emploi;
2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1° 2° aux employeurs qui occupent des ouvriers et ouvrières visés au 1°.
tewerkstellen.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e6ec5df21883f33f8b677d52 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
35496 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7e4aa98d8a98db856e7a15cd (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 3. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 3. La présente convention collective de travail est conclue pour
een bepaalde duur. Ze treedt in werking op 1 juni 2007 en houdt op van une durée déterminée. Elle entre en vigueur le 1er juin 2007 et expire le
kracht te zijn op 31 december 2008. 31 décembre 2008.
De ondertekenende partijen gaan de verbintenis aan om tegen Les parties signataires s’engagent à transformer ce barème en un
uiterlijk 1 januari 2009 dit barema te wijzigen in een anciënniteitbarema. barème d’ancienneté pour le 1er janvier 2009 au plus tard. Ils souhaitent
De motivering berust bij het feit dat zij een ander regime voor de en effet instaurer un autre régime pour le travail à temps partiel des
deeltijdse arbeid voor leerplichtigen wensen in te voeren. jeunes en obligation scolaire.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 19 mars 2008.
19 maart 2008.
De Minister van Werk, Le Ministre de l’Emploi,
J. PIETTE J. PIETTE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2200 [C − 2008/12612] F. 2008 — 2200 [C − 2008/12612]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006, collective de travail du 26 juin 2006, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot uitwer- Commission paritaire de la construction, concernant la mise en
king van nieuwe arbeidsregelingen voor bepaalde ondernemingen œuvre de nouveaux régimes de travail dans certaines entreprises
die ressorteren onder het Paritair Comité voor het bouwbedrijf (1) ressortissant à la Commission paritaire de la construction (1)
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-fe7a0fca80c7dcf63e80acee (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel nieuwe Art. 2. La présente convention collective de travail a pour objet la
arbeidsregelingen in te voeren in de ondernemingen bedoeld in mise en œuvre de nouveaux régimes de travail dans les entreprises
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-b6a8003232284f9638d4c1f6 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins
ondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente
bevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente
overeenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être
komsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.
bepaald in artikel 17.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a93bbef6228a10cf6903ad8f (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 17. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 17. La présente convention est conclue pour une durée
een onbepaalde tijd. Zij treedt in werking op 1 juli 2006. Zij kan worden indéterminée. Elle entre en vigueur le 1er juillet 2006. Elle peut être
opgezegd door één der partijen met een opzegtermijn van zes maanden dénoncée par chacune des parties moyennant un préavis de six mois
betekend bij een ter post aangetekende brief gericht aan de voorzitter notifié par lettre recommandée à la poste adressée au président de la
van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-d7cddc7fb9cd4e9e696565c1 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 18. Het Paritair Comité voor het bouwbedrijf zal de toepassing Art. 18. La Commission paritaire de la construction effectuera une
van deze collectieve arbeidsovereenkomst evalueren op aanvraag van évaluation de l’application de cette convention collective de travail à la
de meeste gerede partij. demande de la partie la plus diligente.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 18 mai 2008.
18 mei 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2201 [C − 2008/12543] F. 2008 — 2201 [C − 2008/12543]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 13 sep- collective de travail du 13 septembre 2007, conclue au sein de la
tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van 16 novem- collective de travail du 16 novembre 2006 instaurant un ″Fonds de
ber 2006 tot oprichting van een ″Fonds voor bestaanszekerheid sécurité d’existence pour les pensions complémentaires des ouvriers
voor de aanvullende pensioenen van de werklieden uit het de la construction″ (1)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-2370a287d063c54bcc66f9da (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 8 oktober 2009, du 8 octobre 2009, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de paritaire de la construction, relative à la modification de la convention
wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 collective de travail du 22 juin 2006 relative à la mise en œuvre de
betreffende de uitwerking van nieuwe arbeidsregelingen voor bepaalde nouveaux régimes de travail dans certaines entreprises ressortissant à
ondernemingen die ressorteren onder het Paritair Comité voor het la Commission paritaire de la construction.
bouwbedrijf.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5a701f8e812e1ea890d1b5ef (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le Ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 13 juni 2010. Donné à Bruxelles, le 13 juin 2010.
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
Collectieve arbeidsovereenkomst van 8 oktober 2009 Convention collective de travail du 8 octobre 2009
Wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 Modification de la convention collective de travail du 22 juin 2006
betreffende de uitwerking van nieuwe arbeidsregelingen voor relative à la mise en œuvre de nouveaux régimes de travail dans
bepaalde ondernemingen die ressorteren onder het Paritair Comité certaines entreprises ressortissant à la Commission paritaire de la
voor het bouwbedrijf (Overeenkomst geregistreerd op 10 decem- construction (Convention enregistrée le 10 décembre 2009 sous le
ber 2009 onder het nummer 96323/CO/124) numéro 96323/CO/124)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-0e937fb4b3b1387dc9f25c84 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-4b770df28f2cecafbb0ed788 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
54222 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2883 [2010/202919] F. 2010 — 2883 [2010/202919]
13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 13 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 8 okto- collective de travail du 8 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à la modification
betreffende de wijziging van de collectieve arbeidsovereenkomst de la convention collective de travail du 22 juin 2006 relative à la
van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids- mise en œuvre de nouveaux régimes de travail dans certaines
regelingen voor bepaalde ondernemingen die ressorteren onder entreprises ressortissant à la Commission paritaire de la construc-
het Paritair Comité voor het bouwbedrijf (1) tion (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-c4c4a49c2fcce1687a6241e7 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-68f439d28bc7cbd10352b8cb (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Neerlegging-Dépôt: 25/03/2026
Regist.-Enregistr.: 07/04/2026
W: 199091/(0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 19 maart 2026 du 19 mars 2026
Wijziging van de coUectieve Modification de la convention
arbeidsovereenkomst van 22 juni collective de travail du 22 juin 2006
2006 tot uitwerking van nieuwe relative à la mise en œuvre de
arbeidsregetingen voor bepaaLde nouveaux régimes de travail dans
ondernemingen die ressorteren certaines entreprises
onder het Paritair Comité voor het ressortissant à la Commission
Bouwbedrijf paritaire de la Construction
Hoofdstul< 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artil<el 1. Deze collectieve arbeidsovereen- Article 1er. Cette convention collective de
komst, is van toepassing op: travail est applicable:
1° de arbeiders en arbeidsters tewerkgesteld 1° aux ouvriers et ouvrières occupés dans les
door de ondernemingen die stortklaar beton entreprises qui produisent et/ou fournissent du
produceren en/of leveren; béton prêt à l'emploi;
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-fd76cd7cb0360c900aedb733 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
2° de werkgevers die de arbeiders en 2° aux employeurs qui occupent des ouvriers et
arbeidsters bedoeld onder 1° tewerkstellen. ouvrières visés au 1°.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de collectieve arbeids- a pour objet de modifier la convention
overeenkomst van 22 juni 2006 tot uitwerking collective de travail du 22 juin 2006 relative à la
van nieuwe arbeidsregelingen in de onder- mise en œuvre de nouveaux régimes de travail
nemingen bedoeld in artikel 1 (registratie- dans les entreprises visées à l'article 1er (n°
nummer 80435/CO/124) zoals reeds gewijzigd d'enregistrement 80435/CO/124), telle que
door de collectieve arbeidsovereenl<omst van déjà modifiée par la convention collective de
s oktober 2009 (registratienummer 96323/ travail du 8 octobre 2009 (n" d'enregistrement
CO/124) te wijzigen. 96323/CO/124).
Zij is gesloten in uitvoering van de bepalingen Elle est conclue en exécution des dispositions
van de wet van 17 maart 1987 en de collectieve de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe relatives à l'instauration de nouveaux régimes
arbeidsregelingen in de ondernemingen. de travail dans les entreprises.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 - CCT - Nouveaux régimes de travail centrales à béton - 1
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artlkel 3. Vanaf 1 april 2026 worden de Article3.Apartirdu 1eravril2026, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la convention collective
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-a8b019ec8bb31274bada1a60 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
bovengenoemde collectieve arbeidsovereen- de travail du 22 juin 2006 précitée sont
I<omst van 22 juni 2006 verhoogd met € 0,50. augmentés de 0,50 €. A cette fin, l'article 11 est
Daartoe wordt artil<el 11 vervangen door de remplacé par la disposition suivante:
volgende bepaling:
"Artikel11. Een maaltijdvergoeding van € 6,00 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,00 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,25 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,25 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-aa493a0d36f8041619027106 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Artikel 4. Vanaf 1 april 2027 worden de Article 4. A partir du 1er avril 2027, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la CCT du 22 juin 2006
bovengenoemde cao van 22 juni 2006 verhoogd précitée sont augmentés de 0,50 €. A cette fin,
met € 0,50. Daartoe wordt artil<el 11 vervangen l'article 11 est remplacé par la disposition
door de volgende bepaling: suivante:
"Artikel11. Een maaltijdvergoeding van € 6,50 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,50 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,75 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
Hootdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-7992372b030b85a5940e165f (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Artikel 5. Deze collectieve arbeidsovereen- Article 5. Cette convention collective de travail
I<omsttreedt in werl<ing op 1 april2026. Zij heeft entre en vigueur le 1er avril 2026. Elle a une
dezelfde geldigheidsduur en dezelfde durée identique et des modalités de préavis
opzeggingsmodaliteiten als de collectieve identiques à la convention collective de travail
arbeidsovereenl<omst die zij wijzigt. qu'elle modifie.
ln afwijl<ing op het vorige lid treedt artil<el4 van Par dérogation à l'alinéa précédent, l'article 4
deze collectieve arbeidsovereenl<omst in de cette convention collective de travail entre
werl<ing op 1 april2027. en vigueur le 1er avril 2027.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 CCT - Nouveaux régimes de travail centrales à béton - 2
```

### pc124-wage-scales-cao-binding-2015-04-10 p-af16c06ac84c0dffaf60f039 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-559ea82fb4991c1eda4dda4c (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst.
HOOFDSTUK II. - Lonen, basisschalen
```

### pc124-wage-scales-cao-binding-2015-04-10 p-8434fbfd7071750e6c344477 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 4. De minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, zijn per 1 juli 2014 als volgt vastgesteld :
Categorie/Catégorie I : 13,379 EUR
Categorie/Catégorie I A : 14,045 EUR
Categorie/Catégorie II : 14,261 EUR
Categorie/Catégorie II A : 14,973 EUR
Categorie/Catégorie III : 15,168 EUR
Categorie/Catégorie IV : 16,099 EUR
HOOFDSTUK III. - Koppeling aan het gezondheidsindexcijfer
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-d7cb1aed208936c2a13a36d8 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-801aaba49d1d31ea97643de5 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Trapani, 20 september 2012.
ALBERT
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 13 oktober 2011
Arbeidsvoorwaarden
(Overeenkomst geregistreerd op 14 november 2011 onder het nummer 106851/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-a2740c39a6fd8e047bba761b (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en ar- beidsters tewerkgesteld krachtens een arbeidsover eenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 10. Les entreprises établissent un plan de mobilité au niveau de Art. 10. De ondernemingen werken op bedrijfsniveau een mobili-
l’entreprise en concertation avec la délégation syndicale et les tra- teitsplan uit in overleg met de syndicale delegatie en de werknemers.
vailleurs.
L’employeur établira les principes pour le transport des ouvriers vers De werkgever zal de principes opstellen voor het vervoer van de
les chantiers, en tenant compte des éléments suivants : l’emplacement arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden
du chantier, le lieu de résidence des ouvriers et les compétences worden met volgende elementen : de plaats van de bouwplaats, de
nécessaires sur le chantier. woonplaats van de arbeiders en de competenties nodig op de
bouwplaats.
```

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 11. La présente convention collective de travail entre en vigueur Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace le chapitre 15 de la convention collective 1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-
de travail du 13 octobre 2011 relative aux conditions de travail (numéro komst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (regis-
d’enregistrement : 106851/CO/124). tratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyen- nant un préavis Zij kan door één der partijen worden opgezegd met in achtneming
de six mois. La dénonciation est signifiée par lettre recommandée, van een opzeggingstermijn van zes maanden. De opzegging wordt
adressée au président de la Commission paritaire de la construction. berekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24715
Annexe à la convention collective de travail du 12 juin 2014, conclue au sein
de la Commission paritaire de la construction, relative à l’intervention dans les frais de déplacement
—
```

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Bijlage aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten
in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten
Barème A : Ouvriers qui se déplacent par chemin de fer
—
Barema A : Arbeiders die met de trein reizen
(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)
Déplacement Indemnité Déplacement Indemnité
quotidien de mobilité quotidien de mobilité
— — — —
Treinkaart Dagbedrag Treinkaart Dagbedrag
Distance en km per week Distance en km per week
— —
Afstand in km Carte train Montant Afstand in km Carte train Montant
hebdomadaire journalier hebdomadaire journalier
— — — —
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
1 10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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
Intervention dans les frais de déplacement (Convention Tegemoetkoming in de reiskosten (Overeenkomst
enregistrée le 16 septembre 2014 sous le numéro 123377/CO/124) geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)
```

### pc124-travel-cao-binding-2015-04-10 p-67b327980df3f5b98664e477 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die onder het Paritair Comité
de la construction et aux ouvriers qu’ils occupent. voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstel-
len.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden,
3 juillet 1978 relative aux contrats de travail. bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de
arbeidsovereenkomsten.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-678ef1314d89a07e1761b99f (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 33. De kosten die verbonden zijn aan de geneeskundige schifting en het geneeskundig toezicht op de bestuurders van motorvoertuigen, ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch Staatsblad van 30 april 1998), worden gedragen door de werkgever. De administratieve kost wordt terugbetaald door de werknemer, indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden binnen het jaar van het bekomen van het bewijs.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-1ec3a6c108d4c166b9866019 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 3. Dit hoofdstuk genomen in uitvoering van artikel 3 van de collectieve arbeidsovereenkomst gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden, hieronder genoemd "collectieve overeenkomst", regelt de arbeidsvoorwaarden van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, voor welke doeleinden dit ook wordt gebruikt. Dit hoofdstuk regelt eveneens de arbeidsvoorwaarden van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van de arbeiders die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Voor de bij deze aanvullende collectieve arbeidsovereenkomst niet beoogde gevallen geldt de collectieve overeenkomst.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-c7221b6ba3eed084566aa24e (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 4. Het loon van de arbeiders wordt als volgt vastgesteld :
Scheepstypes :
- Hopperzuigers :
Functies - Fonctions
Categorieën - Catégories
Eerste stuurman - Premier officier IV + 15 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede stuurman, tweede WTK - Officier en second, mécanicien en second IV
Pijpman - Piperman III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman - Maître d'équipage III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Bij een tewerkstelling in een ploegensysteem waarbij de functies van kapitein of HWTK uitgeoefend worden door werknemers met een arbeidersstatuut, hebben deze werknemers gedurende deze periode recht op het uurloon van eerste stuurman + 10 pct. (voor de functie van kapitein) of eerste WTK + 10 pct. (voor de functie van HWTK).
- Cutterzuigers van 1 500 PK en meer en baggermolens van 600 liter en meer emmerinhoud :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 10 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint IV
Tweede WTK - Mécanicien en second III
```

### programme-act-2022-12-26 p-b16239fa7e5b7dacb5f8046a (context by lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887)

```text
Art. 33. De verwerkingsverantwoordelijken, treffen de passende technische en organisatorische maatregelen die nodig zijn voor de bescherming van de persoonsgegevens tegen toevallige of ongeoorloofde vernietiging, tegen toevallig verlies, evenals tegen de wijziging van of de toegang tot, en iedere andere niet toegelaten verwerking van persoonsgegevens.
Deze maatregelen verzekeren een passend beveiligingsniveau, rekening houdend, enerzijds, met de stand van de techniek ter zake en de kosten voor het toepassen van de maatregelen en, anderzijds, met de aard van de te beveiligen persoonsgegevens en de potenti�le risico's.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen bedoeld in deze paragraaf nader bepalen.
Onderafdeling 9. - Verplichtingen van de aannemers en onderaannemers
```

### programme-act-2022-12-26 p-6db135e4eb3f35149dec6fb9 (cited by lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887)

```text
Art. 34. De aannemer stelt het registratiesysteem ter beschikking van de onderaannemers op wie hij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer en zijn eventuele onderaannemers een andere gelijkwaardige registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�, toepassen.
Elke aannemer op wie een onderneming of een overheidsdienst een beroep doet voor onderhouds- en/of reinigingsactiviteiten is ertoe gehouden het registratiesysteem te gebruiken.
Dit geldt ook voor de aannemer die zelf persoonlijk onderhouds- en/of reinigingsactiviteiten verricht.
Elke onderaannemer op wie een aannemer bedoeld in het eerste lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het vierde lid, of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�, toe te passen.
```

### programme-act-2022-12-26 p-07c15ba6bd7cd876368ff73a (cited by lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 35. De in artikel 34 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de arbeidsplaats.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen bedoeld in deze paragraaf nader bepalen.
```

### programme-act-2022-12-26 p-7a8ba394d30c01cd4d4566f6 (cited by lk-bf244fd4-8fa6-479d-a700-f5bb41bf2887, lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 36. Elke aannemer en elke onderaannemer zorgt ervoor dat de in artikel 25, � 1, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer en elke onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke natuurlijke persoon die in zijn opdracht activiteiten verricht, het begin en het einde van zijn activiteiten op de arbeidsplaats evenals de rustpauzes registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen, bedoeld in het tweede lid, nader bepalen.
```

### royal-decree-1974-04-18 p-fce5811fb01679579b25d22f (context by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

```text
Art. 4. � 1. Wanneer de werknemer per prestatie wordt betaald, heeft hij recht op de betaling van een loon dat overeenstemt met het loon van de twee weken die de feestdag voorafgaan, gedeeld door tien of twaalf naar gelang het gaat om een vijfdaagse of zesdaagse arbeidsregeling.
� 2. (Wanneer de dagelijkse prestaties van de deeltijdse werknemers veranderen, in toepassing van artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dan heeft die werknemer recht voor de feestdag die niet met een activiteitsdag samenvalt, op de betaling van een loon dat overeenstemt met het loon dat hij heeft ontvangen voor de vier weken die de feestdag voorafgaan, gedeeld door het aantal dagen gedurende welke gewerkt werd in de onderneming tijdens deze periode.) <KB 1981-08-12/01, art. 4, 002>
```

### royal-decree-1974-04-18 p-4be8c88b9873a8fc07ccee37 (cited by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

```text
Art. 5. Wanneer de werknemer per stuk of per taak wordt betaald, heeft hij recht op de betaling van een loon dat overeenstemt met het loon dat hij gedurende de vier weken die de feestdag voorafgaan, heeft verdiend, gedeeld door het aantal dagen waarop hij gedurende deze periode heeft gewerkt.
In bijzondere omstandigheden, kunnen andere berekeningsmodaliteiten door Ons worden voorgeschreven.
Wanneer het een huisarbeider betreft, wordt elke werkdag beschouwd als een dag waarop hij werkelijk heeft gewerkt met uitzondering van :
1� de dagen onvrijwillige werkloosheid die aanleiding hebben gegeven tot uitbetaling van werkloosheidsuitkeringen;
2� de dagen arbeidsongeschiktheid die aanleiding hebben gegeven tot uitbetaling van de vergoedingen inzake ziekte- en invaliditeitsverzekering;
3� de carensdagen bepaald bij artikel 1 van het koninklijk besluit van 31 december 1963 houdende verordening op de uitkeringen inzake verplichte ziekte- en invaliditeitsverzekering voor zover zij gevolgd worden door een of meer dagen arbeidsongeschiktheid bedoeld onder 2� hierboven.
Om die uitzonderingen te genieten moet de werknemer de bovenbedoelde omstandigheden aan zijn werkgever bewijzen.
```

### royal-decree-1974-04-18 p-281b12b68ebb9a0235507e31 (context by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

```text
Art. 6. Wanneer de werknemer geheel of hoofdzakelijk met fooien of met een aandeel in de winst wordt betaald, heeft hij recht op de betaling van een loon dat overeenstemt met het forfaitaire dagloon dat voor de toepassing van de wetgeving betreffende de sociale zekerheid in aanmerking komt; indien een dergelijk loon niet is vastgesteld, wordt het forfaitair loon door Ons bepaald.
```

### royal-decree-1974-04-18 p-cc4c193a9bbd16927ad85d89 (context by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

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
Dossiernummer : 1974041802
Naar boven
Naar boven
```

### royal-decree-1974-04-18 p-d8d77d7092eecf5d04fad503 (cited by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

```text
Titel
1974041801
18 APRIL 1974. - Koninklijk besluit tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen. (NOTA : Raadpleging van vroegere versies vanaf 01-03-1982 en tekstbijwerking tot 14-02-2008)
Publicatie: 24 april 1974
Nummer: 1974041801
bladzijde: 5840
Dossiernummer: 1974-04-18/02
Inwerkingtreding : 24 april 1974
4 gearchiveerde versies
5 uitvoeringbesluiten
```

### royal-decree-1974-04-18 p-2bb3f827087fe27af07f8232 (context by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

```text
Inhoudstafel
HOOFDSTUK I. _ Bepaling van de feestdagen.
```

### royal-decree-1974-04-18 p-c1350d64abdc0d32c40f32d5 (context by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

```text
Art. 9. De betaling van het loon voor een feestdag, een vervangingsdag of een inhaalrustdag valt ten laste van de werkgever die de werknemer op dat ogenblik in dienst heeft.
Wanneer de werknemer gelijktijdig bij verscheidene werkgevers in dienst is, betaalt ieder van dezen een aandeel in het loon, in evenredigheid met de arbeid die in zijn dienst is verricht.
```

### royal-decree-1974-04-18 p-e799380183306ec5f30bb9b1 (cited by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

```text
Art. 10. De werknemer heeft geen recht op het loon voor een feestdag, wanneer hij zonder rechtvaardiging afwezig is geweest op de gewone arbeidsdag welke aan die feestdag voorafgaat of erop volgt.
```

### royal-decree-1974-04-18 p-db7e52db2677454f22c87610 (cited by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

```text
Art. 11. Als gerechtvaardigd wordt beschouwd, het afwezig zijn dat ontstaat door :
1� de oorzaken die de schorsing medebrengen van de uitvoering der overeenkomst in de gevallen waarin wordt voorzien bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;
2� de vervulling van vakbondsverplichtingen op grond van een behoorlijk gerechtvaardigde opdracht;
3� van een staking in de onderneming :
a) voor de werknemers die eraan hebben deelgenomen op voorwaarde dat deze staking de instemming of de steun heeft bekomen van ��n van de in de Nationale Arbeidsraad vertegenwoordigde interprofessionnele vakverenigingen;
b) voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend op grond van artikel 129 van het koninklijk besluit van 20 december 1963 betreffende de arbeidsvoorziening en de werkloosheid;
(4� een lock-out) <KB 9-1-1975>;
5� elk geval van overmacht;
6� elke reden die vooraf door de werkgever wordt aanvaard;
7� de deelneming aan stages of studiedagen die gewijd zijn aan de arbeidersopvoeding of de vakbondsopleiding en die georganiseerd worden door de representatieve werknemersorganisaties of door gespecialiseerde instellingen die daartoe erkend zijn door de Minister van Tewerkstelling en Arbeid of de Minister van Sociale Voorzorg. In dit geval is de afwezigheid alleen tot beloop van twaalf al of niet opeenvolgende dagen per jaar gerechtvaardigd tenzij een collectieve arbeidsovereenkomst in een langere duur voorziet;
8� verlof dat genomen wordt ingevolge de wet van 10 april 1973 waarbij aan de werknemers kredieturen worden toegekend met het oog op hun sociale promotie, en de uitvoeringsbesluiten daarvan.
Uiterlijk de dag v��r zijn afwezigheid, ingeval hij vooraf weet dat hij afwezig moet zijn, en zo vlug mogelijk en ten laatste op de dag van zijn terugkeer in de andere gevallen, dient de werknemer wil hij zijn afwezigheid niet als ongerechtvaardigd beschouwd zien, zijn werkgever of diens vertegenwoordiger van zijn afwezigheid te verwittigen.
```

### royal-decree-1974-04-18 p-3b339fa4ead9d3403e6bd58c (context by lk-c22c285b-037f-49e7-a6b1-a942e23e4bd5)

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

### public-procurement-act-2016 p-f7d24fd69c20041bfe9d5698 (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 77. § 1. Ingeval de aanbestedende overheid de overlegging eist van een door een onafhankelijke instantie opgestelde verklaring dat de ondernemer voldoet aan bepaalde kwaliteitsnormen, met inbegrip van normen inzake toegankelijkheid voor gehandicapten, verwijst zij naar regelingen voor kwaliteitsbewaking op basis van de desbetreffende Europese normenreeks die door geaccrediteerde instanties overeenkomstig de Europese normenreeks zijn gecertificeerd. Zij erkent gelijkwaardige certificaten van in andere lidstaten gevestigde instellingen. Zij aanvaardt eveneens andere bewijzen inzake gelijkwaardige kwaliteitsgaranties wanneer de betrokken ondernemer die certificaten niet binnen de gestelde termijnen kan verkrijgen om redenen die niet aan hem toe te schrijven zijn, mits de ondernemer het bewijs levert dat de voorgestelde maatregelen op het gebied van de kwaliteitsbewaking aan de kwaliteitsnormen voldoen.
§ 2. Wanneer de aanbestedende overheid de overlegging eist van een door een onafhankelijke instantie opgestelde verklaring dat de ondernemer voldoet aan bepaalde systemen of normen inzake milieubeheer, verwijst zij naar het communautair milieubeheer- en milieuauditsysteem (EMAS) van de Europese Unie of enig ander milieubeheersysteem als erkend overeenkomstig artikel 45 van Verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie, of andere normen inzake milieubeheer op basis van de toepasselijke Europese of internationale normen die door geaccrediteerde instanties zijn gecertificeerd. Zij erkent gelijkwaardige certificaten van in andere lidstaten gevestigde instellingen.
Indien een ondernemer, om redenen die hem niet aangerekend kunnen worden, aantoonbaar geen toegang had tot de certificaten of niet de mogelijkheid had deze binnen de gestelde termijnen te verwerven, aanvaardt de aanbestedende overheid andere passende bewijzen van gelijkwaardige maatregelen inzake milieubeheer, mits de ondernemer aantoont dat deze maatregelen gelijkwaardig zijn aan die welke krachtens het toepasselijke milieubeheersysteem of de norm vereist zijn.
Beroep op de draagkracht van andere entiteiten
```

### public-procurement-act-2016 p-fdbf943c15acaf6f12a06d14 (cited by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 78. Een ondernemer kan, in voorkomend geval en voor een bepaalde opdracht, zich beroepen op de economische en financiële draagkracht en de technische en beroepsbekwaamheid van andere entiteiten zoals bedoeld in artikel 71, eerste lid, 2° en 3°.
Indien een ondernemer een beroep doet op de draagkracht van andere entiteiten voor het vervullen van de economische en financiële criteria, kan de aanbestedende overheid eisen dat de ondernemer en die entiteiten hoofdelijk aansprakelijk zijn voor de uitvoering van de opdracht, voor zover deze mogelijkheid om hoofdelijke aansprakelijkheid te eisen niet werd uitgesloten in de opdrachtdocumenten. Om uitwerking te hebben dient de hoofdelijke aansprakelijkheid evenwel schriftelijk aanvaard te worden door de entiteit op wiens draagkracht beroep wordt gedaan. Indien de voormelde schriftelijke aanvaarding niet wordt gegeven, kan de kandidaat of inschrijver zich niet op de draagkracht van die entiteit beroepen. Het onderhavig lid doet geen afbreuk aan krachtens andere wetten ingestelde hoofdelijke aansprakelijkheidsregelingen, met name op het vlak van sociale, fiscale of loonschulden.
In het geval van overheidsopdrachten voor werken, diensten en plaatsings- of installatiewerkzaamheden in het kader van een opdracht voor leveringen kan de aanbestedende overheid eisen dat bepaalde kritieke taken rechtstreeks door de inschrijver zelf worden verricht, of wanneer de offerte door een combinatie van ondernemers als bedoeld in artikel 8, § 2, is ingediend, door een deelnemer aan die combinatie.
De Koning kan de nadere materiële en procedurele regels bepalen.
Beperking van het aantal kandidaten
```

### public-procurement-act-2016 p-ff9db88ad678df660ad612b3 (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 79. § 1. Bij niet-openbare procedures, mededingingsprocedures met onderhandeling, concurrentie-gerichte dialogen en innovatie-partnerschappen kan de aanbestedende overheid het aantal aan de selectiecriteria beantwoordende kandidaten die zij tot indiening van een offerte of tot een dialoog zal uitnodigen, beperken op voorwaarde dat het overeenkomstig paragraaf 2 bepaalde minimumaantal gekwalificeerde kandidaten voorhanden is.
§ 2. De aanbestedende overheid vermeldt in de aankondiging van een opdracht de objectieve en niet-discriminerende criteria of regels die zij voornemens is te hanteren, alsmede het minimum- en in voorkomend geval het maximumaantal kandidaten dat zij voornemens is uit te nodigen.
Bij niet-openbare procedures bedraagt het minimumaantal kandidaten vijf. Bij mededingingsprocedures met onderhandeling, concurrentiegerichte dialogen en innovatiepartnerschappen bedraagt het minimumaantal kandidaten drie. Het aantal uitgenodigde kandidaten moet in elk geval volstaan om daadwerkelijke mededinging te waarborgen.
De aanbestedende overheid nodigt een aantal kandidaten uit dat ten minste gelijk is aan het vereiste minimumaantal. Wanneer het aantal kandidaten dat aan de selectiecriteria en de minimumvoorschriften inzake bekwaamheid voldoet, echter lager is dan het door de aanbestedende overheid vastgestelde minimumaantal, kan deze aanbestedende overheid de procedure voortzetten door de kandidaten met de vereiste bekwaamheden uit te nodigen. De aanbestedende overheid kan tot dezelfde procedure geen ondernemers toelaten die niet om deelneming hebben verzocht, of kandidaten die niet over de vereiste bekwaamheden beschikken.
§ 3. Voor de opdrachten lager dan de drempels voor de Europese bekendmaking, is de in de tweede paragraaf, eerste lid, bedoelde verplichting om het minimum- en in voorkomend geval het maximumaantal kandidaten te vermelden, niet van toepassing.
Beperking van het aantal offertes en oplossingen
```

### public-procurement-award-royal-decree-2017-04-18 p-dd1abbbe8eba569f4e9c555b (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 72. § 1. De aanbestedende overheid kan eisen dat de certificaten, verklaringen en andere bewijsmiddelen bedoeld in paragraaf 2 en in de artikelen 67, 68 en 70 worden voorgelegd om aan te tonen dat gronden voor uitsluiting als bedoeld in de artikelen 67 tot 69 van de wet ontbreken en dat de selectiecriteria overeenkomstig artikel 71 van de wet zijn vervuld.
De aanbestedende overheid eist geen andere bewijsmiddelen dan die bedoeld in dit artikel en in artikel 77 van de wet. In verband met artikel 78 van de wet kunnen ondernemers gebruik maken van alle passende middelen om ten aanzien van de aanbestedende overheid te bewijzen dat zij de nodige middelen tot hun beschikking zullen hebben.
§ 2. Onverminderd artikel 67, § 1, vierde lid, van de wet, wordt als voldoende bewijs dat de ondernemer niet verkeert in een van de in de artikelen 67, 68 en 69, eerste lid, 2°, van de wet bedoelde situaties door de aanbestedende overheid aanvaard :
1° voor de in artikel 67 van de wet bedoelde verplichte uitsluitingsgronden, een uittreksel uit het desbetreffende register, zoals een uittreksel uit het strafregister of, bij gebreke daarvan, een gelijkwaardig document dat is afgegeven door een bevoegde rechterlijke of administratieve instantie van het land van oorsprong of het land waar de ondernemer is gevestigd, waaruit blijkt dat aan de betrokken eisen is voldaan;
2° voor de artikelen 68 en 69, eerste lid, 2°, van de wet, een door de bevoegde instantie van het betrokken land afgegeven certificaat.
Wanneer dergelijke documenten of certificaten niet door het betrokken land worden uitgegeven, of indien deze documenten niet alle in de artikelen 67 en 68 van de wet en de in artikel 69, eerste lid, 2°, van de wet, bedoelde gevallen dekken, kunnen zij worden vervangen door een verklaring onder ede of, in landen waar niet voorzien is in verklaringen onder ede, door een plechtige verklaring die door betrokkene wordt afgelegd ten overstaan van een bevoegde rechterlijke of administratieve instantie, een notaris of een bevoegde beroepsorganisatie van het land van herkomst of van het land waar de ondernemer gevestigd is.
De ondernemer kan desgevallend aan de bevoegde overheden van de Lidstaat waarin hij gevestigd is een officiële verklaring vragen die bevestigt dat de in deze paragraaf bedoelde documenten of certificaten niet zijn afgegeven of dat zij niet alle gevallen bedoeld in de artikelen 67 en 68 van de wet en in artikel 69, eerste lid, 2°, van de wet dekken. Die officiële verklaringen worden beschikbaar gesteld via de onlinedatabank van certificaten, e-Certis, vermeld in artikel 76 van de wet.
```

### public-procurement-award-royal-decree-2017-04-18 p-1e2472f6449727724a0f92d9 (cited by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 73. § 1. Overeenkomstig artikel 78 van de wet, kan een ondernemer zich eventueel en voor een welbepaalde opdracht beroepen op de draagkracht van andere entiteiten, ongeacht de juridische aard van zijn band met die entiteiten, met betrekking tot de in artikel 67 bedoelde criteria inzake economische en financiële draagkracht en de in artikelen 68 en 70 bedoelde criteria inzake technische bekwaamheid en beroepsbekwaamheid. Wat betreft de in artikel 68, § 4, 6°, bedoelde criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, mogen de ondernemers zich evenwel slechts beroepen op de draagkracht van andere entiteiten wanneer laatstgenoemde de werken of diensten waarvoor die draagkracht vereist is, zal uitvoeren. Wanneer een ondernemer zich op de draagkracht van andere entiteiten wil beroepen, toont hij ten behoeve van de aanbestedende overheid aan dat hij zal kunnen beschikken over de nodige middelen, met name door overlegging van een verbintenis daartoe van deze andere entiteiten.
De aanbestedende overheid gaat overeenkomstig de artikelen 73 tot 76 van de wet na of de entiteiten op wier draagkracht een ondernemer zich wil beroepen, aan de selectiecriteria voldoen en of voor hen uitsluitingsgronden bestaan, onverminderd de mogelijkheid tot corrigerende maatregelen overeenkomstig artikel 70 van de wet. De aanbestedende overheid eist dat de ondernemer een entiteit waartegen gronden tot uitsluiting bestaan als bedoeld in de artikelen 67 en 68 van de wet of die niet voldoet aan een toe te passen selectiecriterium, vervangt. De aanbestedende overheid kan bovendien eisen dat de ondernemer een entiteit waarbij er niet-verplichte uitsluitingsgronden als bedoeld in artikel 69 van de wet aanwezig zijn, vervangt. Het niet ingaan op een verzoek tot vervanging geeft aanleiding tot een beslissing tot niet-selectie.
Onder dezelfde voorwaarden kan een combinatie van ondernemers zich beroepen op de draagkracht van de deelnemers aan de combinatie of van andere entiteiten.
§ 2. Wanneer de kandidaat of de inschrijver beroep doet op de draagkracht van andere entiteiten als bedoeld in paragraaf 1, antwoordt de kandidaat of inschrijver op de vraag bedoeld in deel II, C, van het in artikel 38 bedoeld UEA. Hij vermeldt tevens voor welk deel van de opdracht hij beroep doet op deze draagkracht, alsook welke andere entiteiten hij voorstelt. Dit laatste gebeurt :
1° in zijn offerte ingeval de procedure slechts één fase met de indiening van offertes omvat;
2° zowel in zijn aanvraag tot deelneming als in zijn offerte ingeval de procedure een eerste fase met de indiening van aanvragen tot deelneming omvat.
De in het eerste lid bedoelde vermeldingen laten de aansprakelijkheid van de inschrijver onverlet.
In de situatie van het eerste lid, 2°, verifieert de aanbestedende overheid in de latere fases van de procedure of de inschrijver de in de inleidende zin van dat lid bedoelde vermeldingen in zijn offerte heeft opgenomen en of deze overeenstemmen met de vermeldingen in zijn aanvraag tot deelneming, die in de eerste fase tot zijn selectie hebben geleid.
De eerste zin van het eerste lid is slechts van toepassing wanneer een UEA moet worden ingevuld.
```

### public-procurement-award-royal-decree-2017-04-18 p-1ba4b37dde6bdfced1c23de8 (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 74. Ten aanzien van onderaannemers op wier draagkracht de ondernemer geen beroep doet, kan de aanbestedende overheid de inschrijver in de opdrachtdocumenten verzoeken om in zijn offerte te vermelden welk gedeelte van de opdracht hij eventueel voornemens is in onderaanneming te geven en welke onderaannemers hij voorstelt.
De in het eerste lid bedoelde vermelding laat de aansprakelijkheid van de inschrijver onverlet.
HOOFDSTUK 13. - Modaliteiten voor het onderzoek van de offertes en regelmatigheid van de offertes
```

### public-procurement-award-royal-decree-2017-04-18 p-7e3b8c2acc112715b69d320d (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 3. Tenzij indien anders wordt vermeld in onderhavig besluit is elk bedrag vermeld in dit besluit een bedrag zonder belasting over de toegevoegde waarde.
Afdeling 4. - Toepassingsgebied
```

### public-procurement-award-royal-decree-2017-04-18 p-75eaaf94e46e3ca9e5eb684e (cited by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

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

### public-procurement-award-royal-decree-2017-04-18 p-bd3872d580ca33f148430de1 (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 5. Een niet-limitatieve lijst van publiekrechtelijke instellingen in de zin van artikel 2, 1°, c, van de wet is opgenomen in bijlage 1 van dit besluit.
HOOFDSTUK 2. - Raming van het bedrag van de opdracht
```

### public-procurement-act-2016 p-83af246847663cbd56876e01 (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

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

### public-procurement-act-2016 p-a87745043ee071a5a07da9ba (cited by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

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

### public-procurement-act-2016 p-199e7ee7728e013c1e9386d0 (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 93. De aanbestedende entiteiten bedoeld in artikel 2, 4°, zijn onderworpen aan de toepassing van deze titel, indien ze één van de in de artikelen 96 tot 102 bedoelde activiteiten uitoefenen.
Een niet-limitatieve lijst van de overheidsbedrijven wordt opgesteld door de Koning.
Toepassingsgebied in functie van de geraamde waarde van de opdracht
```

### public-procurement-act-2016 p-e2bad6f675c139df59307d7e (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a, lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 69.Tenzij in het geval waarbij de kandidaat of inschrijver, overeenkomstig artikel 70, aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen, kan de aanbestedende overheid, in elk stadium van de plaatsingsprocedure, een kandidaat of inschrijver van deelname aan deze procedure uitsluiten, in de volgende gevallen :
1° indien de aanbestedende overheid met elk passend middel aantoont dat de kandidaat of inschrijver de in artikel 7 genoemde toepasselijke verplichtingen op het vlak van het milieu-, sociaal en arbeidsrecht, heeft geschonden;
2° wanneer de kandidaat of inschrijver in staat van faillissement of van vereffening verkeert, zijn werkzaamheden heeft gestaakt, een gerechtelijke reorganisatie ondergaat, of aangifte heeft gedaan van zijn faillissement, voor hem een procedure van vereffening of gerechtelijke reorganisatie aanhangig is, of hij in een vergelijkbare toestand verkeert ingevolge een soortgelijke procedure die bestaat in andere nationale reglementeringen;
3° wanneer de aanbestedende overheid kan aantonen, met elk passend middel, dat de kandidaat of inschrijver in de uitoefening van zijn beroep een ernstige fout heeft begaan, waardoor zijn integriteit in twijfel kan worden getrokken;
4° wanneer de aanbestedende overheid over voldoende plausibele aanwijzingen beschikt om te besluiten dat de kandidaat of inschrijver handelingen zou hebben gesteld, overeenkomsten zou hebben gesloten of afspraken zou hebben gemaakt, die gericht zijn op vervalsing van de mededinging in de zin van artikel 5, lid 2;
5° wanneer een belangenconflict in de zin van artikel 6 niet effectief kan worden verholpen met andere minder ingrijpende maatregelen;
6° wanneer zich wegens de eerdere betrokkenheid van de kandidaat of inschrijver bij de voorbereiding van de plaatsingsprocedure een vervalsing van de mededinging als bedoeld in artikel 52 heeft voorgedaan die niet met minder ingrijpende maatregelen kan worden verholpen;
7° wanneer de kandidaat of inschrijver blijk heeft gegeven van aanzienlijke of voortdurende tekortkomingen bij de uitvoering van een wezenlijk voorschrift tijdens een eerdere overheidsopdracht, een eerdere opdracht met een aanbesteder of een eerdere concessieovereenkomst en dit geleid heeft tot het nemen van ambtshalve maatregelen, schadevergoedingen of andere vergelijkbare sancties;
8° wanneer de kandidaat of inschrijver zich in ernstige mate schuldig heeft gemaakt aan valse verklaringen bij het verstrekken van de informatie die nodig is voor de controle op het ontbreken van uitsluitingsgronden of de naleving van de selectiecriteria, of hij informatie heeft achtergehouden, of niet in staat was de ondersteunende documenten die vereist zijn krachtens artikel 73 of artikel 74 over te leggen; of
9° wanneer de kandidaat of inschrijver heeft getracht om het besluitvormingsproces van de aanbestedende overheid onrechtmatig te beïnvloeden, om vertrouwelijke informatie te verkrijgen die hem onrechtmatige voordelen in de plaatsingsprocedure kan bezorgen, of om verwijtbaar misleidende informatie te verstrekken die een belangrijke invloed kan hebben op beslissingen inzake uitsluiting, selectie en gunning.
De in het eerste lid bedoelde uitsluitingen van deelname aan overheidsopdrachten gelden slechts voor een periode van drie jaar vanaf de datum van de betrokken gebeurtenis of, wanneer het een voortdurende inbreuk betreft, vanaf de beëindiging van de inbreuk.
[1 Indien de gedraging die valt onder de in het eerste lid, 1°, 3°, 4°, 8° of 9°, bedoelde uitsluitingsgrond echter bestraft werd door middel van een besluit van een bevoegde administratieve of gerechtelijke autoriteit houdende vaststelling van een inbreuk op een rechtsregel, in het kader van een door het Unierecht of het nationale recht geregelde procedure wordt, de termijn van drie jaar bedoeld in het tweede lid berekend vanaf de datum van dit besluit. De aanbestedende overheid kan echter een beslissing tot uitsluiting nemen voorafgaand aan de beslissing van de bevoegde autoriteit, voor zover alle voorwaarden daartoe vervuld zijn, met inbegrip van de voorwaarde omtrent de berekening van de in het tweede lid bedoelde termijn van drie jaar.]1
Behoudens andersluidende bepaling in de opdrachtdocumenten, is de aanbestedende overheid niet gehouden tot nazicht van de facultatieve uitsluitingsgronden in hoofde van de personen die lid zijn van het bestuurs-, leidinggevend of toezichthoudend orgaan van de kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid hebben.
----------
(1)<W 2022-05-18/03, art. 6, 003; Inwerkingtreding : 31-05-2022>
Corrigerende maatregelen
```

### public-procurement-act-2016 p-05ef94cff7628ce3e4929b6c (cited by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 70.[1 § 1.]1 Elke kandidaat of inschrijver die in een van de in de artikelen 67 of 69 bedoelde situaties verkeert, mag bewijzen dat de maatregelen die hij heeft genomen voldoende zijn om zijn betrouwbaarheid aan te tonen ondanks de toepasselijke uitsluitingsgrond. Als de aanbestedende overheid dat bewijs toereikend acht, wordt de betrokken kandidaat of inschrijver niet uitgesloten van de plaatsingsprocedure.
Hiertoe bewijst de kandidaat of inschrijver [1 ...]1 dat hij eventuele schade als gevolg van strafrechtelijke inbreuken of fouten heeft betaald of heeft toegezegd te zullen vergoeden, dat hij de feiten en omstandigheden heeft opgehelderd door actief mee te werken met de onderzoekende autoriteiten en dat hij concrete technische, organisatorische en personeelsmaatregelen heeft genomen die geschikt zijn om verdere strafrechtelijke inbreuken of fouten te voorkomen.
De door de kandidaat of inschrijver genomen maatregelen worden beoordeeld met inachtneming van de ernst en de bijzondere omstandigheden van de strafrechtelijke inbreuken of de fout. Het betreft in alle gevallen een door de aanbestedende overheid te nemen beslissing die zowel op materieel als formeel vlak moet gemotiveerd worden. Wanneer de maatregelen onvoldoende worden geacht, worden aan de ondernemer de redenen daarvoor medegedeeld.
Een ondernemer die bij rechterlijke beslissing met kracht van gewijsde is uitgesloten van deelneming aan plaatsingsprocedures of procedures voor de gunning van concessies mag gedurende de duur van de uitsluiting als gevolg van die beslissing geen gebruik kunnen maken van de in dit artikel geboden mogelijkheid in de lidstaten waar het vonnis van kracht is.
[1 § 2. Voor de in artikel 67 bedoelde uitsluitingsgronden, geeft de kandidaat of inschrijver, bij aanvang van de procedure, op eigen initiatief aan of hij de in de eerste paragraaf bedoelde corrigerende maatregelen heeft genomen.
De aanbestedende overheid geeft in de opdrachtdocumenten aan dat de onderhavige paragraaf van toepassing is.
§ 3. Wanneer de aanbestedende overheid overweegt om een in artikel 69 bedoelde uitsluitingsgrond in te roepen, geeft hij aan de kandidaat of inschrijver de mogelijkheid om de in de eerste paragraaf bedoelde corrigerende maatregelen aan te dragen in de loop van de plaatsingsprocedure. Dit is eveneens het geval indien de betreffende kandidaat of inschrijver geen verwijzing heeft opgenomen naar corrigerende maatregelen in zijn in artikel 73 bedoelde Uniform Europees Aanbestedingsdocument.
De aanbestedende overheid kan in de opdrachtdocumenten afwijken van het eerste lid en aldus vereisen dat de corrigerende maatregelen op eigen initiatief van de kandidaat of inschrijver worden gemeld bij aanvang van de plaatsingsprocedure. In dit geval vermeldt de aanbestedende overheid in de opdrachtdocumenten voor welke van de in artikel 69 bedoelde uitsluitingsgronden deze afwijking van toepassing is en kan hij de draagwijdte van de afwijking nader bepalen. Indien de kandidaat of inschrijver in het licht van de in artikel 69 en de in de opdrachtdocumenten verschafte inlichtingen echter niet kan vaststellen of de uitsluitingsgrond die de aanbestedende overheid overweegt in te roepen van toepassing kan zijn, is het eerste lid van toepassing.]1
----------
(1)<W 2022-05-18/03, art. 7, 003; Inwerkingtreding : 31-05-2022>
Selectiecriteria
```

### public-procurement-act-2016 p-fda56fc67e1bde69dc46bd2f (context by lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a)

```text
Art. 71. Het selectiecriterium of de selectiecriteria kunnen betrekking hebben op :
1° geschiktheid om de beroepsactiviteit uit te oefenen; en/of
2° de economische en financiële draagkracht; en/of
3° de technische en beroepsbekwaamheid.
De aanbestedende overheid mag alleen deze criteria als voorwaarde voor deelname opleggen aan de kandidaten en inschrijvers. Zij beperken deze voorwaarden tot die welke kunnen garanderen dat een kandidaat of inschrijver over de juridische en financiële middelen en de technische bekwaamheden en beroepsbekwaamheden beschikt om de te gunnen opdracht uit te voeren. Alle voorwaarden houden verband met en staan in verhouding tot het voorwerp van de opdracht.
De Koning geeft nadere invulling aan de modaliteiten voor het vaststellen van deze voorwaarden.
Rechtsopvolging van een natuurlijke persoon door een rechtspersoon in de loop van de procedure
```

### pc124-cao-2026-07-02-rest-days p-ee08ed2f68b95b4bcaf935f1 (context by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
FEDERALE OVERHEIDSDIENST SERVICE PUBLIC FEDERAL
Werkgelegenheid, Arbeid Emploi, Travail et
en Sociaal Overleg Concertation sociale
Algemene Directie Collectieve Arbeidsbetrekkingen Direction générale Relations collectives de travail
Afdeling van het sectoraal overleg Division de la concertation sectorielle
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n° 200903/CO/124 CAO nr. 200903/CO/124
du 02/07/2026 van 02/07/2026
Correction dans les deux langues : Verbetering in beide talen :
- A l'article 8 points 1° et 2°, la référence à l'ar­ - In artikel 8, punten 1° en 2° moet de verwij­
ticle 3, (...)" doit être remplacé par "article 7, zing naar "artikel 3,(...)" worden vervangen
(...)". door "artikel 7,(...)".
- A l'article 14, point 5, la référence à l'"article 11" - In artikel 14, punt 5 moet volgens de verwij­
doit être remplacé par "article 15". zing naar "artikel 11" worden vervangen door
"artikel 15".
Décision du Beslissing van
24NOV.2026
Neerlegging-Dépôt: 09/07/2026
Regist-Enregistr.: 16/07/2026
```

### pc124-cao-2026-07-02-rest-days p-3083ccfa31ebbd64494e812b (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
N°: 200903/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 2juli 2026 2 juillet 2026
Arbeidsduurvermindering Réduction de la durée du travail
Hoofdstuk 1-Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2026-07-02-rest-days p-153ebf54326a9a1a58166e7b (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is vantoepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder: entend par:
Arbeiders: de arbeiders en arbeidsters; Ouvriers : les ouvriers et les ouvrières ;
Constructiv: het fonds voor Constructiv: le fonds de sécurité
bestaanszekerheid opgericht voor de sector d'existence institué pour le secteur de la
van het bouwbedrijf (PC 124). construction (CP 124).
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
Hoofdstuk 2 - Arbeidsduurvermindering Chapitre 2 - Réduction de la durée du
travail
```

### pc124-cao-2026-07-02-rest-days p-050ea9750804db43f089030d (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de
vastgesteld in toepassing van artikel 2 van het repos fixé en application de l'article 2 de l'arrêté
koninklijk besluit nr. 213van 26 september 1983 royal n° 213 du 26 septembre 1983 relatif à la
betreffende de arbeidsduur in de durée du travail dans les entreprises
ondernemingen die onder het Paritair Comité ressortissant à la Commission paritaire de la
voor het Bouwbedrijf ressorteren, hebben de bij Construction, les ouvriers visés à l'article 1er ont
```

### pc124-cao-2026-07-02-rest-days p-765ef5c26c137eee7503429b (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
artikel 1 bedoelde arbeiders recht op 6 droit à 6 jours de repos pour chaque année de la
rustdagen voor elkjaarin de periode 2027-2028. période 2027-2028.
```

### pc124-cao-2026-07-02-rest-days p-16b28aaf460b2aeeee17c393 (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 3. Voor 2027 moeten de rustdagen Article 3. Pour 2027, les jours de repos visés à
bedoeld in artikel 2 genomen worden op de l'article 2 doivent être pris aux dates suivantes :
volgende data:
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 1
Regime A: RégimeA:
Dinsdag 30 maart 2027; Le mardi 30 mars 2027;
Woensdag 31 maart 2027; Le mercredi 31 mars 2027;
Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;
Woensdag 29 december 2027; Le mercredi 29 décembre 2027 ;
Donderdag 30 december 2027; Le jeudi 30 décembre 2027;
Vrijdag 31 december 2027. Le vendredi 31 décembre 2027.
Regime B: Régime B :
Dinsdag 4 mei 2027; Le mardi 4 mai 2027 ;
Woensdag 5 mei 2027; Le mercredi 5 mai 2027;
Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;
Woensdag 29 december 2027; Le mercredi 29 décembre 2027 ;
Donderdag 30 december 2027; Le jeudi 30 décembre 2027 ;
- Vrijdag 31 december 2027. Le vendredi 31 décembre 2027.
Het regime A is van toepassing op de arbeiders, Le régime A s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
```

### pc124-cao-2026-07-02-rest-days p-ef14e3b6199bdd0c02ca804d (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
vestigingseenheden, gelegen in het Vlaamse d'établissement, situées dans la Région
Gewest en in de gemeenten die behoren tot de Flamande et dans les communes relevant de la
Duitstalige Gemeenschap, van de Communauté germanophone, des entreprises
visées à l'article 1er, sauf dérogation déterminée
ondernemingen bedoeld in artikel 1, behoudens
au niveau de l'entreprise conformément à
afwijking bepaald op ondernemingsvlak
l'article 4 de cette convention collective de
overeenkomstig artikel 4 van deze collectieve
travail.
arbeidsovereenkomst.
Het regime B is van toepassing op de arbeiders, Le régime B s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
vestigingseenheden, gelegen in het Waalse d'établissement situées dans la Région
Gewest (met uitzondering van de gemeenten die Wallonne des entreprises visées à l'article 1er (à
behoren tot de Duitstalige Gemeenschap), van l'exception des communes relevant de la
Communauté germanophone), sauf dérogation
de ondernemingen bedoeld in artikel 1,
déterminée au niveau de l'entreprise
behoudens afwijking bepaald op ondernemings­
```

### pc124-cao-2026-07-02-rest-days p-e72824f537129fe39b9fc29e (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
conformément à l'article 4 de cette convention
vlak overeenkomstig artikel 4 van deze
collective de travail.
collectieve arbeidsovereenkomst.
Voor de arbeiders, bedoeld in artikel 1, die Pour les ouvriers visés à l'article 1er qui sont
tewerkgesteld zijn in de vestigingseenheden, occupés dans les unités d'établissement
gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des
ondernemingen bedoeld in artikel 1, wordt het entreprises visées à l'article 1er, le régime
toepasselijke regime (A of B) bepaald op applicable (A ou B) est déterminé au niveau de
l'entreprise conformément à l'article 5 de cette
ondernemingsvlak overeenkomstig artikel 5 van
convention collective de travail.
deze collectieve arbeidsovereenkomst.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 2
```

### pc124-cao-2026-07-02-rest-days p-78edadedb095c624f30e634f (context by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 4. Wanneer voor de rustdagen voor 2027 Article 4. Lorsque pour les jours de repos pour
regime A of B van toepassing is volgens artikel 3 2027, le régime A ou B est applicable selon
van deze collectieve arbeidsovereenkomst, kan l'article 3 de cette convention collective de
op ondernemingsvlak gekozen worden voor de travail, il est possible, au niveau de l'entreprise,
toepassing van het andere regime mits d'opter pour l'application de l'autre régime
toepassing van de volgende modaliteiten: moyennant le respect des modalités suivantes :
• Indien er een syndicale afvaardiging • S'il y a une délégation syndicale dans
aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise
samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale
syndicale afvaardiging beslist tegen dans un accord écrit pour le 1er décembre
1 december 2026; 2026;
• Is er geen syndicale afvaardiging, dan moet • S'il n'y a pas de délégation syndicale,
de werkgever, indien hij het andere regime l'employeur, s'il souhaite appliquer l'autre
wenst toe te passen, daartoe een beslissing régime, doit prendre une décision avant le 1er
nemen voor 1 december 2026 en een bericht décembre 2026 et afficher un avis reprenant
met deze beslissing aanplakken in de cette décision dans les locaux de
lokalen van de onderneming voor 15 l'entreprise avant le 15 décembre 2026.
december 2026;
• De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de
het akkoord of de beslissing om het andere l'accord ou de la décision d'appliquer l'autre
```

### pc124-cao-2026-07-02-rest-days p-8e796c9308e33012be9f24c4 (context by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 18. Indien de arbeider in de Article 18. Si au cours de la période de
referteperiode bij meerdere werkgevers was référence, l'ouvrier a été occupé chez plusieurs
tewerkgesteld, wordt er enkel overgegaan tot employeurs, la récupération se fait uniquement
terugvordering bij die werkgever(s) bij wie er een chez le(s) employeur(s) chez le(s)quel(s) il y a eu
overmatig gebruik van economische une utilisation excessive du chômage
werkloosheid geweest is voor de betrokken économique pour l'ouvrier concerné dans la
arbeider in de referteperiode. période de référence.
Er is een overmatig gebruik van economische Il y a une utilisation excessive du chômage
werkloosheid in de zin van vorig lid wanneer het économique au sens de l'alinéa précédent
resultaat van de volgende formule groter of gelijk lorsque le résultat de la formule suivante est
is aan 0,2185: égal ou supérieur à 0,2185 :
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal dagen DmfA bij WG -vakantiedagen - rustdagen Nombre de jours Dmfa EMPL-jours vacances -jours repos
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 8
Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit :
berekend:
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal vergoede dagen € 60 x---------------------- —------------------------------ Nombre de jours indemnisés € 60 x —------- ---------------------- ------------- ----- —
Aantal dagen eco in referteperiode Nombre de jours eco dans période de réf.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2026-07-02-rest-days p-df0c2846f757a89324db3862 (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 19. Deze collectieve arbeidsovereen­ Article 19. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le
verstrijkt op 31 december 2028. 31 décembre 2028.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 9
```

### pc124-cao-2026-07-02-rest-days p-484d43d3114f13e8a1ad6189 (context by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 6. Voor 2028 moeten de rustdagen Article 6. Pour 2028, les jours de repos visés à
bedoeld in artikel 2 genomen worden op de l'article 2 doivent être pris aux dates suivantes :
volgende data:
Dinsdag 31 oktober 2028; Le mardi 31 octobre 2028 ;
Donderdag 2 november 2028; Le jeudi 2 novembre 2028 ;
Vrijdag 3 november 2028; Le vendredi 3 novembre 2028 ;
Woensdag 27 december 2028; Le mercredi 27 décembre 2028 ;
Donderdag 28 december 2028; Le jeudi 28 décembre 2028 ;
Vrijdag 29 december 2028. Le vendredi 29 décembre 2028.
```

### pc124-cao-2026-07-02-rest-days p-dbaf41ad8bc31479443fefae (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 7. Het is verboden de bij artikel 1 Article 7. Il est interdit d'occuper des ouvriers
bedoelde arbeiders gedurende de rustdagen visés à l'article 1er pendant les jours de repos
bepaald bij de artikelen 3 en 6 tewerk te stellen. prévus par les articles 3 et 6.
In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers
gedurende deze rustdagen worden peuvent être occupés pendant ces jours de
tewerkgesteld: repos :
1° Wanneer de ondernemingen waarin ze 1° Lorsque les entreprises dans lesquelles ils
tewerkgesteld zijn, gewoonlijk een periode sont occupés connaissent habituellement
van intense activiteit kennen op het ogenblik une période d'intense activité à l'époque de
van de toekenning van de rustdagen; l'octroi des jours de repos ;
2° Wanneer zij belast zijn met de klantendienst 2° Lorsqu'ils sont chargés du service à la
bij handelaars in bouwmaterialen, met clientèle des négociants en matériaux de
uitzondering van het vervoer; construction, à l'exclusion du transport ;
3° In de gevallen waar arbeid op zondag is 3° Dans les cas où le travail est autorisé le
toegestaan bij artikel 12 van de Arbeidswet dimanche en vertu de l'article 12 de la loi du
van 16 maart 1971. 16 mars 1971 sur le travail.
```

### pc124-cao-2026-07-02-rest-days p-a94bf975356e4547e441caec (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 8. De arbeiders die gedurende de Article 8. Les ouvriers occupés au travail
rustdagen bepaald bij de artikelen 3 en 6 worden pendant les jours de repos prévus aux articles 3
tewerkgesteld, hebben recht op inhaalrust. Deze et 6 ont droit au repos compensatoire. Ces jours
inhaalrustdagen moeten worden toegekend: de repos compensatoire doivent être octroyés :
1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours
waarop arbeid werd verricht, in het geval de duquel il a été travaillé, dans le cas où
tewerkstelling is gebeurd in toepassing van l'occupation au travail s'est faite en
artikel9,tweede lid, 1°; application de l'article @, alinéa 2, 1°;
7 1
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 4
2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au
arbeid werd verricht, in het geval de cours duquel il a été travaillé, dans les cas
tewerkstelling is gebeurd in toepassing van où l'occupation au travail s'est faite en
```

### pc124-cao-2026-07-02-rest-days p-4b8091147951353753ffdd62 (context by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
artikel 3,tweede lid, 2° en 3°. application de l'article 3, alinéa 2,2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, Lorsque le contrat de travail prend fin,
moet de werkgever het aantal niet-toegekende l'employeur doit mentionner sur le certificat de
inhaalrustdagen vermelden op het bewijs van chômage complet C4 le nombre de jours de
volledige werkloosheid C4. repos compensatoire qui n'ont pas été octroyés.
```

### pc124-minimum-wages-2026 p-725db387d7dcc078637b1cec (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
NL
FR
Andere informatie en diensten van de overheid: www.belgium.be
Databank minimumlonen
Info
Bevoegdheidsgebied
CAO Zoeken
Detachering
Contact
```

### pc124-minimum-wages-2026 p-f05d945692af1c368dbca72d (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Paritair Comité 1240000: BOUWBEDRIJF
afdrukken
Inwerkingtreding 01/10/2026 Toon historiek Paritair Comité.
( Laatst bewerkt: 08/10/2026 )
Indexatie met 0,834833% in 10/2026.
In geval van indexatie in toepassing van de sectorale CAO’s worden enkel de minimumlonen geïndexeerd.
Afschaffing specifiek studentenbarema op 1/2024. Het minimumloon voor studenten wordt vastgesteld op basis van het uurloon van cat.I. De indexatie van de loontoeslag voor gepresteerde uren binnen de sector van de petrochemische bedrijven, van de huisvestings- en voedingskostenvergoeding.
Voor de ondernemingen waar de betalingsperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onderstaande minimumlonen gelden voor arbeiders tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten. Voor arbeiders onderworpen aan de deeltijdse leerplicht gelden andere bepalingen.
De lonen van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld (met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken), en van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden, worden geregeld in andere overeenkomsten dan die waarvan de lonen hier worden vermeld.
```

### pc124-minimum-wages-2026 p-535ece6e007827b015d42115 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Inhoudstafel
1. LONEN : MEERDERJARIGEN
2. LONEN : JONGEREN ONDERWORPEN AAN DE DEELTIJDSE LEERPLICHT
4. LONEN : PREMIES
5. LONEN : VERGOEDINGEN KOST EN HUISVESTING
6. LONEN : Studenten
```

### pc124-minimum-wages-2026 p-6eac5af87b072bbd76189866 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
6. LONEN : Studenten
Minimum uurloon 16,1755
↑ Top
X
CAO's van toepassing op het loonbarema
beloning van de arbeiders onderworpen aan de deeltijdse leerplicht
Nummer paritair comité: 1240000
Benaming paritair comité: BOUWBEDRIJF
Datum ondertekening: 14/05/2009
Einde geldigheidsduur:
Neerleggingsdatum: 25/05/2009
Registratiedatum: 03/08/2009
Registratienummer: 93292
Datum bericht van neerlegging Belgisch Staatsblad: 14/08/2009
Algemeen verbindend verklaring gevraagd: Ja
Datum koninklijk besluit: 28/04/2010
Datum Belgisch Staatsblad: 16/06/2010
inforco.col.subjects: JONGERENLONEN (NIET STUDENTENLONEN), LONEN, JONGE WERKNEMERS: LONEN
Sluiten
X
```

### pc124-minimum-wages-2026 p-8ef5530aac2a40f14c624623 (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
CAO's van toepassing op het loonbarema
loon- en arbeidsvoorwaarden
Nummer paritair comité: 1240000
Benaming paritair comité: BOUWBEDRIJF
Toepassingsgebied: werkliedenpersoneel in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken
Datum ondertekening: 13/06/2013
Einde geldigheidsduur:
Neerleggingsdatum: 28/06/2013
Registratiedatum: 10/07/2013
Registratienummer: 116029
Datum bericht van neerlegging Belgisch Staatsblad: 06/08/2013
Algemeen verbindend verklaring gevraagd: Ja
Datum koninklijk besluit: 21/02/2014
Datum Belgisch Staatsblad: 05/08/2014
inforco.col.subjects: ALLE PREMIES EN VERGOEDINGEN VOOR DE ACTIEVE WERKNEMER, FUNCTIECLASSIFICATIE, MINIMUMUUR- EN MAANDLONEN, NACHTARBEID (EXCL. E-COMMERCE), PREMIE EIGEN AAN DE SECTOR OF AAN DE ONDERNEMING, SYNDICALE AFVAARDIGING, SYNDICALE AFVAARDIGING, WERKKLEDIJ, ARBEID TIJDENS WEEKENDS EN OP FEESTDAGEN (EXCL. E-COMMERCE), OVERUREN - VERGOEDING EN/OF RECUPERATIE, OVERLOON, WACHTTIJD, WACHTTIJD - PREMIE, LONEN, ALTERNATIEVE VOORDELEN EN BELONINGSWIJZEN (EXCL. PREMIES, CHEQUES, BON, FUNCTIECLASSIFICATIE, PLOEGEN- EN NACHTARBEID, KOSTENVERGOEDINGEN (EXCL. VERPLAATSINGSKOSTEN), PREMIE EIGEN AAN DE SECTOR OF AAN DE ONDERNEMING, ARBEID TIJDENS WEEKENDS EN OP FEESTDAGEN, ARBEIDSDUURFLEXIBILITEIT, OVERUREN, WERKING ONDERNEMING/OVERLEGORGANEN, SYNDICALE AFVAARDIGING
Sluiten
X
CAO's van toepassing op het loonbarema
sectorale loonschalen
Nummer paritair comité: 1240000
```

### pc124-minimum-wages-2026 p-657514fd8c67748467b9cd31 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Benaming paritair comité: BOUWBEDRIJF
Toepassingsgebied: delen van ondernemingen die werken uitvoeren die niet gerekend wordentot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen
Datum ondertekening: 12/06/2014
Einde geldigheidsduur:
Neerleggingsdatum: 20/06/2014
Registratiedatum: 19/08/2014
Registratienummer: 123027
Datum bericht van neerlegging Belgisch Staatsblad: 18/09/2014
Algemeen verbindend verklaring gevraagd: Ja
Datum koninklijk besluit: 10/04/2015
Datum Belgisch Staatsblad: 06/05/2015
inforco.col.subjects: LOONSVERHOGINGEN, MINIMUMUUR- EN MAANDLONEN, INDEXERINGSBEPALINGEN, JONGERENLONEN (NIET STUDENTENLONEN), STUDENTENLONEN, LONEN, JONGE WERKNEMERS: LONEN
Sluiten
X
CAO's van toepassing op het loonbarema
arbeiderscategorieën
Nummer paritair comité: 1240000
Benaming paritair comité: BOUWBEDRIJF
Toepassingsgebied: ook van toepassing op delen van ondernemingen die werken uitvoeren die niet gerekend wordentot het bouwbedrijf, maar die in wezen bijdragentot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen
Datum ondertekening: 12/06/2014
```

### pc124-cao-2013-06-13-dredging-conditions p-ec46a32fd3561b59ab9ebe70 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Neerlegging-Dépôt: 28/06/2013
Regist.-Enregistr.: 10/07/2013
N°: 116029/C0/124
PARITAIR CONTE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 13 juni 2013 CCT du 13 juin 2013
Vaststelling van specifieke Fixation des dispositions
bepalingen met betrekking tot de spécifiques s'appliquant aux
tewerkstelling van arbeiders in de ouvriers occupés par des
ondernemingen waarvan de entreprises dont l'activité
gewone activiteit bestaat in het habituelle est l'exécution de
uitvoeren van baggerwerken travaux de dragage
```

### pc124-cao-2013-06-13-dredging-conditions p-f417fa8d68d52dfbec6b85a3 (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article t er . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail, est d'application aux employeurs et aux
van de ondernemingen, behorend tot het Paritair ouvriers qui ressortissent à la Commission Paritaire
Comité voor het Bouwbedrijf, waarvan de gewone de la Construction, dont l'activité habituelle est
activiteit bestaat in het uitvoeren van baggerwerken. l'exécution de travaux de dragage.
Hoofdstuk 1 — Minimumleeftijd Chapitre 1 — Age minimum
```

### pc124-cao-2013-06-13-dredging-conditions p-df2b300056cda7bb14eea197 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 2. Jeugdige arbeiders beneden 16 jaar Article 2. Les jeunes ouvriers de moins de 16 ans ne
mogen niet aan boord van baggermaterieel peuvent pas être occupés à bord du matériel de
tewerkgesteld worden. dragage.
Hoofdstuk 2 — Loon- en arbeidsvoorwaarden Chapitre 2 — Salaires et conditions de travail
```

### pc124-cao-2013-06-13-dredging-conditions p-07f377dc2c14d722ea25c5d5 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 22. Alle voornoemde bepalingen doen geen Article 22. Toutes les dispositions précitées ne
afbreuk aan de algemeen reeds van toepassing peuvent porter préjudice à la législation générale
zijnde wetgeving en vigerende bepalingen ter zake. déjà d'application et autres dispositions en vigueur
en la matière.
Hoofdstuk 5 — lnwerkingtreding Chapitre 5 — Entrée en vigueur
```

### pc124-cao-2013-06-13-dredging-conditions p-fddad3cf716c63b397b7017a (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 23. Deze cao treedt in werking op 1 augustus Article 23. La présente convention collective de
2013. travail entre en vigueur le l e ' août 2013.
Zij vervangt de cao van 10 januari 2013 tot vast- Elle remplace la CCT du 10 janvier 2013 fixant des
stelling van specifieke bepalingen met betrekking tot dispositions spécifiques s'appliquant aux ouvriers
de tewerkstelling van arbeiders in de ondernemingen occupés par des entreprises dont l'activité habituelle
waarvan de gewone activiteit bestaat in het uitvoeren est l'exécution de travaux de dragage (numéro
van baggerwerken (registratienummer: 113954/C0/ d'enregistrement: 113954/C0/1240000).
1240000).
Deze cao wordt gesloten voor onbepaalde duur, met La présente convention est conclue pour une durée
dien verstande dat ze te allen tijde kan worden indéterminée, étant entendu qu'elle peut être, en tout
aangepast aan bepalingen van andere in het Paritair temps, mise en correspondance avec les dispositions
Comité voor het Bouwbedrijf gesloten collectieve d'autres conventions collectives de travail conclues
arbeidsovereenkomsten. au sein de la Commission paritaire de la
Construction.
CAO — Baggerwerken — 13/06/2013 — CCT — Travaux de dragage — 8
d ". . ......... ..................... ... ... ...... ............ ...................................................................................... •
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties
achtneming van een opzeggingstermijn van 6 moyennant un préavis de six mois notifié par lettre
maanden. De opzegging wordt betekend bij recommandée adressée au Président de la
aangetekend schrijven, gericht aan de Voorzitter van Commission paritaire de la Construction.
```

### pc124-cao-2013-06-13-dredging-conditions p-843e9779ca542f25a95fdfe2 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
het Paritair Comité voor het Bouwbedrijf.
CAO — Baggerwerken — 13/06/2013 — CCT — Travaux de dragage — 9
```

### pc124-cao-2013-06-13-dredging-conditions p-187ebc2438781e8ef3f6fd9f (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 4. Het bon van de arbeiders wordt als volgt Article 4. Le salaire des ouvriers est fixé comme suit:
vastgesteld:
Scheepstypes: Types d'engins:
• Hopperzuigers: • Suceuses-porteuses automotrices:
Functies Categorieén Fonctions Catégories
Eerste stuurman IV + 15% Premier officier IV + 15%
Eerste WTK IV + 10% Premier mécanicien IV + 10%
Tweede stuurman, tweede Officier en second,
IV IV
WTK mécanicien en second
Pijpman III + 5% Pipeman III + 5%
Derde WTK III + 3% Troisième mécanicien III + 3%
Bootsman III Maître d'équipage III
Matroos, smeerder Il + 5% Matelot, graisseur II + 5%
Bij een tewerkstelling in een ploegensysteem waarbij Lors d'un travail dans un système d'équipes, les
de functies van kapitein of HWTK uitgeoefend fonctions de capitaine ou de mécanicien en chef
worden door werknemers met een arbeidersstatuut, étant exécutées par des travailleurs à statut
hebben deze werknemers gedurende deze periode d'ouvrier, lesdits travailleurs ont droit, durant cette
recht op het uurloon van eerste stuurman + 10% période, au salaire horaire de premier officier + 10%
(voor de functie van kapitein) of eerste WTK + 10% (pour la fonction de capitaine) ou de premier
```

### pc124-cao-2013-06-13-dredging-conditions p-637b9f57f2678e79518c7936 (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
(voor de functie van HWTK). mécanicien + 10% (pour la fonction de mécanicien
en chef).
• Cutterzuigers van 1.500 PK en meer en bag- • Cutters de 1.500 CV et plus et dragues à godets
germolens van 600 liter en meer emmerinhoud: de 600 litres et plus:
Functies Categorieén Fonctions Catégories
Eerste cutter- of eerste
IV + 10% Chef de drague IV + 10%
molenbaas
Eerste WTK IV + 10% Premier mécanicien IV + 10%
Tweede cutter- of tweede IV
IV Chef de drague adjoint
molenbaas
Tweede WTK IV Mécanicien en second IV
Derde WTK III + 3% Troisième mécanicien III + 3%
Maître d'équipage ou chef
Bootsman of achterman III III
de treuil arrière
Matroos, smeerder Il + 5% Matelot, graisseur Il + 5%
• Cutterzuigers van minder dan 1.500 PK en bag- • Cutters de moins de 1.500 CV et dragues à
germolens van minder dan 600 liter godets de moins de 600 litres:
```

### pc124-cao-2013-06-13-dredging-conditions p-654ffba2f48510e762d16c0b (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
emmerinhoud:
Functies Categorieén Fonctions Catégories
Eerste cutter- of eerste
IV + 5% Chef de drague IV + 5%
molenbaas
Eerste WTK IV + 5% Premier mécanicien IV + 5%
Tweede cutter- of tweede III
III + 5% Chef de drague adjoint + 5%
molenbaas
Tweede WTK III + 5% Mécanicien en second III + 5%
Derde WTK III + 3% Troisième mécanicien III + 3%
Maître d'équipage ou III
Bootsman of achterman III
chef de treuil arrière
Matroos, smeerder Il + 5% Matelot, graisseur Il + 5%
CAO - Baggerwerken - 13/06/2013 - CCT - Travaux de dragage - 2
• Zelfvarende bakken en sleepboten: • Chalands automoteurs et remorqueurs:
Functies Categorieën Fonctions Catégories
Schipper, motorist IV Batelier, motoriste IV
Matroos, smeerder Il + 5% Matelot, graisseur Il + 5%
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-e1bce366edea9824e1ae2bd4 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Cutterzuigers van minder dan 1 500 PK en baggermolens van minder dan 600 liter emmerinhoud :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 5 pct./p.c.
Eerste WTK - Premier mécanicien IV + 5 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint III + 5 pct./p.c.
Tweede WTK - Mécanicien en second III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Zelfvarende bakken en sleepboten :
Functies - Fonctions
Categorieën - Catégories
Schipper, motorist - Batelier, motoriste IV
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Matroos - Matelot II
- Bakkenzuigers :
```

### pc124-dredging-binding-royal-decree-2014-02-21-fr p-77df2446dc12d4b6f9701cff (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Article 1er. Est rendue obligatoire la convention collective de travail du 13 juin 2013, reprise en annexe, conclue au sein de la Commission paritaire de la construction, relative à la fixation de dispositions spécifiques s'appliquant aux ouvriers occupés par des entreprises dont l'activité habituelle est l'exécution de travaux de dragage.
```

### pc124-dredging-binding-royal-decree-2014-02-21-fr p-f1add0623ade89446129103a (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 2. Le ministre qui a l'Emploi dans ses attributions est chargé de l'exécution du présent arrêté.
Donné à Bruxelles, le 21 février 2014.
PHILIPPE
Par le Roi :
La Ministre de l'Emploi,
Mme M. DE CONINCK
_______
Note
(1) Référence au Moniteur belge :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Annexe
Commission paritaire de la construction
Convention collective de travail du 13 juin 2013
Fixation de dispositions spécifiques s'appliquant aux ouvriers occupés par des entreprises dont l'activité habituelle est l'exécution de travaux de dragage (Convention enregistrée le 10 juillet 2013 sous le numéro 116029/CO/124)
```

### pc124-dredging-binding-royal-decree-2014-02-21-fr p-f5335060b0bb55e8985d12a0 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Article 1er. La présente convention collective de travail est d'application aux employeurs et aux ouvriers qui ressortissent à la Commission paritaire de la construction, dont l'activité habituelle est l'exécution de travaux de dragage.
CHAPITRE Ier. - Age minimum
```

### pc124-dredging-binding-royal-decree-2014-02-21-fr p-621c5d5cf70b7768fec23b45 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 3. Ce chapitre, pris en exécution de l'article 3 de la convention collective de travail conclue au sein de la Commission paritaire de la construction, relative aux conditions de travail, appelée ci-après "convention collective", régit les conditions de travail des ouvriers occupés à bord du matériel de dragage, quelle que soit la nature des travaux effectués. Ce chapitre régit également les conditions de travail des ouvriers occupés à la déverse après confection des digues, à l'exclusion de ceux occupés à la préparation de la déverse et au surhaussement des digues.
Les cas non visés par la présente convention collective de travail complémentaire tombent sous l'application de la convention collective.
```

### pc124-dredging-binding-royal-decree-2014-02-21-fr p-8a7e0cfa6edf5cddeb1b90b1 (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 4. Le salaire des ouvriers est fixé comme suit :
Types d'engins :
- Suceuses-porteuses automotrices :
Functies - Fonctions
Categorieën - Catégories
Eerste stuurman - Premier officier IV + 15 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede stuurman, tweede WTK - Officier en second, mécanicien en second IV
Pijpman - Piperman III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman - Maître d'équipage III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Lors d'un travail dans un système d'équipes, les fonctions de capitaine ou de mécanicien en chef étant exécutées par des travailleurs à statut d'ouvrier, lesdits travailleurs ont droit, durant cette période, au salaire horaire de premier officier + 10 p.c. (pour la fonction de capitaine) ou de premier mécanicien + 10 p.c. (pour la fonction de mécanicien en chef).
- Cutters de 1 500 CV et plus et dragues à godets de 600 litres et plus :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 10 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint IV
Tweede WTK - Mécanicien en second III
```

### pc124-dredging-binding-royal-decree-2014-02-21-fr p-5c7e4bf3e9de249b11a96896 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Cutters de moins de 1 500 CV et dragues à godets de moins de 600 litres :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 5 pct./p.c.
Eerste WTK - Premier mécanicien IV + 5 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint III + 5 pct./p.c.
Tweede WTK - Mécanicien en second III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Chalands automoteurs et remorqueurs :
Functies - Fonctions
Categorieën - Catégories
Schipper, motorist - Batelier, motoriste IV
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Matroos - Matelot II
- Suceuses-refouleuses de chalands :
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-a1d75ec1ff6129b17ca663a6 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 8. Het personeel tewerkgesteld op stilliggend materieel of op materieel in herstelling, behoudt het loon van zijn categorie.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-de596aa1e535c9f47289e1d2 (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 9. a) De arbeiders van wacht aan boord ontvangen een vergoeding gelijk aan het aantal wachturen, vermenigvuldigd met het uurloon van de arbeider van categorie II, vastgesteld door de collectieve overeenkomst, verhoogd met 5 pct. behalve wanneer de wacht gedaan wordt in stromen, rivieren en kanalen bevaarbaar voor schepen van 650 ton en minder. In dat geval wordt een vergoeding betaald gelijk aan het aantal wachturen, vermenigvuldigd met het uurloon van de arbeider van categorie I, vastgesteld in de collectieve overeenkomst.
Wanneer gedurende de wachturen bepaalde taken aan boord worden opgedragen aan een arbeider van categorie II, III of IV die met de wacht belast is, wordt de hieraan door deze arbeider bestede tijd vergoed tegen het uurloon van zijn kwalificatie.
b) In uitzonderlijke gevallen waarin een wacht aan boord overdag en 's nachts moet worden verzekerd, met andere woorden, wanneer het personeel niet werkt ten gevolge van het slecht weder of van tijdelijk stilleggen van het werk, ontvangen de met deze wacht belaste arbeiders een vergoeding gelijk aan het loon van de categorie waartoe ze behoren.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-e3793630c9eaab00312b3124 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 10. Overnachting aan boord van de in werking zijnde schepen is maar toegelaten voorzover deze schepen aan de arbeiders de normale verblijfsvoorwaarden waarborgen.
Hieruit volgt dat de elders vermelde betalingsvoorwaarden integraal van toepassing zijn, en dit zonder speciale verhogingen.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-144d8c996ebbe9f4c1eb2ab5 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 9. De werkgever moet, elke maand, een prestatiestaat aan elke Art. 9. L’employeur est, chaque mois, tenu de délivrer un état des
werknemer afleveren die, voor elke dag van deze maand en in totaal prestations à chaque travailleur reprenant, pour chaque jour de ce mois
voor alle dagen van deze maand, de volgende elementen bevat : et au total pour l’ensemble des jours de ce mois, les éléments suivants :
- het aantal effectieve gepresteerde uren; - le nombre d’heures effectivement prestées;
- het aantal uren beschikbaarheidstijd; - le nombre d’heures de disponibilité;
- het aantal uren die recht geven op een toeslag; - le nombre d’heures donnant droit à sursalaire;
- het aantal uren in te halen. - le nombre d’heures à récupérer.
HOOFDSTUK V. — Loontoeslag CHAPITRE V. — Supplément de salaire
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-cccc1acf11550cebf4167fb7 (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 10. Een loontoeslag van 10 pct. berekend op het baremieke Art. 10. Un supplément de salaire égal à 10 p.c. du taux horaire
uurloon wordt toegekend voor de arbeidsprestaties verricht voor 7 uur barémique est accordé pour les prestations effectuées avant 7 heures le
’s morgens en na 19 uur ’s avonds. matin et après 19 heures le soir.
Een loontoeslag van 25 pct. wordt toegekend voor de prestaties Un supplément de salaire égal à 25 p.c. est accordé pour les
verricht na 22 uur ’s avonds en voor 6 uur ’s morgens. Deze toeslag is prestations effectuées après 22 heures le soir et avant 6 heures le matin.
niet cumuleerbaar met de loonstoeslag zoals voorzien in de vorige lid. Ce supplément ne peut être cumulé avec le supplément de salaire visé
à l’alinéa précédant.
HOOFDSTUK VI. — Maaltijdvergoeding CHAPITRE VI. — Indemnité de repas
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6780e0cfdd15b51e9c38671c (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 11. Een maaltijdvergoeding van 5,5 EUR wordt uitbetaald Art. 11. Une indemnité de repas d’un montant de 5,5 EUR est
telkens de arbeidstijd gecumuleerd met de beschikbaarheidstijd de 9 accordée lorsque le temps de travail cumulé au temps de disponibilité
uur overschrijdt, rusttijden niet inbegrepen. dépasse 9 heures par jour, non compris les temps de repos.
Een bijkomende maaltijdvergoeding van 2,75 EUR wordt uitbetaald, Une indemnité complémentaire de repas d’un montant de 2,75 EUR
indien de arbeidstijd gecumuleerd met de beschikbaarheidtijd de est accordée lorsque le temps de travail cumulé au temps de
11 uren overschrijdt. disponibilité dépasse 11 heures par jour.
HOOFDSTUK VII. — Maatregelen inzake opleiding en veiligheid CHAPITRE VII. — Mesures en matière de formation et sécurité
```

### programme-act-2026 p-7c4e56fc5084585270ae07bf (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 65. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op alle werknemers, werkgevers en hiermee gelijkgestelde personen uit de private sector die onderworpen zijn aan alle takken van sociale zekerheid als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de werkgevers, werknemers en hiermee gelijkgestelde personen die vallen onder de regelingen betreffende de sociale zekerheid van zeelieden ter koopvaardij.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, onder de voorwaarden die Hij bepaalt, het toepassingsgebied van dit hoofdstuk uitbreiden of beperken.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector bedoeld in artikel 57, § 2, 3°, alsook op de betalende derden.
```

### programme-act-2026 p-0508e827558d43cef5ed79b5 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 66. Onverminderd de toepassing van de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van de voormelde wet van 29 juni 1981, zijn de werkgevers en betalende derden voor iedere maand in de eerste matigingsperiode aan de Rijksdienst voor Sociale Zekerheid op de door deze werkgevers en betalende derden verschuldigde lonen waarop de loonmatiging bedoeld in artikel 59 werd toegepast, een bijzondere loonmatigingsbijdrage verschuldigd ten bedrage van de helft van de opbrengst van de loonmatiging, berekend als volgt:
[[((referteloon aangepast overeenkomstig artikel 59) - (4.000 euro x (1+indexcijfer))) x prestatiebreuk x indexcijfer beperkt tot 2 procent] + [((referteloon aangepast overeenkomstig artikel 59) - (4.000 euro x (1+indexcijfer))) x prestatiebreuk x indexcijfer beperkt tot 2 procent] x globale werkgeversbijdrage]/2.
```

### programme-act-2026 p-4719469082b383c2fdae2f72 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 67. Onverminderd de toepassing van artikel 38, § 3bis en § 3vicies ter van de voormelde wet van 29 juni 1981, zijn de werkgevers en betalende derden voor iedere maand in de tweede matigingsperiode aan de Rijksdienst voor Sociale Zekerheid op de lonen waarop de loonmatiging bedoeld in artikel 60 werd toegepast, een bijzondere loonmatigingsbijdrage verschuldigd ten bedrage van de helft van de opbrengst van de loonmatiging, berekend als volgt:
[[((referteloon aangepast overeenkomstig artikel 60) - (4.000 euro aangepast overeenkomstig artikel 60 x (1+indexcijfer))) x prestatiebreuk x indexcijfer beperkt tot 2 procent] + [((referteloon aangepast overeenkomstig artikel 60) - (4.000 euro aangepast overeenkomstig artikel 60) x (1+indexcijfer))) x prestatiebreuk x indexcijfer beperkt tot 2 procent] x globale werkgeversbijdrage]/2.
```

### programme-act-2026 p-bd126c5d4d10c23d5d776219 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 68. De werkgevers en de betalende derden berekenen de bijzondere loonmatigingsbijdrage verschuldigd tijdens de eerste en tweede matigingsperiode en geven deze aan bij de Rijksdienst voor Sociale Zekerheid overeenkomstig de bepalingen van hoofdstuk IV., afdeling 1, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid samen met de bijdragen voor het betreffende kwartaal geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere loonmatigingsbijdrage bepalen.
```

### programme-act-2026 p-a34e890bd49b0a755903302c (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 69. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
```

### programme-act-2026 p-ee8f6b1ddcbc60874b6d2328 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 71. De opbrengst van de bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
```

### programme-act-2026 p-fc9508bb7ae58df5a07f76a1 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 72. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
HOOFDSTUK 3. - Geconsolideerde bijzondere loonmatigingsbijdrage
```

### programme-act-2026 p-c04341b770cb6572fc1aa2aa (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 73. Artikel 38 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, laatstelijk gewijzigd bij wet van 18 december 2025, wordt aangevuld met een paragraaf 3vicies ter, luidende:
" § 3vicies ter. A. Onverminderd de toepassing van artikel 38, § 3bis en titel 3, hoofdstuk 2, van de programmawet van 30 mei 2026, zijn de werkgevers en hiermee gelijkgestelde personen, alsook de betalende derden bedoeld in artikel 64 van de voormelde wet van 30 mei 2026 ter consolidatie van de loonmatiging bedoeld in titel 3, hoofdstuk 1, van de voormelde wet van 30 mei 2026 een geconsolideerde bijzondere loonmatigingsbijdrage verschuldigd op de door hen verschuldigde lonen die het bedrag van 4000 euro overschrijden, overeenkomstig de berekeningswijze bepaald door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad.
De Koning past, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid bedoelde bedrag van 4000 euro aan overeenkomstig het door Hem bepaalde indexmechanisme.
Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
B. De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestriële basis geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere geconsolideerde loonmatigingsbijdrage bepalen.
C. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
D. De opbrengst van de geconsolideerde bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
```

### social-security-principles-act-1981 p-314ac3c57ec1927ffae9b5a3 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
[43 § 3novodecies.
Op het saldo van het mobiliteitsbudget dat, overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget, ter beschikking wordt gesteld van de werknemer en wordt uitbetaald in geld, is de werknemer een bijzondere bijdrage verschuldigd van 38,07 pct.
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor Sociale Zekerheid, zijn van toepassing.]43
[46 § 3vicies.[56 ...]56]46
[53 § 3vicies semel. A. Vanaf 1 januari 2023 wordt een responsabiliseringsbijdrage ingesteld wanneer uitzendkrachten te vaak worden aangeworven via opeenvolgende contracten voor uitzendarbeid van zeer korte duur.
Deze responsabiliseringsbijdrage is niet van toepassing op uitzendkrachten die een rustpensioen of overlevingspensioen genieten, op een flexi-job en op gelegenheidswerknemers bij een gebruiker die behoort tot het paritaire comité voor de landbouw (PC 144), voor het tuinbouwbedrijf (PC 145) en voor het hotelbedrijf (PC 302).
B. Voor de toepassing van de huidige bepaling wordt verstaan onder:
1° de wet van 24 juli 1987: de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° opeenvolgende contracten voor uitzendarbeid van zeer korte duur: de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen;
3° gebruiker: de persoon bij wie een uitzendkracht in de zin van artikel 7, eerste lid, 3°, van de wet van 24 juli 1987 ter beschikking wordt gesteld in het kader van een contract voor uitzendarbeid zoals bedoeld in artikel 7, eerste lid, 2°, van de wet van 24 juli 1987;
4° uitzendbureau: het uitzendbureau bedoeld in artikel 7, eerste lid, 1°, van de wet van 24 juli 1987.
C. De responsabiliseringsbijdrage wordt per periode van zes maanden berekend op basis van de frequentie van de opeenvolgende contracten voor uitzendarbeid van zeer korte duur tussen dezelfde uitzendkracht en hetzelfde uitzendbureau voor tewerkstelling bij dezelfde gebruiker. Het bedrag van de responsabiliseringsbijdrage wordt als volgt vastgesteld:
- 10 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 40 maar kleiner dan of gelijk aan 59 opeenvolgende dagcontracten voor uitzendarbeid;
- 15 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 60 maar kleiner dan of gelijk aan 79 opeenvolgende dagcontracten voor uitzendarbeid;
- 30 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 80 maar kleiner dan of gelijk aan 99 opeenvolgende dagcontracten voor uitzendarbeid;
- 40 euro maal het totale aantal opeenvolgende dagcontracten voor uitzendarbeid, indien dit aantal gelijk is aan of groter dan 100 opeenvolgende dagcontracten voor uitzendarbeid.
D. De berekeningsperioden lopen van 1 januari tot en met 30 juni van het kalenderjaar, en van 1 juli tot en met 31 december van hetzelfde kalenderjaar.
E. De Rijksdienst voor Sociale Zekerheid stelt het bedrag van de responsabiliseringsbijdrage vast en int deze bij de gebruikers.
```

### social-security-principles-act-1981 p-fac2b299e90d5da30c5f3746 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
De bepalingen van het algemeen socialezekerheidsstelsel voor werknemers, zoals deze betreffende de betalingstermijnen, de toepassing van burgerlijke en strafrechtelijke sancties, de controle, de bevoegde rechter in geval van betwisting, de verjaringstermijn inzake rechtsvorderingen, de voorrechten en de mededeling van het bedrag van de schuld aan de Rijksdienst voor Sociale Zekerheid, zijn van toepassing.
De Koning kan andere voorwaarden en betaaltermijnen voor de betaling van de responsabiliseringsbijdrage door de gebruiker bepalen, met inbegrip van de vervaldag van de burgerlijke sancties.
F. De opbrengst van de bijdrage wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid van de werknemers.
G. De gebruiker kan een verzoek indienen tot gehele of gedeeltelijke terugbetaling van de responsabiliseringsbijdrage en de bijbehorende burgerlijke sancties wanneer hij aantoont dat de opeenvolgende tijdelijke contracten voor uitzendarbeid van zeer korte duur, geheel of gedeeltelijk het gevolg zijn van uitzonderlijke omstandigheden die voldoende worden gemotiveerd.
Voorafgaand aan het verzoek tot terugbetaling dient hij, na informatie en raadpleging van de ondernemingsraad, en bij ontstentenis van een ondernemingsraad, na informatie en raadpleging van de vakbondsafvaardiging, in de ondernemingen waarbinnen deze organen bestaan, ter advies een dossier in bij de Commissie van Goede diensten, opgericht bij de collectieve arbeidsovereenkomst van 8 juli 1993 in het Paritair Comité voor de uitzendarbeid.
Deze aanvraag moet eensdeels gepaard gaan met een bewijs dat de informatie en raadpleging heeft plaatsgevonden, en anderdeels, met een uiteenzetting van de uitzonderlijke omstandigheden en de redenen waarom de responsabiliseringsbijdrage niet verschuldigd is. Zonder die elementen zal de aanvraag als onvolledig worden beschouwd.
De gebruiker zal de gelegenheid krijgen om door de Commissie van Goede Diensten te worden gehoord.
De Commissie van Goede diensten maakt zijn gemotiveerd advies over aan de Rijksdienst voor Sociale Zekerheid. Dit advies is bindend.
Het vermelde verzoek tot terugbetaling wordt gericht aan de Rijksdienst voor Sociale Zekerheid, en wordt vergezeld van het advies van de Commissie van Goede diensten, samen met het dossier van de adviesaanvraag.
Bij gebrek aan de voorafgaande volledige betaling van de responsabiliseringsbijdrage en haar aanhorigheden, is de aanvraag niet ontvankelijk.]53
[52 § 3vicies bis. [59 Uit de opbrengst van de werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, maakt de Rijksdienst voor Sociale Zekerheid aan de Rijksdienst voor Arbeidsvoorziening, overeenkomstig de modaliteiten bepaald door de Koning, het gedeelte over waarvan het bedrag overeenstemt met het product van:
1° het eenmalig forfaitair budget bedoeld in artikel 39ter, § 1, eerste lid, van de voormelde wet van 3 juli 1978; en
2° het aantal werknemers voor wie tijdens de door de Koning te bepalen periode de eerste keer werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen in artikel 39ter van de voormelde wet van 3 juli 1978 bij de Rijksdienst voor Sociale Zekerheid werden aangegeven.
Het gedeelte van de werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen bedoeld in artikel 39ter van voormelde wet van 3 juli 1978 dat overblijft na de in het eerste lid bedoelde storting aan de Rijksdienst voor Arbeidsvoorziening, wordt in voorkomend geval door de Rijksdienst voor Sociale Zekerheid, overgemaakt aan de RSZ-Globaal Beheer bedoeld in artikel 5, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid van de werknemers, overeenkomstig de modaliteiten bepaald door de Koning.
Het gedeelte van het aan de Rijksdienst voor Arbeidsvoorziening gestorte bedrag dat niet voor zijn wettelijk doel wordt aangewend, wordt door de Rijksdienst voor Arbeidsvoorziening overgemaakt aan de RSZ-Globaal Beheer bedoeld in artikel 5, 2°, van de voormelde wet van 27 juni 1969, overeenkomstig de modaliteiten bepaald door de Koning.
De Rijksdienst voor Sociale Zekerheid deelt bij iedere storting aan de Rijksdienst voor Arbeidsvoorziening de volgende persoonsgegevens mee van iedere beëindigde arbeidsovereenkomst waarop de storting betrekking heeft:
1° het ondernemingsnummer van de werkgever;
2° het identificatienummer bedoeld in artikel 8, § 1, 1° of 2°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid van de werknemer;
3° de naam en voornaam van de werknemer.]59]52
[62 § 3vicies ter. A. Onverminderd de toepassing van artikel 38, § 3bis en titel 3, hoofdstuk 2, van de programmawet van 30 mei 2026, zijn de werkgevers en hiermee gelijkgestelde personen, alsook de betalende derden bedoeld in artikel 64 van de voormelde wet van 30 mei 2026 ter consolidatie van de loonmatiging bedoeld in titel 3, hoofdstuk 1, van de voormelde wet van 30 mei 2026 een geconsolideerde bijzondere loonmatigingsbijdrage verschuldigd op de door hen verschuldigde lonen die het bedrag van 4000 euro overschrijden, overeenkomstig de berekeningswijze bepaald door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad.
```

### social-security-principles-act-1981 p-72683a7678a26b353292b6ef (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
De Koning past, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid bedoelde bedrag van 4000 euro aan overeenkomstig het door Hem bepaalde indexmechanisme.
Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
B. De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestriële basis geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere geconsolideerde loonmatigingsbijdrage bepalen.
C. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
D. De opbrengst van de geconsolideerde bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. ]62
[48 § 3unvicies. De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de coronapremie bedoeld in artikel 19quinquies, § 4, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, toegekend vanaf 1 augustus 2021.
[55 De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de koopkrachtpremie bedoeld in artikel 19quinquies, § 5, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]55
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verant-woording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale zekerheid, zijn van toepassing.]48
(§ 4. De Koning kan bij een in Ministerraad overlegd besluit dat ten vroegste uitwerking heeft met ingang van 1 april 1984, de bijdragen en de bijdragevoeten bedoeld in artikel 2 van de besluitwet van 10 januari 1945 betreffende de maatschappelijke zekerheid van de mijnwerkers en ermee gelijkgestelden, en het artikel 3 van de besluitwet van 7 februari 1945 betreffende de maatschappelijke zekerheid der zeelieden ter koopvaardij, wijzigen.) <KBN287 1984-03-31/39, art. 4, 002>
(NOTA: bij arrest nr.152/2019 van 24-10-2019 (B.St. 14-11-2019, p.105647), heeft het Grondwettelijk Hof artikel 38, § 3septdecies, tweede en derde lid, zoals aangevuld bij artikel 66 van de programmawet van 25 december 2017, in zoverre de vrijstellingen van de bijdrage die erin worden beoogd, niet van toepassing zijn op de werknemers die in een mechanisme van volledige vrijstelling van prestaties zijn gestapt met toepassing van een individuele of collectieve arbeidsovereenkomst die tussen 28 september 2017 en 29 december 2017 is gesloten.
----------
(1)<W 2009-06-17/01, art. 55, 084; Inwerkingtreding : 01-01-2009>
(10)<W 2013-12-26/08, art. 95, 101; Inwerkingtreding : 01-01-2014>
(11)<W 2013-12-26/08, art. 105, 101; Inwerkingtreding : 01-01-2014>
(12)<W 2009-12-30/01, art. 89, 086; Inwerkingtreding : 10-01-2010>
(13)<W 2014-04-24/44, art. 2, 104; Inwerkingtreding : 01-01-2014>
```

### social-security-principles-act-1981 p-9ff1001e8a92d80c756ea288 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
(34)<W 2016-07-10/03, art. 36, 120; Inwerkingtreding : 01-01-2017>
(35)<W 2017-09-30/01, art. 2, 125; Inwerkingtreding : 01-01-2017>
(36)<W 2017-09-30/01, art. 5, 125; Inwerkingtreding : 01-01-2019>
(37)<W 2017-12-25/01, art. 27, 126; Inwerkingtreding : 01-01-2018>
(38)<W 2017-12-25/01, art. 28, 126; Inwerkingtreding : 01-01-2018>
(39)<W 2017-12-25/01, art. 42, 126; Inwerkingtreding : 01-01-2018>
(40)<W 2017-12-25/01, art. 66, 126; Inwerkingtreding : 01-01-2018>
(41)<W 2018-03-30/32, art. 22, 128; Inwerkingtreding : 01-01-2018>
(42)<W 2018-12-21/49, art. 66, 131; Inwerkingtreding : 01-01-2019>
(43)<W 2019-03-17/05, art. 22, 132; Inwerkingtreding : 01-03-2019>
(44)<W 2019-03-17/06, art. 11, 133; Inwerkingtreding : 01-03-2019>
(45)<W 2015-12-26/04, art. 19, 114; Inwerkingtreding : 01-01-2018>
(46)<W 2019-04-07/06, art. 21, 134; Inwerkingtreding : 29-04-2019>
(47)<W 2019-05-26/09, art. 3, 135; Inwerkingtreding : 17-06-2019> <W 2019-05-07/07, art. 10, 136; Inwerkingtreding : 01-04-2019>
(48)<W 2021-07-18/03, art. 56, 139; Inwerkingtreding : 01-08-2021>
(49)<W 2021-11-23/02, art. 7, 140; Inwerkingtreding : 15-06-2021>
(50)<W 2021-11-25/05, art. 34, 141; Inwerkingtreding : 01-10-2021>
(51)<W 2022-11-28/03, art. 1, 143; Inwerkingtreding : 01-01-2023>
(52)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
(53)<W 2022-12-26/01, art. 144, 145; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-42d67396e8f055f754387a38 (cited by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
(54)<W 2022-12-26/01, art. 170, 145; Inwerkingtreding : 09-01-2023>
(55)<W 2023-05-24/01, art. 2, 147; Inwerkingtreding : 01-05-2023>
(56)<W 2023-11-05/04, art. 1, 148; Inwerkingtreding : 03-12-2023>
(57)<W 2023-12-22/06, art. 92, 149; Inwerkingtreding : 01-01-2024>
(58)<W 2023-12-22/06, art. 181, 149; Inwerkingtreding : 01-01-2024>
(59)<W 2024-05-15/19, art. 142, 151; Inwerkingtreding : 01-04-2025>
(60)<W 2025-07-18/06, art. 81, 152; Inwerkingtreding : 01-07-2025>
(61)<W 2025-12-18/06, art. 146, 153; Inwerkingtreding : 01-07-2025>
(62)<W 2026-05-30/01, art. 73, 154; Inwerkingtreding : 01-06-2026>
(63)<W 2026-05-30/01, art. 109, 154; Inwerkingtreding : 01-07-2026>
```

### social-security-principles-act-1981 p-257daa01d24597abbcc89922 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
Art. 38bis. (Opgeheven) <W 1992-06-26/30, art. 14, 023; Inwerkingtreding : 01-07-1992>
```

### social-security-principles-act-1981 p-55fc8a3e786fbe58d706d3a7 (context by lk-d56c9991-e973-482e-a213-5946826ecaba)

```text
(14)<W 2014-05-15/35, art. 73, 105; Inwerkingtreding : 01-01-2014>
(15)<W 2009-12-23/04, art. 105, 087; Inwerkingtreding : 01-01-2010>
(16)<W 2011-04-14/06, art. 93, 091; Inwerkingtreding : 06-05-2011>
(17)<W 2011-12-28/01, art. 78, 092; Inwerkingtreding : 01-01-2012>
(18)<W 2012-03-29/08, art. 53, 094; Inwerkingtreding : 01-01-2012; Opheffing : 31-12-2012>
(19)<W 2012-06-22/02, art. 24, 095; Inwerkingtreding : 01-01-2012; Opheffing : 01-01-2016>
(20)<W 2012-06-22/02, art. 26, 095; Inwerkingtreding : 01-01-2016; zie ook art 27, L2>
(21)<W 2012-12-27/06, art. 64, 096; Inwerkingtreding : 01-01-2012>
(22)<W 2014-04-25/77, art. 53, 106; Inwerkingtreding : 01-01-2015>
(23)<W 2014-04-25/77, art. 54, 106; Inwerkingtreding : 01-01-2015>
(24)<W 2014-04-25/77, art. 57, 106; Inwerkingtreding : 01-01-2015>
(25)<KB 2015-05-26/08, art. 1, 108; Inwerkingtreding : 01-01-2016>
(26)<KB 2015-06-07/03, art. 1, 109; Inwerkingtreding : 01-04-2015>
(27)<W 2015-07-20/13, art. 13, 112; Inwerkingtreding : 01-09-2015>
(28)<W 2015-07-20/13, art. 14, 112; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 15>
(29)<W 2015-07-20/13, art. 16, 112; Inwerkingtreding : 01-09-2015>
(30)<W 2015-11-16/05, art. 16, 113; Inwerkingtreding : 01-12-2015>
(31)<W 2015-12-26/04, art. 17, 114; Inwerkingtreding : 01-04-2016>
(32)<W 2012-12-27/06, art. 66, 096; Inwerkingtreding : 01-01-2017>
(33)<W 2016-05-16/01, art. 26, 117; Inwerkingtreding : 01-04-2016>
```

### public-procurement-award-royal-decree-2017-04-18 p-e007068f5693bd9acf58c3ab (context by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 62.§ 1. De kandidaat of inschrijver die niet voldaan heeft aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen, wordt uitgesloten van de toegang tot een plaatsingsprocedure, overeenkomstig artikel 68 van de wet. De toegang tot de procedure wordt evenwel niet ontzegd aan een kandidaat of inschrijver die geen bijdrageschuld heeft van meer dan 3.000 euro of die voor die schuld uitstel van betaling heeft verkregen en de afbetalingen daarvan strikt in acht neemt.
§ 2. De aanbestedende overheid verifieert de toestand op het vlak van de sociale schulden van de kandidaten of inschrijvers op basis van de attesten die elektronisch beschikbaar zijn voor de aanbestedende overheid via de Telemarc-toepassing of via gelijkaardige gratis toegankelijke elektronische toepassingen in andere lidstaten. Deze verificatie gebeurt binnen de twintig dagen na de uiterste datum voor het indienen van de aanvragen tot deelneming of de offertes.
Het Telemarc-attest vermeldt het precieze bedrag van de schuld in hoofde van de betrokken kandidaat of inschrijver.
§ 3. Wanneer de in de tweede paragraaf bedoelde verificatie niet toelaat om te weten of de kandidaat of inschrijver zijn sociale zekerheidsbijdragen heeft betaald, verzoekt de aanbestedende overheid deze laatste een recent attest voor te leggen waaruit blijkt dat hij aan deze verplichtingen voldoet. Hetzelfde geldt wanneer er geen dergelijke toepassing beschikbaar is in een andere lidstaat.
Voor de kandidaat of inschrijver die personeel tewerkstelt dat onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt het in het eerste lid bedoelde recent attest uitgereikt door de Rijksdienst voor Sociale Zekerheid en heeft het betrekking op het [1 laatste vervallen kalenderkwartaal]1 vóór de uiterste datum voor de ontvangst van de aanvragen tot deelneming of de offertes, al naargelang.
Voor de kandidaat of inschrijver die personeel uit een andere lidstaat van de Europese Unie tewerkstelt dat niet onder het tweede lid valt, wordt het in het eerste lid bedoelde recente attest uitgereikt door de bevoegde buitenlandse overheid. Het bevestigt dat de kandidaat of inschrijver voldoet aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen overeenkomstig de wettelijke bepalingen van het land waar hij gevestigd is. Dit attest moet gelijkwaardig zijn met het in het tweede lid bedoelde attest.
Wanneer de kandidaat of de inschrijver personeel tewerkstelt dat zowel onder het tweede lid als onder het derde lid valt, zijn de bepalingen van beide leden toepasselijk.
In het geval waarin het door Telemarc, een gelijkaardig elektronische toepassing geleverde attest of het door de bevoegde overheid afgeleverde attest niet aantoont dat hij in regel is, kan de kandidaat of inschrijver beroep doen op de eenmalige regularisatie als bedoeld in artikel 68, § 1, derde lid, van de wet. Indien de kandidaat of inschrijver een bijdrageschuld heeft van meer dan 3.000 euro, toont hij aan, teneinde niet te worden uitgesloten, dat hij op een aanbestedende overheid of op een overheidsbedrijf, een of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn voor een bedrag dat minstens gelijk is aan zijn schuld verminderd met 3.000 euro.
§ 4. Voor de kandidaat of inschrijver die personeel tewerkstelt dat onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en als er nog twijfel blijft bestaan, gaat de aanbestedende overheid na of de sociale verplichtingen werden nageleefd door de Rijksdienst voor Sociale Zekerheid te ondervragen voor zover die de door de aanbestedende overheid gevraagde attesten uitreikt.
§ 5. De aanbestedende overheid kan inlichtingen inwinnen over de toestand van de kandidaat of inschrijver die onderworpen is aan de sociale zekerheid van de zelfstandigen om na te gaan of hij aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen heeft voldaan.
----------
(1)<KB 2018-04-15/01, art. 38, 003; Inwerkingtreding : 28-04-2018>
```

### public-procurement-award-royal-decree-2017-04-18 p-70892b4281a5390678168990 (cited by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 63. § 1. De kandidaat of inschrijver die niet voldaan heeft aan zijn verplichtingen inzake betaling van zijn fiscale schulden, wordt uitgesloten van de toegang tot een plaatsingsprocedure, overeenkomstig artikel 68 van de wet. De toegang tot de procedure wordt evenwel niet ontzegd aan een kandidaat of inschrijver die geen schuld heeft van meer dan 3.000 euro of die voor die schuld uitstel van betaling heeft verkregen en de afbetalingen daarvan strikt in acht neemt.
§ 2. De aanbestedende overheid verifieert de fiscale toestand van de kandidaten of inschrijvers op basis van de attesten die elektronisch beschikbaar zijn voor de aanbestedende overheid via de Telemarc-toepassing of via gelijkaardige gratis toegankelijke elektronische toepassingen in andere lidstaten. Deze verificatie gebeurt binnen de twintig dagen na de uiterste datum voor het indienen van de aanvragen tot deelneming of de offertes.
Het Telemarc-attest vermeldt het precieze bedrag van de schuld in hoofde van de betrokken kandidaat of inschrijver.
§ 3. Wanneer de in de tweede paragraaf bedoelde verificatie niet toelaat om te weten of de kandidaat of inschrijver aan zijn fiscale verplichtingen voldoet, verzoekt de aanbestedende overheid de kandidaat of inschrijver rechtstreeks een recent attest voor te leggen waaruit blijkt dat hij aan zijn fiscale verplichtingen voldoet. Hetzelfde geldt wanneer er geen dergelijke toepassing beschikbaar is in een andere lidstaat.
Het in het eerste lid bedoelde recente attest wordt uitgereikt door de bevoegde Belgische en/of buitenlandse overheid en bevestigt dat de kandidaat of inschrijver aan zijn fiscale verplichtingen heeft voldaan overeenkomstig de wettelijke bepalingen van het land waar hij gevestigd is.
In het geval waarin het door Telemarc, een gelijkaardige elektronische toepassing geleverde attest van een andere lidstaat of het door de bevoegde overheid afgeleverde attest niet aantoont dat hij in regel is, kan de kandidaat of inschrijver beroep doen op de eenmalige regularisatie als bedoeld in artikel 68, § 1, derde lid, van de wet. Indien de kandidaat of inschrijver fiscale schulden heeft van meer dan 3.000 euro, toont hij aan, teneinde niet te worden uitgesloten, dat hij op een aanbestedende overheid of op een overheidsbedrijf, een of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn voor een bedrag dat minstens gelijk is aan zijn schuld verminderd met 3.000 euro.
§ 4. Als er nog twijfel blijft bestaan, gaat de aanbestedende overheid na of de ondernemer zijn fiscale verplichtingen heeft nageleefd door de Federale Overheidsdienst Financiën te ondervragen voor zover die de door de aanbestedende overheid gevraagde attesten uitreikt.
§ 5. De aanbestedende overheid kan overgaan tot de verificatie van de naleving van de betaling van andere dan de in paragraaf 4 bedoelde fiscale schulden. In dat geval preciseert ze in de opdrachtdocumenten welke andere fiscale schulden ze wenst te onderzoeken alsook aan de hand van welke documenten.
```

### public-procurement-award-royal-decree-2017-04-18 p-526e5aa7836de52d1d487c02 (cited by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 64. De bepalingen van deze afdeling zijn individueel toepasselijk op :
1° alle deelnemers die samen een aanvraag tot deelneming indienen en de intentie hebben om, ingeval van selectie, een combinatie van ondernemers op te richten;
2° alle deelnemers die samen een offerte indienen als combinatie van ondernemers; en
3° de derden op wiens draagkracht wordt beroep gedaan overeenkomstig artikel 73, § 1.
Afdeling 3. - Selectiecriteria, beroep op onderaannemers en op andere entiteiten
```

### public-procurement-award-royal-decree-2017-04-18 p-f0c15bc1e16f582291251d72 (context by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 65. Onverminderd artikel 42, § 3, eerste lid, 2°, van de wet, worden de selectiecriteria alsook de aanvaardbare bewijsmiddelen door de aanbestedende overheid vermeld in de aankondiging van de opdracht of, in afwezigheid van een dergelijke aankondiging, in de opdrachtdocumenten.
De aanbestedende overheid is verplicht om elk kwalitatief selectiecriterium van economische, financiële en/of technische aard, te verbinden aan een gepast niveau, behalve wanneer één van de gebruikte criteria zich daar niet toe leent.
Indien de aanbestedende overheid een economisch, financieel of technisch criterium gebruikt dat zich niet leent tot de vaststelling van een niveau, moet dit criterium gepaard gaan met een tweede criterium van dezelfde aard dat zich wel daartoe leent.
Elk criterium moet geformuleerd worden op een voldoende duidelijke wijze teneinde de selectie van de kandidaten of van de inschrijvers toe te laten.
```

### public-procurement-act-2016 p-2b9cdc842c16c8eee9f2de68 (context by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 67. § 1. Tenzij in het geval waarbij de kandidaat of inschrijver, overeenkomstig artikel 70, aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit, in welk stadium van de procedure ook, wanneer zij heeft vastgesteld of anderszins ervan op de hoogte is dat deze kandidaat of inschrijver door een rechterlijke beslissing met kracht van gewijsde veroordeeld is om een van de volgende misdrijven :
1° deelneming aan een criminele organisatie;
2° omkoping;
3° fraude;
4° terroristische misdrijven of strafbare feiten in verband met terroristische activiteiten, dan wel uitlokking van, medeplichtigheid aan of poging tot het plegen van een dergelijk misdrijf of strafbaar feit;
5° witwassen van geld en financiering van terrorisme;
6° kinderarbeid en andere vormen van mensenhandel;
7° het tewerkstellen van illegaal verblijvende onderdanen van derde landen.
De Koning kan de in het eerste lid bedoelde misdrijven nader omschrijven.
In afwijking van het eerste lid, sluit de aanbestedende overheid zelfs bij afwezigheid van een in kracht van gewijsde gegane veroordeling, de kandidaat of inschrijver die als werkgever illegaal verblijvende onderdanen van derde landen heeft tewerkgesteld uit, van zodra deze inbreuk is vastgesteld door een administratieve of rechterlijke beslissing, met inbegrip van een in uitvoering van artikel 49/2 van het Sociaal Strafwetboek opgestelde schriftelijke kennisgeving. Deze afwijking doet geen afbreuk aan de in artikel 70 bedoelde mogelijkheid voor de kandidaat of inschrijver om desgevallend corrigerende maatregelen in te roepen.
In afwijking van het eerste lid kan de aanbestedende overheid aangeven dat, bij wijze van uitzondering, een afwijking op de verplichte uitsluiting kan toegestaan worden om dwingende redenen van algemeen belang.
De verplichting tot uitsluiting van de kandidaat of inschrijver is ook van toepassing wanneer de bij onherroepelijk vonnis veroordeelde persoon lid is van het bestuurs-, leidinggevend of toezichthoudend orgaan van deze kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid heeft. In het geval het een in het derde lid bedoelde inbreuk betreft en bij gebrek aan het voormelde onherroepelijk vonnis, is dezelfde verplichting tot uitsluiting van toepassing, wanneer de betrokken persoon in een administratieve of rechterlijke beslissing staat aangeduid als zijnde een persoon bij wie een inbreuk is vastgesteld op het vlak van het tewerkstellen van illegaal verblijvende onderdanen van derde landen en lid is van het bestuurs-, leidinggevend of toezichthoudend orgaan van de kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid heeft.
Voor de opdrachten waarvan het geraamde bedrag lager is dan de drempels voor de Europese bekendmaking, zijn de aanbestedende overheden, in afwijking van het vijfde lid, echter niet verplicht het ontbreken van de in dit artikel bedoelde uitsluitingsgronden na te gaan in hoofde van de in het voormelde lid bedoelde personen.
§ 2. De in de paragraaf 1, eerste lid, 1° tot 6°, bedoelde uitsluitingen van deelname aan overheidsopdrachten gelden slechts voor een periode van vijf jaar vanaf de datum van de veroordeling.
De in de paragraaf 1, eerste lid, onder 7°, bedoelde uitsluiting van deelname aan overheidsopdrachten, geldt slechts voor een periode van vijf jaar, vanaf de beëindiging van de inbreuk.
Wanneer zij zich in een geval van verplichte uitsluiting bevinden op de dag die volgt op de uiterste datum voor de indiening van de aanvragen tot deelneming dan wel de indiening van de offertes, mogen de ondernemers niet deelnemen aan de overheidsopdracht, behalve wanneer zij overeenkomstig artikel 70 bewijzen dat zij voldoende corrigerende maatregelen hebben genomen om hun betrouwbaarheid aan te tonen ondanks de toepasselijke uitsluitingsgrond en behoudens het in de paragraaf 1, vierde lid, bedoelde geval.
Uitsluitingsgrond in verband met fiscale en sociale schulden
```

### public-procurement-act-2016 p-fd92ecc085d585d5e7f887f6 (cited by lk-d8754177-9107-4a75-923f-1a5f9580bb7b)

```text
Art. 68. § 1. Behalve om dwingende redenen van algemeen belang en behoudens het in paragraaf 3 vermelde geval, sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit, in welk stadium van de procedure ook, wanneer de kandidaat of inschrijver niet blijkt te voldoen aan zijn verplichtingen tot betaling van belastingen enerzijds of socialezekerheidsbijdragen anderzijds, tenzij :
1° wanneer het onbetaald gebleven bedrag het door de Koning te bepalen bedrag niet overschrijdt; of
2° wanneer de kandidaat of inschrijver kan aantonen dat hij op een aanbestedende overheid of op een overheidsbedrijf, één of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn. Deze schuldvorderingen moeten ten minste gelijk zijn aan de achterstallige afbetaling van de fiscale dan wel de sociale schulden verminderd met het door de Koning in uitvoering van de bepaling onder 1° bedoelde drempelbedrag.
Indien de aanbestedende overheid vaststelt dat de fiscale dan wel sociale schulden het in het eerste lid, onder 1°, vermelde bedrag overschrijden, vraagt ze de kandidaat of inschrijver of deze zich in een in het eerste lid, onder 2°, bedoelde situatie bevindt.
De aanbestedende overheid geeft elke ondernemer echter de kans om zich in de loop van de plaatsingsprocedure in regel te stellen ten opzichte van de sociale en fiscale verplichtingen nadat ze een eerste maal heeft vastgesteld dat de kandidaat of inschrijver op dit vlak niet voldeed aan de eisen. Ze stelt de ondernemer hiervan in kennis. Vanaf deze kennisgeving geeft de aanbestedende overheid de ondernemer een termijn van vijf werkdagen om het bewijs te geven van zijn regularisatie. Van deze regularisatie kan slechts éénmalig gebruik gemaakt worden. Deze termijn gaat in de dag die volgt op de kennisgeving. Voor de berekening van deze termijn is verordening nr. 1182/71 van de Raad van 3 juni 1971 houdende vaststelling van de regels die van toepassing zijn op termijnen, data en aanvangs- en vervaltijden, niet van toepassing.
§ 2. De Koning bepaalt de in aanmerking te nemen fiscale dan wel sociale schulden, alsook de ter zake geldende nadere regels.
§ 3. Dit artikel is niet langer van toepassing indien de kandidaat of inschrijver zijn verplichtingen is nagekomen door de verschuldigde belastingen of socialezekerheidsbijdragen, met inbegrip van lopende rente of boeten, indien toepasselijk, te betalen of een bindende regeling tot betaling daarvan aan te gaan, voor zover deze betaling of het sluiten van de bindende regeling heeft plaatsgevonden vóór het indienen van een aanvraag tot deelneming, of, in openbare procedures, de termijn voor het indienen van offertes.
Facultatieve uitsluitingsgronden
```

### pc124-stamps-cao-binding-2014-04-28 p-c2ff1f919cfa03878d81dd12 (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 12. De gegevens uit de DMFA-aangiften en de bijzondere aangiftestaten worden opgetekend en per bijdrageplichtige werkgever op een individuele rekening genoteerd.
Op het einde van elk halfjaar van het dienstjaar sluit het in artikel 6 bedoelde inningsorganisme de individuele rekening af en maakt een vergelijking tussen het resultaat en de gegevens uit de aangiften, bedoeld in het vorige lid.
De aldus opgemaakte verrekening wordt meegedeeld aan de werkgevers die hun verplichtingen niet zijn nagekomen.
HOOFDSTUK V. - Bepalingen betreffende de verzending van de zegels
```

### pc124-stamps-cao-binding-2014-04-28 p-43d5c786f145b7d240f499d4 (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 13. Op het einde van het dienstjaar maakt het in artikel 6 bedoelde inningsorganisme het in artikel 10, 1ste lid bedoelde document op en stuurt het naar de arbeider, uiterlijk op :
1° 31 oktober volgend op het einde van het in artikel 11, 2e lid, 1°, vastgestelde dienstjaar, als het de getrouwheidszegel betreft;
2° 29 april volgend op het einde van het in artikel 11, 2e lid, 2°, vastgestelde dienstjaar, als het de weerverletzegel betreft.
Het voormelde inningsorganisme stuurt tegelijk het in artikel 10, 3e lid bedoelde overzichtsdocument aan de werkgever.
```

### pc124-stamps-cao-binding-2014-04-28 p-86b0d51516299fee0733f35e (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 14. Voor de arbeiders die in het dienstjaar naar België werden gedetacheerd in dienst van een buitenlandse werkgever, wordt, in afwijking op het vorige artikel, het in artikel 10, 1e lid bedoelde document aan de werkgever of diens vertegenwoordiger in België opgestuurd.
De buitenlandse werkgever of diens vertegenwoordigers in België zijn gehouden het document aan de betrokken arbeiders te overhandigen uiterlijk op het in vorig artikel vermelde data.
```

### pc124-stamps-cao-binding-2014-04-28 p-cea96cc76c8a7e296a9d3b4d (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 10. Het in artikel 6 bedoelde inningsorganisme is belast met het vervaardigen van de documenten met de zegels die aan de arbeiders toekomen en waarvoor hun werkgever de bijdragen heeft gestort die hij in toepassing van hoofdstuk II van deze overeenkomst verschuldigd is voor alle kwartalen van het betrokken dienstjaar. Het maakt een document op per werkgever waarbij de arbeider in dienst geweest is in de loop van het betrokken dienstjaar. Voor ieder dienstjaar wordt een andere kleur gebruikt op het document.
De zegels vertegenwoordigen, conform de artikelen 2 en 3, 9 pct. van de bezoldiging voor de toekenning van getrouwheidszegels en 2 pct. van de bezoldiging voor de toekenning van weerverletzegels.
Het voormelde inningsorganisme is tevens belast met het opmaken van een document bestemd voor de werkgever dat een overzicht bevat van de uitgegeven zegels voor de arbeiders die bij hem in dienst waren tijdens het dienstjaar.
```

### pc124-stamps-cao-binding-2014-04-28 p-59206bc2ca404f7f97f6fb10 (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 11. Onder dienstjaar verstaat men de periode van 12 maand begrepen tussen :
1° 1 juli en 30 juni van het volgende jaar, wat de getrouwheidszegels betreft;
2° 1 januari en 31 december van hetzelfde jaar, wat de weerverletzegels betreft.
```

### pc124-stamps-cao-binding-2014-04-28 p-fa9133424e4ebd4d8ab067ee (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 15. Zo de arbeider op de in artikel 14 vermelde data zijn document niet heeft ontvangen, neemt hij zo snel mogelijk contact op met zijn vakorganisatie of het in artikel 6 bedoelde inningsorganisme, ten einde de reden te kennen.
```

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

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

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2014-04-28 p-f9b1e9865fdddb8948c9df9f (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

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

### pc124-stamps-cao-binding-2014-04-28 p-2adc7c8aee3ca2770448b434 (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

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

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-16d61760480ab78232eb2d10 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Neerlegging-Dépôt: 11/09/2025
Regist.-Enregistr.: 06/10/2025 1.
W: 195635/CO/200
AANVULLEND PARITAIR COMITÉ VOOR DE BE- COMMISSION PARITAIRE AUXILIAIRE POUR EM-
DIEN DEN PLOYÉS
Collectieve arbeidsovereenkomst Convention collective de travail
van 11 september 2025 du 11 septembre 2025
WIJZIGING VAN DE MODIFICATION DE LA CONVENTION COLLEC-
COLLECTIEVE ARBEIDSOVEREENKOMST VAN TIVE DU 13 MARS 2025 RELATIVE AU PLAN DE
13 MAART 2025 BETREFFENDE HET PENSION COMPLÉMENTAIRE SECTORIEL POUR
SECTORAALAANVULLEND LES EMPLOYÉS ACTIVITÉ D'ENTREPRISE
PENSIOENSTELSEL VOOR DE BEDIENDEN ON- CONSTRUCTION
DERNEMINGSACTVITEIT BOUW
Artikel1 Article 1er
Deze collectieve arbeidsovereenkomst is van tee- La présente convention collective de travail s'applique
passing op de Werkgevers en de Bedienden Onder- aux Employeurs et aux Employés Activité d'entreprise
nemingsactiviteit Bouw die ressorteren onder het Construction relevant de la Commission paritaire auxi-
Aanvullend Paritair Comité voor de bedienden en liaire pour employés et tombant sous le champ d'ap-
vallen onder het toepassingsgebied van de collee- plication de la convention collective de travail du
tieve arbeidsovereenkomst van 13 maart 2025 be- 13 mars 2025 relative au régime de pension complé-
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-6c98c6803c77f1ee4bf27f3a (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
treffende het sectoraal aanvullend pensioenstelsel mentaire sectoriel pour les Employés Activité d'entre-
voor de Bedienden Ondernemingsactiviteit Bouw prise Construction (numéro d'enregistrement
(met registratienummer 192922/CO/200). 192922/CO/200).
Artikel2 Article 2
Ingevolge de gewijzigde wet- en regelgeving over de À la suite de la modification de la législation et de la
jaarlijkse vakantie voor werknemers die ziek worden réglementation relatives aux congés annuels des tra-
tijdens hun jaarlijkse vakantie en het vakantiegeld vailleurs qui tombent malades pendant leurs congés
voor de overgedragen vakantiedagen, werd een annuels et au pécule de vacances pour les jours de
nieuwe DmfA bezoldigingscode gecreëerd, zijnde congé reportés, un nouveau code de rémunération
DmfA bezoldigingscode 15. DmfA a été créé, à savoir le code de rémunération
DmfA 15.
Bijgevolg is het referteloon, zoals vermeld in artikel Par conséquent, le salaire de référence, tel que visé à
11 van de collectieve arbeidsovereenkomst van 13 l'article 11 de la convention collective de travail du 13
maart 2025 betreffende het sectoraal aanvullend mars 2025 relative au régime de pension complémen-
pensioenstelsel voor de Bedienden Ondernemings- taire sectoriel pour les Employés Activité d'entreprise
activiteit Bouw (met registratienummer Construction (numéro d'enregistre-
192922/CO/200) en het referteloon voor een effec- ment 192922/CO/200) et le salaire de référence pour
tieve dienstperiode, zoals vermeld in artikel 4.28 van une période de travail effective, tel que visé à l'ar-
het Pensioenreglement van het SAP Bedienden On- ticle 4.28 du Règlement de pension de la PCS Em-
dernemingsactiviteit Bouw, gelijk aan het aan de so- ployés Activité d'entreprise Construction, correspon-
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-29d75c374689b84e997fab85 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
uit de betrokken kwartaalstaat voor de ressort explicitement du compte trimestriel
RSZlDmfA-aangifte, maal1 ,0368. correspondant de la déclaration ONSS/DmfA,
multiplié par 1,0368.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-7b08dfbd335b036a065fe454 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§2 Met ingang van 1 januari 2026 wordt de § 2 A compter du 1er janvier 2026, la cotisation
globale patronale bijdrage voor elke actieve patronale globale pour chaque affilié actif à la
aangeslotene bij het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw opgetrokken naar sera portée à 2,23 % du salaire de référence.
2,23 % van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld Cette cotisation patronale globale est répartie en
in
(i) de patronale bijdrage voor de (i) une cotisation patronale en vue du
financiering van de pensioentoezegging financement de l'engagement de
ter dekking van de pensioenbijdrage, de pension pour couvrir la cotisation
bijdrage voor de aanleg van een buffer pension, la cotisation pour la
binnen het Afzonderlijk Vermogen création d'un buffer au sein du
Pensioen Bedienden Patrimoine distinct Pension
Ondernemingsactiviteit Bouw van Employés Activité d'entreprise
Pensio B OFP en de bijzondere RSZ- Construction de Pensio B OFP et la
bijdrage van 8,86%, is gelijk aan 2,105% cotisation spéciale de l'ONSS de
van het referteloon. ; 8,86 %, qui correspond à 2,105 % du
(ii) de patronale bijdrage voor de salaire de référence.
financiering van de (ii) une cotisation patronale en vue du
solidariteitstoezegging ter dekking van financement de l'engagement de
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-366a1694db94c97fb1b8748e (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
de solidariteitsbijdrage is gelijk aan solidarité pour couvrir la contribution
0,085% van het referteloon; de solidarité égale à 0,085 % du
(iii) de bijdrage ter dekking van de salaire de référence;
beheerskosten, gelijk aan 0,04% van het (iii) la cotisation visant à couvrir les frais
referteloon. de gestion qui équivaut à 0,04 % du
salaire de référence.
De vermenigvuldiging met de factor 1,0368 La multiplication par le facteur 1,0368 sera
krijgt uitvoering door de bovenstaande mise en œuvre en augmentant les
percentages overeenkomstig te verhogen. pourcentages susmentionnés en
conséquence.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-d7a2c70040adb821ce24129c (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§3 De globale patronale bijdrage, zal door de § 3 La cotisation patronale sera perçue par
Rijksdienst voor Sociale Zekerheid (RSZ), l'Office national de la sécurité sociale (ONSS)
overeenkomstig artikel 7 van de wet van 7 januari conformément à l'article 7 de la loi du
1958 betreffende de Fondsen voor 7 janvier 1958 concernant les Fonds de Sécurité
bestaanszekerheid, worden geïnd bij aile d'Existence, auprès de tous les Employeurs
Werkgevers die onder het toepassingsgebied couverts par le champ d'application de la PCS
vallen van het SAP Bedienden Employés Activité d'entreprise Construction. Une
Ondernemingsactiviteit Bouw. Hiertoe wordt door convention de gestion est conclue entre
de Inrichter een beheersovereenkomst gesloten l'Organisateur et l'Office national de la sécurité
met de Rijksdienst voor Sociale Zekerheid. sociale à cette fin.
Voor de inning van de voormelde patronale Pour la perception de la contribution patronale
bijdrage wordt gebruik gemaakt van de susmentionnée, la technique de perception
gedifferentieerde RSZ-inningstechniek waarbij différenciée de l'ONSS est appliquée, qui
de bijdrage voor het SAP Bedienden distingue la contribution pour la PCS Employés
Ondernemingsactiviteit Bouw wordt Activité d'entreprise Construction des autres
afgescheiden van de andere trimestriële contributions trimestrielles destinées au fonds de
bijdragen bestemd voor het fonds voor sécurité d'existence Fonds social CP 200.
bestaanszekerheid Sociaal Fonds PC 200.
De bijzondere RSZ-bijdrage van 8,86 % op de La cotisation spéciale à l'ONSS de 8,86 % sur la
patronale bijdrage ter dekking van de cotisation patronale visant à couvrir la cotisation
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-7f6c4f25e168c46852076071 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
pensioenbijdrage en de bijdrage voor de aanleg de pension ainsi que la cotisation visant à
van een buffer binnen het Afzonderlijk Vermogen constituer un buffer dans le Patrimoine distinct
Pensioen Bedienden Ondernemingsactiviteit Pension Employés Activité d'entreprise
Bouw van Pensio B OFP wordt voldaan ten Construction de Pensio B OFP, est versée à
aanzien van de Rijksdienst voor de Sociale l'Office national de la sécurité sociale et est
Zekerheid en wordt door de RSZ zelf afgehouden retenue à la source par l'ONSS même. Par
aan de bron. Bijgevolg moeten de Werkgevers, conséquent, les Employeurs entrant dans le
die onder het toepassingsgebied vallen van het champ d'application de la PCS Employés Activité
SAP Bedienden Ondernemingsactiviteit Bouw, d'entreprise Construction ne doivent pas calculer
de bijzondere RSZ-bijdrage van 8,86 % niet apart ni déclarer séparément la cotisation spéciale à
berekenen en aangeven. l'ONSS de 8,86 %.
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-af80d2df0f31afdf17895d20 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
ciale zekerheidsbijdragen onderworpen brutoloon dent aux salaires bruts soumis aux cotisations de sé-
aangegeven met DmfA bezoldigingscodes 1,3,4, 14 curité sociale déclarés sous les codes de rémunéra-
en 15, zoals dit uitdrukkelijk blijkt uit de betrokken tion DmfA 1, 3, 4, 14 et 15, comme il ressort explicite-
kwartaalstaat voor de RSZ/DmfA-aangifte, maal ment du compte trimestriel correspondant de la décla-
1,0368. ration ONSS/DmfA, multiplié par 1,0368.
Artikel3 Article 3
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-35915c67895f55555d7a2b00 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§1 Deze collectieve arbeidsovereenkomst treedt in § 1er La présente convention collective de travail entre
werking op 1 januari 2026 en wordt gesloten voor on- en vigueur le 1er janvier 2026 et est conclue pour une
bepaalde duur. durée indéterminée.
1
2.
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-02453ef9d839eced1f9d39e0 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§2 Deze collectieve arbeidsovereenkomst kan enkel § 2 La présente convention collective ne peut être dé-
bij eenparig akkoord van de partijen met inachtne- noncée qu'avec l'accord unanime des parties moyen-
ming van een opzeggingstermijn van 6 maanden nant un préavis de six mois. La dénonciation est noti-
worden opgezegd. De opzegging wordt betekend bij fiée par lettre recommandée au président de CP 200
aangetekend schrijven aan de voorzitter van PC 200 et à chacune des autres parties signataires.
en aan elk van de andere ondertekenende partijen.
Artikel4 Article 4
Deze collectieve arbeidsovereenkomst wordt neer- La présente convention collective de travail est dépo-
gelegd ter griffie van de Aigemene Directie Collee- sée au greffe de la Direction générale Relations col-
tieve Arbeidsbetrekkingen van de Federale Over- lectives de travail du Service public fédéral Emploi,
heidsdienst Werkgelegenheid, Arbeid en Sociaal Travail et Concertation sociale et il est demandé
Overleg en de algemeen verbindende kracht bij Ko- qu'elle soit rendue obligatoire par Arrêté royal.
ninklijk Besluit wordt gevraagd.
2
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-e46c43c7b632a676560af09f (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 12 - Duur van de overeenkomst - Article 12 - Durée de la convention -
opzeggings- en opheffingsprocedure procédure de dénonciation et d'abrogation
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-fa208103d8c486fc8f3b4d54 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§1 Deze collectieve arbeidsovereenkomst treedt § 1 La présente convention collective de travail
in werking op 1 januari 2026 en wordt gesloten entre en vigueur le 1er janvier 2026 et est conclue
voor onbepaalde duur, met dien verstande dat pour une durée indéterminée, étant entendu que
het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw van toepassing is sinds 1 januari 2023. Construction s'applique depuis le
Deze collectieve arbeidsovereenkomst vervangt 1 janvier 2023.
er La présente convention
de collectieve arbeidsovereenkomst van 8 collective de travail remplace la convention
december 2022 tot invoering van een sectoraal collective de travail du 8 décembre 2022
aanvullend pensioenstelsel voor de bedienden instaurant un régime de pension complémentaire
ondernemingsactiviteit bouw (registratienummer sectoriel pour les Employés Activité d'entreprise
177842/CO/200) en de collectieve Construction (numéro d'enregistrement
arbeidsovereenkomst van 14 september 2023 tot 177842/CO/200) et la convention collective de
wijziging van de collectieve arbeidsovereenkomst travail du 14 septembre 2023 modifiant la
van 8 december 2022 tot invoering van een convention collective de travail du 8
sectoraal aanvullend pensioenstelsel voor de décembre 2022 instaurant un régime de pension
bedienden ondernemingsactiviteit bouw complémentaire sectoriel pour les Employés
(registratienummer 182603/CO/200). Activité d'entreprise Construction (numéro
d'enregistrement 182603/CO/200).
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-e6bb0c60b2fadfdcd2489558 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§2 Deze collectieve arbeidsovereenkomst kan § 2 La présente convention collective ne peut être
enkel bij eenparig akkoord van de partijen met dénoncée qu'avec l'accord unanime des parties
inachtneming van een opzeggingstermijn van 6 et moyennant un délai de préavis de six mois. La
maanden worden opgezegd. De opzegging wordt dénonciation est notifiée par lettre recommandée
betekend bij aangetekend schrijven aan de au président de CP 200 et à chacune des autres
voorzitter van PC 200 en aan elk van de andere parties signataires.
ondertekenende partijen.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-ec0d2f64432b495c0dfbd91f (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§4 De Inrichter zal de ontvangen patronale §4 L'Organisateur transfère ensuite les
bijdragen vervolgens doorstorten naar de cotisations patronales reçues à l'organisme de
pensioeninstelling, waar: pension, où :
de patronale bijdragen voor de les cotisations patronales visant à
financiering van de pensioentoezegging financer l'engagement de pension sont
worden ondergebracht in het placées dans le Patrimoine distinct
Afzonderlijk Vermogen Pensioen Pension Employés Activité d'entreprise
Bedienden Ondernemingsactiviteit Construction;
Bouw; les cotisations patronales visant à
de patronale bijdragen voor de financer l'engagement de solidarité sont
financlering van de placées dans le Patrimoine distinct
solidariteitstoezegging worden Solidarité Employés Activité d'entreprise
ondergebracht in het Afzonderlijk Construction.
Vermogen Solidariteit Bedienden
Ondernemingsactiviteit Bouw.
De pensioenbijdrage ("Dotatie" genoemd in het La cotisation pension (appelée « Dotation» dans
pensioenreglement), die gelijk is aan: le règl/leitension) égale:
1,10% van het referteloon voor een à 1,10 % du salaire de référence d'un
kwartaal, voor de periode van 1 januari trimestre pour la période s'étendant du
2023 t.e.m. 31 december 2025; 1er janvier 2023 au 31 décembre 2025
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-7803a5beb92e6770f9abadff (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
inclus;
1,80% van het referteloon voor een
1,80 % du salaire de référence d'un
kwartaal, vanaf 1 januari 2026;
trimestre à compter du 1er janvier 2026.
wordt op de eerste dag van het kwartaal waarin est inscrite sur les comptes individuels des affiliés
de effectieve dienstperiode is gesitueerd le premier jour du trimestre qui couvre la période
ingeschreven op de individuele rekeningen van de service effective.
de aangeslotenen.
De praktische aspecten van de doorstorting van Les modalités pratiques du versement de la
patronale bijdrage naar de pensioeninstelling en cotisation patronale à l'organisme de pension et
de verdere toebedeling ervan in het Afzonderlijk de l'affectation ultérieure de cette cotisation au
Vermogen Pensioen Bedienden Patrimoine distinct Pension Employés Activité
Ondernemingsactiviteit Bouw en het Afzonderlijk d'entreprise Construction et au Patrimoine
Vermogen Solidariteit Bedienden distinct Solidarité Pension Employés Activité
Ondernemingsactiviteit Bouw worden vastgelegd d'entreprise Construction sont fixées dans une
in een beheersovereenkomst tussen de Inrichter convention de gestion conclue entre
en de pensioeninstelling. l'Organisateur et l'organisme de pension.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-17a532824c3ecaee7cbd8350 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§5 De Inrichter is verantwoordelijk voor de § 5 L'Organisateur est tenu de combler tout
aanzuivering van de tekorten van de wettelijke déficit de la garantie de rendement minimale
minimum rendementsgarantie voorzien in artikel légale prévue à l'article 24, § 2, de la LPC (ci-
24 §2 van de WAP (hierna 'WAP- après « garantie de rendement LPC»). La
rendementsgarantie'). De WAP- garantie de rendement LPC doit être assurée au
rendementsgarantie moet worden gegarandeerd moment du transfert individuel des réserves
op het moment van de individuele overdracht van acquises par les affiliés après la sortie, au
de verworven reserves door de aangeslotenen moment de la pension ou lorsque les prestations
na uittreding, op het moment van pensionering of sont exigibles, ou au moment de l'abrogation de
wanneer de prestaties verschuldigd zijn, of op het
moment van opheffing van het SAP Bedienden la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw. Construction.
Onder meer in het kader van de WAP- Dans le cadre de la garantie de rendement LPC
rendementsgarantie zal in het Afzonderlijk notamment, un buffer sera constitué dans le
Vermogen Pensioen Bedienden Patrimoine distinct Pension Employés Activité
Ondernemingsactiviteit Bouw een buffer d'entreprise Construction pour couvrir toute
aangelegd worden ter dekking van het eventuele différence entre les montants inscrits sur les
verschil tussen de bedragen inschreven op de comptes individuels des affiliés à la PCS
individuele rekeningen van de aangeslotenen bij Employés Activité d'entreprise Construction et
het SAP Bedienden Ondernemingsactiviteit ces montants complétés par la garantie de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-d14b29893114de825791bf1c (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 12 — Duur van de overeenkomst — Article 12 — Durée de la convention —
opzeggings- en opheffingsprocedure procédure de dénonciation et d'abrogation
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-20e05e9cb495fc4d3db1dc71 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§1 Deze collectieve arbeidsovereenkomst treedt § 1 La présente convention collective de travail
in werking op 1 januari 2027 en wordt gesloten entre en vigueur le 1er janvier 2027 et est conclue
voor onbepaalde duur, met dien verstande dat pour une durée indéterminée, étant entendu que
het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw van toepassing is sinds 1 januari 2023 en Construction s'applique depuis le 1er janvier 2023
de globale patronale bijdrage pas met ingang van et la cotisation patronale globale ne sera
1 januari 2030 zal worden opgetrokken van augmentée qu'à compter du 1er janvier 2030, de
2,23% naar 3,264% van het referteloon. 2,23 % à 3,264% du salaire de référence.
Deze collectieve arbeidsovereenkomst vervangt La présente convention collective de travail
de collectieve arbeidsovereenkomst van 13 remplace la convention collective de travail du 13
maart 2025 betreffende het sectoraal aanvullend mars 2025 relative au régime de pension
pensioenstelsel voor de bedienden complémentaire sectoriel pour les Employés
ondernemingsactiviteit bouw (registratienummer Activité d'entreprise Construction (numéro
192922/CO/200) die de collectieve d'enregistrement 192922/CO/200), laquelle a
arbeidsovereenkomst van 8 december 2022 tot remplacé la convention collective de travail du
invoering van een sectoraal aanvullend 8 décembre 2022 instaurant un régime de
pensioenstelsel voor de bedienden pension complémentaire sectoriel pour les
ondernemingsactiviteit bouw (registratienummer Employés Activité d'entreprise Construction
177842/CO/200), zoals gewijzigd door de (numéro d'enregistrement 177842/CO/200) telle
collectieve arbeidsovereenkomst van 14 que modifiée par la convention collective de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cba0f2e6063c52bce540eb86 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
september 2023 (registratienummer travail du 14 septembre 2023 (numéro
182603/CO/200), heeft vervangen. d'enregistrement 182603/CO/200).
```

### pc200-pension-binding-royal-decree-2025-08-29 p-f9741516433e976c13896263 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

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
Inhoudstafel van 2 oktober 2025
Numac : 2025005287
2025005287
```

### pc200-pension-binding-royal-decree-2025-08-29 p-ef21cba3e604c6fff2f2dad2 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
29 AUGUSTUS 2025. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 maart 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Aanvullend Paritair Comité voor de bedienden;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc200-pension-binding-royal-decree-2025-08-29 p-6e2f8d09255341a390ff601f (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 maart 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-442eec56a905a90168046243 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 29 augustus 2025.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Aanvullend Paritair Comité voor de bedienden
Collectieve arbeidsovereenkomst van 13 maart 2025
Sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (Overeenkomst geregistreerd op 7 april 2025 onder het nummer 192922/CO/200)
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fecacf755ae153bc67d6f950 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 1. Begripsomschrijvingen
Voor de toepassing van deze collectieve arbeidsovereenkomst moeten de hierna vermelde begrippen als volgt worden begrepen :
- Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw : het afzonderlijk vermogen in de zin van de wet van 27 oktober 2006 betreffende het toezicht op de instellingen voor bedrijfspensioenvoorziening ("WIBP"), ingericht in Pensio B OFP (instelling voor bedrijfspensioenvoorziening, vergund op 18 december 2007, met identificatienummer toegekend door de FSMA 50.584 en met ondernemingsnummer : 0888.025.595, met maatschappelijke zetel te 1000 Brussel, Koningsstraat 132, bus 3, dat bestaat uit de activa en de verplichtingen die betrekking hebben op de pensioentoezegging van het SAP Bedienden Ondernemingsactiviteit Bouw;
- Afzonderlijk Vermogen Solidariteit Bedienden Ondernemingsactiviteit Bouw : het afzonderlijk vermogen in de zin van de wet van 27 oktober 2006 betreffende het toezicht op de instellingen voor bedrijfspensioenvoorziening ("WIBP"), ingericht in Pensio B OFP (instelling voor bedrijfspensioenvoorziening, vergund op 18 december 2007, met identificatienummer toegekend door de FSMA 50.584 en met ondernemingsnummer : 0888.025.595, met maatschappelijke zetel te 1000 Brussel, Koningsstraat 132, bus 3), dat bestaat uit de activa en de verplichtingen die betrekking hebben op de solidariteitstoezegging van het SAP Bedienden Ondernemingsactiviteit Bouw;
- Bedienden Ondernemingsactiviteit Bouw : de PC 200 bedienden, die werkzaam zijn in de Ondernemingsactiviteit Bouw (met uitsluiting van de studenten en leerlingen) en zich in een vergelijkbare situatie bevinden als de arbeiders die werkzaam zijn in de Ondernemingsactiviteit Bouw (dit is de arbeiders die onder PC 124 ressorteren) met wie zij voor doeleinden van het aanvullend pensioen "spiegelen" in de zin van artikel 14 van de WAP, en die overeenkomstig de regels van deze collectieve arbeidsovereenkomst worden toegewezen aan deze specifieke subcategorie;
- CAO van 1 juli 2019 : de collectieve arbeidsovereenkomst van 1 juli 2019 gesloten in het PC 200 betreffende de koopkracht in het kader van het koninklijk besluit van 19 april 2019 tot uitvoering van artikel 7, § 1 van de wet van 26 juli 1996 tot bevordering van de werkgelegenheid en tot preventieve vrijwaring van het concurrentievermogen met registratienummer 152849/CO/200, zoals gewijzigd inzake de termijnen door de collectieve arbeidsovereenkomst van 18 november 2021 gesloten in het PC 200 met registratienummer 168827/CO/200;
- Harmonisatieverplichting : de wettelijke verplichting tot harmonisering van de aanvullende pensioenen voor arbeiders en bedienden in de zin van de WAP;
- Hoofdzakelijkheidscriterium : in situaties waar Werkgevers ressorteren onder meerdere paritaire (sub)comités voor hun arbeiders houdt het hoofdzakelijkheidscriterium in dat de PC 200 Bedienden moeten vergeleken worden met hun collega arbeiders die werken in de hoofdactiviteit van hun Werkgever. De hoofdactiviteit wordt voor doeleinden van artikel 14 van de WAP bepaald als de Ondernemingsactiviteit waar de Werkgever het grootst aantal arbeiders tewerkstelt,
uitgedrukt in voltijds equivalente arbeiders. De hoofdactiviteit wordt bepaald aan de hand van officiële sociale documenten waarbij gebruik gemaakt wordt van de kengetallen en RSZ identificatienummers;
- Inrichter : de multi-sectorale inrichter, "Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv" (afgekort : "fbzp-fsep Constructiv"), met zetel te 1000 Brussel, Koningsstraat 132, bus 3 en ondernemingsnummer : 0816.563.321, die het SAP Bedienden Ondernemingsactiviteit Bouw inricht, alsook het sectoraal aanvullend pensioenstelsel voor de arbeiders die werkzaam zijn in de Ondernemingsactiviteit Bouw (dit is de arbeiders die onder PC 124 ressorteren) waarmee de Bedienden Ondernemingsactiviteit Bouw "spiegelen" in de zin van artikel 14 van de WAP;
- KB Solidariteit : Koninklijk besluit van 14 november 2003 tot vaststelling van de solidariteitsprestaties verbonden met de sociale aanvullende pensioenstelsels (Belgisch Staatsblad van 14 november 2003, ed. 2, p. 55.263);
- Ondernemingsactiviteiten (OA) : de beroepscategorieën en ondernemingsactiviteiten zoals bedoeld in artikel 14/4, § 1, 1ste lid van de WAP;
- Ondernemingsactiviteit Bouw : de Ondernemingsactiviteiten waarvoor het PC 124 bevoegd is en die vallen onder het bevoegdheidsgebied van PC 124 zoals vastgesteld in het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, zoals laatst gewijzigd door het koninklijk besluit van 4 augustus 2014;
- PC 124 : het Paritair Comité voor het bouwbedrijf;
- PC 200 : het Aanvullend Paritair Comité voor de bedienden;
- PC 200 Bedienden : de bedienden die vallen onder de bevoegdheid van het PC 200;
- SAP Bedienden Ondernemingsactiviteit Bouw : het gewoon sectoraal aanvullend pensioenstelsel (pensioentoezegging), dat door PC 200 werd ingevoerd, in overeenstemming met de CAO van 1 juli 2019, voor de Bedienden Ondernemingsactiviteit Bouw en dat in het kader van de Harmonisatieverplichting beoogt het verschil weg te werken inzake aanvullende pensioenen op sectorniveau tussen de Bedienden Ondernemingsactiviteit Bouw en de arbeiders die werkzaam zijn in de Ondernemingsactiviteit Bouw met wie zij "spiegelen" in de zin van artikel 14 van de WAP, en dat met ingang van 1 januari 2026 is omgevormd naar een sociaal sectoraal aanvullend pensioenstelsel (pensioen- en solidariteitstoezegging) in de zin van artikel 10 van de WAP;
- Technische bedrijfseenheid : de technische bedrijfseenheid zoals omschreven in artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven;
- Vestigingseenheid : een plaats die men, geografisch gezien, kan identificeren door een adres waar ten minste een activiteit van de in de 
[... 1354 more characters]
```

### pc200-pension-binding-royal-decree-2025-08-29 p-e2fba0b44943d9d6875a157b (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Met ingang van 1 januari 2023 tot 1 januari 2026 gebeurde de financiering van het SAP Bedienden Ondernemingsactiviteit Bouw via een globale patronale bijdrage die voor elke actieve aangeslotene bij het SAP Bedienden Ondernemingsactiviteit Bouw gelijk is aan 1,28 pct. van het referteloon (ter dekking van de pensioenbijdrage, de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP om toekomstige financieringstekorten te vermijden en de bijzondere RSZ-bijdrage van 8,86 pct.), vermeerderd met 0,02 pct. van het referteloon ter dekking van de beheerskosten.
Het referteloon is gelijk aan het aan de socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA-bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-92660ca9d1390e4355ac2640 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. Met ingang van 1 januari 2026 wordt de globale patronale bijdrage voor elke actieve aangeslotene bij het SAP Bedienden Ondernemingsactiviteit Bouw opgetrokken naar 2,23 pct. van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld in :
(i) de patronale bijdrage voor de financiering van de pensioentoezegging ter dekking van de pensioenbijdrage, de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP en de bijzondere RSZ bijdrage van 8,86 pct., is gelijk aan 2,105 pct. van het referteloon;
(ii) de patronale bijdrage voor de financiering van de solidariteitstoezegging ter dekking van de solidariteitsbijdrage is gelijk aan 0,085 pct. van het referteloon;
(iii) de bijdrage ter dekking van de beheerskosten, gelijk aan 0,04 pct. van het referteloon.
De vermenigvuldiging met de factor 1,0368 krijgt uitvoering door de bovenstaande percentages overeenkomstig te verhogen.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-52d95bf356eb0e5a354abf4d (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. De globale patronale bijdrage, zal door de Rijksdienst voor Sociale Zekerheid (RSZ), overeenkomstig artikel 7 van de wet van 7 januari 1958 betreffende de fondsen voor bestaanszekerheid, worden geïnd bij alle Werkgevers die onder het toepassingsgebied vallen van het SAP Bedienden Ondernemingsactiviteit Bouw. Hiertoe wordt door de Inrichter een beheersovereenkomst gesloten met de Rijksdienst voor Sociale Zekerheid.
Voor de inning van de voormelde patronale bijdrage wordt gebruik gemaakt van de gedifferentieerde RSZ-inningstechniek waarbij de bijdrage voor het SAP Bedienden Ondernemingsactiviteit Bouw wordt afgescheiden van de andere trimestriële bijdragen bestemd voor het fonds voor bestaanszekerheid Sociaal Fonds PC 200.
De bijzondere RSZ-bijdrage van 8,86 pct. op de patronale bijdrage ter dekking van de pensioenbijdrage en de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP wordt voldaan ten aanzien van de Rijksdienst voor de Sociale Zekerheid en wordt door de RSZ zelf afgehouden aan de bron. Bijgevolg moeten de Werkgevers, die onder het toepassingsgebied vallen van het SAP Bedienden Ondernemingsactiviteit Bouw, de bijzondere RSZ-bijdrage van 8,86 pct. niet apart berekenen en aangeven.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-3c6e9e9b9ffd2d3e2eb77446 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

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
Inhoudstafel van 13 maart 2026
Numac : 2025203576
2025203576
```

### pc200-pension-binding-royal-decree-2026-03-01 p-c1a5f77a0e869f3d63ac406c (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 11 september 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, tot wijziging van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Aanvullend Paritair Comité voor de bedienden;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc200-pension-binding-royal-decree-2026-03-01 p-6789bf04c4eb374275870312 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, tot wijziging van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-e144dbb45576abdbb13e0588 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Aanvullend Paritair Comité voor de bedienden
Collectieve arbeidsovereenkomst van 11 september 2025
Wijziging van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (Overeenkomst geregistreerd op 6 oktober 2025 onder het nummer 195635/CO/200)
```

### pc200-pension-binding-royal-decree-2026-03-01 p-0e56a54fd3ebd06863cbe1fd (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de Bedienden Ondernemingsactiviteit Bouw die ressorteren onder het Aanvullend Paritair Comité voor de bedienden en vallen onder het toepassingsgebied van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (met registratienummer 192922/CO/200).
```

### pc200-pension-binding-royal-decree-2026-03-01 p-c36516ca13e7520d9f8a9d03 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. Ingevolge de gewijzigde wet- en regelgeving over de jaarlijkse vakantie voor werknemers die ziek worden tijdens hun jaarlijkse vakantie en het vakantiegeld voor de overgedragen vakantiedagen, werd een nieuwe DmfA-bezoldigingscode gecreëerd, zijnde DmfA-bezoldigingscode 15.
Bijgevolg is het referteloon, zoals vermeld in artikel 11 van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (met registratienummer 192922/CO/200) en het referteloon voor een effectieve dienstperiode, zoals vermeld in artikel 4.28 van het Pensioenreglement van het SAP Bedienden Ondernemingsactiviteit Bouw, gelijk aan het aan de socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA-bezoldigingscodes 1, 3, 4, 14 en 15, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-eae6eee0c290259a98aedabd (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 3. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026 en wordt gesloten voor onbepaalde duur.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-3df1f5fab22c1387e0182833 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 4. Definities
Voor de toepassing van het Pensioenreglement, hebben de begrippen met een hoofdletter de betekenis eraan gegeven in dit artikel.
4.1. Aangeslotene : de definitie van Aangeslotene omvat volgende drie categorieën :
- Actieve Aangeslotene : de Bediende Ondernemingsactiviteit Bouw die de aansluitingsvoorwaarden van artikel 5 van het Pensioenreglement vervult en blijft vervullen;
- Passieve Aangeslotene : de Actieve Aangeslotene die, bij zijn Uittreding, Verworven Reserves verkregen heeft en die beslist heeft om zijn Verworven Reserves in het Pensioenfonds te laten;
- Gepensioneerde Aangeslotene : de gewezen Actieve en de gewezen Passieve Aangeslotene die een trimestriële rente-uitkering ontvangen in uitvoering van het Pensioenreglement.
4.2. Aanvullend Pensioenkapitaal : het voordeel bepaald in artikel 8.1. van het Pensioenreglement.
4.3. Actuaris : de actuariële functie van het Pensioenfonds.
4.4. Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw : het afzonderlijk vermogen in de zin van de wet van 27 oktober 2006 betreffende het toezicht op de instellingen voor bedrijfspensioenvoorziening, dat bestaat uit de activa en de verplichtingen die betrekking hebben op de pensioentoezegging van het Sectoraal Aanvullend Pensioenstelsel ingericht ten gunste van de Bedienden Ondernemingsactiviteit Bouw.
4.5. Bediende : een werknemer verbonden krachtens een arbeidsovereenkomst voor bedienden, zoals bepaald in de toepasselijke wetgeving ter zake. Voor alle duidelijkheid wordt gepreciseerd dat personen tewerkgesteld als uitzendkracht, via uitzendarbeid of terbeschikkingstelling, alsook deze tewerkgesteld krachtens een overeenkomst voor studentenarbeid, leerovereenkomst of leerverbintenis, niet beschouwd worden als Bediende.
4.6. Bedienden Ondernemingsactiviteit Bouw : de Bedienden, die vallen onder de bevoegdheid van het Aanvullend Paritair Comité voor de Bedienden (PC 200) en die werkzaam zijn in de Ondernemingsactiviteit Bouw en zich in een vergelijkbare situatie bevinden als de arbeiders die werkzaam zijn in de Ondernemingsactiviteit Bouw met wie zij voor doeleinden van het aanvullend pensioen "spiegelen" in de zin van artikel 14 van de WAP, en die vallen onder de CAO SAP Bedienden Ondernemingsactiviteit Bouw en die overeenkomstig de regels van de CAO SAP Bedienden Ondernemingsactiviteit Bouw worden toegewezen aan deze specifieke subcategorie.
4.7. Begunstigde : de perso(o)n(en) die overeenkomstig artikel 10.2. van het Pensioenreglement aanspraak kan/kunnen maken op een Kapitaal-Overlijden in geval van overlijden van een Actieve of Passieve Aangeslotene.
4.8. Buffer : het positief verschil tussen het vermogen van het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw in het Pensioenfonds enerzijds en anderzijds (i) de bedragen ingeschreven op de Individuele Rekeningen van de Aangeslotenen en (ii) de Vestigingskapitalen van de Rentegenieters.
4.9. Datum van Betaling : de datums bepaald in artikels 16 en 17 van het Pensioenreglement.
4.10. Derde Werkgever : de natuurlijke of rechtspersoon die geen Werkgever is omdat hij hetzij (i) niet ressorteert onder het Aanvullend Paritair Comité voor de bedienden (PC 200), hetzij (ii) niet actief is in de Ondernemingsactiviteit Bouw, hetzij (iii) niet valt onder het toepassingsgebied van het Sectoraal Aanvullend Pensioenstelsel.
4.11. Dotatie(s) : de patronale bijdrage(n) bepaald in artikel 6 van het Pensioenreglement, die door de RSZ geïnd wordt bij de Werkgever conform de modaliteiten bepaald in de CAO SAP Bedienden Ondernemingsactiviteit Bouw.
4.12. Effectieve Dienstperiode : de periode waarvoor een Dotatie betaald wordt op basis van het "Referteloon van een Effectieve Dienstperiode".
4.13. Gelijkgestelde Periode : de periode bepaald in het Solidariteitsreglement waarvoor een Dotatie betaald wordt op basis van het "Referteloon van een Gelijkgestelde Periode".
4.14. Individuele Rekening : de binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw in het Pensioenfonds geopende individuele rekeningen, voor en op naam van elke Actieve Aangeslotene, die gecrediteerd worden met de Dotatie en het Toegewezen Rendement, alsook de binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw in het Pensioenfonds geopende individuele rekeningen, voor en op naam van elke Passieve Aangeslotene, die gecrediteerd worden met het Toegewezen Rendement.
4.15. Inrichter : het "Fonds voor Bestaanszekerheid voor de Sectorale Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", opgericht bij CAO van 16 november 2006 (met registratienummer 81548/CO/124) en omgevormd tot en aangeduid als multi-sectorale inrichter van zowel het sociaal sectoraal pensioenstelsel van de arbeiders van het Paritair Comité voor het bouwbedrijf (PC 124), het Construo Plan genoemd, als van het Sectoraal Aanvullend Pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw van het Aanvullend Paritair Comité voor de bedienden (PC 200) door de representatieve organisaties van het Paritair Comité voor het bouwbedrijf (PC 124) enerzijds en de representatieve organisaties van het Aanvullend Paritair Comité voor de bedienden (PC 200), anderzijds via de CAO hiertoe gesloten in het Paritair Comité voor het Bouwbedrijf (PC 124), respectievelijk de collectieve arbeidsovereenkomst het Aanvullend Paritair Comité voor de bedienden (PC 200) van 8 december 2022.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-f20deb30ba712eb6ca2d55e8 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
4.16. Kind : elk wettig, geadopteerd, gewettigd, erkend of natuurlijk kind van de Aangeslotene.
4.17. Normale Pensioenleeftijd : de toepasselijke wettelijke pensioenleeftijd, dit is 65 jaar tot 31 januari 2025, 66 jaar vanaf 1 februari 2025 en 67 jaar vanaf 1 februari 2030.
4.18. Onthaalstructuur : de verzekering gesloten door de Inrichter voor het beheer van de verworven reserves van de Actieve Aangeslotenen die gekozen hebben om de reserves opgebouwd in de pensioentoezegging van een derde Werkgever of een inrichter, andere dan de Inrichter, te transfereren naar de pensioeninstelling van hun Werkgever, waarvan het (onthaalstructuur)reglement is toegevoegd als Bijlage 2 bij dit Pensioenreglement.
4.19. Kapitaal-Overlijden : het voordeel bepaald in artikel 10 van dit Pensioenreglement.
4.20. Partner : is de echtgeno(o)t(e) van de Aangeslotene die niet uit de echt gescheiden is, noch wettelijk van tafel en bed gescheiden is,
of
de persoon van het andere of van hetzelfde geslacht, niet verwant met de Aangeslotene in de eerste, tweede of derde graad met wie de Aangeslotene samenleeft onder de vorm van de wettelijke samenwoning, zoals bedoeld in het Burgerlijk Wetboek (verklaring van wettelijke samenwoning afgelegd voor de ambtenaar van de burgerlijke stand van de gemeente waar zich de gemeenschappelijke woonplaats bevindt).
De Partner van de Actieve of Passieve Aangeslotene moet voldoen aan de hiervoor vermelde voorwaarden op het ogenblik van het overlijden van de betrokken Aangeslotene. De Partner van de Gepensioneerde Aangeslotene moet voldoen aan de hierboven vermelde voorwaarden op de datum van de omzetting van het Aanvullend Pensioenkapitaal door de Aangeslotene in een overdraagbare trimestriële rente en moet nog steeds aan die voorwaarden voldoen op het ogenblik van het overlijden van de Gepensioneerde Aangeslotene.
4.21. Pensioendatum : een onderscheid wordt gemaakt tussen Normale, Vervroegde en Uitgestelde Pensioendatum.
Normale Pensioendatum : de eerste dag van de maand die volgt op de maand waarin de Aangeslotene de Normale Pensioenleeftijd heeft bereikt.
Vervroegde Pensioendatum : de eerste dag van de maand die volgt op de maand waarin de Aangeslotene de Vervroegde Pensioenleeftijd bereikt heeft.
Uitgestelde Pensioendatum : voor de Actieve Aangeslotene die bij een Werkgever tewerkgesteld is na zijn Normale Pensioendatum, de eerste dag van de maand die volgt op de aanvraag tot opname van het Aanvullend Pensioenkapitaal door de betrokken Aangeslotene die reeds de Normale Pensioenleeftijd bereikt heeft, in zoverre zijn arbeidsovereenkomst met een Werkgever beëindigd werd. Voor de Passieve Aangeslotene, de eerste dag van de maand die volgt op de aanvraag tot opname van het Aanvullend Pensioenkapitaal door de betrokken Aangeslotene die reeds de Normale Pensioenleeftijd bereikt heeft.
4.22. Pensioenfonds : de Instelling voor Bedrijfspensioenvoorziening genaamd Pensio B, vergund op 18 december 2007, met identificatienummer toegekend door de FSMA : 50.584 en met ondernemingsnummer : 0888.025.595 dat het Sectoraal Aanvullend Pensioenstelsel beheert (pensioen- en solidariteitsinstelling) en dat opgericht werd onder de vorm van een OFP, organisme voor de financiering van de pensioenen.
4.23. Pensioenreglement : onderhavige tekst met inbegrip van eventuele bijlagen waarin de rechten en verplichtingen van de Inrichter, de Werkgevers, de Aangeslotenen, hun Begunstigden en Rechthebbenden bepaald worden, alsook de aansluitingsvoorwaarden en regels inzake de uitvoering van de Pensioentoezegging van het Sectoraal Aanvullend Pensioenstelsel opgenomen zijn.
4.24. Pensionering ("Pensioneert"/"Pensioneren") : met wettelijk pensioen gaan van de Aangeslotene in het wettelijk stelsel van werknemerspensioen.
4.25. Pensioentoezegging : de huidige pensioentoezegging van het type "cash balance" die door de Inrichter is ingevoerd bij sectorale collectieve arbeidsovereenkomst SAP Bedienden Ondernemingsactiviteit Bouw.
4.26. Prestaties : de sommen die betaald worden aan de Rechthebbenden op basis van het huidige Pensioenreglement.
4.27. Rechthebbende : een persoon die wettig aanspraak maakt en op basis van een wettelijke of gerechtelijke grondslag of oorzaak een aanspraak kan laten gelden op een voordeel krachtens het Pensioenreglement.
4.28. Referteloon : een onderscheid wordt gemaakt tussen (i) het Referentieloon voor een Effectieve Dienstperiode, dit wil zeggen het Referentieloon gerelateerd aan een Effectieve Dienstperiode, en (ii) het Referentieloon voor een Gelijkgestelde Periode, dit wil zeggen het Referentieloon gerelateerd aan een Gelijkgestelde Periode.
(i) Referteloon voor een Effectieve Dienstperiode : het loon op basis waarvan de Dotatie vermeld in artikel 6 van het Pensioenreglement wordt bepaald en dat gelijk is aan het aan socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368. Voor alle duidelijkheid wordt gepreciseerd dat alle loonelementen die volgens de gedane DmfA-aangifte van de betrokken kwartaalstaat (van het betrokken kwartaal) op dat ogenblik aangegeven werden als onderhevig aan socialezekerheidsbijdrage n met DmfA-bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA-bezoldigingscode 14, in aanmerking genomen worden als het bedoelde Referteloon. Dit betekent dat latere vrijstellingen, heffingen of invorderingen van socialezekerheidsbijdragen zonder enig gevolg blijven voor het voorheen in aanmerking genomen Referteloon, tenzij de regularisaties het gevolg zijn van laattijdige aangiftes of correcties doorgevoerd door of ten aanzien van de RSZ, voor redenen andere dan loon(her)kwalificaties, doch gerelateerd aan individuele of collectieve correcties, gerechtelijke beslissingen en dergelijke meer.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-4e4410fa8efecd357e316d32 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
(ii) Referteloon voor een Gelijkgestelde Periode : het fictief loon berekend volgens de bepalingen van het Solidariteitsreglement.
4.29. Rentegenieter : een persoon die een rente-uitkering ontvangt, overeenkomstig artikel 17 van het Pensioenreglement.
4.30. Ondernemingsactiviteit Bouw : de ondernemingsactiviteiten waarvoor het Paritair Comité voor het Bouwbedrijf (PC 124) bevoegd is, zoals vastgesteld in het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van e benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, zoals laatst gewijzigd door het koninklijk besluit van 4 augustus 2014. Ondernemingsactiviteiten moet hier begrepen worden in de zin van artikel 14/4, § 1, 1ste lid van de WAP.
4.31. Solidariteitsreglement : het reglement dat betrekking heeft op de solidariteitstoezegging van het sociaal sectoraal pensioenstelsel ingevoerd bij CAO SAP Bedienden Ondernemingsactiviteit Bouw dat is toegevoegd als Bijlage 3 bij de CAO SAP Bedienden Ondernemingsactiviteit Bouw.
4.32. Toegewezen Rendement : het rendement dat wordt toegekend aan de Individuele Rekeningen van de Actieve en Passieve Aangeslotenen. Het percentage van het Toegewezen Rendement is gelijk aan het percentage van de wettelijke minimum rendementsgarantie dat bepaald is in de wetgeving en reglementering inzake "vaste bijdragen" pensioentoezeggingen en "cash balance" pensioentoezeggingen en dat toegepast wordt op werkgeversbijdragen verschuldigd in dergelijke plannen vanaf vijf jaar aansluiting.
Het percentage van het Toegewezen Rendement zal automatisch aangepast worden wanneer de wetgeving en reglementering het percentage waarnaar hiervoor verwezen werd, zou wijzigen.
Voor de toepassing van het Toegewezen Rendement en de wettelijke minimum rendementsgarantie wordt de verticale methode toegepast.
4.33. Uitgesteld Aanvullend Pensioenkapitaal : het voordeel bepaald in en overeenkomstig artikel 8.3. van dit Pensioenreglement.
4.34. Uittreding : het begrip uittreding omvat de volgende situaties :
1) hetzij de beëindiging van de arbeidsovereenkomst van de Actieve Aangeslotene, anders dan door overlijden en Pensionering, bij een Werkgever, voor zover de betrokkene binnen de twee opeenvolgende kwartalen geen nieuwe arbeidsovereenkomst als Bediende Ondernemingsactiviteit Bouw heeft gesloten met een Werkgever, die aangesloten is bij het Sectoraal Aanvullend Pensioenstelsel;
2) hetzij het einde van de aansluiting vanwege het feit dat de Bediende niet langer voldoet aan de aansluitingsvoorwaarden van het Sectoraal Aanvullend Pensioenstelsel, zonder dat dit samenvalt met de beëindiging van de arbeidersovereenkomst, anders dan door overlijden of Pensionering;
3) hetzij het einde van de aansluiting vanwege het feit dat de werkgever, of in geval van de overgang van de arbeidsovereenkomst, de nieuwe werkgever niet (langer) valt onder het toepassingsgebied van de collectieve arbeidsovereenkomst die het Sectoraal Aanvullend Pensioenstelsel heeft ingevoerd en dus niet (langer) kwalificeert als een Werkgever in de zin van artikel 4.38. van dit Pensioenreglement.
4.35. Vervroegde Pensioenleeftijd : elke leeftijd gelegen tussen 60 en de Normale Pensioenleeftijd.
4.36. Verworven Reserves : de verworven reserves bij Uittreding berekend conform de wettelijke bepalingen ter zake.
4.37. Vestigingskapitalen : de vestigingskapitalen bepaald en berekend overeenkomstig de technische bijlage bij het Pensioenreglement.
4.38. Werkgever : een werkgever die ressorteert onder het Aanvullend Paritair Comité voor de bedienden (PC 200), die actief is in de Ondernemingsactiviteit Bouw en die valt onder het toepassingsgebied van het Sectoraal Pensioenstelsel. De Werkgever draagt één of meer van de volgende RSZ Kengetallen : 024, 026, 044 en 054.
4.39. WAP : de wet van 28 april 2003 betreffende de aanvullende pensioenen en het belastingstelsel van die pensioenen en van sommige aanvullende voordelen inzake sociale zekerheid.
HOOFDSTUK II. - Aansluitingsvoorwaarden
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fb35debc8dcff33105da45b0 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 10. Uitsluiting uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw ("buiten toepassing") - geen mogelijkheid tot opting-out
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fa19c87496731ddf5a20fa86 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. De Werkgevers, die voor al hun Bedienden Ondernemingsactiviteit Bouw uiterlijk op 1 januari 2023 in de betrokken Technische Bedrijfseenheid reeds voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw, worden uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, overeenkomstig de regels zoals vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst.
Daarnaast kunnen Werkgevers, die op of na 1 januari 2023 worden opgericht of pas vanaf of na 1 januari 2023 ten gevolge van gewijzigde omstandigheden (zoals onder meer een fusie, een splitsing, een overname of een andere transactie, een wijziging van paritair comité, een wijziging van activiteiten,...) hetzij (i) voor het eerst ressorteren onder PC 200 voor hun Bedienden Ondernemingsactiviteit Bouw, hetzij (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstellen, hetzij (iii) voor het eerst ressorteren onder PC 124 voor een deel van hun arbeiders, ook worden uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, op voorwaarde dat zij aantonen dat zij op dat moment voor al hun Bedienden Ondernemingsactiviteit Bouw in de betrokken Technische Bedrijfseenheid voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw.
De voorwaarden en modaliteiten om uitgesloten te worden en te blijven uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw (buiten toepassing) worden verder vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst, die integraal deel uitmaakt van deze collectieve arbeidsovereenkomst.
Deze Werkgevers en de Bedienden Ondernemingsactiviteit Bouw die zij tewerkstellen in de betrokken Technische Bedrijfseenheid nemen bijgevolg niet deel aan het SAP Bedienden Ondernemingsactiviteit Bouw, in zoverre en voor zolang de ondernemingspensioenstelsels van de betrokken Werkgevers te allen tijde gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw en de betrokken Werkgevers (blijven) voldoen aan de voorwaarden van "buiten toepassing", zoals vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-d407d2f03b77bf31ad0d399d (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De Werkgevers die op basis van artikel 10, § 1 worden vrijgesteld van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw, kunnen nadien op eender welk moment beslissen om voor de toekomst voor hun Bedienden Ondernemingsactiviteit Bouw in de betrokken Technische Bedrijfseenheid toch deel te nemen aan het SAP Bedienden Ondernemingsactiviteit Bouw.
Zij dienen in dat geval hun wens tot deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw te melden aan de Inrichter, volgens de modaliteiten die worden vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst. De deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw zal ingaan vanaf het eerstvolgend kwartaal na de bevestiging van deelname door de Inrichter aan de betrokken Werkgever.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c65b2a08fd4d86685d7a3de6 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 4. Procedure om vrijgesteld te worden van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw ("buiten toepassing")
```

### pc200-pension-binding-royal-decree-2025-08-29 p-53df2c7a5c3642992b1c948f (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Elke Werkgever, die overeenkomstig artikel 2, § 1 van deze Bijlage, gebruik wil blijven maken van de mogelijkheid om vanaf 1 januari 2026 verder buiten het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw te vallen, moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest - opgesteld volgens de modellen bijgevoegd aan deze Bijlage - opsturen naar de Inrichter ("Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", Koningsstraat 132, bus 3, 1000 Brussel). De datum op de poststempel geldt als bewijs van verzending.
Dit verzoek tot uitsluiting is eenmalig en verklaringen en attesten die na 15 september 2025 werden ingediend zullen niet meer in aanmerking worden genomen.
Aan de hand van de verklaringen en attesten en eventuele stavingstukken en na eventueel onderzoek beslist de Inrichter over het "buiten toepassingsgebied" gedekt door deze documenten en zal de Inrichter dit officieel aan de betrokken Werkgever bevestigen binnen de 2 maanden na ontvangst van de verklaring van de Werkgever en het actuarieel attest.
De Werkgevers die naar aanleiding van de invoering van het SAP Bedienden Ondernemingsactiviteit Bouw per 1 januari 2023, of nadien, officieel uitgesloten werden uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, maar uiterlijk op 15 september 2025 geen (geldig) verzoek tot verdere uitsluiting (met verklaring van de Werkgever en actuarieel attest) hebben ingediend bij de Inrichter, zijn vanaf 1 januari 2026 niet langer uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw. De betrokken Werkgevers vallen vanaf 1 januari 2026 onder het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw en hun Bedienden Ondernemingsactiviteit Bouw zullen aangesloten worden aan het SAP Bedienden Ondernemingsactiviteit Bouw vanaf het eerste kwartaal van 2026. Deze Werkgevers blijven er wel toe gehouden om tot en met 2025 te zorgen voor verdere aanvullende pensioenopbouw voor de betrokken Bedienden Ondernemingsactiviteit Bouw in het bestaande (BT) ondernemingsstelsel.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-35a283af671aea619a1675b6 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De Werkgever, die nadien overeenkomstig artikel 2, § 2 van deze Bijlage toepassing wil maken van de mogelijkheid om buiten het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw te vallen, moet hetzij zo snel mogelijk na de oprichting of de juridische wijziging, hetzij zo snel mogelijk na het moment waarop de Werkgever (i) voor het eerst ressorteert onder PC 200 voor zijn Bedienden Ondernemingsactiviteit Bouw, of (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstelt, of (iii) voor het eerst ressorteert onder PC 124 voor een deel van zijn arbeiders, per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest - opgesteld volgens de modellen bijgevoegd bij deze Bijlage - opsturen naar de Inrichter ("Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", Koningsstraat 132, bus 3, 1000 Brussel).
De betrokken Werkgever moet in dit aangetekend schrijven ook toelichten en aantonen dat hij aan de voorwaarden voldoet die zijn opgenomen in artikel 2, § 2 van deze Bijlage (zoals onder meer naargelang van toepassing de details omtrent de oprichting, de betrokken juridische wijziging of gewijzigde omstandigheden,...) en de nodige stavingstukken toevoegen (zoals onder andere een kopie van de publicatie van de oprichting of de juridische wijziging in de bijlagen van het Belgisch Staatsblad).
Teneinde onmiddellijk na de oprichting of de juridische wijziging, hetzij na de eerste tewerkstelling van Bedienden Ondernemingsactiviteit Bouw die vallen onder het toepassingsgebied van CAO SAP Bedienden Ondernemingsactiviteit Bouw, vrijgesteld te kunnen worden van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw, moet de Inrichter al de bovenvermelde documenten (aangetekend schrijven met de verklaring van de Werkgever, het actuarieel attest en de stavingstukken) hebben ontvangen tegen hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging, hetzij 6 maanden na de datum waarop de Werkgever voor het eerst (i) voor het eerst ressorteert onder PC 200 voor hun Bedienden Ondernemingsactiviteit Bouw, of (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstelt, of (iii) voor het eerst ressorteert onder PC 124 voor een deel van zijn arbeiders. De datum op de poststempel geldt als bewijs van verzending.
Aan de hand van de verklaringen en attesten en eventuele stavingstukken en na eventueel onderzoek beslist de Inrichter over de ingangsdatum van "buiten toepassingsgebied" gedekt door deze documenten en zal de Inrichter dit officieel aan de betrokken Werkgever bevestigen binnen de 2 maanden na de ontvangst van de verklaring van de Werkgever en het actuarieel attest.
Indien de RSZ, overeenkomstig artikel 11, § 3 van de CAO SAP Bedienden Ondernemingsactiviteit Bouw in de tussentijd reeds de patronale bijdragen ter financiering van het CAO SAP Bedienden Ondernemingsactiviteit Bouw zou geïnd hebben bij deze Werkgever (die vervolgens op basis van dit artikel vrijgesteld is van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw), dan zal de Inrichter de RSZ op de hoogte brengen dat de betrokken Werkgever is vrijgesteld van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw en zal dit rechtgezet worden via een annulatie in de DmfA op basis van de informatie die door de Inrichter aan de RSZ werd verstrekt.
Dit verzoek van de Werkgever tot uitsluiting is eenmalig en verklaringen en attesten die na de voormelde periode van 6 maanden werden ingediend zullen niet meer in aanmerking worden genomen.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-949f951921da063c949e0111 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. De verklaring van de Werkgever en het actuarieel attest zullen slechts geldig zijn indien deze zijn opgesteld volgens de modellen, zoals opgenomen in deze Bijlage 2. Tevens moeten alle documenten correct en volledig ingevuld, gedateerd en ondertekend zijn door de Werkgever respectievelijk de verantwoordelijke voor de actuariële functie van de pensioeninstelling(en) die de ondernemingspensioenstelsels uitvoert/uitvoeren en tijdig worden ingediend.
```

### programme-act-2022-12-26 p-bfd190c47798070e3704145e (context by lk-e8c8f514-a7c7-47e6-a8dc-43e2c083fac5)

```text
Art. 37. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�.
De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
Onderafdeling 10. - Verplichtingen ten hoofde van de natuurlijke personen
```

