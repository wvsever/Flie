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
  "seconds": 13.7,
  "detail": "run by the remote factory executor at 2f684b24de0951046b3a2df305a735d1e9e28ff9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at 2f684b24de0951046b3a2df305a735d1e9e28ff9"
 }
]
```

## lk-03695294-0af8-44da-a206-8aded5456f58

- inputSha256: `f8b07a305606ba3c9a58dfc9fbf8b0daf31fcea2cdf335a374abc3ca48a79764`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-61304d5982032b95b02c3d93 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03695294-0af8-44da-a206-8aded5456f58","kind":"obligation","title":"Brussels road works ordinance art. 80 §§ 1-2: the Brussels Government and the municipal college designate officials and staff to supervise the ordinance; they have judicial police status, take an oath and, in the exercise of their mission, may enter the site at any hour of day or night (not a dwelling), call the police, bring experts, question any person and search, consult, copy or take documents against receipt","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"Art. 80. § 1. Onverminderd de bevoegdheden van de politiediensten, stelt de Regering de ambtenaren en gewestelijke personeelsleden aan die bevoegd zijn om toezicht te houden op de uitvoering van onderhavige ordonnantie. Het college van burgemeester en schepenen doet hetzelfde met de gemeentelijke ambtenaren en personeelsleden."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"De ambtenaren en personeelsleden waarvan sprake in het eerste lid, hebben de hoedanigheid van agenten of officieren van de gerechtelijke politie en dienen een eed af te leggen, conform de van kracht zijnde wetten en verordeningen."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"De ambtenaren en personeelsleden bedoeld in § 1 kunnen, in de uitoefening van hun opdracht :"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"op ieder uur van de dag en de nacht, het terrein betreden, op voorwaarde dat het geen woonplaats is in de betekenis van artikel 15 van de Grondwet ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-8316f83e0704611da62bc454","quote":"de politiediensten oproepen om hen bij te staan ;\n3° zich laten vergezellen door experten ;\n4° overgaan tot ieder onderzoek, iedere controle, iedere ondervraging en alle informatie verzamelen, en meer in het bijzonder :\na) iedere persoon ondervragen ;\nb) ieder document of ieder stuk opsporen, raadplegen of opvragen zonder verplaatsing ;\nc) foto's of andere kopieën nemen van de gevraagde documenten, of ze meenemen tegen ontvangstbewijs."}],"actor":{"text":"Regional officials and staff designated by the Brussels Government and municipal officials and staff designated by the college of mayor and aldermen to supervise the ordinance, without prejudice to the powers of the police; persons on the site are subject to these powers.","evidenceIds":["e1","e2"]},"action":{"text":"In the exercise of their supervisory mission: enter the site at any hour of day or night, call the police for assistance, be accompanied by experts, carry out any investigation, check or questioning, question any person, search, consult or demand documents without moving them, and take photographs or copies of requested documents or take them away against receipt.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Entry is allowed only where the place is not a dwelling within the meaning of article 15 of the Constitution.","evidenceIds":["e4"]},{"text":"The officials and staff have the capacity of agents or officers of the judicial police and take an oath in accordance with the laws and regulations in force.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree of 4 April 2019 puts the ordinance in force on 1 October 2019 except for listed provisions (Book II title 4 on coordination, the delegation subsection, arts. 45 and 62, Book VI on appeals, art. 80, § 4, second paragraph, and part of art. 91); art. 80, §§ 1 and 2 is not among them.","What supervising officials may do once they find an infringement (warning or official report, art. 80 § 3) and the entry of warnings and reports in the IT system (art. 80 § 4) are separate successor records.","The ordinance sets no penalty in art. 81 for obstructing these powers; whether other law (for example the Criminal Code) applies to obstruction was not examined.","LR5 improvement 2026-12-16: split from lk-378bea2c-8636-49cf-9c7a-1d557e743d79, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 80, §§ 1 and 2 (designation, status and investigative powers of supervising officials) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-378bea2c-8636-49cf-9c7a-1d557e743d79","evidenceIds":["e1","e3"],"note":"Atomic successor: art. 80, §§ 1-2 (designated supervising officials, judicial police status and investigative powers)."}]}
```

## lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e

