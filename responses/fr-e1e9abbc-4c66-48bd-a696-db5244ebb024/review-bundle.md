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
  "seconds": 9.7,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 }
]
```

## lk-06db70dd-0142-40bb-afba-ecd3eabc3f21

- inputSha256: `01570a4455b9c7c71bebb1b6ac6c5bef25b962d684f44414020335fca76db61c`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-b20ddfa76729baac29d8b7df (context), economic-law-code-2013/p-dd329d209ce47abc3168075b (cited), economic-law-code-2013/p-ba3fe9634502f75f91ab8344 (cited), economic-law-code-2013/p-079af55e27f611c7eedc1011 (context), economic-law-code-2013/p-a2558c21d2d67dfdad41813b (cited), economic-law-code-2013/p-6a477824d9305f5fd7385fb1 (context), economic-law-code-2013/p-19a2c80065603be6ebfb10e5 (context), economic-law-code-2013/p-a30738163014614f6839f9d0 (cited), economic-law-code-2013/p-badc45cbcb7b8c73777959cb (context), economic-law-code-2013/p-a783c52c4ac285f4112a67b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06db70dd-0142-40bb-afba-ecd3eabc3f21","kind":"obligation","title":"Producers and distributors must, on request and within the scope of their activities, cooperate with the competent authorities in the actions taken to avoid the risks of products they supply or have supplied (Code of Economic Law art. IX.8 § 5)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de persoon die beroepshalve betrokken is bij de verhandelingsketen of de dienstverlening en wiens activiteit geen invloed heeft op de veiligheidskenmerken van de producten;"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"De producenten en distributeurs verlenen de bevoegde autoriteiten desgevraagd, en binnen het bestek van hun activiteiten, samenwerking"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"bij de acties die ondernomen zijn om de risico's, verbonden aan producten die zij leveren of geleverd hebben, te vermijden."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-a30738163014614f6839f9d0","quote":"is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"<Ingevoegd bij W 2014-04-02/21, art. 2, 014; Inwerkingtreding : 31-05-2014>"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>"}],"actor":{"text":"Producers within Book IX, which include the service provider established in a Member State and the employer that makes products for use at its own workplace, and distributors.","evidenceIds":["e1","e2","e3"]},"action":{"text":"On request, and within the scope of their activities, cooperate with the competent authorities in the actions undertaken to avoid the risks connected with products they supply or have supplied.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).","evidenceIds":["e6"]}],"timing":[{"text":"Triggered by a request of the competent authorities; no deadline is set in the text.","evidenceIds":["e4"]}],"limitations":["Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 5). Which authorities are competent was not researched.","For products within Regulation (EU) 2023/988 (consumer products, from 13 December 2024) the Regulation's own operator duties apply as directly applicable EU law; how they combine with this Book IX duty for the same product was not researched, and whether Book IX was amended to align was not verified (the archived Code still cites Directive 2001/95/EC). Services and products made available only to workers fall outside the Regulation's product definition, so this Book IX rule is the one to read for them; that reading is not certified.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-09ca9762-712a-4efc-8b99-92effc3af163, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-09ca9762-712a-4efc-8b99-92effc3af163","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.10, Art. IX.8, Art. IX.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-080081fe-ee96-480e-831f-e59fa3bcdfb8

- inputSha256: `1ab9d626cfa148a251dac46e00de201e1e71aa4bf09cef99ce1e51a49171f9fb`
- dependencyDigests: `{}`
- passages: civil-code-book-8-evidence-2019/p-dc9f4e31f30b4eb1fe67ace0 (context), civil-code-book-8-evidence-2019/p-8853b977b123015a6b882a96 (cited), civil-code-book-8-evidence-2019/p-e660da28dda12ef184669002 (context), civil-code-book-8-evidence-2019/p-03bb769e7e8e017a42b50c74 (context), civil-code-book-8-evidence-2019/p-cba0ef3347d569e175c31ff0 (cited), civil-code-book-8-evidence-2019/p-d03cf6d4da045900a87c2d27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-080081fe-ee96-480e-831f-e59fa3bcdfb8","kind":"exception","title":"Civil Code Book 8 art. 8.20: the multiple-originals requirement for bilateral private deeds is met for electronic contracts when each party can have or access a written copy","jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8853b977b123015a6b882a96","quote":"De onderhandse akte die een wederkerig contract vaststelt, levert slechts een bewijs op indien zij opgemaakt is in zoveel originelen als er partijen zijn die een onderscheiden belang hebben."},{"id":"e2","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8853b977b123015a6b882a96","quote":"In elk origineel moet vermeld worden hoeveel originelen zijn opgemaakt."},{"id":"e3","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8853b977b123015a6b882a96","quote":"De vereiste van meervoudige originelen wordt geacht vervuld te zijn voor de contracten in elektronische vorm wanneer het geschrift is opgemaakt overeenkomstig artikel 8.1, 1"},{"id":"e4","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8853b977b123015a6b882a96","quote":"iedere partij de mogelijkheid biedt over een schriftelijk exemplaar te beschikken of toegang ertoe te hebben."},{"id":"e5","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8853b977b123015a6b882a96","quote":"Hij die het contract, zelfs gedeeltelijk, heeft uitgevoerd, kan het ontbreken van een voldoende aantal originelen of van de vermelding van het aantal ervan niet inroepen."},{"id":"e6","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-8853b977b123015a6b882a96","quote":"De regels opgelegd in de eerste twee leden zijn niet van toepassing op contracten afgesloten via briefwisseling, hetzij verstuurd via de post, hetzij elektronisch."},{"id":"e7","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-cba0ef3347d569e175c31ff0","quote":"Inwerkingtreding : 1 november 2020"}],"actor":{"text":"Parties to a bilateral contract recorded in a private deed, including contracts concluded electronically.","evidenceIds":["e1","e3"]},"action":{"text":"A private deed recording a bilateral contract proves it only if made in as many originals as there are parties with a distinct interest, each stating the number of originals; for electronic contracts this is deemed met if the writing satisfies art. 8.1, 1° and the process lets every party have or access a written copy.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"A party who has performed the contract, even partly, cannot invoke a missing original or missing statement of their number.","evidenceIds":["e5"]},{"text":"The requirement does not apply to contracts concluded by correspondence, by post or electronically.","evidenceIds":["e6"]}],"limitations":["Research package rq-0bafa4566b03525f124c5518b7d4f375.","Civil Code Book 8 (Act of 13 April 2019), in force 1 November 2020 according to the archived Justel header; the archived consolidation is updated to 29 March 2024. Later amendments, if any, were not checked.","For Flie: if a customer or worker signs a document in the app, giving each party access to a copy that keeps its integrity is what makes the electronic version meet this rule; whether the app’s current exports or links meet art. 8.1, 1° was not assessed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 8.20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78

- inputSha256: `4c78aec8383061538cd90b96b3bfdb4092514a1de64d29eda12ad206450ca626`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-079af55e27f611c7eedc1011 (context), economic-law-code-2013/p-a2558c21d2d67dfdad41813b (cited), economic-law-code-2013/p-6a477824d9305f5fd7385fb1 (context), economic-law-code-2013/p-b20ddfa76729baac29d8b7df (context), economic-law-code-2013/p-dd329d209ce47abc3168075b (cited), economic-law-code-2013/p-ba3fe9634502f75f91ab8344 (cited), economic-law-code-2013/p-a783c52c4ac285f4112a67b8 (context), economic-law-code-2013/p-19a2c80065603be6ebfb10e5 (context), economic-law-code-2013/p-a30738163014614f6839f9d0 (cited), economic-law-code-2013/p-badc45cbcb7b8c73777959cb (context), economic-law-code-2013/p-83e6f67cf698ce091ba9b334 (context), economic-law-code-2013/p-34d7f0a582cf2cb66a75a2a7 (cited), economic-law-code-2013/p-ebb9ac75f4a77939171e3da0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78","kind":"obligation","title":"Producers, including service providers, and distributors must immediately notify the Central Contact Point for products when they know, or professionally should know, that a product or service they placed on the market carries risks for the user incompatible with the general safety obligation or breaches a decree under art. IX.4 §§ 1 and 3 or IX.5 §§ 1 and 2, giving at least identification, a full risk description, tracing information and the steps taken (Code of Economic Law art. IX.8 § 4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"De producenten en distributeurs stellen het Centraal Meldpunt voor producten onmiddellijk in kennis wanneer zij weten, of op grond van de hun ter beschikking staande gegevens beroepshalve behoren te weten, dat een product of dienst, door hen op de markt gebracht, voor de gebruiker risico's met zich brengt die onverenigbaar zijn met de algemene veiligheidsverplichting"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"De producenten en distributeurs stellen het Centraal Meldpunt voor producten onmiddellijk in kennis"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"of niet in overeenstemming is met een besluit genomen ter uitvoering van artikel IX.4"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"naar gelang het geval de consument, de werkgever of de werknemer;"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a30738163014614f6839f9d0","quote":"is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"een volledige beschrijving van het aan de betrokken producten verbonden risico;"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"alle beschikbare informatie aan de hand waarvan het product kan worden getraceerd;"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"een beschrijving van de ondernomen stappen om risico's voor de gebruikers te voorkomen."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"De Koning kan de inhoud en de vorm van het aangifteformulier vaststellen."},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-34d7f0a582cf2cb66a75a2a7","quote":"optreden als Belgisch contactpunt voor de Europese uitwisselingssystemen in verband met de veiligheid van producten;"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-34d7f0a582cf2cb66a75a2a7","quote":"Binnen de Federale Overheidsdienst Economie"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-34d7f0a582cf2cb66a75a2a7","quote":"optreden als het contactpunt waar producenten en distributeurs een ernstig ongeval ten gevolge van het gebruik van het door hen geleverde of ter beschikking gestelde product of geleverde dienst melden"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"<Ingevoegd bij W 2014-04-02/21, art. 2, 014; Inwerkingtreding : 31-05-2014>"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>"}],"actor":{"text":"Producers within Book IX, which include the service provider established in a Member State and the employer that makes products for use at its own workplace, and distributors.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Immediately notify the Central Contact Point for products when they know, or on the basis of the information in their possession professionally ought to know, that a product or service they placed on the market carries risks for the user that are incompatible with the general safety obligation, or does not comply with a decree taken under art. IX.4 §§ 1 and 3 or art. IX.5 §§ 1 and 2.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Products include any tangible good an employer puts into use or makes available to a worker for the worker's work; users are, as the case may be, the consumer, the employer or the worker.","evidenceIds":["e6","e7"]},{"text":"Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).","evidenceIds":["e8"]},{"text":"The Central Contact Point for products is set up within the FPS Economy and acts, among other tasks, as the Belgian contact point for the European exchange systems on product safety and as the point where producers and distributors report a serious accident (art. IX.12); that accident-reporting task is not analysed in this record.","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"Immediately (onmiddellijk) on actual or constructive knowledge.","evidenceIds":["e4"]}],"quantities":[{"text":"Minimum content: data to identify the product or batch exactly, a full description of the risk, all available tracing information and a description of the steps taken to prevent risks to users; the King may set the content and form of the notification form.","evidenceIds":["e9","e10","e11","e12"]}],"limitations":["Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 4). Definitions from art. I.10 (p-dd329d209ce47abc3168075b, p-ba3fe9634502f75f91ab8344) and the scope rule from art. IX.1. The identification item (§ 4, 1°) is not quoted because the extracted text has an encoding error.","For consumer products within Regulation (EU) 2023/988 the Regulation sets its own notification channel (the Safety Business Gateway to market surveillance authorities, arts. 9(8), 12(4) and 20; see the separate GPSR records split from the same original). The archived Code still names the Central Contact Point and cites Directive 2001/95/EC; whether Book IX was amended to align, and how the two channels combine for one product, was not verified. Services and products made available only to workers fall outside the Regulation, so this rule is the one to read for them; that reading is not certified.","Workplace safety of work equipment is mainly governed by the Act of 4 August 1996 on well-being at work and the Codex; their relation to Book IX was not researched.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).","For Flie: a safety incident or near-miss record could prompt the office to consider this notification; Flie must not send it or claim it was made without confirmation from the authority.","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-09ca9762-712a-4efc-8b99-92effc3af163, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-09ca9762-712a-4efc-8b99-92effc3af163","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.10, Art. IX.8, Art. IX.1, Art. IX.12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-11c5a720-00db-43e6-809b-2615f23efd51

- inputSha256: `27935e7bf3ffc9a20c4bd6fe9cab06dfdf2c44921e16547216c9cd78af62f23a`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-250c649edf420f4daded9f39 (context), economic-law-code-2013/p-b63bf30eba300bbbeb0e80ed (cited), economic-law-code-2013/p-85724492a5e3d68c6c013407 (cited), economic-law-code-2013/p-20d2b5d2db5167c80425bfb6 (context), economic-law-code-2013/p-27598813d5bf32fcd71fcd68 (context), economic-law-code-2013/p-098d024696723d298aad7a76 (cited), economic-law-code-2013/p-27ceb1588b732a9e8f9eae5e (cited), economic-law-code-2013/p-1efe7094e9cea2b38e9d4ca1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11c5a720-00db-43e6-809b-2615f23efd51","kind":"obligation","title":"Code of Economic Law art. III.82: self-employed natural persons, Belgian legal persons and other listed enterprises must keep accounts suited to the nature and size of their business","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"De volgende ondernemingen zijn boekhoudplichtig :"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"die in Belgi"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"zelfstandig een beroepsactiviteit uitoefent;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"iedere onderneming met in Belgi"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"Elke boekhoudplichtige onderneming voert een voor de aard en de omvang van haar bedrijf passende boekhouding en neemt de bijzondere wetsvoorschriften betreffende dat bedrijf in acht."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"de natuurlijke personen waarvan de zelfstandige beroepsactiviteit bestaat uit het uitoefenen van"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-85724492a5e3d68c6c013407","quote":"De boekhouding van boekhoudplichtige ondernemingen omvat al hun verrichtingen, bezittingen, en rechten van welke aard ook, en hun vorderingen, schulden en verplichtingen van welke aard ook."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"iedere onderneming naar Belgisch recht in de zin van artikel I.1. eerste lid, b) en c);"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"de openbare instellingen naar Belgisch recht die een statutaire opdracht vervullen van"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(b) iedere rechtspersoon;"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(c) iedere andere organisatie zonder rechtspersoonlijkheid."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"Niettegenstaande het voorgaande zijn geen ondernemingen, behoudens voor zover anders bepaald in de hierna volgende boeken of andere wettelijke bepalingen die in dergelijke toepassing voorzien :"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-b63bf30eba300bbbeb0e80ed","quote":"<W 2018-04-15/14, art. 79, 059; Inwerkingtreding : 01-11-2018>"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-85724492a5e3d68c6c013407","quote":"<W 2018-04-15/14, art. 80, 059; Inwerkingtreding : 01-11-2018>"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"<W 2018-04-15/14, art. 35, 059; Inwerkingtreding : 01-05-2018>"}],"actor":{"text":"Enterprises with an accounting obligation: every self-employed natural person carrying on a professional activity in Belgium; every enterprise under Belgian law within art. I.1, first paragraph, 1°, b) and c) (legal persons and organisations without legal personality), which, unless a provision says otherwise, does not include the organisations that art. I.1, 1°, second subparagraph, excludes from 'enterprise' (such as non-distributing organisations without legal personality and public-law legal persons that offer no goods or services on a market); enterprises with Belgian branches; and listed public and other institutions.","evidenceIds":["e1","e2","e3","e4","e8","e9","e10","e11","e12"]},"action":{"text":"Keeps accounts appropriate to the nature and size of its business, covering all its transactions, assets, rights, claims, debts and obligations, and complies with special legal rules for its business.","evidenceIds":["e5","e7"]},"exceptions":[{"text":"Not subject: natural persons whose self-employed activity consists only of directorships, certain agricultural enterprises, associations under equivalent special rules, political parties, certain income earners under art. 90, 1°bis Income Tax Code, and autonomous federal administrative services.","evidenceIds":["e6"]}],"limitations":["Research package rq-30571bc3e8fddd56a955b8139a6aa80a (arts. III.82 and III.83). Extraction replaced the ë in “België” by a replacement character; quotes are split around it.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","Simplified accounting for small enterprises (art. III.85) and the royal decrees on minimum chart of accounts were not analysed.","For Flie: Flie is not an accounting system; exports it produces (payroll, mileage, work-order and invoice-preparation data) may become supporting documents for the company’s accounts.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: after review run-lr5-opus-p102-a, the actor now follows art. III.82's reference to art. I.1, first paragraph, 1°, b) and c), with the art. I.1 exclusions; whether Book III provides otherwise for any excluded organisation was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e13","e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. III.82, Art. III.83, Art. I.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-18ceea55-a37d-41aa-bd73-e99e0ca8790d

- inputSha256: `b82ca825c8bde9eecf7aa0d2d3974163bc2a3998e5e5688e2c1031783537835a`
- dependencyDigests: `{}`
- passages: civil-code-book-8-evidence-2019/p-61c17408840e34f83fe33673 (context), civil-code-book-8-evidence-2019/p-498a3c8deb1d6748282b93af (cited), civil-code-book-8-evidence-2019/p-73c2c6d0caa0e7423431d2df (context), civil-code-book-8-evidence-2019/p-03bb769e7e8e017a42b50c74 (context), civil-code-book-8-evidence-2019/p-cba0ef3347d569e175c31ff0 (cited), civil-code-book-8-evidence-2019/p-d03cf6d4da045900a87c2d27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18ceea55-a37d-41aa-bd73-e99e0ca8790d","kind":"definition","title":"Civil Code Book 8 art. 8.11 § 4: an invoice accepted, or not contested within a reasonable time, by an enterprise proves the legal act against it; the silence of a person who is not an enterprise is not acceptance unless it is a circumstantial silence","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"Behoudens tegenbewijs, levert een door een onderneming aanvaarde of niet binnen een redelijke termijn betwiste factuur tegen deze onderneming bewijs op van de aangevoerde rechtshandeling."},{"id":"e2","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"Het gebrek aan betwisting van een factuur door een persoon die geen onderneming is, kan niet worden beschouwd als een aanvaarding van die factuur, behalve wanneer deze afwezigheid van betwisting een omstandig stilzwijgen uitmaakt."},{"id":"e3","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"De uitdrukkelijke of stilzwijgende aanvaarding van een factuur door een persoon die geen onderneming is, maakt een feitelijk vermoeden uit."},{"id":"e4","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"Iedere overeenkomst die afwijkt van de regels in dit lid en afgesloten is voor het ontstaan van het geschil, is nietig."},{"id":"e5","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-cba0ef3347d569e175c31ff0","quote":"Inwerkingtreding : 1 november 2020"}],"actor":{"text":"An enterprise that receives an invoice; and, separately, a person who is not an enterprise (such as a consumer) receiving one.","evidenceIds":["e1","e2"]},"action":{"text":"An invoice accepted by an enterprise, or not contested by it within a reasonable time, proves the invoiced legal act against that enterprise, unless proven otherwise.","evidenceIds":["e1"]},"conditions":[{"text":"The invoice is accepted or not contested within a reasonable time; the provision does not fix that time.","evidenceIds":["e1"]}],"exceptions":[{"text":"For a non-enterprise, failure to contest is not acceptance unless it is a circumstantial silence; its express or tacit acceptance is only a factual presumption; agreements made before the dispute that derogate from these consumer rules are void.","evidenceIds":["e2","e3","e4"]}],"limitations":["Research package rq-0bafa4566b03525f124c5518b7d4f375.","Civil Code Book 8 (Act of 13 April 2019), in force 1 November 2020 according to the archived Justel header; the archived consolidation is updated to 29 March 2024. Later amendment: see the LR5 improvement line; other later amendments were not checked.","What counts as a reasonable time to contest is not defined and is left to the judge.","For Flie, this supports keeping the date an invoice was sent and any contest received; it does not justify treating a consumer’s silence as acceptance.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: The Act of 22 July 2026 (civil-code-book-7-act-2026) art. 10 (p-a43a88d6504c57cf2c883aae) deletes from art. 8.11, § 1, first paragraph the words 'zoals omschreven in artikel I.1, eerste lid, van het Wetboek economisch recht', and art. 4 (p-43f07fcde6a29a10b138c42c) inserts Civil Code art. 1.13, under which onderneming means any person within the meaning of Code of Economic Law art. I.8, 39° (economic-law-code-2013, p-225c6129bd1ec0e7c707cc0c: any natural or legal person that durably pursues an economic goal, and its associations). Both take effect on 1 September 2027 (art. 50, p-a1b1b703e0b194d9db44abbe: first day of the twelfth month after publication; published 23 September 2026, Justel header p-da7fd04b0ab41bd3c847781a). § 4 itself is not amended, but from that date who counts as an enterprise (and as a person who is not an enterprise) under § 4 follows the new definition. The archived Book 8 consolidation (updated to 29 March 2024) does not yet show this change.","LR5 improvement 2026-12-11 (second round): title and actor now follow § 4, second paragraph, which speaks of 'een persoon die geen onderneming is' (wider than a consumer) and keeps the 'omstandig stilzwijgen' exception already stated under exceptions; the rule itself is unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 8.11."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2

- inputSha256: `0e7fb6a778ef68c0c58a8bc6687b2521061a8515294a9753662315c52f50fa98`
- dependencyDigests: `{}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-081a4372b3bb2dd5305f326c (context), civil-code-book-6-extracontractual-liability-2024/p-5ed3ac0901401908de8200c2 (cited), civil-code-book-6-extracontractual-liability-2024/p-7acc945cb623d1d13123b6e6 (context), civil-code-1804-limitation-part/p-120d20bd69fec184cb5bbd9b (context), civil-code-1804-limitation-part/p-0a9379ce44dc4480fb0560b3 (cited), civil-code-1804-limitation-part/p-5a40f213e4725ed835df6c0e (context), civil-code-book-6-extracontractual-liability-2024/p-6b217f247c9efd8befe8ca49 (context), civil-code-book-6-extracontractual-liability-2024/p-51b8e7c0c9bc2c9c0d3f0e6a (cited), civil-code-book-6-extracontractual-liability-2024/p-8fe27332304e4529be7f7d94 (context), civil-code-book-6-extracontractual-liability-2024/p-71a8a7aef831473e18fa9c96 (context), civil-code-book-6-extracontractual-liability-2024/p-256d14015834de5090430f52 (cited), civil-code-book-6-extracontractual-liability-2024/p-eb71f9c62f562492e056cd2c (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (cited), civil-code-book-6-extracontractual-liability-2024/p-53ad92b1a8315d5f54608528 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (cited), civil-code-book-6-extracontractual-liability-2024/p-2521a46bc226c54c9b78d9c5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2","kind":"deadline","title":"Product liability, three-year limitation (Civil Code art. 6.52 § 2, from 1 January 2025): an action under the product liability section is time-barred three years after the day the injured party should reasonably have known of the damage, the defect and the identity of the producer; the old Civil Code rules on suspension and interruption apply","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5ed3ac0901401908de8200c2","quote":"Onverminderd artikel 2277ter van het oud Burgerlijk Wetboek, verjaart de rechtsvordering ingesteld op grond van deze afdeling door verloop van drie jaar, te rekenen van de dag waarop de benadeelde redelijkerwijs kennis had moeten hebben van de schade, het gebrek en de identiteit van de producent."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5ed3ac0901401908de8200c2","quote":"De bepalingen van het oud Burgerlijk Wetboek betreffende schorsing en stuiting van de verjaring zijn op die rechtsvorderingen van toepassing."},{"id":"e3","sourceId":"civil-code-1804-limitation-part","passageId":"p-0a9379ce44dc4480fb0560b3","quote":"Rechtsvorderingen ingesteld door publieke overheden tot vergoeding van de kosten voor maatregelen tot voorkoming en tot het herstel van milieuschade verjaren door verloop van vijf jaar vanaf de dag waarop de maatregelen geheel zijn voltooid"},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-51b8e7c0c9bc2c9c0d3f0e6a","quote":"De producent is aansprakelijk voor de schade veroorzaakt door een gebrek in zijn product."},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-256d14015834de5090430f52","quote":"Deze afdeling is niet van toepassing op de vergoeding van schade gedekt door de wet van 22 juli 1985 betreffende de wettelijke aansprakelijkheid op het gebied van de kernenergie"},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-b2596cb3964db4383b81eb82","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Publicatie: 1 juli 2024"},{"id":"e8","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e9","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e11","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d81baa1f4204da378bbfefa8","quote":"De wet van 25 februari 1991 betreffende de aansprakelijkheid voor produkten met gebreken wordt opgeheven."},{"id":"e12","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e13","sourceId":"civil-code-1804-limitation-part","passageId":"p-0a9379ce44dc4480fb0560b3","quote":"<Ingevoegd bij W 2007-04-25/38, art. 216; Inwerkingtreding : 18-05-2007>"}],"actor":{"text":"An injured party bringing an action against a producer under the product liability section.","evidenceIds":["e1"]},"action":{"text":"Must bring the action within three years of the day it should reasonably have known of the damage, the defect and the identity of the producer; afterwards the action is time-barred.","evidenceIds":["e1"]},"conditions":[{"text":"The period runs only once the injured party should reasonably have known of all three: the damage, the defect and the producer's identity.","evidenceIds":["e1"]},{"text":"The old Civil Code rules on suspension and interruption of limitation apply to these actions.","evidenceIds":["e2"]}],"exceptions":[{"text":"The period applies without prejudice to art. 2277ter of the old Civil Code, the limitation of actions by public authorities for the costs of preventing and repairing environmental damage.","evidenceIds":["e1","e3"]},{"text":"Scope: the rule belongs to Book 6, chapter 7, section 1 'Liability for defective products' (arts. 6.41 to 6.55), under which the producer is liable for damage caused by a defect in its product (art. 6.41). The section does not apply to compensation for damage covered by the Act of 22 July 1985 on third-party liability in the field of nuclear energy and its implementing decrees (art. 6.55).","evidenceIds":["e4","e5"]}],"timing":[{"text":"In force since 1 January 2025: the Act of 7 February 2024 was published on 1 July 2024 and entered into force on the first day of the sixth month after publication (art. 45 and the Justel header). Book 6 applies to facts that may give rise to liability and that occurred after that date, not to the future effects of facts that occurred before it (art. 44); the Act repeals the Product Liability Act of 25 February 1991 (art. 43), which therefore remains the text for facts that occurred before 1 January 2025.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"limitations":["Research package rq-b57a03d0ad9718aba716879b5d681b83 (civil-code-book-6-extracontractual-liability-2024). Assigned passages p-081a4372b3bb2dd5305f326c, p-5ed3ac0901401908de8200c2, p-256d14015834de5090430f52; arts. 6.41, 6.53, 43, 44 and 45 read as context.","Source: Act of 7 February 2024 inserting Book 6 'Extra-contractual liability' into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation; the Justel page lists no amendment). Later amendments and force on 16 December 2026 were not verified beyond that page. The extraction shows the section sign and accented letters as replacement characters, so some quotes stop before them.","Art. 6.52 applies 'without prejudice to' art. 2277ter of the old Civil Code (e3; civil-code-1804-limitation-part, Justel consolidated text): that article sets a five-year limitation, counted from completion of the measures or identification of the liable person if later, and a thirty-year long-stop, for actions by public authorities to recover the costs of preventing and repairing environmental damage. How it interacts with the product-liability periods was not researched.","The ten-year lapse (art. 6.52 § 1) is a separate record and can end the right earlier. The old Civil Code suspension and interruption rules were not researched for this record.","Directive (EU) 2024/2853 (archived) applies to products placed on the market or put into service after 9 December 2026 (art. 2(1)) and binds the member states; no Belgian transposition amending these articles was found in the archive as of 16 December 2026 (see lk-7a38237a-2898-4f42-a740-cb3138384436). For such products the Directive keeps a three-year limitation period (see lk-00a2255d-7fa7-4f4f-ac8a-e429f1196e95).","The section leaves the injured party's rights under contractual or other extra-contractual liability law intact (art. 6.53, passage p-7acc945cb623d1d13123b6e6); those regimes have their own damage rules and periods, which this record does not cover. Who counts as producer, importer or supplier (arts. 6.43 and 6.44) is in lk-825ccc13-e4cc-4213-b8b3-0bef6dd20c2d and lk-88b6f381-cda3-4040-a58f-939095958a96; the producer's defences (art. 6.48) are in lk-6e893595-5fd0-4449-8d1d-e6bf716db696.","For Flie: no behaviour beyond keeping installation dates and product identities per work order, which may help the office answer such a question; Flie computes no compensation or periods.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-be18b731-4734-456b-b56a-167beb541261, which two blind Opus initial reviews (run-lr5-opus-w9-9d0e-a and -b, package lp-9d0eec0047f16c25bb02dd1c, 16 December 2026) found joined several independently amendable rules of arts. 6.51, 6.52 and 6.55; this record keeps the three-year limitation of art. 6.52 § 2 and adds its second paragraph on suspension and interruption, which was missing, and states what art. 2277ter covers. Each successor adds the section's scope (art. 6.41), the nuclear exclusion (art. 6.55), the transition of art. 44 and the repeal of the Act of 25 February 1991 (art. 43). Quotations re-checked against the archived text."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-be18b731-4734-456b-b56a-167beb541261","evidenceIds":["e1"],"note":"Atomic successor: art. 6.52 § 2 (three-year limitation, with suspension and interruption)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e12","e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.52, Art. 6.41, Art. 6.55, Art. 45, Art. 44, Art. 43, Art. 2277ter."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-467d1302-13b3-40a2-809a-61b16b5cea63

