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
  "seconds": 14.6,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 }
]
```

## lk-06db70dd-0142-40bb-afba-ecd3eabc3f21

- inputSha256: `ef10730b826fae8e1f2bbad82a24dbb865f5c4bd91128e2f4f82db7b779cd2b4`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-b20ddfa76729baac29d8b7df (context), economic-law-code-2013/p-dd329d209ce47abc3168075b (cited), economic-law-code-2013/p-ba3fe9634502f75f91ab8344 (cited), economic-law-code-2013/p-079af55e27f611c7eedc1011 (context), economic-law-code-2013/p-a2558c21d2d67dfdad41813b (cited), economic-law-code-2013/p-6a477824d9305f5fd7385fb1 (context), economic-law-code-2013/p-19a2c80065603be6ebfb10e5 (context), economic-law-code-2013/p-a30738163014614f6839f9d0 (cited), economic-law-code-2013/p-badc45cbcb7b8c73777959cb (context), economic-law-code-2013/p-a783c52c4ac285f4112a67b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06db70dd-0142-40bb-afba-ecd3eabc3f21","kind":"obligation","title":"Producers and distributors must, on request and within the scope of their activities, cooperate with the competent authorities in the actions taken to avoid the risks of products they supply or have supplied (Code of Economic Law art. IX.8 § 5)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de persoon die beroepshalve betrokken is bij de verhandelingsketen of de dienstverlening en wiens activiteit geen invloed heeft op de veiligheidskenmerken van de producten;"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"De producenten en distributeurs verlenen de bevoegde autoriteiten desgevraagd, en binnen het bestek van hun activiteiten, samenwerking"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"bij de acties die ondernomen zijn om de risico's, verbonden aan producten die zij leveren of geleverd hebben, te vermijden."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-a30738163014614f6839f9d0","quote":"is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>"}],"actor":{"text":"Producers within Book IX, which include the service provider established in a Member State and the employer that makes products for use at its own workplace, and distributors.","evidenceIds":["e1","e2","e3"]},"action":{"text":"On request, and within the scope of their activities, cooperate with the competent authorities in the actions undertaken to avoid the risks connected with products they supply or have supplied.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).","evidenceIds":["e6"]}],"timing":[{"text":"Triggered by a request of the competent authorities; no deadline is set in the text.","evidenceIds":["e4"]}],"limitations":["Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 5). Which authorities are competent was not researched.","For products within Regulation (EU) 2023/988 (consumer products, from 13 December 2024) the Regulation's own operator duties apply as directly applicable EU law; how they combine with this Book IX duty for the same product was not researched, and whether Book IX was amended to align was not verified (the archived Code still cites Directive 2001/95/EC). Services and products made available only to workers fall outside the Regulation's product definition, so this Book IX rule is the one to read for them; that reading is not certified.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-09ca9762-712a-4efc-8b99-92effc3af163, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-09ca9762-712a-4efc-8b99-92effc3af163","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-12-12","evidenceIds":["e9","e8"],"note":"Start of the wording quoted in this record: the date that Justel shows for the insertion of Art. I.10, Art. IX.1 and Art. IX.8. The later change of Art. I.10 (16 July 2016) concerns only the definition of service in item 5, which is not quoted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78

- inputSha256: `a471444d627074b6c1c45115b58fd46f69db69672dfdc87acc3a6a76937a5c72`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-079af55e27f611c7eedc1011 (context), economic-law-code-2013/p-a2558c21d2d67dfdad41813b (cited), economic-law-code-2013/p-6a477824d9305f5fd7385fb1 (context), economic-law-code-2013/p-b20ddfa76729baac29d8b7df (context), economic-law-code-2013/p-dd329d209ce47abc3168075b (cited), economic-law-code-2013/p-ba3fe9634502f75f91ab8344 (cited), economic-law-code-2013/p-a783c52c4ac285f4112a67b8 (context), economic-law-code-2013/p-19a2c80065603be6ebfb10e5 (context), economic-law-code-2013/p-a30738163014614f6839f9d0 (cited), economic-law-code-2013/p-badc45cbcb7b8c73777959cb (context), economic-law-code-2013/p-83e6f67cf698ce091ba9b334 (context), economic-law-code-2013/p-34d7f0a582cf2cb66a75a2a7 (cited), economic-law-code-2013/p-ebb9ac75f4a77939171e3da0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78","kind":"obligation","title":"Producers, including service providers, and distributors must immediately notify the Central Contact Point for products when they know, or professionally should know, that a product or service they placed on the market carries risks for the user incompatible with the general safety obligation or breaches a decree under art. IX.4 §§ 1 and 3 or IX.5 §§ 1 and 2, giving at least identification, a full risk description, tracing information and the steps taken (Code of Economic Law art. IX.8 § 4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"De producenten en distributeurs stellen het Centraal Meldpunt voor producten onmiddellijk in kennis wanneer zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve behoren te weten, dat een product of dienst, door hen op de markt gebracht, voor de gebruiker risico's met zich brengt die onverenigbaar zijn met de algemene veiligheidsverplichting"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"De producenten en distributeurs stellen het Centraal Meldpunt voor producten onmiddellijk in kennis"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"of niet in overeenstemming is met een besluit genomen ter uitvoering van artikel IX.4"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"naar gelang het geval de consument, de werkgever of de werknemer;"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a30738163014614f6839f9d0","quote":"is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"een volledige beschrijving van het aan de betrokken producten verbonden risico;"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"alle beschikbare informatie aan de hand waarvan het product kan worden getraceerd;"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"een beschrijving van de ondernomen stappen om risico's voor de gebruikers te voorkomen."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"De Koning kan de inhoud en de vorm van het aangifteformulier vaststellen."},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-34d7f0a582cf2cb66a75a2a7","quote":"optreden als Belgisch contactpunt voor de Europese uitwisselingssystemen in verband met de veiligheid van producten;"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-34d7f0a582cf2cb66a75a2a7","quote":"Binnen de Federale Overheidsdienst Economie"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-34d7f0a582cf2cb66a75a2a7","quote":"optreden als het contactpunt waar producenten en distributeurs een ernstig ongeval ten gevolge van het gebruik van het door hen geleverde of ter beschikking gestelde product of geleverde dienst melden"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>"}],"actor":{"text":"Producers within Book IX, which include the service provider established in a Member State and the employer that makes products for use at its own workplace, and distributors.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Immediately notify the Central Contact Point for products when they know, or on the basis of the information in their possession professionally ought to know, that a product or service they placed on the market carries risks for the user that are incompatible with the general safety obligation, or does not comply with a decree taken under art. IX.4 §§ 1 and 3 or art. IX.5 §§ 1 and 2.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Products include any tangible good an employer puts into use or makes available to a worker for the worker's work; users are, as the case may be, the consumer, the employer or the worker.","evidenceIds":["e6","e7"]},{"text":"Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).","evidenceIds":["e8"]},{"text":"The Central Contact Point for products is set up within the FPS Economy and acts, among other tasks, as the Belgian contact point for the European exchange systems on product safety and as the point where producers and distributors report a serious accident (art. IX.12); that accident-reporting task is not analysed in this record.","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"Immediately (onmiddellijk) on actual or constructive knowledge.","evidenceIds":["e4"]}],"quantities":[{"text":"Minimum content: data to identify the product or batch exactly, a full description of the risk, all available tracing information and a description of the steps taken to prevent risks to users; the King may set the content and form of the notification form.","evidenceIds":["e9","e10","e11","e12"]}],"limitations":["Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 4). Definitions from art. I.10 (p-dd329d209ce47abc3168075b, p-ba3fe9634502f75f91ab8344) and the scope rule from art. IX.1. The identification item (§ 4, 1°) is not quoted because the extracted text has an encoding error.","For consumer products within Regulation (EU) 2023/988 the Regulation sets its own notification channel (the Safety Business Gateway to market surveillance authorities, arts. 9(8), 12(4) and 20; see the separate GPSR records split from the same original). The archived Code still names the Central Contact Point and cites Directive 2001/95/EC; whether Book IX was amended to align, and how the two channels combine for one product, was not verified. Services and products made available only to workers fall outside the Regulation, so this rule is the one to read for them; that reading is not certified.","Workplace safety of work equipment is mainly governed by the Act of 4 August 1996 on well-being at work and the Codex; their relation to Book IX was not researched.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).","For Flie: a safety incident or near-miss record could prompt the office to consider this notification; Flie must not send it or claim it was made without confirmation from the authority.","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-09ca9762-712a-4efc-8b99-92effc3af163, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-09ca9762-712a-4efc-8b99-92effc3af163","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-12-12","evidenceIds":["e18","e17"],"note":"Start of the wording quoted in this record: the date that Justel shows for the insertion of Art. I.10, Art. IX.1, Art. IX.8 and Art. IX.12. The later change of Art. I.10 (16 July 2016) concerns only the definition of service in item 5, which is not quoted. In Art. IX.12 the change of 16 July 2016 concerns only a word in item 1 that is not quoted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-11c5a720-00db-43e6-809b-2615f23efd51

- inputSha256: `92cf75a7babcf2bcfe7218af1ec8fab4bb43ae283e49b1895c10bcdeda4b765f`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-250c649edf420f4daded9f39 (context), economic-law-code-2013/p-b63bf30eba300bbbeb0e80ed (cited), economic-law-code-2013/p-85724492a5e3d68c6c013407 (cited), economic-law-code-2013/p-20d2b5d2db5167c80425bfb6 (context), economic-law-code-2013/p-27598813d5bf32fcd71fcd68 (context), economic-law-code-2013/p-098d024696723d298aad7a76 (cited), economic-law-code-2013/p-27ceb1588b732a9e8f9eae5e (cited), economic-law-code-2013/p-1efe7094e9cea2b38e9d4ca1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11c5a720-00db-43e6-809b-2615f23efd51","kind":"obligation","title":"Code of Economic Law art. III.82: self-employed natural persons, Belgian legal persons and other listed enterprises must keep accounts suited to the nature and size of their business","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"De volgende ondernemingen zijn boekhoudplichtig :"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"die in Belgi"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"zelfstandig een beroepsactiviteit uitoefent;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"iedere onderneming met in Belgi"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"Elke boekhoudplichtige onderneming voert een voor de aard en de omvang van haar bedrijf passende boekhouding en neemt de bijzondere wetsvoorschriften betreffende dat bedrijf in acht."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"de natuurlijke personen waarvan de zelfstandige beroepsactiviteit bestaat uit het uitoefenen van"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-85724492a5e3d68c6c013407","quote":"De boekhouding van boekhoudplichtige ondernemingen omvat al hun verrichtingen, bezittingen, en rechten van welke aard ook, en hun vorderingen, schulden en verplichtingen van welke aard ook."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"iedere onderneming naar Belgisch recht in de zin van artikel I.1. eerste lid, b) en c);"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"de openbare instellingen naar Belgisch recht die een statutaire opdracht vervullen van"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(b) iedere rechtspersoon;"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(c) iedere andere organisatie zonder rechtspersoonlijkheid."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"Niettegenstaande het voorgaande zijn geen ondernemingen, behoudens voor zover anders bepaald in de hierna volgende boeken of andere wettelijke bepalingen die in dergelijke toepassing voorzien :"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"<W 2018-04-15/14, art. 79, 059; Inwerkingtreding : 01-11-2018>"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-85724492a5e3d68c6c013407","quote":"<W 2018-04-15/14, art. 80, 059; Inwerkingtreding : 01-11-2018>"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"<W 2018-04-15/14, art. 35, 059; Inwerkingtreding : 01-05-2018>"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"<W 2019-03-23/06, art. 28, 070; Inwerkingtreding : 01-05-2019>"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"<W 2019-03-17/14, art. 118, 071; Inwerkingtreding : 01-05-2019>"}],"actor":{"text":"Enterprises with an accounting obligation: every self-employed natural person carrying on a professional activity in Belgium; every enterprise under Belgian law within art. I.1, first paragraph, 1°, b) and c) (legal persons and organisations without legal personality), which, unless a provision says otherwise, does not include the organisations that art. I.1, 1°, second subparagraph, excludes from 'enterprise' (such as non-distributing organisations without legal personality and public-law legal persons that offer no goods or services on a market); enterprises with Belgian branches; and listed public and other institutions.","evidenceIds":["e1","e2","e3","e4","e8","e9","e10","e11","e12"]},"action":{"text":"Keeps accounts appropriate to the nature and size of its business, covering all its transactions, assets, rights, claims, debts and obligations, and complies with special legal rules for its business.","evidenceIds":["e5","e7"]},"exceptions":[{"text":"Not subject: natural persons whose self-employed activity consists only of directorships, certain agricultural enterprises, associations under equivalent special rules, political parties, certain income earners under art. 90, 1°bis Income Tax Code, and autonomous federal administrative services.","evidenceIds":["e6"]}],"limitations":["Research package rq-30571bc3e8fddd56a955b8139a6aa80a (arts. III.82 and III.83). Extraction replaced the ë in “België” by a replacement character; quotes are split around it.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","Simplified accounting for small enterprises (art. III.85) and the royal decrees on minimum chart of accounts were not analysed.","For Flie: Flie is not an accounting system; exports it produces (payroll, mileage, work-order and invoice-preparation data) may become supporting documents for the company’s accounts.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: after review run-lr5-opus-p102-a, the actor now follows art. III.82's reference to art. I.1, first paragraph, 1°, b) and c), with the art. I.1 exclusions; whether Book III provides otherwise for any excluded organisation was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e13","e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. III.82, Art. III.83, Art. I.1. An earlier wording may have applied before this date. The present wording of one listed exception, for agricultural enterprises (art. III.82 § 1, second paragraph, 2°), dates from 1 May 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-23d3bf4f-f999-44a7-908f-6eab577b1162

- inputSha256: `dbd4b865818393d84ced1317806b96f42d36bcf7909457228c16b0b403c1a23a`
- dependencyDigests: `{"lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155": "5eb781a25407944c4c0eaa505216df38003b0c0477db1331de9ad70fa69a6c2b", "lk-79448326-cb1b-4a88-9693-aeafd60330cd": "100a1cdd4e32e8d6fcaac4a9312ed3e603e5f19ca51953cbf1cbb1059c1c93db"}`
- passages: constructiv-basic-safety-training-faq/p-002ba483f57e70266a91118a (context), constructiv-basic-safety-training-faq/p-e8b4a8341c0e538ea8017548 (cited), constructiv-basic-safety-training-faq/p-7c11a246032ae44f2024424d (cited), constructiv-basic-safety-training-faq/p-9639a5ea357a8d096b707564 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (cited), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (cited), royal-decree-2001-01-25/p-7aa60028a47ea8f1f503c0e7 (cited), royal-decree-2001-01-25/p-690f0c25662182ebc683aafa (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (context), royal-decree-2001-01-25/p-2b0ced39872dcafd6ed0587d (context), royal-decree-2001-01-25/p-9cb2071bf41fe9e9ee327f83 (cited), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (context), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context), royal-decree-2001-01-25/p-4b469f829a0567f0f3901665 (context), royal-decree-2001-01-25/p-7c382cb9ff13a4bfe59dbd07 (cited), royal-decree-2001-01-25/p-fb79ae6eddbc42fb278404ff (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23d3bf4f-f999-44a7-908f-6eab577b1162","kind":"obligation","title":"Constructiv FAQ (guidance, not law): the fund reads the basic safety training of the royal decree on temporary or mobile sites as applying, beyond PC 124, to self-employed persons, foreign workers, trainees, working employers, pensioners working limited hours and drivers delivering to sites, on every site whatever its location or kind of work and even without a declaration of works, but not to workshop or plant staff while they do not work on a site; the binding decree limits this by its art. 2 scope, the 'works relating to the realisation of the structure' trigger of art. 50bis, § 1, the art. 50bis, § 2 presumptions and the art. 50septies EU exemption","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Les indépendants, ouvriers étrangers, stagiaires, ... qui n’appartiennent pas à la CP 124 doivent-ils également répondre à cette obligation de formation ?"},{"id":"e2","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"mais relèvent bien du champ d’application de l’AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles. Ces statuts sont donc également soumis à cette obligation."},{"id":"e3","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Aussi longtemps qu’il n’est pas question d’occupation sur le chantier, l’obligation de formation telle que définie dans l’AR chantiers temporaires ou mobiles ou dans la CCT du 12/05/2022"},{"id":"e4","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Les chauffeurs qui livrent des matériaux sur les chantiers temporaires ou mobiles ne doivent pas répondre à la CCT du 12 mai 2022"},{"id":"e5","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"ils doivent donc suivre la formation de base en sécurité (à moins qu’ils puissent recourir à l’une ou l’autre dispense)."},{"id":"e6","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Oui - L’emplacement du chantier et la nature des travaux n’ont aucune importance."},{"id":"e7","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"valent pour tous les chantiers, également ceux pour lesquels aucune déclaration de travaux n’est obligatoire."},{"id":"e8","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"les indépendants et les employeurs exerçant personnellement une activité manuelle professionnelle sur le chantier, suivent également la formation de base en sécurité"},{"id":"e9","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-7c11a246032ae44f2024424d","quote":"Oui, à moins qu’elles ne puissent recourir à l’une ou l’autre dispense."},{"id":"e13","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Un chantier temporaire ou mobile est un lieu où s'effectuent les travaux du bâtiment ou de génie civil tels que repris dans l'article 2 de l'AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles."},{"id":"e14","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Donc, si la centrale à béton temporaire se trouve sur un chantier"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"is elke aannemer ertoe gehouden aan zijn werknemers een"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie."},{"id":"e20","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Les personnes pensionnées qui travaillent un nombre limité d’heures sur un chantier temporaire ou mobile doivent-elles suivre la formation de base en sécurité ?"},{"id":"e21","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot"},{"id":"e22","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het"},{"id":"e23","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e24","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen."},{"id":"e30","sourceId":"royal-decree-2001-01-25","passageId":"p-9cb2071bf41fe9e9ee327f83","quote":"Dit besluit is van toepassing op de tijdelijke of mobiele bouwplaatsen, namelijk de plaatsen waar de"},{"id":"e31","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"§ 2. Dit besluit is niet van toepassing op :"},{"id":"e32","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"1° de boor- en winningswerkzaamheden in de winningsindustrieën;"},{"id":"e33","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"2° de montage van installaties, inzonderheid, productie-, transformatie-, transport- en behandelingsinstallaties"},{"id":"e34","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"en de tussenkomsten op deze installaties, met uitzondering van de werken bedoeld in § 1, 6°, en van de werken"},{"id":"e35","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"die betrekking hebben op de funderingen, op de beton- en de metselwerken en op de dragende structuren;"},{"id":"e36","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e37","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e38","sourceId":"royal-decree-2001-01-25","passageId":"p-7c382cb9ff13a4bfe59dbd07","quote":"Afdeling VI. - Bepalingen van toepassing op alle bouwplaatsen."},{"id":"e39","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e40","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"},{"id":"e41","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"(+ modification CCT du 14 septembre 2023 et du 19 mars 2026)"}],"actor":{"text":"Per the FAQ: everyone working on a temporary or mobile site outside the PC 124 agreement, including self-employed persons, foreign workers, trainees, working employers, pensioners and delivery drivers; the binding duties are the contractor's for its workers (art. 50bis, lk-79448326-cb1b-4a88-9693-aeafd60330cd) and the self-employed persons' and working employers' own (art. 50sexies, lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155).","evidenceIds":["e1","e2","e8","e20","e9"]},"action":{"text":"Per the FAQ: these persons must follow the basic safety training (unless an exemption applies), because they fall within the royal decree of 25 January 2001 even though they are outside the PC 124 collective agreement.","evidenceIds":["e2","e5","e9"]},"conditions":[{"text":"Per the FAQ, a temporary or mobile site is any place where the building or civil-engineering works of art. 2 of the royal decree are carried out; location and kind of work do not matter, and the duty also applies to small jobs for private clients and to sites without a mandatory declaration of works.","evidenceIds":["e6","e7","e13"]},{"text":"Binding limit on the FAQ's 'location and kind of work do not matter': Scope of the royal decree (art. 2): temporary or mobile sites are the places where the building or civil-engineering works listed in art. 2, § 1 are carried out. The decree does not apply to (1°) drilling and extraction in the extractive industries, or (2°) the assembly of installations, in particular production, transformation, transport and treatment installations, and interventions on them, except utility-line works of § 1, 6° and works on foundations, concrete and masonry and load-bearing structures. For works carried out by a single contractor in an establishment where the client employs workers (§ 2, 3°), section VI, which contains arts. 50bis to 50septies, still applies.","evidenceIds":["e30","e31","e32","e33","e34","e35","e36","e37","e38"]},{"text":"Binding trigger: art. 50bis, § 1 imposes the contractor's training duty for carrying out works relating to the realisation of the structure on a temporary or mobile site.","evidenceIds":["e21","e11"]}],"exceptions":[{"text":"Binding presumptions (art. 50bis, § 2, extended to self-employed persons by art. 50sexies): a person is presumed to have the basic safety training with an attestation of other training giving the knowledge of § 1, or with at least five years' experience in the last ten years from work on a temporary or mobile site. These are the exemptions the FAQ's 'unless an exemption applies' refers to, together with the PC 124 agreement's own equivalences.","evidenceIds":["e22","e23","e24","e5","e9"]},{"text":"Royal decree, art. 50septies (binding): the training duties of art. 50bis, §§ 1 to 3 and art. 50sexies do not apply to employers established in another EU member state, for their workers and when they work on the site themselves, nor to self-employed persons established in another EU member state, if they can show that comparable basic-safety-training conditions set in another member state are met. The FAQ's mention of foreign workers is read subject to this exception.","evidenceIds":["e15","e16","e17","e18"]},{"text":"Per the FAQ, staff not employed on a site (workshop staff, concrete-plant operators) are outside the duty as long as they do not work on a site, but fall under it as soon as they do, for example at a temporary concrete plant on a site.","evidenceIds":["e3","e14"]},{"text":"Per the FAQ (the fund's reading): delivery drivers fall outside the PC 124 agreement but under the royal decree, unless an exemption applies. Whether delivery-only drivers carry out 'works relating to the realisation of the structure' (art. 50bis, § 1) is not stated in the decree's text.","evidenceIds":["e4","e5","e21"]}],"limitations":["Guidance, not law: FAQ of Constructiv, the construction sector's training fund (constructiv-basic-safety-training-faq, authority INSTRUCTION, French text as archived). It interprets the royal decree of 25 January 2001 on temporary or mobile sites (arts. 50bis to 50septies, inserted by the royal decree of 7 April 2023, in force 15 April 2023) and the PC 124 collective agreement of 12 May 2022 as amended on 14 September 2023 and 19 March 2026. Where the FAQ goes beyond the decree, the decree is the default and the FAQ is the fund's reading only. The page date and later changes were not verified.","The FPS Employment FAQ reads delivery drivers differently (in principle outside unless they directly apply or place the materials on the structure; lk-e23d3606-fbf6-4630-890a-5b1dbf79150e). The decree's text decides; neither guidance reading is binding, and the company settles its own practice with its advisor.","The FAQ answers that pensioners working a limited number of hours must follow the training unless an exemption applies; the decree has no age or hours threshold, which is consistent with that answer.","The PC 124 collective-agreement rules (equivalences, 8-hour sector training, one-month deadline, 10-year refresher with the 31 December 2035 transition) are covered by propositions on the PC 124 agreements (for example lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73 and lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209); the decree's deadlines and the 2023 transition are in lk-79448326-cb1b-4a88-9693-aeafd60330cd and lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155.","Relevance for Flie: a training or exemption record per person (employees and subcontractor staff) could support the company's own check before site assignment; an unavailable training or equivalence document is an unknown evidence state, not proof of non-compliance, and the worker check-in must not be blocked on it.","LR5 improvement 2026-12-15: created as a successor of lk-62a7f441-f130-46d8-b255-b67d4586673e after the initial reviews run-lr5-opus-w5-82fa-a and run-lr5-opus-w5-82fa-b (ATOMICITY, SCOPE, EXCEPTIONS); keeps the FAQ's scope reading as guidance, adds the binding art. 2, § 2 exclusions, the art. 50bis, § 1 trigger and the art. 50bis, § 2 presumptions from the archived decree, and replaces the earlier limitation that arts. 2 and 3 were not read.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-62a7f441-f130-46d8-b255-b67d4586673e","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e13","e14","e11","e15","e16","e17","e18"],"note":"The FAQ's scope reading taken out of the compound FAQ-and-decree record, with its original evidence."},{"type":"DEPENDS_ON","target":"lk-79448326-cb1b-4a88-9693-aeafd60330cd","evidenceIds":["e11","e21"],"note":"The FAQ interprets the contractor's art. 50bis duty recorded in the target."},{"type":"DEPENDS_ON","target":"lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155","evidenceIds":["e8","e24"],"note":"The FAQ's statements on self-employed persons and working employers interpret the art. 50sexies duty recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e39","e40","e41"],"note":"Start of the binding training rules of the royal decree of 25 January 2001 that the FAQ interprets (arts. 50bis to 50septies), not of the FAQ. The publication date of the archived FAQ text is unknown; it mentions the collective agreement of 19 March 2026, so this text of the FAQ is not older than that agreement."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a

- inputSha256: `96075f997b2de1a4186f6ece88d9f7d515c0790c9274dd5479934f4938d878be`
- dependencyDigests: `{}`
- passages: architect-profession-act-1939-02-20/p-c72a398812f5c41c2c8d4889 (context), architect-profession-act-1939-02-20/p-9a8bdce85da30b120ad360ea (cited), architect-profession-act-1939-02-20/p-9746ca84c388f345cf91d4f8 (context), architect-profession-act-1939-02-20/p-5b40e1967740c43e7ac9787f (context), architect-profession-act-1939-02-20/p-7778f8fe16f386697a37e368 (cited), architect-profession-act-1939-02-20/p-ab9dc17ed161902501003b33 (cited), architect-profession-act-1939-02-20/p-7dc524ad72e237ef25b30b1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a","kind":"financial","title":"Architect Act of 20 February 1939, art. 12 (Act of 15 February 2006, in force 1 July 2007): legal persons that practise the architect profession under the Act are civilly liable for paying the fines and carrying out the remedial measures to which their organs and appointees are sentenced","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"architect-profession-act-1939-02-20","passageId":"p-9a8bdce85da30b120ad360ea","quote":"De rechtspersonen die overeenkomstig deze wet het beroep van architect uitoefenen zijn burgerlijk aansprakelijk voor de betaling van de boetes en de uitvoering van de herstelmaatregelen waartoe hun organen en aangestelden werden veroordeeld."},{"id":"e2","sourceId":"architect-profession-act-1939-02-20","passageId":"p-9a8bdce85da30b120ad360ea","quote":"<W 2006-02-15/45, art. 7, 006; Inwerkingtreding : 01-07-2007>"},{"id":"e3","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"Een rechtspersoon die over rechtspersoonlijkheid beschikt, mag het beroep van architect uitoefenen indien hij aan de volgende voorwaarden beantwoordt:"},{"id":"e4","sourceId":"architect-profession-act-1939-02-20","passageId":"p-ab9dc17ed161902501003b33","quote":"<W 2024-05-03/40, art. 2, 014; Inwerkingtreding : 22-06-2024>"},{"id":"e5","sourceId":"architect-profession-act-1939-02-20","passageId":"p-9a8bdce85da30b120ad360ea","quote":"<W 2006-02-15/45, art. 7, 006; Inwerkingtreding : 01-07-2007>"}],"actor":{"text":"Legal persons practising the architect profession under the Act (art. 2, § 2).","evidenceIds":["e1","e3"]},"action":{"text":"Pay the fines, and carry out the remedial measures, to which their organs and appointees were sentenced.","evidenceIds":["e1"]},"conditions":[{"text":"An organ or appointee of the legal person has been sentenced to a fine or remedial measure.","evidenceIds":["e1"]}],"timing":[{"text":"Applies from 1 July 2007 (art. 7 of the Act of 15 February 2006).","evidenceIds":["e2"]}],"limitations":["Source: Justel consolidated Dutch text of the Act of 20 February 1939 on the protection of the title and profession of architect (architect-profession-act-1939-02-20; text updated to 12 June 2024, last amendment Act of 3 May 2024 in force 22 June 2024; Act in force 4 April 1939). The extractor renders some accented characters and paragraph signs as U+FFFD; quotes avoid them. Force on 16 December 2026 and later amendments were not verified. Art. 13 is shown only as '<overgangsbepaling>' (transitional provision) without text.","The article does not limit the fines to those of the 1939 Act; which convictions it covers, and how it relates to the general criminal liability of legal persons, was not researched.","For Flie: none; background on architect companies only.","LR5 improvement 2026-12-16: split from the compound record lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3, which two blind Opus initial reviews (run-lr5-opus-w8-58a7-a and -b, package lp-58a7aea2d560a08c9ca49124) found had filed this civil liability as a condition of the title prohibition; this record states art. 12 alone.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3","evidenceIds":["e1"],"note":"Atomic successor: art. 12 (civil liability of architect legal persons)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-07-01","evidenceIds":["e5","e4"],"note":"Start of art. 12, the rule of this record, in its present wording. Art. 2 § 2, cited only to identify the legal persons that practise, was replaced on 22 June 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3

- inputSha256: `609d56485e59bb62badc50a95e0c0f1880ed18abb29881adcf851721e9677f05`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-11665fc746b21682c4f22549 (context), economic-law-code-2013/p-d7af5494648cd81dedb2fc0d (cited), economic-law-code-2013/p-2449465d7e2f314bfafef126 (context), economic-law-code-2013/p-9fed95d4f430412551d168b5 (context), economic-law-code-2013/p-5da1049eedbb8f3a7c2acdaf (cited), economic-law-code-2013/p-25b226aae0ebf70ffcff1aaf (context), economic-law-code-2013/p-2e8633073c3d74ac8b94db83 (context), economic-law-code-2013/p-fac0e7da2aad249fd724baa9 (cited), economic-law-code-2013/p-12a6fc30f6d4ff7f222e9c93 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3","kind":"prohibition","title":"Demanding payment from a consumer for products supplied without being asked for is an aggressive practice prohibited in all circumstances; the consumer is exempt from paying and silence is not consent (Code of Economic Law arts. VI.103 6° and VI.38)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-d7af5494648cd81dedb2fc0d","quote":"Worden onder alle omstandigheden, als oneerlijke handelspraktijken beschouwd, de volgende agressieve handelspraktijken"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-d7af5494648cd81dedb2fc0d","quote":"vragen om onmiddellijke dan wel uitgestelde betaling of om terugzending of bewaring van producten die de onderneming heeft geleverd, maar waar de consument niet om heeft gevraagd"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-5da1049eedbb8f3a7c2acdaf","quote":"is de consument in elk geval vrijgesteld van betaling van de prijs en van elke andere tegenprestatie"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-5da1049eedbb8f3a7c2acdaf","quote":"Het feit dat hij niet reageert op de levering betekent niet dat hij ermee instemt."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-fac0e7da2aad249fd724baa9","quote":"Oneerlijke handelspraktijken van ondernemingen jegens consumenten zijn verboden."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-5da1049eedbb8f3a7c2acdaf","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-d7af5494648cd81dedb2fc0d","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-fac0e7da2aad249fd724baa9","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise dealing with a consumer.","evidenceIds":["e1"]},"action":{"text":"Does not demand immediate or deferred payment, return or safekeeping of products it supplied that the consumer did not ask for.","evidenceIds":["e2","e5"]},"conditions":[{"text":"In case of such unsolicited supply the consumer is in any case exempt from paying the price or any other consideration; failure to respond is not consent.","evidenceIds":["e3","e4"]}],"limitations":["Research packages rq-75b08a008cd9829f652b6e21b16aa0fc (arts. VI.95 and VI.103) and rq-077921129c6531e832feb9dd8bb9659b (art. VI.38). 'Products' covers goods and services (art. I.1, not re-read).","For Flie: additional works not requested by a private customer should not be invoiced as if agreed; Flie's planned 'signed additional works' could keep the customer's explicit agreement before such work is invoiced. Whether work necessary to complete an agreed job counts as unsolicited is a legal question left to the company.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e8","e9","e7"],"note":"Start of the wording quoted in this record: the date that Justel shows for the insertion of Art. VI.103, Art. VI.95 and Art. VI.38. The later changes of Art. VI.38 (2022 and 2026) do not touch the quoted third paragraph."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-63a50c8e-cc4d-4c27-b668-1915feb58224

- inputSha256: `ed4671574c4723d7b0e7794375a528ede7e403064c7e051d8459bde19ad11de9`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-b20ddfa76729baac29d8b7df (context), economic-law-code-2013/p-dd329d209ce47abc3168075b (cited), economic-law-code-2013/p-ba3fe9634502f75f91ab8344 (cited), economic-law-code-2013/p-079af55e27f611c7eedc1011 (context), economic-law-code-2013/p-a2558c21d2d67dfdad41813b (cited), economic-law-code-2013/p-6a477824d9305f5fd7385fb1 (context), economic-law-code-2013/p-19a2c80065603be6ebfb10e5 (context), economic-law-code-2013/p-a30738163014614f6839f9d0 (cited), economic-law-code-2013/p-badc45cbcb7b8c73777959cb (context), economic-law-code-2013/p-a783c52c4ac285f4112a67b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63a50c8e-cc4d-4c27-b668-1915feb58224","kind":"obligation","title":"Distributors must not supply products they know, or should professionally have concluded from the information available to them, do not meet the applicable safety requirements, and must take part in monitoring product safety by passing on risk information, keeping and providing documentation to trace product origin and cooperating with the measures of producers and authorities (Code of Economic Law art. IX.8 § 3)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de persoon die beroepshalve betrokken is bij de verhandelingsketen of de dienstverlening en wiens activiteit geen invloed heeft op de veiligheidskenmerken van de producten;"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"De distributeurs dragen bij tot de naleving van de toepasselijke veiligheidseisen, met name door geen producten te leveren waarvan zij weten"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"of op grond van de hun ter beschikking staande gegevens beroepshalve hadden moeten concluderen, dat deze niet aan die eisen voldoen"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"nemen zij binnen het bestek van hun activiteiten deel aan de bewaking van de veiligheid van de op de markt gebrachte producten"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"vooral door informatie over de risico's van de producten door te geven"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"de nodige documentatie bij te houden en te verstrekken om de oorsprong van producten op te sporen"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"medewerking te verlenen aan de door de producenten en de bevoegde autoriteiten genomen maatregelen om de risico's te vermijden"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a30738163014614f6839f9d0","quote":"is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Voor de toepassing van boek IX gelden de volgende definities"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"elk lichamelijk goed dat ongeacht of het nieuw, tweedehands of opnieuw in goede staat gebracht is, tegen betaling of gratis, in het kader van een handelsactiviteit of in het kader van een dienst aan een gebruiker wordt geleverd of ter beschikking gesteld"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk."},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Worden eveneens beoogd de installaties, met andere woorden de gezamenlijke constructie van producten, zodanig opgesteld dat zij in samenhang functioneren."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Worden echter niet beoogd de tweedehands producten die als antiek worden geleverd of de producten die voor gebruik moeten worden gerepareerd of opnieuw in goede staat moeten worden gebracht, op voorwaarde dat de leverancier de persoon aan wie hij het product levert hiervan duidelijk op de hoogte stelt;"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"\" gebruiker \" : naar gelang het geval de consument, de werkgever of de werknemer;"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>"}],"actor":{"text":"Distributors within Book IX: professionals in the marketing chain or in service provision whose activity does not affect the safety characteristics of the products (art. I.10).","evidenceIds":["e1"]},"action":{"text":"Contribute to compliance with the applicable safety requirements, in particular by not supplying products they know, or should professionally have concluded on the basis of the information in their possession, do not meet those requirements; and, within the scope of their activities, take part in monitoring the safety of products placed on the market, in particular by passing on information on product risks, keeping and providing the documentation needed to trace the origin of products, and cooperating in the measures that producers and the competent authorities take to avoid the risks.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).","evidenceIds":["e8"]},{"text":"Book IX scope (art. I.10, 1° and 12°): a 'product' is any tangible good, new, second-hand or reconditioned, supplied or made available to a user, for payment or free of charge, in a commercial activity or in the context of a service, and also any tangible good that an employer puts into use, or makes, to be made available to a worker for the performance of his work; installations (products assembled so that they function together) are included; second-hand products supplied as antiques and products that must be repaired or reconditioned before use are excluded, provided the supplier clearly informs the person to whom it supplies the product. 'User' means, as the case may be, the consumer, the employer or the worker. Book IX is therefore not limited to consumer products: work equipment an employer provides to its workers is within the definition.","evidenceIds":["e10","e11","e12","e13","e14","e15"]}],"limitations":["Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 3). Definition of distributor from art. I.10 (p-dd329d209ce47abc3168075b).","For products within Regulation (EU) 2023/988 (applicable from 13 December 2024), assess GPSR Articles 2 and 3(1), the applicable sector-specific requirements and operator duties. Services as such are not products, but products supplied with a service and products reasonably foreseeably used by consumers may meet Article 3(1). A professional-only label does not alone establish exclusion. How EU duties combine with this Book IX duty for the same product and whether Book IX was amended to align were not verified (the archived Code still cites Directive 2001/95/EC). Do not infer universal coexistence. The GPSR art. 3(1) consumer-product definition is the scope of the EU regime, not of Book IX, whose own scope is art. I.10, 1° and 12°.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).","For Flie: a construction company that resells products may be a distributor; Flie offers no traceability register and must not present a record as fulfilling this duty.","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-0002198c-1858-4b39-aae4-e1b225b203d6, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Residual QA follow-up to PR #233: archived GPSR Article 3(1) supports the scope qualification; original split-parent history and Belgian obligation retained. No independent approval.","LR5 improvement 2026-12-15: two blind Opus reviews (run-lr5-opus-w5-82fa-a and -b) found the scope condition taken from GPSR art. 3(1) instead of the Book IX definitions. Verified against the archived art. I.10, 1° and 12°: the GPSR condition and its evidence are removed and replaced by the Book IX product and user definitions, which expressly include goods an employer puts into use for its workers and installations; the caution against inferring Book IX coverage of worker-only products contradicted art. I.10, 1° and is corrected. The earlier QA note that GPSR art. 3(1) supports the scope qualification is superseded."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0002198c-1858-4b39-aae4-e1b225b203d6","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-12-12","evidenceIds":["e18","e17"],"note":"Start of the wording quoted in this record: the date that Justel shows for the insertion of Art. I.10, Art. IX.1 and Art. IX.8. The later change of Art. I.10 (16 July 2016) concerns only the definition of service in item 5, which is not quoted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-683792ff-44cf-446d-baca-24f1f24535e7

- inputSha256: `903c8afccceef66b1957c616ce9a4fbbd145236fa48ccb4d4f169ae5260f9d03`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-b20ddfa76729baac29d8b7df (context), economic-law-code-2013/p-dd329d209ce47abc3168075b (cited), economic-law-code-2013/p-ba3fe9634502f75f91ab8344 (cited), economic-law-code-2013/p-079af55e27f611c7eedc1011 (context), economic-law-code-2013/p-a2558c21d2d67dfdad41813b (cited), economic-law-code-2013/p-6a477824d9305f5fd7385fb1 (context), economic-law-code-2013/p-19a2c80065603be6ebfb10e5 (context), economic-law-code-2013/p-a30738163014614f6839f9d0 (cited), economic-law-code-2013/p-badc45cbcb7b8c73777959cb (context), economic-law-code-2013/p-a783c52c4ac285f4112a67b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-683792ff-44cf-446d-baca-24f1f24535e7","kind":"obligation","title":"Producers must give users the information they need to assess the risks of a product over its normal or reasonably foreseeable life that are not immediately recognisable without a suitable warning, and to protect themselves against them; a warning does not release them from the other requirements of Book IX (Code of Economic Law art. IX.8 § 1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"De producenten verstrekken binnen het bestek van hun activiteiten de gebruiker de informatie die hem in staat stelt zich een oordeel te vormen over de aan een product inherente risico's"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"gedurende de normale of redelijkerwijs te verwachten gebruiksduur"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"en zich tegen deze risico's te beschermen."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"indien deze risico's zonder passende waarschuwing niet onmiddellijk herkenbaar zijn"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-a30738163014614f6839f9d0","quote":"is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"Een dergelijke waarschuwing ontslaat de betrokkenen evenwel niet van de verplichting de andere bij dit boek gestelde eisen na te komen."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Voor de toepassing van boek IX gelden de volgende definities"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"elk lichamelijk goed dat ongeacht of het nieuw, tweedehands of opnieuw in goede staat gebracht is, tegen betaling of gratis, in het kader van een handelsactiviteit of in het kader van een dienst aan een gebruiker wordt geleverd of ter beschikking gesteld"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk."},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Worden eveneens beoogd de installaties, met andere woorden de gezamenlijke constructie van producten, zodanig opgesteld dat zij in samenhang functioneren."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Worden echter niet beoogd de tweedehands producten die als antiek worden geleverd of de producten die voor gebruik moeten worden gerepareerd of opnieuw in goede staat moeten worden gebracht, op voorwaarde dat de leverancier de persoon aan wie hij het product levert hiervan duidelijk op de hoogte stelt;"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"\" gebruiker \" : naar gelang het geval de consument, de werkgever of de werknemer;"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>"}],"actor":{"text":"Producers within Book IX: the manufacturer of the product or the service provider established in a Member State, and the employer that makes products for use at its own workplace, among the other persons of art. I.10.","evidenceIds":["e1","e2"]},"action":{"text":"Within the scope of their activities, give the user the information that lets the user assess the risks inherent in a product during its normal or reasonably foreseeable period of use and protect against those risks. A warning does not release the producer from the other requirements of Book IX.","evidenceIds":["e3","e4","e5","e8"]},"conditions":[{"text":"Applies where those risks are not immediately recognisable without a suitable warning.","evidenceIds":["e6"]},{"text":"Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).","evidenceIds":["e7"]},{"text":"Book IX scope (art. I.10, 1° and 12°): a 'product' is any tangible good, new, second-hand or reconditioned, supplied or made available to a user, for payment or free of charge, in a commercial activity or in the context of a service, and also any tangible good that an employer puts into use, or makes, to be made available to a worker for the performance of his work; installations (products assembled so that they function together) are included; second-hand products supplied as antiques and products that must be repaired or reconditioned before use are excluded, provided the supplier clearly informs the person to whom it supplies the product. 'User' means, as the case may be, the consumer, the employer or the worker. Book IX is therefore not limited to consumer products: work equipment an employer provides to its workers is within the definition.","evidenceIds":["e10","e11","e12","e13","e14","e15"]}],"limitations":["Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 1). Definition of producer from art. I.10 (p-dd329d209ce47abc3168075b).","A warning does not release the producer from the other requirements of Book IX (art. IX.8 § 1, second paragraph); this is stated as a qualification of the action, not an exception to it.","For products within Regulation (EU) 2023/988 (applicable from 13 December 2024), assess GPSR Articles 2 and 3(1), the applicable sector-specific requirements and operator duties. Services as such are not products, but products supplied with a service and products reasonably foreseeably used by consumers may meet Article 3(1). A professional-only label does not alone establish exclusion. How EU duties combine with this Book IX duty for the same product and whether Book IX was amended to align were not verified (the archived Code still cites Directive 2001/95/EC). Do not infer universal coexistence. The GPSR art. 3(1) consumer-product definition is the scope of the EU regime, not of Book IX, whose own scope is art. I.10, 1° and 12°.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).","For Flie: no product-information feature exists; Flie must not present any record as fulfilling this duty.","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-0002198c-1858-4b39-aae4-e1b225b203d6, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Residual QA follow-up to PR #233: archived GPSR Article 3(1) supports the scope qualification; original split-parent history and Belgian obligation retained. No independent approval.","LR5 improvement 2026-12-15: two blind Opus reviews (run-lr5-opus-w5-82fa-a and -b) found the scope condition taken from GPSR art. 3(1) instead of the Book IX definitions. Verified against the archived art. I.10, 1° and 12°: the GPSR condition and its evidence are removed and replaced by the Book IX product and user definitions, which expressly include goods an employer puts into use for its workers and installations; the caution against inferring Book IX coverage of worker-only products contradicted art. I.10, 1° and is corrected. The earlier QA note that GPSR art. 3(1) supports the scope qualification is superseded."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0002198c-1858-4b39-aae4-e1b225b203d6","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-12-12","evidenceIds":["e18","e17"],"note":"Start of the wording quoted in this record: the date that Justel shows for the insertion of Art. I.10, Art. IX.1 and Art. IX.8. The later change of Art. I.10 (16 July 2016) concerns only the definition of service in item 5, which is not quoted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-73cbd1d3-1ce1-4410-849a-882886e87268

- inputSha256: `b9fa2a1d7a6dae3bc3726f6c228a95edea473ea095110e4989e488579f20b7f1`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-9633cc39458e5ac7a79f5922 (context), economic-law-code-2013/p-cd624a594323484348e4f2e8 (cited), economic-law-code-2013/p-973bc229c44a534bfe2858a2 (cited), economic-law-code-2013/p-6d8df4f7a057398820f3eded (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73cbd1d3-1ce1-4410-849a-882886e87268","kind":"obligation","title":"An enterprise providing services to a consumer gives a free proof document on request, unless a quotation or invoice with the prescribed particulars was issued or the price was fixed as a lump sum in advance; the consumer need only pay on delivery of a mandatory proof document (Code of Economic Law arts. VI.89-VI.90)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"Elke onderneming die diensten verleent aan de consument is verplicht aan de consument die erom verzoekt, gratis een bewijsstuk af te geven."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"of indien een bestek of factuur die de in paragraaf 2 genoemde vermeldingen bevat, wordt afgegeven"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"Deze verplichting vervalt indien de prijs van de dienst werd medegedeeld overeenkomstig artikel VI.3"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"die het verlenen van een dienst tot voorwerp hebben voor een vast totaalbedrag dat"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"bepaalt, hetzij op algemene wijze, hetzij voor de diensten of categorie"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-973bc229c44a534bfe2858a2","quote":"De consument moet de geleverde diensten slechts betalen bij de afgifte van het gevraagde bewijsstuk, indien deze afgifte dwingend is voorgeschreven krachtens artikel VI.89."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"Onder de toepassing van dit artikel vallen niet de overeenkomsten die onder de benaming \"forfaitair bedrag\" of onder enige andere gelijkwaardige benaming zijn aangegaan"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"en dat op deze dienst in zijn geheel betrekking heeft"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-cd624a594323484348e4f2e8","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-973bc229c44a534bfe2858a2","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise providing services to a consumer.","evidenceIds":["e1"]},"action":{"text":"Issues a proof document (bewijsstuk) free of charge to a consumer who asks for one.","evidenceIds":["e1"]},"conditions":[{"text":"The particulars of the proof document are set by royal decree; no royal decree was checked.","evidenceIds":["e5"]},{"text":"Where issuing the document is mandatory, the consumer only has to pay for the services when it is delivered.","evidenceIds":["e6"]}],"exceptions":[{"text":"The obligation lapses if the price of the service was indicated under art. VI.3 § 2 or a quotation or invoice with the prescribed particulars is issued.","evidenceIds":["e2","e3"]},{"text":"Contracts concluded as a lump sum ('forfaitair bedrag') for a fixed total price agreed before the service and covering it as a whole are excluded.","evidenceIds":["e4","e7","e8"]}],"limitations":["Research package rq-75b08a008cd9829f652b6e21b16aa0fc. The implementing royal decree on the proof document (particulars, categories of services) is not archived; its existence and content were not verified.","For Flie: an invoice or work-order summary for private customers could carry the particulars once known; until the royal decree is archived they are unknown and Flie must not claim an invoice satisfies art. VI.89.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the date that Justel shows for the insertion of Art. VI.89 and Art. VI.90. The later change of Art. VI.89 § 3 (1 January 2018, advisory committee) is not quoted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1

- inputSha256: `2e0c18d08454fffbcae285cd2c36203f2dff1a46a04baafe4d250a8bb35374a4`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-b20ddfa76729baac29d8b7df (context), economic-law-code-2013/p-dd329d209ce47abc3168075b (cited), economic-law-code-2013/p-ba3fe9634502f75f91ab8344 (cited), economic-law-code-2013/p-079af55e27f611c7eedc1011 (context), economic-law-code-2013/p-a2558c21d2d67dfdad41813b (cited), economic-law-code-2013/p-6a477824d9305f5fd7385fb1 (context), economic-law-code-2013/p-19a2c80065603be6ebfb10e5 (context), economic-law-code-2013/p-a30738163014614f6839f9d0 (cited), economic-law-code-2013/p-badc45cbcb7b8c73777959cb (context), economic-law-code-2013/p-a783c52c4ac285f4112a67b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1","kind":"obligation","title":"Producers must take measures suited to their products and services to stay informed of their risks and to be able to act on them, including withdrawal, warnings and recall; the measures include marking the producer's identity and the product or batch reference, unless omission is justified, and, where applicable, sample testing, complaint investigation, a complaints register and informing distributors of product monitoring (Code of Economic Law art. IX.8 § 2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"maatregelen die zijn afgestemd op de kenmerken van de door hen geleverde producten en diensten"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"op de hoogte te kunnen blijven van de risico's van deze producten en diensten;"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"de passende acties te kunnen ondernemen om deze risico's te voorkomen, waaronder het uit de handel nemen, het aangepast en doeltreffend waarschuwen van de gebruikers en het terugroepen."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"de vermelding, op het product of op de verpakking ervan, van de identiteit en de contactinformatie van de producent alsmede de referentie van het product of, in voorkomend geval, van de partij waartoe het product behoort, tenzij weglating van die vermelding gerechtvaardigd is"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"het uitvoeren van steekproeven op de in de handel gebrachte producten, het onderzoek van de klachten en, in voorkomend geval, het bijhouden van een klachtenregister"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"het inlichten van de distributeurs door de producent over de bewaking van de producten"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-a30738163014614f6839f9d0","quote":"is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Voor de toepassing van boek IX gelden de volgende definities"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"elk lichamelijk goed dat ongeacht of het nieuw, tweedehands of opnieuw in goede staat gebracht is, tegen betaling of gratis, in het kader van een handelsactiviteit of in het kader van een dienst aan een gebruiker wordt geleverd of ter beschikking gesteld"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Worden eveneens beoogd de installaties, met andere woorden de gezamenlijke constructie van producten, zodanig opgesteld dat zij in samenhang functioneren."},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Worden echter niet beoogd de tweedehands producten die als antiek worden geleverd of de producten die voor gebruik moeten worden gerepareerd of opnieuw in goede staat moeten worden gebracht, op voorwaarde dat de leverancier de persoon aan wie hij het product levert hiervan duidelijk op de hoogte stelt;"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"\" gebruiker \" : naar gelang het geval de consument, de werkgever of de werknemer;"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>"},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>"}],"actor":{"text":"Producers within Book IX: the manufacturer of the product or the service provider established in a Member State, and the employer that makes products for use at its own workplace, among the other persons of art. I.10.","evidenceIds":["e1","e2"]},"action":{"text":"Within the scope of their activities, take measures suited to the characteristics of the products and services they supply so that they can stay informed of the risks of those products and services and take appropriate action to prevent them, including withdrawal from the market, adequate and effective warnings to users and recall. The measures include marking the producer's identity and contact details and the product reference or, where relevant, its batch on the product or its packaging, unless omission is justified; and, in all cases where appropriate, sample testing of marketed products, investigating complaints, where relevant keeping a complaints register, and informing distributors of the monitoring of the products.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).","evidenceIds":["e9"]},{"text":"Book IX scope (art. I.10, 1° and 12°): a 'product' is any tangible good, new, second-hand or reconditioned, supplied or made available to a user, for payment or free of charge, in a commercial activity or in the context of a service, and also any tangible good that an employer puts into use, or makes, to be made available to a worker for the performance of his work; installations (products assembled so that they function together) are included; second-hand products supplied as antiques and products that must be repaired or reconditioned before use are excluded, provided the supplier clearly informs the person to whom it supplies the product. 'User' means, as the case may be, the consumer, the employer or the worker. Book IX is therefore not limited to consumer products: work equipment an employer provides to its workers is within the definition.","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 2). The actions can be made compulsory by the King or by the minister or the minister's delegate under arts. IX.4 and IX.5, which were not read.","For products within Regulation (EU) 2023/988 (applicable from 13 December 2024), assess GPSR Articles 2 and 3(1), the applicable sector-specific requirements and operator duties. Services as such are not products, but products supplied with a service and products reasonably foreseeably used by consumers may meet Article 3(1). A professional-only label does not alone establish exclusion. How EU duties combine with this Book IX duty for the same product and whether Book IX was amended to align were not verified (the archived Code still cites Directive 2001/95/EC). Do not infer universal coexistence. The GPSR art. 3(1) consumer-product definition is the scope of the EU regime, not of Book IX, whose own scope is art. I.10, 1° and 12°.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).","For Flie: a construction company acting as service provider might keep complaint and incident records; Flie offers no product-safety register and must not present a record as fulfilling this duty.","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-0002198c-1858-4b39-aae4-e1b225b203d6, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Residual QA follow-up to PR #233: archived GPSR Article 3(1) supports the scope qualification; original split-parent history and Belgian obligation retained. No independent approval.","LR5 improvement 2026-12-15: two blind Opus reviews (run-lr5-opus-w5-82fa-a and -b) found the scope condition taken from GPSR art. 3(1) instead of the Book IX definitions. Verified against the archived art. I.10, 1° and 12°: the GPSR condition and its evidence are removed and replaced by the Book IX product and user definitions, which expressly include goods an employer puts into use for its workers and installations; the caution against inferring Book IX coverage of worker-only products contradicted art. I.10, 1° and is corrected. The earlier QA note that GPSR art. 3(1) supports the scope qualification is superseded."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0002198c-1858-4b39-aae4-e1b225b203d6","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-12-12","evidenceIds":["e19","e18"],"note":"Start of the wording quoted in this record: the date that Justel shows for the insertion of Art. I.10, Art. IX.1 and Art. IX.8. The later change of Art. I.10 (16 July 2016) concerns only the definition of service in item 5, which is not quoted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6

- inputSha256: `ec4778da36dced992a6e688ee4de9722ade2786c5b61f86dd4a106e98a0dc01d`
- dependencyDigests: `{}`
- passages: civil-code-book-8-evidence-2019/p-66cd76ad3fe213050431ba1d (context), civil-code-book-8-evidence-2019/p-8adf05031e45a7b43f12c71a (cited), civil-code-book-8-evidence-2019/p-61c17408840e34f83fe33673 (cited), civil-code-book-8-evidence-2019/p-498a3c8deb1d6748282b93af (cited), civil-code-book-8-evidence-2019/p-73c2c6d0caa0e7423431d2df (cited), civil-code-book-8-evidence-2019/p-25be979a1109d8a80dea671f (cited), civil-code-book-8-evidence-2019/p-393cd4da0f2ee842798479f1 (context), civil-code-book-8-evidence-2019/p-43dd546d1aa7c650edafa7c6 (context), civil-code-book-8-evidence-2019/p-12617943993343293eab3349 (cited), civil-code-book-8-evidence-2019/p-9dd8357cd6a28774e986e303 (context), civil-code-book-8-evidence-2019/p-03bb769e7e8e017a42b50c74 (context), civil-code-book-8-evidence-2019/p-cba0ef3347d569e175c31ff0 (cited), civil-code-book-8-evidence-2019/p-d03cf6d4da045900a87c2d27 (context), civil-code-book-7-act-2026/p-3ea282754549fc1e246f7924 (context), civil-code-book-7-act-2026/p-a43a88d6504c57cf2c883aae (cited), civil-code-book-7-act-2026/p-1e23f101fcfa8de715aad37d (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6","kind":"threshold","title":"Civil Code Book 8 art. 8.9: a legal act of EUR 3,500 or more must be proven by a signed writing; for continuing contracts the value is the remuneration over at most one year (with exceptions in arts. 8.10 to 8.13)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8adf05031e45a7b43f12c71a","quote":"De rechtshandeling met betrekking tot een som of een waarde die gelijk is aan of hoger is dan 3 500,00 euro, moet door de partijen worden bewezen door een ondertekend geschrift."},{"id":"e2","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8adf05031e45a7b43f12c71a","quote":"Het bewijs boven of tegen een ondertekend geschrift kan enkel worden geleverd door een ander ondertekend geschrift"},{"id":"e3","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8adf05031e45a7b43f12c71a","quote":"Voor duurcontracten is de waarde die in rekening moet worden genomen, de totale waarde van de vergoedingen van de prestaties voor een maximale duur van"},{"id":"e4","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8adf05031e45a7b43f12c71a","quote":"mag het bewijs geleverd worden met alle bewijsmiddelen."},{"id":"e5","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-61c17408840e34f83fe33673","quote":"kan het bewijs van een eenzijdige rechtshandeling met alle bewijsmiddelen worden geleverd."},{"id":"e6","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-25be979a1109d8a80dea671f","quote":"kan het ondertekend geschrift worden vervangen door een bekentenis, een beslissende eed of een begin van bewijs door geschrift voor zover dit laatste wordt aangevuld met een ander bewijsmiddel."},{"id":"e7","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-12617943993343293eab3349","quote":"zijn alle regels van dit boek van aanvullend recht."},{"id":"e8","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8adf05031e45a7b43f12c71a","quote":"Dat bedrag kan worden aangepast bij een koninklijk besluit"},{"id":"e9","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"Bewijs kan tussen ondernemingen of tegen ondernemingen, zoals omschreven in artikel I.1, eerste lid van het Wetboek economisch recht worden geleverd door alle bewijsmiddelen"},{"id":"e10","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-73c2c6d0caa0e7423431d2df","quote":"De in artikel 8.9 bedoelde regels lijden uitzondering in geval van"},{"id":"e11","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-73c2c6d0caa0e7423431d2df","quote":"morele onmogelijkheid zich een akte te verschaffen of indien het gebruikelijk is geen akte op te stellen."},{"id":"e12","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-73c2c6d0caa0e7423431d2df","quote":"Hetzelfde geldt wanneer de akte verloren is gegaan door overmacht."},{"id":"e13","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-cba0ef3347d569e175c31ff0","quote":"Inwerkingtreding : 1 november 2020"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-a43a88d6504c57cf2c883aae","quote":"In artikel 8.11, § 1, eerste lid, van hetzelfde Wetboek worden worden de woorden \", zoals omschreven in artikel I.1, eerste lid, van het Wetboek economisch recht\" opgeheven."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"}],"actor":{"text":"Parties to a legal act (for example a contract for works or services) who must prove it, in particular where one party is not an enterprise.","evidenceIds":["e1"]},"action":{"text":"Proves a legal act concerning a sum or value of EUR 3,500 or more by a signed writing; proof beyond or against a signed writing requires another signed writing, even below that amount.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For continuing contracts the value counted is the total remuneration for at most one year; where the value cannot be determined when the act arises, all means of proof are allowed.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Unilateral legal acts may be proven by all means (art. 8.10), subject to statutory exceptions.","evidenceIds":["e5"]},{"text":"The signed writing may be replaced by a confession, a decisive oath, or a beginning of proof in writing supplemented by another means of proof (art. 8.13).","evidenceIds":["e6"]},{"text":"Book 8 rules other than its definitions are supplementary law (art. 8.2), so parties may agree otherwise unless the law provides differently; between and against enterprises art. 8.11 allows all means of proof (separate proposition).","evidenceIds":["e7","e9"]},{"text":"The rules of art. 8.9 do not apply where it is materially or morally impossible to obtain a deed, where it is customary not to draw one up, or where the deed was lost through force majeure (art. 8.12).","evidenceIds":["e10","e11","e12"]}],"quantities":[{"text":"EUR 3,500 threshold, adjustable by royal decree; one-year cap on the value counted for continuing contracts.","evidenceIds":["e1","e3","e8"]}],"limitations":["Research package rq-0bafa4566b03525f124c5518b7d4f375.","Civil Code Book 8 (Act of 13 April 2019), in force 1 November 2020 according to the archived Justel header; the archived consolidation is updated to 29 March 2024. Later amendments, if any, were not checked.","Whether a royal decree has changed the EUR 3,500 amount was not checked.","For Flie, the threshold matters mainly for jobs for private (consumer) customers: a quote or work order accepted in the app is only a signed writing if it carries a signature in the sense of art. 8.1.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-01","evidenceIds":["e13","e14","e15","e16"],"note":"Start date that Justel shows for Book 8; the archived copy shows no later amendment for the quoted parts of Art. 8.9, Art. 8.10, Art. 8.13, Art. 8.2 and Art. 8.12. For Art. 8.11 it lists the Act of 22 July 2026: art. 10 of that Act deletes the reference to the definition of enterprise in art. I.1 of the Code of Economic Law ('zoals omschreven in artikel I.1, eerste lid') from 1 September 2027 (art. 50). The rule that enterprises may use all means of proof stays."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a649bfb5-04e6-4069-b7da-637f90ad5b64

- inputSha256: `094a5b59a79b4b66f285cff68a6a538ec164a2db7588920db0cab9a0c1c5b8a9`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-199b27c933fb9fd511c3210e (context), economic-law-code-2013/p-4af995514d12ed5891750bbc (cited), economic-law-code-2013/p-8962765cabc87d9107fce990 (context), economic-law-code-2013/p-52cb17aa16bbeafec4d2bc2a (context), economic-law-code-2013/p-98704a4e28669156ae1323a6 (cited), economic-law-code-2013/p-8ea2aea5bc2b7ddec7aedc40 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a649bfb5-04e6-4069-b7da-637f90ad5b64","kind":"obligation","title":"The first payment reminder to a consumer must state the balance due and the damages amount that will be claimed, the creditor's name and company number, the product and due date, and the 14-day period before costs, interest or indemnities can be claimed (Code of Economic Law art. XIX.2 § 3)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"De eerste herinnering bevat minimaal de volgende gegevens:"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"het verschuldigde saldo en het bedrag van het schadebeding"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"de naam of de benaming, en het ondernemingsnummer van de onderneming die schuldeiser is;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"een beschrijving van het product dat de schuld heeft doen ontstaan, alsook de datum van opeisbaarheid van deze schuld;"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"waarbinnen de schuld moet terugbetaald worden vooraleer enige kost, interesten of vergoedingen bedoeld in artikel XIX.4 mogen worden gevorderd."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-98704a4e28669156ae1323a6","quote":"Het eerste lid is niet van toepassing op artikel XIX.2"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-98704a4e28669156ae1323a6","quote":"<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>"}],"actor":{"text":"Undertaking sending the first reminder for an overdue consumer debt.","evidenceIds":["e1"]},"action":{"text":"Includes in the first reminder at least: the balance due and the amount of the damages clause that will be claimed if not paid within the 14-day period; its name and company number; a description of the product that gave rise to the debt and its due date; and the period within which the debt must be paid before any costs, interest or indemnities under art. XIX.4 may be claimed.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"Missing content under § 3, 1° to 4° does not trigger the automatic exemption from the damages clause of art. XIX.15 (it remains penalised under art. XV.125/2/1).","evidenceIds":["e6"]}],"limitations":["Research package rq-6a09138403d9789dcb00d10c94785933 (art. XIX.2 § 3); art. XIX.15 second paragraph (passage p-98704a4e28669156ae1323a6, package rq-2c5925c76f654398ce5038193e8dac94) is cited for the exception.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Book XIX title 1 was inserted by the law of 4 May 2023 and applies from 1 September 2023; transitional rules for debts or contracts predating that date were not located in this batch.","'Product' (product) covers goods and services under the Code's definitions (art. I.1), which were not re-read.","For Flie: an invoicing or payment-follow-up feature for private clients would need to respect these rules; Flie's current scope (REG-019a5498) was not compared. Whether a given client is a consumer is a fact the company must establish.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the date that Justel shows for the insertion of Art. XIX.2 and Art. XIX.15. For contracts concluded before that date the start is not verified: the transitional article of the Act of 4 May 2023 is not archived. The Chamber's text of the bill (DOC 55 3132/007, art. 15) gives such contracts a later start, reported as 1 December 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cf0ee4c4-5eb7-48d7-9d71-6b57e780589b

- inputSha256: `8a2409657d7c651d48a973d8069318908bd5f4da6fd0524187a6fd9cd327f334`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf0ee4c4-5eb7-48d7-9d71-6b57e780589b","kind":"deadline","title":"Book 7 Act commencement and enumerated early articles","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"}],"actor":{"text":"Act inserting Book 7.","evidenceIds":["e1"]},"action":{"text":"Commences on first day of the twelfth month after the publication month, except specified articles.","evidenceIds":["e1"]},"exceptions":[{"text":"Articles 6, 8, 11, 14 and 15 commence on the tenth day after publication.","evidenceIds":["e2"]}],"timing":[{"text":"First day of the twelfth month following publication month.","evidenceIds":["e1"]}],"limitations":["Future/transition-sensitive amendment; verify authentic publication, article 49 and article 50 exceptions and agreement terms; not a current executable rule.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e3","e2","e4"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there. By derogation, arts. 6, 8, 11, 14 and 15 of the Act entered into force on the tenth day after publication, 3 October 2026 (art. 50, second paragraph)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06

- inputSha256: `46b5eb7f7e918a0b15e18b2d801f2b77280e2696162f4247bea6f2d934e9eaf4`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context), wellbeing-at-work-code-2017/p-e14b90b72250d85a6888a348 (context), wellbeing-at-work-code-2017/p-9731886e2fcce40d31195b68 (cited), wellbeing-at-work-code-2017/p-116dacb7c4db61b2bed3cfbe (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06","kind":"reference","title":"Liquid fuel storage rooms of heating departments: title 5 of Book III of the Codex on well-being at work applies, also in buildings without workplaces (annex 7 point 4.6.2)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Voor brandstofopslagruimtes gelden de voorschriften van titel 5 \"Opslagplaatsen voor ontvlambare vloeistoffen\" van boek III van de codex over het welzijn op het werk."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"Deze titel is niet van toepassing:"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"1� op transportvoertuigen;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"2� op fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"3� op hoeveelheden kleiner dan:"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"a) 50 liter zeer licht ontvlambare en licht ontvlambare vloeistoffen;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"b) 500 liter ontvlambare vloeistoffen;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"c) 3 000 liter brandbare vloeistoffen;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"4� op voedingshouders van voertuigen en motoren met inwendige verbranding;"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"5� op vloeibaar gemaakte ontvlambare gassen;"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"6� op verdeeltoestellen, zoals benzine- en dieselpompen voor autobrandstof."},{"id":"e21","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The decree names no duty-holder for this reference; the duty-holders are those named in title 5 of Book III of the Codex, which were not analysed for this record.","evidenceIds":["e1"]},"action":{"text":"The requirements of title 5 \"Storage places for flammable liquids\" of Book III of the Codex on well-being at work apply to liquid fuel storage rooms, and also to liquid fuel storage rooms in buildings where there are no workplaces, with modifications (see the exception below and the separate retention record).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Chapter 4 of annex 7 applies to the heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (point 4.2); those annexes are archived only as images, so which heating departments are covered stays unknown.","evidenceIds":["e4"]},{"text":"Royal decree art. 1: the basic standards do not apply to existing buildings; they apply to buildings to be erected and to extensions, limited to the extension.","evidenceIds":["e7"]},{"text":"Title 5 itself applies to storage places of extremely flammable, highly flammable, flammable and combustible liquids (Codex art. III.5-1, first paragraph).","evidenceIds":["e9"]}],"exceptions":[{"text":"Point 4.9: for buildings whose building application was submitted before 1 July 2022, point 4.6.2 does not apply. Whether title 5 then applies on its own terms (for example where there are workplaces) is outside this record.","evidenceIds":["e5","e6"]},{"text":"In buildings without workplaces, art. III.5-8 and point 2.1 of annex III.5-1, which refer to art. 52 of the General Regulation for Labour Protection (ARAB), do not apply.","evidenceIds":["e2","e3"]},{"text":"Title 5 does not apply (Codex art. III.5-1, second paragraph) to transport vehicles; manufacturing equipment in which products are processed and the pumps and buffer vessels linked to production; quantities below 50 litres of extremely and highly flammable liquids, 500 litres of flammable liquids or 3 000 litres of combustible liquids; fuel tanks of vehicles and internal combustion engines; liquefied flammable gases; and dispensers such as petrol and diesel pumps.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]}],"timing":[{"text":"Chapter 4 of annex 7, including points 4.6.2 and 4.9, was inserted by the royal decree of 20 May 2022 (art. 52) with effect from 1 July 2022.","evidenceIds":["e8"]}],"limitations":["Point 4.6.2 first and second sentences and point 4.9 of annex 7 to the royal decree of 7 July 1994. The content of title 5 of Book III of the Codex (wellbeing-at-work-code-2017), of art. III.5-8 and of point 2.1 of annex III.5-1 was not analysed beyond art. III.5-1; art. 52 ARAB was not read. Terms such as heating department and fuel storage room are defined in annex 1, archived only as an image.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-8c045b57-94f1-419e-8484-f4e25b2c3195, which two blind Opus initial reviews (run-lr5-opus-w11-763d-a and -b) found joined the reference to title 5 of Book III of the Codex with the separate retention duty of the building manager in buildings without workplaces; this record states one of them with the chapter 4 scope (point 4.2), art. 1, the point 4.9 derogation, the 1 July 2022 start and title 5's own scope (Codex art. III.5-1). The original keeps its text and history.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Latin-1 accents may appear as replacement characters in the indexed text. Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8c045b57-94f1-419e-8484-f4e25b2c3195","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived point 4.6.2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8","e21","e22"],"note":"Start of chapter 4 of annex 7 (points 4.2, 4.6.2 and 4.9), inserted by art. 52 of the royal decree of 20 May 2022. The quoted parts of Art. 1 and of Codex Art. III.5-1 are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef

- inputSha256: `8dff12aa5a358047a154ebb686e7b06b24668164e9bd95ac429162ec12c0b447`
- dependencyDigests: `{"lk-5d00c73c-8c45-4903-be37-16048a905d2f": "dd5c241843ab55670f747fd6f10a46ae152be3ae07ce40207a05571b082e1db8"}`
- passages: employment-contracts-act-1978/p-54af684b8b726a4b28a82c59 (context), employment-contracts-act-1978/p-d2283e975524e2307e200a4a (cited), employment-contracts-act-1978/p-f63bd577f538984da202973d (cited), employment-contracts-act-1978/p-b626b711710a1c2f2d0d2670 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef","kind":"exception","title":"Derogation from the white-collar economic-suspension supplement (Act of 3 July 1978, art. 77/1, § 6): the 'Company plans' Commission must grant a lower supplement than art. 77/4, § 7 requires for a company plan of an undertaking without union delegation (§ 2, 3°) that concluded an agreement with all its white-collar employees and shows effective consultation with all of them; it may grant one for plans under § 2, 2° and 3° if it considers it justified, by unanimous decision; the supplement may never be below EUR 2","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d2283e975524e2307e200a4a","quote":"De Commissie bedoeld in � 3, staat voor de ondernemingsplannen bedoeld in � 2, eerste lid, 3�, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, � 7, indien aan volgende voorwaarden is voldaan :"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-f63bd577f538984da202973d","quote":"1� de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-f63bd577f538984da202973d","quote":"2� de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-f63bd577f538984da202973d","quote":"De Commissie bedoeld in � 3, kan voor de ondernemingsplannen bedoeld in � 2, eerste lid, 2� en 3�, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, � 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-f63bd577f538984da202973d","quote":"Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-f63bd577f538984da202973d","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"The 'Company plans' Commission of art. 77/1, § 3.","evidenceIds":["e1"]},"action":{"text":"Grants a derogation from the amount of the supplement of art. 77/4, § 7 for company plans under § 2, first paragraph, 3° (undertakings without union delegation) where both conditions are met (§ 6, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Condition 1°: the undertaking concluded an agreement to that end with all white-collar employees of the undertaking.","evidenceIds":["e2"]},{"text":"Condition 2°: the undertaking shows that there was effective consultation with all white-collar employees of the undertaking.","evidenceIds":["e3"]},{"text":"Separately, for company plans under § 2, first paragraph, 2° and 3°, the Commission may grant a derogation from the art. 77/4, § 7 amount if it considers it justified; this decision must be unanimous (§ 6, second paragraph).","evidenceIds":["e4"]}],"timing":[{"text":"Art. 77/1 inserted by art. 17 of the Act of 12 April 2011, in force 1 January 2012; § 6 carries no later amendment marker in the archived consolidated text.","evidenceIds":["e6"]}],"quantities":[{"text":"Floor: the supplement set under § 6 may not be less than EUR 2 (the art. 77/4, § 7 supplement is due per day not worked).","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-16: split from lk-90154822-981e-45d2-9d0f-77e692284e3f, which joined the § 2 scope restriction, the § 3 company-plan procedure and the § 6 supplement derogation of art. 77/1; the blind Opus review run-lr5-opus-w14-f865-b (package lp-f865967f4651dfbbe0842294) asked for a split and an earlier GPT-6.2 review (gpt62-pr328-review-20261215) asked for the full § 2 cascade, the approval criteria and the mandatory § 6 derogation. This successor states the § 6 derogation only, with its mandatory first-paragraph case (wording 'staat ... toe'), its discretionary unanimous second-paragraph case and the EUR 2 floor; the eligibility cascade is in lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe and the § 3 procedure in lk-e8c907e8-8307-4523-9b11-335a2990ac17.","Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION), text updated to 15 June 2026. The extractor renders legacy-encoded characters (such as § and °) as U+FFFD; quotes keep the extracted characters.","The derogation applies only to company plans, not to collective agreements. How the Commission records or communicates a derogation, and its practice, were not read.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-90154822-981e-45d2-9d0f-77e692284e3f","evidenceIds":["e5"],"note":"Atomic successor: art. 77/1, § 6 (derogation from the art. 77/4, § 7 supplement)."},{"type":"EXCEPTION_TO","target":"lk-5d00c73c-8c45-4903-be37-16048a905d2f","evidenceIds":["e1","e4"],"note":"Derogates from the amount of the art. 77/4, § 7 supplement; art. 77/4, § 7, fifth paragraph, excepts such derogations from its EUR 5 minimum."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 77/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001

- inputSha256: `04f24175cb6b6c711395b865199ec1a910c75db493bcd0ee6774903ad143605c`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-69606f0b265720f085b50f59 (context), fire-safety-royal-decree-1994/p-e9ccac870a2f02cfa3aa0b3b (cited), fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (cited), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-32ffb3bb10f01e10b0cbb776 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001","kind":"exception","title":"Reaction-to-fire small surface exception","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e9ccac870a2f02cfa3aa0b3b","quote":"Een maximum van 10 % van de zichtbare oppervlakte van elke verticale wand, elk plafond of elke vloer is niet onderworpen aan de vereisten van tabellen I, II, III en IV voor deze verticale wand, plafond en vloer."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-a1371e72711b3bb31589b2f5","quote":"<Ingevoegd bij KB 2012-07-12/38, art. 23, 008; Inwerkingtreding : 01-12-2012>"}],"actor":{"text":"Building finish designer","evidenceIds":["e1"]},"action":{"text":"Under Annex 5/1 point 5, up to 10% of the visible area of each individual vertical wall, ceiling or floor is exempt from the applicable requirements of Tables I to IV for that surface.","evidenceIds":["e1"]},"conditions":[{"text":"The applicable building or extension falls within the Royal Decree's Annex 5/1 scope, including the relevant Annex 2/1, 3/1 or 4/1 and Article 1 scope. Establish the applicable permit regime.","evidenceIds":["e2","e3","e4"]}],"quantities":[{"text":"Maximum 10% of visible area, assessed separately per vertical wall, ceiling or floor.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Candidate revision; verify exact applicable annex, permit-date rules including Article 2, any derogation and source version before project use. Independent reviews of the revised digest remain required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-12-01","evidenceIds":["e7","e6"],"note":"Start of annex 5/1, inserted by art. 23 of the royal decree of 12 July 2012; point 5 carries no marker of a later change. The quoted parts of Art. 1 are older. Another rule may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002

- inputSha256: `db73f0808ec526c830a57ff0d1af7cd9a7919863fa542715a99d12a6331716fc`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-69606f0b265720f085b50f59 (context), fire-safety-royal-decree-1994/p-e9ccac870a2f02cfa3aa0b3b (cited), fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (cited), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-32ffb3bb10f01e10b0cbb776 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002","kind":"obligation","title":"Exposed surfaces above suspended ceilings in escape routes","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e9ccac870a2f02cfa3aa0b3b","quote":"In de evacuatiewegen vertonen de blootgestelde oppervlakken boven de verlaagde plafonds klasse B-s1, d0. Deze vereiste is echter niet van toepassing wanneer deze ruimtes tussen het plafond en het verlaagd plafond onderbroken zijn door verticale scheidingen E30 zodanig dat ze volumes vormen waarvan de horizontale projectie kan ingeschreven worden in een vierkant van maximum 10 m zijde."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-a1371e72711b3bb31589b2f5","quote":"<Ingevoegd bij KB 2012-07-12/38, art. 23, 008; Inwerkingtreding : 01-12-2012>"}],"actor":{"text":"Building finish designer","evidenceIds":["e1"]},"action":{"text":"Under Annex 5/1 point 4.3, exposed surfaces above suspended ceilings in evacuation routes must exhibit class B-s1,d0.","evidenceIds":["e1"]},"conditions":[{"text":"The applicable building or extension falls within the Royal Decree's Annex 5/1 scope, including the relevant Annex 2/1, 3/1 or 4/1 and Article 1 scope. Establish the applicable permit regime.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"This requirement does not apply when E30 vertical partitions subdivide the space between the ceiling and suspended ceiling into volumes whose horizontal projections each fit within a square of side at most 10 m.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Candidate revision; verify exact applicable annex, permit-date rules including Article 2, any derogation and source version before project use. Independent reviews of the revised digest remain required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-12-01","evidenceIds":["e7","e6"],"note":"Start of annex 5/1, inserted by art. 23 of the royal decree of 12 July 2012; point 4.3 carries no marker of a later change. The quoted parts of Art. 1 are older. Another rule may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### economic-law-code-2013 p-b20ddfa76729baac29d8b7df (context by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7, lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
8� hulptechnologie: onderdelen, uitrusting, diensten- of productsystemen, met inbegrip van software waarmee de functionele mogelijkheden van personen met een handicap of andere beperkingen worden verhoogd, in stand gehouden, vervangen of verbeterd, of waarmee stoornissen, beperkingen of participatiebeperkingen worden verlicht of gecompenseerd;
9� marktdeelnemer: fabrikant, gemachtigde, importeur, distributeur of dienstverlener;]1
[2 10� product: door middel van een productieproces vervaardigde stof, preparaat of goed, uitgezonderd levensmiddelen, diervoeder, levende planten en dieren, producten van menselijke oorsprong en rechtstreeks met hun toekomstige reproductie verband houdende producten van planten en dieren.]2
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 3, 141; Inwerkingtreding : 28-06-2025>
(2)<W 2026-04-20/10, art. 2, 145; Inwerkingtreding : 17-05-2026>
HOOFDSTUK 7. [1 Definities eigen aan boek IX]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>
```