- inputSha256: `5d78bf7f6d868ca29998201933c47a235c4e5976d711cba95228504d6760e7ec`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-8e30988cd35e99dc0de78b63 (cited), brussels-road-works-implementing-decree-2019-04-04/p-164e0e36f17cf03645e38fc8 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-roadworks-decree-2019-gazette-annexes/p-f873e140c1824a1ac779e8f9 (context), brussels-roadworks-decree-2019-gazette-annexes/p-23f7e91796f2c00b1673cce3 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-54fe590d714fdbcfb0eb5fb5 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-2a973bc7be88099374f71ada (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 26: for every site on the public road a natural person representing the impétrant(s) is designated as site manager at the latest in the start notice, which gives that person's name, address, telephone number and e-mail address; when road users are in danger, the impétrant, through the site manager, complies with its obligations within a quarter of an hour of being called","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-8e30988cd35e99dc0de78b63","quote":"§ 1er. Pour tous les chantiers, une personne physique chargée de représenter l'impétrant ou les impétrants doit être désignée comme responsable du chantier au plus tard dans l'avis de démarrage de chantier."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-8e30988cd35e99dc0de78b63","quote":"Tout avis de démarrage de chantier renseigne le nom, l'adresse, le numéro de téléphone et l'adresse courriel du responsable du chantier."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-8e30988cd35e99dc0de78b63","quote":"§ 2. En cas de danger pour les usagers de la voirie, l'impétrant, par l'intermédiaire du responsable du chantier, se conforme, dans le quart d'heure où il est fait appel à ce dernier, aux obligations qui lui incombent en vertu de l'ordonnance et du présent arrêté."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-23f7e91796f2c00b1673cce3","quote":"§ 1. Voor alle bouwplaatsen moet uiterlijk in het bericht van"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-23f7e91796f2c00b1673cce3","quote":"In elk bericht van opstarting van de bouwplaats worden de naam, het"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-54fe590d714fdbcfb0eb5fb5","quote":"§ 2. In geval van gevaar voor de weggebruikers zal de verzoeker via"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-54fe590d714fdbcfb0eb5fb5","quote":"de verantwoordelijke voor de werken binnen het kwartier nadat deze"}],"actor":{"text":"The impétrant(s) of a site on the Brussels public road and the site manager (responsable du chantier) it designates.","evidenceIds":["e1","e4"]},"action":{"text":"The impétrant designates a natural person as site manager to represent it and gives that person's name, address, telephone number and e-mail address in the start notice.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"Applies to all sites.","evidenceIds":["e1"]}],"timing":[{"text":"Designation at the latest in the start notice (avis de démarrage de chantier).","evidenceIds":["e1","e5"]},{"text":"In case of danger to road users, compliance through the site manager within a quarter of an hour of the call.","evidenceIds":["e3","e7","e8"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 26 to 30 (p-8e30988cd35e99dc0de78b63; art. 27 display panels, p-164e0e36f17cf03645e38fc8, read as context).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","The regulatory register (REG-21d350fa) already records this article from an earlier reading. The site manager's personal contact data are personal data; their retention and visibility must follow Flie's privacy rules.","For Flie: A road-works site in Flie could name the company's site manager and their reachable phone number for the office to copy into the start notice, and remind that the person must be reachable to act within fifteen minutes. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-00664e99-3f23-4496-9a31-94f1619a2c98 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. The Dutch text calls the start notice 'bericht van opstarting van de bouwplaats' and the site manager 'verantwoordelijke voor de werken'. The deadline and form of the start notice itself are in the ordinance of 3 May 2018 and are not recorded here; Flie must not claim that a start notice was filed.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-418079a9-d9db-4ef5-a172-5789419c84a5

- inputSha256: `63cc432d9c2d8642c96c29bfaa67dc2b5604661364848c79bba6674898216dbf`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-502b4d1bfe0bcab228caae5f (context), brussels-road-works-implementing-decree-2019-04-04/p-693bace06edd06251c7763d4 (cited), brussels-road-works-implementing-decree-2019-04-04/p-0ade4ca35bbc08626fb060eb (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-roadworks-decree-2019-gazette-annexes/p-e2e87a6c4f6812c05fb3f4fe (context), brussels-roadworks-decree-2019-gazette-annexes/p-a6c0319c9bf4c831c55a17c7 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-6d6ee8f49894fce66e23ebf7 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-1b432c3a4ea21e667f5db502 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2d5c034c47412483c9ad0af1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-cef10f737ad79ff95ee7ab64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-418079a9-d9db-4ef5-a172-5789419c84a5","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 14: exempt from the programming obligation that ordinance art. 22 places on institutional impétrants are sites not subject to the coordination obligation, sites between two crossroads with a footprint of at most 300 m² on class A0 roads or 2,500 m² on other road classes that are carried out in at most 30 working days, and mobile sites","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"Sont dispensés de programmation les chantiers suivants :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"1° Les chantiers qui ne sont pas soumis à l'obligation de coordination;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"a) dont l'emprise se situe entre deux carrefours et n'excède pas :"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"- 300 m2 pour les voiries de classe A0"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"- 2.500m2 pour les autres classes de voiries ;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"b) qui sont exécutés en 30 jours ouvrables maximum;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-693bace06edd06251c7763d4","quote":"3° Les chantiers mobiles."},{"id":"e8","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-a6c0319c9bf4c831c55a17c7","quote":"De volgende bouwplaatsen zijn vrijgesteld van programmatie:"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-a6c0319c9bf4c831c55a17c7","quote":"1° Bouwplaatsen die niet onder de coördinatieverplichting vallen;"},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-a6c0319c9bf4c831c55a17c7","quote":"3° Mobiele bouwplaatsen."},{"id":"e12","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d5c034c47412483c9ad0af1","quote":"Onder voorbehoud van de in artikel 15, § 3, tweede lid, en in § 2 van het huidig artikel vermelde hypotheses, stellen de institutionele verzoekers de programmatie van hun bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning op vooraleer de oproep tot coördinatie te verzenden of de vergunningsaanvraag in te dienen."},{"id":"e13","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d5c034c47412483c9ad0af1","quote":"De programmatieverplichting heeft geen betrekking op de bouwplaatsen van de institutionele verzoekers betreffende activiteiten die deze verzoekers uitoefenen in een sector met vrije concurrentie, of activiteiten die onder de nationale defensie of de binnenlandse veiligheid vallen."},{"id":"e14","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2d5c034c47412483c9ad0af1","quote":"De Regering mag andere bouwplaatsen van institutionele verzoekers vrijstellen van de programmatieverplichting wegens van hun minieme omvang of omwille van het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats."},{"id":"e15","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"8° Institutionele verzoeker : een van de volgende personen :"}],"actor":{"text":"The institutional impétrant (ordinance art. 2, 8°), which ordinance art. 22, § 1, obliges to programme its sites subject to the execution permit; the exemptions of art. 14 are adopted under art. 22, § 2, second paragraph ('other sites of institutional impétrants').","evidenceIds":["e8","e15","e12","e14"]},"action":{"text":"The listed sites are exempt from programming. Any one of the grounds 1°, 2° or 3° suffices; under 2° the conditions a) and b) are cumulative.","evidenceIds":["e1","e9","e14","e13"]},"conditions":[{"text":"Sites that are not subject to the coordination obligation.","evidenceIds":["e2","e10"]},{"text":"Sites whose footprint lies between two crossroads and does not exceed 300 m² on class A0 roads or 2,500 m² on other road classes, and that are carried out in at most 30 working days.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Mobile sites.","evidenceIds":["e7","e11"]}],"quantities":[{"text":"300 m² (class A0) or 2,500 m² (other classes); 30 working days.","evidenceIds":["e4","e5","e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 13 to 16 (p-502b4d1bfe0bcab228caae5f, p-693bace06edd06251c7763d4, p-0ade4ca35bbc08626fb060eb, p-65a64b3f7d1091881cc476e7).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Road classes A0 to A4 are defined in annex 1, an image not read here; Flie cannot classify a road. 'Chantier mobile' (Dutch 'mobiele bouwplaats') is not defined in the decree or in art. 2 of the archived ordinance (source brussels-public-road-works-ordinance-2018); who must programme and when follows the ordinance (Book II, title 3), not recorded here. The programming obligation itself rests only on institutional impétrants, for their sites subject to the execution permit (ordinance art. 22, § 1, e12); under art. 22, § 2, first paragraph (e13), it does not cover their sites for activities in a sector open to free competition or under national defence or internal security, and art. 22, § 1, also reserves the hyper-coordination case of art. 15, § 3, second paragraph (not examined here). The own site of a non-institutional impétrant, such as a private contractor working for itself, is not programmed at all, so this exemption is irrelevant to it; a contractor is concerned only when it works on an institutional impétrant's site.","For Flie: This is background for the office; no feature is proposed. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-526ff340-70e9-4b4f-b335-b2e953596956 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. Item 1° refers to the coordination obligation of the ordinance's Book II, title 4; the repeal of title 3 (coordination) of the ordinance of 3 July 2008 is deferred in the same way (art. 49, § 1, 7°, a)). How item 1° applies while that title is not in force was not determined.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w21-468c-imp, after blind review run-lr5-opus-w21-468c-b): actor narrowed to the institutional impétrant bound by ordinance art. 22 (quoted, e12 to e15) and the 'mainly ... not examined' remark replaced; the three grounds are stated as alternatives.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-958945b2-0d43-4cb1-b578-bd7e90ec84be

- inputSha256: `7e74596e2b8067f72b71db5b036e1f130d4ba1cf0653240bceb46cbfa4dcd752`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2cec99e5b92639e48b193f36 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ab607145f308f01766a85681 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ff20c5ac6ad70f6daebdb5d8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-958945b2-0d43-4cb1-b578-bd7e90ec84be","kind":"definition","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 2, 14°: 'urgent necessity' means a risk to the integrity of persons, to goods where an imminent stability, hygiene or safety risk is confirmed by an emergency service, recognised expert or road manager, to the continuity of public or emergency services, or to the environment, together with the need to carry out the worksite without delay and without interruption; definitive repaving within five days after the intervention is not an interruption if the zone is provisionally restored","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"14° Dringende noodzakelijkheid : situatie waarin er"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"- hetzij van de integriteit van de personen ;\n- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;"},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;\n- hetzij van de continuïteit van de hulpdiensten ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-ab607145f308f01766a85681","quote":"De aanvrager dient de uitvoeringsverklaring in binnen de hierna bepaalde termijn :\n1° bij spoedeisendheid : ten laatste de eerste werkdag die volgt op het begin van de bouwplaats ;"}],"actor":{"text":"A verzoeker relying on urgent necessity to start works on the Brussels public road without an execution permit; art. 2, 6° defines the verzoeker (French: impétrant) as any person who intends to carry out, carries out or has carried out a worksite, or for whose account a worksite will be, is or was carried out, so both the person executing the works (for example the contractor) and the person for whose account they are carried out. The execution declaration invoking urgency is filed by 'de aanvrager' (the declarant) at the latest on the first working day after the start (art. 49, 1°).","evidenceIds":["e1","e6","e7"]},"action":{"text":"Urgent necessity exists only where one of the listed risks is present and the worksite must be carried out without delay and without interruption.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For risks to goods, the imminent stability, hygiene or safety risk must be confirmed by an emergency service, a recognised expert or the road manager.","evidenceIds":["e2"]},{"text":"For environmental risks, the urgent intervention must prevent the risk or a significant worsening of an infringement already committed.","evidenceIds":["e3"]}],"exceptions":[{"text":"Definitive repaving within five days after the end of the intervention does not count as an interruption, provided the work zone is provisionally restored meanwhile.","evidenceIds":["e4"]}],"timing":[{"text":"Five days for definitive repaving.","evidenceIds":["e4"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (SHA-256 4b17bfff…); Justel records no amendments and no text update. Entry into force: the Justel note under art. 95 and art. 49, § 1 of the implementing decree of 4 April 2019 (archived; proposition lk-13e180eb) put the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set; art. 2 is not among those exceptions. Later amendments were not verified.","The definition matters because urgent works are exempt from the execution permit (art. 11 § 2) but must still be declared, at the latest on the first working day after the start (art. 49). Under art. 51 (read, not quoted) the road manager may contest the urgency at the latest on the working day after the declaration is filed, order the worksite stopped and, where justified, the site restored, or act at the verzoeker's expense.","LR5 improvement 2026-12-16: after final review run-lr5-opus-w21-r1-fa (twin records lk-4417537f and lk-217578b3; verified by the orchestrator) found that translating verzoeker as 'applicant' hides that the verzoeker includes the person carrying out the worksite and the person for whose account it is carried out, the actor states the art. 2, 6° definition (e6) and quotes art. 49, 1° (e7) for the declarant. The formal review no longer binds the new digest and is cleared.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b

- inputSha256: `4ce7a5e49a46c416017d71fd1f348df1a129ce55356dacf1dd5b4fcb0c066e62`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022-recopy-2026-12/p-7d015c0d07c0bb178c489deb (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-76b52eb2522bfce55221e04d (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-cdf145c3b50c9513fd2d00ef (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-4b7c312e6ac4afeb086f5092 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-37e29f8f508b711580483ee2 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-fb2f0c1d4723a3df8543c369 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-e126bd7bc5c04ac737db4779 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b","kind":"definition","title":"Brussels RENOLUTION premium decree of 31 March 2022, art. 1, 9°, and art. 13, 1°, c): the premium invoice is a detailed invoice in the applicant's name (or the owners' association's for common parts) by a qualifying contractor, showing the site address, date, number, contractor's name and legal form, VAT and enterprise number, bank account, address, exact description (quantity and type), unit price excluding VAT with discounts and transport costs, VAT rate, VAT amount, total price and delivery or service date; the application file holds the final invoice(s)","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7°, met vermelding van het adres van de werf en van:"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- de datum van de factuur,"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- het factuurnummer,"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- de naam van de aannemer of de maatschappelijke naam van zijn bedrijf, evenals de vorm ervan,"},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- zijn btw- en ondernemingsnummer,"},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- zijn rekeningnummer,"},{"id":"e7","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- zijn adres,"},{"id":"e8","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- de nauwkeurige beschrijving (hoeveelheid en soort) van de benodigdheden, van de geleverde goederen of van de gepresteerde diensten,"},{"id":"e9","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- de eenheidsprijs exclusief btw in euro, evenals de eventuele kortingen voor contante betaling, reducties, prijsverminderingen, restituties en de transportkosten,"},{"id":"e10","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- het btw-tarief, toegepast op elke maatstaf van heffing,"},{"id":"e11","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-76b52eb2522bfce55221e04d","quote":"- het verschuldigde btw-bedrag,"},{"id":"e12","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"- de totaalprijs,"},{"id":"e13","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-cdf145c3b50c9513fd2d00ef","quote":"- de datum van levering of prestatie;"},{"id":"e14","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-fb2f0c1d4723a3df8543c369","quote":"c) de factuur/uren met de eindafrekening van de in aanmerking komende werken die de aannemer heeft uitgevoerd en waarvoor een premieaanvraag werd ingediend."}],"actor":{"text":"The contractor who invoices works for which the customer will request a Brussels housing-improvement premium; the invoice is filed by the applicant.","evidenceIds":["e1","e14"]},"action":{"text":"The invoice used for the premium is a detailed invoice drawn up by a qualifying contractor (art. 1, 7°) in the name of the applicant or, for works on common parts, of the owners' association, and states the site address and the listed items.","evidenceIds":["e1"]},"conditions":[{"text":"Items the invoice states: invoice date; invoice number; the contractor's name or company name and legal form; its VAT and enterprise number; its bank account number; its address; the exact description (quantity and type) of supplies, goods delivered or services; the unit price excluding VAT in euro with any cash discounts, reductions, price reductions, refunds and transport costs; the VAT rate applied to each taxable base; the VAT due; the total price; the date of delivery or service.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"The application file contains the invoice(s) with the final settlement (eindafrekening) of the eligible works the contractor carried out.","evidenceIds":["e14"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: art. 1, 9° (spanning p-e7e05102350ef088b88c1ff9 and p-7fdcfab887664b4c16f24c37) and art. 13, 1° (p-b615a1f53346bd45a10ce8a5).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23). The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","Several items overlap with the general VAT invoice rules; this decree adds the site address, the bank account and the unit price excluding VAT with discounts as items the administration checks. Whether a structured (electronic) invoice satisfies the item list in the same way was not examined. The register entry records the same list from an earlier reading.","For Flie: Flie could check, as a convenience warning in the office, that an invoice for a customer who said they will apply for this premium carries these items (for example the site address and unit prices excluding VAT), never block the invoice and never state that the premium will be granted. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-renovation-premiums-decree-2022 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-b7416d44-584d-437f-9a61-f2771ff3f5b0

- inputSha256: `679b8b4354420fc23478ce8d080b5943796d540d21e5466ec3ad1cc49ec057d2`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022-recopy-2026-12/p-37e29f8f508b711580483ee2 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-fb2f0c1d4723a3df8543c369 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-e126bd7bc5c04ac737db4779 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-5a389210ac93d9f16a609584 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-ccac41594e081482f4162cf4 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-213d0c814d39bfa7e75a8428 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-92710b72635f8a116b59e7b8 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-4a026f504c1cd17a940e0196 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-a358e6789ae401e884607a95 (context), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-402da4a6569cea385fe2eb03 (cited), brussels-renovation-premiums-decree-2022-recopy-2026-12/p-dfb7c61f4431108ccd5db21c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7416d44-584d-437f-9a61-f2771ff3f5b0","kind":"obligation","title":"Brussels RENOLUTION premium decree of 31 March 2022, arts. 13, 1°, d), and 18: the application file contains proof of payment of the final-settlement invoice(s), and the applicant must respect the legal limits on cash payments of the anti-money-laundering act of 18 September 2017","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-fb2f0c1d4723a3df8543c369","quote":"d) het bewijs van betaling van deze factuur/uren;"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-ccac41594e081482f4162cf4","quote":"Art. 18. De aanvrager dient de regels na te komen die van toepassing zijn op de beperking van de betalingen met contant geld, zoals bepaald in de wet van 18 september 2017 tot voorkoming van het witwassen van geld en de financiering van terrorisme en tot beperking van het gebruik van contanten."},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-4a026f504c1cd17a940e0196","quote":"HOOFDSTUK VI. - Verplichtingen van de aanvrager/begunstigde van de premie"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-402da4a6569cea385fe2eb03","quote":"Art. 22. § 1. Onverminderd de bepalingen van het Strafwetboek of gerechtelijke vervolgingen met toepassing van het koninklijk besluit van 31 mei 1933 betreffende de verklaring af te leggen in verband met subsidies, vergoedingen en toelagen, is de begunstigde van de gestorte tegemoetkoming krachtens dit besluit verplicht de op basis van dit besluit ontvangen bedragen aan het Brussels Hoofdstedelijk Gewest terug te betalen:"},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022-recopy-2026-12","passageId":"p-402da4a6569cea385fe2eb03","quote":"2° in geval van niet-naleving van de verplichtingen ten laste van de aanvrager in overeenstemming met hoofdstuk VI van dit besluit;"}],"actor":{"text":"The premium applicant, who pays the contractor's invoice.","evidenceIds":["e1","e2"]},"action":{"text":"The applicant proves payment of the invoice(s) with the final settlement and respects the rules limiting cash payments.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Art. 18 sits in chapter VI, the obligations of the applicant or beneficiary; breaching those obligations is a ground for repayment under art. 22, § 1, 2°.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Packages rq-b9db0ce0afa8444e974dcd48767d5ed5 (arts. 13 and 18) and rq-77a0c518def60a451818e405419284ef (art. 22, p-bcac36058082b3e2378292b0, the repayment ground). The chapter VI heading stands at the end of the art. 16 passage (p-0e29c3f7fb9eea31432ed2f8).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23). The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","The cash limit itself (in the act of 18 September 2017) was not read here; no amount is stated in this proposition. The duty falls on the applicant; the contractor's own duties under the same act were not examined.","For Flie: If the company records how an invoice was paid, a non-cash payment reference helps the customer prove payment; Flie must not advise a customer on cash limits. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-renovation-premiums-decree-2022 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-e94d35d1-4855-4613-814b-cecb678e494b