- inputSha256: `38bd7170b053ad823bccc6fc3081ffa3bee9aebd55575051191e8a6e1b80248b`
- dependencyDigests: `{}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-85177db561baa04e1858b5e6 (context), civil-code-book-6-extracontractual-liability-2024/p-d63b41ef1d9c9dbb31a1cc4c (cited), civil-code-book-6-extracontractual-liability-2024/p-14b82c705a9619f2b4d14511 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-467d1302-13b3-40a2-809a-61b16b5cea63","kind":"definition","title":"Contractual and extracontractual liability between contracting parties and auxiliaries (Civil Code art. 6.3): unless law or contract provides otherwise, extracontractual liability rules apply between contracting parties and between the injured party and the auxiliary (hulppersoon, for example a subcontractor or employee) of its co-contractor; but for damage caused by non-performance of a contractual obligation the co-contractor, and the auxiliary for the obligations it helps perform, may invoke the contract's defences, the special-contract legislation and the contract's special limitation rules, except for damage from harm to physical or psychological integrity or from an intentional fault","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d63b41ef1d9c9dbb31a1cc4c","quote":"Tenzij de wet of het contract anders bepaalt, zijn de wettelijke bepalingen inzake buitencontractuele aansprakelijkheid van toepassing tussen medecontractanten."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d63b41ef1d9c9dbb31a1cc4c","quote":"kan deze medecontractant de verweermiddelen inroepen die voortvloeien uit zijn contract met de benadeelde, uit de wetgeving inzake bijzondere contracten en uit de bijzondere verjaringsregels van toepassing op het contract."},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d63b41ef1d9c9dbb31a1cc4c","quote":"Dit is niet het geval bij vorderingen tot schadeloosstelling voor schade als gevolg van een aantasting van de fysieke of psychische integriteit of van een fout begaan met het opzet schade te veroorzaken."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d63b41ef1d9c9dbb31a1cc4c","quote":"Tenzij de wet of het contract anders bepaalt, zijn de wetsbepalingen inzake buitencontractuele aansprakelijkheid van toepassing tussen de benadeelde en de hulppersoon van zijn medecontractanten."},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d63b41ef1d9c9dbb31a1cc4c","quote":"kan deze laatste dezelfde verweermiddelen inroepen als zijn opdrachtgever op grond van paragraaf 1 kan inroepen met betrekking tot de verbintenissen aan de uitvoering waarvan de hulppersoon meewerkt."},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d63b41ef1d9c9dbb31a1cc4c","quote":"De hulppersoon kan eveneens de verweermiddelen inroepen die hij zelf in dit verband tegen zijn medecontractant kan inroepen op grond van paragraaf 1."},{"id":"e7","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"Contracting parties, an injured party and the auxiliaries of its co-contractor.","evidenceIds":["e1","e4"]},"action":{"text":"Extracontractual liability rules apply between contracting parties and between the injured party and its co-contractor's auxiliary, unless law or contract provides otherwise.","evidenceIds":["e1","e4"]},"conditions":[{"text":"When the claim is for damage caused by non-performance of a contractual obligation, the co-contractor may invoke the defences from its contract with the injured party, from special-contract legislation and from the special limitation rules applicable to the contract.","evidenceIds":["e2"]},{"text":"An auxiliary may invoke the same defences as its principal for the obligations it helps perform, and also the defences it can invoke against its own co-contractor.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Those contractual defences cannot be invoked against claims for damage from harm to physical or psychological integrity, or from a fault committed with intent to cause damage.","evidenceIds":["e3"]}],"limitations":["Research package rq-b57a03d0ad9718aba716879b5d681b83 (civil-code-book-6-extracontractual-liability-2024). Assigned passage p-d63b41ef1d9c9dbb31a1cc4c.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (Justel Dutch text; Gazette 1 July 2024, in force 1 January 2025 per the source register). Later amendments and force on 9 December 2026 were not verified.","Who counts as a 'hulppersoon' is defined elsewhere in the Code (not read); 'for example a subcontractor or employee' is an illustration, not the text. Employees also have the separate immunity rules of the Employment Contracts Act (not read).","For Flie: no behaviour. The office may need to know which subcontractors and workers worked on a site and when, which Flie's assignments and time records already show.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-46a38151-a675-48fe-9b4b-13966d55d015

- inputSha256: `3b3e5ddd576f3188814ecf0c71bf8081c4d43cfcca536b357cab96b10ea6cc40`
- dependencyDigests: `{}`
- passages: contractor-recognition-act-1991/p-e8b1d2bd779466d385ff8a88 (context), contractor-recognition-act-1991/p-67fa96584fcc4d0d570a0340 (cited), contractor-recognition-act-1991/p-aa4f6fa2964eeafbefa50fe0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46a38151-a675-48fe-9b4b-13966d55d015","kind":"deadline","title":"Contractor recognition Act of 20 March 1991, art. 19 § 2: when a contractor, after a reminder, has given no or an incomplete answer within sixty days to the Commission's request, in the context of arts. 18 and 19, to produce all information and documents considered useful, the Regional Government suspends its recognition; the measure is proposed by the Commission in a reasoned advice after the contractor could see the facts and be heard","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"contractor-recognition-act-1991","passageId":"p-67fa96584fcc4d0d570a0340","quote":"Wanneer de aannemer, na daartoe te zijn aangemaand, binnen een termijn van zestig dagen, geen of onvolledig gevolg heeft gegeven aan het verzoek van de Commissie tot overlegging in het raam van de artikelen 18 en 19 van alle nuttig geachte inlichtingen en bescheiden, wordt zijn erkenning door (de Gewestregering) geschorst."},{"id":"e2","sourceId":"contractor-recognition-act-1991","passageId":"p-67fa96584fcc4d0d570a0340","quote":"De overeenkomstig"},{"id":"e3","sourceId":"contractor-recognition-act-1991","passageId":"p-67fa96584fcc4d0d570a0340","quote":"toe te passen maatregelen worden door de Commissie in een met redenen omkleed advies aan (de Gewestregering) voorgesteld, nadat de aannemer kennis heeft kunnen nemen van de hem ten laste gelegde feiten en in de mogelijkheid gesteld werd om in zijn verweermiddelen gehoord te worden."},{"id":"e4","sourceId":"contractor-recognition-act-1991","passageId":"p-67fa96584fcc4d0d570a0340","quote":"De beslissing van (de Gewestregering) wordt met redenen omkleed en aan de aannemer betekend per aangetekend schrijven. Zij wordt tevens bij uittreksel bekendgemaakt in het Belgisch Staatsblad."},{"id":"e5","sourceId":"contractor-recognition-act-1991","passageId":"p-67fa96584fcc4d0d570a0340","quote":"<W 1994-09-19/38, art. 2, 003; Inwerkingtreding : 01-01-1994>"},{"id":"e6","sourceId":"contractor-recognition-act-1991","passageId":"p-67fa96584fcc4d0d570a0340","quote":"<W 1994-09-19/38, art. 2, 003; Inwerkingtreding : 01-01-1994>"}],"actor":{"text":"Recognised contractors asked by the Commission for information and documents; the Regional Government, which suspends the recognition.","evidenceIds":["e1"]},"action":{"text":"Answer completely, within sixty days after a reminder, the Commission's request for information and documents made in a revision or sanction procedure; otherwise the Regional Government suspends the recognition.","evidenceIds":["e1"]},"conditions":[{"text":"The request is made in the context of arts. 18 (revision) and 19 (class reduction, suspension, withdrawal) and the contractor has been reminded.","evidenceIds":["e1"]},{"text":"The measure is proposed by the Commission in a reasoned advice after the contractor could see the facts and be heard; the decision is reasoned, notified by registered letter and published by extract in the Belgian Official Gazette (art. 19 § 4).","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Sixty days after the reminder; art. 19 § 2 is worded as amended in 1994 (in force 1 January 1994).","evidenceIds":["e1","e5"]}],"limitations":["Passages read: arts. 18, 19 and 19bis of contractor-recognition-act-1991.","Source: Act of 20 March 1991 on the recognition of contractors of works, archived Justel consolidated Dutch text (contractor-recognition-act-1991; text updated to 6 October 2017; in force 1 November 1991). The archived HTML renders legacy-encoded characters (section and degree signs, accented letters) as U+FFFD, so quotes stop before them. Amendments after 6 October 2017, regional implementing rules and force on 16 December 2026 were not verified. Decisions belong to 'the Regional Government' as defined in art. 1, 3 (by the contractor's domicile, seat or main establishment); which regional authority handles them today was not verified.","When the sixty days start (sending or receipt of the reminder) and how the suspension ends are not stated in the archived text and stay unknown. Art. 19bis (suspension of the procedure pending a final court decision or an unappealable administrative fine decision) was read; whether it applies to this ground was not researched.","For Flie: recognition (erkenning) is a status of the company, not of a worker. At most Flie could store the company's recognition certificate (number, categories, classes, dates) as the administrator's own record and remind the office before a revision; Flie never decides whether a contract needs recognition.","LR5 improvement 2026-12-16: split from the compound record lk-f1c7b67a-1867-4826-a0ee-1caa1d406800, which two blind Opus initial reviews (run-lr5-opus-w9-d69a-a and -b, package lp-d69a70e48d7c0e5971ebb463) found joined independently amendable rules with different actors or triggers; this record states the suspension for not answering the Commission within sixty days (art. 19 § 2).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f1c7b67a-1867-4826-a0ee-1caa1d406800","evidenceIds":["e1"],"note":"Atomic successor: art. 19 § 2 suspension."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1994-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 19. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4865ff1f-c0b9-40fe-85dd-d312d311e2e6

- inputSha256: `f3c0020773b5bf17fa2a0b61564c82deea5b2ce68885a2c550d6c4445be63360`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-85724492a5e3d68c6c013407 (context), economic-law-code-2013/p-20d2b5d2db5167c80425bfb6 (cited), economic-law-code-2013/p-d9dbb3b409884e56486ec63e (cited), economic-law-code-2013/p-ddd2a2974a171c7cce45c4b3 (cited), economic-law-code-2013/p-6a79504a037d4e8f25445f86 (cited), economic-law-code-2013/p-8a5ddb8ad644715bc9a5b508 (context), economic-law-code-2013/p-086e4aa6fc1786cd6e53aab0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4865ff1f-c0b9-40fe-85dd-d312d311e2e6","kind":"obligation","title":"Code of Economic Law arts. III.84 and III.88: entries are recorded without delay, faithfully, completely and in chronological order, without blanks or omissions; a correction must leave the original entry legible","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-20d2b5d2db5167c80425bfb6","quote":"Alle verrichtingen worden zonder uitstel, getrouw, volledig en naar tijdsorde ingeschreven in een ongesplitst dagboek of in een hulpdagboek"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-20d2b5d2db5167c80425bfb6","quote":"Elke boekhouding wordt door middel van een stelsel van boeken en rekeningen gevoerd met inachtneming van de gebruikelijke regels van het dubbel boekhouden."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-6a79504a037d4e8f25445f86","quote":"De boeken worden naar tijdsorde bijgehouden, zonder enig wit vak of enige weglating. In geval van correctie moet het oorspronkelijk geschrevene leesbaar blijven."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-ddd2a2974a171c7cce45c4b3","quote":"De boeken worden op zodanige wijze gehouden dat de materi"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-ddd2a2974a171c7cce45c4b3","quote":"evenals de regelmatigheid en de onveranderlijkheid van de boekingen zijn verzekerd."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-d9dbb3b409884e56486ec63e","quote":"behoeven geen boekhouding te voeren volgens de voorschriften van de artikelen III.83 en III.84, indien zij alle verrichtingen zonder uitstel, getrouw, volledig en naar tijdsorde inschrijven in ten minste drie dagboeken"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-d9dbb3b409884e56486ec63e","quote":"<W 2020-04-28/06, art. 233, 082; Inwerkingtreding : 06-05-2020>"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-20d2b5d2db5167c80425bfb6","quote":"<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>"}],"actor":{"text":"Enterprises with an accounting obligation under art. III.82.","evidenceIds":["e2"]},"action":{"text":"Records all transactions without delay, faithfully, completely and chronologically in journals; keeps the books chronologically without blank spaces or omissions; and when correcting, leaves the original entry legible.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The books are kept so that their material continuity and the regularity and unalterability of entries are ensured (art. III.87 § 2).","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Simplified accounting (art. III.85): natural-person enterprises, organisations without legal personality, general partnerships and ordinary limited partnerships whose turnover of the last financial year, excluding VAT, does not exceed an amount set by the King need not keep accounts under arts. III.83 and III.84 if they record all transactions without delay, faithfully, completely and chronologically in at least three journals; small non-profit associations and foundations have a similar regime with one journal.","evidenceIds":["e6"]}],"limitations":["Research package rq-30571bc3e8fddd56a955b8139a6aa80a (arts. III.84 and III.88); art. III.87 is a context passage.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","Royal decrees on keeping books electronically were not read.","For Flie: the rule applies to the company’s accounts, not to time records; it nonetheless matches Flie’s own correction model (corrections as new versions with the original kept), which can make Flie exports easier to use as supporting documents.","Second reading of 9 December 2026: art. III.85 (p-d9dbb3b409884e56486ec63e) was read and added as an exception; the turnover amount set by the King and the journal model for associations were not read. Art. III.88 itself is not excluded by art. III.85.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-05-06","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. III.85, Art. III.84, Art. III.88, Art. III.87. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4cbc2de3-e97d-4f68-950b-00469e26e052

- inputSha256: `eb3ed4ddd304ae8354286a9e5509e9c7dd8abd7d2efd89cd7f995290f70b66e1`
- dependencyDigests: `{"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08": "41f10ec8bd65929677e182df01d5a85e0c15708e16ec0f9f8c9b7edbdac774b4"}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-8ef38ee7b5d23f007d509644 (context), civil-code-book-6-extracontractual-liability-2024/p-d39cc9d5e81be601ff9c9f6f (cited), civil-code-book-6-extracontractual-liability-2024/p-0228f5998925ef0cbc3c5197 (cited), civil-code-book-6-extracontractual-liability-2024/p-51b8e7c0c9bc2c9c0d3f0e6a (context), civil-code-book-6-extracontractual-liability-2024/p-8fe27332304e4529be7f7d94 (cited), civil-code-book-6-extracontractual-liability-2024/p-a973f6abcbe609f9885a72ae (context), civil-code-book-6-extracontractual-liability-2024/p-612b4d53b1c96413dfcbc23c (context), civil-code-book-6-extracontractual-liability-2024/p-71a8a7aef831473e18fa9c96 (context), civil-code-book-6-extracontractual-liability-2024/p-256d14015834de5090430f52 (cited), civil-code-book-6-extracontractual-liability-2024/p-eb71f9c62f562492e056cd2c (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cbc2de3-e97d-4f68-950b-00469e26e052","kind":"obligation","title":"In a product liability claim the injured party must prove the damage, the defect and the causal link between the defect and the damage (Civil Code art. 6.47)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d39cc9d5e81be601ff9c9f6f","quote":"Het bewijs van de schade, van het gebrek en van het oorzakelijk verband tussen het gebrek en de schade moet door de benadeelde worden geleverd."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-8fe27332304e4529be7f7d94","quote":"Onder \"product\" wordt verstaan elk lichamelijk roerend goed, ook indien het een bestanddeel vormt van een ander roerend of onroerend goed, of indien het door bestemming onroerend is geworden."},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-0228f5998925ef0cbc3c5197","quote":"De producent is uit hoofde van deze afdeling aansprakelijk, tenzij hij bewijst:"},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-256d14015834de5090430f52","quote":"Deze afdeling is niet van toepassing op de vergoeding van schade gedekt door de wet van 22 juli 1985 betreffende de wettelijke aansprakelijkheid op het gebied van de kernenergie"},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e7","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e8","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"The injured party claiming under the product liability section of Book 6.","evidenceIds":["e1"]},"action":{"text":"Must prove the damage, the defect and the causal link between the defect and the damage.","evidenceIds":["e1"]},"conditions":[{"text":"The product is any tangible movable, also when it forms part of another movable or of an immovable (for example a building product installed in a work) or has become immovable by destination.","evidenceIds":["e2"]}],"exceptions":[{"text":"The producer, for its part, bears the burden of proving a defence of art. 6.48 (stated in a separate successor record).","evidenceIds":["e3"]},{"text":"The section does not apply to damage covered by the Act of 22 July 1985 on nuclear liability.","evidenceIds":["e4"]}],"timing":[{"text":"Book 6 applies only to facts giving rise to liability that occurred after the Act of 7 February 2024 entered into force (1 January 2025 per the Justel header), not to future consequences of earlier facts (Act art. 44).","evidenceIds":["e5","e6","e7"]}],"limitations":["Split in LR5 from lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102; passages p-d39cc9d5e81be601ff9c9f6f; section context p-51b8e7c0c9bc2c9c0d3f0e6a, p-8fe27332304e4529be7f7d94, p-bf37b46b3bc6f262ce0cfb77, p-081a4372b3bb2dd5305f326c, p-5ed3ac0901401908de8200c2, p-256d14015834de5090430f52, p-5c1b86978080b012ff456302.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation); its Justel header gives publication on 1 July 2024 and entry into force on 1 January 2025. The archived Act of 22 July 2026 does not amend Book 6; other later amendments and force on 16 December 2026 were not verified. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Section scope: Book 6, chapter 7, section 1 (liability for defective products, arts. 6.41-6.55; the producer is liable for damage caused by a defect in its product, art. 6.41). A product is any tangible movable, also when it forms part of another movable or of an immovable or has become immovable by destination (art. 6.42), so a building product installed in a work remains a product. The section does not apply to damage covered by the nuclear liability Act of 22 July 1985 (art. 6.55) and leaves contractual and other extracontractual claims intact (art. 6.53); several persons liable for the same damage are jointly and severally liable, without prejudice to recourse (art. 6.49). The Act of 25 February 1991 on defective products was repealed by art. 43 of the Act of 7 February 2024; for facts before 1 January 2025 it is not restated here.","Book 6 contains no presumption of defect or causation for this section; the presumptions of Directive (EU) 2024/2853 (lk-a9bd6b8b-4852-44ac-89a9-b67f2a4fc373) have no archived Belgian transposition.","These articles transpose Directive 85/374/EEC. Directive (EU) 2024/2853 covers products placed on the market or put into service after 9 December 2026 and changes, among others, who is liable, the time to identify a supplier (one month), software as a product and presumptions of defect and causation (lk-7a38237a-2898-4f42-a740-cb3138384436, lk-49c923a4-71cd-4d98-8e07-1b9cc926f59e, lk-86989a7f-7a73-4aee-8919-cb3384c07b4a, lk-a9bd6b8b-4852-44ac-89a9-b67f2a4fc373); it binds the member states. No Belgian transposition is archived, so whether and from when these Book 6 articles change is unknown.","For Flie: if Flie records materials installed per work order, keeping the supplier and producer of each item helps the office answer a request in time; Flie must not judge whether a product is defective or who is liable.","LR5 improvement 2026-12-16: split from the compound record lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102, which two blind Opus initial reviews (run-lr5-opus-w8-dd99-a and -b, package lp-dd99fb59434685f02b2b3c8b) found bundled independently amendable rules; this record states the injured party's burden of proof (art. 6.47). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102","evidenceIds":["e1"],"note":"Atomic successor: the injured party's burden of proof (art. 6.47)."},{"type":"DEPENDS_ON","target":"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08","evidenceIds":["e5"],"note":"Applies only within the temporal scope of Book 6 (Act of 7 February 2024 art. 44)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.47, Art. 6.42, Art. 6.48, Art. 6.55, Art. 44."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3

- inputSha256: `4f1919a6bfe1ec6b0aa08296c59097006e3d26fb3dbf911dbf4f91d2b3aaef5f`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-11665fc746b21682c4f22549 (context), economic-law-code-2013/p-d7af5494648cd81dedb2fc0d (cited), economic-law-code-2013/p-2449465d7e2f314bfafef126 (cited), economic-law-code-2013/p-9fed95d4f430412551d168b5 (context), economic-law-code-2013/p-5da1049eedbb8f3a7c2acdaf (cited), economic-law-code-2013/p-25b226aae0ebf70ffcff1aaf (context), economic-law-code-2013/p-2e8633073c3d74ac8b94db83 (context), economic-law-code-2013/p-fac0e7da2aad249fd724baa9 (cited), economic-law-code-2013/p-12a6fc30f6d4ff7f222e9c93 (context), economic-law-code-2013/p-f66adb3af415ddbfb804cd68 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3","kind":"prohibition","title":"Demanding payment from a consumer for products supplied without being asked for is an aggressive practice prohibited in all circumstances; the consumer is exempt from paying and silence is not consent (Code of Economic Law arts. VI.103 6° and VI.38)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-d7af5494648cd81dedb2fc0d","quote":"Worden onder alle omstandigheden, als oneerlijke handelspraktijken beschouwd, de volgende agressieve handelspraktijken"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-d7af5494648cd81dedb2fc0d","quote":"vragen om onmiddellijke dan wel uitgestelde betaling of om terugzending of bewaring van producten die de onderneming heeft geleverd, maar waar de consument niet om heeft gevraagd"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-5da1049eedbb8f3a7c2acdaf","quote":"is de consument in elk geval vrijgesteld van betaling van de prijs en van elke andere tegenprestatie"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-5da1049eedbb8f3a7c2acdaf","quote":"Het feit dat hij niet reageert op de levering betekent niet dat hij ermee instemt."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-fac0e7da2aad249fd724baa9","quote":"Oneerlijke handelspraktijken van ondernemingen jegens consumenten zijn verboden."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-2449465d7e2f314bfafef126","quote":"<Ingevoegd bij W 2019-04-04/53, art. 26, 080; Inwerkingtreding : 01-09-2019>"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-5da1049eedbb8f3a7c2acdaf","quote":"<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise dealing with a consumer.","evidenceIds":["e1"]},"action":{"text":"Does not demand immediate or deferred payment, return or safekeeping of products it supplied that the consumer did not ask for.","evidenceIds":["e2","e5"]},"conditions":[{"text":"In case of such unsolicited supply the consumer is in any case exempt from paying the price or any other consideration; failure to respond is not consent.","evidenceIds":["e3","e4"]}],"limitations":["Research packages rq-75b08a008cd9829f652b6e21b16aa0fc (arts. VI.95 and VI.103) and rq-077921129c6531e832feb9dd8bb9659b (art. VI.38). 'Products' covers goods and services (art. I.1, not re-read).","For Flie: additional works not requested by a private customer should not be invoiced as if agreed; Flie's planned 'signed additional works' could keep the customer's explicit agreement before such work is invoiced. Whether work necessary to complete an agreed job counts as unsolicited is a legal question left to the company.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.103, Art. VI.38, Art. VI.95. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-61ecc235-7088-42b1-831c-436f5138a34f

- inputSha256: `90ecc8de5d6e5ac124b41bbdda557114caec4ca45d14399488fe7e827b00a543`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-27598813d5bf32fcd71fcd68 (context), economic-law-code-2013/p-098d024696723d298aad7a76 (cited), economic-law-code-2013/p-27ceb1588b732a9e8f9eae5e (cited), economic-law-code-2013/p-1efe7094e9cea2b38e9d4ca1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61ecc235-7088-42b1-831c-436f5138a34f","kind":"definition","title":"Code of Economic Law art. I.1, 1°-2°: “enterprise” covers every self-employed natural person, every legal person and other organisations without legal personality (with exclusions); a “consumer” is a natural person acting outside a trade or profession","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(a) iedere natuurlijke persoon die zelfstandig een beroepsactiviteit uitoefent;"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(b) iedere rechtspersoon;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(c) iedere andere organisatie zonder rechtspersoonlijkheid."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"iedere organisatie zonder rechtspersoonlijkheid die geen uitkeringsoogmerk heeft"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"iedere publiekrechtelijke rechtspersoon die geen goederen of diensten aanbiedt op een markt;"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"consument : iedere natuurlijke persoon die handelt voor doeleinden die buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit vallen;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"Behoudens andersluidende bepaling"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"(c) de Federale Staat, de gewesten, de gemeenschappen, de provincies, de hulpverleningszones, de prezones, de Brusselse Agglomeratie, de gemeenten"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-098d024696723d298aad7a76","quote":"Niettegenstaande het voorgaande zijn geen ondernemingen, behoudens voor zover anders bepaald in de hierna volgende boeken of andere wettelijke bepalingen die in dergelijke toepassing voorzien :"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-27ceb1588b732a9e8f9eae5e","quote":"<W 2018-04-15/14, art. 35, 059; Inwerkingtreding : 01-05-2018>"}],"actor":{"text":"Parties classified under the Code of Economic Law and laws referring to it (for example Civil Code Book 8 art. 8.11).","evidenceIds":["e7"]},"action":{"text":"An enterprise is any self-employed natural person, any legal person and any other organisation without legal personality; a consumer is any natural person acting for purposes outside his trade, business, craft or profession.","evidenceIds":["e1","e2","e3","e6"]},"exceptions":[{"text":"Not enterprises, unless provided otherwise: organisations without legal personality that do not distribute profits, public-law legal persons that offer no goods or services on a market, and the listed public authorities (State, regions, communities, provinces, municipalities, public social welfare centres and others).","evidenceIds":["e4","e5","e8","e9"]}],"limitations":["Research package rq-3e7e017257813eb61ea0117ffb9a90ef.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","Several books of the Code use their own enterprise definitions (for example art. I.4/1 and art. I.20, 7°: any natural or legal person pursuing an economic purpose on a lasting basis); the general definition applies only “unless otherwise provided”.","For Flie: customer records could distinguish business customers (enterprises) from consumers because evidence (art. 8.9 / 8.11 Book 8) and consumer-protection rules differ; no such field is claimed to exist.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-05-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-63a50c8e-cc4d-4c27-b668-1915feb58224

- inputSha256: `cca850aa44c13bba980f77fa06807e814237cb143e81a849524e2327de4e83eb`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-b20ddfa76729baac29d8b7df (context), economic-law-code-2013/p-dd329d209ce47abc3168075b (cited), economic-law-code-2013/p-ba3fe9634502f75f91ab8344 (cited), economic-law-code-2013/p-079af55e27f611c7eedc1011 (context), economic-law-code-2013/p-a2558c21d2d67dfdad41813b (cited), economic-law-code-2013/p-6a477824d9305f5fd7385fb1 (context), economic-law-code-2013/p-19a2c80065603be6ebfb10e5 (context), economic-law-code-2013/p-a30738163014614f6839f9d0 (cited), economic-law-code-2013/p-badc45cbcb7b8c73777959cb (context), economic-law-code-2013/p-a783c52c4ac285f4112a67b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63a50c8e-cc4d-4c27-b668-1915feb58224","kind":"obligation","title":"Distributors must not supply products they know, or should professionally have concluded from the information available to them, do not meet the applicable safety requirements, and must take part in monitoring product safety by passing on risk information, keeping and providing documentation to trace product origin and cooperating with the measures of producers and authorities (Code of Economic Law art. IX.8 § 3)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de persoon die beroepshalve betrokken is bij de verhandelingsketen of de dienstverlening en wiens activiteit geen invloed heeft op de veiligheidskenmerken van de producten;"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"De distributeurs dragen bij tot de naleving van de toepasselijke veiligheidseisen, met name door geen producten te leveren waarvan zij weten"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"of op grond van de hun ter beschikking staande gegevens beroepshalve hadden moeten concluderen, dat deze niet aan die eisen voldoen"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"nemen zij binnen het bestek van hun activiteiten deel aan de bewaking van de veiligheid van de op de markt gebrachte producten"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"vooral door informatie over de risico's van de producten door te geven"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"de nodige documentatie bij te houden en te verstrekken om de oorsprong van producten op te sporen"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"medewerking te verlenen aan de door de producenten en de bevoegde autoriteiten genomen maatregelen om de risico's te vermijden"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a30738163014614f6839f9d0","quote":"is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Voor de toepassing van boek IX gelden de volgende definities"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"elk lichamelijk goed dat ongeacht of het nieuw, tweedehands of opnieuw in goede staat gebracht is, tegen betaling of gratis, in het kader van een handelsactiviteit of in het kader van een dienst aan een gebruiker wordt geleverd of ter beschikking gesteld"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk."},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Worden eveneens beoogd de installaties, met andere woorden de gezamenlijke constructie van producten, zodanig opgesteld dat zij in samenhang functioneren."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Worden echter niet beoogd de tweedehands producten die als antiek worden geleverd of de producten die voor gebruik moeten worden gerepareerd of opnieuw in goede staat moeten worden gebracht, op voorwaarde dat de leverancier de persoon aan wie hij het product levert hiervan duidelijk op de hoogte stelt;"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"\" gebruiker \" : naar gelang het geval de consument, de werkgever of de werknemer;"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"<Ingevoegd bij W 2014-04-02/21, art. 2, 014; Inwerkingtreding : 31-05-2014>"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>"}],"actor":{"text":"Distributors within Book IX: professionals in the marketing chain or in service provision whose activity does not affect the safety characteristics of the products (art. I.10).","evidenceIds":["e1"]},"action":{"text":"Contribute to compliance with the applicable safety requirements, in particular by not supplying products they know, or should professionally have concluded on the basis of the information in their possession, do not meet those requirements; and, within the scope of their activities, take part in monitoring the safety of products placed on the market, in particular by passing on information on product risks, keeping and providing the documentation needed to trace the origin of products, and cooperating in the measures that producers and the competent authorities take to avoid the risks.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).","evidenceIds":["e8"]},{"text":"Book IX scope (art. I.10, 1° and 12°): a 'product' is any tangible good, new, second-hand or reconditioned, supplied or made available to a user, for payment or free of charge, in a commercial activity or in the context of a service, and also any tangible good that an employer puts into use, or makes, to be made available to a worker for the performance of his work; installations (products assembled so that they function together) are included; second-hand products supplied as antiques and products that must be repaired or reconditioned before use are excluded, provided the supplier clearly informs the person to whom it supplies the product. 'User' means, as the case may be, the consumer, the employer or the worker. Book IX is therefore not limited to consumer products: work equipment an employer provides to its workers is within the definition.","evidenceIds":["e10","e11","e12","e13","e14","e15"]}],"limitations":["Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 3). Definition of distributor from art. I.10 (p-dd329d209ce47abc3168075b).","For products within Regulation (EU) 2023/988 (applicable from 13 December 2024), assess GPSR Articles 2 and 3(1), the applicable sector-specific requirements and operator duties. Services as such are not products, but products supplied with a service and products reasonably foreseeably used by consumers may meet Article 3(1). A professional-only label does not alone establish exclusion. How EU duties combine with this Book IX duty for the same product and whether Book IX was amended to align were not verified (the archived Code still cites Directive 2001/95/EC). Do not infer universal coexistence. The GPSR art. 3(1) consumer-product definition is the scope of the EU regime, not of Book IX, whose own scope is art. I.10, 1° and 12°.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).","For Flie: a construction company that resells products may be a distributor; Flie offers no traceability register and must not present a record as fulfilling this duty.","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-0002198c-1858-4b39-aae4-e1b225b203d6, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Residual QA follow-up to PR #233: archived GPSR Article 3(1) supports the scope qualification; original split-parent history and Belgian obligation retained. No independent approval.","LR5 improvement 2026-12-15: two blind Opus reviews (run-lr5-opus-w5-82fa-a and -b) found the scope condition taken from GPSR art. 3(1) instead of the Book IX definitions. Verified against the archived art. I.10, 1° and 12°: the GPSR condition and its evidence are removed and replaced by the Book IX product and user definitions, which expressly include goods an employer puts into use for its workers and installations; the caution against inferring Book IX coverage of worker-only products contradicted art. I.10, 1° and is corrected. The earlier QA note that GPSR art. 3(1) supports the scope qualification is superseded."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0002198c-1858-4b39-aae4-e1b225b203d6","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.10, Art. IX.8, Art. IX.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-683792ff-44cf-446d-baca-24f1f24535e7