### economic-law-code-2013 p-dd329d209ce47abc3168075b (cited by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7, lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. I.10.[1 Voor de toepassing van boek IX gelden de volgende definities :
1� " product " : elk lichamelijk goed dat ongeacht of het nieuw, tweedehands of opnieuw in goede staat gebracht is, tegen betaling of gratis, in het kader van een handelsactiviteit of in het kader van een dienst aan een gebruiker wordt geleverd of ter beschikking gesteld, evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk.
Worden eveneens beoogd de installaties, met andere woorden de gezamenlijke constructie van producten, zodanig opgesteld dat zij in samenhang functioneren. Worden echter niet beoogd de tweedehands producten die als antiek worden geleverd of de producten die voor gebruik moeten worden gerepareerd of opnieuw in goede staat moeten worden gebracht, op voorwaarde dat de leverancier de persoon aan wie hij het product levert hiervan duidelijk op de hoogte stelt;
2� " veilig product " : een product dat bij normale of redelijkerwijs te verwachten gebruiksomstandigheden, ook wat gebruiksduur en eventuele indienststelling, installatie en onderhoudseisen betreft, geen enkel risico oplevert, dan wel slechts beperkte risico's die verenigbaar zijn met het gebruik van het product en vanuit het oogpunt van een hoog beschermingsniveau voor de gezondheid en de veiligheid van personen, aanvaardbaar worden geacht. De mogelijkheid een hoger veiligheidsniveau te bereiken of andere producten met een kleiner risico aan te schaffen, volstaat niet om een product als " gevaarlijk " te beschouwen. Tijdens de evaluatie wordt wel rekening gehouden met :
a)de kenmerken van het product, met name de samenstelling, de verpakking, de voorschriften voor assemblage en, in voorkomend geval, voor installatie en onderhoud;
b) het effect ervan op andere producten, ingeval redelijkerwijs kan worden verwacht dat het product in combinatie met die andere producten zal worden gebruikt;
c) de aanbiedingsvorm van het product, de etikettering, eventuele waarschuwingen en aanwijzingen voor het gebruik en de verwijdering ervan, alsmede iedere andere aanwijzing of informatie over het product;
d) de categorie�n gebruikers die bij het gebruik van het product een groot risico lopen, in het bijzonder kinderen en ouderen;
3� " gevaarlijk product " : een product dat niet beantwoordt aan de definitie van " veilig product ";
4� " product bestemd voor consumenten " : elk product dat voor een consument bestemd is of waarvan redelijk te verwachten is dat het door consumenten zal gebruikt worden, ook als het niet specifiek voor hun bedoeld is. De enige uitzondering hierop zijn de voor de professionele doeleinden bestemde producten waarvan de etikettering dat professioneel gebruik aangeeft en die normaal niet in de distributie ter beschikking zijn van de consumenten;
5� " dienst " : elke terbeschikkingstelling van een product aan [2 gebruikers]2 en elk gebruik door een dienstverlener van een product dat risico's inhoudt voor een [2 gebruiker]2, voor zover het een product betreft dat rechtstreeks verband houdt met de dienstverlening;
6� " veilige dienst " : een dienst waarbij enkel veilige producten aan worden geboden en waarbij de dienstverlening geen risico's inhoudt voor de gebruiker dan wel beperkte risico's die verenigbaar zijn met de dienstverlening en vanuit het oogpunt van een hoog beschermingsniveau voor de gezondheid en de veiligheid aanvaardbaar worden geacht;
7� " gevaarlijke dienst " : een dienst die niet beantwoordt aan de definitie van " veilige dienst " ;
8� " producent " :
a) de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is, en eenieder die zich als fabrikant aandient door op het product zijn naam, merk of ander kenteken aan te brengen, of degene die het product opnieuw in goede staat brengt en een ieder die zich als dienstverlener aandient;
b) de vertegenwoordiger van de fabrikant of van de dienstverlener, indien deze niet in een lidstaat gevestigd zijn, of, indien er geen in een lidstaat gevestigde vertegenwoordiger is, de importeur van het product of de distributeur van de dienst;
c) de andere personen die beroepshalve betrokken zijn bij de verhandelingsketen of de dienstverlening, voor zover hun activiteiten van invloed kunnen zijn op de veiligheidskenmerken van de producten die op de markt worden gebracht;
d) de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;
9� " distributeur " : de persoon die beroepshalve betrokken is bij de verhandelingsketen of de dienstverlening en wiens activiteit geen invloed heeft op de veiligheidskenmerken van de producten;
10� " werknemer " : de werknemer zoals bepaald in artikel 2, � 1, 1�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
```

### economic-law-code-2013 p-ba3fe9634502f75f91ab8344 (cited by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7, lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
11� " werkgever " : de werkgever zoals bepaald in artikel 2, � 1, 2�, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
12� " gebruiker " : naar gelang het geval de consument, de werkgever of de werknemer;
13� " tussenkomend organisme " :
a) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten optreedt bij het opstellen van een risicoanalyse, het bepalen van preventiemaatregelen, het uitvoeren van opstellingsinspecties, het uitvoeren van onderhoudsinspecties, het opstellen van inspectie- of onderhoudsschema's, het uitvoeren van periodieke controles of het uitvoeren van periodiek nazicht;
b) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten wordt aangesteld als aangemelde of erkende instantie bij het uitvoeren van conformiteitsbeoordelingsprocedures;
c) elk organisme dat in het kader van boek IX of zijn uitvoeringsbesluiten optreedt om op een andere wijze de veiligheid van een product of dienst te controleren;
14� " risico " : de kans dat er schade ontstaat door het gebruik of de aanwezigheid van een gevaarlijk product. De risicofactoren zijn de omgevingsfactoren en de individugebonden factoren die de kans op het ontstaan of de ernst van de schade be�nvloeden;
15� " ernstig risico " : een risico dat snel ingrijpen van de overheid vereist, met inbegrip van risico's waarvan de gevolgen zich niet onmiddellijk voordoen;
16� " de minister " : de minister tot wiens bevoegdheden de bescherming van de veiligheid van de consumenten behoort;
17� " terugroepen " : alle maatregelen om een gevaarlijk product dat een producent of distributeur al aan de gebruiker heeft geleverd of beschikbaar gesteld, terug te nemen;
18� " uit de handel nemen " : alle maatregelen om uitstalling of distributie en aanbieding van een gevaarlijk product, en de aanbieding van een gevaarlijke dienst, te verhinderen;
19� " geharmoniseerde norm " : een niet-bindende nationale norm van een lidstaat, die een omzetting is van een Europese norm die het voorwerp heeft uitgemaakt van een mandaat van de Europese Commissie aan een Europese normalisatie-instelling en waarvan de referentie in het Publicatieblad van de Europese Unie is gepubliceerd. De referenties van de Belgische normen die voldoen aan deze bepaling worden bekendgemaakt in het Belgisch Staatsblad;
20� " lidstaat " : lidstaat van de Europese Unie, Turkije of een lidstaat van de Europese Vrijhandelsassociatie die partij is bij de overeenkomst betreffende de Europese Economische Ruimte.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 2, 004; Inwerkingtreding : 12-12-2013 par KB 2013-12-08/01, art. 2>
(2)<W 2016-06-29/01, art. 5, 036; Inwerkingtreding : 16-07-2016>
HOOFDSTUK 8. [1 - Definities eigen aan boek X.]1
----------
(1)<Ingevoegd bij W 2014-04-02/21, art. 2, 014; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-079af55e27f611c7eedc1011 (context by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7, lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. IX.7.[1 De minister of zijn gemachtigde kan :
1� aan de producenten een waarschuwing richten en hun vragen de producten en diensten die zij aan de gebruiker aanbieden, in overeenstemming te brengen met artikel IX.2 of met de besluiten genomen ter uitvoering van artikel IX.4, �� 1 tot 3, of artikel IX.5, �� 1 en 2;
2� de betrokken producenten gelasten de producten of diensten die zij [2 aan de gebruiker]2 aanbieden, binnen een bepaalde termijn en op hun kosten, te onderwerpen aan de ontleding of aan de controle door een onafhankelijk laboratorium indien er, voor een reeds op de markt zijnde product of dienst, voldoende aanwijzingen bestaan dat ze gevaarlijk zijn of indien de kenmerken van een nieuw product of een nieuwe dienst deze voorzorgsmaatregel rechtvaardigen.
De Koning bepaalt bij besluit de voorwaarden voor de terugbetaling, in voorkomend geval, van de kosten die de producenten voor deze ontleding of deze controle hebben gemaakt.
Zolang een product of een dienst niet werd onderworpen aan de met toepassing van dit artikel voorgeschreven ontleding of controle, wordt het geacht niet te beantwoorden aan de vereisten van artikel IX.2, tenzij het bewijs van het tegendeel geleverd wordt.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
(2)<W 2015-10-26/06, art. 45, 028; Inwerkingtreding : 09-11-2015>
```