- inputSha256: `12e30d90e9f7afbda2962506be869e876da23e2a716766b87e4e63dec822a7d2`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0b37f4f11e61ebaedc4d10b4 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e94d35d1-4855-4613-814b-cecb678e494b","kind":"financial","title":"Brussels road works ordinance art. 81, § 7: when a second identical infringement is committed within one year after a final administrative conviction, the minimum and maximum administrative fines of §§ 1 to 4 are doubled, and for each further infringement within one year after the final conviction for that second infringement they are tripled; combined with several infringements of §§ 1 to 4 the fines are added up to at most 100,000 euro (doubled level) or 150,000 euro (tripled level)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"Wanneer een tweede inbreuk wordt gepleegd binnen het jaar dat volgt op een definitieve administratieve veroordeling voor een identieke inbreuk, worden de minimum- en maximumbedragen van de administratieve boetes voorzien in de §§ 1 tot 4 verdubbeld."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"Voor elke nieuwe inbreuk die wordt gepleegd binnen het jaar dat volgt op de definitieve administratieve veroordeling uit hoofde van een tweede inbreuk bedoeld in het vorige lid, worden de minimum- en maximumbedragen van de administratieve boeten voorzien in de §§ 1 tot 4 verdrievoudigd."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"herhaaldelijke overtredingen in de zin van het tweede lid, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 150.000 euro mogen overschrijden."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"}],"actor":{"text":"A person fined under art. 81, §§ 1 to 4 of the ordinance (the offender) who commits a further infringement.","evidenceIds":["e1","e2"]},"action":{"text":"Faces doubled minimum and maximum fines for a second identical infringement and tripled minimum and maximum fines for each further infringement within the one-year windows; the sanctioning official sets the fine within that range.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Doubling: a second infringement identical to one for which a final administrative conviction was given, committed within the year following that conviction.","evidenceIds":["e1"]},{"text":"Tripling: each new infringement committed within the year following the final administrative conviction for the second infringement referred to in the first paragraph.","evidenceIds":["e2"]}],"timing":[{"text":"The repeat window is one year from the final administrative conviction.","evidenceIds":["e1","e2"]},{"text":"Applies since 1 October 2019, when the ordinance entered into force (decree of 4 April 2019, art. 49, § 1); art. 81 is not among the provisions deferred to a later date.","evidenceIds":["e6"]}],"quantities":[{"text":"Cumulation of several infringements of §§ 1 to 4 with repeat infringements of the first paragraph: total capped at 100,000 euro; with repeat infringements of the second paragraph: capped at 150,000 euro. Without repeat infringement the cap is 50,000 euro (§ 6).","evidenceIds":["e3","e4","e5"]}],"limitations":["Archived Justel text of the ordinance of 3 May 2018 (Dutch, SHA-256 4b17bfff…). Entry into force: art. 49, § 1 of the implementing decree of 4 April 2019 (archived, quoted) puts the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set (no such date is archived). The articles relied on here are not among those exceptions. Justel records no amendment of the ordinance in the archived copy; later amendments and the text in force on 16 December 2026 were not verified.","The base ranges of §§ 1 to 4 (250 to 25,000, 100 to 18,750, 100 to 12,500 and 100 to 6,250 euro) are recorded in separate art. 81 records (including lk-cf434c02). The fine of § 5 (double the bank guarantee) is not among the amounts doubled. These administrative fines follow the ordinance and its procedure (arts. 82 to 86: sanctioning official, five-year limitation, appeal to the civil court within two months); they are not criminal fines and Criminal Code art. 78 does not apply to them.","Whether the 100,000 and 150,000 euro caps are indexed with the amounts (art. 81, § 8 and decree art. 44; lk-bda88f6e) is not stated and was not established. 'Final' (definitief) conviction was read as a decision no longer open to appeal under art. 82, § 4; this reading was not verified against case law.","Check wording against the authentic Moniteur belge publication.","LR5 improvement 2026-12-16: split from lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6 after two blind Opus reviews (run-lr5-opus-w21-1dd8-a and -b) found it compound; this successor keeps § 7 only and adds the § 6 base cap as context; indexation and joint liability are separate successors.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6","evidenceIds":["e1","e2"],"note":"Atomic successor holding the art. 81, § 7 repeat-offence rule and caps."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-61304d5982032b95b02c3d93 (context by lk-03695294-0af8-44da-a206-8aded5456f58)