- inputSha256: `d1673a7786928d843291afd39434fbf61669b4583dd9e1829b9edce87c2fc857`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-b20ddfa76729baac29d8b7df (context), economic-law-code-2013/p-dd329d209ce47abc3168075b (cited), economic-law-code-2013/p-ba3fe9634502f75f91ab8344 (cited), economic-law-code-2013/p-079af55e27f611c7eedc1011 (context), economic-law-code-2013/p-a2558c21d2d67dfdad41813b (cited), economic-law-code-2013/p-6a477824d9305f5fd7385fb1 (context), economic-law-code-2013/p-19a2c80065603be6ebfb10e5 (context), economic-law-code-2013/p-a30738163014614f6839f9d0 (cited), economic-law-code-2013/p-badc45cbcb7b8c73777959cb (context), economic-law-code-2013/p-a783c52c4ac285f4112a67b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-683792ff-44cf-446d-baca-24f1f24535e7","kind":"obligation","title":"Producers must give users the information they need to assess the risks of a product over its normal or reasonably foreseeable life that are not immediately recognisable without a suitable warning, and to protect themselves against them; a warning does not release them from the other requirements of Book IX (Code of Economic Law art. IX.8 § 1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de fabrikant van het product of de dienstverlener, indien deze in een lidstaat gevestigd is"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"de werkgever die producten vervaardigt voor gebruik op de arbeidsplaats in het eigen bedrijf;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"De producenten verstrekken binnen het bestek van hun activiteiten de gebruiker de informatie die hem in staat stelt zich een oordeel te vormen over de aan een product inherente risico's"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"gedurende de normale of redelijkerwijs te verwachten gebruiksduur"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"en zich tegen deze risico's te beschermen."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"indien deze risico's zonder passende waarschuwing niet onmiddellijk herkenbaar zijn"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-a30738163014614f6839f9d0","quote":"is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"Een dergelijke waarschuwing ontslaat de betrokkenen evenwel niet van de verplichting de andere bij dit boek gestelde eisen na te komen."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Voor de toepassing van boek IX gelden de volgende definities"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"elk lichamelijk goed dat ongeacht of het nieuw, tweedehands of opnieuw in goede staat gebracht is, tegen betaling of gratis, in het kader van een handelsactiviteit of in het kader van een dienst aan een gebruiker wordt geleverd of ter beschikking gesteld"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"evenals elk lichamelijk goed dat door een werkgever in gebruik wordt gesteld of vervaardigd om ter beschikking gesteld te worden van een werknemer voor de uitvoering van zijn werk."},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Worden eveneens beoogd de installaties, met andere woorden de gezamenlijke constructie van producten, zodanig opgesteld dat zij in samenhang functioneren."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-dd329d209ce47abc3168075b","quote":"Worden echter niet beoogd de tweedehands producten die als antiek worden geleverd of de producten die voor gebruik moeten worden gerepareerd of opnieuw in goede staat moeten worden gebracht, op voorwaarde dat de leverancier de persoon aan wie hij het product levert hiervan duidelijk op de hoogte stelt;"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"\" gebruiker \" : naar gelang het geval de consument, de werkgever of de werknemer;"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-ba3fe9634502f75f91ab8344","quote":"<Ingevoegd bij W 2014-04-02/21, art. 2, 014; Inwerkingtreding : 31-05-2014>"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-a2558c21d2d67dfdad41813b","quote":"<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>"}],"actor":{"text":"Producers within Book IX: the manufacturer of the product or the service provider established in a Member State, and the employer that makes products for use at its own workplace, among the other persons of art. I.10.","evidenceIds":["e1","e2"]},"action":{"text":"Within the scope of their activities, give the user the information that lets the user assess the risks inherent in a product during its normal or reasonably foreseeable period of use and protect against those risks. A warning does not release the producer from the other requirements of Book IX.","evidenceIds":["e3","e4","e5","e8"]},"conditions":[{"text":"Applies where those risks are not immediately recognisable without a suitable warning.","evidenceIds":["e6"]},{"text":"Book IX applies only to risks not regulated by specific safety rules for the product or service (art. IX.1).","evidenceIds":["e7"]},{"text":"Book IX scope (art. I.10, 1° and 12°): a 'product' is any tangible good, new, second-hand or reconditioned, supplied or made available to a user, for payment or free of charge, in a commercial activity or in the context of a service, and also any tangible good that an employer puts into use, or makes, to be made available to a worker for the performance of his work; installations (products assembled so that they function together) are included; second-hand products supplied as antiques and products that must be repaired or reconditioned before use are excluded, provided the supplier clearly informs the person to whom it supplies the product. 'User' means, as the case may be, the consumer, the employer or the worker. Book IX is therefore not limited to consumer products: work equipment an employer provides to its workers is within the definition.","evidenceIds":["e10","e11","e12","e13","e14","e15"]}],"limitations":["Research package rq-9aea75221d6e055c2e0c00226b8b9723 (art. IX.8 § 1). Definition of producer from art. I.10 (p-dd329d209ce47abc3168075b).","A warning does not release the producer from the other requirements of Book IX (art. IX.8 § 1, second paragraph); this is stated as a qualification of the action, not an exception to it.","For products within Regulation (EU) 2023/988 (applicable from 13 December 2024), assess GPSR Articles 2 and 3(1), the applicable sector-specific requirements and operator duties. Services as such are not products, but products supplied with a service and products reasonably foreseeably used by consumers may meet Article 3(1). A professional-only label does not alone establish exclusion. How EU duties combine with this Book IX duty for the same product and whether Book IX was amended to align were not verified (the archived Code still cites Directive 2001/95/EC). Do not infer universal coexistence. The GPSR art. 3(1) consumer-product definition is the scope of the EU regime, not of Book IX, whose own scope is art. I.10, 1° and 12°.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Art. IX.8 was inserted by the Act of 25 April 2013 (in force 12 December 2013). Current force not certified (research date 11 December 2026).","For Flie: no product-information feature exists; Flie must not present any record as fulfilling this duty.","LR5 improvement 2026-12-11 (Opus): split from the compound record lk-0002198c-1858-4b39-aae4-e1b225b203d6, which two blind Opus final reviews (run-lr5-opus-gpsr-fin-a and -b) found bundled Book IX and GPSR duties with different actors, triggers and recipients; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Residual QA follow-up to PR #233: archived GPSR Article 3(1) supports the scope qualification; original split-parent history and Belgian obligation retained. No independent approval.","LR5 improvement 2026-12-15: two blind Opus reviews (run-lr5-opus-w5-82fa-a and -b) found the scope condition taken from GPSR art. 3(1) instead of the Book IX definitions. Verified against the archived art. I.10, 1° and 12°: the GPSR condition and its evidence are removed and replaced by the Book IX product and user definitions, which expressly include goods an employer puts into use for its workers and installations; the caution against inferring Book IX coverage of worker-only products contradicted art. I.10, 1° and is corrected. The earlier QA note that GPSR art. 3(1) supports the scope qualification is superseded."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0002198c-1858-4b39-aae4-e1b225b203d6","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.10, Art. IX.8, Art. IX.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6e893595-5fd0-4449-8d1d-e6bf716db696

- inputSha256: `ee2eb3346e80ee82abb224894dc03cbb5565cb3f815a2c903220556149c4baf8`
- dependencyDigests: `{"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08": "41f10ec8bd65929677e182df01d5a85e0c15708e16ec0f9f8c9b7edbdac774b4"}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-d39cc9d5e81be601ff9c9f6f (context), civil-code-book-6-extracontractual-liability-2024/p-0228f5998925ef0cbc3c5197 (cited), civil-code-book-6-extracontractual-liability-2024/p-612b4d53b1c96413dfcbc23c (context), civil-code-book-6-extracontractual-liability-2024/p-51b8e7c0c9bc2c9c0d3f0e6a (context), civil-code-book-6-extracontractual-liability-2024/p-8fe27332304e4529be7f7d94 (cited), civil-code-book-6-extracontractual-liability-2024/p-a973f6abcbe609f9885a72ae (context), civil-code-book-6-extracontractual-liability-2024/p-71a8a7aef831473e18fa9c96 (context), civil-code-book-6-extracontractual-liability-2024/p-256d14015834de5090430f52 (cited), civil-code-book-6-extracontractual-liability-2024/p-eb71f9c62f562492e056cd2c (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e893595-5fd0-4449-8d1d-e6bf716db696","kind":"exception","title":"A producer is liable under the product liability section unless it proves that it did not put the product into circulation, that the defect probably did not exist when it did, that the product was neither made for sale or economic distribution nor in the course of its business, that the defect results from compliance with mandatory public rules, that the state of scientific and technical knowledge did not allow the defect to be discovered, or, for a component or raw-material producer, that the defect is due to the design of the final product or its producer's instructions (Civil Code art. 6.48)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-0228f5998925ef0cbc3c5197","quote":"De producent is uit hoofde van deze afdeling aansprakelijk, tenzij hij bewijst:"},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-8fe27332304e4529be7f7d94","quote":"Onder \"product\" wordt verstaan elk lichamelijk roerend goed, ook indien het een bestanddeel vormt van een ander roerend of onroerend goed, of indien het door bestemming onroerend is geworden."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-0228f5998925ef0cbc3c5197","quote":"dat hij het product niet in het verkeer heeft gebracht;"},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-0228f5998925ef0cbc3c5197","quote":"dat het, gelet op de omstandigheden, aannemelijk is dat het gebrek dat de schade heeft veroorzaakt, niet bestond op het tijdstip waarop hij het product in het verkeer heeft gebracht, dan wel dat het gebrek later is ontstaan;"},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-0228f5998925ef0cbc3c5197","quote":"dat het product noch voor de verkoop of voor enige andere vorm van verspreiding met een economisch doel van de producent is vervaardigd, noch vervaardigd of verspreid in het kader van de uitoefening van zijn beroep;"},{"id":"e7","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-0228f5998925ef0cbc3c5197","quote":"dat het gebrek een gevolg is van het feit dat het product in overeenstemming is met dwingende overheidsvoorschriften;"},{"id":"e8","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-0228f5998925ef0cbc3c5197","quote":"dat het op grond van de stand van de wetenschappelijke en technische kennis op het tijdstip waarop hij het product in het verkeer bracht, onmogelijk was het bestaan van het gebrek te ontdekken;"},{"id":"e9","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-0228f5998925ef0cbc3c5197","quote":"dat, wat de producent van een onderdeel of de producent van een grondstof betreft, het gebrek te wijten is aan het ontwerp van het product waarvan het onderdeel of de grondstof een bestanddeel vormt, dan wel aan de onderrichtingen die door de producent van dat product zijn verstrekt."},{"id":"e15","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-256d14015834de5090430f52","quote":"Deze afdeling is niet van toepassing op de vergoeding van schade gedekt door de wet van 22 juli 1985 betreffende de wettelijke aansprakelijkheid op het gebied van de kernenergie"},{"id":"e16","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e17","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e18","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e19","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"The producer, and persons treated as producer (importer, supplier), against whom a product liability claim is made.","evidenceIds":["e1"]},"action":{"text":"Is liable under the section unless it proves one of the grounds listed in art. 6.48.","evidenceIds":["e1"]},"conditions":[{"text":"The product is any tangible movable, also when it forms part of another movable or of an immovable (for example a building product installed in a work) or has become immovable by destination.","evidenceIds":["e2"]}],"exceptions":[{"text":"(a) it did not put the product into circulation.","evidenceIds":["e4"]},{"text":"(b) in the circumstances it is probable that the defect that caused the damage did not exist when it put the product into circulation, or arose later.","evidenceIds":["e5"]},{"text":"(c) the product was neither manufactured for sale or any other form of distribution for an economic purpose nor manufactured or distributed in the course of its business.","evidenceIds":["e6"]},{"text":"(d) the defect is due to compliance of the product with mandatory rules issued by public authorities.","evidenceIds":["e7"]},{"text":"(e) the state of scientific and technical knowledge when it put the product into circulation did not allow the defect to be discovered.","evidenceIds":["e8"]},{"text":"(f) for the producer of a component or raw material: the defect is due to the design of the product in which it was incorporated or to the instructions given by that product's producer.","evidenceIds":["e9"]},{"text":"The section does not apply to damage covered by the Act of 22 July 1985 on nuclear liability.","evidenceIds":["e15"]}],"timing":[{"text":"Book 6 applies only to facts giving rise to liability that occurred after the Act of 7 February 2024 entered into force (1 January 2025 per the Justel header), not to future consequences of earlier facts (Act art. 44).","evidenceIds":["e16","e17","e18"]}],"limitations":["Split in LR5 from lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102; passages p-0228f5998925ef0cbc3c5197; section context p-51b8e7c0c9bc2c9c0d3f0e6a, p-8fe27332304e4529be7f7d94, p-bf37b46b3bc6f262ce0cfb77, p-081a4372b3bb2dd5305f326c, p-5ed3ac0901401908de8200c2, p-256d14015834de5090430f52, p-5c1b86978080b012ff456302.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation); its Justel header gives publication on 1 July 2024 and entry into force on 1 January 2025. The archived Act of 22 July 2026 does not amend Book 6; other later amendments and force on 16 December 2026 were not verified. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Section scope: Book 6, chapter 7, section 1 (liability for defective products, arts. 6.41-6.55; the producer is liable for damage caused by a defect in its product, art. 6.41). A product is any tangible movable, also when it forms part of another movable or of an immovable or has become immovable by destination (art. 6.42), so a building product installed in a work remains a product. The section does not apply to damage covered by the nuclear liability Act of 22 July 1985 (art. 6.55) and leaves contractual and other extracontractual claims intact (art. 6.53); several persons liable for the same damage are jointly and severally liable, without prejudice to recourse (art. 6.49). The Act of 25 February 1991 on defective products was repealed by art. 43 of the Act of 7 February 2024; for facts before 1 January 2025 it is not restated here.","The defences of art. 6.48 are the grounds the producer itself can prove. Not stated here because they are separate, independently amendable rules of the section: the ban on excluding or limiting the producer's liability towards the injured party by contract (art. 6.50 § 1) and the exclusion or reduction where the injured party's own fault contributed, but not where a third party's act did (art. 6.50 § 2), for which no separate record exists yet; and the compensable damage, the EUR 500 deductible the King may change, the ten-year lapse and the three-year limitation (arts. 6.51-6.52), recorded in lk-be18b731-4734-456b-b56a-167beb541261.","These articles transpose Directive 85/374/EEC. Directive (EU) 2024/2853 covers products placed on the market or put into service after 9 December 2026 and changes, among others, who is liable, the time to identify a supplier (one month), software as a product and presumptions of defect and causation (lk-7a38237a-2898-4f42-a740-cb3138384436, lk-49c923a4-71cd-4d98-8e07-1b9cc926f59e, lk-86989a7f-7a73-4aee-8919-cb3384c07b4a, lk-a9bd6b8b-4852-44ac-89a9-b67f2a4fc373); it binds the member states. No Belgian transposition is archived, so whether and from when these Book 6 articles change is unknown.","For Flie: if Flie records materials installed per work order, keeping the supplier and producer of each item helps the office answer a request in time; Flie must not judge whether a product is defective or who is liable.","LR5 improvement 2026-12-16: split from the compound record lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102, which two blind Opus initial reviews (run-lr5-opus-w8-dd99-a and -b, package lp-dd99fb59434685f02b2b3c8b) found bundled independently amendable rules; this record states the producer's grounds for exclusion of liability (art. 6.48). Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-16 (final-review fix): two blind Opus final reviews (run-lr5-opus-w8-dd991-fin-a and -b) found that the record still stated arts. 6.50 §§ 1-2, 6.51 § 2 and 6.52; the title, the contract-exclusion condition, the fault-reduction and property-damage exceptions and the lapse and limitation timing were removed with their quotations (former e3, e10-e14, e19, e20), leaving the six art. 6.48 defences, the art. 6.42 product scope, the art. 6.55 nuclear exclusion and the art. 44 timing; arts. 6.48 and 6.50-6.52 re-read in the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102","evidenceIds":["e1"],"note":"Atomic successor: the producer's grounds for exclusion of liability (art. 6.48)."},{"type":"DEPENDS_ON","target":"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08","evidenceIds":["e16"],"note":"Applies only within the temporal scope of Book 6 (Act of 7 February 2024 art. 44)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e19"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.48, Art. 6.42, Art. 6.55, Art. 44."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7d2f52b5-dedf-4ec1-b096-ef7106c690ec

- inputSha256: `9c5341d66f77694cc05390c3945d8350ee0615e6a2ac1518535bc425cf4d3ae1`
- dependencyDigests: `{"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08": "41f10ec8bd65929677e182df01d5a85e0c15708e16ec0f9f8c9b7edbdac774b4"}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-c12be7c6df30225ad66203a0 (context), civil-code-book-6-extracontractual-liability-2024/p-85177db561baa04e1858b5e6 (cited), civil-code-book-6-extracontractual-liability-2024/p-d63b41ef1d9c9dbb31a1cc4c (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d2f52b5-dedf-4ec1-b096-ef7106c690ec","kind":"reference","title":"Applying a provision of Civil Code Book 6 does not prevent applying other provisions of Book 6, other parts of the Civil Code or other laws, unless the law or the contract provides otherwise (Civil Code art. 6.2, non-exclusive operation)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-85177db561baa04e1858b5e6","quote":"Tenzij de wet of het contract anders bepaalt, belet de toepassing van een bepaling van dit boek niet de toepassing van andere bepalingen van dit boek, van andere delen van dit Wetboek of van andere wetten."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"}],"actor":{"text":"Anyone applying Book 6 to a fact giving rise to liability.","evidenceIds":["e1"]},"action":{"text":"Applying a Book 6 provision does not exclude applying other provisions of Book 6, other parts of the Civil Code or other laws.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless the law or the contract provides otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"Book 6 applies only to facts giving rise to liability that occurred after the Act of 7 February 2024 entered into force (1 January 2025 per the Justel header), not to future consequences of earlier facts (Act art. 44).","evidenceIds":["e2","e3","e4"]}],"limitations":["Split in LR5 from lk-1034cfc3-efc6-4378-b8fb-66d242f7b641; passage p-85177db561baa04e1858b5e6 (art. 6.2); art. 44 (p-5c1b86978080b012ff456302) and the Justel header (p-6b3cd3df0a6fc1feb985525f) for the temporal scope.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (civil-code-book-6-extracontractual-liability-2024, Justel Dutch text of the Act, not a consolidation); its Justel header gives publication on 1 July 2024 and entry into force on 1 January 2025. The archived Act of 22 July 2026 does not amend Book 6; other later amendments and force on 16 December 2026 were not verified. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Other laws therefore keep applying alongside Book 6, for example the limited liability of employees under art. 18 of the Employment Contracts Act 1978 (lk-bd45fcae-a818-4a8a-9c71-895ba921368c; see lk-3f2939f6-96f3-4e51-894a-1451b3282d8d). Concurrence of extracontractual and contractual liability between contracting parties is art. 6.3 (lk-467d1302-13b3-40a2-809a-61b16b5cea63).","LR5 improvement 2026-12-16: split from the compound record lk-1034cfc3-efc6-4378-b8fb-66d242f7b641, which two blind Opus initial reviews (run-lr5-opus-w8-dd99-a and -b, package lp-dd99fb59434685f02b2b3c8b) found bundled independently amendable rules; this record states the non-exclusive operation of Book 6 (art. 6.2). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1034cfc3-efc6-4378-b8fb-66d242f7b641","evidenceIds":["e1"],"note":"Atomic successor: art. 6.2 of Book 6."},{"type":"DEPENDS_ON","target":"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08","evidenceIds":["e2"],"note":"Applies only within the temporal scope of Book 6 (Act of 7 February 2024 art. 44)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6.2, Art. 44."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7ff25404-8484-49ff-8d46-30249488ccb8

- inputSha256: `696aab5041877654b6bd43e9e79a208c2880431919edc72ab75e194a2224ec16`
- dependencyDigests: `{}`
- passages: civil-code-book-8-evidence-2019/p-61c17408840e34f83fe33673 (context), civil-code-book-8-evidence-2019/p-498a3c8deb1d6748282b93af (cited), civil-code-book-8-evidence-2019/p-73c2c6d0caa0e7423431d2df (context), civil-code-book-8-evidence-2019/p-03bb769e7e8e017a42b50c74 (context), civil-code-book-8-evidence-2019/p-cba0ef3347d569e175c31ff0 (cited), civil-code-book-8-evidence-2019/p-d03cf6d4da045900a87c2d27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7ff25404-8484-49ff-8d46-30249488ccb8","kind":"definition","title":"Civil Code Book 8 art. 8.11 §§ 2-3: an enterprise’s accounting has legal evidential value against another enterprise only where both accounts agree, none against non-enterprises, and may be invoked against the enterprise itself","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"De boekhouding van een onderneming heeft slechts een wettelijke bewijswaarde tegen een andere onderneming indien de vermeldingen in de boekhouding van de onderscheiden partijen overeenstemmend zijn."},{"id":"e2","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"In alle andere gevallen oordeelt de rechter vrij over de bewijswaarde van de boekhouding."},{"id":"e3","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"De boekhouding van een onderneming levert geen wettelijke bewijswaarde op tegen personen die geen onderneming zijn."},{"id":"e4","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"Deze boekhouding mag niet ten nadele van die onderneming worden gesplitst, behalve wanneer ze niet op regelmatige wijze gehouden is."},{"id":"e5","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"De rechter kan op verzoek of ambtshalve in de loop van een geding overlegging bevelen van het geheel of van een gedeelte van de boekhouding van een onderneming"},{"id":"e6","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"De boekhouding van een onderneming mag worden ingeroepen tegen deze onderneming."},{"id":"e7","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-498a3c8deb1d6748282b93af","quote":"De rechter kan daarbij maatregelen opleggen om de vertrouwelijkheid van de desbetreffende stukken te vrijwaren."},{"id":"e8","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-cba0ef3347d569e175c31ff0","quote":"Inwerkingtreding : 1 november 2020"}],"actor":{"text":"An enterprise relying on its accounting as evidence, and courts assessing it.","evidenceIds":["e1"]},"action":{"text":"The accounting has legal evidential value against another enterprise only if both parties’ accounting entries agree; otherwise the judge assesses it freely; it has no legal evidential value against non-enterprises; it may be invoked against the enterprise and not split to its detriment unless irregularly kept.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"The judge may order production of all or part of the accounting relating to the dispute, with confidentiality measures.","evidenceIds":["e5","e7"]}],"limitations":["Research package rq-0bafa4566b03525f124c5518b7d4f375.","Civil Code Book 8 (Act of 13 April 2019), in force 1 November 2020 according to the archived Justel header; the archived consolidation is updated to 29 March 2024. Later amendment: see the LR5 improvement line; other later amendments were not checked.","Flie does not keep the company’s accounting; the relevance is indirect (exports used as accounting supporting documents). Accounting obligations themselves are in Code of Economic Law arts. III.82 ff. (separate propositions).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: The Act of 22 July 2026 (civil-code-book-7-act-2026) art. 10 (p-a43a88d6504c57cf2c883aae) deletes from art. 8.11, § 1, first paragraph the words 'zoals omschreven in artikel I.1, eerste lid, van het Wetboek economisch recht', and art. 4 (p-43f07fcde6a29a10b138c42c) inserts Civil Code art. 1.13, under which onderneming means any person within the meaning of Code of Economic Law art. I.8, 39° (economic-law-code-2013, p-225c6129bd1ec0e7c707cc0c: any natural or legal person that durably pursues an economic goal, and its associations). Both take effect on 1 September 2027 (art. 50, p-a1b1b703e0b194d9db44abbe: first day of the twelfth month after publication; published 23 September 2026, Justel header p-da7fd04b0ab41bd3c847781a). §§ 2 and 3 themselves are not amended, but from that date who counts as an enterprise under them follows the new definition. The archived Book 8 consolidation (updated to 29 March 2024) does not yet show this change."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 8.11."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### economic-law-code-2013 p-b20ddfa76729baac29d8b7df (context by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7)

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

### economic-law-code-2013 p-dd329d209ce47abc3168075b (cited by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7)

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

### economic-law-code-2013 p-ba3fe9634502f75f91ab8344 (cited by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7)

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

### economic-law-code-2013 p-079af55e27f611c7eedc1011 (context by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7)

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

### economic-law-code-2013 p-a2558c21d2d67dfdad41813b (cited by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7)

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

### economic-law-code-2013 p-6a477824d9305f5fd7385fb1 (context by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7)

```text
Art. IX.9. [1 Voor de producten bestemd voor consumenten zijn de etikettering en de informatie die dwingend voorgeschreven zijn bij dit boek en bij zijn uitvoeringsbesluiten, de gebruiksaanwijzingen en de garantiebewijzen minstens gesteld in een voor de gemiddelde consument begrijpelijke taal, gelet op het taalgebied waar de producten of diensten op de markt worden gebracht. Ten aanzien van de andere producten geldt dezelfde verplichting behalve indien de besluiten die ter uitvoering van de artikelen IX.4 en IX.5 genomen worden, in afwijkende voorwaarden voorzien.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-19a2c80065603be6ebfb10e5 (context by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7)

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

### economic-law-code-2013 p-a30738163014614f6839f9d0 (cited by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7)

```text
Art. IX.1. [1 Dit boek beoogt voornamelijk de bescherming van de veiligheid van de gebruiker en de omzetting van de Richtlijn 2001/95/EG van 3 december 2001 van het Europees Parlement en de Raad inzake de algemene productveiligheid.
Ten aanzien van producten en diensten waarvoor specifieke reglementering inzake veiligheid geldt, is dit boek alleen van toepassing voor de risico's die niet gereglementeerd worden in die specifieke reglementering.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-badc45cbcb7b8c73777959cb (context by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7)

```text
Art. IX.2. [1 De producenten zijn gehouden uitsluitend veilige producten op de markt te brengen en veilige diensten aan te bieden.]1
----------
(1)<Ingevoegd bij W 2013-04-25/10, art. 3, 004; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 4)>
```

### economic-law-code-2013 p-a783c52c4ac285f4112a67b8 (context by lk-06db70dd-0142-40bb-afba-ecd3eabc3f21, lk-0cf59e71-33a7-4d57-b2d8-9a0a3dd97a78, lk-63a50c8e-cc4d-4c27-b668-1915feb58224, lk-683792ff-44cf-446d-baca-24f1f24535e7)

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

### civil-code-book-8-evidence-2019 p-dc9f4e31f30b4eb1fe67ace0 (context by lk-080081fe-ee96-480e-831f-e59fa3bcdfb8)

```text
Art. 8.19. Ontkenning van handschrift of handtekening
Tenzij de wet anders bepaalt, kan de partij tegen wie men zich erop beroept, haar handschrift of haar handtekening evenwel ontkennen. De erfgenamen of rechtverkrijgenden van een partij kunnen het handschrift of de handtekening van hun rechtsvoorganger eveneens ontkennen of verklaren dat zij dat handschrift of die handtekening niet kennen. In die gevallen moet de echtheid van het handschrift worden onderzocht, zulks overeenkomstig de artikelen 883 en volgende van het Gerechtelijk Wetboek.
```

### civil-code-book-8-evidence-2019 p-8853b977b123015a6b882a96 (cited by lk-080081fe-ee96-480e-831f-e59fa3bcdfb8)

```text
Art. 8.20. Vereist aantal originelen voor een onderhandse akte
De onderhandse akte die een wederkerig contract vaststelt, levert slechts een bewijs op indien zij opgemaakt is in zoveel originelen als er partijen zijn die een onderscheiden belang hebben.
In elk origineel moet vermeld worden hoeveel originelen zijn opgemaakt. Hij die het contract, zelfs gedeeltelijk, heeft uitgevoerd, kan het ontbreken van een voldoende aantal originelen of van de vermelding van het aantal ervan niet inroepen.
De vereiste van meervoudige originelen wordt geacht vervuld te zijn voor de contracten in elektronische vorm wanneer het geschrift is opgemaakt overeenkomstig artikel 8.1, 1°, en het procedé iedere partij de mogelijkheid biedt over een schriftelijk exemplaar te beschikken of toegang ertoe te hebben.
Wanneer een onderhandse akte nietig is wegens niet-naleving van de regels opgelegd in de eerste twee leden van dit artikel, komt zij in aanmerking als een begin van bewijs door geschrift indien zij voldoet aan de voorwaarden bedoeld in artikel 8.1, 7° van dit boek.
De regels opgelegd in de eerste twee leden zijn niet van toepassing op contracten afgesloten via briefwisseling, hetzij verstuurd via de post, hetzij elektronisch.
```

### civil-code-book-8-evidence-2019 p-e660da28dda12ef184669002 (context by lk-080081fe-ee96-480e-831f-e59fa3bcdfb8)

```text
Art. 8.21. Rechtshandeling houdende een eenzijdige verbintenis tot betalen
Ongeacht de waarde van de rechtshandeling en zonder afbreuk te doen aan de uitzonderingen bepaald in de wet, levert de eenzijdige verbintenis om een geldsom te betalen of een zekere hoeveelheid vervangbare zaken te leveren enkel een bewijs op indien zij de handtekening bevat van de persoon die zich verbindt, alsmede de vermelding, door hemzelf geschreven, van de som of van de hoeveelheid voluit in letters uitgedrukt. Iedere overeenkomst die afwijkt van deze regel is nietig.
```

### civil-code-book-8-evidence-2019 p-03bb769e7e8e017a42b50c74 (context by lk-080081fe-ee96-480e-831f-e59fa3bcdfb8, lk-18ceea55-a37d-41aa-bd73-e99e0ca8790d, lk-7ff25404-8484-49ff-8d46-30249488ccb8)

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

### civil-code-book-8-evidence-2019 p-cba0ef3347d569e175c31ff0 (cited by lk-080081fe-ee96-480e-831f-e59fa3bcdfb8, lk-18ceea55-a37d-41aa-bd73-e99e0ca8790d, lk-7ff25404-8484-49ff-8d46-30249488ccb8)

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

### civil-code-book-8-evidence-2019 p-d03cf6d4da045900a87c2d27 (context by lk-080081fe-ee96-480e-831f-e59fa3bcdfb8, lk-18ceea55-a37d-41aa-bd73-e99e0ca8790d, lk-7ff25404-8484-49ff-8d46-30249488ccb8)

```text
Inhoudstafel
Boek 8. - Bewijs
Hoofdstuk 1. Algemene bepalingen
Afdeling 1. Definities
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

### economic-law-code-2013 p-85724492a5e3d68c6c013407 (cited by lk-11c5a720-00db-43e6-809b-2615f23efd51, lk-4865ff1f-c0b9-40fe-85dd-d312d311e2e6)

```text
Art. III.83.[1 [2 De boekhouding van boekhoudplichtige ondernemingen omvat al hun verrichtingen, bezittingen, en rechten van welke aard ook, en hun vorderingen, schulden en verplichtingen van welke aard ook. De boekhouding van de boekhoudplichtige ondernemingen in de zin van artikel III.82, � 1, eerste lid, 1�, omvat deze gegevens evenwel uitsluitend wat betreft hun zelfstandige beroepsactiviteit; de eigen middelen die voor deze beroepsactiviteit worden aangewend, worden afzonderlijk vermeld.]2
Indien een [2 boekhoudplichtige onderneming]2 onderscheiden [2 activiteiten]2 uitoefent, wordt voor elk van die activiteiten een afzonderlijk systeem van rekeningen aangelegd.
Wanneer het bedrijf van een [2 boekhoudplichtige onderneming]2 ook werkzaamheden omvat die zij als zaakvoerder of deelgenoot in een [2 vennootschap zonder rechtspersoonlijkheid]2 verricht, wordt haar boekhouding derwijze aangepast dat ze naar het voorschrift van het eerste lid volledig is, zowel wat betreft de betrekkingen met derden als wat betreft de rekening en verantwoording die door de deelgenoten onderling of door zaakvoerder en deelgenoten aan elkaar moet worden gedaan.]1 [2 De rekeningen van vennootschappen zonder rechtspersoonlijkheid worden door de zaakvoerders of deelgenoten in hun eigen boekhouding opgenomen volgens de proportionele integratiemethode.]2
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 80, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-20d2b5d2db5167c80425bfb6 (cited by lk-11c5a720-00db-43e6-809b-2615f23efd51, lk-4865ff1f-c0b9-40fe-85dd-d312d311e2e6)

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

### economic-law-code-2013 p-27598813d5bf32fcd71fcd68 (context by lk-11c5a720-00db-43e6-809b-2615f23efd51, lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
Tekst
BOEK I. - Definities
Titel 1. [1 Algemene definities]1
----------
(1)<Ingevoegd bij W 2013-11-07/33, art. 2, 006; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 5)>
```

### economic-law-code-2013 p-098d024696723d298aad7a76 (cited by lk-11c5a720-00db-43e6-809b-2615f23efd51, lk-61ecc235-7088-42b1-831c-436f5138a34f)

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

### economic-law-code-2013 p-27ceb1588b732a9e8f9eae5e (cited by lk-11c5a720-00db-43e6-809b-2615f23efd51, lk-61ecc235-7088-42b1-831c-436f5138a34f)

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

### economic-law-code-2013 p-1efe7094e9cea2b38e9d4ca1 (context by lk-11c5a720-00db-43e6-809b-2615f23efd51, lk-61ecc235-7088-42b1-831c-436f5138a34f)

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

### civil-code-book-8-evidence-2019 p-61c17408840e34f83fe33673 (context by lk-18ceea55-a37d-41aa-bd73-e99e0ca8790d, lk-7ff25404-8484-49ff-8d46-30249488ccb8)

```text
Art. 8.10. Bewijs van eenzijdige rechtshandelingen
In afwijking van artikel 8.9 en onder voorbehoud van de uitzonderingen bepaald in de wet, kan het bewijs van een eenzijdige rechtshandeling met alle bewijsmiddelen worden geleverd.
De datum van de eenzijdige rechtshandeling wordt geregeld door artikel 8.22.
Het bewijs van een rechtshandeling houdende een eenzijdige verbintenis tot betalen waarbij een persoon zich tegenover een andere verbindt om hem een geldsom te betalen of hem een zekere hoeveelheid vervangbare zaken te leveren, is onderworpen aan artikel 8.21.
```

### civil-code-book-8-evidence-2019 p-498a3c8deb1d6748282b93af (cited by lk-18ceea55-a37d-41aa-bd73-e99e0ca8790d, lk-7ff25404-8484-49ff-8d46-30249488ccb8)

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

### civil-code-book-8-evidence-2019 p-73c2c6d0caa0e7423431d2df (context by lk-18ceea55-a37d-41aa-bd73-e99e0ca8790d, lk-7ff25404-8484-49ff-8d46-30249488ccb8)

```text
Art. 8.12. Onmogelijkheid om te bewijzen
De in artikel 8.9 bedoelde regels lijden uitzondering in geval van materiële of morele onmogelijkheid zich een akte te verschaffen of indien het gebruikelijk is geen akte op te stellen.
Hetzelfde geldt wanneer de akte verloren is gegaan door overmacht.
```

### civil-code-book-6-extracontractual-liability-2024 p-081a4372b3bb2dd5305f326c (context by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2)

```text
Art. 6.51. Vergoedbare schade
§ 1. De schadeloosstelling die uit hoofde van deze afdeling kan worden bekomen, dekt de schade toegebracht aan personen, met inbegrip van morele schade en, onder voorbehoud van de hiernavolgende bepalingen, de schade toegebracht aan goederen.
§ 2. Schade toegebracht aan goederen levert alleen grond tot schadeloosstelling op indien de goederen gewoonlijk bestemd zijn voor gebruik of verbruik in de privésfeer en door de benadeelde hoofdzakelijk zijn gebruikt voor gebruik of verbruik in de privésfeer.
Schade toegebracht aan het gebrekkig product levert geen grond tot schadeloosstelling op.
Schadeloosstelling voor schade toegebracht aan goederen is slechts verschuldigd onder aftrek van een franchise van vijfhonderd euro.
§ 3. De Koning kan het in paragraaf 2 bepaalde bedrag wijzigen teneinde het in overeenstemming te brengen met de besluiten die de Raad heeft vastgesteld met toepassing van artikel 18.2 van de Richtlijn 85/374/EEG van 25 juli 1985 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake de aansprakelijkheid voor producten met gebreken.
```

### civil-code-book-6-extracontractual-liability-2024 p-5ed3ac0901401908de8200c2 (cited by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2)

```text
Art. 6.52. Verval- en verjaringstermijnen
§ 1. Onverminderd artikel 2277ter van het oud Burgerlijk Wetboek, vervalt het recht van de benadeelde om van de producent schadevergoeding te bekomen uit hoofde van deze afdeling na een termijn van tien jaar, te rekenen van de dag waarop deze het product in het verkeer heeft gebracht, tenzij de benadeelde gedurende die periode op grond van deze afdeling een gerechtelijke procedure heeft ingesteld.
§ 2. Onverminderd artikel 2277ter van het oud Burgerlijk Wetboek, verjaart de rechtsvordering ingesteld op grond van deze afdeling door verloop van drie jaar, te rekenen van de dag waarop de benadeelde redelijkerwijs kennis had moeten hebben van de schade, het gebrek en de identiteit van de producent.
De bepalingen van het oud Burgerlijk Wetboek betreffende schorsing en stuiting van de verjaring zijn op die rechtsvorderingen van toepassing.
```

### civil-code-book-6-extracontractual-liability-2024 p-7acc945cb623d1d13123b6e6 (context by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2)

```text
Art. 6.53. Samenloop met andere aansprakelijkheidsgronden
Deze afdeling laat de rechten die de benadeelde ontleent aan het recht inzake contractuele of buitencontractuele aansprakelijkheid onverlet.
```

### civil-code-1804-limitation-part p-120d20bd69fec184cb5bbd9b (context by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2)

```text
Art. 2277bis. <Ingevoegd bij W 06-08-1993, art. 64>. De rechtsvordering van verzorgingsverstrekkers met betrekking tot de door hen geleverde geneeskundige verstrekkingen, diensten en goederen, daar inbegrepen de vordering wegens bijkomende kosten, verjaart ten overstaan van de patiënt door verloop van een termijn van 2 jaar te rekenen vanaf het einde van de maand waarin deze zijn verstrekt.
Dezelfde bepaling is van toepassing voor geneeskundige verstrekkingen, diensten, goederen en bijkomende kosten welke door de verplegings- en verzorgingsinstelling of door derden werden geleverd of gefaktureerd.
```

### civil-code-1804-limitation-part p-0a9379ce44dc4480fb0560b3 (cited by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2)

```text
Art. 2277ter. <Ingevoegd bij W 2007-04-25/38, art. 216; Inwerkingtreding : 18-05-2007> § 1. Rechtsvorderingen ingesteld door publieke overheden tot vergoeding van de kosten voor maatregelen tot voorkoming en tot het herstel van milieuschade verjaren door verloop van vijf jaar vanaf de dag waarop de maatregelen geheel zijn voltooid of waarop de aansprakelijke persoon is geïdentificeerd, indien die laatstgenoemde datum later is.
De in het eerste lid vermelde rechtsvorderingen verjaren in ieder geval door verloop van dertig jaar vanaf de dag volgend op die waarop het feit dat tot milieuschade heeft geleid, heeft plaatsgevonden.
§ 2. Milieuschade ten gevolge van nucleaire activiteiten of ten gevolge van activiteiten die hoofdzakelijk de landsverdediging of de internationale veiligheid dienen, alsook milieuschade ten gevolge van oorlogshandelingen, vijandelijkheden, burgeroorlog, oproer of milieuschade ten gevolge van een natuurverschijnsel dat uitzonderlijk, onontkoombaar en onafwendbaar is, of milieuschade ten gevolge van activiteiten die uitsluitend tot doel hebben bescherming te bieden tegen natuurrampen, valt niet onder het toepassingsgebied van dit artikel.
```

### civil-code-1804-limitation-part p-5a40f213e4725ed835df6c0e (context by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2)

```text
Art. 2278.De verjaringen waarover in de artikelen van deze afdeling gehandeld wordt, lopen tegen minderjaringen en [1 personen beschermd krachtens artikel 492/1]1; behoudens hun verhaal op hun [1 voogd of bewindvoerder ]1.
----------
(1)<W 2013-03-17/14, art. 146, 013; Inwerkingtreding : 01-09-2014 (W 2014-05-12/02, art. 22)>
```

### civil-code-book-6-extracontractual-liability-2024 p-6b217f247c9efd8befe8ca49 (context by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2)

```text
Art. 6.40. Bevel of verbod
Bij vaststaande of ernstig dreigende schending van een wettelijke regel die een bepaald gedrag voorschrijft, kan de rechter, op vordering van een partij die aantoont hierdoor een aantasting van een van zijn zaken of van zijn fysieke integriteit te zullen lijden, een bevel of verbod opleggen dat erop gericht is deze wettelijke bepaling te doen naleven.
HOOFDSTUK 7. - Bijzondere aansprakelijkheidsregimes
Afdeling 1. - Aansprakelijkheid voor gebrekkige producten
```

### civil-code-book-6-extracontractual-liability-2024 p-51b8e7c0c9bc2c9c0d3f0e6a (cited by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2, lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696)

```text
Art. 6.41. Beginsel
De producent is aansprakelijk voor de schade veroorzaakt door een gebrek in zijn product.
```

### civil-code-book-6-extracontractual-liability-2024 p-8fe27332304e4529be7f7d94 (cited by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2, lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696)

```text
Art. 6.42. Product
Onder "product" wordt verstaan elk lichamelijk roerend goed, ook indien het een bestanddeel vormt van een ander roerend of onroerend goed, of indien het door bestemming onroerend is geworden.
Onder product wordt ook elektriciteit verstaan.
```

### civil-code-book-6-extracontractual-liability-2024 p-71a8a7aef831473e18fa9c96 (context by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2, lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696)

```text
Art. 6.54. Samenloop met sociale zekerheidstelsels
Uitkeringsgerechtigden uit hoofde van een regeling inzake sociale zekerheid, arbeidsongevallenvergoeding of beroepsziektenverzekering blijven, ook met betrekking tot schadeloosstelling voor schade die door deze afdeling wordt gedekt, onderworpen aan de wettelijke bepalingen betreffende bedoelde regeling.
In zoverre de schade niet wordt vergoed uit hoofde van een regeling bedoeld in het eerste lid, hebben die uitkeringsgerechtigden het recht, op grond van deze afdeling, schadevergoeding te vorderen, mits zij tegen de aansprakelijke persoon een vordering naar gemeen recht kunnen instellen.
De personen of instellingen die, op grond van de in het eerste lid genoemde regelingen, uitkeringen hebben gedaan aan hen die schade hebben geleden welke door deze afdeling wordt gedekt, of aan hun rechtverkrijgenden, kunnen overeenkomstig deze afdeling tegen de producent het regresrecht uitoefenen dat hun door die regelingen wordt toegekend.
```

### civil-code-book-6-extracontractual-liability-2024 p-256d14015834de5090430f52 (cited by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2, lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696)

```text
Art. 6.55. Kernenergie
Deze afdeling is niet van toepassing op de vergoeding van schade gedekt door de wet van 22 juli 1985 betreffende de wettelijke aansprakelijkheid op het gebied van de kernenergie, alsmede door de ter uitvoering van die wet genomen besluiten.".
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1. - Wijzigingen van het Burgerlijk Wetboek
```

### civil-code-book-6-extracontractual-liability-2024 p-eb71f9c62f562492e056cd2c (context by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2, lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696)

```text
Art. 3. In artikel 5.89 van het Burgerlijk Wetboek wordt paragraaf 2 opgeheven.
```

### civil-code-book-6-extracontractual-liability-2024 p-5c1b86978080b012ff456302 (cited by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2, lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696, lk-7d2f52b5-dedf-4ec1-b096-ef7106c690ec)

```text
Art. 44. De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet.
Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-6-extracontractual-liability-2024 p-b2596cb3964db4383b81eb82 (cited by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2, lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696, lk-7d2f52b5-dedf-4ec1-b096-ef7106c690ec)

```text
Art. 45. Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
```

### civil-code-book-6-extracontractual-liability-2024 p-53ad92b1a8315d5f54608528 (context by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3213 Integraal Verslag: 1 februari 2024.
```

### civil-code-book-6-extracontractual-liability-2024 p-252f6a2654b7b6b762bb0ba3 (context by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2, lk-467d1302-13b3-40a2-809a-61b16b5cea63, lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696, lk-7d2f52b5-dedf-4ec1-b096-ef7106c690ec)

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
Dossiernummer : 2024020718
Naar boven
Naar boven
```

### civil-code-book-6-extracontractual-liability-2024 p-6b3cd3df0a6fc1feb985525f (cited by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2, lk-467d1302-13b3-40a2-809a-61b16b5cea63, lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696, lk-7d2f52b5-dedf-4ec1-b096-ef7106c690ec)

```text
Titel
2024001600
7 FEBRUARI 2024. - Wet houdende boek 6 "Buitencontractuele aansprakelijkheid" van het Burgerlijk Wetboek
Bron: Justitie
Publicatie: 1 juli 2024
Nummer: 2024001600
bladzijde: 79393
Dossiernummer: 2024-02-07/18
Inwerkingtreding : 1 januari 2025
Deze tekst heeft de volgende teksten gewijzigd:
1935021450 1960071501 1964070106 1969021803 1976071205 1980022050 2003002035 2012021063 2014011326 2021040269 1967062604 1991009354 2019A41000 1804032153 2007000663 1987022077 1965040806 2022A32058 2002021488 1968031601 2014009316 2014011239 2019A12565 1926072350 2007007077 1867060850 1991021064 2002A21488
```

### civil-code-book-6-extracontractual-liability-2024 p-1a0a1bad4f2307dbb9de23c1 (context by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2, lk-467d1302-13b3-40a2-809a-61b16b5cea63, lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696, lk-7d2f52b5-dedf-4ec1-b096-ef7106c690ec)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-6-extracontractual-liability-2024 p-d81baa1f4204da378bbfefa8 (cited by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2, lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696, lk-7d2f52b5-dedf-4ec1-b096-ef7106c690ec)

```text
Art. 43. De wet van 25 februari 1991 betreffende de aansprakelijkheid voor produkten met gebreken wordt opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### civil-code-book-6-extracontractual-liability-2024 p-2521a46bc226c54c9b78d9c5 (context by lk-2f3a4f0c-5df1-4e82-98e1-2c5dab0bc7c2)

```text
Art. 42. De artikelen 1382 tot 1386bis van het oud Burgerlijk Wetboek worden opgeheven.
```

### civil-code-book-6-extracontractual-liability-2024 p-85177db561baa04e1858b5e6 (cited by lk-467d1302-13b3-40a2-809a-61b16b5cea63, lk-7d2f52b5-dedf-4ec1-b096-ef7106c690ec)

```text
Art. 6.2. Niet-exclusieve werking
Tenzij de wet of het contract anders bepaalt, belet de toepassing van een bepaling van dit boek niet de toepassing van andere bepalingen van dit boek, van andere delen van dit Wetboek of van andere wetten.
```

### civil-code-book-6-extracontractual-liability-2024 p-d63b41ef1d9c9dbb31a1cc4c (cited by lk-467d1302-13b3-40a2-809a-61b16b5cea63, lk-7d2f52b5-dedf-4ec1-b096-ef7106c690ec)

```text
Art. 6.3. Buitencontractuele en contractuele aansprakelijkheid
§ 1. Tenzij de wet of het contract anders bepaalt, zijn de wettelijke bepalingen inzake buitencontractuele aansprakelijkheid van toepassing tussen medecontractanten.
Indien de benadeelde echter op grond van de buitencontractuele aansprakelijkheid schadeloosstelling voor schade veroorzaakt door de niet-nakoming van een contractuele verbintenis vordert van zijn medecontractant, kan deze medecontractant de verweermiddelen inroepen die voortvloeien uit zijn contract met de benadeelde, uit de wetgeving inzake bijzondere contracten en uit de bijzondere verjaringsregels van toepassing op het contract. Dit is niet het geval bij vorderingen tot schadeloosstelling voor schade als gevolg van een aantasting van de fysieke of psychische integriteit of van een fout begaan met het opzet schade te veroorzaken.
§ 2. Tenzij de wet of het contract anders bepaalt, zijn de wetsbepalingen inzake buitencontractuele aansprakelijkheid van toepassing tussen de benadeelde en de hulppersoon van zijn medecontractanten.
Indien de benadeelde echter op grond van de buitencontractuele aansprakelijkheid schadeloosstelling voor schade veroorzaakt door de niet-nakoming van een contractuele verbintenis vordert van een hulppersoon van zijn medecontractant, kan deze laatste dezelfde verweermiddelen inroepen als zijn opdrachtgever op grond van paragraaf 1 kan inroepen met betrekking tot de verbintenissen aan de uitvoering waarvan de hulppersoon meewerkt.
De hulppersoon kan eveneens de verweermiddelen inroepen die hij zelf in dit verband tegen zijn medecontractant kan inroepen op grond van paragraaf 1.
Afdeling 3. - Rechtspersonen
```

### civil-code-book-6-extracontractual-liability-2024 p-14b82c705a9619f2b4d14511 (context by lk-467d1302-13b3-40a2-809a-61b16b5cea63)

```text
Art. 6.4. Gelijke behandeling van rechtspersonen en natuurlijke personen
Tenzij de wet anders bepaalt, zijn de bepalingen van dit boek van toepassing op zowel private en publieke rechtspersonen als natuurlijke personen.
HOOFDSTUK 2. - Feiten die tot aansprakelijkheid leiden
Afdeling 1. - Aansprakelijkheid voor eigen daad
Onderafdeling 1. - Fout
```

### contractor-recognition-act-1991 p-e8b1d2bd779466d385ff8a88 (context by lk-46a38151-a675-48fe-9b4b-13966d55d015)

```text
Art. 18. § 1. Elke erkenning blijft slechts gelden tot op het ogenblik van de herziening ervan.
§ 2. De Koning kan steeds beslissen tot een algemene herziening van alle erkenningen van alle aannemers.
§ 3. Tot individuele herziening van alle erkenningen van een aannemer wordt overgegaan :
1° om de vijf jaar en voor het eerst na een periode van vijf jaar te rekenen van het verkrijgen van de eerste erkenning;
2° op initiatief van (de Gewestregering) of van de Commissie, wanneer zij kennis hebben van gegevens waaruit blijkt dat de aannemer niet meer voldoet aan de voorwaarden gesteld in artikel 4, § 1, 1°, 2°, 3°, 5° en 6°; <W 1994-09-19/38, art. 2, 003; Inwerkingtreding : 01-01-1994>
3° op initiatief van (de Gewestregering) of van de Commissie bij wijziging van de rechtspersoon, maatschappelijke vorm en bij stopzetting van de activiteit van de aannemer. <W 1994-09-19/38, art. 2, 003; Inwerkingtreding : 01-01-1994>
§ 4. Tot individuele herziening van één of meerdere erkenningen van een aannemer kan worden overgegaan, op initiatief van (de Gewestregering) of van de Commissie, bij elke wijziging, uitbreiding of overdracht van een erkenning, uitgezonderd bij aanvragen tot het verkrijgen van een voorlopige erkenning. <W 1994-09-19/38, art. 2, 003; Inwerkingtreding : 01-01-1994>
§ 5. Wanneer de Commissie in haar advies over de herzieningen bedoeld in de §§ 2 tot 4 een klasseverlaging voorstelt of adviseert geen nieuwe erkenning te verlenen, wordt de betrokken aannemer, nadat het advies hem werd betekend per aangetekend schrijven, in de mogelijkheid gesteld om gehoord te worden. Het definitief advies van de Commissie moet antwoorden op de verweermiddelen van de aannemer.
HOOFDSTUK VI. - Klasseverlaging, schorsing en intrekking van de erkenning.
```

### contractor-recognition-act-1991 p-67fa96584fcc4d0d570a0340 (cited by lk-46a38151-a675-48fe-9b4b-13966d55d015)

```text
Art. 19.§ 1. (De Gewestregering) kan, na advies van de Commissie, de klasseverlaging of de schorsing van een of meerdere erkenningen van een aannemer uitspreken : <W 1994-09-19/38, art. 2, 003; Inwerkingtreding : 01-01-1994>
1° Wanneer door de opdrachtgevers van werken in de zin van artikel 2 bij de Commissie een klacht wordt ingediend die betrekking heeft op een erkend aannemer en waarbij deze een van de volgende feiten ten laste wordt gelegd :
a) niet-naleving van de voorwaarden der gesloten overeenkomsten;
b) grove fout in de uitvoering van de werken;
c) afgifte van valse verklaringen bij het verstrekken van inlichtingen in het raam van de beoordeling van de voorwaarden die bij het gunnen van de opdracht werden gesteld;
d) [1 niet-naleving van het verbod op handelingen, overeenkomsten of afspraken die de normale mededingingsvoorwaarden kunnen vertekenen, zoals respectievelijk voorzien in artikel 5 van de wet betreffende de overheidsopdrachten, in artikel 10 van de wet defensie en veiligheid en in artikel 25, § 2, van de wet betreffende de concessies, met inbegrip van de daden van omkoping die strafbaar worden gesteld door de artikelen 246, 247, 250 en 251 van het Strafwetboek;]1
e) [1 het niet-nakomen tijdens de uitvoering van een overheidsopdracht van een van de verplichtingen bedoeld in artikel 7, eerste lid, van de wet betreffende de overheidsopdrachten; in artikel 41, §§ 1 en 3, van de wet defensie en veiligheid en in artikel 27, eerste lid, van de wet betreffende de concessies;]1
2° Wanneer (de Gewestregering) of de Commissie kennis heeft van officiële gegevens waaruit blijkt dat de aannemer : <W 1994-09-19/38, art. 2, 003; Inwerkingtreding : 01-01-1994>
a) niet meer voldoet aan de voorwaarden, vermeld onder artikel 4, § 1, 4°, a), en 7°;
b) valse verklaringen heeft afgelegd ter gelegenheid van het indienen van een aanvraag tot erkenning;
c) de in artikel 17 voorgeschreven meldingsplicht niet heeft nageleefd.
§ 2. Wanneer de aannemer, na daartoe te zijn aangemaand, binnen een termijn van zestig dagen, geen of onvolledig gevolg heeft gegeven aan het verzoek van de Commissie tot overlegging in het raam van de artikelen 18 en 19 van alle nuttig geachte inlichtingen en bescheiden, wordt zijn erkenning door (de Gewestregering) geschorst. <W 1994-09-19/38, art. 2, 003; Inwerkingtreding : 01-01-1994>
§ 3. (De Gewestregering) kan, na advies van de Commissie, de intrekking van een of meer erkenningen van een aannemer uitspreken of een aannemer uitsluiten van overheidsopdrachten [1 en concessies]1 in de gevallen bepaald bij § 1, 1°, b, d en e, en 2°, a en b. <W 1994-09-19/38, art. 2, 003; Inwerkingtreding : 01-01-1994>
§ 4. De overeenkomstig § 1, 1° en 2°, en § 2 toe te passen maatregelen worden door de Commissie in een met redenen omkleed advies aan (de Gewestregering) voorgesteld, nadat de aannemer kennis heeft kunnen nemen van de hem ten laste gelegde feiten en in de mogelijkheid gesteld werd om in zijn verweermiddelen gehoord te worden. <W 1994-09-19/38, art. 2, 003; Inwerkingtreding : 01-01-1994>
De beslissing van (de Gewestregering) wordt met redenen omkleed en aan de aannemer betekend per aangetekend schrijven. Zij wordt tevens bij uittreksel bekendgemaakt in het Belgisch Staatsblad. <W 1994-09-19/38, art. 2, 003; Inwerkingtreding : 01-01-1994>
----------
(1)<W 2016-06-17/18, art. 68, 012; Inwerkingtreding : 30-06-2017>
```

### contractor-recognition-act-1991 p-aa4f6fa2964eeafbefa50fe0 (context by lk-46a38151-a675-48fe-9b4b-13966d55d015)

```text
Art. 19bis.[1 De procedure tot klasseverlaging, schorsing of intrekking van de erkenning, is geschorst totdat de gerechtelijke beslissing in kracht van gewijsde is gegaan of totdat de administratieve beslissing tot oplegging van een administratieve geldboete niet langer vatbaar is voor beroep.]1
----------
(1)<Ingevoegd bij W 2010-06-06/06, art. 20, 008; Inwerkingtreding : 01-07-2011>
```

### economic-law-code-2013 p-d9dbb3b409884e56486ec63e (cited by lk-4865ff1f-c0b9-40fe-85dd-d312d311e2e6)

```text
Art. III.85.[2 � 1.]2 [1 [2 boekhoudplichtige ondernemingen die een onderneming zijn in de zin van artikel I.1, eerste lid, [5 1�,]5 (a) of (c)]2, de vennootschappen onder firma en de gewone commanditaire vennootschappen waarvan de omzet over het laatste boekjaar, exclusief de belasting over de toegevoegde waarde, een door de Koning bepaald bedrag niet overschrijdt, behoeven geen boekhouding te voeren volgens de voorschriften van de artikelen III.83 en III.84, indien zij alle verrichtingen zonder uitstel, getrouw, volledig en naar tijdsorde inschrijven in ten minste drie dagboeken zodanig ingericht dat in bijzonderheden kunnen worden gevolgd :
1� in het eerste, de mutaties in de liquide middelen in contanten of op rekening, met omschrijving van de verrichtingen en afzonderlijke vermelding van onttrekkingen van gelden anders dan ten behoeve van hun bedrijf, alsmede de dagelijkse saldi in contanten;
2� in het tweede, de inkoop- en invoerverrichtingen en de ontvangen diensten met vermelding van het bedrag en van de wijze en de dag van betaling;
3� in het derde, de verkoop- en uitvoerverrichtingen en de geleverde diensten met vermelding van het bedrag en van de wijze en de dag van inning alsmede de onttrekkingen in natura anders dan ten behoeve van hun bedrijf.
Van de onttrekkingen bedoeld in het eerste lid, 1� en 3�, kunnen dagelijks de totale bedragen worden ingeschreven.
Het bedrag, de wijze en de dag van betaling of van inning behoeven niet te worden vermeld in de dagboeken bedoeld in het eerste lid, 2� en 3�, indien deze gegevens voorkomen op de inkoopfacturen of op het dubbel van de verkoopfacturen dan wel op de volledige staten die in de vorm van een rekening leveranciers of rekening klanten worden bijgehouden.]1
[2 � 2. [4 De verenigingen zonder winstoogmerk, de stichtingen en de internationale verenigingen zonder winstoogmerk die niet meer dan ��n van de criteria vermeld in [5 de respectievelijke artikelen 3:47, � 2, en 3:51, � 2, van het Wetboek van vennootschappen en verenigingen]5 overschrijden, behoeven geen boekhouding te voeren volgens de voorschriften van de artikelen III.83 en III.84 wanneer de verrichtingen die betrekking hebben mutaties in contant geld of op rekeningen zonder uitstel, getrouw en volledig en naar tijdsorde ingeschreven worden in een ongesplitst dagboek volgens het model door de Koning bepaald.]4
� 3. Paragraaf 2 is op overeenkomstige wijze van toepassing op de [5 buitenlandse verenigingen zonder winstoogmerk en stichtingen voor wat betreft hun Belgisch bijkantoor]5.]2
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 82, 059; Inwerkingtreding : 01-11-2018>
(3)<W 2019-03-23/06, art. 29, 070; Inwerkingtreding : 01-05-2019>
(4)<W 2019-05-05/19, art. 31, 075; Inwerkingtreding : 29-06-2019>
(5)<W 2020-04-28/06, art. 233, 082; Inwerkingtreding : 06-05-2020>
```

### economic-law-code-2013 p-ddd2a2974a171c7cce45c4b3 (cited by lk-4865ff1f-c0b9-40fe-85dd-d312d311e2e6)

```text
Art. III.87.[1 � 1. De boeken worden per blad genummerd; ze vormen elk in hun soort een doorlopende reeks; ze dragen de vermelding van hun soort, hun plaats in de reeks en de naam, de firmanaam of de bijzondere naam van de onderneming.
� 2. De boeken worden op zodanige wijze gehouden dat de materi�le continu�teit ervan, evenals de regelmatigheid en de onveranderlijkheid van de boekingen zijn verzekerd.
De Koning stelt nadere regels voor het houden en bewaren van de boeken. Hij kan de werkwijze voorgeschreven in artikel III.84, [2 vierde en vijfde]2 lid, vervangen of toestaan dat ze, onder de voorwaarden die Hij bepaalt, wordt vervangen door een andere die de materi�le continu�teit van de boeken evenals de regelmatigheid en de onveranderlijkheid van de boekingen waarborgt.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 83, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-6a79504a037d4e8f25445f86 (cited by lk-4865ff1f-c0b9-40fe-85dd-d312d311e2e6)

```text
Art. III.88.[1 De boeken worden naar tijdsorde bijgehouden, zonder enig wit vak of enige weglating. In geval van correctie moet het oorspronkelijk geschrevene leesbaar blijven.
De [2 boekhoudplichtige ondernemingen]2 moeten hun boeken bewaren gedurende zeven jaar, te rekenen van de eerste januari van het jaar dat op de afsluiting volgt.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 84, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-8a5ddb8ad644715bc9a5b508 (context by lk-4865ff1f-c0b9-40fe-85dd-d312d311e2e6)

```text
Art. III.89.[1 � 1. Elke [2 boekhoudplichtige onderneming]2 verricht, omzichtig en te goeder trouw, ten minste eens per jaar de nodige opnemingen, verificaties, onderzoekingen en waarderingen om op een door haar gekozen datum de inventaris op te maken van al haar bezittingen, en rechten van welke aard ook, en van haar vorderingen, schulden en verplichtingen van welke aard ook, die betrekking hebben op haar bedrijf, en van de eigen middelen daaraan verstrekt. De inventarisstukken worden ingeschreven in een boek. De stukken die wegens hun omvang bezwaarlijk kunnen worden overgeschreven, worden in dat boek samengevat en erbij gevoegd.
� 2. De inventaris wordt ingericht overeenkomstig het rekeningenstelsel van de [2 boekhoudplichtige onderneming]2.
De Koning kan maatstaven voor de waardering van de inventaris bepalen.
Deze paragraaf geldt niet voor de in artikel III.85 bedoelde [2 boekhoudplichtige ondernemingen]2.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 85, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-086e4aa6fc1786cd6e53aab0 (context by lk-4865ff1f-c0b9-40fe-85dd-d312d311e2e6)

```text
Art. III.86. [1 Elke boeking geschiedt aan de hand van een gedagtekend verantwoordingsstuk, waarnaar zij moet verwijzen.
Voor verrichtingen van verkoop en dienstverlening in het klein waarvoor geen factuur vereist is, kan de boeking geschieden door middel van een dagelijkse, gezamenlijke inschrijving.
De Koning stelt nadere regels betreffende de stukken ter verantwoording van de dagelijkse, gezamenlijke inschrijvingen, bedoeld in het tweede lid.
De verantwoordingsstukken worden methodisch opgeborgen en zeven jaar bewaard, in origineel of in afschrift. Stukken die niet strekken tot bewijs jegens derden, worden drie jaar bewaard.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
```

### civil-code-book-6-extracontractual-liability-2024 p-8ef38ee7b5d23f007d509644 (context by lk-4cbc2de3-e97d-4f68-950b-00469e26e052)

```text
Art. 6.46. In het verkeer brenging
Onder "in het verkeer brengen" wordt verstaan de eerste daad waaruit de bedoeling van de producent blijkt om aan het product de bestemming te verlenen die hij aan dat product geeft door overdracht aan derden of door gebruik ten behoeve van laatstgenoemden.
```

### civil-code-book-6-extracontractual-liability-2024 p-d39cc9d5e81be601ff9c9f6f (cited by lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696)

```text
Art. 6.47. Bewijslast
Het bewijs van de schade, van het gebrek en van het oorzakelijk verband tussen het gebrek en de schade moet door de benadeelde worden geleverd.
```

### civil-code-book-6-extracontractual-liability-2024 p-0228f5998925ef0cbc3c5197 (cited by lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696)

```text
Art. 6.48. Gronden van uitsluiting van aansprakelijkheid
De producent is uit hoofde van deze afdeling aansprakelijk, tenzij hij bewijst:
a) dat hij het product niet in het verkeer heeft gebracht;
b) dat het, gelet op de omstandigheden, aannemelijk is dat het gebrek dat de schade heeft veroorzaakt, niet bestond op het tijdstip waarop hij het product in het verkeer heeft gebracht, dan wel dat het gebrek later is ontstaan;
c) dat het product noch voor de verkoop of voor enige andere vorm van verspreiding met een economisch doel van de producent is vervaardigd, noch vervaardigd of verspreid in het kader van de uitoefening van zijn beroep;
d) dat het gebrek een gevolg is van het feit dat het product in overeenstemming is met dwingende overheidsvoorschriften;
e) dat het op grond van de stand van de wetenschappelijke en technische kennis op het tijdstip waarop hij het product in het verkeer bracht, onmogelijk was het bestaan van het gebrek te ontdekken;
f) dat, wat de producent van een onderdeel of de producent van een grondstof betreft, het gebrek te wijten is aan het ontwerp van het product waarvan het onderdeel of de grondstof een bestanddeel vormt, dan wel aan de onderrichtingen die door de producent van dat product zijn verstrekt.
```

### civil-code-book-6-extracontractual-liability-2024 p-a973f6abcbe609f9885a72ae (context by lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696)

```text
Art. 6.43. Producent
Onder "producent" wordt verstaan de fabrikant van een eindproduct, de fabrikant van een onderdeel van een eindproduct, de fabrikant of de producent van een grondstof, alsmede eenieder die zich als fabrikant of producent aandient door zijn naam, zijn merk of een ander herkenningsteken op het product aan te brengen.
```

### civil-code-book-6-extracontractual-liability-2024 p-612b4d53b1c96413dfcbc23c (context by lk-4cbc2de3-e97d-4f68-950b-00469e26e052, lk-6e893595-5fd0-4449-8d1d-e6bf716db696)

```text
Art. 6.49. Hoofdelijke aansprakelijkheid
Indien uit hoofde van deze afdeling verscheidene personen aansprakelijk zijn voor dezelfde schade, is elk van hen, onverminderd het regresrecht, hoofdelijk aansprakelijk.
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

### economic-law-code-2013 p-2449465d7e2f314bfafef126 (cited by lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3)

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

### economic-law-code-2013 p-f66adb3af415ddbfb804cd68 (context by lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3)

```text
Art. VI.104. [1 Verboden is elke met de eerlijke marktpraktijken strijdige daad waardoor een onderneming de beroepsbelangen van een of meer andere ondernemingen schaadt of kan schaden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.104/1. [1 Zijn in het bijzonder oneerlijk in de zin van artikel VI.104, de marktpraktijken van ondernemingen jegens andere ondernemingen die :
1� misleidend zijn in de zin van artikelen VI.105 tot VI.109;
2� agressief zijn in de zin van de artikelen VI.109/1 tot VI.109/3;
3� een daad in de hand werkt die als een overtreding van dit boek of als een inbreuk met toepassing van de artikelen XV.83 tot 86 en XV.126 moet worden beschouwd.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 27, 080; Inwerkingtreding : 01-09-2019>
Afdeling 2. [1 Misleidende marktpraktijken]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 28, 080; Inwerkingtreding : 01-09-2019>
```

### civil-code-book-6-extracontractual-liability-2024 p-c12be7c6df30225ad66203a0 (context by lk-7d2f52b5-dedf-4ec1-b096-ef7106c690ec)

```text
Art. 6.1. Aanvullend recht
De bepalingen van dit boek zijn van aanvullend recht tenzij uit de tekst of de draagwijdte ervan blijkt dat ze geheel of gedeeltelijk een karakter van dwingend recht of van openbare orde hebben.
Afdeling 2. - Samenloop
```