### economic-law-code-2013 p-a2558c21d2d67dfdad41813b (cited by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7, lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. IX.8. [1 � 1. De producenten verstrekken binnen het bestek van hun activiteiten de gebruiker de informatie die hem in staat stelt zich een oordeel te vormen over de aan een product inherente risico's gedurende de normale of redelijkerwijs te verwachten gebruiksduur, indien deze risico's zonder passende waarschuwing niet onmiddellijk herkenbaar zijn, en zich tegen deze risico's te beschermen.
Een dergelijke waarschuwing ontslaat de betrokkenen evenwel niet van de verplichting de andere bij dit boek gestelde eisen na te komen.
� 2. De producenten nemen binnen het bestek van hun activiteiten, maatregelen die zijn afgestemd op de kenmerken van de door hen geleverde producten en diensten om :
1� op de hoogte te kunnen blijven van de risico's van deze producten en diensten;
2� de passende acties te kunnen ondernemen om deze risico's te voorkomen, waaronder het uit de handel nemen, het aangepast en doeltreffend waarschuwen van de gebruikers en het terugroepen. Deze acties kunnen door de Koning, respectievelijk de minister of zijn gemachtigde in toepassing van de artikelen IX.4 en IX.5 verplicht worden.
Tot deze maatregelen behoren onder andere :
1� de vermelding, op het product of op de verpakking ervan, van de identiteit en de contactinformatie van de producent alsmede de referentie van het product of, in voorkomend geval, van de partij waartoe het product behoort, tenzij weglating van die vermelding gerechtvaardigd is;
2� in alle gevallen waarin dat toepasselijk is, het uitvoeren van steekproeven op de in de handel gebrachte producten, het onderzoek van de klachten en, in voorkomend geval, het bijhouden van een klachtenregister en het inlichten van de distributeurs door de producent over de bewaking van de producten.
� 3. De distributeurs dragen bij tot de naleving van de toepasselijke veiligheidseisen, met name door geen producten te leveren waarvan zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve hadden moeten concluderen, dat deze niet aan die eisen voldoen. Bovendien nemen zij binnen het bestek van hun activiteiten deel aan de bewaking van de veiligheid van de op de markt gebrachte producten, vooral door informatie over de risico's van de producten door te geven, de nodige documentatie bij te houden en te verstrekken om de oorsprong van producten op te sporen en medewerking te verlenen aan de door de producenten en de bevoegde autoriteiten genomen maatregelen om de risico's te vermijden.
� 4. De producenten en distributeurs stellen het Centraal Meldpunt voor producten onmiddellijk in kennis wanneer zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve behoren te weten, dat een product of dienst, door hen op de markt gebracht, voor de gebruiker risico's met zich brengt die onverenigbaar zijn met de algemene veiligheidsverplichting of niet in overeenstemming is met een besluit genomen ter uitvoering van artikel IX.4, �� 1 en 3, of artikel IX.5, �� 1 en 2. Zij verstrekken ten minste volgende informatie :
1� gegevens aan de hand waarvan het product of de bewuste partij producten exact kan worden ge�dentificeerd;
2� een volledige beschrijving van het aan de betrokken producten verbonden risico;
3� alle beschikbare informatie aan de hand waarvan het product kan worden getraceerd;
4� een beschrijving van de ondernomen stappen om risico's voor de gebruikers te voorkomen.
De Koning kan de inhoud en de vorm van het aangifteformulier vaststellen.
� 5. De producenten en distributeurs verlenen de bevoegde autoriteiten desgevraagd, en binnen het bestek van hun activiteiten, samenwerking bij de acties die ondernomen zijn om de risico's, verbonden aan producten die zij leveren of geleverd hebben, te vermijden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-6a477824d9305f5fd7385fb1 (context by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7, lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. IX.9. [1 Voor de producten bestemd voor consumenten zijn de etikettering en de informatie die dwingend voorgeschreven zijn bij dit boek en bij zijn uitvoeringsbesluiten, de gebruiksaanwijzingen en de garantiebewijzen minstens gesteld in een voor de gemiddelde consument begrijpelijke taal, gelet op het taalgebied waar de producten of diensten op de markt worden gebracht. Ten aanzien van de andere producten geldt dezelfde verplichting behalve indien de besluiten die ter uitvoering van de artikelen IX.4 en IX.5 genomen worden, in afwijkende voorwaarden voorzien.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-19a2c80065603be6ebfb10e5 (context by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7, lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. VIII.66. [1 Uiterlijk tegen 28 juni 2030, en vervolgens om de vijf jaar, bereiden de ministers bevoegd voor Economie en Maatschappelijke Integratie, na consultatie van de betrokken belangengroepen en na evaluatie van de realiteit op het terrein, een verslag voor ter attentie van de Kamer van volksvertegenwoordigers. In dit verslag wordt de toepassing van de toegankelijkheidsvoorschriften in de praktijk beschreven en wordt aangeduid of het toepassingsgebied zou kunnen uitgebreid worden tot andere diensten.]1
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 22, 141; Inwerkingtreding : 28-06-2025>
Bijlagen. [1 Bijlagen 1-4 boek VIII]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 28-11-2023, p. 110587)
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 23, 141; Inwerkingtreding : 28-06-2025>
Boek IX. [1 Veiligheid van producten en diensten]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
HOOFDSTUK 1. - [1 Algemene veiligheidsverplichting]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-a30738163014614f6839f9d0 (cited by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7, lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. IX.1. [1 Dit boek beoogt voornamelijk de bescherming van de veiligheid van de gebruiker en de omzetting van de Richtlijn 2001/95/EG van 3 december 2001 van het Europees Parlement en de Raad inzake de algemene productveiligheid.
Ten aanzien van producten en diensten waarvoor specifieke reglementering inzake veiligheid geldt, is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-badc45cbcb7b8c73777959cb (context by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7, lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. IX.2. [1 De producenten zijn gehouden uitsluitend veilige producten op de markt te brengen en veilige diensten aan te bieden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-a783c52c4ac285f4112a67b8 (context by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7, lk-87a74bb6-197e-4bcd-8fe9-293c62f06fd1)

```text
Art. I.11. [1 Voor de toepassing van boek X gelden de volgende definities :
1� "handelsagentuurovereenkomst" : overeenkomst waarbij de ene partij, de handelsagent, door de andere partij, de principaal, zonder dat hij onder diens gezag staat, permanent en tegen vergoeding belast wordt met het bemiddelen en eventueel het afsluiten van zaken in naam en voor rekening van de principaal.
De handelsagent deelt zijn werkzaamheden naar eigen goeddunken in en beschikt zelfstandig over zijn tijd;
2� "commerci�le samenwerkingsovereenkomst" : overeenkomst gesloten tussen meerdere personen, waarbij de ene persoon het recht verleent aan de andere om bij de verkoop van producten of de verstrekking van diensten een commerci�le formule te gebruiken onder ��n of meerdere van de volgende vormen :
- een gemeenschappelijk uithangbord;
- een gemeenschappelijke handelsnaam;
- een overdracht van know how;
- een commerci�le of technische bijstand.
3� "verkoopconcessie" : iedere overeenkomst krachtens welke een concessiegever aan een of meer concessiehouders het recht voorbehoudt in eigen naam en voor eigen rekening producten te verkopen, die hijzelf vervaardigt of verdeelt.]1
----------
(1)<Ingevoegd bij W 2014-04-02/21, art. 2, 014; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 9. - [1 Definities eigen aan boek XI]1
----------
(1)<Ingevoegd bij w 2014-04-19/60, art. 2, 024; Inwerkingtreding : 01-01-2015>
```

### economic-law-code-2013 p-83e6f67cf698ce091ba9b334 (context by lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78)

```text
Art. IX.11. [1 De Koning kan de erkennings- en werkingscriteria bepalen van de tussenkomende organismen, de regels betreffende hun organisatie en hun opdrachten, evenals de modaliteiten van de controle op de naleving ervan.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
HOOFDSTUK 2. - [1 Informatie- en adviesstructuren]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-34d7f0a582cf2cb66a75a2a7 (cited by lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78)

```text
Art. IX.12.[1 Binnen de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie wordt een " Centraal Meldpunt voor producten ", verder " Centraal Meldpunt " genoemd, ingesteld. De kernopdrachten van het Centraal Meldpunt zijn :
1� optreden als contactpunt voor [2 gebruikers]2, producenten, distributeurs, werkgevers en overheden voor producten en diensten die niet beantwoorden of niet zouden beantwoorden aan de bepalingen van dit boek of zijn uitvoeringsbesluiten en die de veiligheid of de gezondheid van de gebruikers kunnen of zouden kunnen schaden;
2� optreden als Belgisch contactpunt voor de Europese uitwisselingssystemen in verband met de veiligheid van producten;
3� optreden als het contactpunt waar producenten en distributeurs een ernstig ongeval ten gevolge van het gebruik van het door hen geleverde of ter beschikking gestelde product of geleverde dienst melden en aangeven, indien een door hen geleverd of ter beschikking gesteld product of een door hen geleverde dienst niet meer voldoet aan de algemene veiligheidsverplichting, bedoeld in dit boek, of aan een besluit genomen ter uitvoering van artikel IX.4, �� 1 en 3, of artikel IX.5, �� 1 en 2;
4� allerhande gegevens over de gevaren die producten en diensten opleveren, inventariseren en centraliseren en deze ter beschikking houden van de ambtenaren aangesteld overeenkomstig artikel XV.1;
5� de federale informatiecampagnes in verband met de veiligheid en gezondheid van producten en diensten co�rdineren.
De Koning kan het Centraal Meldpunt belasten met bijkomende opdrachten inzake de veiligheid en de gezondheid van de consumenten.
Het Centraal Meldpunt stelt, in overeenstemming met de eisen inzake transparantie, de informatie over de risico's van producten en diensten voor de gezondheid en veiligheid van de gebruiker aan het publiek beschikbaar. In het bijzonder krijgt het publiek toegang tot de informatie over de identificatie van de producten, de aard van het risico en de genomen maatregelen.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
(2)<W 2016-06-29/01, art. 19, 036; Inwerkingtreding : 16-07-2016>
```

### economic-law-code-2013 p-ebb9ac75f4a77939171e3da0 (context by lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78)

```text
Art. IX.13.[1 Het Centraal Meldpunt heeft een co�rdinerende opdracht. Het Centraal Meldpunt zendt de specifieke vragen waarop het geen onmiddellijk antwoord kan geven en de klachten van [2 gebruikers]2, producenten of distributeurs voor uitvoering door aan de betrokken administratie, die het Centraal Meldpunt inlicht over het gegeven gevolg. Het Centraal Meldpunt moet de administraties alle inlichtingen verstrekken waarover het, ter uitvoering van zijn opdrachten, beschikt en die betrekking hebben op de bevoegdheden van de betrokken administratie en kan de betrokken administraties alle documenten en andere gegevens vragen die het nodig heeft voor de uitvoering van zijn opdracht.
Elk jaar maakt het Centraal Meldpunt een activiteitenverslag over het vorige dienstjaar op. Als bijlage bij dit verslag wordt een statistisch overzicht gevoegd van de gemelde ongevallen waarbij producten betrokken zijn, van de klachten en meldingen in verband met de veiligheid en gezondheid van producten en van de meldingen via de Europese waarschuwingssystemen.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
(2)<W 2016-06-29/01, art. 20, 036; Inwerkingtreding : 16-07-2016>
```

### economic-law-code-2013 p-250c649edf420f4daded9f39 (context by lk-11c5a720-00db-43e6-809b-2615f23efd51)

```text
Art. III.81. [1 De afnemers worden niet onderworpen aan discriminerende vereisten op grond van nationaliteit of woonplaats.
De algemene voorwaarden voor toegang tot een dienst, die door de onderneming voor het publiek toegankelijk worden gemaakt, bevatten geen discriminerende bepalingen in verband met de nationaliteit of verblijfplaats van de afnemer, zonder evenwel de mogelijkheid uit te sluiten om verschillende voorwaarden voor toegang te stellen wanneer die verschillen rechtstreeks door objectieve criteria worden gerechtvaardigd.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
Hoofdstuk 2. [1 Boekhouding van de ondernemingen.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
```

### economic-law-code-2013 p-b63bf30eba300bbbeb0e80ed (cited by lk-11c5a720-00db-43e6-809b-2615f23efd51)

```text
Art. III.82.[1 � 1. De volgende ondernemingen zijn boekhoudplichtig :
1� iedere onderneming in de zin van artikel I.1. eerste lid, a), die in Belgi� zelfstandig een beroepsactiviteit uitoefent;
2� iedere onderneming naar Belgisch recht in de zin van artikel I.1. eerste lid, b) en c);
3� iedere onderneming met in Belgi� gevestigde bijkantoren of centra van werkzaamheden;
4� de openbare instellingen naar Belgisch recht die een statutaire opdracht vervullen van commerci�le, financi�le of industri�le aard;
5� de instellingen, al dan niet met eigen rechtspersoonlijkheid die, met of zonder winstoogmerk, een commercieel, financieel of industrieel bedrijf uitoefenen en waarop dit hoofdstuk, per soort van instellingen, van toepassing wordt verklaard door een koninklijk besluit dat de verplichtingen die voor de betrokken ondernemingen voortvloeien uit de besluiten ter uitvoering van boek III, titel 3, aanpast aan wat vereist wordt door de bijzondere aard van de werkzaamheid of door het wettelijk statuut van de betrokken instelling.
In afwijking van het eerste lid zijn de volgende ondernemingen geen boekhoudplichtige onderneming :
1� de natuurlijke personen waarvan de zelfstandige beroepsactiviteit bestaat uit het uitoefenen van ��n of meerdere bestuursmandaten;
2� [2 [3 ondernemingen die uitsluitend de exploitatie van een land- of tuinbouwbedrijf tot doel hebben met uitzondering van die ondernemingen die in de vennootschapsbelasting worden belast]3 ]2;
3� verenigingen en stichtingen die wegens de aard van hun hoofdactiviteit onderworpen zijn aan bijzondere, uit een wetgeving of een overheidsreglementering voorvloeiende regels betreffende het houden van hun boekhouding en betreffende hun jaarrekening, voor zover zij minstens gelijkwaardig zijn aan die bepaald op grond van dit hoofdstuk;
4� verenigingen bedoeld in artikel 1, 1�, van de wet van 4 juli 1989 betreffende de beperking en de controle van de verkiezingsuitgaven voor de verkiezingen van de federale Kamers, de financiering en de open boekhouding van de politieke partijen;
5� natuurlijke personen die in Belgi� een activiteit uitoefenen die inkomsten bedoeld in artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992 genereren, voor de activiteit verbonden met die inkomsten, zolang die inkomsten niet voldoen aan de voorwaarden van artikel 37bis, � 2, van het Wetboek van de inkomstenbelastingen 1992;
6� de administratieve diensten met boekhoudkundige autonomie en de administratieve openbare instellingen bedoeld in artikel 2 van de wet van 22 mei 2003 houdende organisatie van de begroting en van de comptabiliteit van de Federale Staat.
Voor de boekhoudplichtige ondernemingen bedoeld in het eerste lid, 3�, zijn de bepalingen van dit hoofdstuk alleen van toepassing op hun in Belgi� gevestigde bijkantoren en centra van werkzaamheden met dien verstande dat hun gezamenlijke bijkantoren en centra van werkzaamheden in Belgi� als ��n boekhoudplichtige onderneming worden beschouwd.
� 2. Elke boekhoudplichtige onderneming voert een voor de aard en de omvang van haar bedrijf passende boekhouding en neemt de bijzondere wetsvoorschriften betreffende dat bedrijf in acht.]1
----------
(1)<W 2018-04-15/14, art. 79, 059; Inwerkingtreding : 01-11-2018>
(2)<W 2019-03-23/06, art. 28, 070; Inwerkingtreding : 01-05-2019>
(3)<W 2019-03-17/14, art. 118, 071; Inwerkingtreding : 01-05-2019>
```

### economic-law-code-2013 p-85724492a5e3d68c6c013407 (cited by lk-11c5a720-00db-43e6-809b-2615f23efd51)

```text
Art. III.83.[1 [2 De boekhouding van boekhoudplichtige ondernemingen omvat al hun verrichtingen, bezittingen, en rechten van welke aard ook, en hun vorderingen, schulden en verplichtingen van welke aard ook. De boekhouding van de boekhoudplichtige ondernemingen in de zin van artikel III.82, � 1, eerste lid, 1�, omvat deze gegevens evenwel uitsluitend wat betreft hun zelfstandige beroepsactiviteit; de eigen middelen die voor deze beroepsactiviteit worden aangewend, worden afzonderlijk vermeld.]2
Indien een [2 boekhoudplichtige onderneming]2 onderscheiden [2 activiteiten]2 uitoefent, wordt voor elk van die activiteiten een afzonderlijk systeem van rekeningen aangelegd.
Wanneer het bedrijf van een [2 boekhoudplichtige onderneming]2 ook werkzaamheden omvat die zij als zaakvoerder of deelgenoot in een [2 vennootschap zonder rechtspersoonlijkheid]2 verricht, wordt haar boekhouding derwijze aangepast dat ze naar het voorschrift van het eerste lid volledig is, zowel wat betreft de betrekkingen met derden als wat betreft de rekening en verantwoording die door de deelgenoten onderling of door zaakvoerder en deelgenoten aan elkaar moet worden gedaan.]1 [2 De rekeningen van vennootschappen zonder rechtspersoonlijkheid worden door de zaakvoerders of deelgenoten in hun eigen boekhouding opgenomen volgens de proportionele integratiemethode.]2
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 80, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-20d2b5d2db5167c80425bfb6 (context by lk-11c5a720-00db-43e6-809b-2615f23efd51)

```text
Art. III.84.[1 Elke boekhouding wordt door middel van een stelsel van boeken en rekeningen gevoerd met inachtneming van de gebruikelijke regels van het dubbel boekhouden.
Alle verrichtingen worden zonder uitstel, getrouw, volledig en naar tijdsorde ingeschreven in een ongesplitst dagboek of in een hulpdagboek, al dan niet gesplitst in bijzondere hulpdagboeken. Ze worden methodisch ingeschreven in of overgebracht naar de rekeningen waarop ze betrekking hebben.
[2 Voor de [3 boekhoudplichtige ondernemingen]3 die overeenkomstig artikel 21bis, eerste lid, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling over de voldoening van de belasting over de toegevoegde waarde beschikken over een geregistreerd kassasysteem, worden het bijzondere hulpdagboek voor de verkoopverrichtingen, bedoeld in het tweede lid, en het derde dagboek voor die verrichtingen, [3 vermeld in artikel III.85, � 1, eerste lid, 3�]3, vervangen door het geregistreerde kassasysteem vermeld in artikel 1 van het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen.]2
Voor gezamenlijke mutaties die in de loop van de periode in het ongesplitste hulpdagboek of in de bijzondere hulpdagboeken zijn geregistreerd, wordt ten minste eens in de maand een samenvattende boeking verricht in een centraal boek. Die recapitulatie geschiedt ten minste eens in de drie maanden voor de in artikel III.85 bedoelde [3 boekhoudplichtige ondernemingen]3 die hun boekhouding voeren overeenkomstig de voorschriften van de artikelen III.83 en III.84.
De in het vorige lid bedoelde samenvattende boeking omvat, hetzij het totaal van de boekingen in de gezamenlijke hulpdagboeken, uitgesplitst volgens de betrokken hoofdrekeningen die in het rekeningenstelsel van de [3 boekhoudplichtige onderneming]3 voorkomen, hetzij het totaal van de boekingen in elk van de hulpdagboeken, wanneer de [3 boekhoudplichtige onderneming]3 een boekhouding voert waarbij de aantekening tegelijk in de hulpdagboeken en op de betrokken rekeningen geschiedt.
De rekeningen worden ondergebracht in een voor het bedrijf van de [3 boekhoudplichtige onderneming]3 passend rekeningenstelsel ingericht naar de eisen van de bedrijfsuitoefening van de [3 boekhoudplichtige onderneming]3. Dit rekeningenstelsel wordt zowel in de zetel als in de belangrijke boekhoudingafdelingen voortdurend ter beschikking gehouden van belanghebbenden.
De Koning bepaalt de minimumindeling van een algemeen rekeningenstelsel. Hij stelt vast wat de rekeningen van dat stelsel moeten bevatten en hoe ze moeten worden gebruikt.]1
[3 De Koning bepaalt een afzonderlijke minimumindeling van een algemeen rekeningenstelsel voor de verenigingen en de stichtingen. Hij stelt vast wat de rekeningen van dat stelsel moeten bevatten en hoe ze moeten worden gebruikt.]3
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2014-04-02/21, art. 5, 014; Inwerkingtreding : 09-05-2014>
(3)<W 2018-04-15/14, art. 81, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-27598813d5bf32fcd71fcd68 (context by lk-11c5a720-00db-43e6-809b-2615f23efd51)

```text
Tekst
BOEK I. - Definities
Titel 1. [1 Algemene definities]1
----------
(1)<Ingevoegd bij W 2013-11-07/33, art. 2, 006; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 5)>
```

### economic-law-code-2013 p-098d024696723d298aad7a76 (cited by lk-11c5a720-00db-43e6-809b-2615f23efd51)

```text
Art. I.1.[1 Behoudens andersluidende bepaling [3 ...]3, wordt voor de toepassing van dit Wetboek verstaan onder :
1� [3 onderneming : elk van volgende organisaties :
(a) iedere natuurlijke persoon die zelfstandig een beroepsactiviteit uitoefent;
(b) iedere rechtspersoon;
(c) iedere andere organisatie zonder rechtspersoonlijkheid.
Niettegenstaande het voorgaande zijn geen ondernemingen, behoudens voor zover anders bepaald in de hierna volgende boeken of andere wettelijke bepalingen die in dergelijke toepassing voorzien :
(a) iedere organisatie zonder rechtspersoonlijkheid die geen uitkeringsoogmerk heeft en die ook in feite geen uitkeringen verricht aan haar leden of aan personen die een beslissende invloed uitoefenen op het beleid van de organisatie;
(b) iedere publiekrechtelijke rechtspersoon die geen goederen of diensten aanbiedt op een markt;
(c) de Federale Staat, de gewesten, de gemeenschappen, de provincies, de hulpverleningszones, de prezones, de Brusselse Agglomeratie, de gemeenten, de meergemeentezones, de binnengemeentelijke territoriale organen, de Franse Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie, de Gemeenschappelijke Gemeenschapscommissie en de openbare centra voor maatschappelijk welzijn;]3
2� consument : iedere natuurlijke persoon die handelt voor doeleinden die buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit vallen;
3� minister : de minister bevoegd voor Economie;
4� producten : goederen en diensten, onroerende goederen, rechten en verplichtingen;
5� dienst : elke prestatie verricht door een onderneming in het kader van haar professionele activiteit of in uitvoering van haar statutair doel;
6� goederen : de lichamelijke roerende zaken;
7� gedragscode : een overeenkomst of een aantal niet bij wettelijke, reglementaire of bestuursrechtelijke bepalingen voorgeschreven regels waarin wordt vastgesteld hoe ondernemingen die zich aan de code binden, zich moeten gedragen met betrekking tot een of meer handelspraktijken of bedrijfssectoren;
8� lidstaat : een lidstaat van de Europese Unie of in zoverre het akkoord over de Europese Economische Ruimte het voorziet, een Staat die dit akkoord heeft ondertekend;
9� werkdagen : het geheel van alle kalenderdagen met uitsluiting van de zondagen en wettelijke feestdagen. Als een termijn, uitgedrukt in werkdagen, op een zaterdag afloopt, wordt hij verlengd tot de eerstvolgende werkdag;
10� adres : een geografisch adres en, in voorkomend geval, het elektronisch adres;
11� elektronisch adres : een geheel van elektronische gegevens waarmee een persoon elektronisch kan gecontacteerd worden;
12� geografisch adres : het geheel van geografische gegevens omvattend, in voorkomend geval, het huisnummer, de straat, de postcode en de gemeente waar een persoon een vestiging heeft of gecontacteerd kan worden;
```

### economic-law-code-2013 p-27ceb1588b732a9e8f9eae5e (cited by lk-11c5a720-00db-43e6-809b-2615f23efd51)

```text
13� FOD Economie : de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie;
[2 14� beoefenaar van een vrij beroep: elke onderneming wiers activiteit er hoofdzakelijk in bestaat om, op onafhankelijke wijze en onder eigen verantwoordelijkheid, intellectuele prestaties te verrichten waarvoor een voorafgaande opleiding en een permanente vorming is vereist en die onderworpen is aan een plichtenleer waarvan de naleving door of krachtens een door de wet aangeduide tuchtrechtelijke instelling kan worden afgedwongen;]2
[4 15� duurzame gegevensdrager: elk hulpmiddel dat een fysieke persoon of rechtspersoon in staat stelt om persoonlijk aan hem gerichte informatie op te slaan, op een wijze die deze informatie voor hem toegankelijk maakt voor toekomstig gebruik gedurende een tijdsduur die is afgestemd op het doel waarvoor de informatie kan dienen, en die een ongewijzigde reproductie van de opgeslagen informatie mogelijk maakt. Voor zover deze functionaliteiten bewaard worden, kunnen als duurzame gegevensdrager beschouwd worden het papier of, in een digitale omgeving, een e-mail ontvangen door de bestemmeling of een elektronisch document bewaard op een opslagapparaat of toegevoegd aan een e-mail ontvangen door de bestemmeling;]4
[5 16� omzet voor de ondernemingen die in toepassing van artikel III.85 een vereenvoudigde boekhouding voeren: het bedrag van de andere dan niet-recurrente ontvangsten;
17� balanstotaal voor de ondernemingen die in toepassing van artikel III.85 een vereenvoudigde boekhouding voeren: het grootste van de twee bedragen vermeld onder de bezittingen en de schulden.]5
[4 Wanneer de uitdrukking "duurzame gegevensdrager" voorkomt in een wettelijke of reglementaire bepaling, moet ervan worden uitgegaan dat het begrip gedefinieerd is overeenkomstig de definitie bedoeld in 15� van het eerste lid;]4
[7 18� persoonsgegevens: de persoonsgegevens zoals gedefinieerd in artikel 4, punt 1), van Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG.]7
[6 Het eerste lid, 1�, 4�, en 5�, is niet van toepassing op boek XI. Het eerste lid, 8�, is niet van toepassing op boek XI, titels 3 tot en met 8.]6]1
----------
(1)<Ingevoegd bij W 2013-11-07/33, art. 2, 006; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 5)>
(2)<W 2017-08-11/14, art. 65, 058; Inwerkingtreding : 01-05-2018>
(3)<W 2018-04-15/14, art. 35, 059; Inwerkingtreding : 01-05-2018>
(4)<W 2018-09-20/14, art. 3, 067; Inwerkingtreding : 20-10-2018>
(5)<W 2019-03-23/06, art. 27, 070; Inwerkingtreding : 01-05-2019>
(6)<W 2018-07-08/06, art. 3, 061; Inwerkingtreding : 01-12-2020>
(7)<W 2022-05-08/01, art. 3, 107; Inwerkingtreding : 28-05-2022>
Titel 2. - Definities eigen aan bepaalde boeken
HOOFDSTUK 1. [1 Definities eigen aan boek III.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 2, 007; Inwerkingtreding : 09-05-2014>
```

### economic-law-code-2013 p-1efe7094e9cea2b38e9d4ca1 (context by lk-11c5a720-00db-43e6-809b-2615f23efd51)

```text
Art. I.2.[1 Voor de toepassing van boek III gelden de volgende definities :
1� Kruispuntbank van Ondernemingen : register, opgericht binnen de FOD Economie, K.M.O., Middenstand en Energie, die belast is met de opdrachten bedoeld in artikel III.15;
2� bevoegde autoriteit : elke autoriteit of instantie die een toezichthoudende of regelgevende rol vervult ten aanzien van dienstenactiviteiten; met name de administratieve autoriteiten, met inbegrip van de rechtbanken die in die hoedanigheid optreden, de beroepsorden of andere professionele organen die in het kader van hun juridische autonomie de toegang tot de dienstenactiviteiten of de uitoefening ervan collectief regelen;
3� dienstverrichter : iedere natuurlijke persoon onderdaan van een lidstaat of rechtspersoon in de zin van artikel 54 van het VWEU, gevestigd in een lidstaat die een dienst aanbiedt of verricht;
4� vergunningstelsel : elke procedure die voor een dienstverrichter of voor een afnemer de verplichting inhoudt bij een bevoegde autoriteit stappen te ondernemen ter verkrijging van een formele of stilzwijgende beslissing over de toegang tot of de uitoefening van een dienstenactiviteit;
5� dienst : elke economische activiteit, anders dan in loondienst, die gewoonlijk tegen vergoeding geschiedt, bedoeld in artikel 57 van het VWEU;
6� vestiging : de daadwerkelijke uitoefening van een economische activiteit, zoals bedoeld in artikel 49 van het VWEU, door de dienstverrichter voor onbepaalde tijd en vanuit een duurzame infrastructuur van waaruit daadwerkelijk diensten worden verricht;
7� afnemer : iedere natuurlijke persoon die onderdaan is van een lidstaat of die rechten heeft die hem door communautaire besluiten zijn verleend, of iedere rechtspersoon in de zin van artikel 54 van het VWEU die in een lidstaat is gevestigd en, al dan niet voor beroepsdoeleinden, van een dienst gebruik maakt of wil maken;
8� gereglementeerd beroep : een beroepswerkzaamheid of een geheel van beroepswerkzaamheden waartoe de toegang of waarvan de uitoefening of ��n van de wijzen van uitoefening krachtens wettelijke of bestuursrechtelijke bepalingen direct of indirect afhankelijk wordt gesteld van het bezit van bepaalde beroepskwalificaties; met name het voeren van een beroepstitel die door wettelijke of bestuursrechtelijke bepalingen beperkt is tot personen die een specifieke beroepskwalificatie bezitten, geldt als een wijze van uitoefening;
9� [3 ...]3
10� [3 ...]3
11� [3 ...]3
12� vereiste : elke verplichting, verbodsbepaling, voorwaarde of beperking uit hoofde van de wet, het reglement of administratieve bepalingen of voortvloeiend uit de rechtspraak, de administratieve praktijk, de regels van beroepsorden of de collectieve regels van beroepsverenigingen of andere beroepsorganisaties, die deze in het kader van de hun toegekende juridische bevoegdheden hebben vastgesteld;
13� ondernemingsloket : de instelling die erkend is in uitvoering van boek III, titel 2, hoofdstuk 3 en belast is met taken van openbare dienst of van algemeen belang bedoeld in deze titel 2;
14� [3 ...]3
15� rechtspersonenregister : deelverzameling van de Kruispuntbank van Ondernemingen omvattende de gegevens van de in de Kruispuntbank van Ondernemingen geregistreerde rechtspersonen;
16� vestigingseenheid : een plaats die men geografisch gezien kan identificeren door een adres [4 in Belgi�]4, waar ten minste een activiteit van de [3 geregistreerde entiteit]3 wordt uitgeoefend of van waaruit de activiteit wordt uitgeoefend;]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 2, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2016-05-04/13, art. 12, 034; Inwerkingtreding : 01-06-2016>
```

### constructiv-basic-safety-training-faq p-002ba483f57e70266a91118a (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Contactez-nous
MyConstructiv
Avis important!
Incident de cybersécurité Constructiv
Meer info
Home
Bien-être
FAQ bien-être
FAQ Formation de base en ...
```

### constructiv-basic-safety-training-faq p-e8b4a8341c0e538ea8017548 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
FAQ Formation de base en sécurité
Plus à propos: Bien-être Formation
Champ d'Application
Qu'est-ce qu'un chantier temporaire ou mobile?
Un chantier temporaire ou mobile est un lieu où s'effectuent les travaux du bâtiment ou de génie civil tels que repris dans l'article 2 de l'AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles. Il s'agit de : 1° travaux d’excavation; 2° travaux de terrassement; 3° travaux de fondation et de renforcement; 4° travaux hydrauliques; 5° travaux de voirie; 6° pose de conduits utilitaires, notamment, des égouts, des conduits de gaz, des câbles électriques, et interventions sur ces conduits, précédées par d’autres travaux visés au présent paragraphe; 7° travaux de construction; 8° travaux de montage et démontage, notamment, d’éléments préfabriqués, de poutres et de colonnes; 9° travaux d’aménagement ou d’équipement; 10°travaux de transformation; 11°travaux de rénovation; 12°travaux de réparation; 13°travaux de démantèlement; 14°travaux de démolition; 15°travaux de maintenance; 16°travaux d’entretien, de peinture et de nettoyage; 17°travaux d’assainissement; 18°travaux de finition se rapportant à un ou plusieurs travaux visés aux points 1° à 17°.
Les indépendants, ouvriers étrangers, stagiaires, ... qui n’appartiennent pas à la CP 124 doivent-ils également répondre à cette obligation de formation ?
Ceux-ci ne relèvent pas du champ d’application de la CCT du 12 mai 2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026), mais relèvent bien du champ d’application de l’AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles. Ces statuts sont donc également soumis à cette obligation.
Des ouvriers qui ne sont pas occupés sur des chantiers (p.ex. collaborateurs en atelier, opérateurs d’une centrale à béton, ...) doivent-ils également répondre à l’obligation de formation de base ?
Aussi longtemps qu’il n’est pas question d’occupation sur le chantier, l’obligation de formation telle que définie dans l’AR chantiers temporaires ou mobiles ou dans la CCT du 12/05/2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026) n’est pas d’application pour eux. Mais dès que cela change, ce n’est plus le cas. Donc, si la centrale à béton temporaire se trouve sur un chantier, qu’un collaborateur d’entrepôt est engagé pour des bricolages sur un chantier ou qu’une aide-ménagère vient aussi nettoyer des installations sanitaires sur un chantier, l’obligation est alors d’application.
NB Les chauffeurs qui livrent des matériaux sur les chantiers temporaires ou mobiles ne doivent pas répondre à la CCT du 12 mai 2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026) mais bien à l’AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles, ils doivent donc suivre la formation de base en sécurité (à moins qu’ils puissent recourir à l’une ou l’autre dispense).
L’obligation de formation et de recyclage vaut-elle également si l’on effectue uniquement des travaux (petits) chez des particuliers ?
Oui - L’emplacement du chantier et la nature des travaux n’ont aucune importance. L’AR Chantiers temporaires ou mobiles et la CCT du 12 mai 2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026) valent pour tous les chantiers, également ceux pour lesquels aucune déclaration de travaux n’est obligatoire.
Le fait que la coordination est obligatoire sur un chantier a un impact sur le type de formation qui est possible mais l’obligation de formation et de recyclage est maintenue.
Quelle est la différence dans les possibilités de formation entre des chantiers avec coordination de la sécurité et des chantiers sans coordination de la sécurité?
La CCT du 12/05/2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026) prévoit une possibilité de suivre la formation en entreprise spécifiquement pour ceux qui effectuent des travaux sur des chantiers sans coordination de la sécurité (Constructiv - Coordination de la sécurité et de la santé). Etant donné que l’AR du 25 janvier 2001 ne prévoit pas cette possibilité et impose que les entrepreneurs veillent à ce que la formation et le recyclage soient suivis auprès d’organisateurs qui appliquent un système de contrôle de la qualité, il est préférable de suivre la formation et le recyclage en externe dans un centre de formation avec des instructeurs expérimentés ou il faut prévoir que les formations données en interne soient reconnues par Constructiv (Formations en entreprise FEE).
Dans ce cas, il faut utiliser le contenu de la formation développée par le secteur et celle-ci peut être donnée par une personne interne compétente (p.ex. le conseiller en prévention interne lorsque cela est possible). Contactez votre conseiller en formation régional (Constructiv - Régions) de Constructiv si vous souhaitez programmer une telle formation et un tel recyclage en entreprise.
NB Pour des entreprises qui ne veulent pas ou ne le peuvent pas, il existe toujours la possibilité (plus simple) de suivre la formation et le recyclage en externe qui appliquent un système de contrôle de la qualité dans un centre de formation avec des instructeurs expérimentés. Pour les personnes occupées sur les deux types de chantiers, il est nécessaire de suivre la formation et le recyclage en externe.
Un employeur qui collabore sur le chantier doit-il aussi être formé ?
Oui. Afin de préserver leur propre bien-être au travail ainsi que celui des autres personnes présentes sur le chantier temporaire ou mobile, les indépendants et les employeurs exerçant personnellement une activité manuelle professionnelle sur le chantier, suivent également la formation de base en sécurité et ils peuvent démontrer à tout moment que la formation qu’ils ont suivie répond aux objectifs visés à l’article 50bis, § 1er, alinéa 3. Les présomptions visées à l’article 50bis, § 2 s’appliquent également aux indépendants.
Les personnes pensionnées qui travaillent un nombre limité d’heures sur un chantier temporaire ou mobile doivent-elles suivre la formation de base en sécurité ?
```

### constructiv-basic-safety-training-faq p-7c11a246032ae44f2024424d (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Oui, à moins qu’elles ne puissent recourir à l’une ou l’autre dispense.
Quelle formation doit être suivie ?
Pour les ouvriers de la construction, il y a plusieurs formations qui entrent en ligne de compte. En premier lieu, il y a la formation sectorielle développée par Constructiv. En complément, les formations suivantes ont été reconnues comme équivalentes par le Comité de gestion de Constructiv Building on People.
B-VCA (VCA(*) Sécurité de base) / VOL-VCA / VIL-VCU
‘Sécurité pour les entrants dans le secteur’ / ‘Sécurité pour les nouveaux entrants’ (Constructiv)
Atelier Sécurité (en collaboration avec Construtec / ConstruFutur)
Module de sensibilisation à la sécurité sur chantier temporaire et mobile - Ateliers "Construction" (le FOREM)
Formation Opérateur fondations profondes (uniquement dans le cadre de la certification sectorielle de personnes)
Formation Monteur d’échafaudages - Aide-monteur (dans le cadre de la certification sectorielle de personnes)
Chauffeur de camion malaxeur & Opérateur de pompe à béton (dans le cadre de la certification sectorielle de personnes)
Conseiller en prévention - Niveau 1 / 2 / 3
Formations coordinateur de sécurité - Niveau A & B
Preuve d’attitude à la sécurité (VDAB)
Désamiantage base (32h) (Embuild Antwerpen / Tecnobouw)
“Klassewerk, veilig werk” (Act Now)
“Basis bouw - De bouwwereld, verleidelijk veilig” (ORA MANAGEMENT / ACADEMY)
Basisveiligheid in de bouw (NOA Trainings)
Basisveiligheid (i-Diverso)
Sécurité de base pour les ouvriers occupés aux travaux ferroviaires (NL) (Embuild)
CONSEIL: assurez-vous tout d’abord auprès de votre conseiller en formation (Constructiv - Régions) de Constructiv si la formation que vous souhaitez suivre entre en ligne de compte.
```