```text
Art. 79. De beslissing van de Regering of van de door haar afgevaardigde persoon wordt meegedeeld aan de partijen binnen zestig werkdagen volgend op de indiening van het beroep. Worden de partijen gehoord, dan wordt de termijn verlengd met vijftien werkdagen.
Bij gebrek aan mededeling van de beslissing binnen deze termijn, wordt de oorspronkelijke beslissing, ook stilzwijgend, beschouwd als bevestigd.
Indien de Regering of de door haar afgevaardigde persoon de uitvoeringsvergunning afgeeft, bevat deze beslissing, in voorkomend geval, de in artikel 42 bedoelde vermeldingen.
BOEK VII. - DE SANCTIES
Opsporing en vaststelling van overtredingen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-8316f83e0704611da62bc454 (cited by lk-03695294-0af8-44da-a206-8aded5456f58, lk-e94d35d1-4855-4613-814b-cecb678e494b)

```text
Art. 80. § 1. Onverminderd de bevoegdheden van de politiediensten, stelt de Regering de ambtenaren en gewestelijke personeelsleden aan die bevoegd zijn om toezicht te houden op de uitvoering van onderhavige ordonnantie. Het college van burgemeester en schepenen doet hetzelfde met de gemeentelijke ambtenaren en personeelsleden.
De ambtenaren en personeelsleden waarvan sprake in het eerste lid, hebben de hoedanigheid van agenten of officieren van de gerechtelijke politie en dienen een eed af te leggen, conform de van kracht zijnde wetten en verordeningen.
§ 2. De ambtenaren en personeelsleden bedoeld in § 1 kunnen, in de uitoefening van hun opdracht :
1° op ieder uur van de dag en de nacht, het terrein betreden, op voorwaarde dat het geen woonplaats is in de betekenis van artikel 15 van de Grondwet ;
2° de politiediensten oproepen om hen bij te staan ;
3° zich laten vergezellen door experten ;
4° overgaan tot ieder onderzoek, iedere controle, iedere ondervraging en alle informatie verzamelen, en meer in het bijzonder :
a) iedere persoon ondervragen ;
b) ieder document of ieder stuk opsporen, raadplegen of opvragen zonder verplaatsing ;
c) foto's of andere kopieën nemen van de gevraagde documenten, of ze meenemen tegen ontvangstbewijs.
§ 3. In geval van overtreding op deze ordonnantie, kunnen de politiediensten en de ambtenaren en personeelsleden bedoeld in § 1 :
1° een verwittiging geven aan de overtreder en een termijn vastleggen, bedoeld om hem de tijd te geven de vastgestelde overtreding te beëindigen ; indien de verwittiging mondeling wordt gegeven, moeten zij deze, binnen vijf dagen, bevestigen bij aangetekende zending of tegen ontvangstbewijs ;
2° een rechtsgeldig proces-verbaal opstellen tot het tegendeel is bewezen ; dit proces-verbaal wordt aan de overtreder bezorgd, op straffe van nietigheid, bij aangetekende zending of tegen ontvangstbewijs en dit binnen tien werkdagen volgend op de dag waarop het werd opgesteld of op de vervaldag van de in 1° bedoelde termijn.
§ 4. De politiediensten, de ambtenaar of het personeelslid bedoeld in § 1 voert/voeren in het computersysteem de waarschuwingen in die worden bedoeld in § 3, 1°, alsook de processen-verbaal bedoeld in § 3, 2°.
Het computersysteem verwittigt de bestuurder en de Commissie van deze gegevensinvoer en van het feit dat zij toegang hebben tot het ingevoerde document.
Overtredingen en sancties
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0c237156d1c4842af08d0c8 (cited by lk-03695294-0af8-44da-a206-8aded5456f58, lk-e94d35d1-4855-4613-814b-cecb678e494b)

```text
Art. 81. § 1. Is beboetbaar met een administratieve boete van 250 euro tot 25.000 euro :
1° eenieder die :
a) een bouwplaats opstart zonder uitvoeringsvergunning ;
b) op welke wijze ook, de voorschriften van artikel 68, eerste en tweede lid, alsook de bevelen van de bestuurder bedoeld in de artikelen 51, 63, § 2, en 68, negeert ;
2° de institutionele verzoeker die een gecoördineerde bouwplaats start op een plaats waar een verbod op gecoördineerde bouwplaatsuitvoering van kracht is, zoals bedoeld in artikel 67, § 1.
§ 2. Is beboetbaar met een administratieve boete van 100 euro tot 18.750 euro, eenieder die :
1° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de verklaring van uitvoering van de bouwplaats te hebben bezorgd zoals bedoeld in artikel 47 ;
2° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de aangiftetermijn te hebben gerespecteerd zoals bedoeld in artikel 49 ;
3° op welke wijze dan ook de voorschriften negeert die bedoeld zijn in artikel 63, § 1, of elk ander voorschrift dat deel uitmaakt van een uitvoeringsvergunning of van bijzondere uitvoeringsvoorwaarden ;
4° op welke wijze dan ook de werfuren negeert die bedoeld zijn in artikel 64, § 1 ;
5° zich niet houdt aan de voorschriften als bedoeld in artikel 65, § 1.
§ 3. Is beboetbaar met een administratieve boete van 100 euro tot 12.500 euro, eenieder die :
1° een bouwplaats opstart zonder de weggebruikers en omwonenden op de hoogte te hebben gebracht in overeenstemming met artikel 57 ;
2° een bouwplaats gedekt door een uitvoeringsvergunning opstart, zonder evenwel het bericht van de opstarting van de bouwplaats te hebben ingediend conform artikel 56 ;
3° afziet van de uitvoering van een bouwplaats die wordt gedekt door een uitvoeringsvergunning, zonder evenwel de kennisgeving van verzaking van de bouwplaats te hebben ingediend conform artikel 56 ;
4° de realtime informatieverplichtingen niet naleeft zoals wordt bepaald door artikel 59 ;
5° zijn informatieverplichtingen verzaakt die hem ten deel vallen krachtens onderhavige ordonnantie en wel op een dusdanige wijze dat de maatschappijen voor openbaar vervoer, het Gewestelijk Agentschap voor Netheid en/of de Dienst voor Brandbestrijding en Dringende Medische Hulp hun verplaatsingen moeten reorganiseren aan of in de omgeving van het terrein van de betrokken bouwplaats.
§ 4. Is beboetbaar met een administratieve boete van 100 euro tot 6.250 euro, hij die een bouwplaats uitvoert zonder de kopie van de uitvoeringsvergunning of de bouwplaatsaangifte te kunnen voorleggen, in voorkomend geval aangevuld met de bijzondere opgelegde uitvoeringsvoorwaarden, alsook het bericht van de opstart van de bouwplaats conform artikel 61.
§ 5. Is beboetbaar met een administratieve boete waarvan het bedrag gelijk is aan het dubbele van het bedrag van de bankwaarborg, eenieder die een bouwplaats start, zonder de bankwaarborg te hebben gesteld zoals bepaald door artikel 58.
§ 6. In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden.
```

### brussels-road-works-implementing-decree-2019-04-04 p-040749da36fb7d940c0050d3 (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 25. Obligation générale de sécurité et de praticabilité
Les impétrants se conforment aux obligations que leur impose le présent Livre en assurant, en toutes circonstances, la sécurité des usagers et des riverains de la voirie.
En outre, les impétrants placent toute la signalisation et tous les panneaux d'information de manière à ne pas gêner les usagers et les riverains de la voirie ou, à tout le moins, à limiter autant que possible la gêne occasionnée.
TITRE 2. - OBLIGATIONS DE CHANTIER
CHAPITRE 1er. . - Avant le début du chantier
Section 1ère. - Information active
```

### brussels-road-works-implementing-decree-2019-04-04 p-8e30988cd35e99dc0de78b63 (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 26. Information des autorités - responsable du chantier
§ 1er. Pour tous les chantiers, une personne physique chargée de représenter l'impétrant ou les impétrants doit être désignée comme responsable du chantier au plus tard dans l'avis de démarrage de chantier.
Tout avis de démarrage de chantier renseigne le nom, l'adresse, le numéro de téléphone et l'adresse courriel du responsable du chantier.
§ 2. En cas de danger pour les usagers de la voirie, l'impétrant, par l'intermédiaire du responsable du chantier, se conforme, dans le quart d'heure où il est fait appel à ce dernier, aux obligations qui lui incombent en vertu de l'ordonnance et du présent arrêté.
```

### brussels-road-works-implementing-decree-2019-04-04 p-164e0e36f17cf03645e38fc8 (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 27. Information des usagers et des riverains - Panneaux d'affichage
L'impétrant met en place, dans le délai prévu à l'article 57, alinéa 2, de l'ordonnance, les panneaux d'affichage imposés dans le cadre du chantier conformément à l'annexe 5 du présent arrêté.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e, lk-418079a9-d9db-4ef5-a172-5789419c84a5, lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e, lk-418079a9-d9db-4ef5-a172-5789419c84a5, lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 2. Voor de toepassing van deze ordonnantie wordt begrepen onder :
1° Bestuurder : de overheid die verantwoordelijk is voor de orde op de bouwplaats, te weten :
a) het Brussels Hoofdstedelijk Gewest, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gewestweg is ;
b) de gemeente, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gemeenteweg is ;
2° Bouwplaats : ieder geïsoleerd werk of elk geheel van werken onder, op of boven de openbare weg die een impact hebben op de leefbaarheid van de openbare weg ;
3° Gecoördineerde bouwplaats : een bouwplaats die meerdere verzoekers heeft, en in het kader waarvan de verschil-lende administratieve en technische taken van elk van deze verzoeker gecoördineerd worden ;
4° Terrein : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, die de werkzone en de ruimtes omvat waarvan de leefbaarheid aangetast wordt of moet worden wegens de indirecte behoeftes van de uitvoering van de bouwplaats omgeeft, hierbij inbegrepen :
- de los- en laadzones voor materialen en bouwplaatsmaterialen ;
- de parkeerplaatsen voor toestellen en voertuigen voor de bouwplaats ;
- wanneer de bouwplaats wordt uitgevoerd onder of boven de openbare weg, de orthogonaal op de oppervlakte van de openbare weg geprojecteerde zones ;
5° Regering : de Brusselse Hoofdstedelijke Regering ;
6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;
7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;
8° Institutionele verzoeker : een van de volgende personen :
a) de verzoekers die afhangen van een federale, gewestelijke, gemeenschaps-, provinciale of gemeentelijke administratie ;
b) de politiezones ;
c) de MIVB ;
d) Vivaqua ;
e) de Haven van Brussel ;
f) Leefmilieu Brussel-BIM ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e, lk-418079a9-d9db-4ef5-a172-5789419c84a5, lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
g) Beliris ;
h) de naamloze vennootschap van publiek recht Infrabel ;
i) de naamloze vennootschap van publiek recht Citeo ;
j) de verzoekers waarvoor een wetgeving of sectorale reglementering het recht erkent om werken op de openbare weg uit te voeren ;
9° Installaties :
a) de kabels, wachtleidingen, bovengrondse kabels of kabelkanalen, hierbij inbegrepen de verwante uitrustingen en bouwwerken ervan ;
b) de basisstations, steunen, antennes en telefoon- en semafoonantennesites, in de betekenis van de wet van 13 juni 2005 betreffende de elektronische communicatie ;
10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;
11° Uitvoeringsperiode : de periode van het jaar tijdens welke de bouwplaats wordt uitgevoerd, bepaald in uur, dag, week, halve maand, maand of trimester ;
12° Omwonende : iedere persoon die, voor private of professionele doeleinden, een gebouw of een gedeelte van een gebouw bezet langs het gedeelte van de openbare weg dat het voorwerp is van de bouwplaats ;
13° Informaticasysteem : het informaticasysteem dat door artikel 9 van de huidige ordonnantie wordt ingesteld ;
14° Dringende noodzakelijkheid : situatie waarin er
a) een risico bestaat op aantasting :
- hetzij van de integriteit van de personen ;
- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;
- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;
- hetzij van de continuïteit van de hulpdiensten ;
- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;
b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;
15° Actieve gebruikers : de voetgangers, de personen met beperkte mobiliteit, de fietsers en de gebruikers van een voertuig om zich te verplaatsen, in de zin van artikel 2.15.2 van de wegcode ;
```

### brussels-roadworks-decree-2019-gazette-annexes p-f873e140c1824a1ac779e8f9 (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 26. Information des autorités – responsable du chantier Art. 26. Informatie aan de overheden – verantwoordelijke voor de
werken
```