### constructiv-basic-safety-training-faq p-9639a5ea357a8d096b707564 (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
(*) Voir l’interprétation concernant le VCA dans les FAQ du SPF Emploi, Travail et Concertation Sociale (chapitre ‘Formations équivalentes’) :
En résumé :
Formation VCA (8h) suivie et examen réussi (avec certificat): valable
Formation VCA (8h) suivie mais examen non réussi : pas valable (sauf si antérieur au 15.4.2023)
Examen réussi sans formation VCA : pas valable (sauf si antérieur au 15.4.2023)
Un recyclage doit êtrre suivi tous les 10 ans. Un nouveau diplôme VCA est également valable (voir plus bas)
Une formation ‘Travailler en hauteur en toute sécurité’ est-elle équivalente ?
Non, les modules connus dans le secteur pour (personne compétente) utilisateurs d’échafaudages et (personne compétente) monteurs d’échafaudages ‘Travailler en hauteur en toute sécurité modules 1, 2 ou 3’, n’entrent en aucun cas en ligne de compte.
Les travailleurs de la construction sont-ils soumis à l’obligation de suivre une formation de sécurité de base et un recyclage ?
Certains travailleurs y sont soumis, par exemple les entrants dans le secteur, les travailleurs ayant une expérience de moins de 5 ans dans le secteur de la construction dans les 10 dernières années ou encore les travailleurs qui n’ont pas suivi une formation de sécurité validée par Constructiv.
Lisez les détails de cette obligation repris dans la CCT du 12 mai 2022 ‘Formations à la sécurité de base’ (+ modification de la convention collective du 14 septembre 2023 et du 19 mars 2026) ou sur constructiv.be/fr/bien-etre/reglementation/cct-formation-de-base-a-la-securite/
Exemptions et équivalences, exceptions et comment les prouver/demander ?
Quelles formations, attestations et expérience précédentes peut-on invoquer pour être dispensé?
L’arrêté royal du 25 janvier 2001 concernant les chantiers temporaires ou mobiles prévoit 2 conditions qui permettent aux travailleurs d’être dispensés de la formation de base en sécurité :
Soit ils disposent d’une attestation qu’ils ont les connaissances requises en ayant suivi une autre formation
Soit ils peuvent démontrer qu’ils ont acquis une expérience relative à l’exécution des activités sur un chantier temporaire ou mobile d’au moins 5 ans dans les 10 dernières années
La CCT du 12/05/2022 (+ modification CCT du 14 septembre 2023) prévoit quelques possibilités pour les travailleurs de la CP 124:
Être en possession d’un certificat VCA en cours de validité et avoir suivi une formation de 8h;
Avoir suivi dans le passé une des formations équivalentes ;
Avoir suivi la formation à la sécurité de base du travail intérimaire dans la construction (16 h).
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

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

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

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

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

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