### brussels-roadworks-decree-2019-gazette-annexes p-23f7e91796f2c00b1673cce3 (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
§ 1er. Pour tous les chantiers, une personne physique chargée de § 1. Voor alle bouwplaatsen moet uiterlijk in het bericht van
représenter l’impétrant ou les impétrants doit être désignée comme opstarting van de bouwplaats een natuurlijke persoon die de verzoe-
responsable du chantier au plus tard dans l’avis de démarrage de ker(s) vertegenwoordigt worden aangesteld als verantwoordelijke voor
chantier. de werken.
Tout avis de démarrage de chantier renseigne le nom, l’adresse, le In elk bericht van opstarting van de bouwplaats worden de naam, het
numéro de téléphone et l’adresse courriel du responsable du chantier. adres, het telefoonnummer en het e-mailadres van de verantwoorde-
lijke voor de werken vermeld.
```

### brussels-roadworks-decree-2019-gazette-annexes p-54fe590d714fdbcfb0eb5fb5 (cited by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
§ 2. En cas de danger pour les usagers de la voirie, l’impétrant, par § 2. In geval van gevaar voor de weggebruikers zal de verzoeker via
l’intermédiaire du responsable du chantier, se conforme, dans le quart de verantwoordelijke voor de werken binnen het kwartier nadat deze
d’heure où il est fait appel à ce dernier, aux obligations qui lui laatste werd ingeroepen, voldoen aan zijn verplichtingen uit hoofde
incombent en vertu de l’ordonnance et du présent arrêté. van de ordonnantie en dit besluit.
```

### brussels-roadworks-decree-2019-gazette-annexes p-2a973bc7be88099374f71ada (context by lk-23cf63e2-cf82-451d-b7f0-9e44110a5c7e)

```text
Art. 27. Information des usagers et des riverains – Panneaux Art. 27. Informatie aan weggebruikers en omwonenden – informa-
d’affichage tieborden
L’impétrant met en place, dans le délai prévu à l’article 57, alinéa 2, De verzoeker brengt binnen de in artikel 57, lid 2 van de ordonnantie
de l’ordonnance, les panneaux d’affichage imposés dans le cadre du voorziene termijn de informatieborden aan die zijn opgelegd in het
chantier conformément à l’annexe 5 du présent arrêté. kader van de bouwplaats overeenkomstig bijlage 5 van dit besluit.
```