### royal-decree-2001-01-25 p-b9ec8569322046c04afae798 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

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

### royal-decree-2001-01-25 p-7aa60028a47ea8f1f503c0e7 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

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

### royal-decree-2001-01-25 p-690f0c25662182ebc683aafa (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Art. 51. In geval van gelijktijdige of achtereenvolgende aanwezigheid op eenzelfde bouwplaats van minstens
twee aannemers, met inbegrip van de zelfstandigen, moeten deze samenwerken bij de uitvoering van de
maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk.
Rekening houdend met de aard van de activiteiten, coördineren de aannemers hun optreden met het oog op de
voorkoming van en de bescherming tegen beroepsrisico's.
Wanneer het gaat om werkgevers moeten deze hun respectievelijke werknemers en hun vertegenwoordigers
over deze risico's en de preventiemaatregelen inlichten.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-b2a40388aa5d26d62593c74e (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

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

### royal-decree-2001-01-25 p-2b0ced39872dcafd6ed0587d (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werknemers en de daarmee gelijkgestelde
personen bedoeld in artikel 2, § 1, van de wet, evenals op de personen die betrokken zijn bij de werkzaamheden
betreffende tijdelijke of mobiele bouwplaatsen bedoeld in artikel 2, § 2, en artikel 14 van de wet.
```

### royal-decree-2001-01-25 p-9cb2071bf41fe9e9ee327f83 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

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

### royal-decree-2001-01-25 p-6b6a8712294abc2b1d4bb171 (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
18° afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten 1° tot 17°.
```

### royal-decree-2001-01-25 p-34cdaf24face9d2c58c859b6 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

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

### royal-decree-2001-01-25 p-4f77171c3a75f2a18bd8f873 (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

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

### royal-decree-2001-01-25 p-4b469f829a0567f0f3901665 (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Art. 43. § 1. (Een postinterventiedossier wordt opgesteld overeenkomstig de bepalingen van artikel 36.) <KB
2005-01-19/31, art. 34, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-7c382cb9ff13a4bfe59dbd07 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
§ 2. Het in § 1 bedoelde postinterventiedossier wordt opgesteld door de opdrachtgever of door een door hem
aangestelde derde.
De opdrachtgever ziet er tevens op toe dat het postinterventiedossier wordt aangepast aan de eventuele
wijzigingen die tijdens de verwezenlijking van het bouwwerk aan het project worden aangebracht.
Afdeling VI. - Bepalingen van toepassing op alle bouwplaatsen.
Onderafdeling I. - Toepassingsgebied.
```

### royal-decree-2001-01-25 p-fb79ae6eddbc42fb278404ff (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Art. 44. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar
werken door één of meerdere aannemers worden uitgevoerd.
Onderafdeling II. - Voorafgaande kennisgeving.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel
Dossiernummer : 2001-01-25/34
Titel
25 JANUARI 2001. - Koninklijk besluit betreffende de tijdelijke of mobiele bouwplaatsen.
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 14-04-2023, zijn verwerkt.
Bron : TEWERKSTELLING EN ARBEID
Publicatie : Belgisch Staatsblad van 07-02-2001 bladzijde : 3305
Inwerkingtreding : 01-05-2001
Inhoudstafel
Afdeling I. - Toepassingsgebied en definities.
```

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### architect-profession-act-1939-02-20 p-c72a398812f5c41c2c8d4889 (context by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
Art. 11.Wordt gestraft met een gevangenisstraf van acht dagen tot drie maanden en met een geldboete van 200 tot 1,000 (euro), of met een van die straffen alleen, hij die, zonder daartoe gerechtigd te zijn, uitreikt of zich aanbiedt voor het uitreiken van de diploma's, getuigschriften of om het even welke attesten, welke den titel van architect, met of zonder nadere bepaling, toekennen, of welke door de bewoordingen waarin zij zijn opgesteld, het uiterlijk voorkomen hebben van het diploma van architect. <W 2006-02-15/45, art. 5, 006; Inwerkingtreding : 01-07-2007>
De diploma's of getuigschriften worden verbeurdverklaard en vernietigd.
Hoofdstuk VII van het eerste boek van het Wetboek van Strafrecht alsmede artikel 85 van hetzelfde Wetboek zijn toepasselijk op dit misdrijf.
[1 ...]1
----------
(1)<W 2017-05-31/02, art. 20, 010; Inwerkingtreding : 01-07-2018>
```

### architect-profession-act-1939-02-20 p-9a8bdce85da30b120ad360ea (cited by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
Art. 12. <W 2006-02-15/45, art. 7, 006; Inwerkingtreding : 01-07-2007> De rechtspersonen die overeenkomstig deze wet het beroep van architect uitoefenen zijn burgerlijk aansprakelijk voor de betaling van de boetes en de uitvoering van de herstelmaatregelen waartoe hun organen en aangestelden werden veroordeeld.
Overgangsbepaling.
```

### architect-profession-act-1939-02-20 p-9746ca84c388f345cf91d4f8 (context by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
Art. 13. <overgangsbepaling>
Bijlage.
Vervangen :
<W 2008-11-21/50, art. 4, 009; Inwerkingtreding : 21-02-2009. Bijlage niet opgenomen, zie B.St. 11-02-2009, p. 11600-11627>
Art. N1.Vervangen door <W 2017-07-21/32, art. 5, 011; Inwerkingtreding : 11-08-2017.
Bijlage niet opgenomen om technische redenen, zie 2018-12-20/64>
```

### architect-profession-act-1939-02-20 p-5b40e1967740c43e7ac9787f (context by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
4° de aanvrager die voldoet aan de eisen van artikel 2, § 3, van de wet van 12 februari 2008 tot instelling van een nieuw algemeen kader voor de erkenning van EG-beroepskwalificaties, waar met een opleidingstitel wordt gelijkgesteld elke in een derde land afgegeven opleidingstitel, wanneer de houder ervan in het beroep van architect een beroepservaring van drie jaar heeft op het grondgebied van de lidstaat die de betrokken opleidingstitel heeft erkend en indien die lidstaat deze beroepservaring bevestigt;) <W 2008-11-21/50, art. 2, 5°, 009; Inwerkingtreding : 21-02-2009>
(§ 6. De architecten, begunstigden van de erkenning van beroepskwalificaties, hebben het recht gebruik te maken van academische titels die hun verleend zijn in de lidstaat van oorsprong, en eventueel van de afkorting daarvan, in de taal van de lidstaat van herkomst. Deze titel wordt gevolgd door de naam en de plaats van de instelling of van de examencommissie die de titel heeft verleend. Wanneer een academische titel van de lidstaat van oorsprong kan worden verward met een titel waarvoor een aanvullende opleiding is vereist die de begunstigde niet heeft gevolgd, kan de Orde van Architecten voorschrijven dat de begunstigde een academische titel van de lidstaat van oorsprong voert in een passende vorm.) <W 2008-11-21/50, art. 2, 6°, 009; Inwerkingtreding : 21-02-2009>
[1 § 7. De bepalingen betreffende het waarschuwingsmechanisme en elektronische procedures bedoeld in de artikelen 27/1 en 27/2 van de wet van 12 februari 2008 tot instelling van een algemeen kader voor de erkenning van EU-beroepskwalificaties zijn van toepassing.]1
----------
(1)<W 2017-07-21/32, art. 2, 011; Inwerkingtreding : 11-08-2017>
(2)<W 2021-08-29/23, art. 3, 013; Inwerkingtreding : 07-10-2021>
```

### architect-profession-act-1939-02-20 p-7778f8fe16f386697a37e368 (cited by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
Art. 2.<Hersteld bij W 2006-02-15/45, art. 3, 006; Inwerkingtreding : 01-07-2007> § 1. Mogen het beroep van architect uitoefenen :
1° de personen die ertoe worden gemachtigd de titel van architect overeenkomstig artikel 1 te voeren;
2° de ingenieurs die gediplomeerd werden overeenkomstig de wetten op het toekennen der academische graden;
3° de ingenieurs, die hun diploma bekomen hebben aan een Belgische universiteit, zoals zij bepaald werd bij de genoemde wetten, of in een daarmede gelijkgestelde instelling;
4° de officieren der genie of der artillerie die uit de applicatieschool komen.
§ 2. [4 Een rechtspersoon die over rechtspersoonlijkheid beschikt, mag het beroep van architect uitoefenen indien hij aan de volgende voorwaarden beantwoordt:
1° meer dan vijftig procent van het geheel van de leden van het bestuursorgaan die optreden in naam en voor rekening van de rechtspersoon, zijn natuurlijke personen die gemachtigd zijn het beroep van architect uit te oefenen en die ingeschreven zijn op één van de tabellen van de Orde van architecten of op een lijst van stagiairs en/of rechtspersonen die gemachtigd zijn het beroep van architect uit te oefenen en ingeschreven zijn op één van de tabellen van de Orde van architecten en van wie de vaste vertegenwoordiger in de zin van artikel 2:55 van het Wetboek van vennootschappen en verenigingen zelf ook gemachtigd is het beroep van architect uit te oefenen en ingeschreven is op één van de tabellen van de Orde van architecten of op een lijst van stagiairs; geen enkel lid van het bestuursorgaan is aannemer van openbare of private werken of architect-ambtenaar;
2° overeenkomstig het Wetboek van vennootschappen en verenigingen vermeldt zijn voorwerp het verlenen van diensten die behoren tot de uitoefening van het beroep van architect en, in voorkomend geval, de andere activiteiten die mogen uitgeoefend worden en die niet onverenigbaar mogen zijn met de uitoefening van het beroep van architect;
3° meer dan vijftig procent van de aandelen en van de stemrechten zijn in het bezit van natuurlijke personen die gemachtigd zijn het beroep van architect uit te oefenen en die ingeschreven zijn op één van de tabellen van de Orde van architecten of op een lijst van stagiairs en/of van rechtspersonen die gemachtigd zijn het beroep van architect uit te oefenen en die ingeschreven zijn op één van de tabellen van de Orde van architecten; de aandelen mogen in het bezit zijn van natuurlijke of rechtspersonen met uitsluiting van de aannemers van openbare of private werken en van de architecten-ambtenaren, die gemeld zijn bij de raad van de Orde van architecten;
4° de rechtspersoon bezit geen deelnemingen in andere vennootschappen en/of rechtspersonen waarvan het voorwerp en/of de activiteiten onverenigbaar zijn met het beroep van architect;
5° de rechtspersoon is ingeschreven op één van de tabellen van de Orde van architecten.
Wanneer wegens het overlijden van een natuurlijke persoon bedoeld in het eerste lid, 1° of 3°, de rechtspersoon niet meer beantwoordt aan de voorwaarden om het beroep van architect uit te oefenen maar ten minste een van de natuurlijke personen bedoeld in het eerste lid, 1° of 3°, gemachtigd is het beroep van architect uit te oefenen en ingeschreven is op één van de tabellen van de Orde van architecten of op een lijst van stagiairs of een zelfstandige architect is die gemachtigd is het beroep van architect uit te oefenen en ingeschreven is op één van de tabellen van de Orde van architecten of op een lijst van stagiairs, de handelingen uitoefent die tot het beroep behoren, beschikt die rechtspersoon over een termijn van zes maanden om zich in regel te stellen met die voorwaarden. Gedurende die termijn mag de rechtspersoon het beroep van architect verder uitoefenen.
Onverminderd het tweede lid, trekt de raad van de Orde van architecten de toelating om het beroep van architect uit te oefenen in indien de rechtspersoon niet langer voldoet aan de voorwaarden om het beroep van architect uit te oefenen. De intrekking van de toelating om het beroep van architect uit te oefenen, heeft de weglating van de tabel van de Orde van architecten tot gevolg.]4
§ 3. [4 Onder de leden van het bestuursorgaan van de rechtspersoon mogen enkel de personen bedoeld in paragraaf 2, eerste lid, 1°, voor de toepassing van deze wet, in het kader van hun mandaat bestuurshandelingen verrichten die rechtstreeks verband houden met de uitoefening van het beroep van architect of de rechtspersoon vertegenwoordigen in rechtshandelingen die het beroep van architect betreffen.
Onverminderd de verplichtingen van de rechtspersoon om de deontologische regels na te leven, zijn die personen ook onderworpen aan de deontologische regels in het kader van de verrichting van die handelingen.]4
§ 4. [3 Niemand mag het beroep van architect uitoefenen zonder verzekerd te zijn, overeenkomstig de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid in de bouwsector, alsook de wet van betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid in de bouwsector.]3
(§ 5. De begunstigden van de erkenning van beroepskwalificaties moeten beschikken over de talenkennis die voor de uitoefening van het beroep van architect in België vereist is.) <W 2008-11-21/50, art. 3, 009; Inwerkingtreding : 21-02-2009>
[1 De controles bedoeld om de talenkennis bedoeld in het eerste lid na te gaan kunnen worden opgelegd indien er een ernstige en concrete twijfel over bestaat of de beroepsbeoefenaar over voldoende talenkennis beschikt voor de beroepswerkzaamheden die hij wil uitoefenen.
Deze controles mogen slechts worden uitgevoerd na de erkenning van de beroepskwalificatie.
De Orde van architecten verzekert zich ervan dat de controle evenredig is met de uit te oefenen activiteit.]1
```

### architect-profession-act-1939-02-20 p-ab9dc17ed161902501003b33 (cited by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
----------
(1)<W 2017-07-21/32, art. 3, 011; Inwerkingtreding : 11-08-2017>
(2)<W 2017-05-31/02, art. 20, 010; Inwerkingtreding : 01-07-2018>
(3)<W 2019-05-09/16, art. 20, 012; Inwerkingtreding : 01-07-2019>
(4)<W 2024-05-03/40, art. 2, 014; Inwerkingtreding : 22-06-2024>
```

### architect-profession-act-1939-02-20 p-7dc524ad72e237ef25b30b1c (context by lk-45c3ac62-eb85-43e3-8b74-14affb4cf45a)

```text
Art. 3. (opgeheven) <W 18-02-1977, art. 13>
```

### economic-law-code-2013 p-11665fc746b21682c4f22549 (context by lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3)