### brussels-road-works-implementing-decree-2019-04-04 p-502b4d1bfe0bcab228caae5f (context by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 13. Contenu du programme d'hyper-coordination
Outre celles listées dans l'ordonnance, le programme d'hyper-coordination contient les informations suivantes :
1° Pour l'ensemble des chantiers à prendre en compte dans le cadre de la réalisation du programme d'hyper-coordination :
a) La nature des interventions, les limites de l'emprise et de la zone de travail envisagées;
b) Les périodes de démarrage et de clôture envisagées;
2° La représentation spatiale des voiries ou parties de voiries, même situées hors de la zone d'hyper-coordination, dont la viabilité et la sécurité routière seront affectées par tout ou partie des chantiers pris en compte dans le programme d'hyper-coordination;
3° Les mesures d'accompagnement et de communication envisagées pour chaque type d'usager de la voirie ( usagers actifs, véhicules de moins et de plus de 3,5 tonnes, véhicules de transport en commun, services d'urgence, véhicules de ramassage des déchets, convois exceptionnels, ...);
4° Les mesures d'accompagnement et de communication envisagées pour les commerçants installés dans ou en bordure de la zone d'hyper-coordination.
TITRE 3. - LA PROGRAMMATION DES CHANTIERS
```

### brussels-road-works-implementing-decree-2019-04-04 p-693bace06edd06251c7763d4 (cited by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 14. Dispense de programmation
Sont dispensés de programmation les chantiers suivants :
1° Les chantiers qui ne sont pas soumis à l'obligation de coordination;
2° Les chantiers :
a) dont l'emprise se situe entre deux carrefours et n'excède pas :
- 300 m2 pour les voiries de classe A0
- 2.500m2 pour les autres classes de voiries ;
b) qui sont exécutés en 30 jours ouvrables maximum;
3° Les chantiers mobiles.
```

### brussels-road-works-implementing-decree-2019-04-04 p-0ade4ca35bbc08626fb060eb (context by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 15. Contenu du document de programmation
Le contenu du document de programmation est identique à celui du document de planification.
TITRE 4. - LA COORDINATION DES CHANTIERS
CHAPITRE 1er. . - Généralités
```

### brussels-roadworks-decree-2019-gazette-annexes p-e2e87a6c4f6812c05fb3f4fe (context by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
d’hyper-coordination. zijn.
TITRE 3. — LA PROGRAMMATION DES CHANTIERS TITEL 3. — DE PROGRAMMATIE VAN DE BOUWPLAATSEN
```

### brussels-roadworks-decree-2019-gazette-annexes p-a6c0319c9bf4c831c55a17c7 (cited by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 14. Dispense de programmation Art. 14. Programmatievrijstelling
Sont dispensés de programmation les chantiers suivants : De volgende bouwplaatsen zijn vrijgesteld van programmatie:
1° Les chantiers qui ne sont pas soumis à l’obligation de coordination; 1° Bouwplaatsen die niet onder de coördinatieverplichting vallen;
2° Les chantiers : 2° Bouwplaatsen:
a) dont l’emprise se situe entre deux carrefours et n’excède pas : a) waarvan het terrein zich tussen twee kruispunten bevindt en
niet meer dan:
- 300 m_ pour les voiries de classe A0 - 300 m_ bedraagt voor openbare wegen van soort A0
- 2.500m_ pour les autres classes de voiries ; - 2.500m_ bedraagt voor openbare wegen van een andere soort;
b) qui sont exécutés en 30 jours ouvrables maximum; b) die in maximaal 30 werkdagen worden uitgevoerd;
3° Les chantiers mobiles. 3° Mobiele bouwplaatsen.
```

### brussels-roadworks-decree-2019-gazette-annexes p-6d6ee8f49894fce66e23ebf7 (context by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 15. Contenu du document de programmation Art. 15. Inhoud van het programmatiedocument
Le contenu du document de programmation est identique à celui du De inhoud van het programmatiedocument is identiek aan die van
document de planification. het planningsdocument.
TITRE 4. — LA COORDINATION DES CHANTIERS TITEL 4. — DE COÖRDINATIE VAN DE BOUWPLAATSEN
CHAPITRE 1er. — Généralités HOOFDSTUK 1. — Algemeen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-1b432c3a4ea21e667f5db502 (context by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 21. Op eigen initiatief of op voorstel van een van de betrokken verzoekers of van een van de betrokken bestuurders, stelt de Commissie aan de Regering voor om de hypercoördinatiezone op te heffen wanneer ze meent dat de hypergecoördineerde bouwplaatsen een vorderingsstaat bereikt hebben waarbij er niet langer gevreesd moet worden voor grote verstoringen van de leefbaarheid van de openbare weg.
De Regering beslist binnen vijftien werkdagen na het voorstel van de Commissie om de hypercoördinatiezone op te heffen. Zodra deze termijn is afgelopen, wordt de hypercoördinatiezone beschouwd als overeenkomstig dit voorstel te zijn opgeheven.
Het in het tweede lid bedoelde besluit of, indien de in dezelfde paragraaf beoogde termijn werd overschreden, wordt een bericht dat vaststelt dat de hypercoördinatiezone overeenkomstig het voorstel van de Commissie geacht wordt te zijn opgeheven gepubliceerd in het Belgisch Staatsblad.
TITEL 3. - De programmatie van de bouwplaatsen
Principe
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2d5c034c47412483c9ad0af1 (cited by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 22. § 1. Onder voorbehoud van de in artikel 15, § 3, tweede lid, en in § 2 van het huidig artikel vermelde hypotheses, stellen de institutionele verzoekers de programmatie van hun bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning op vooraleer de oproep tot coördinatie te verzenden of de vergunningsaanvraag in te dienen.
§ 2. De programmatieverplichting heeft geen betrekking op de bouwplaatsen van de institutionele verzoekers betreffende activiteiten die deze verzoekers uitoefenen in een sector met vrije concurrentie, of activiteiten die onder de nationale defensie of de binnenlandse veiligheid vallen.
De Regering mag andere bouwplaatsen van institutionele verzoekers vrijstellen van de programmatieverplichting wegens van hun minieme omvang of omwille van het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
Programmatieperiodes
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-cef10f737ad79ff95ee7ab64 (context by lk-418079a9-d9db-4ef5-a172-5789419c84a5)

```text
Art. 23. Minstens eenmaal per semester en ten laatste op 30 april en 31 oktober van elk jaar, voeren de institutionele verzoekers in het informaticasysteem de bijgewerkte programmatie van hun bouwplaatsen voor het komende jaar in.
De Regering bepaalt de inhoud van dit programmatiedocument.
TITEL 4. - De coördinatie van de bouwplaatsen
HOOFDSTUK 1. - Algemeen
Principe van de coördinatie
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-63bd9d1523fbc46c063470d3 (context by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
16° Leefbaarheid van de openbare weg : de geschiktheid van de openbare weg om alle functies voor de weggebruikers te verzekeren ;
17° Openbare weg : de openbare verkeersweg te land en de aanhorigheden en bovengrondse en ondergrondse ruimtes ;
18° Werkzone : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, waarvan de leefbaarheid aangetast wordt of moet worden wegens de directe behoeftes van de uitvoering van de bouwplaats.
TITEL 2. - Algemene beginselen
Onafhankelijkheid
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2cec99e5b92639e48b193f36 (context by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 48. § 1. Behalve in de gevallen bedoeld in § 2, kan de bevoegde bestuurder bijzondere uitvoeringsvoorwaarden opleggen voor de bouwplaats die het voorwerp is van een uitvoeringsverklaring. Deze voorwaarden houden uitsluitend verband met de leefbaarheid van de openbare weg.
§ 2. De Regering mag de bouwplaatsen van geringe omvang of die waarvoor het opleggen van dergelijke voorwaarden niet relevant is vrijstellen van bijzondere uitvoeringsvoorwaarden.
Termijnen om een verklaring in te dienen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ab607145f308f01766a85681 (cited by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 49. De aanvrager dient de uitvoeringsverklaring in binnen de hierna bepaalde termijn :
1° bij spoedeisendheid : ten laatste de eerste werkdag die volgt op het begin van de bouwplaats ;
2° voor de bouwplaatsen vrijgesteld van bijzondere uitvoeringsvoorwaarden : uiterlijk de dag waarop de bouwplaats van start gaat ;
3° in de overige gevallen : uiterlijk tien werkdagen vóór de start van de bouwplaats.
Gewone procedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ff20c5ac6ad70f6daebdb5d8 (context by lk-958945b2-0d43-4cb1-b578-bd7e90ec84be)

```text
Art. 50. § 1. Behalve in het kader van de spoedprocedure en vereenvoudigde procedure zoals respectievelijk bedoeld in de artikelen 51 en 52, geeft de betrokken bestuurder de aangever binnen zeven werkdagen vanaf de indiening van de uitvoeringsverklaring kennis van het feit dat hij akte neemt van zijn uitvoeringsverklaring en deelt hij desgevallend de bijzondere uitvoeringsvoorwaarden mee die hij oplegt.
§ 2. De bestuurder mag het gebruik van de procedure van uitvoeringsverklaring betwisten indien hij meent dat er voor de beschreven bouwplaats een uitvoeringsvergunning vereist is.
In dit geval, maakt de bestuurder de zaak binnen de termijn zoals bedoeld in § 1 aanhangig bij het Arbitragecomité en brengt hij tegelijk de aangever op de hoogte.
Het Arbitragecomité wordt samengesteld op basis van dezelfde principes als die welke toepasselijk zijn voor de samenstelling van het Verzoeningscomité.
Binnen twintig werkdagen na de aanhangigmaking, hoort het Arbitragecomité de verzoeker en de bestuurder en beslist het of er voor de betrokken bouwplaats al dan niet een uitvoeringsvergunning vereist is. Is dit niet het geval, dan neemt het Arbitragecomité akte van de uitvoeringsverklaring en deelt het desgevallend mee welke bijzondere uitvoeringsvoorwaarden het oplegt.
§ 3. Neemt de bestuurder de termijn niet in acht zoals bedoeld in § 1, dan mag de aangever de bouwplaats opstarten overeenkomstig de informatie die hij in zijn aangifte verstrekt.
Spoedprocedure
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-7d015c0d07c0bb178c489deb (context by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-76b52eb2522bfce55221e04d (cited by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder:
1° Bevoegd bestuur: hetzij het bestuur dat bevoegd is voor Stadsvernieuwing, hetzij het bestuur dat bevoegd is voor Energie, afhankelijk van het type aanvrager en van het type premie zoals bepaald door de bevoegde Minister(s);
2° Sociaal verhuurkantoor (SVK): vereniging zoals bedoeld in de artikelen 120 en volgende van de Brusselse Huisvestingscode. Onder deze definitie vallen ook de Sociale verhuurkantoren voor studenten (SVKS);
3° Vereniging van mede-eigenaars: vereniging, bedoeld in artikel 3.86 van boek 3 van het burgerlijk wetboek, dit wil zeggen de rechtspersoonlijkheid die een geheel van gedwongen mede-eigenaars kan aannemen voor het beheer van het gebouw;
4° Attest van de aannemer: het attest opgemaakt door de aannemer zoals bepaald in 7°, waarvan een model door het bevoegd bestuur ter beschikking wordt gesteld, dat strekt tot de vervollediging van de informatie in de factuur zoals gedefinieerd in 9° en dat volgende inlichtingen bevat: de beschrijving van de technieken, van de methodes en van de gebruikte producten, evenals hun hoeveelheid en - per vertrek of per m2 - de details over de verschillende uitgevoerde werken;
5° Gedwongen mede-eigenaars: mede-eigenaars, bedoeld in artikel 3.78 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen die een kavel van een gebouw bezitten bestaande uit een privaat deel en een aandeel in het gemeenschappelijke deel van dit gebouw, geregeld door een basisakte en een reglement van mede-eigendom;
6° Toevallige en vrijwillige mede-eigenaars: de mede-eigenaars bedoeld door de ondertitels 1 en 2 van Titel 4 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen een gebouw in onverdeelde eigendom bezitten;
7° Aannemer: de aannemer die, uiterlijk op het ogenblik van de uitvoering van de werken, ingeschreven is in het register van de Kuispuntbank voor Ondernemingen, btw-plichtig is, die met de aanvrager van de premie, die als bouwheer optreedt, een aannemingsovereenkomst sluit en gereglementeerde toegang tot het beroep heeft voor de werken die voor de premie in aanmerking komen;
8° Staat van de eigendom: de inlichtingen over de eigendomstitel van het goed bedoeld door de premieaanvraag, afgegeven conform artikel 144 van het wetboek der successierechten door de bevoegde bureaus van de Algemene Administratie van de Patrimoniumdocumentatie in wiens rechtsgebied het goed is gelegen of, indien de akte dateert van minder dan 6 maanden voor de indiening van de aanvraag, een attest van de notaris die deze akte heeft opgesteld;
9° Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7°, met vermelding van het adres van de werf en van:
- de datum van de factuur,
- het factuurnummer,
- de naam van de aannemer of de maatschappelijke naam van zijn bedrijf, evenals de vorm ervan,
- zijn btw- en ondernemingsnummer,
- zijn rekeningnummer,
- zijn adres,
- de nauwkeurige beschrijving (hoeveelheid en soort) van de benodigdheden, van de geleverde goederen of van de gepresteerde diensten,
- de eenheidsprijs exclusief btw in euro, evenals de eventuele kortingen voor contante betaling, reducties, prijsverminderingen, restituties en de transportkosten,
- het btw-tarief, toegepast op elke maatstaf van heffing,
- het verschuldigde btw-bedrag,
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-cdf145c3b50c9513fd2d00ef (cited by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b)

```text
- de totaalprijs,
- de datum van levering of prestatie;
10° Woning of voor huisvesting bestemd gebouw: het huis, het appartement het gebouw of het deel van een gebouw, gelegen in het Brussels Hoofdstedelijk Gewest, gebouwd minstens tien jaar voor het jaar van de indiening van de premieaanvraag, na werken en in hoofdorde bestemd als hoofdverblijfplaats van een of meerdere personen. In het kader van een goed dat gedwongen mede-eigenaars toebehoort, dient het gebouw voor 80 % als woning te zijn bestemd;
11° Gezin: het gezin zoals bepaald in artikel 2, § 1, 6°, van de Brusselse Huisvestingscode;
12° Minister: de minister die bevoegd is voor Stadsvernieuwing;
13° Personen ten laste: de personen ten laste in de zin van artikel 136 van het wetboek van inkomstenbelastingen 1992 gedurende het jaar bedoeld in 16°, derde lid, van dit artikel;
13° bis: Erkende gehandicapte persoon: de persoon erkend als gehandicapte overeenkomstig artikel 135, eerste lid, van het Wetboek van de Inkomstenbelastingen. Bovendien wordt de persoon die voor meer dan 66 % als gehandicapte door de Federale Overheidsdienst Sociale Zekerheid op basis van feiten opgetreden na de leeftijd van 65 jaar erkend is, als erkende gehandicapte persoon beschouwd;
14° Premie: het financiële voordeel dat overeenkomt met een deel van de aankoopprijs van een voorziening of van een studie, of van de kostprijs van een investering of een prestatie van diensten, met als doel renovatie- of gevelverfraaiingswerken uit te voeren of werken ter bevordering van rationeel energieverbruik, van de energieprestatie en van de luchtkwaliteit van een of meerdere gebouwen, het gebruik van hernieuwbare energiebronnen, inclusief de bevordering van het respect voor het milieu bij de keuze van technieken en materialen;
15° Eigenaar: houder van een zakelijk eigendomsrecht op een woning;
16° Inkomen: de som van de globaal belastbare inkomens van het gezin.
Worden eveneens in aanmerking genomen: de inkomsten van de personen, bedoeld in artikel 4 van het wetboek van inkomstenbelastingen van 1992, die niet aan de personenbelasting zijn onderworpen.
De inkomsten die in aanmerking worden genomen, zijn die welke worden vermeld op het laatst beschikbare aanslagbiljet, per persoon die in het vorige lid wordt bedoeld, op het ogenblik van de indiening van de aanvraag, of, bij het ontbreken van een dergelijk aanslagbiljet of in geval van een aanslagbiljet waaruit de reële inkomsten niet blijken, op een equivalent fiscaal attest;
17° Huisvestingsmaatschappij: hetzij de openbare vastgoedmaatschappij erkend door de Brusselse Gewestelijke Huisvestingsmaatschappij, hetzij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
18° Syndicus: verantwoordelijke voor het dagelijks beheer van de mede-eigendom, aangeduid conform artikel 3.89 van boek 3 van het burgerlijk wetboek;
19° Gevelverfraaiingswerken: de werken, opgenomen in de lijst die de Minister samenstelt op grond van artikel 6 van dit besluit, meer bepaald werken om het goed in zijn oorspronkelijke staat te herstellen, de renovatie of de opwaardering van het geheel van de gevels, met betrekking tot een woning of een gebouw dat voor huisvesting is bestemd, dat:
a) hetzij vanaf de openbare ruimte zichtbaar is;
b) hetzij maximum twaalf meter inspringt ten opzichte van de grens tussen het private terrein en de openbare weg;
c) en dat, in beide gevallen, mandelig is.
20° Renovatiewerken: de werken, opgenomen in de lijst die de minister samenstelt op grond van artikel 6 van dit besluit. Het betreft meer bepaald volgende werken:
- de werken betreffende de bouwfysische toestand van de woning of van het voor huisvesting bestemde gebouw en die bijdragen tot het voldoen aan de minimumvoorwaarden op het vlak van gezondheid en veiligheid, overeenkomstig het besluit van de Brusselse Hoofdstedelijke Regering van 4 september 2003 tot bepaling van de elementaire verplichtingen inzake veiligheid, gezondheid en uitrusting van de woningen;
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-4b7c312e6ac4afeb086f5092 (context by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b)