```text
Art. VI.102. [1 Om te bepalen of er bij een handelspraktijk gebruik wordt gemaakt van intimidatie, dwang, inclusief lichamelijk geweld, of ongepaste be�nvloeding, wordt rekening gehouden met :
1� het tijdstip, de plaats, de aard en de persistentie van de handelspraktijk;
2� het gebruik van dreigende of grove taal of gedragingen;
3� het bewust uitbuiten door de onderneming van bepaalde tegenslagen of omstandigheden die zo ernstig zijn dat zij het beoordelingsvermogen van de consument kunnen beperken, met het oogmerk het besluit van de consument met betrekking tot het product te be�nvloeden;
4� door de onderneming opgelegde, kosten meebrengende of bovenmatige niet-contractuele belemmeringen ten aanzien van rechten die de consument uit hoofde van het contract wil uitoefenen, waaronder het recht om het contract te be�indigen of een ander product of een andere onderneming te kiezen;
5� het dreigen met maatregelen die wettelijk niet kunnen worden genomen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-d7af5494648cd81dedb2fc0d (cited by lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3)

```text
Art. VI.103. [1 Worden onder alle omstandigheden, als oneerlijke handelspraktijken beschouwd, de volgende agressieve handelspraktijken :
1� de indruk geven dat de consument het pand niet mag verlaten alvorens er een overeenkomst is opgesteld;
2� de consument thuis opzoeken en zijn verzoek om weg te gaan of niet meer terug te komen negeren, behalve indien, en voor zover gerechtvaardigd volgens de wettelijke of reglementaire bepalingen, wordt beoogd een contractuele verplichting te doen naleven;
3� hardnekkig en ongewenst aandringen per telefoon, fax, e-mail of andere afstandsmedia, onverminderd :
a) de wettelijke of reglementaire bepalingen die dit toelaten om de uitvoering van een contractuele verplichting te verzekeren;
b) artikel VI.110; en
c) artikel XII. 13;
4� een consument die op grond van een verzekeringspolis een vordering indient, om documenten vragen die redelijkerwijs niet relevant kunnen worden geacht om de geldigheid van de vordering te beoordelen, dan wel systematisch weigeren antwoord te geven op daaromtrent gevoerde correspondentie, met de bedoeling de consument ervan te weerhouden zijn contractuele rechten uit te oefenen;
5� kinderen er in reclame rechtstreeks toe aanzetten om geadverteerde producten te kopen of om hun ouders of andere volwassenen ertoe over te halen die producten voor hen te kopen;
6� vragen om onmiddellijke dan wel uitgestelde betaling of om terugzending of bewaring van producten die de onderneming heeft geleverd, maar waar de consument niet om heeft gevraagd;
7� de consument uitdrukkelijk meedelen dat, als hij het product niet koopt, de baan van de betrokkene of de bestaansmiddelen van de onderneming in het gedrang komen;
8� de bedrieglijke indruk wekken dat de consument al een prijs heeft gewonnen of zal winnen dan wel door een bepaalde handeling te verrichten een prijs zal winnen of een ander soortgelijk voordeel zal behalen,
- als er in feite geen sprake is van een prijs of een ander soortgelijk voordeel; of
- als het ondernemen van stappen om in aanmerking te kunnen komen voor de prijs of voor een ander soortgelijk voordeel afhankelijk is van de betaling van een bedrag door de consument of indien daaraan voor hem kosten zijn verbonden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 2. [1 Oneerlijke marktpraktijken tussen ondernemingen]1
----------
(1)<W 2019-04-04/53, art. 24, 080; Inwerkingtreding : 01-09-2019>
Art. VI.103/1. [1 Voor de toepassing van dit hoofdstuk dient onder "besluit over een transactie" begrepen te worden : elk besluit van een onderneming over de vraag of, en desgevallend onder welke voorwaarden zij een overeenkomst sluit, verderzet of ervan afziet, geheel of gedeeltelijk betaalt, of een contractueel recht uitoefent in verband met een product, ongeacht of deze al dan niet tot handelen overgaat.]1
```

### economic-law-code-2013 p-2449465d7e2f314bfafef126 (context by lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3)

```text
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 25, 080; Inwerkingtreding : 01-09-2019>
Afdeling 1. [1 Oneerlijke marktpraktijken]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 26, 080; Inwerkingtreding : 01-09-2019>
```

### economic-law-code-2013 p-9fed95d4f430412551d168b5 (context by lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3)

```text
Art. VI.37. [1 � 1. Indien alle of bepaalde bedingen van een overeenkomst tussen een onderneming en een consument schriftelijk zijn, moeten ze op duidelijke en begrijpelijke wijze zijn opgesteld.
� 2. In geval van twijfel over de betekenis van een beding, prevaleert de voor de consument gunstigste interpretatie. Deze interpretatieregel is niet van toepassing in het kader van de vordering tot staking bedoeld in boek XVII.
Een overeenkomst tussen een onderneming en een consument kan onder meer worden ge�nterpreteerd aan de hand van de handelspraktijken die er rechtstreeks verband mee houden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-5da1049eedbb8f3a7c2acdaf (cited by lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3)

```text
Art. VI.38.[1 Wanneer een overeenkomst met een consument werd gesloten ingevolge een oneerlijke handelspraktijk bedoeld in artikel VI.100, 12�, 16� en 17�, en artikel VI.103, 1�, 2� en 8�, kan de consument de terugbetaling van de betaalde bedragen eisen binnen een redelijke termijn vanaf het ogenblik waarop hij kennis had of hoorde te hebben van het bestaan ervan, zonder teruggave van het reeds geleverde product.
Wanneer een overeenkomst met een consument werd gesloten ingevolge een oneerlijke handelspraktijk bedoeld in de artikelen VI.93 tot VI.95, VI.100, 1� tot 11�, 13� tot 15�, 18� tot [3 39�]3, en artikel VI.103, 3� tot 7�, kan de rechter, onverminderd de gemeenrechtelijke sancties, de terugbetaling aan de consument van de door hem betaalde bedragen bevelen, zonder teruggave van het reeds geleverde product.
In geval van niet-gevraagde levering aan de consument in de zin van artikel VI.103, 6�, is de consument in elk geval vrijgesteld van betaling van de prijs en van elke andere tegenprestatie. Het feit dat hij niet reageert op de levering betekent niet dat hij ermee instemt.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 13, 107; Inwerkingtreding : 28-05-2022>
(3)<W 2026-07-22/06, art. 7, 148; Inwerkingtreding : 27-09-2026>
```

### economic-law-code-2013 p-25b226aae0ebf70ffcff1aaf (context by lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3)

```text
Art. VI.39. [1 Onverminderd bijzondere reglementeringen die het uitdrukkelijk toelaten, is het aan elke onderneming verboden de consument een wisselbrief ter ondertekening voor te leggen om deze laatste de betaling van zijn verplichtingen te laten beloven of waarborgen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-2e8633073c3d74ac8b94db83 (context by lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3)

```text
Art. VI.94. [1 Zijn oneerlijk, de handelspraktijken van ondernemingen jegens consumenten die :
1� misleidend zijn in de zin van de artikelen VI.97 tot en met VI.100, of
2� agressief zijn in de zin van de artikelen VI.101 tot en met VI.103.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-fac0e7da2aad249fd724baa9 (cited by lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3)

```text
Art. VI.95. [1 Oneerlijke handelspraktijken van ondernemingen jegens consumenten zijn verboden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-12a6fc30f6d4ff7f222e9c93 (context by lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3)

```text
Art. VI.96.[1 Is eveneens verboden elke handeling of omissie die strijdig is met de wetgeving ter bescherming van de belangen van de consument, - namelijk met de verordeningen vermeld in de Bijlage van [2 Verordening (EU) 2017/2394 van het Europees Parlement en de Raad van 12 december 2017 betreffende samenwerking tussen de nationale autoriteiten die verantwoordelijk zijn voor handhaving van de wetgeving inzake consumentenbescherming en tot intrekking van Verordening (EG) nr. 2006/2004 of bepalingen die uitvoering geven aan deze verordeningen]2, of met de eveneens in voornoemde Bijlage vermelde richtlijnen zoals omgezet - en die schade toebrengt of kan toebrengen aan de collectieve belangen van consumenten die woonachtig zijn in een andere lidstaat van de Europese Unie dan de lidstaat waar de handeling of omissie haar oorsprong vond of plaatshad, waar de verantwoordelijke onderneming of dienstverlener gevestigd is of waar bewijsmateriaal of vermogensbestanddelen met betrekking tot de handeling of omissie gevonden kunnen worden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2020-09-29/05, art. 3, 092; Inwerkingtreding : 30-11-2020>
Afdeling 3. - [1 Misleidende handelspraktijken]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-9633cc39458e5ac7a79f5922 (context by lk-73cbd1d3-1ce1-4410-849a-882886e87268)

```text
Art. VI.88. [1 Bij verkoop is elke onderneming verplicht een bestelbon af te geven wanneer de levering van het goed of de verlening van de dienst, of een deel daarvan, uitgesteld wordt en er door de consument een voorschot wordt betaald.
De gegevens van de bestelbon binden hem die de bon heeft opgemaakt, ongeacht algemene of bijzondere, andere of strijdige voorwaarden.
De Koning kan de vermeldingen vaststellen die op de bestelbon moeten voorkomen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 8. - [1 Bewijsstukken]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-cd624a594323484348e4f2e8 (cited by lk-73cbd1d3-1ce1-4410-849a-882886e87268)

```text
Art. VI.89.[1 � 1. Elke onderneming die diensten verleent aan de consument is verplicht aan de consument die erom verzoekt, gratis een bewijsstuk af te geven. Deze verplichting vervalt indien de prijs van de dienst werd medegedeeld overeenkomstig artikel VI.3, � 2, of indien een bestek of factuur die de in paragraaf 2 genoemde vermeldingen bevat, wordt afgegeven.
Onder de toepassing van dit artikel vallen niet de overeenkomsten die onder de benaming "forfaitair bedrag" of onder enige andere gelijkwaardige benaming zijn aangegaan en die het verlenen van een dienst tot voorwerp hebben voor een vast totaalbedrag dat v��r de dienstverlening is overeengekomen en dat op deze dienst in zijn geheel betrekking heeft.
� 2. De Koning :
- bepaalt, hetzij op algemene wijze, hetzij voor de diensten of categorie�n van diensten die Hij aanwijst, de vermeldingen die op het bewijsstuk moeten voorkomen;
- kan de diensten of categorie�n van diensten die Hij aanwijst, ontheffen van de toepassing van deze afdeling;
- kan de goederen of categorie�n van goederen aanwijzen waarop deze afdeling van toepassing zal zijn;
- kan, in afwijking van paragraaf 1, voor de diensten of categorie�n van diensten die Hij bepaalt, de onderneming verplichten aan de consument gratis een bewijsstuk af te geven waarvan Hij de vermeldingen en de nadere regels bepaalt.
� 3. De besluiten uitgevaardigd met toepassing van paragraaf 2, vierde gedachtenstreep, worden door de minister onderworpen aan het advies van de [2 bijzondere raadgevende commissie Verbruik]2 en van de Hoge Raad voor de Zelfstandigen en de K.M.O. De minister bepaalt de redelijke termijn waarbinnen het advies moet verstrekt worden. Indien het advies niet verstrekt werd binnen de bepaalde termijn, is het niet meer vereist.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<KB 2017-12-13/14, art. 11,11�, 056; Inwerkingtreding : 01-01-2018>
```

### economic-law-code-2013 p-973bc229c44a534bfe2858a2 (cited by lk-73cbd1d3-1ce1-4410-849a-882886e87268)

```text
Art. VI.90. [1 De consument moet de geleverde diensten slechts betalen bij de afgifte van het gevraagde bewijsstuk, indien deze afgifte dwingend is voorgeschreven krachtens artikel VI.89.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 9. - [1 Verlenging van overeenkomsten]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.90/1. [1 Dit hoofdstuk is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom waarvan vijfenzeventig procent of meer van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die geen professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 21, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-6d8df4f7a057398820f3eded (context by lk-73cbd1d3-1ce1-4410-849a-882886e87268)

```text
Art. VI.91.[1 � 1. Dit hoofdstuk is van toepassing op de dienstenovereenkomst en op de verkoopsovereenkomst die zowel goederen als diensten tot voorwerp heeft.
Wanneer een overeenkomst van bepaalde duur afgesloten tussen een onderneming en een consument een beding tot stilzwijgende verlenging bevat, wordt dit beding geplaatst in vetgedrukte letters en in een kader los van de tekst, op de voorzijde van de eerste bladzijde.
Dit beding vermeldt de gevolgen van de stilzwijgende verlenging waaronder de bepaling van paragraaf 2, evenals de uiterste datum waarop de consument zich kan verzetten tegen de stilzwijgende verlenging van de overeenkomst en de wijze waarop hij kennis geeft van dit verzet.
[3 � 1/1. Behoudens voor overeenkomsten afgesloten voor een duur gelijk aan of minder dan &#1097;&#1097;n maand, informeert de onderneming de consument op duidelijke, begrijpelijke en ondubbelzinnige wijze over de nakende stilzwijgende verlenging van de overeenkomst en de mogelijkheid om zich daartegen te verzetten. Deze informatie wordt verstrekt op een duurzame gegevensdrager, uiterlijk vijftien dagen v&#1107;&#1107;r de uiterste datum bedoeld in paragraaf 1, derde lid.]3
� 2. Onverminderd [2 de wet van 4 april 2014 betreffende de verzekeringen]2, kan de consument, na de stilzwijgende verlenging van een overeenkomst van bepaalde duur, op elk ogenblik zonder vergoeding de overeenkomst opzeggen met inachtneming van de opzeggingstermijn die in de overeenkomst is bepaald, zonder dat deze termijn meer dan twee maanden mag bedragen.
� 3. Voor zover een wet geen specifieke regels over de stilzwijgende verlenging van overeenkomsten vaststelt, kan de Koning voor de diensten of categorie�n van diensten die Hij aanwijst, bij een besluit vastgesteld na overleg in de ministerraad :
1. bijzondere regels stellen inzake de stilzwijgende verlenging van een overeenkomst;
2. vrijstellen van de verplichtingen bedoeld in de paragrafen 1 en 2.
� 4. Het toepassingsgebied van dit hoofdstuk kan door de Koning, bij een besluit vastgesteld na overleg in de ministerraad, worden uitgebreid tot bepaalde categorie�n van goederen die Hij aanwijst.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 8, 065; Inwerkingtreding : 15-09-2018>
(3)<W 2026-04-20/10, art. 5, 145; Inwerkingtreding : 01-05-2027>
TITEL 3/1. [1 - Overeenkomsten gesloten tussen ondernemingen]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 13, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/1.[1 � 1. Deze titel is niet van toepassing op financi�le diensten.
De Koning kan, bij een in Ministerraad overlegd besluit, en op advies van de Nationale Bank van Belgi� en van de FSMA bepaalde bepalingen van deze titel van toepassing verklaren op financi�le diensten die Hij bepaalt.
� 2. Deze titel is niet van toepassing op overheidsopdrachten en op de overeenkomsten die eruit voortvloeien.
De Koning kan, bij een in Ministerraad overlegd besluit, bepaalde bepalingen van deze titel van toepassing verklaren op de overheidsopdrachten en de overeenkomsten die eruit voortvloeien die hij bepaalt.]1
```

### civil-code-book-8-evidence-2019 p-66cd76ad3fe213050431ba1d (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.8. Vrij bewijsstelsel
Behalve in de gevallen waarin de wet anders bepaalt, kan het bewijs met alle bewijsmiddelen worden geleverd.
```

### civil-code-book-8-evidence-2019 p-8adf05031e45a7b43f12c71a (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.9. Gereglementeerd bewijsstelsel
§ 1. De rechtshandeling met betrekking tot een som of een waarde die gelijk is aan of hoger is dan 3 500,00 euro, moet door de partijen worden bewezen door een ondertekend geschrift.
Dat bedrag kan worden aangepast bij een koninklijk besluit vastgesteld na overleg in de Ministerraad in het licht van de evolutie van de levenskosten of de sociale noden.
Het bewijs boven of tegen een ondertekend geschrift kan enkel worden geleverd door een ander ondertekend geschrift, zelfs indien de som of de waarde dat bedrag niet te boven gaat.
§ 2. Bij een vordering in rechte is de waarde die in rekening moet worden genomen deze van de rechtshandeling die ten grondslag ligt aan de vordering.
§ 3. Voor duurcontracten is de waarde die in rekening moet worden genomen, de totale waarde van de vergoedingen van de prestaties voor een maximale duur van één jaar.
§ 4. Wanneer de waardering van het voorwerp van de handeling onmogelijk is, omdat de waarde niet bepaald of bepaalbaar is tijdens het ontstaan van de rechtshandeling, mag het bewijs geleverd worden met alle bewijsmiddelen.
Afdeling 2. Uitzonderingen op het gereglementeerde bewijsstelsel
```

### civil-code-book-8-evidence-2019 p-61c17408840e34f83fe33673 (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.10. Bewijs van eenzijdige rechtshandelingen
In afwijking van artikel 8.9 en onder voorbehoud van de uitzonderingen bepaald in de wet, kan het bewijs van een eenzijdige rechtshandeling met alle bewijsmiddelen worden geleverd.
De datum van de eenzijdige rechtshandeling wordt geregeld door artikel 8.22.
Het bewijs van een rechtshandeling houdende een eenzijdige verbintenis tot betalen waarbij een persoon zich tegenover een andere verbindt om hem een geldsom te betalen of hem een zekere hoeveelheid vervangbare zaken te leveren, is onderworpen aan artikel 8.21.
```

### civil-code-book-8-evidence-2019 p-498a3c8deb1d6748282b93af (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.11. Bewijs door en tegen ondernemingen
§ 1. Bewijs kan tussen ondernemingen of tegen ondernemingen, zoals omschreven in artikel I.1, eerste lid van het Wetboek economisch recht worden geleverd door alle bewijsmiddelen, behalve in de uitzonderingen die vastgesteld zijn voor bijzondere gevallen.
De in het eerste lid opgelegde regel is niet van toepassing op de ondernemingen wanneer zij willen bewijzen tegen een partij die geen onderneming is. Partijen die geen onderneming zijn en die tegen een onderneming wensen te bewijzen, kunnen alle bewijsmiddelen gebruiken.
De in het eerste lid opgelegde regel is evenmin van toepassing op natuurlijke personen die een onderneming uitoefenen ter zake van het bewijs van rechtshandelingen die kennelijk vreemd zijn aan de onderneming.
§ 2. De boekhouding van een onderneming heeft slechts een wettelijke bewijswaarde tegen een andere onderneming indien de vermeldingen in de boekhouding van de onderscheiden partijen overeenstemmend zijn. In alle andere gevallen oordeelt de rechter vrij over de bewijswaarde van de boekhouding.
De boekhouding van een onderneming levert geen wettelijke bewijswaarde op tegen personen die geen onderneming zijn.
De boekhouding van een onderneming mag worden ingeroepen tegen deze onderneming. Deze boekhouding mag niet ten nadele van die onderneming worden gesplitst, behalve wanneer ze niet op regelmatige wijze gehouden is.
§ 3. De rechter kan op verzoek of ambtshalve in de loop van een geding overlegging bevelen van het geheel of van een gedeelte van de boekhouding van een onderneming betreffende het te onderzoeken geschil. De rechter kan daarbij maatregelen opleggen om de vertrouwelijkheid van de desbetreffende stukken te vrijwaren.
§ 4. Behoudens tegenbewijs, levert een door een onderneming aanvaarde of niet binnen een redelijke termijn betwiste factuur tegen deze onderneming bewijs op van de aangevoerde rechtshandeling.
Het gebrek aan betwisting van een factuur door een persoon die geen onderneming is, kan niet worden beschouwd als een aanvaarding van die factuur, behalve wanneer deze afwezigheid van betwisting een omstandig stilzwijgen uitmaakt. De uitdrukkelijke of stilzwijgende aanvaarding van een factuur door een persoon die geen onderneming is, maakt een feitelijk vermoeden uit. Iedere overeenkomst die afwijkt van de regels in dit lid en afgesloten is voor het ontstaan van het geschil, is nietig.
```

### civil-code-book-8-evidence-2019 p-73c2c6d0caa0e7423431d2df (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.12. Onmogelijkheid om te bewijzen
De in artikel 8.9 bedoelde regels lijden uitzondering in geval van materiële of morele onmogelijkheid zich een akte te verschaffen of indien het gebruikelijk is geen akte op te stellen.
Hetzelfde geldt wanneer de akte verloren is gegaan door overmacht.
```

### civil-code-book-8-evidence-2019 p-25be979a1109d8a80dea671f (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.13. Andere uitzonderingen
In afwijking van artikel 8.9, kan het ondertekend geschrift worden vervangen door een bekentenis, een beslissende eed of een begin van bewijs door geschrift voor zover dit laatste wordt aangevuld met een ander bewijsmiddel.
```

### civil-code-book-8-evidence-2019 p-393cd4da0f2ee842798479f1 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.14. Bewijs door en tegen derden
Derden kunnen het bewijs van een rechtshandeling met alle bewijsmiddelen leveren.
Onverminderd artikel 8.22, kan een partij het bewijs van een rechtshandeling ten aanzien van derden leveren met alle bewijsmiddelen.
Hoofdstuk 3. Bewijsmiddelen
Afdeling 1. Bewijs door ondertekend geschrift
Onderafdeling 1. Authentieke akte
```

### civil-code-book-8-evidence-2019 p-43dd546d1aa7c650edafa7c6 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.1.Definities
Wordt verstaan onder:
1° geschrift: een geheel van alfabetische tekens of van enige andere verstaanbare tekens aangebracht op een drager die de mogelijkheid biedt toegang ertoe te hebben gedurende een periode die is afgestemd op het doel waarvoor de informatie kan dienen en waarbij de integriteit ervan wordt beschermd, welke ook de drager en de transmissiemogelijkheden zijn;
2° handtekening: een teken of een opeenvolging van tekens, aangebracht met de hand, elektronisch of via ieder ander procedé, waarmee een persoon zich identificeert en waaruit zijn wilsuiting blijkt;
3° elektronische handtekening: een handtekening conform artikel 3,10° tot 3,12° van de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG;
4° onderhandse akte: een geschrift dat rechtsgevolgen beoogt, dat door de partij(en) ondertekend wordt met de bedoeling om met de inhoud ervan in te stemmen, en dat geen authentieke akte is;
5° authentieke akte: een geschrift dat in de wettelijke vorm is verleden voor een openbare of ministerieel ambtenaar die de bevoegdheid en hoedanigheid heeft om te instrumenteren;
6° ondertekend geschrift: elke onderhandse of authentieke akte;
7° begin van bewijs door geschrift: elk geschrift dat uitgaat van degene die een rechtshandeling betwist of van degene die hij vertegenwoordigt, en waardoor de aangevoerde rechtshandeling waarschijnlijk wordt gemaakt;
8° getuigenis: een verklaring afgelegd door een derde onder de voorwaarden van de artikelen 915 en volgende en 961/1 en volgende van het Gerechtelijk Wetboek;
9° feitelijk vermoeden: een bewijsmiddel waarbij de rechter het bestaan van één of meer onbekende feiten afleidt uit het voorhanden zijn van één of meer bekende feiten;
10° bekentenis: een erkenning door een persoon of door haar bijzonder gevolmachtigde vertegenwoordiger van een feit dat rechtsgevolgen tegen hem kan hebben;
11° samengestelde bekentenis: een bekentenis die gepaard gaat met verduidelijkingen of voorbehouden die van aard zijn om de rechtsgevolgen ervan teniet te doen of te beperken;
12° eed: een plechtige verklaring van een partij voor een rechter waarbij zij de waarachtigheid van haar beweringen bevestigt;
13° toelaatbaarheid: de verenigbaarheid van het bewijs met de regels in dit boek die bepalen onder welke voorwaarden een bepaald bewijsmiddel kan uitmaken van een betwist feit;
14° bewijswaarde: de mate waarin een bewijselement de rechter overtuigt;
15° wettelijke bewijswaarde: de mate waarin een bewijsmiddel volgens de wet bewijs oplevert en de rechter en de partijen door dit bewijsmiddel gebonden zijn.
Afdeling 2. Aanvullend karakter van de bewijsregels
```

### civil-code-book-8-evidence-2019 p-12617943993343293eab3349 (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.2. Algemene regel
Behoudens de in dit boek opgenomen definities en behalve in de gevallen waarin de wet anders bepaalt, zijn alle regels van dit boek van aanvullend recht.
Afdeling 3. Voorwerp van het bewijs
```

### civil-code-book-8-evidence-2019 p-9dd8357cd6a28774e986e303 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 8.3. Algemene regel
Behalve in de gevallen waarin de wet anders bepaalt, moeten feiten of rechtshandelingen worden bewezen wanneer ze aangevoerd en betwist zijn.
Algemeen bekende feiten of ervaringsregels moeten niet bewezen worden.
Het recht, zelfs buitenlands, moet niet bewezen worden.
Afdeling 4. Bewijslast
```

### civil-code-book-8-evidence-2019 p-03bb769e7e8e017a42b50c74 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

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
Dossiernummer : 2019041329
Naar boven
Naar boven
```

### civil-code-book-8-evidence-2019 p-cba0ef3347d569e175c31ff0 (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Titel
2019A12168
13 APRIL 2019. - BURGERLIJK WETBOEK - BOEK 8 : " Bewijs "(NOTA : Raadpleging van vroegere versies vanaf 14-05-2019 en tekstbijwerking tot 29-03-2024)
Bron: Justitie
Publicatie: 14 mei 2019
Nummer: 2019A12168
bladzijde: 46353
Dossiernummer: 2019-04-13/29
Inwerkingtreding : 1 november 2020
1 gearchiveerde versie
1 uitvoeringbesluit
```

### civil-code-book-8-evidence-2019 p-d03cf6d4da045900a87c2d27 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Inhoudstafel
Boek 8. - Bewijs
Hoofdstuk 1. Algemene bepalingen
Afdeling 1. Definities
```

### civil-code-book-7-act-2026 p-3ea282754549fc1e246f7924 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 9. In artikel 5.160, § 2, tweede lid, van het Burgerlijk Wetboek worden de woorden ", in de zin van artikel I.1, eerste lid, 1°, van het Wetboek van economisch recht," opgeheven.
```

### civil-code-book-7-act-2026 p-a43a88d6504c57cf2c883aae (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 10. In artikel 8.11, § 1, eerste lid, van hetzelfde Wetboek worden worden de woorden ", zoals omschreven in artikel I.1, eerste lid, van het Wetboek economisch recht" opgeheven.
```

### civil-code-book-7-act-2026 p-1e23f101fcfa8de715aad37d (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6)

```text
Art. 11. In artikel 8.35 van hetzelfde Wetboek wordt de zin "Hij mag door haar teruggewezen worden, tenzij de partij naar wie de eed wordt teruggewezen persoonlijk betrokken is bij het feit dat het voorwerp ervan uitmaakt." vervangen als volgt:
"Hij mag door haar teruggewezen worden, tenzij alleen zij persoonlijk betrokken is bij het feit dat het voorwerp ervan uitmaakt.".
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6, lk-cf0ee4c4-5eb7-48d7-9d71-6b57e780589b)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6, lk-cf0ee4c4-5eb7-48d7-9d71-6b57e780589b)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6, lk-cf0ee4c4-5eb7-48d7-9d71-6b57e780589b)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6, lk-cf0ee4c4-5eb7-48d7-9d71-6b57e780589b)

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
Dossiernummer : 2026072212
Naar boven
Naar boven
```

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6, lk-cf0ee4c4-5eb7-48d7-9d71-6b57e780589b)

```text
Titel
2026005775
22 JULI 2026. - Wet tot invoeging van boek 7 "Bijzondere contracten" in het Burgerlijk Wetboek en tot wijziging van de boeken 1, 5, 8 en 9 van hetzelfde Wetboek en diverse andere wetten (Inwerkingtreding: 01-09-2027)
Bron: Justitie
Publicatie: 23 september 2026
Nummer: 2026005775
bladzijde: 51210
Dossiernummer: 2026-07-22/12
Inwerkingtreding : 1 september 2027
Deze tekst heeft de volgende teksten gewijzigd:
1971070904 2017030353 2019012168 2019013002 1804032154 1804032155 2019A12168 2022A32057 2022A32058 2025A05089 2019A12565 1804032150 2019A40586
```

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6, lk-cf0ee4c4-5eb7-48d7-9d71-6b57e780589b)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### economic-law-code-2013 p-199b27c933fb9fd511c3210e (context by lk-a649bfb5-04e6-4069-b7da-637f90ad5b64)

```text
Art. XIX.1. [1 Deze titel is van toepassing op iedere betalingsachterstand van een schuld van een consument aan een onderneming.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 2. [1 - Betalingsachterstand]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-4af995514d12ed5891750bbc (cited by lk-a649bfb5-04e6-4069-b7da-637f90ad5b64)

```text
Art. XIX.2. [1 � 1. Wanneer de consument zijn schuld niet heeft betaald op de vervaldatum en een schadebeding van toepassing is, kan dit beding enkel toegepast worden na het verzenden van een ingebrekestelling die de vorm aanneemt van een eerste herinnering en na het verstrijken van een termijn van ten minste veertien kalenderdagen die ingaat op de derde werkdag na verzending van de herinnering aan de consument.
Wanneer de herinnering langs elektronische weg wordt verzonden, vangt de termijn van veertien kalenderdagen aan op de kalenderdag die volgt op de dag waarop de herinnering werd verzonden aan de consument.
� 2. Er mogen geen kosten worden aangerekend aan de consument voor de eerste herinnering bij niet-betaling van ��n vervaldatum.
In afwijking van het eerste lid, mogen er per kalenderjaar geen kosten worden aangerekend aan de consument voor de herinneringen bij niet-betaling van drie vervaldata in het geval van overeenkomsten betreffende de regelmatige levering van goederen of diensten. De kosten voor bijkomende herinneringen mogen niet hoger liggen dan 7,50 euro, vermeerderd met de op het ogenblik van de verzending geldende portokosten.
De herinneringen worden verzonden op een duurzame drager.
� 3. De eerste herinnering bevat minimaal de volgende gegevens:
1� het verschuldigde saldo en het bedrag van het schadebeding dat zal worden ge�ist bij niet-betaling binnen de termijn van veertien kalenderdagen bedoeld in paragraaf 1;
2� de naam of de benaming, en het ondernemingsnummer van de onderneming die schuldeiser is;
3� een beschrijving van het product dat de schuld heeft doen ontstaan, alsook de datum van opeisbaarheid van deze schuld;
4� de termijn bedoeld in paragraaf 1, waarbinnen de schuld moet terugbetaald worden vooraleer enige kost, interesten of vergoedingen bedoeld in artikel XIX.4 mogen worden gevorderd.
� 4. Als de consument zijn schuld niet heeft betaald wanneer de termijn van veertien kalenderdagen bedoeld in paragraaf 1, is afgelopen, en wanneer een schadebeding bepaalt dat er een verwijlinterest zoals bedoeld in artikel XIX.4, eerste lid, 1�, van toepassing is, kan de onderneming die een kmo is, beslissen om de verwijlinterest te laten lopen vanaf de kalenderdag die volgt op de dag waarop de herinnering aan de consument wordt verzonden.
Een kmo is elke onderneming die, op het moment van de toepassing van dit artikel, voldoet aan de criteria bedoeld in artikel 1:24, � 1, van het Wetboek van vennootschappen en verenigingen.
� 5. De bewijslast betreffende de naleving van de verplichtingen bedoeld in dit artikel ligt bij de onderneming.
� 6. Is verboden en nietig, elk beding dat vrijstelt van de voorafgaande vormvereisten bepaald in dit artikel.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-8962765cabc87d9107fce990 (context by lk-a649bfb5-04e6-4069-b7da-637f90ad5b64)

```text
Art. XIX.3. [1 De onderneming verstrekt onverwijld, op vraag van de consument, op een duurzame drager, alle bewijsstukken van de schuld en alle nodige informatie over hoe een betwisting van de schuld in te dienen.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 3. [1 - Schadebedingen]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-52cb17aa16bbeafec4d2bc2a (context by lk-a649bfb5-04e6-4069-b7da-637f90ad5b64)

```text
Art. XIX.14. [1 De rechter kan, onverminderd de gemeenrechtelijke sancties, bevelen dat elke betaling verkregen in strijd met de bepalingen van de artikelen XIX.2, XIX.4 tot XIX.8 en XIX.10 wordt beschouwd als een geldige betaling door de consument aan de schuldeiser, en moet worden terugbetaald aan de consument door degene die de betaling heeft ontvangen.
Indien de minnelijke invordering van een schuld een volledig of gedeeltelijk onverschuldigd bedrag betreft, in het bijzonder door toepassing van artikel XIX.13, kan de rechter, onverminderd de gemeenrechtelijke sancties, bevelen dat diegene die de betaling heeft ontvangen verplicht is om ze terug te betalen aan de consument, vermeerderd met de verwijlinteresten vanaf de datum van betaling.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-98704a4e28669156ae1323a6 (cited by lk-a649bfb5-04e6-4069-b7da-637f90ad5b64)

```text
Art. XIX.15. [1 In geval van niet-naleving door de onderneming van de verplichtingen die voortvloeien uit de artikelen XIX.2, XIX.4 en XIX.5 en onverminderd de gemeenrechtelijke sancties, is de consument van rechtswege vrijgesteld van de betaling van het schadebeding.
Het eerste lid is niet van toepassing op artikel XIX.2, � 3, 1� tot 4�.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
TITEL 3. [1 - De minnelijke schuldbemiddeling]1
----------
(1)<Ingevoegd bij W 2024-05-03/21, art. 45, 135; Inwerkingtreding : 10-06-2024>
HOOFDSTUK 1. [1 - Algemene beginselen]1
----------
(1)<Ingevoegd bij W 2024-05-03/21, art. 45, 135; Inwerkingtreding : 10-06-2024>
Afdeling 1. [1 - Definitie en doelstellingen van de procedure]1
----------
(1)<Ingevoegd bij W 2024-05-03/21, art. 45, 135; Inwerkingtreding : 10-06-2024>
```

### economic-law-code-2013 p-8ea2aea5bc2b7ddec7aedc40 (context by lk-a649bfb5-04e6-4069-b7da-637f90ad5b64)

```text
Art. XIX.16. [1 Onverminderd artikel I.9, 55�, is de minnelijke schuldbemiddeling een dienst, met uitzondering van het sluiten van een kredietovereenkomst bedoeld in artikel I.9, 39�, die tot doel heeft preventieve en/of curatieve bijstand te verlenen aan elke schuldenaar die financi�le moeilijkheden ondervindt of niet in staat is zijn opeisbare of invorderbare schulden te betalen.]1
----------
(1)<Ingevoegd bij W 2024-05-03/21, art. 45, 135; Inwerkingtreding : 10-06-2024>
```

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
- bevindt de onderrand van de onderste verluchtingsopening zich op minder dan 30 cm van het laagste punt van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de bovenste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen neerwaartse helling hebben.
- als de brandstof zwaarder is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;
- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden.
De verluchtingsopeningen mogen uitgerust worden met gemotoriseerde verluchtingskleppen.
4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:
- automatisch bij de detectie van een gaslek in het stooklokaal ;
- automatisch bij de detectie van een brand in het stooklokaal;
- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid).
4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal.
De manuele uitschakeling van de brandstoftoevoer wordt verzekerd door een handmatig bediende sectioneerkraan voorzien in de gastoevoer naar de stookafdeling, zodat de gastoevoer van buiten de stookafdeling, op een bereikbare plaats buiten het gebouw of een ruimte binnen het gebouw waartoe men toegang heeft zonder sleutel, op een afstand van maximum 20 van de stookafdeling, zonder hulpmiddelen kan worden bediend in geval van nood.
De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is.
4.6 Brandstofopslagruimtes
4.6.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de brandstofopslagruimtes:
- uitrustingen voor de opslag of het vervoer van brandstoffen;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
- ventilatie-uitrustingen die enkel de stookafdeling bedienen.
4.6.2 Opslagruimtes voor vloeibare brandstof
Voor brandstofopslagruimtes gelden de voorschriften van titel 5 "Opslagplaatsen voor ontvlambare vloeistoffen" van boek III van de codex over het welzijn op het werk.
Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:
- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;
- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren.
4.6.3 Opslagruimtes voor vaste brandstof
4.6.3.1 Bescherming tegen vlamterugslag
Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen.
4.6.3.2 Opslagruimte voor een grote hoeveelheid brandstof
In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :
- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;
- moeten de elektrische toestellen minstens IP 54 zijn.
Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust.
4.6.3.3 Bijzondere bepalingen voor pelletsilo's
De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt.
4.6.3.3.1 Laden van de silo's
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn.
Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen.
Elke andere leiding is verboden in deze stookafdelingen.
4.8 Rook- en verbrandingsluchttoevoerkanalen
De rookkanalen:
1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;
2. Hetzij worden ze in een eigen technische koker geplaatst;
3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30.
In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen.
Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De doorvoeringen van brandwerende wanden door rook- en verbrandingsluchttoevoerkanalen die ontworpen en uitgevoerd zijn volgens de regels van goed vakmanschap en aan de geldende normen terzake, worden verondersteld te voldoen aan de voorschriften van punt 3.1 van de bijlagen 2/1, 3/1 en 4/1.
4.9 Afwijkende bepalingen
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste één ander deelcompartiment.
3.8.1.2 Beveiligingstype "Sprinkler"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.3 Beveiligingstype "Ventilatieopening"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.4 Beveiligingstype "RWA & Sprinkler" of "Open"
```

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
De deelcompartimentering is niet van toepassing op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open" (cf. punt 3.3.5).
3.8.2 Centrale controle- en bedieningspost
Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw.
3.8.3 Plannen van de parking
Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer.
De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4
[5 4 DE STOOKAFDELINGEN
4.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de stookafdelingen moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
4.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
4.3 Algemeen
Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW
4.5.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :
- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;
- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;
- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
- ventilatie-uitrustingen die enkel de stookafdeling bedienen;
- uitrustingen voor de behandeling van water, zoals filter en waterverzachter.
4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof
4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling.
De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:
- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;
- hetzij in open lucht.
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5
[6 5 GROENDAKEN
5.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de groendaken moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
5.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52273)
5.3 Substraatlaag.
De substraatlaag is minimum 3 cm dik.
Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage).
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan.
5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen.
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.]6
----------
(1)<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 50, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Handtekening
Gegeven te Brussel, 7 juli 1994.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
L. TOBBACK
De Minister van Wetenschapsbeleid en van Infrastructuur,
J.-M. DEHOUSSE
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### wellbeing-at-work-code-2017 p-e14b90b72250d85a6888a348 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Art. III.4-9. Arbeidsmiddelen bestemd voor gebruik op plaatsen waar een explosieve atmosfeer aanwezig kan zijn, die reeds in gebruik zijn, of die v��r 30 juni 2003 voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten vanaf die datum voldoen aan de minimumvoorschriften van bijlage III.4-2, deel A, wanneer de risico's die inherent zijn aan explosieve atmosferen niet gedekt zijn door de voorschriften van een ander koninklijk besluit dat een communautaire richtlijn geheel of gedeeltelijk omzet.
Arbeidsmiddelen bestemd voor gebruik in ruimten waar een explosieve atmosfeer aanwezig kan zijn en die op 30 juni 2003 of later voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten voldoen aan de voorschriften van bijlage III.4-2, deel A en deel B.
TITEL 5. - OPSLAGPLAATSEN VOOR ONTVLAMBARE VLOEISTOFFEN
HOOFDSTUK I. - Algemene bepalingen
```

### wellbeing-at-work-code-2017 p-9731886e2fcce40d31195b68 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Art. III.5-1. Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen.
Deze titel is niet van toepassing:
1� op transportvoertuigen;
2� op fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;
3� op hoeveelheden kleiner dan:
a) 50 liter zeer licht ontvlambare en licht ontvlambare vloeistoffen;
b) 500 liter ontvlambare vloeistoffen;
c) 3 000 liter brandbare vloeistoffen;
4� op voedingshouders van voertuigen en motoren met inwendige verbranding;
5� op vloeibaar gemaakte ontvlambare gassen;
6� op verdeeltoestellen, zoals benzine- en dieselpompen voor autobrandstof.
```

### wellbeing-at-work-code-2017 p-116dacb7c4db61b2bed3cfbe (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Art. III.5-2. � 1. Voor de toepassing van deze titel wordt verstaan onder:
1� opslag: het bewaren van vloeistoffen in recipi�nten in een hoeveelheid die het dagverbruik (24 uur) overschrijdt;
2� opslagplaatsen: de ruimten of plaatsen in gebouwen of in open lucht bestemd om de in deze titel bedoelde vloeistoffen in vaste of verplaatsbare recipi�nten op te slaan;
3� zeer licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 0 � C en het kookpunt gelijk aan of lager dan 35 � C;
4� licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 21 � C;
5� ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 55 � C, maar minstens 21 � C;
6� brandbare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 100 � C en hoger is dan 55 � C;
7� verplaatsbare recipi�nten: alle niet vast opgestelde recipi�nten (bussen, flessen, jerrycans, vaten, laadketel,...) die geen integraal deel uitmaken van het productieproc�d�;
8� deskundige: hetzij een al dan niet tot de onderneming behorende natuurlijke persoon, hetzij, een rechtspersoon, die beschikt over de vereiste kennis en de nodige ervaring omtrent de bouw, de beveiliging, het onderhoud en de controle van reservoirs, tanks, leidingen en toebehoren;
9� gesloten opslagplaats: ruimte die voor meer dan drie vierden van de omtrek gesloten is en voorzien van een dak;
10� open opslagplaats: ruimte in open lucht, die voor maximum drie vierden van de omtrek is gesloten, eventueel voorzien van een dak;
11� veiligheidskast: kast in onbrandbaar materiaal bestemd voor de opslag van vloeistoffen bedoeld in 3� tot 6� ;
12� ondergrondse inkuiping: ondergrondse constructie die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat in metselwerk of beton, waarin reservoirs zijn geplaatst;
13� vergunde reservoirs en vergunde tanks: reservoirs en tanks die op 25 mei 1998 vergund zijn in toepassing van de bepalingen betreffende de politie van de gevaarlijke, ongezonde en hinderlijke inrichtingen, bedoeld in artikel 6, � 1, II, 3� van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
14� tanks: vast opgestelde bovengrondse reservoirs.
� 2. De vlampunten bedoeld in � 1, 3� tot 6�, worden bepaald volgens de normen NBN T52-900, NBN T52-110 en NBN T52-075.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### employment-contracts-act-1978 p-54af684b8b726a4b28a82c59 (context by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef)

```text
Art. 77/1.[1 � 1. Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s.
� 2. De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in � 4 die gebonden zijn door :
1� een collectieve arbeidsovereenkomst, gesloten in het paritair comit� en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
2� bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1�, voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming. Indien binnen de twee weken na het opstarten van de onderhandelingen, via de formele uitnodiging van de vakbondsafvaardiging, om te komen tot het sluiten van een collectieve arbeidsovereenkomst op het niveau van de onderneming, geen resultaten worden bereikt, kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in � 3;
3� bij ontstentenis van een collectieve arbeidsovereenkomst als bedoeld in 1�, voor de ondernemingen zonder vakbondsafvaardiging, een ondernemingsplan als bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in � 3;
4� bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1�, voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst.
Het bij 2� en 3� bepaalde ondernemingsplan heeft bindende kracht ten aanzien van de bedienden en de werkgever in de onderneming.
De collectieve arbeidsovereenkomsten en de ondernemingsplannen bepaald in de punten 1� tot 4� moeten :
- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;
- worden neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
- maatregelen bevatten tot maximaal behoud van de tewerkstelling;
- het bedrag van het supplement bedoeld in artikel 77/4, � 7 vermelden;
- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden.
� 3. Het ondernemingsplan bedoeld in � 2, eerste lid, 2� en 3�, moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De Directeur-generaal legt het betrokken ondernemingsplan onmiddellijk ter beslissing voor aan de Commissie " Ondernemingsplannen " bedoeld in het hoofdstuk 3 van Titel 1 van de wet van 1 februari 2011 houdende verlenging van de crisismaatregelen en uitvoering van het interprofessioneel akkoord.
De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :
- de onderneming voldoet aan de voorwaarden tot erkenning als onderneming in moeilijkheden overeenkomstig de bepalingen van � 4;
- het ondernemingsplan voldoet aan de bepalingen van � 2;
- er wordt aangetoond dat de toepassing van de regeling voorzien in het ondernemingsplan leidt tot het vermijden van ontslagen.
De gemotiveerde beslissingen van deze Commissie worden door de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg overgemaakt aan de betrokken ondernemingen [4 en aan de Rijksdienst voor Arbeidsvoorziening]4.
```

### employment-contracts-act-1978 p-d2283e975524e2307e200a4a (cited by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef)

```text
� 4. Onder onderneming in moeilijkheden wordt begrepen :
1� de onderneming, in de zin van de juridische entiteit, met een substanti�le daling van minimum 10 % van de omzet of de productie in ��n van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en), voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk. Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd.
De substanti�le daling van 10 % van de productie moet :
- betrekking hebben op de volledige productie van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse producten in het productieproces en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast de btw-aangiften van alle betreffende kwartalen, ook documenten bevat die de vereiste daling inzake productie aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad;
2� de onderneming, in de zin van de technische bedrijfseenheid bedoeld bij artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, of van de juridische entiteit of van de vestigingseenheid in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, die, tijdens het kwartaal voorafgaand aan het kwartaal tijdens het welke het formulier bedoeld bij artikel 77/3 wordt betekend, een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;
3� de onderneming, in de zin van de juridische entiteit, met een substanti�le daling van de bestellingen van minimum 10 % in ��n van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en) voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk.
[3 4� de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden die op korte termijn een substanti�le daling van de omzet, de productie of het aantal bestellingen tot gevolg hebben.]3
De substanti�le daling van 10 % van de bestellingen moet :
- betrekking hebben op alle bestellingen van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse bestellingen en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast ten indicatieve titel de btw-aangiften van alle betreffende kwartalen, ook alle documenten bevat die de vereiste daling inzake bestellingen aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad.
[5 In afwijking op het algemene principe voorzien in deze paragraaf, kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften.]5
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de criteria tot erkenning van onderneming in moeilijkheden bedoeld in deze paragraaf wijzigen.
De Koning kan eveneens, bij een besluit vastgesteld na overleg in de Ministerraad, het referentiejaar bedoeld in deze paragraaf wijzigen.
� 5. Wanneer de onderneming haar ondernemingsplan overmaakt bij aangetekend schrijven aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, moet zij het bewijs leveren dat zij voldoet aan ��n van de criteria van onderneming in moeilijkheden zoals bepaald in � 4, daarbij gebruik makend van het formulier en zijn bijlagen als bedoeld in artikel 77/3.
Wanneer de onderneming voor de periode bepaald in � 4, eerste lid, 2�, de toepassing van de regelingen voorzien in artikel 51 voor werklieden van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen inroept, moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3.
De bovenvermelde documenten en formulieren moeten gevoegd worden bij de aanvraag bepaald in � 3.
� 6. De Commissie bedoeld in � 3, staat voor de ondernemingsplannen bedoeld in � 2, eerste lid, 3�, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, � 7, indien aan volgende voorwaarden is voldaan :
```

### employment-contracts-act-1978 p-f63bd577f538984da202973d (cited by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef)

```text
1� de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;
2� de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming.
De Commissie bedoeld in � 3, kan voor de ondernemingsplannen bedoeld in � 2, eerste lid, 2� en 3�, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, � 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden.
Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>
(2)<KB 2015-12-13/01, art. 1, 081; Inwerkingtreding : 01-01-2016>
(3)<W 2016-05-16/01, art. 28, 082; Inwerkingtreding : 02-06-2016>
(4)<W 2020-03-06/04, art. 25, 096; Inwerkingtreding : 01-05-2020>
(5)<W 2023-11-05/04, art. 15, 113; Inwerkingtreding : 03-12-2023>
Afdeling 2. - [1 Regeling van volledige schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 18, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-b626b711710a1c2f2d0d2670 (context by lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef)

```text
Art. 77/2. [1 De werkgever waarvan de onderneming voldoet aan ��n van de voorwaarden bedoeld in artikel 77/1, � 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 19, 071; Inwerkingtreding : 01-01-2012>
```

### fire-safety-royal-decree-1994 p-69606f0b265720f085b50f59 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002)

```text
4. Evacuatiewegen en trappenhuizen
4.1. De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van de evacuatiewegen en trappenhuizen, worden vermeld in tabel III.
TABEL III : EISEN VAN REACTIE BIJ BRAND IN EVACUATIEWEGEN EN TRAPPENHUIZEN
H.G./B.E. M.G./B.M. L.G./B.B.
type/type 1 2 en/et 3 2 3 2 3
Hor. Vert. Hor. Vert. Hor. Vert.
Verticale wanden
Parois verticales A2-s1, d1 B-s1, d2 B-s1, d2 C-s2, d2 B-s2, d2 C-s2, d2 B-s1, d2 D-s3, d2 C-s3, d2
Plafonds en verlaagde plafonds
Plafonds et faux plafonds A2-s1, d0 B-s1, d0 B-s1, d0 C-s2, d0 B-s2, d0 C-s2, d0 B-s1, d0 D-s3, d0 C-s3, d0
Vloeren/Sols A2Fl-s1 BFl-s1 BFl-s1 CFl-s1 BFl-s1 CFl-s1 BFl-s1 DFl-s2 CFl-s2
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
Hor. horizontale evacuatiewegen met uitzondering van die op het gelijkvloers
Vert. de traphuizen (met inbegrip van de sassen, de overlopen en de trappen zelf) en het horizontale deel van de evacuatieweg op het gelijkvloers vanaf de trapzalen tot buiten het gebouw B.E. bâtiments élevés B.M. bâtiments moyens B.B. bâtiments bas
Hor. les chemins d'évacuation qui ne sont pas au niveau d'évacuation
Vert. cages d'escalier, (y compris les sas, les paliers et les escaliers) et le chemin d'évacuation au niveau d'évacuation, à partir des cages d'escalier jusqu'à l'extérieurdu bâtiment.
4.2. Tabel IV vermeldt de vereisten inzake reactie bij brand die van toepassing zijn op de producten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van de evacuatiewegen en trappenhuizen, wanneer het gebouw uitgerust is met een automatische branddetectie van het type totale bewaking die automatisch een aanduiding van de brandmelding en de plaats ervan geeft en waarvan de detectoren aangepast zijn aan de aanwezige risico's.
TABEL IV : EISEN VAN REACTIE BIJ BRAND IN EVACUATIEWEGEN EN TRAPPENHUIZEN, MET BRANDDETECTIE
```

### fire-safety-royal-decree-1994 p-e9ccac870a2f02cfa3aa0b3b (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002)

```text
H.G./B.E. M.G./B.M.
type/type 1 2 en/et 3 2 3 2
Hor. Vert. Hor. Vert. Hor. Vert.
Verticale wanden
Parois verticales B-s1, d2 B-s1, d2 C-s1, d2 C-s2, d2 C-s2, d2 D-s2, d2 C-s1, d2 D-s3, d2 D-s3, d2
Plafonds en verlaagde plafonds
Plafonds et faux plafonds B-s1, d0 B-s1, d0 C-s1, d0 C-s2, d0 C-s2, d0 D-s2, d0 C-s1, d0 D-s3, d0 D-s3, d0
Vloeren/Sols BFl-s1 BFl-s1 CFl-s1 CFl-s1 CFl-s1 DFl-s1 CFl-s1 DFl-s2 DFl-s2
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
Hor. horizontal vluchtwegen met uitzondering van die op het gelijkvloers
Vert. verticale vluchtwegen (d.w.z. : de trapzalen met inbegrip van de sassen, de overlopen en de trappen zelf) en het horizontale deel van de evacuatieweg op het gelijkvloers vanaf de trapzalen tot buiten het gebouw B.E. bâtiments élevés B.M. bâtiments moyens B.B. bâtiments bas
Hor. Les chemins d`évacuation qui ne sont pas situés au niveau d`évacuation
Vert. les cages d`escalier, (c à d : les sas, les paliers et les escaliers) et le chemin d`évacuation au niveau d`évacuation, à partir des cages d`escalier jusqu`à l`extérieur du bâtiment.
4.3 In de evacuatiewegen vertonen de blootgestelde oppervlakken boven de verlaagde plafonds klasse B-s1, d0. Deze vereiste is echter niet van toepassing wanneer deze ruimtes tussen het plafond en het verlaagd plafond onderbroken zijn door verticale scheidingen E30 zodanig dat ze volumes vormen waarvan de horizontale projectie kan ingeschreven worden in een vierkant van maximum 10 m zijde.
5. Vereisten met betrekking tot kleine oppervlakken
Een maximum van 10 % van de zichtbare oppervlakte van elke verticale wand, elk plafond of elke vloer is niet onderworpen aan de vereisten van tabellen I, II, III en IV voor deze verticale wand, plafond en vloer.
6. [2 GEVELS
6.1 Gevels van het gebouw
```

### fire-safety-royal-decree-1994 p-0d947975155735b1b0def7a2 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002)

```text
6.1.1 De vereisten inzake brandreactie die van toepassing zijn op de producten die worden gebruikt voor de bekleding van gevels worden vermeld in tabel V.
TABEL V: GEVELS
type H.G. M.G. L.G.
1 2 en 3
Type van onderdelen van de gevel (5) Condities
Buitenbekleding (6) in uiteindelijke toepassings-voorwaarden (1) A2-s3, d0 B-s3, d1 C-s3, d1 D-s3, d1
Wezenlijke onderdelen (3) Alle, met uitzondering van de buitenbekleding en de stijlen van de draag-structuur van de gevel Afzonderlijk beoordeeld (2)
Niet-volledig beschermd ten opzichte van de brand (4) A2-s3, d0 A2-s3, d0
OF
E indien type-oplossingen(7) E
Stijlen van de draagstructuur van de gevel Afzonderlijk beoordeeld (2)
Niet-volledig beschermd ten opzichte van de brand (4) A1 A1
OF
Hout /
Alle, met uitzondering van de buitenbekleding Afzonderlijk beoordeeld (2)
Volledig beschermd ten opzichte van de brand (4) E indien type-oplossing(8) E /
Niet-wezenlijke onderdelen (3) - / / /
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen /geen eisen
```

### fire-safety-royal-decree-1994 p-a1371e72711b3bb31589b2f5 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002)

```text
<KB 1996-12-18/31, art. 6; Inwerkingtreding : 31-12-1996, zie B.St. 31-12-1996, Ed. 2, p. 32400>
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 65 - 101>
<KB 2003-04-04/58, art. 13, 14, 15 en 16, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24032-24035>
<KB 2003-04-04/58, art. 17, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24035>
<KB 2012-07-12/38, art. 21, 008; Inwerkingtreding : 01-12-2012; B.S. 21-09-2012, p. 58483>
<KB 2016-12-07/20, art. 64-65, 009; Inwerkingtreding : 01-04-2017>
Art. N4/1.[1 Bijlage 4/1. Hoge gebouwen.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52275)
----------
(1)<KB 2022-05-20/16, art. 23, 010; Inwerkingtreding : 01-07-2022>
Art. N5.Bijlage 5. Reactie bij brand van de materialen. (Bijlage niet opgenomen wegens technische redenen, zie B.St. 26-04-1995, Bijvoegsel, folio 121 - 127).
Gewijzigd bij :
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 103 - 110>
<KB 2003-04-04/58, art. 18 en 19, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24036>
<KB 2016-12-07/20, art. 90, 009; Inwerkingtreding : 01-04-2017>
Art. N5/1. Bijlage 5/1. Reactie bij brand.
<Ingevoegd bij KB 2012-07-12/38, art. 23, 008; Inwerkingtreding : 01-12-2012>
GEDRAG BIJ EEN BRAND VANAF DE BUITENZIJDE
0. [1 0 PLATEN [De platen zijn opgenomen bij de betreffende tekst]
Plaat 5.1 - Typeoplossingen voor de middelhoge gebouwen - Typeoplossing voor gevel met doorlopende luchtspouw
```

### fire-safety-royal-decree-1994 p-6db266901b33ad7e4380dbc3 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002)

```text
Plaat 5.2 - Typeoplossingen voor de middelhoge gebouwen - Typeoplossing 2 voor gevel zonder doorlopende luchtspouw
Plaat 5.3 - Typeoplossing voor de hoge gebouwen
Plaat 5.4 - Gebouwen met meerdere delen van verschillende hoogten]1
1. Voorwerp
De vereisten inzake de reactie bij brand en het gedrag bij een brand vanaf de buitenzijde die vermeld zijn in deze bijlage, zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
2. Indeling van de gebouwen in functie van het risico verbonden aan de bezetting
De gebouwen worden onderverdeeld in klassen, in functie van het afnemend risico verbonden met het type bezetting :
type 1 : niet zelfredzame bezetters;
type 2 : zelfredzame en slapende bezetters;
type 3 : zelfredzame en wakende bezetters.
Wanneer een gebouw bestaat uit verschillende compartimenten, kan de bezetting of het overeenstemmende type voor elk compartiment afzonderlijk bepaald worden; de desbetreffende voorschriften worden slechts toegepast op het betrokken compartiment.
Op de gemeenschappelijke trappenhuizen en evacuatiewegen worden de voorschriften horende bij het zwaarste risico verbonden met de bezetting toegepast.
De bouwheer of de uitbater bepaalt de typebezetting van het gebouw en/of compartiment en deelt dit mee aan de vergunningverlenende of de controlerende overheid respectievelijk op het moment van de vergunningsaanvraag of op het moment van de controle.
Bij gebrek aan deze informatie wordt het gebouw ingedeeld in de klasse " type 1 ".
3. Lokalen
De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van lokalen met een verhoogd brandrisico omwille van hun gebruik, worden vermeld in tabel I.
TABEL I : RUIMTEN MET VERHOOGD BRANDRISICO INGEVOLGE GEBRUIK
H.G./B.E. M.G./B.M. L.G./B.B.
Technische ruimten, [1 parkings]1, machinekamers, technische schachten [1 , schachten van de liften of goederenliften]1 Locaux techniques, parkings, salles des machines, gaines techniques Verticale wanden
Parois verticales A2-s3, d2 A2-s3, d2 A2-s3, d2
```

### fire-safety-royal-decree-1994 p-89afcca1f93051bc633dba18 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002)

```text
Plafonds en verlaagde plafonds
Plafonds et faux-plafonds A2-s3, d0** A2-s3, d0** A2-s3, d0**
Vloeren
Sols A2Fl-s2 [1 BFL-s2* * **]1 A2Fl-s2[1 BFL-s2* * **]1 A2Fl-s2[1 BFL-s2* * **]1
Thermische isolatie van de leidingen*
Isolation thermique des conduits* CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * *
Liftkooien
Cabines d'ascenseur Verticale wanden Parois verticales C-s2, d2 C-s2, d2 E-d2
Plafonds/Plafonds C-s2, d2 C-s2, d2 E-d2
Vloeren/Sols CFl-s2 CFl-s2 EFl
Keukens/Cuisines Verticale wanden Parois verticales
Plafonds/Plafonds
Vloeren/Sols A2-s3, d2
A2-s3, d0
BFl-s2 A2-s3, d2
A2-s3, d0
BFl-s2 A2-s3, d2
```

### fire-safety-royal-decree-1994 p-32ffb3bb10f01e10b0cbb776 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002)

```text
<KB 2012-07-12/38, art. 17, 008; Inwerkingtreding : 01-12-2012; B.S. 21-09-2012, p. 58483>
<KB 2016-12-07/20, art. 17-18, 009; Inwerkingtreding : 01-04-2017>
Art. N2/1.[1 Bijlage 2/1. Lage gebouwen.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52275)
----------
(1)<KB 2022-05-20/16, art. 21, 010; Inwerkingtreding : 01-07-2022>
Art. N3.Bijlage 3. Middelhoge gebouwen. (Bijlage niet opgenomen wegens technische redenen, zie B.St. 26-04-1995, Bijvoegsel, folio 37 - 75).
Gewijzigd bij :
<KB 1996-12-18/31, art. 5; Inwerkingtreding : 31-12-1996, zie B.St. 31-12-1996, Ed. 2, p. 32400>
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 35 - 64>
<KB 2003-04-04/58, art. 8, 9, 10, 11 en 12, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24029-24032>
<KB 2003-04-04/58, art. 17, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24035>
<KB 2012-07-12/38, art. 19, 008; Inwerkingtreding : 01-12-2012; B.S. 21-09-2012, p. 58483>
<KB 2016-12-07/20, art. 39-40, 009; Inwerkingtreding : 01-04-2017>
Art. N3/1.[1 Bijlage 3/1. Middelhoge gebouwen.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52275)
----------
(1)<KB 2022-05-20/16, art. 22, 010; Inwerkingtreding : 01-07-2022>
Art. N4.Bijlage 4. Hoge gebouwen. (Bijlage niet opgenomen wegens technische redenen, zie B.St. 26-04-1995, Bijvoegsel, folio 77 - 119).
Gewijzigd bij :
```