```text
- de werken met als doel de woning of het voor huisvesting bestemde gebouw aan te passen aan de normen bepaald in de gewestelijke stedenbouwkundige verordening;
- de werken met betrekking tot het betrekken van de woning of van het voor huisvesting bestemde gebouw en die de kwaliteitsverbetering ervan nastreven, met inbegrip van deze die beogen een oorspronkelijke toestand weg te werken die de kwaliteit van de woning of van het voor huisvesting bestemde gebouw aanzienlijk bezwaart;
- de energiebesparingswerken met betrekking tot een woning of een voor huisvesting bestemd gebouw;
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-37e29f8f508b711580483ee2 (context by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 12. § 1. Op straffe van niet-ontvankelijkheid dient de aanvraag te worden ingediend:
- door middel van het behoorlijk ingevulde formulier, dat op het gewestelijke onlineportaal beschikbaar is;
- vergezeld van een volledig dossier, conform artikel 13 van dit besluit;
- bij het bevoegde bestuur;
- binnen de twaalf maanden na de factuurdatum die de eindafrekening bevat van de in aanmerking komende werken die door de aannemer werden uitgevoerd.
§ 2. Het formulier dat op het gewestelijke onlineportaal beschikbaar is, vraagt de gegevens die noodzakelijk zijn voor de behandeling van de aanvragen die op grond van dit besluit worden ingediend, met name:
- De gegevens over de aanvrager, de samenstelling van zijn gezin en zijn inkomen;
- Het adres van het betreffende goed;
- Gegevens met betrekking tot de woning of het voor huisvesting bestemde gebouw;
- De bewoning van het goed;
- Het bestaan van een lening bij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
- De beschrijving van de uitgevoerde werken;
- De toelatingen van de (mede-)eigenaars zoals deze in het kader van artikel 13 worden gevraagd.
§ 3. Het formulier stelt bovendien dat de aanvrager er door de indiening van zijn aanvraag mee instemt om in het kader van deze aanvraag op digitale wijze met het bevoegde bestuur te communiceren en dat deze uitwisselingen rechtsgevolgen hebben voor hem.
§ 4. De persoonsgegevens die in dit kader worden verzameld, worden door het bestuur behandeld conform de Verordening (EU) 2016/679 van het Europees parlement en de Raad van 27 april 2016 betreffende de bescherming van de natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, en conform de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens.
§ 5. Het bevoegde bestuur is verantwoordelijk voor de behandeling van de persoonsgegevens die noodzakelijk zijn voor de uitvoering van de opdrachten waartoe het krachtens dit besluit is gehouden.
§ 6. De persoonsgegevens worden door het bevoegde bestuur tien jaar bewaard.
Afdeling 2. - Samenstelling van het aanvraagdossier
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-fb2f0c1d4723a3df8543c369 (cited by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 13.De aanvraag is volledig, als bij het aanvraagformulier volgende documenten werden gevoegd:
1° in ieder geval:
a) wanneer de handelingen en werken waarop de premieaanvraag betrekking heeft, een voorafgaande stedenbouwkundige vergunning vereisen, de aanwijzing dat de werken vereisen dat vooraf een stedenbouwkundige wordt verkregen en het nummer van de verkregen stedenbouwkundige vergunning. Indien de plannen aangehecht aan de stedenbouwkundige vergunning niet in het bezit zijn van de uitreikende overheid dient de aanvrager deze te verstrekken.;
b) een toestemming voor het bestuur om de kadastrale gegevens te gebruiken, met naleving van de wet van 30 juli 2018 tot bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een uittreksel van de kadastrale legger dat niet ouder is dan één jaar en waarin de einddatum van de bouwwerken aan de woning of aan het voor huisvesting bestemde gebouw vermeldt wordt;
c) de factuur/uren met de eindafrekening van de in aanmerking komende werken die de aannemer heeft uitgevoerd en waarvoor een premieaanvraag werd ingediend.
d) het bewijs van betaling van deze factuur/uren;
e) het attest van de aannemer;
f) met betrekking tot de gevelverfraaiingswerken, relevante foto's die de uitgevoerde werken aan de straatgevel illustreren;
g) wanneer de aanvraag wordt ingediend door een persoon met een erkende handicap, een toestemming voor het bestuur om de gegevens te gebruiken van de Federale Overheidsdienst Sociale Zekerheid, de directie-generaal Personen met een handicap met betrekking tot het statuut van de handicap van de aanvrager, of, bij gebrek hieraan, een attest van erkenning of een attest dat recht biedt op een uitkering voor personen met een erkende handicap;
2° wanneer de aanvraag wordt ingediend door een eigenaar, een erfpachter of toevallige of vrijwillige mede-eigenaars:
a) een staat van eigendom zoals bepaald in artikel 1, 8°, of de erfpachtovereenkomst;
b) een toestemming voor het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
c) een toestemming voor het bestuur om de gegevens van het ministerie van Financiën met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegeven of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16° ;
d) indien de aanvraag door toevallige of vrijwillige mede-eigenaars wordt ingediend, een document dat de goedkeuring van alle mede-eigenaars garandeert met betrekking tot de uitvoering van de werken waarop de premieaanvraag betrekking heeft, tot de aanvraag van premies en tot het bankrekeningnummer waarop de premie dient te worden betaald;
3° Wanneer de aanvraag wordt ingediend voor gedwongen mede-eigenaars, via hun syndicus of hun vereniging van mede-eigenaars:
a) een kopie van de notulen van de algemene vergadering, of, bij gebrek hieraan, een kopie van het akkoord van alle mede-eigenaars waaruit de instemming van de mede-eigendom blijkt over:
- de uitvoering van de werken die het voorwerp van de premieaanvraag uitmaken,
- de premieaanvraag,
- de verplichtingen die eruit voortvloeien,
- het bankrekeningnummer waarop de premie dient te worden betaald;
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-e126bd7bc5c04ac737db4779 (context by lk-b08dea4d-2f9d-42c2-88f8-72cf40c5209b, lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
b) een afschrift van de basisakte;
c) Indien een van de mede-eigenaars een bijkomende premie aanvraagt conform artikel 10, § 3, vijfde lid, de staat van eigendom van de mede-eigenaar die de bijkomende premie aanvraagt;
d) Indien een van de mede-eigenaars een bijkomende premie aanvraagt, conform artikel 10, § 3, vijfde lid, een toestemming van de mede-eigenaar die de bijkomende premie aanvraagt, aan het bestuur om de gegevens van het ministerie van Financiën met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16° ;
e) Indien een van de mede-eigenaars een bijkomende premie aanvraagt conform artikel 10, § 3, vijfde lid, een toestemming van de mede-eigenaar die de bijkomende premie aanvraagt, aan het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
4° Wanneer de aanvraag wordt ingediend door de aanvragers, bedoeld in artikel 3, 1° :
a) de staat van eigendom zoals bepaald in artikel 1, 8° ;
b) het afschrift van het eventuele beheermandaat, bedoeld in artikel 3 , 1° ;
c) het afschrift van eventuele huurcontracten, bedoeld in artikel 3, 1°, met de verbintenis tot registratie van de eventuele huurcontracten.
Wanneer enkel de elementen, bedoeld in artikel 13, 2°, c), en 3°, d), ontbreken, wordt de aanvraag geacht volledig te zijn en wordt de aanvrager beschouwd als behorend tot de inkomenscategorie I, conform artikel 10, § 3, vierde lid, van dit besluit.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-5a389210ac93d9f16a609584 (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 17. Indien de aanvraag werd ingediend door toevallige of vrijwillige mede-eigenaars, verbinden alle mede-eigenaren zich hoofdelijk en ondeelbaar tot het vervullen van de verplichtingen die het gevolg zijn van de indiening van een premieaanvraag.
Indien de aanvraag betrekking heeft op de gemeenschappelijke delen van een goed dat eigendom is van gedwongen mede-eigenaars, komen de verplichtingen ten laste van alle eigenaars van kavels waarop de aanvraag betrekking heeft.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-ccac41594e081482f4162cf4 (cited by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 18. De aanvrager dient de regels na te komen die van toepassing zijn op de beperking van de betalingen met contant geld, zoals bepaald in de wet van 18 september 2017 tot voorkoming van het witwassen van geld en de financiering van terrorisme en tot beperking van het gebruik van contanten.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-213d0c814d39bfa7e75a8428 (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 19. Gedurende het dossieronderzoek dient de aanvrager een bezoek toe te staan van de afgevaardigde van het bestuur die de staat van de werken kan komen controleren en ter plaatse dient vast te stellen of de voorwaarden vastgelegd in dit besluit, vervuld zijn.
Indien de aanvrager het bezoek aan de woning of aan het voor huisvesting bestemde gebouw niet toestaat, wordt de premieaanvraag geweigerd.
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-92710b72635f8a116b59e7b8 (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 15. Teneinde toe te zien op de toepassing van de Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, brengt de aanvrager het bevoegde bestuur op de hoogte van alle staatssteun die hij heeft ontvangen gedurende de drie jaren die voorafgaan aan de datum van de aanvraag gedaan met toepassing van dit besluit.
Het bedrag van de premie wordt door het bevoegde bestuur aangepast indien blijkt dat de aanvrager de grens die door eerder genoemde regelgeving wordt bepaald, bereikt of heeft bereikt.
Afdeling 3. - Behandeling van de aanvraag
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-4a026f504c1cd17a940e0196 (cited by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 16. § 1. De beslissing over de premieaanvraag wordt door het bevoegd bestuur binnen negentig dagen na de ontvangst van de aanvraag, bekendgemaakt.
§ 2. Indien de aanvraag onvolledig is, deelt het bevoegde bestuur dit mee aan de aanvrager met vermelding van de ontbrekende documenten of inlichtingen die binnen een termijn van negentig dagen dienen te worden ingediend.
Voor het verstrijken van de termijn, bedoeld in het eerste lid, kan de aanvrager een bijkomende termijn van dertig dagen vragen om zijn dossier te vervolledigen.
De aanvankelijk beslissingstermijn, bedoeld in § 1, wordt opgeschort tijdens de termijn, bedoeld in het eerste lid, eventueel verlengd in overeenstemming met het tweede lid.
Indien het geheel van de documenten, gevraagd in overeenstemming met de eisen in dit besluit, niet binnen een termijn van negentig dagen, bedoeld in het eerste lid, die eventueel werd verlengd conform het tweede lid, werd bezorgd, wordt de aanvraag niet-ontvankelijk verklaard.
HOOFDSTUK VI. - Verplichtingen van de aanvrager/begunstigde van de premie
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-a358e6789ae401e884607a95 (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 21. Wat betreft de gevelverfraaiingswerken kan de begunstigde de bestemming of het gebruik van het gebouw niet wijzigingen binnen de vijf jaar na de bekendmaking van de beslissing tot toekenning van de premie.
HOOFDSTUK VII. - Terugbetaling
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-402da4a6569cea385fe2eb03 (cited by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 22. § 1. Onverminderd de bepalingen van het Strafwetboek of gerechtelijke vervolgingen met toepassing van het koninklijk besluit van 31 mei 1933 betreffende de verklaring af te leggen in verband met subsidies, vergoedingen en toelagen, is de begunstigde van de gestorte tegemoetkoming krachtens dit besluit verplicht de op basis van dit besluit ontvangen bedragen aan het Brussels Hoofdstedelijk Gewest terug te betalen:
1° in geval van onjuiste of bedrieglijke verklaring, afgelegd teneinde de bij dit besluit toegekende premie onterecht te verkrijgen;
2° in geval van niet-naleving van de verplichtingen ten laste van de aanvrager in overeenstemming met hoofdstuk VI van dit besluit;
3° in geval van niet-naleving van de toekenningsvoorwaarden van de premie.
§ 2. Het bedrag van de aan het Gewest terug te betalen premie moet worden gestort aan het Fonds voor Stedenbouw en Grondbeheer, ingeschreven onder Titel III, afdeling 16 van de Middelenbegroting van het Brussels Hoofdstedelijk Gewest.
§ 3. Bij het uitblijven van de terugbetaling binnen zestig dagen na de ingebrekestelling van de begunstigde, zijn medeschuldenaars of zijn rechthebbenden, wordt overgegaan tot de invordering via dwangmaatregelen, opgelegd, gevalideerd en uitvoerbaar gemaakt door de rekenplichtige van de ontvangsten, belast met fiscale zaken.
HOOFDSTUK VIII. - Overgangs- en slotbepalingen
```

### brussels-renovation-premiums-decree-2022-recopy-2026-12 p-dfb7c61f4431108ccd5db21c (context by lk-b7416d44-584d-437f-9a61-f2771ff3f5b0)

```text
Art. 23. Dit besluit treedt in werking op 31 maart 2022.
Aanvragen met een datum van ontvangst van het desbetreffende aangetekende schrijven of een indieningsdatum vóór 1 januari 2022 blijven geregeld door de reglementering die op die datum van kracht was.
Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-824536317db737657474fcad (cited by lk-e94d35d1-4855-4613-814b-cecb678e494b)

```text
§ 7. Wanneer een tweede inbreuk wordt gepleegd binnen het jaar dat volgt op een definitieve administratieve veroordeling voor een identieke inbreuk, worden de minimum- en maximumbedragen van de administratieve boetes voorzien in de §§ 1 tot 4 verdubbeld.
Voor elke nieuwe inbreuk die wordt gepleegd binnen het jaar dat volgt op de definitieve administratieve veroordeling uit hoofde van een tweede inbreuk bedoeld in het vorige lid, worden de minimum- en maximumbedragen van de administratieve boeten voorzien in de §§ 1 tot 4 verdrievoudigd.
In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden.
In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het tweede lid, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 150.000 euro mogen overschrijden.
§ 8. De Regering kan de bedragen voorzien in onderhavig artikel aanpassen aan de evolutie van het indexcijfer der consumptieprijzen.
§ 9. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats dienen solidair in te staan voor de betaling van de boeten bedoeld in onderhavig artikel.
Procedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0b37f4f11e61ebaedc4d10b4 (context by lk-e94d35d1-4855-4613-814b-cecb678e494b)

```text
Art. 82. § 1. Voor de inning van de administratieve boeten, stelt iedere bestuurder een afgevaardigde aan die geen van de in artikel 80, § 1 bedoelde beambten of ambtenaren mag zijn. Deze afgevaardigde wordt " sanctionerend ambtenaar " genoemd.
§ 2. De sanctionerend ambtenaar beslist, nadat hij de overtreder in staat heeft gesteld om schriftelijk zijn verdedigingsmiddelen voor te stellen binnen vijftien werkdagen na ontvangst van de uitnodiging die aan hem werd gericht, of er een administratieve boete dient opgelegd te worden uit hoofde van de overtreding.
De gemotiveerde beslissing van de sanctionerend ambtenaar bepaalt het bedrag van de administratieve geldboete. Ze wordt aan de overtreder meegedeeld per ter post aangetekende zending, samen met een uitnodiging om de boete te betalen binnen de in artikel 83 bedoelde termijn. De sanctionerend ambtenaar voert zijn beslissing in het computersysteem.
De betaling van de boete beëindigt het optreden van de administratie.
§ 3. De administratieve beslissing die de administratieve boete oplegt, kan niet meer worden genomen vijf jaar na het feit van de overtreding.
De uitnodiging aan de overtreder om de in § 2, eerste lid bedoelde verdedigingsmiddelen voor te stellen binnen de in dat eerste lid bedoelde termijn, onderbreekt het verloop van de verjaring. Deze daad doet een nieuwe termijn ingaan van gelijke duur.
§ 4. De overtreder die de beslissing van de sanctionerend ambtenaar betwist, moet binnen twee maanden na de kennisgeving van de beslissing bij wijze van verzoek een beroep instellen vóór de burgerlijke rechtbank, op straffe van verval. Dat beroep schort de uitvoering van de beslissing op.
Inning
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-e94d35d1-4855-4613-814b-cecb678e494b)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-e94d35d1-4855-4613-814b-cecb678e494b)

```text
Art. 49. Entrée en vigueur
§ 1er. L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;
2° Dans le livre II, titre 5, chapitre 1er, section 1re, la sous-section 4, relative à la possibilité de délégation à la Commission;
3° L'article 45, relatif à la demande d'autorisation modificative introduite par un impétrant non coordonné;
4° L'article 62, relatif à l'identification du matériel;
5° Le livre VI, relatif aux recours;
6° L'article 80, § 4, alinéa 2; relatif à l'avertissement de l'administrateur et de la Commission lors du chargement dans le système informatique d'un avertissement ou d'un procès-verbal;
7° L'article 91 en ce qu'il abroge, dans l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie :
a) le titre 3, relatif à la coordination des chantiers;
b) le livre V relatif aux recours.
§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :
1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;
2° Les dispositions suivantes entreront en vigueur à une date à déterminer ultérieurement :
a) L'article 8, relatif aux autres décisions à charger dans le système informatique;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;
c) L'article 33, relatif à l'identification du matériel;
d) L'article 46, § 2, 2°.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-e94d35d1-4855-4613-814b-cecb678e494b)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
```

