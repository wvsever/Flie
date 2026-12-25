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
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 }
]
```

## lk-a37fed2c-3073-4429-8cbd-089bfa93da3f

- inputSha256: `39a21afaa903262cccf0fb72923e25f54c0fcde243a1f30a92d2b730406091db`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-12e29a511cc5fc53a9f5da48 (context), pipelines-act-1965/p-21ff3b2bb7fa13d8b42af425 (cited), pipelines-act-1965/p-d97d61ab7b28f7dd6632fde3 (context), pipelines-works-royal-decree-1988/p-cfa2db442a03726a42c2d2b1 (context), pipelines-works-royal-decree-1988/p-23a10ca2bb29e9230b5493b4 (cited), pipelines-works-royal-decree-1988/p-23be97f8ecf0ecb2ea793b70 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a37fed2c-3073-4429-8cbd-089bfa93da3f","kind":"reference","title":"Act of 12 April 1965 on the transport of gaseous and other products by pipeline, art. 16, first paragraph, 8° (point 8° inserted by the act of 28 July 1987, in force 3 October 1987; second sentence added by the act of 8 May 2014, in force 14 May 2016): the King sets the rules to be observed by everyone who carries out, has carried out or plans works near pipeline transport installations; these rules may impose safety obligations on the natural and legal persons carrying out works near pipelines, without prejudice to chapter V of the Well-being at Work Act of 4 August 1996 and its implementing decrees; the royal decree of 21 September 1988 on works near transport installations cites this provision as its legal basis","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"Voor de uitvoering van deze wet bepaalt de Koning onder meer :"},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"de voorschriften die moeten worden in acht genomen door eenieder die, in de nabijheid van vervoerinstallaties door middel van leidingen, werken uitvoert, doet uitvoeren of beoogt uit te voeren."},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"Deze voorschriften kunnen veiligheidsverplichtingen voorzien ten laste van de natuurlijke en rechtspersonen die werken uitvoeren in de nabijheid van leidingen, zonder afbreuk te doen aan de bepalingen van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-23a10ca2bb29e9230b5493b4","quote":"Gelet op de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen, inzonderheid op artikel 16, eerste lid, 8"},{"id":"e5","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"W 2014-05-08/23, art. 34, 035; Inwerkingtreding : 14-05-2016"},{"id":"e6","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"W 1987-07-28/34, art. 1, 002; Inwerkingtreding : 1987-10-03"}],"actor":{"text":"The King (federal government), for rules binding everyone who carries out, has carried out or plans works near pipeline transport installations.","evidenceIds":["e1","e2"]},"action":{"text":"Sets the rules to be observed for works near pipeline transport installations, which may include safety obligations for the natural and legal persons carrying out such works; the royal decree of 21 September 1988 cites art. 16, first paragraph, 8° as its legal basis.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The rules apply without prejudice to chapter V of the Well-being at Work Act of 4 August 1996 and its implementing decrees.","evidenceIds":["e3"]}],"timing":[{"text":"Point 8° was inserted by the act of 28 July 1987 (in force 3 October 1987); the sentence on safety obligations was added by the act of 8 May 2014, art. 34 (in force 14 May 2016), according to the Justel notes.","evidenceIds":["e6","e5"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Belgian Official Gazette 7 May 1965, numac 1965041214, in force 17 June 1965), Justel consolidation with text updates to 20 July 2026, as archived by the project (SHA-256 b9226473…5feec8e8), plain text without version IDs. The title note marks the Act repealed for the Walloon Region as regards environmental protection for installations covered by the decree of 11 March 1999; its effect on the cited articles was not verified. Amendment notes are as printed in the copy; the authentic Gazette texts were not verified.","Art. 16 also appears in a separate version for the Brussels-Capital Region in the copy (passage p-d97d61ab7b28f7dd6632fde3), with point 3° repealed for Brussels as regards worksites; point 8° reads the same there.","Context, not stated as a separate rule here: art. 17/1, § 2 (inserted by the act of 8 May 2014, in force 14 May 2016) deems the permit holder's duty to build and operate safely met when it complies with the Act, the implementing decrees of arts. 16 and 17 and its permits, and adds that, without prejudice to the obligations of those involved in works near the installations under the royal decree of 21 September 1988, the installations must withstand the internal and external loads of normal operating conditions as described in the Technical Codes, as a duty of means (passage p-b5ffa2b7f18fd23bd3d7e4b3). The royal decree's own rules are in separate records (for example lk-e2500539-d84e-43a5-a6c4-f592766650ca, lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-608832f4-cb9a-47e7-88b2-d4505472b646, lk-844199d1-7605-4c77-a0ce-bb46e1da04e5, lk-098a2972-34f1-4c76-8a13-7cae8ace3b12, lk-7957585d-cc46-443f-9d41-b69adf656824).","Sanctions for breaching implementing decrees based on arts. 16 and 17 are in lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed (administrative fine, art. 17/2, § 1, 2°) and lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb (criminal penalty, art. 19).","LR5 improvement 2026-12-24: split from the compound record lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040) found joined five provisions with different actors and legal effects: the art. 16, first paragraph, 8° delegation (lk-a37fed2c-3073-4429-8cbd-089bfa93da3f), the art. 17/2, § 1 administrative fine (lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed) and the art. 19 criminal penalty (lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb); art. 17/1, § 2 and art. 20/1, § 2 are kept as context. Quotations re-checked against the archived text.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-05-14","evidenceIds":["e5"],"note":"Start of the second sentence of Art. 16, first paragraph, 8° of the Act of 12 April 1965, added by Art. 34 of the Act of 8 May 2014 (Justel marker). The first sentence of point 8° has applied since 3 October 1987."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 16, first paragraph, 8° (the King's power to set rules for works near pipelines, legal basis of the 1988 decree)."}]}
```

## lk-ec0bef12-e136-4d8e-b625-e7de940cacb0

- inputSha256: `12325d48d3493b6bad1db6f2948c196bc5abca54544a5a09e1768812b59c912b`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-d8a992b53d90a8d0e00b9176 (context), pipelines-act-1965/p-d8a999ae06461bc0ec502cde (cited), pipelines-act-1965/p-a3a03e43e7e0f39852745745 (context), pipelines-act-1965/p-f6c2b17e6745f9a833369df0 (context), pipelines-act-1965/p-4cbd1e477b77cb159f0f21bb (cited), pipelines-act-1965/p-e7a45e71836b8e18e62d674b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec0bef12-e136-4d8e-b625-e7de940cacb0","kind":"prohibition","title":"Gas Act of 12 April 1965, art. 11 (as amended by the act of 8 May 2014, from 1 March 2017): the use for which the public domain or partly occupied private land is intended must be respected; the occupation by a gas transport installation does not dispossess, but forms a legal easement of public utility that prohibits any act that may damage the gas transport installation or its operation","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-d8a999ae06461bc0ec502cde","quote":"Deze bezetting brengt generlei bezitsberoving mee, maar vormt een wettelijke erfdienstbaarheid van openbaar nut die elke daad verbiedt welke de gasvervoerinstallatie of de exploitatie ervan kan schaden."},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-d8a999ae06461bc0ec502cde","quote":"<W 2014-05-08/23, art. 25, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1"},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-4cbd1e477b77cb159f0f21bb","quote":"De bouw en de exploitatie van vervoerinstallaties zijn aan de voorschriften van deze wet onderworpen indien deze installaties zijn bestemd of worden gebruikt :"}],"actor":{"text":"Anyone acting on public domain or private land occupied by a gas transport installation (for example a contractor excavating near a high-pressure transport pipeline).","evidenceIds":["e1"]},"action":{"text":"Must not perform any act that may damage the gas transport installation or its operation.","evidenceIds":["e1"]},"conditions":[{"text":"The land is occupied by a transport installation within the act's scope (art. 2, § 1: installations for supplying distribution system operators, large end customers and the other listed purposes).","evidenceIds":["e3"]}],"timing":[{"text":"The first sentence of art. 11 was replaced by the act of 8 May 2014, art. 25, in force from 1 March 2017 according to the Justel note.","evidenceIds":["e2"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Gas Act), consolidated Dutch text from the Justel database as archived (SHA-256 b9226473…f8e8; text updated to 20 July 2026 according to the title note). The archived extraction carries no version dates or IDs for this article. The act's scope is set by art. 2 (transport installations for supplying distribution system operators, large end customers of at least one million m³ per year, transit and the other listed purposes; hydrogen transport excluded by art. 2, § 5); it does not cover local distribution networks, which are regional matters. The authentic Belgian Official Gazette text and the other implementing royal decrees were not read. Follow-up 10 December 2026: the royal decree of 21 September 1988 on works near transport installations (pipelines-works-royal-decree-1988) was read; it sets a protected zone of 15 metres on either side of the installations, consultation of the central contact point, notice to the transport operators, trial trenches and a signed record before works in the zone, and is covered by separate propositions (lk-e2500539, lk-09c76cb5, lk-608832f4, lk-304408ba (split into lk-844199d1, lk-098a2972 and lk-7957585d), lk-414514ef, lk-80ae8983, lk-dfe85876). The Justel extraction shows replacement characters (�) for some accented letters and no cleaner copy is archived, so affected sentences are described rather than quoted.","The concrete precautions for works near transport pipelines (prior information of the operator, safety zones, supervision) are in the royal decree of 21 September 1988 (read on 10 December 2026, separate propositions named above) and regional cable-and-pipeline information rules (in Flanders KLIP, in Wallonia and Brussels other portals), which are not read here; this proposition states only the general prohibition in the act. Art. 11's second and third paragraphs read '...' (repealed).","LR5 improvement 2026-12-24: added the sanction attached to damaging an installation. Art. 19, third paragraph, of the Act applies arts. 523 and 525 of the Criminal Code to intentional damage to or destruction of any gas transport installation, and art. 19, first paragraph, punishes breaches of the Act and its implementing decrees; see lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb (art. 19, read under Criminal Code art. 78 for facts from 1 September 2026). Whether a breach of the art. 11 prohibition itself is punishable under art. 19, first paragraph, was not established.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-03-01","evidenceIds":["e2"],"note":"Start of the present first sentence of Art. 11 of the Act of 12 April 1965, under Art. 25 of the Act of 8 May 2014 (Justel marker, which names the Royal Decree of 1 December 2016). The ban on harmful acts in the second sentence has no marker and may be older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-098a2972-34f1-4c76-8a13-7cae8ace3b12

- inputSha256: `b2f6863b8d91744213027e017da9ca2c6a3307eaf6c1dab02abce1f901081b39`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (context), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (cited), pipelines-works-royal-decree-1988/p-c5b3530fa4aa01619f09f5fb (cited), pipelines-works-royal-decree-1988/p-42fe6b048470d71868897e48 (cited), pipelines-works-royal-decree-1988/p-37fd8d60cfa27614b9b7c4be (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-098a2972-34f1-4c76-8a13-7cae8ace3b12","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 6/2, § 2 (chapter III, from 1 July 2019): where the client is a transporter or a recognised operator of underground public utility works, for works other than small planned works and urgent repairs, the contractor (aannemer), before starting, consults the central point on the presence of transport installations, notifies the transporters of the place, planning and nature of the works by an electronic message through the central point and confirms the actual start to them by telephone at least three working days in advance; the transporters answer within fifteen working days, and a transporter needing more information or considering special instructions necessary invites the contractor by telephone to a consultation held within fifteen working days (or at an agreed later date); information passed on under art. 6/1 does not release the contractor from notifying and requesting information","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Werken andere dan deze bepaald in de artikelen 6/3 en 6/4."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt."},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen de vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties, met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Indien de vervoerder meer inlichtingen nodig heeft van de aannemer over de ontworpen werken om hem de passende veiligheidsvoorschriften te kunnen bezorgen"},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"nodigt hij telefonisch, zo snel mogelijk na ontvangst van de kennisgeving bedoeld in het tweede lid, de aannemer uit voor overleg. Dit overleg vindt plaats binnen de vijftien werkdagen vanaf ontvangst van deze kennisgeving. Indien dit door omstandigheden niet haalbaar is, kan in onderling overleg een datum binnen een redelijke termijn afgesproken worden."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"vindt het overleg plaats binnen de termijn van vijftien werkdagen vanaf ontvangst van dat bericht of indien een langere termijn wordt overeengekomen, binnen de termijn zoals meegedeeld in het telefonisch contact."},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken."},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c5b3530fa4aa01619f09f5fb","quote":"Deze overdracht van informatie ontheft de aannemer niet van zijn verplichtingen om via de voorziene procedure melding te doen en informatie aan te vragen."},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;"},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e13","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>"}],"actor":{"text":"The contractor (aannemer): any natural or legal person who carries out the works, for its own account or for a client, outside an employment contract; here works for a transporter or recognised utility operator.","evidenceIds":["e1","e3","e11"]},"action":{"text":"Before starting the works, consults the central point about the presence of transport installations; notifies the transporters of the place, planning and nature of the works by an electronic message through the central point; and confirms the actual start of the works to the transporters concerned by telephone.","evidenceIds":["e3","e4","e9"]},"conditions":[{"text":"Chapter III applies when the client is a transporter or an operator of underground public utility works recognised by the federal energy minister or delegate; art. 6/2 covers works other than small planned works (art. 6/3) and urgent repairs (art. 6/4).","evidenceIds":["e1","e2"]},{"text":"Information that the utility operator or transporter wishing to carry out works passes on to the contractor from the transporters' yearly data (art. 6/1) does not release the contractor from notifying and requesting information through the procedure.","evidenceIds":["e10"]}],"timing":[{"text":"Within fifteen working days of receiving the notification the transporters give the contractor the useful available information on the existence and location of the installations, including new or modified installations, and notify it of the general and specific safety measures to be observed.","evidenceIds":["e5"]},{"text":"If the transporter needs more information from the contractor to provide suitable safety prescriptions, or considers special instructions necessary, it invites the contractor by telephone as soon as possible after receiving the notification; the consultation takes place within fifteen working days of receipt or, if circumstances do not allow, on a date agreed within a reasonable period. Where the utility operator is bound by a binding deadline, the consultation takes place within fifteen working days of receipt or, if a longer period is agreed, within the period given in the telephone contact.","evidenceIds":["e6","e7","e8"]},{"text":"Telephone confirmation of the actual start at least three working days before the works begin.","evidenceIds":["e9"]}],"quantities":[{"text":"Fifteen working days (transporters' answer; consultation); three working days (telephone confirmation).","evidenceIds":["e5","e7","e9"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","Who counts as a recognised operator of underground public utility works (art. 1, 7°, with recognition by the energy minister in art. 6) and the list of recognised operators were not verified. The source of the utility operator's binding deadlines referred to in the consultation clause is not in the text.","LR5 improvement 2026-12-24: split from the compound record lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, which three initial reviews (Opus claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040; GPT-6.2 gpt62-lr7c-20261220-1723) found joined the duties of different actors and triggers in art. 6/2: § 1 (client or designer, design stage) in lk-844199d1-7605-4c77-a0ce-bb46e1da04e5, § 2 (contractor, before the start) in lk-098a2972-34f1-4c76-8a13-7cae8ace3b12 and § 3 (contractor, works in the protected zone) in lk-7957585d-cc46-443f-9d41-b69adf656824. Quotations re-checked against the archived text. This record states § 2; the ban on works in the protected zone before all transporters have answered, the trial trenches, the findings document and the route marking (§ 3) are in lk-7957585d-cc46-443f-9d41-b69adf656824.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e12","e13"],"note":"Start of the present wording of Arts. 6, 6/1 and 6/2 § 2 of the Royal Decree of 21 September 1988, as replaced or inserted by the Royal Decree of 22 April 2019 (Justel markers). Its definitions in Art. 1 have the same start. An earlier wording of the decree applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780","evidenceIds":["e3","e4","e9"],"note":"Atomic successor: art. 6/2, § 2 (contractor's central point consultation, notification and telephone confirmation before the start)."}]}
```

## lk-09c76cb5-897d-4e43-b1ba-32f89facfa42

- inputSha256: `6e68da65e28ae88b1a53552ffc7f6a1ea5568db9bf14aa01957b3d26fa99d760`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-47a0b23ea1202b2d0795436a (context), pipelines-works-royal-decree-1988/p-37dda205312d282f0a8f92b1 (cited), pipelines-works-royal-decree-1988/p-c218bbbc97c7ee129e09cb22 (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (cited), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09c76cb5-897d-4e43-b1ba-32f89facfa42","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 4 (chapter II, from 1 July 2019): before starting any works other than urgent repairs, the contractor (aannemer) consults the central point on the presence of transport installations, notifies the transporters of place, planning and nature of the works electronically through the central point, consults them after their answer (due within fifteen working days), provides the extra measures in the protected zone, and confirms the actual start to the transporters by telephone at least three working days in advance","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"De bepalingen van dit artikel zijn van toepassing op alle werken uitgezonderd de in artikel 5/1 bedoelde herstellingswerken die spoed eisen."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen deze vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties"},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"Na ontvangst van die inlichtingen pleegt de aannemer overleg met de vervoerders en voorziet in de beschermde zone de bijkomende maatregelen die moeten genomen worden ten einde de veiligheid en de goede instandhouding van de vervoerinstallaties te verzekeren."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d706e4d2bb6c0e5462a4b30c","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de werken: alle werken die onder, op of boven openbaar domein of particuliere eigendommen worden uitgevoerd en vervoerinstallaties kunnen schaden, onder meer het bouwen, het afbreken, het aanleggen van draineerbuizen, het diepploegen en diepwoelen, uitgraven of uitvoeren van grondwerk op een diepte van meer dan vijftig centimeter, het aanaarden, het boren, het persen, het inheien van palen of schuttingsplanken, het opstapelen op de grond van zware voorwerpen, het wijzigen van het grondprofiel, het aanplanten of verwijderen van diepwortelende planten, mijn-, graverij- of groefwerken, het verkeer met zware werktuigen buiten de hiervoor aangelegde wegen, het gebruik van springstoffen, het ruimen van grachten;"},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;"},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden."},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"het centraal meldpunt: de internettoepassing die als doel heeft iedereen die werken plant de mogelijkheid te geven zich te informeren over de aanwezigheid van vervoersinstallaties in de nabijheid van de bedoelde werken; deze toepassing mag enkel worden geëxploiteerd door rechtspersonen die hiervoor zijn aangesteld door de minister bevoegd voor Energie."},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"Met \"centraal meldpunt\" wordt ook bedoeld een met het centraal meldpunt verbonden en door een bevoegde gewestelijke overheid erkende internettoepassing met gelijkaardige doelstelling;"},{"id":"e13","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e14","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>"}],"actor":{"text":"The contractor (aannemer): any natural or legal person who carries out works, for its own account or for a client, outside an employment contract.","evidenceIds":["e2","e3","e9"]},"action":{"text":"Before starting the works, consults the central point about the presence of transport installations; notifies the transporters of the place, planning and nature of the works by an electronic message through the central point; after receiving their information, consults them and provides the additional measures in the protected zone; and confirms the actual start of the works to the transporters concerned by telephone.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"Works (werken) means all works under, on or above public or private land that can harm transport installations, including building, demolition, laying drainage pipes, deep ploughing, excavation or earthworks deeper than 50 cm, drilling, pressing, driving piles or sheet piles, stacking heavy objects, changing the ground profile, planting or removing deep-rooting plants, quarrying, heavy machinery off the roads, explosives and ditch clearing.","evidenceIds":["e8"]},{"text":"Chapter II applies when the works do not fall under chapter III (client is a transporter or recognised utility operator; separate propositions).","evidenceIds":["e7"]},{"text":"The central point (centraal meldpunt) is the internet application, operated only by legal persons designated by the federal energy minister, through which anyone planning works can find out whether transport installations are nearby; it also covers an internet application with a similar purpose that is connected to it and recognised by a competent regional authority (art. 1, 8°).","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Urgent repair works of art. 5/1 are excluded from art. 4.","evidenceIds":["e1"]}],"timing":[{"text":"Central point consultation and notification before the start; transporters answer within fifteen working days of receiving the notification with the useful available information on the existence and location of the installations, including new or modified installations, and notify the contractor of the general and specific safety measures to be observed; telephone confirmation of the actual start at least three working days before the works begin.","evidenceIds":["e2","e4","e10","e6"]}],"quantities":[{"text":"Fifteen working days; three working days; excavation or earthworks deeper than fifty centimetres listed as works.","evidenceIds":["e4","e6","e8"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","Art. 5/1 (urgent repairs under chapter II: start after telephone notice and consultation, confirmation within twenty-four hours by letter, e-mail or central point, 25 cm mechanical top-layer rule) was read as context but is outside this batch and is not covered by a proposition here. The decree itself sets no penalty. The Act of 12 April 1965 does: art. 17/2, § 1, 2° (administrative fine of €50 to €20,000 for breaching implementing decrees based on arts. 16 and 17) and art. 19 (criminal penalties for breaching the Act's implementing decrees), recorded in lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed (administrative fine) and lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb (criminal penalty), successors of the split record lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4; whether and how they apply to a given breach of art. 4 was not established.","LR5 improvement 2026-12-24: added the content of the transporters' answer under art. 4, third paragraph (new or modified installations; general and specific safety measures to be observed) and the full art. 1, 8° definition of the central point, which also covers a connected internet application recognised by a competent regional authority. Not split: art. 4 sets one pre-start procedure for one actor (the contractor) and one trigger (works under chapter II other than urgent repairs); the transporters' fifteen-working-day answer is stated only as timing. The ban on starting works in the protected zone before all transporters have answered, the trial trenches, the findings document and the route marking are in art. 5 (lk-608832f4-cb9a-47e7-88b2-d4505472b646); urgent repairs (art. 5/1) are outside this record.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e13","e14"],"note":"Start of the present wording of Arts. 2 and 4 of the Royal Decree of 21 September 1988, as replaced or inserted by the Royal Decree of 22 April 2019 (Justel markers). Its definitions in Art. 1 have the same start. An earlier wording of the decree applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7957585d-cc46-443f-9d41-b69adf656824

- inputSha256: `f6648ad3952f48c9eea73c457c47bbb1f613bc833bd861a8c2f98bd3517e19b9`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (context), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (cited), pipelines-works-royal-decree-1988/p-c5b3530fa4aa01619f09f5fb (context), pipelines-works-royal-decree-1988/p-42fe6b048470d71868897e48 (cited), pipelines-works-royal-decree-1988/p-37fd8d60cfa27614b9b7c4be (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7957585d-cc46-443f-9d41-b69adf656824","kind":"prohibition","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 6/2, § 3 (chapter III, from 1 July 2019): where the client is a transporter or a recognised operator of underground public utility works, for works other than small planned works and urgent repairs, works in a protected zone may not start before the contractor has received the useful information from all transporters concerned in answer to its § 2 notification, and may only be carried out after the contractor, in the transporter's presence, has located the installations with trial trenches and taken all measures to protect and preserve them, unless the transporter waives the trenches or its presence; the transporter draws up on site a findings document signed by contractor and transporter and consultable on site at all times or, if it does not come on site, sends the contractor a document with its assessment; the contractor maintains the marking of the route on site as fixed in the findings document","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Werken andere dan deze bepaald in de artikelen 6/3 en 6/4."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Er kan niet tot de uitvoering van werken in een beschermde zone worden overgegaan dan nadat de aannemer in antwoord op zijn in paragraaf 2, tweede lid, bedoelde kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals bepaald in hetzelfde lid, ontvangen heeft."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Onverminderd de verplichtingen van de vervoerder zoals bepaald in de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen, mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen."},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De vervoerder kan beslissen af te wijken van het tweede lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven. In voorkomend geval wordt de keuze van afwijking in het document van vaststelling bedoeld in het vierde lid opgenomen."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De betrokken vervoerder(s) maakt/maken ter plaatse een document van vaststelling op waarin de veiligheids- en instandhoudingsmaatregelen, en de vaststellingen worden opgenomen."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer."},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De aannemer is verantwoordelijk voor het instandhouden van de markering van het tracé van de vervoerinstallaties op de werf zoals zij werd vastgesteld in het document van vaststelling bedoeld in het vierde lid."},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"uitgezonderd voor de toepassing van hoofdstuk III waar de beschermde zone 15 meter aan weerszijden van de vervoerinstallaties bedraagt, of kleinere breedte zoals overeengekomen tussen de vervoerder en de uitbater van ondergrondse bouwwerken van openbaar nut"},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>"}],"actor":{"text":"The contractor carrying out works in a protected zone for a transporter or recognised utility operator.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Does not start works in the protected zone until the useful available information from all transporters concerned has been received; carries out the works only after locating the installations by trial trenches in the transporter's presence and taking all measures to protect and preserve them; signs the findings document drawn up on site by the transporter; and maintains the marking of the route of the installations on site as fixed in that document.","evidenceIds":["e3","e4","e6","e7","e9"]},"conditions":[{"text":"Chapter III applies when the client is a transporter or an operator of underground public utility works recognised by the federal energy minister or delegate; art. 6/2 covers works other than small planned works (art. 6/3) and urgent repairs (art. 6/4).","evidenceIds":["e1","e2"]},{"text":"For chapter III the protected zone is 15 m on either side of the installation, or a smaller width agreed between the transporter and the utility operator.","evidenceIds":["e10"]},{"text":"The paragraph applies without prejudice to the transporter's own obligations under the technical code for the operation, supervision, maintenance and inspection of pipeline transport installations.","evidenceIds":["e4"]}],"exceptions":[{"text":"The transporter may decide that no trial trenches are dug, or that it need not be present when they are dug; that choice is recorded in the findings document. The text names only these two derogations from the second paragraph.","evidenceIds":["e5"]},{"text":"Where the transporter does not come to the site, it draws up a document with its assessment and sends it to the contractor.","evidenceIds":["e8"]}],"timing":[{"text":"The findings document, signed by contractor and transporter, is consultable on site at all times.","evidenceIds":["e7"]}],"quantities":[{"text":"Protected zone 15 m or an agreed smaller width.","evidenceIds":["e10"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","Who counts as a recognised operator of underground public utility works (art. 1, 7°, with recognition by the energy minister in art. 6) and the list of recognised operators were not verified. The technical code (art. 1, 12°: approved by ministerial decree of 7 June 2017) is not archived and was not read.","LR5 improvement 2026-12-24: split from the compound record lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, which three initial reviews (Opus claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040; GPT-6.2 gpt62-lr7c-20261220-1723) found joined the duties of different actors and triggers in art. 6/2: § 1 (client or designer, design stage) in lk-844199d1-7605-4c77-a0ce-bb46e1da04e5, § 2 (contractor, before the start) in lk-098a2972-34f1-4c76-8a13-7cae8ace3b12 and § 3 (contractor, works in the protected zone) in lk-7957585d-cc46-443f-9d41-b69adf656824. Quotations re-checked against the archived text. This record states § 3; the § 2 notification it depends on is in lk-098a2972-34f1-4c76-8a13-7cae8ace3b12.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e11","e12"],"note":"Start of the present wording of Arts. 6 and 6/2 § 3 of the Royal Decree of 21 September 1988, as replaced or inserted by the Royal Decree of 22 April 2019 (Justel markers). Its definitions in Art. 1 have the same start. An earlier wording of the decree applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780","evidenceIds":["e3","e4","e9"],"note":"Atomic successor: art. 6/2, § 3 (no works in the protected zone before all answers; trial trenches, protective measures, findings document, route marking)."}]}
```

## lk-844199d1-7605-4c77-a0ce-bb46e1da04e5

- inputSha256: `f05df2e6303816f754e04057ee081a18cb702d019d59e63a121bd737cc272367`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (context), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (cited), pipelines-works-royal-decree-1988/p-c5b3530fa4aa01619f09f5fb (context), pipelines-works-royal-decree-1988/p-42fe6b048470d71868897e48 (cited), pipelines-works-royal-decree-1988/p-37fd8d60cfa27614b9b7c4be (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-844199d1-7605-4c77-a0ce-bb46e1da04e5","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 6/2, § 1 (chapter III, from 1 July 2019): where the client is a transporter or a recognised operator of underground public utility works, for works other than small planned works and urgent repairs, the client (bouwheer) or the designer on its behalf, from the design stage, consults the central point to know whether the planned works lie in a protected zone, immediately notifies the transporters of the nature, planning and place of the planned works by an electronic message through the central point, and passes the information obtained and the measures to be taken to the contractor; the transporters answer within fifteen working days, and a transporter needing more information or considering special instructions necessary invites the client or designer by telephone to a consultation held within fifteen working days of the notification (or at an agreed later date)","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Werken andere dan deze bepaald in de artikelen 6/3 en 6/4."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Vanaf het ontwerpen van werken wint de bouwheer of, in zijn naam, de ontwerper, inlichtingen in, ten einde te weten of de ontworpen werken zich in een beschermde zone bevinden."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Daartoe raadpleegt hij het centraal meldpunt om te weten of de ontworpen werken zich in een beschermde zone bevinden."},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De bouwheer of, namens deze, de ontwerper verwittigt onmiddellijk de vervoerders van de aard, de planning en de plaats van de ontworpen werken door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Binnen vijftien werkdagen na ontvangst van deze kennisgeving, geven de vervoerders de nuttige beschikbare inlichtingen over de bestaande vervoerinstallaties, waaronder de situatieplannen van de bestaande en, in voorkomend geval, van de in ontwerp zijnde vervoerinstallaties en de veiligheidsvoorschriften die voor en na de start van de werken moeten worden nageleefd."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Indien de vervoerder meer inlichtingen nodig heeft van de bouwheer of ontwerper over de ontworpen werken om hem de passende veiligheidsvoorschriften te kunnen bezorgen"},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"nodigt hij telefonisch, zo snel mogelijk na ontvangst van de kennisgeving bedoeld in het eerste lid, de bouwheer of de ontwerper uit voor overleg. Dit overleg vindt plaats binnen de vijftien werkdagen na ontvangst van deze kennisgeving. Indien dit door omstandigheden niet haalbaar is, kan in onderling overleg een datum binnen een redelijke termijn afgesproken worden."},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Voor werken waarbij de uitbater van ondergrondse bouwwerken van openbaar nut gebonden is aan een bindende termijn, vindt het overleg plaats binnen de termijn van vijftien werkdagen vanaf ontvangst van de kennisgeving bedoeld in het eerste lid of indien een langere termijn wordt overeengekomen, binnen de termijn zoals meegedeeld in het telefonisch contact."},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De bouwheer of, namens deze, de ontwerper deelt aan de aannemer de ingewonnen inlichtingen en de te nemen maatregelen mee."},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"uitgezonderd voor de toepassing van hoofdstuk III waar de beschermde zone 15 meter aan weerszijden van de vervoerinstallaties bedraagt, of kleinere breedte zoals overeengekomen tussen de vervoerder en de uitbater van ondergrondse bouwwerken van openbaar nut"},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de bouwheer: elke natuurlijke of rechtspersoon die beslist werken te verwezenlijken, ongeacht of die voor het ontwerp of de uitvoering van de werken een beroep doet op derden;"},{"id":"e13","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"het centraal meldpunt: de internettoepassing die als doel heeft iedereen die werken plant de mogelijkheid te geven zich te informeren over de aanwezigheid van vervoersinstallaties in de nabijheid van de bedoelde werken"},{"id":"e14","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e15","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>"}],"actor":{"text":"The client (bouwheer: whoever decides to have works carried out, whether or not it uses third parties for design or execution; here a transporter or recognised utility operator) or the designer on its behalf.","evidenceIds":["e1","e3","e12"]},"action":{"text":"From the design stage, consults the central point to know whether the planned works lie in a protected zone; immediately notifies the transporters of the nature, planning and place of the planned works by an electronic message through the central point; and passes the information obtained and the measures to be taken to the contractor.","evidenceIds":["e3","e4","e5","e10"]},"conditions":[{"text":"Chapter III applies when the client is a transporter or an operator of underground public utility works recognised by the federal energy minister or delegate; art. 6/2 covers works other than small planned works (art. 6/3) and urgent repairs (art. 6/4).","evidenceIds":["e1","e2"]},{"text":"For chapter III the protected zone is 15 m on either side of the installation, or a smaller width agreed between the transporter and the utility operator.","evidenceIds":["e11"]},{"text":"The central point is the internet application through which anyone planning works can find out whether transport installations are nearby (art. 1, 8°).","evidenceIds":["e13"]}],"timing":[{"text":"Within fifteen working days of receiving the notification the transporters give the useful available information on the existing installations, including site plans of existing and, where applicable, planned installations and the safety prescriptions to be observed before and after the start of the works.","evidenceIds":["e6"]},{"text":"If the transporter needs more information from the client or designer to provide suitable safety prescriptions, or considers special instructions necessary, it invites the client or designer by telephone as soon as possible after receiving the notification; the consultation takes place within fifteen working days of receipt or, if circumstances do not allow, on a date agreed within a reasonable period. Where the utility operator is bound by a binding deadline, the consultation takes place within fifteen working days of receipt or, if a longer period is agreed, within the period given in the telephone contact.","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"Fifteen working days (transporters' answer; consultation); protected zone 15 m or an agreed smaller width.","evidenceIds":["e6","e8","e11"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","Who counts as a recognised operator of underground public utility works (art. 1, 7°, with recognition by the energy minister in art. 6) and the list of recognised operators were not verified. The source of the utility operator's binding deadlines referred to in the consultation clause is not in the text.","LR5 improvement 2026-12-24: split from the compound record lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, which three initial reviews (Opus claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040; GPT-6.2 gpt62-lr7c-20261220-1723) found joined the duties of different actors and triggers in art. 6/2: § 1 (client or designer, design stage) in lk-844199d1-7605-4c77-a0ce-bb46e1da04e5, § 2 (contractor, before the start) in lk-098a2972-34f1-4c76-8a13-7cae8ace3b12 and § 3 (contractor, works in the protected zone) in lk-7957585d-cc46-443f-9d41-b69adf656824. Quotations re-checked against the archived text. This record states § 1; the contractor's own consultation and notification are not replaced by the client's (§ 2, lk-098a2972-34f1-4c76-8a13-7cae8ace3b12).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e14","e15"],"note":"Start of the present wording of Arts. 6 and 6/2 § 1 of the Royal Decree of 21 September 1988, as replaced or inserted by the Royal Decree of 22 April 2019 (Justel markers). Its definitions in Art. 1 have the same start. An earlier wording of the decree applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780","evidenceIds":["e3","e5","e10"],"note":"Atomic successor: art. 6/2, § 1 (client or designer, design-stage consultation, notification and hand-over to the contractor)."}]}
```

## lk-5f1676d3-256b-46be-a49b-90427d0fef67

- inputSha256: `a5578194d041550f523adbea89155c0f26c5055d2a2cfe7ef49b40872185602a`
- dependencyDigests: `{}`
- passages: road-works-signalling-ministerial-decree-1999/p-531bee79f0e545f0f4cac297 (context), road-works-signalling-ministerial-decree-1999/p-f700156632f75ea2e42c9cdd (cited), road-works-signalling-ministerial-decree-1999/p-b9f54714fe083f514e858f07 (context), road-works-signalling-ministerial-decree-1999/p-09163eaf5d12d26e7e46c833 (cited), road-works-signalling-ministerial-decree-1999/p-395ec86b3b08b527bf0b65e8 (cited), road-works-signalling-ministerial-decree-1999/p-60f4bf01e0b014bb43515700 (context), ghent-infrastructure-works-regulation-2021/p-111b3a0fdf9df016201d9485 (context), ghent-infrastructure-works-regulation-2021/p-e0ec7cd47883800fdc3d6590 (cited), ghent-infrastructure-works-regulation-2021/p-28039aa2de438ee5a6885df8 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f1676d3-256b-46be-a49b-90427d0fef67","kind":"obligation","title":"Ministerial decree of 7 May 1999, arts. 3 and 4: past the works the contractor places a black board showing in yellow the name and telephone number of the person responsible for the signalling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e2","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-395ec86b3b08b527bf0b65e8","quote":"b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werk vermeld wordt in het geel op een bord met zwarte achtergrond (M.B. 07.05.1999 betreffende"},{"id":"e5","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m."},{"id":"e6","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-395ec86b3b08b527bf0b65e8","quote":"De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m."},{"id":"e7","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-09163eaf5d12d26e7e46c833","quote":"b) Op ten hoogste 50 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.\nDe letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m."},{"id":"e8","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-09163eaf5d12d26e7e46c833","quote":"4.2. Werken die het verkeer weinig hinderen.\nHet betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan beïnvloeden."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III"},{"id":"e10","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad"},{"id":"e11","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"}],"actor":{"text":"The contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Places past the works a board that shows, in yellow on a black background, the name and telephone number of the person responsible for the signalling.","evidenceIds":["e1","e2","e7"]},"conditions":[{"text":"Art. 21 of the Ghent regulation on infrastructure and utility works also has the utility company or client show this contact on such a board during the works, with a reference to the ministerial decree.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Second-category works (art. 3): between 50 m and 100 m past the work, letters and figures at least 0.12 m high.","evidenceIds":["e1","e5"]},{"text":"Third-category works that strongly hinder traffic (art. 4.1): at most 50 m past the work, letters and figures at least 0.06 m high.","evidenceIds":["e7"]},{"text":"Third-category works that hinder traffic little (art. 4.2: less than one lane, or the width of a lane, is taken from the carriageway, or the works are beside the carriageway but influence its traffic): at most 30 m past the work, letters and figures at least 0.06 m high.","evidenceIds":["e2","e6","e8"]}],"limitations":["Source: ministerial decree of 7 May 1999 on the signalling of works and traffic obstacles on the public road (`road-works-signalling-ministerial-decree-1999`, Justel consolidation; repealed for the Walloon Region from 1 March 2021). Second category: roads above 50 km/h up to 90 km/h; third category: roads up to 50 km/h; the rules for other categories are not stated here.","Whether the decree stays in force in Flanders once the Road Code of 1975 is repealed there (1 June 2027), and whether a Flemish implementing decree replaces it, was not verified (Justel lists no implementing decree of the Flemish regulation).","Split on 23 December 2026 from lk-4decdd2d-ec7a-4049-b184-138f9d1678ab; this record states only the board with the signalling contact's name and telephone number.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e9","e10","e11"],"note":"Latest start among the parts: Art. 21 of the Ghent regulation on infrastructure and utility works, in force on 1 April 2021 (Art. 69; Art. 21 is outside chapter III). The board duty itself, in Arts. 3 and 4 of the Ministerial Decree of 7 May 1999, is older: under Art. 13 and the publication on 21 May 1999 it started on 1 October 1999. Whether the ministerial decree still applies in Flanders after 1 June 2027 is not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; the effect of the repeal of the 1975 Road Code in Flanders on 1 June 2027 is not verified."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-4decdd2d-ec7a-4049-b184-138f9d1678ab","evidenceIds":["e1"],"note":"Atomic successor: the board with the signalling contact's name and telephone number."}]}
```

## lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c

- inputSha256: `4205b540566b6a048c1daeb24de1ee93aae760a08357856ffcef8fb3de7b7994`
- dependencyDigests: `{}`
- passages: vcro-codex/p-746cd607c17cbc81827eb641 (context), vcro-codex/p-11d49a63d4fdb15149236381 (cited), vcro-codex/p-60d43bc6973bd5f55f1a3a30 (context), flemish-permit-decree-2014/p-43343d23affdb9b797fbb430 (context), flemish-permit-decree-2014/p-466b5661d4f240a22e99577d (cited), flemish-permit-decree-2014/p-4e624530517ca42e65285ee2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c","kind":"reference","title":"Flemish Spatial Planning Code (VCRO) art. 4.2.2, § 2 (version from 1 March 2026): an acknowledgement of a notification (meldingsakte) counts as an environmental permit for urban-development acts for the application of rules in other policy fields than spatial planning, and is equated with a prior authorisation to build for art. 4 of the Architect Act of 20 February 1939, unless the acknowledgement concerns only acts that are not built","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"vcro-codex","passageId":"p-11d49a63d4fdb15149236381","versionId":"1510517","versionStart":"2026-03-01","quote":"§ 2. Een meldingsakte wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening. Een meldingsakte wordt ook gelijkgesteld met een voorafgaande toelating om te bouwen wat betreft de toepassing van artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, tenzij de meldingsakte alleen betrekking heeft op handelingen die niet gebouwd worden."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-466b5661d4f240a22e99577d","versionId":"1254837","versionStart":"2017-02-23","quote":"§ 2. Een melding wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening."}],"actor":{"text":"Person whose notification of urban-development acts has been acknowledged (meldingsakte), and the authorities applying rules of other policy fields or the Architect Act.","evidenceIds":["e1"]},"action":{"text":"The acknowledgement (meldingsakte) counts as an environmental permit for urban-development acts for rules in other policy fields than spatial planning, and as a prior authorisation to build for art. 4 of the Architect Act of 20 February 1939.","evidenceIds":["e1"]},"conditions":[{"text":"The effect attaches to the acknowledgement (meldingsakte), not to the filing of the notification.","evidenceIds":["e1"]}],"exceptions":[{"text":"The equivalence with a prior authorisation to build does not apply where the acknowledgement concerns only acts that are not built.","evidenceIds":["e1"]}],"timing":[{"text":"Historical context: in the wording of art. 297 of the Environmental Permit Decree (text from 23 February 2017) the same effects attached to the notification (melding) itself; the versions between 2017 and 1 March 2026 were not compared.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Spatial Planning Code (vcro-codex, SHA-256 ef1c1d24…); art. 4.2.2 is shown in its version from 1 March 2026 (Codex version 1510517, no end date), the only version of that article in the archive. The amending provision behind that version was not identified in the archived texts. Whether it is still the version in force on 23 December 2026 was not verified.","Read with art. 4 of the Architect Act (architect duty for works for which a prior authorisation to build is imposed), this equivalence can bring notified works that are built under that duty; that consequence and the rules exempting works from an architect's cooperation were not researched here.","When a notification counts as acknowledged (including a deemed acknowledgement) is set by arts. 111 and 112 of the Environmental Permit Decree (lk-d00297ce-8b00-49bd-b636-0989a40a2161).","LR5 improvement 2026-12-23: split from the compound record lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15, which a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and a blind Opus initial review (claude-w25-rev-b) found joined the Government's power under § 1 with the legal effect of § 2 and mixed the 2017 amending text with the version from 1 March 2026; this record states § 2 (the legal effect of an acknowledgement) on the consolidated VCRO text, with the 2017 wording of art. 297 of the Environmental Permit Decree only as historical context. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.2.2 of the Flemish Spatial Planning Code. The amending decree and its transitional rules are not archived. The older wording from 23 February 2017 in the record is history only."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15","evidenceIds":["e1"],"note":"Atomic successor: VCRO art. 4.2.2, § 2 (version from 1 March 2026)."}]}
```

## lk-d693286c-20be-4ac9-8075-12d1a990b289

- inputSha256: `331ea603098a55f89188519130252dfeb65e1b98c65358c92840c4f5c5592bc4`
- dependencyDigests: `{}`
- passages: vcro-codex/p-c803303b139b81db17c3a525 (context), vcro-codex/p-746cd607c17cbc81827eb641 (cited), vcro-codex/p-11d49a63d4fdb15149236381 (context), flemish-permit-decree-2014/p-978da8333f818b219fc75942 (context), flemish-permit-decree-2014/p-43343d23affdb9b797fbb430 (cited), flemish-permit-decree-2014/p-466b5661d4f240a22e99577d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d693286c-20be-4ac9-8075-12d1a990b289","kind":"reference","title":"Flemish Spatial Planning Code (VCRO) art. 4.2.2, § 1 (version from 1 March 2026): the Flemish Government determines the cases in which the permit duty for urban-development acts is replaced by a compulsory notification; the notification duty can be introduced only for permit-bound urban-development acts of a temporary character and never for acts in spatially vulnerable areas, except park areas","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"vcro-codex","passageId":"p-746cd607c17cbc81827eb641","versionId":"1510517","versionStart":"2026-03-01","quote":"De Vlaamse Regering bepaalt de gevallen waarin de vergunningsplicht voor stedenbouwkundige handelingen vervangen wordt door een verplichte melding van de handelingen."},{"id":"e2","sourceId":"vcro-codex","passageId":"p-746cd607c17cbc81827eb641","versionId":"1510517","versionStart":"2026-03-01","quote":"De meldingsplicht kan alleen ingevoerd worden voor vergunningsplichtige stedenbouwkundige handelingen met een tijdelijk karakter."},{"id":"e3","sourceId":"vcro-codex","passageId":"p-746cd607c17cbc81827eb641","versionId":"1510517","versionStart":"2026-03-01","quote":"De meldingsplicht, vermeld in het eerste lid, kan nooit worden ingevoerd voor handelingen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-43343d23affdb9b797fbb430","versionId":"1254837","versionStart":"2017-02-23","quote":"De meldingsplichten, vermeld in het eerste en het tweede lid, kunnen nooit worden ingevoerd voor handelingen die in een ruimtelijk kwetsbaar gebied liggen."}],"actor":{"text":"Flemish Government (designating the urban-development acts that are notifiable instead of permit-bound).","evidenceIds":["e1"]},"action":{"text":"Determines the cases in which the permit duty for urban-development acts is replaced by a compulsory notification, within the limits of § 1.","evidenceIds":["e1"]},"conditions":[{"text":"The notification duty can be introduced only for permit-bound urban-development acts of a temporary character.","evidenceIds":["e2"]}],"exceptions":[{"text":"The notification duty can never be introduced for acts in a spatially vulnerable area, except park areas.","evidenceIds":["e3"]}],"timing":[{"text":"Historical context: in the wording of art. 297 of the Environmental Permit Decree (VCRO art. 4.2.2 as replaced, text from 23 February 2017), notification duties could never be introduced for acts in a spatially vulnerable area, without the park-area exception; the versions between 2017 and 1 March 2026 were not compared.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Spatial Planning Code (vcro-codex, SHA-256 ef1c1d24…); art. 4.2.2 is shown in its version from 1 March 2026 (Codex version 1510517, no end date), the only version of that article in the archive. The amending provision behind that version was not identified in the archived texts. Whether it is still the version in force on 23 December 2026 was not verified.","The 2017 wording (art. 297 of the Environmental Permit Decree, flemish-permit-decree-2014, Codex version 1254837) also held sentences on a minimal margin of appreciation and on exempt works that could be made notifiable; those are not in the version from 1 March 2026 and are not stated here as current law.","Which acts the Flemish Government has made notifiable is set in the notification decree of 16 July 2010 (see lk-08082626-9fce-41bd-8e91-6856b2c0cf2d on its art. 5/1); § 3 of art. 4.2.2 on regularising notifications is not covered.","LR5 improvement 2026-12-23: split from the compound record lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15, which a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and a blind Opus initial review (claude-w25-rev-b) found joined the Government's power under § 1 with the legal effect of § 2 and mixed the 2017 amending text with the version from 1 March 2026; this record states § 1 (the Government's power and its limits) on the consolidated VCRO text, with the 2017 wording of art. 297 of the Environmental Permit Decree only as historical context. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.2.2 of the Flemish Spatial Planning Code. The amending decree and its transitional rules are not archived. The older wording from 23 February 2017 in the record is history only."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15","evidenceIds":["e1"],"note":"Atomic successor: VCRO art. 4.2.2, § 1 (version from 1 March 2026)."}]}
```

## lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1

- inputSha256: `5e8eeb95f0438bac74d6e4b326e9d84afbf741e4f164589cb6d519d166df074f`
- dependencyDigests: `{"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff": "1f9068580ee9c97864e14b1fe5cb4d0b52b12a36003d8a946bedbfa5d9f40c67", "lk-d39c8926-fd37-4115-8dd6-85eb80850fa5": "fc75a5c2cd7d941a0d6ee6c878446da342ccad428707a72631f34de5757d9509"}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7239f1abcd0bd6ab4f3e6465 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b00f5507d8df4d335200e61 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-3e9e2de9493bbbb6a50c8851 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-98a541db009ed06cb06cfe7a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (context), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), gazette-2025-04-29-codt-r-iv-1-1/p-c2298017ea6abf5f29bb7946 (context), gazette-2025-04-29-codt-r-iv-1-1/p-e0ab354a5fdcc528aa76cd8e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-aab43ae710ad9822d18b9a88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature heading V1 (from 1 July 2025): placing one or more mobile shelters (art. 1 D, 2° of the Walloon Tourism Code) under cumulative conditions: each shelter has an area of at most 50,00 m², its placing or building needs no significant change of the soil relief, and it stands in a tourist campsite or farm campsite authorised under the Walloon Tourism Code, a caravan site authorised under the decree of 4 March 1991 or a campsite authorised under the decree of the German-speaking Community of 9 May 1994; the acts and works are not in a zone subject to a high flood risk; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-8b00f5507d8df4d335200e61","quote":"V Structure Le placement d’un ou plusieurs abris mobiles au"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-8b00f5507d8df4d335200e61","quote":"tourisme, aux conditions cumulatives suivantes :"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"touristique et de a) l’abri mobile a une superficie maximale"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"loisirs de 50,00 m2 ;"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"b) son placement ou sa construction ne"},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"nécessite pas de modification sensible du"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"relief du sol ;"},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"- dans un camping touristique ou dans"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"un camping à la ferme autorisé en"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"vertu du Code wallon du Tourisme ;"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"- dans un terrain de caravanage"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"autorisé en vertu du décret du 4"},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"mars 1991 relatif aux conditions"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"- dans un camping autorisé en vertu"},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Communauté germanophone du 9"},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"mai 1994 sur le camping et les"},{"id":"e17","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e18","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"zone soumise à un aléa élevé d’inondation."},{"id":"e19","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e20","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e21","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e22","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e23","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025."}],"actor":{"text":"Anyone placing mobile shelters within the row; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e1","e19"]},"action":{"text":"Within the row's conditions, the acts are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e19","e20","e21","e1"]},"conditions":[{"text":"Placing one or more mobile shelters within the meaning of art. 1 D, 2° of the Walloon Tourism Code, under the following cumulative conditions.","evidenceIds":["e1","e2"]},{"text":"(a) The mobile shelter has an area of at most 50,00 m².","evidenceIds":["e3","e4"]},{"text":"(b) Placing or building it needs no significant change of the soil relief.","evidenceIds":["e5","e6","e7"]},{"text":"(c) It is located in a tourist campsite or farm campsite authorised under the Walloon Tourism Code, in a caravan site authorised under the decree of 4 March 1991 on the operating conditions of caravan sites, or in a campsite authorised under the decree of the Council of the German-speaking Community of 9 May 1994 on camping and campsites.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15","e16"]},{"text":"Situation: the acts and works are not located in a zone subject to a high flood risk.","evidenceIds":["e17","e18"]}],"timing":[{"text":"Heading V1 entered into force on 1 July 2025 (art. 7, para. 2 of the decree of 10 April 2025).","evidenceIds":["e22","e23"]}],"quantities":[{"text":"At most 50,00 m² per mobile shelter.","evidenceIds":["e3","e4"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. The archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows the Walloon text of art. R.IV.1-1 with a single amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and its list of amending acts names no later Walloon Region act changing art. R.IV.1-1; it lists a decree of the German-speaking Community of 29 August 2025 as modifying R.IV.1-1, which appears in no amendment note of the Walloon text. Amendments after 12 October 2026 and force on the review date were not verified; the consolidation is not the authentic text, and the German-speaking Community has its own text, not covered.","Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row. The general paragraphs of art. R.IV.1-1 before the table (for example the works in heritage protection zones that are not exempt) were not analysed for this row.","The column marks do not survive plain text extraction. In a layout extraction (pdftotext -layout) of page 28 of the archived Wallex PDF, read on 24 December 2026, the two marks of row V1 stand under the columns 'Sont exonérés du permis d'urbanisme' and 'Ne requièrent pas l'intervention obligatoire d'un architecte'; this is a reading of the rendered table, not a quotation.","The Walloon Tourism Code, the decree of 4 March 1991 and the German-speaking Community decree of 9 May 1994 were not read for this record. None of this concerns ordinary building work.","LR5 improvement 2026-12-24: split from the compound amendment record lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, where row V1 stood among its conditions (claude-w25-rev-b f1, ATOMICITY, MAJOR); this row record states V1 with its cumulative conditions, flood-zone situation condition and column marks. Quotations re-read against the archived texts.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e22","e23"],"note":"Row V1 starts later than the rest of the table: Art. 7, second paragraph, of the Walloon Government decree of 10 April 2025, which replaced Art. R.IV.1-1 of the CoDT. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197","evidenceIds":["e1"],"note":"Atomic successor: row V1 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff","evidenceIds":["e17"],"note":"The row applies only where the acts and works are not in a zone subject to a high flood risk, defined in definition 16° of art. R.IV.1-1, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-d39c8926-fd37-4115-8dd6-85eb80850fa5","evidenceIds":["e22"],"note":"The row entered into force on 1 July 2025 under art. 7, para. 2 of the decree of 10 April 2025, recorded in the target."}]}
```

## lk-8454870b-254f-41ab-8f90-5be478232d57

- inputSha256: `2f92e21b0dc0f2f7ab912315960573b4ca4b120ef9de24988df4a7d61d4a4438`
- dependencyDigests: `{"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff": "1f9068580ee9c97864e14b1fe5cb4d0b52b12a36003d8a946bedbfa5d9f40c67", "lk-d39c8926-fd37-4115-8dd6-85eb80850fa5": "fc75a5c2cd7d941a0d6ee6c878446da342ccad428707a72631f34de5757d9509"}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-3e9e2de9493bbbb6a50c8851 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-98a541db009ed06cb06cfe7a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-00a06159517ec6b08d0fb67b (context), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), gazette-2025-04-29-codt-r-iv-1-1/p-c2298017ea6abf5f29bb7946 (context), gazette-2025-04-29-codt-r-iv-1-1/p-e0ab354a5fdcc528aa76cd8e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-aab43ae710ad9822d18b9a88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8454870b-254f-41ab-8f90-5be478232d57","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature heading V2 (from 1 July 2025): building a terrace, with or without balustrades, that meets the conditions of art. 249 AGW, para. 1, 3° and para. 2 of the Walloon Tourism Code in a tourist campsite, at ground level and without a significant change of the soil relief within the meaning of art. R.IV.4-3, where the acts and works are not in a zone subject to a high flood risk; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"La construction d’une terrasse avec ou sans"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"balustrades qui respecte les conditions de"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"l’article 249 AGW, alinéa 1er, 3° et alinéa 2 du"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Code wallon du Tourisme dans un camping"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"zone soumise à un aléa élevé d’inondation."},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Implantation : au niveau du sol."},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Condition : la création ne requiert pas de"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"modification sensible du relief du sol au sens de"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-96b304cae3af762884f18318","quote":"l’article R.IV.4-3."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e13","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e14","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e15","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025."}],"actor":{"text":"Anyone building such a terrace in a tourist campsite; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e1","e11"]},"action":{"text":"Within the row's conditions, the works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e11","e12","e13","e1"]},"conditions":[{"text":"Building a terrace, with or without balustrades, that meets the conditions of art. 249 AGW, para. 1, 3° and para. 2 of the Walloon Tourism Code, in a tourist campsite.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Situation: the acts and works are not located in a zone subject to a high flood risk.","evidenceIds":["e5","e6"]},{"text":"Siting: at ground level.","evidenceIds":["e7"]},{"text":"Condition: creating it needs no significant change of the soil relief within the meaning of art. R.IV.4-3.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Heading V2 entered into force on 1 July 2025 (art. 7, para. 2 of the decree of 10 April 2025).","evidenceIds":["e14","e15"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. The archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows the Walloon text of art. R.IV.1-1 with a single amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and its list of amending acts names no later Walloon Region act changing art. R.IV.1-1; it lists a decree of the German-speaking Community of 29 August 2025 as modifying R.IV.1-1, which appears in no amendment note of the Walloon text. Amendments after 12 October 2026 and force on the review date were not verified; the consolidation is not the authentic text, and the German-speaking Community has its own text, not covered.","Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row. The general paragraphs of art. R.IV.1-1 before the table (for example the works in heritage protection zones that are not exempt) were not analysed for this row.","The column marks do not survive plain text extraction. In a layout extraction (pdftotext -layout) of page 29 of the archived Wallex PDF, read on 24 December 2026, the two marks of row V2 stand under the columns 'Sont exonérés du permis d'urbanisme' and 'Ne requièrent pas l'intervention obligatoire d'un architecte'; this is a reading of the rendered table, not a quotation.","Art. 249 of the Walloon Tourism Code (regulatory part) and art. R.IV.4-3 were not read for this record. None of this concerns ordinary building work.","LR5 improvement 2026-12-24: split from the compound amendment record lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, where row V2 stood among its conditions (claude-w25-rev-b f1, ATOMICITY, MAJOR); this row record states V2 with its conditions, flood-zone situation condition and column marks. Quotations re-read against the archived texts.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e14","e15"],"note":"Row V2 starts later than the rest of the table: Art. 7, second paragraph, of the Walloon Government decree of 10 April 2025, which replaced Art. R.IV.1-1 of the CoDT. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197","evidenceIds":["e1"],"note":"Atomic successor: row V2 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff","evidenceIds":["e5"],"note":"The row applies only where the acts and works are not in a zone subject to a high flood risk, defined in definition 16° of art. R.IV.1-1, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-d39c8926-fd37-4115-8dd6-85eb80850fa5","evidenceIds":["e14"],"note":"The row entered into force on 1 July 2025 under art. 7, para. 2 of the decree of 10 April 2025, recorded in the target."}]}
```

## lk-b0e6473c-ba38-450b-994f-31847bf3324e

- inputSha256: `4800038fbe27f0ada598aa046d1827928ee129d27d0095cb0a48dcd43ac5f29e`
- dependencyDigests: `{"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff": "1f9068580ee9c97864e14b1fe5cb4d0b52b12a36003d8a946bedbfa5d9f40c67", "lk-d39c8926-fd37-4115-8dd6-85eb80850fa5": "fc75a5c2cd7d941a0d6ee6c878446da342ccad428707a72631f34de5757d9509"}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-af2e06d7753d513165101bb0 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7239f1abcd0bd6ab4f3e6465 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b00f5507d8df4d335200e61 (context), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), gazette-2025-04-29-codt-r-iv-1-1/p-c2298017ea6abf5f29bb7946 (context), gazette-2025-04-29-codt-r-iv-1-1/p-e0ab354a5fdcc528aa76cd8e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-aab43ae710ad9822d18b9a88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0e6473c-ba38-450b-994f-31847bf3324e","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature heading U1 (from 1 July 2025): habitually using land to place one or more mobile installations (art. D.IV.4, para. 1, 15°, b) to create a farm reception area ('aire d'accueil à la ferme', art. 252/1.D of the Walloon Tourism Code), including installing or transforming the utility connections needed to service the land, provided it conforms to the decree and regulatory prescriptions of the sector plan and the acts and works are not in a zone subject to a high flood risk; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"U Utilisation d’un Utiliser habituellement un terrain pour le"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"placement d’une ou plusieurs installations"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"mobiles au sens de l’article D.IV.4, alinéa 1er,"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"15°, b en vue de réaliser une « aire d’accueil à la"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"ferme » au sens de l’article 252/1.D du Code"},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"ou la transformation des impétrants nécessaires"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"à la viabilisation du terrain, pour autant qu’elle"},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"soit conforme aux prescriptions décrétales et"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"règlementaires du plan de secteur."},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"zone soumise à un aléa élevé d’inondation."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e13","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e14","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e15","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e16","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025."}],"actor":{"text":"Anyone who habitually uses land for a farm reception area within the row; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e1","e12"]},"action":{"text":"Within the row's conditions, the acts are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e12","e13","e14","e1"]},"conditions":[{"text":"Habitually using land to place one or more mobile installations within the meaning of art. D.IV.4, para. 1, 15°, b, to create a farm reception area within the meaning of art. 252/1.D of the Walloon Tourism Code, including installing or transforming the utility connections needed to service the land.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},{"text":"The use conforms to the decree and regulatory prescriptions of the sector plan.","evidenceIds":["e7","e8","e9"]},{"text":"Situation: the acts and works are not located in a zone subject to a high flood risk.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Heading U1 entered into force on 1 July 2025 (art. 7, para. 2 of the decree of 10 April 2025).","evidenceIds":["e15","e16"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. The archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows the Walloon text of art. R.IV.1-1 with a single amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and its list of amending acts names no later Walloon Region act changing art. R.IV.1-1; it lists a decree of the German-speaking Community of 29 August 2025 as modifying R.IV.1-1, which appears in no amendment note of the Walloon text. Amendments after 12 October 2026 and force on the review date were not verified; the consolidation is not the authentic text, and the German-speaking Community has its own text, not covered.","Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row. The general paragraphs of art. R.IV.1-1 before the table (for example the works in heritage protection zones that are not exempt) were not analysed for this row.","The column marks do not survive plain text extraction. In a layout extraction (pdftotext -layout) of page 28 of the archived Wallex PDF, read on 24 December 2026, the two marks of row U1 stand under the columns 'Sont exonérés du permis d'urbanisme' and 'Ne requièrent pas l'intervention obligatoire d'un architecte'; this is a reading of the rendered table, not a quotation.","Art. D.IV.4 of the CoDT and art. 252/1.D of the Walloon Tourism Code were not read for this record. None of this concerns ordinary building work.","LR5 improvement 2026-12-24: split from the compound amendment record lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, where row U1 stood among its conditions (claude-w25-rev-b f1, ATOMICITY, MAJOR); this row record states U1 with its conditions, flood-zone situation condition and column marks. Quotations re-read against the archived texts.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e15","e16"],"note":"Row U1 starts later than the rest of the table: Art. 7, second paragraph, of the Walloon Government decree of 10 April 2025, which replaced Art. R.IV.1-1 of the CoDT. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197","evidenceIds":["e1"],"note":"Atomic successor: row U1 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff","evidenceIds":["e10"],"note":"The row applies only where the acts and works are not in a zone subject to a high flood risk, defined in definition 16° of art. R.IV.1-1, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-d39c8926-fd37-4115-8dd6-85eb80850fa5","evidenceIds":["e15"],"note":"The row entered into force on 1 July 2025 under art. 7, para. 2 of the decree of 10 April 2025, recorded in the target."}]}
```

## lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4

- inputSha256: `90811ec90c28e58223b7140e2b4835835544b93ffbe428f05c2294529f4e303c`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8cc66a675f0624f5c307b6b2 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-0b509f84ab2e4c5e84d2b78f (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-251a285329ed9de229b2232d (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7dcd1189d9f424f8722d6ff1 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9763077a2ee40f69e781cbea (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c75efd77d34f46efa3a80ff5 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-f161cd4f90465a0af494154b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-d4aa362bf87ff009328f9e1a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-bf64d14a40e46cd671ba0743 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-a494a623a26bdbb426286b03 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-a5e9e5d152c748c5c84b6f1c (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature headings M (fences, boundary walls and retaining walls that delimit the property) and J6 and J7 (fences and walls that do not delimit it): all these rows are marked as not requiring an architect, including boundary fences of at most 2,00 m of the listed types, gates of at most 2,00 m, retaining walls under 0,70 m, and, with the limited-impact mark, other fences and gates, retaining walls over 0,70 m and boundary walls next to an authorised construction","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-0b509f84ab2e4c5e84d2b78f","quote":"M Clôtures, murs de La pose de clôtures de 2,00 m de hauteur\nclôtures, murs de maximum constituées soit\nsoutènement qui a) de piquets reliés entre eux par des fils ou\ndélimitent la treillis avec, éventuellement, à la base,\npropriété. une plaque de béton ou un muret de 1,00\nm de hauteur maximum ;\nb) de piquets reliés entre eux par une ou"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-251a285329ed9de229b2232d","quote":"deux traverses horizontales\nc) de palissades en bois de 1,00 m de\n1 x x\nhauteur maximum ;\nd) de gabions d’une épaisseur maximale de\n20 cm et de 1,00 m de hauteur maximum.\nLa pose de portiques, portillons ou portails\nd'une hauteur maximale de 2,00 m permettant\nune large vue sur la propriété.\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-251a285329ed9de229b2232d","quote":"La pose de clôtures de 2,00 m de hauteur\nmaximum non visibles depuis la voirie ou à\nl’arrière d’un bâtiment.\n2 x x"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7dcd1189d9f424f8722d6ff1","quote":"portillons qui ne remplissent pas les conditions\n3 x x\nvisées aux points 1 à 2 ou qui ne sont pas visés\nau point 1 et 2.\nLa construction ou la transformation de murs\n4 de soutènement de moins de 0,70 m de haut, x x\nen ce compris en gabions.\nLa construction ou la transformation de murs de\nsoutènement de plus de 0,70 m de haut ou de\n5 x x\nmurs de clôture aux abords d’une construction\nou d’une installation dûment autorisée.\nA l’exception de la démolition des murs\nentourant un cimetière, la démolition ou\n6 l’enlèvement des éléments visés aux points 1 à 3 x x"},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-f161cd4f90465a0af494154b","quote":"S’ils sont visibles depuis le domaine public, pour\nautant qu’ils ne délimitent pas la propriété :"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-f161cd4f90465a0af494154b","quote":"iii) de palissades en bois de 1,00 m de\nhauteur maximum ;\niv) de gabions d’une épaisseur\nmaximale de 20 cm et de 1,00 m de"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d4aa362bf87ff009328f9e1a","quote":"b) la pose de portique, portail, portillon\nd’une hauteur maximale de 2,00 m ;\nc) la construction et la transformation de\nmurs de soutènement, en ce compris en"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bf64d14a40e46cd671ba0743","quote":"d) la construction et la transformation de\nmurs d’une hauteur maximale de 1,00 m."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bf64d14a40e46cd671ba0743","quote":"S’ils ne sont pas visibles depuis le domaine\npublic, pour autant qu’ils ne délimitent pas la\npropriété :"},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bf64d14a40e46cd671ba0743","quote":"iii) de palissades en bois ;\niv) de gabions d’une épaisseur\n7 x x"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-a494a623a26bdbb426286b03","quote":"murs de soutènement, en ce compris en\ngabions, d’une hauteur maximale de 1.00\nm;\nd) la construction et la transformation de\nmurs d’une hauteur maximale de 2,00 m."},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-f161cd4f90465a0af494154b","quote":"6 ou deux traverses horizontales ; x x"},{"id":"e16","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e17","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e18","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-251a285329ed9de229b2232d","quote":"l’arrière d’un bâtiment.\n2 x x\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e19","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bf64d14a40e46cd671ba0743","quote":"murs d’une hauteur maximale de 1,00 m.\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e20","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-a494a623a26bdbb426286b03","quote":"murs d’une hauteur maximale de 2,00 m.\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e21","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-a494a623a26bdbb426286b03","quote":"maximale de 20 cm;\nb) la pose de portique, portail, portillon\nd’une hauteur maximale de 2,00 m ;"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e2","e3"]},"action":{"text":"For rows M1 to M6 and J6 and J7 the table marks the column of works that do not require the compulsory intervention of an architect; M1, M2, M4, M6, J6 and J7 are also marked exempt from a planning permit, and M3 and M5 of limited impact.","evidenceIds":["e1","e3","e5","e6","e7","e13","e15"]},"conditions":[{"text":"M1: fences delimiting the property of at most 2,00 m made of posts linked by wire or mesh (possibly with a concrete plate or low wall of at most 1,00 m at the base), of posts with one or two horizontal rails, of wooden palisades of at most 1,00 m, or of gabions at most 20 cm thick and 1,00 m high; and gates of at most 2,00 m allowing a wide view of the property; not in a high flood-hazard zone.","evidenceIds":["e4","e5"]},{"text":"M2: fences of at most 2,00 m not visible from the road or at the rear of a building, not in a high flood-hazard zone. M3 (limited impact): fences and gates that do not meet or are not covered by points 1 and 2.","evidenceIds":["e6","e7","e18"]},{"text":"M4: building or transforming retaining walls of less than 0,70 m, gabions included. M5 (limited impact): retaining walls of more than 0,70 m, or boundary walls next to a duly authorised construction or installation. M6: demolishing or removing the elements of points 1 to 3, except walls around a cemetery, provided the waste is removed.","evidenceIds":["e7"]},{"text":"J6, where visible from the public domain and not delimiting the property: fences of the listed types (wooden palisades and gabions at most 1,00 m high), gates of at most 2,00 m, retaining walls of at most 1.00 m and walls of at most 1,00 m; not in a high flood-hazard zone.","evidenceIds":["e8","e9","e10","e11","e15","e19"]},{"text":"J7, where not visible from the public domain and not delimiting the property: the same fence types (wooden palisades and gabions without a height limit in the row; gabions at most 20 cm thick), gates of at most 2,00 m, retaining walls of at most 1.00 m and walls of at most 2,00 m; not in a high flood-hazard zone.","evidenceIds":["e12","e13","e14","e20","e21"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived table is the version applicable from that date.","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Thresholds quoted: boundary fences and gates 2,00 m, base wall, palisades and gabions 1,00 m, gabions 20 cm thick (M1); retaining walls 0,70 m (M4, M5); walls 1,00 m if visible and 2,00 m if not (J6, J7).","evidenceIds":["e4","e5","e7","e11","e14"]}],"limitations":["How the marks were read: the archived Wallex PDF gives each row an 'x' in up to three columns, headed 'Sont exonérés du permis d’urbanisme', 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'. The extracted text quoted here keeps the marks ('1 x x') but not their horizontal position, so the quotes themselves do not show which column each 'x' is in. The columns were read from the PDF's text positions (pdftotext -layout) and checked by Fable on 10 December 2026 on a copy of the archived PDF, from the word coordinates (pdftotext -tsv) and from rendered pages: the marks sit at three horizontal positions only (about 425, 471 and 530 pt), under the three headings in that order, and the columns stated for the rows of this proposition match. Of the 175 mark lines found on the 43 pages, 135 fall in the permit-exempt and architect columns, 35 in the limited-impact and architect columns, 3 in the architect column alone (B5, K1, K2) and 2 in the limited-impact column alone (B7 and D2, which therefore do not carry the architect exemption); each of the 175 numbered rows has a mark line. A spot check of the Gazette's own table of 29 April 2025 as page images (pp. 45483 to 45486: rows A9 to A13, B1 to B9, C1 to C3, D1, D2 and E1) showed the same marks; the other rows were not compared with the Gazette, whose table has no usable text layer in the archived copy.","M5 groups retaining walls over 0,70 m with boundary walls 'aux abords d’une construction ou d’une installation dûment autorisée'; whether that location qualifier applies to both is not settled by the wording. The table writes '1.00 m' (with a point) for retaining walls in J6 and J7 and '1,00 m' elsewhere; quoted as written. M4 covers retaining walls of less than 0,70 m and M5 those of more than 0,70 m; a wall of exactly 0,70 m is named by neither row. Art. R.IV.1-1 takes certain works on heritage-protected property out of the permit exemption (see lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5); whether that reaches fences and walls was not assessed. M7 (demolition of the walls of points 4 and 5) is also marked but not described here.","Source: Wallex consolidated annex to art. R.IV.1-1 (v.41.2, 'version applicable à partir du 1er mai 2025'), archived as walloon-codt-r-iv-1-1-nomenclature-wallex-2025; it begins in the definitions (11° onwards), so the first paragraphs of art. R.IV.1-1 are quoted from the Gazette of 29 April 2025. Whether the table changed after the version archived, and force on 10 December 2026, were not verified. Rubrics U1, V1 and V2 entered into force on 1 July 2025 and are not covered here. The German-speaking Community's own version of R.IV.1-1 is not covered.","Art. R.IV.1-2 adds further acts that need no architect (see lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'structure portante', 'non visible depuis la voirie', 'mêmes matériaux' or 'tonalité similaire' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e16","e17"],"note":"Start of the Walloon Government decree of 10 April 2025 that replaced Art. R.IV.1-1 of the CoDT (Art. 7, first paragraph). The rows are read from the Wallex table for the same date, not from the Gazette table. An earlier table applied before. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26

- inputSha256: `0770ad14be406834902ed2b73ab3ec97e773fb26966c4ead67925711b48ea499`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-a5e9e5d152c748c5c84b6f1c (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9ea79ac17a26ab6e37f09534 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-35a7e6bdee899c9cd532d22a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-df845e252b4c30cd98ed9edd (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-cc599ed1cfcfa828f3947fc7 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-79f0d6e9da0c461600e65fed (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-1b1218e9366d8472dd357a8c (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b0781c1c75c8400de7d41eb (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8cc66a675f0624f5c307b6b2 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-79cade15fb89515c43082ec2 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-b4163dfcd9652b0c86736d12 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-0ddf56b2b290a1ee3538649a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-bc5d2ca7c1ca680457e46cca (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c56c5636bd4019b39a3d2928 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9435e3941b57a2b6fec7252c (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-007aa1962c19141655de733f (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-e331f72baa1d1f0d888c0424 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature headings L (solar modules and heat pumps), X (private connections, buried tanks and septic tanks outside the public road) and P1 (temporary site installations): the rows read are marked as not requiring an architect, including solar modules integrated in or placed on an existing building (projection at most 0,30 m and slope difference at most 15 degrees on a pitched roof), heat pumps placed 3 m from the boundaries and not visible from the road, private connections to buried networks on the property, aerial tanks, and temporary site huts, canteens and sanitary units during authorised works","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-9ea79ac17a26ab6e37f09534","quote":"Energies Le placement d'un ou de plusieurs modules de\nrenouvelables production d'électricité ou de chaleur dont la\nModules de source d’énergie est solaire, ainsi que\nproduction l’installation de stockage d'énergie qui y est\nd'électricité ou de associée et qui est localisée sur la même\nchaleur propriété telle une batterie, lorsque le ou les\nmodules :\na) soit sont intégrés dans ou placés sur un\nbâtiment existant, en façade ou en\ntoiture ;"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-35a7e6bdee899c9cd532d22a","quote":"Un module est intégré :\n1 x x\na) soit lorsqu’il est fixé sur une toiture à\nL\nversant(s), la projection du débordement\ndans le plan vertical est inférieure ou\négale à 0,30 m et la différence entre les\npentes du module et de la toiture de ce\nbâtiment est inférieure ou égale à 15\ndegrés ;\nb) soit lorsqu’il est fixé sur une toiture plate,\nle débordement vertical est de 1,50 m\nmaximum et la pente du module est de 35\ndegrés maximum ;\nc) soit lorsqu’il est fixé sur une élévation, la\nprojection du débordement dans le plan\nhorizontal est comprise entre 1,20 et 1,50\nm et la pente du module est comprise\nentre 25 et 45 degrés."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-79f0d6e9da0c461600e65fed","quote":"Le remplacement d'un ou de plusieurs modules\nde production d'électricité ou de chaleur dont la\n3 x x"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-1b1218e9366d8472dd357a8c","quote":"la même propriété lorsqu’ils n'impliquent pas\nl'utilisation d'espace supplémentaire et sont\nconformes aux mesures d'atténuation des\nincidences sur l'environnement applicables\nétablies pour l'installation d'origine."},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-8b0781c1c75c8400de7d41eb","quote":"4 y est associée telle une batterie et qui est x x\nlocalisée sur la même propriété qui ne\nremplissent pas les conditions visées aux points\n1 à 3 et qui ne sont pas visées à l’article D.IV.48,\nalinéas 5 à 7.\nL'installation d’une pompe à chaleur non liée à\nun processus industriel en ce compris la pompe\nà chaleur géothermique qui atteint une\nprofondeur maximale de 500 mètres.\nSituation :\n• au sol, en toiture plate ou fixé en façade\n5 x x\nà une distance de 3 m par rapport aux\nlimites mitoyennes et non visible depuis\nla voirie de desserte.\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-b4163dfcd9652b0c86736d12","quote":"X Egouttage, L’installation, le déplacement, la transformation\ncanalisation et de raccordements privés, en ce compris les\nréseaux en 1 armoires techniques, aux réseaux enterrés de x x\ndehors du fluide, d'énergie, de télécommunication ainsi\ndomaine public que l’installation, le déplacement, la"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-0ddf56b2b290a1ee3538649a","quote":"de la voirie, des transformation de citernes à eau ou\nvoies ferrées et combustibles enfouies, drains, avaloirs, filets\ndes cours d’eau, d'eau, regards, taques et fosses septiques et\nforages et prises tout autre système d'épuration individuelle des\nd’eau eaux usées domestiques pour autant que,\ncumulativement :\na) les déblais éventuels nécessaires à ces\naménagements n’entrainent aucune\nmodification sensible du relief du sol au\nsens de l’article R.IV.4-3 sur le restant de\nla propriété ;\nb) ces dispositifs soient en rapport avec\nl'infrastructure nécessaire à\nl'aménagement de la propriété et situés\nexclusivement sur celle-ci."},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bc5d2ca7c1ca680457e46cca","quote":"ne remplissent pas les conditions visées au point\n1.\n3 Le placement de citernes aériennes. x x"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-007aa1962c19141655de733f","quote":"P Constructions et Les constructions provisoires d'infrastructures\ninstallations de chantiers relatifs à des actes et travaux\nprovisoires autorisés, en ce compris les réfectoires,\nlogements et sanitaires ainsi que les pavillons\nd'accueil, pendant la durée des actes et travaux\n1 x x\net pour autant que le chantier se poursuive de\nmanière continue.\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout\nou en partie dans une zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa\nélevé par ruissellement concentré identifié dans la cartographie de l’aléa d’inondation"},{"id":"e14","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bc5d2ca7c1ca680457e46cca","quote":"Les actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation.\n2 Les raccordements privés, en ce compris les"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e2","e3"]},"action":{"text":"For rows L1, L3, L4 and L5, X1 to X3 and P1 the table marks the column of works that do not require the compulsory intervention of an architect; L1, L3, L5, X1 and P1 are also marked exempt from a planning permit, and L4, X2 and X3 of limited impact.","evidenceIds":["e1","e3","e5","e6","e8","e9","e11","e12"]},"conditions":[{"text":"L1: placing one or more solar electricity or heat modules, with the associated storage such as a battery on the same property, integrated in or placed on an existing building, in the façade or roof (or on an existing artificial structure whose main purpose is not solar production or storage). A module is integrated on a pitched roof where the vertical projection of the overhang is at most 0,30 m and the slope difference is at most 15 degrees; on a flat roof where the vertical overhang is at most 1,50 m and the module's slope at most 35 degrees; on an elevation where the horizontal projection is between 1,20 and 1,50 m and the slope between 25 and 45 degrees.","evidenceIds":["e4","e5"]},{"text":"L3: replacing solar modules and their storage where no additional space is used and the mitigation measures set for the original installation are met. L4 (limited impact): placing or replacing solar modules that do not meet points 1 to 3 and are not covered by art. D.IV.48, paragraphs 5 to 7.","evidenceIds":["e6","e7","e8"]},{"text":"L5: a heat pump not linked to an industrial process, geothermal ones included up to 500 metres deep, on the ground, on a flat roof or fixed to a façade, at a distance of 3 m from the boundaries and not visible from the serving road, not in a high flood-hazard zone.","evidenceIds":["e8","e13"]},{"text":"X1: installing, moving or transforming private connections, technical cabinets included, to buried fluid, energy and telecommunication networks, and buried water or fuel tanks, drains, gullies, inspection chambers, septic tanks and other individual domestic waste-water treatment, provided, cumulatively, the excavation causes no significant change of ground relief on the rest of the property and the devices serve the property's own infrastructure and lie only on it, and the works are not in a high flood-hazard zone. X2 (limited impact): such works that do not meet X1's conditions. X3 (limited impact): placing aerial tanks.","evidenceIds":["e9","e10","e11","e16"]},{"text":"P1: temporary site infrastructure for authorised acts and works, including canteens, accommodation, sanitary units and reception pavilions, for the duration of the works and provided the site continues without interruption, not in a high flood-hazard zone.","evidenceIds":["e12","e13"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived table is the version applicable from that date. P1 applies only for the duration of the authorised works.","evidenceIds":["e12","e14","e15"]}],"quantities":[{"text":"Thresholds quoted: overhang at most 0,30 m and slope difference at most 15 degrees (pitched roof), overhang at most 1,50 m and slope at most 35 degrees (flat roof), projection between 1,20 and 1,50 m and slope between 25 and 45 degrees (elevation) (L1); heat pump 3 m from the boundaries, geothermal depth at most 500 metres (L5).","evidenceIds":["e5","e8"]}],"limitations":["How the marks were read: the archived Wallex PDF gives each row an 'x' in up to three columns, headed 'Sont exonérés du permis d’urbanisme', 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'. The extracted text quoted here keeps the marks ('1 x x') but not their horizontal position, so the quotes themselves do not show which column each 'x' is in. The columns were read from the PDF's text positions (pdftotext -layout) and checked by Fable on 10 December 2026 on a copy of the archived PDF, from the word coordinates (pdftotext -tsv) and from rendered pages: the marks sit at three horizontal positions only (about 425, 471 and 530 pt), under the three headings in that order, and the columns stated for the rows of this proposition match. Of the 175 mark lines found on the 43 pages, 135 fall in the permit-exempt and architect columns, 35 in the limited-impact and architect columns, 3 in the architect column alone (B5, K1, K2) and 2 in the limited-impact column alone (B7 and D2, which therefore do not carry the architect exemption); each of the 175 numbered rows has a mark line. A spot check of the Gazette's own table of 29 April 2025 as page images (pp. 45483 to 45486: rows A9 to A13, B1 to B9, C1 to C3, D1, D2 and E1) showed the same marks; the other rows were not compared with the Gazette, whose table has no usable text layer in the archived copy.","Rows L2 (ground-mounted or floating modules in economic activity zones and similar sites), L6 to L8, X4 to X9, P2 to P5 and heading Y (telecommunications, gas and electricity cabinets and antennas) are also marked but not described here. In L5 the situation reads 'à une distance de 3 m' rather than 'au moins'; whether 3 m is a minimum is not stated in so many words. The chimney, flue and exhaust rows A11 to A13 are in lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5. Art. R.IV.1-1 takes changes to a building's envelope on heritage-protected property out of the permit exemption (see lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5); whether solar modules on a roof or façade count as such a change is not settled by the passages read. Electrical, gas or environmental rules that apply to these installations are outside this table and were not researched.","Source: Wallex consolidated annex to art. R.IV.1-1 (v.41.2, 'version applicable à partir du 1er mai 2025'), archived as walloon-codt-r-iv-1-1-nomenclature-wallex-2025; it begins in the definitions (11° onwards), so the first paragraphs of art. R.IV.1-1 are quoted from the Gazette of 29 April 2025. Whether the table changed after the version archived, and force on 10 December 2026, were not verified. Rubrics U1, V1 and V2 entered into force on 1 July 2025 and are not covered here. The German-speaking Community's own version of R.IV.1-1 is not covered.","Art. R.IV.1-2 adds further acts that need no architect (see lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'structure portante', 'non visible depuis la voirie', 'mêmes matériaux' or 'tonalité similaire' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e14","e15"],"note":"Start of the Walloon Government decree of 10 April 2025 that replaced Art. R.IV.1-1 of the CoDT (Art. 7, first paragraph). The rows are read from the Wallex table for the same date, not from the Gazette table. An earlier table applied before. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71

- inputSha256: `e6274622faca09e3c780df0d78bbb34dc3e7530825391fb008a8071c2a8401ca`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-476a163eb66cd3573d4934f2 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-53a059af109fff713db0722b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-548f2001bc0732a435b8329f (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-d9cc1453e327ff0324f46a55 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-4104c2d32f193ca43388b68b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-0de9d8ff9d695fa88e3c43b6 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7315c565ffbde643dc30b67a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-79747d0142ba1bc8bd9a6f84 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-027e91992e42aa133ac96177 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature headings B (transformation of an existing construction), C (veranda) and D (creating dwellings): rows B1 to B6, B8 and B9, C1 to C3 and D1 are marked as not requiring an architect, including replacing a roof structure without changing the volume, transformations without extension that do not affect the load-bearing structure, an extension of at most 40,00 m² without upper floor at least 2,00 m from the boundary, an outside staircase and a rear veranda of at most 40,00 m²; B7 (transformation at most doubling the footprint) and D2 (other creation of dwellings) are not so marked","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"B Transformation Le remplacement de la structure portante\nd’une d’une toiture sans modification du volume\n1 x x\nconstruction construit et pour autant que les points A1 et A8\nexistante soient respectés."},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"La transformation sans agrandissement d’une\nconstruction existante en vue de créer une ou\nplusieurs pièces non destinées à l’habitation ou\n2 x x\nà l’hébergement touristique, pour autant que, le\ncas échéant, les actes et travaux soient repris\naux points A1, A2, A4, A5, A7, A8, A9 et A11."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"La transformation sans agrandissement d’une\nconstruction existante non visée aux points 1 et"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-53a059af109fff713db0722b","quote":"3 x x\n2 et qui ne portent pas atteinte à la structure\nportante de la construction."},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-53a059af109fff713db0722b","quote":"La transformation avec agrandissement\nconforme aux prescriptions décrétales et\nréglementaires du plan de secteur ou aux\nnormes du guide régional d’urbanisme d’une\nconstruction existante en vue de créer une pièce\nnon destinée à l’habitation ou à l’hébergement\ntouristique, aux conditions cumulatives\nsuivantes :"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-53a059af109fff713db0722b","quote":"a) un seul volume secondaire par propriété,\nc’est-à-dire qu’il n’existe pas d’autre\nvolume secondaire sur la propriété, et\nqu’il n’existe pas plus d’une véranda sur\n4 la propriété ; x x\nb) l’extension est d’une emprise au sol\ninférieure ou égale 40,00 m² et est :\ni) soit un volume secondaire sans\nétage, ni sous-sol ;"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-548f2001bc0732a435b8329f","quote":"ii) soit la prolongation du volume\nprincipal et l’ensemble formé est\nsans étage, ni sous-sol ;\nc) l’extension est effectuée dans des\nmatériaux de tonalité similaire à ceux de\nla construction existante ;\nd) l’extension est implantée à 2,00 m\nminimum de la limite mitoyenne ;"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d9cc1453e327ff0324f46a55","quote":"e) les actes et travaux ne sont pas situés\ndans une zone soumise à un aléa élevé\nd’inondation.\nLa transformation d’une construction existante\nqui répond aux conditions cumulatives reprises\nau point 4 et qui n’est pas conforme aux\n5 x"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d9cc1453e327ff0324f46a55","quote":"6 Le placement d’un escalier extérieur. x x\nLa transformation d’une construction existante\nautre que celles visées aux points 1 à 6 pour\n7 x\nautant que l’emprise au sol de l’ensemble formé\nsoit au maximum doublée."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d9cc1453e327ff0324f46a55","quote":"La démolition ou l’enlèvement d’un volume\nsecondaire, d’un escalier extérieur ou d’un"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-4104c2d32f193ca43388b68b","quote":"8 appareil de conditionnement d’air, pour autant x x\nque les déchets provenant de la démolition\nsoient évacués."},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-4104c2d32f193ca43388b68b","quote":"C Véranda Conforme aux prescriptions décrétales et\nréglementaires du plan de secteur ou aux\nnormes du guide régional d’urbanisme.\nUne seule par propriété c’est-à-dire qu’il n’existe\npas d’autre véranda sur la propriété et qu’il\nn’existe pas plus d’un volume secondaire sur la"},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-0de9d8ff9d695fa88e3c43b6","quote":"1 x x\nSituation : érigée en contiguïté avec un bâtiment\nexistant, à l'arrière de ce bâtiment par rapport à\nla voirie de desserte. Les actes et travaux ne sont\npas situés dans une zone soumise à un aléa élevé\nd’inondation.\nImplantation : à 2,00 m minimum de la limite\nmitoyenne."},{"id":"e17","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7315c565ffbde643dc30b67a","quote":"Superficie maximale : 40,00 m².\nVolumétrie : sans étage, toiture plate ou à un\nversant ou plusieurs versants\nHauteurs maximales calculées par rapport au\nniveau naturel du sol et pour autant que le\nniveau de gouttière soit inférieur au niveau de\ngouttière du volume principal et aux conditions\ncumulatives suivantes :\na) 3,00 m sous corniche ;\nb) 5,00 m au faîte ;\nc) le cas échéant, 3,20 m à l'acrotère."},{"id":"e18","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7315c565ffbde643dc30b67a","quote":"Matériaux : structure légère et parois\nmajoritairement en verre ou en polycarbonate\ntant en élévation qu’en toiture"},{"id":"e19","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7315c565ffbde643dc30b67a","quote":"La construction d’une véranda d’une superficie\n2 maximale de 40,00 m² qui ne remplit pas les x x\nconditions visées au point 1."},{"id":"e20","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-79747d0142ba1bc8bd9a6f84","quote":"La démolition d’une véranda pour autant que les\n3 déchets provenant de la démolition soient x x"},{"id":"e21","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-79747d0142ba1bc8bd9a6f84","quote":"D Création d’un ou La création d’un deuxième logement dans un\nplusieurs bâtiment pour autant que les actes et travaux\n1 x x\nlogements de transformation ne requièrent pas\nl’intervention obligatoire d’un architecte.\nLa création d’un logement qui ne remplit pas\n2 les conditions visées au point 1 ou la création x\nde plusieurs logements dans un bâtiment."},{"id":"e22","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-65b4ac53be4e0e79f8f90ba6","quote":"13° volume secondaire : un volume contigu au bâtiment principal, autre qu’une véranda et\nqui forme une unité fonctionnelle avec celui-ci ;"},{"id":"e23","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout\nou en partie dans une zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa\nélevé par ruissellement concentré identifié dans la cartographie de l’aléa d’inondation"},{"id":"e24","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e25","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e2","e3"]},"action":{"text":"For rows B1 to B6, B8, B9, C1 to C3 and D1 the table marks the column of works that do not require the compulsory intervention of an architect; rows B7 and D2 carry only the limited-impact mark, so the table does not exempt them from the architect.","evidenceIds":["e1","e3","e12","e21"]},"conditions":[{"text":"B1: replacing the load-bearing structure of a roof without changing the built volume, provided points A1 and A8 are respected.","evidenceIds":["e4"]},{"text":"B2: transformation without extension of an existing construction to create one or more rooms not intended for housing or tourist accommodation, provided the works, where relevant, are those of points A1, A2, A4, A5, A7, A8, A9 and A11. B3 (limited impact): other transformations without extension that do not affect the construction's load-bearing structure.","evidenceIds":["e5","e6","e7"]},{"text":"B4: extension, conforming to the sector plan or the regional planning guide, to create a room not intended for housing or tourist accommodation, on cumulative conditions: only one secondary volume and at most one veranda on the property; a footprint of at most 40,00 m², either a secondary volume or a prolongation of the main volume, without upper floor or basement; materials of a tone similar to the existing construction; at least 2,00 m from the boundary; not in a zone exposed to a high flood hazard. B5 (architect mark only): the same transformation where it does not conform to the sector plan or the regional planning guide.","evidenceIds":["e8","e9","e10","e11","e22","e23"]},{"text":"B6 (limited impact): placing an outside staircase. B8: demolishing or removing a secondary volume, outside staircase or air-conditioning unit, provided the demolition waste is removed.","evidenceIds":["e12","e13","e14"]},{"text":"C1: one veranda per property, conforming to the sector plan or the regional planning guide, with no other veranda and at most one secondary volume on the property; attached to an existing building at its rear relative to the serving road; not in a high flood-hazard zone; at least 2,00 m from the boundary; at most 40,00 m²; without upper floor; heights measured from natural ground level, with the gutter below that of the main volume, of at most 3,00 m under the cornice, 5,00 m at the ridge and, where relevant, 3,20 m at the parapet; a light structure with walls mainly of glass or polycarbonate. C2 (limited impact): a veranda of at most 40,00 m² that does not meet C1's conditions. C3: demolishing a veranda, provided the waste is removed.","evidenceIds":["e15","e16","e17","e18","e19","e20"]},{"text":"D1 (limited impact): creating a second dwelling in a building, provided the transformation works do not require the compulsory intervention of an architect.","evidenceIds":["e21"]}],"exceptions":[{"text":"B7 (transformation of an existing construction other than points 1 to 6, provided the footprint of the whole is at most doubled) and D2 (a dwelling that does not meet D1's conditions, or several dwellings in a building) carry no architect mark.","evidenceIds":["e12","e21"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived table is the version applicable from that date.","evidenceIds":["e24","e25"]}],"quantities":[{"text":"Thresholds quoted: extension footprint at most 40,00 m² and at least 2,00 m from the boundary (B4); veranda at most 40,00 m², at least 2,00 m from the boundary, heights 3,00 m under the cornice, 5,00 m at the ridge and 3,20 m at the parapet (C1); footprint at most doubled (B7).","evidenceIds":["e9","e10","e12","e16","e17"]}],"limitations":["How the marks were read: the archived Wallex PDF gives each row an 'x' in up to three columns, headed 'Sont exonérés du permis d’urbanisme', 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'. The extracted text quoted here keeps the marks ('1 x x') but not their horizontal position, so the quotes themselves do not show which column each 'x' is in. The columns were read from the PDF's text positions (pdftotext -layout) and checked by Fable on 10 December 2026 on a copy of the archived PDF, from the word coordinates (pdftotext -tsv) and from rendered pages: the marks sit at three horizontal positions only (about 425, 471 and 530 pt), under the three headings in that order, and the columns stated for the rows of this proposition match. Of the 175 mark lines found on the 43 pages, 135 fall in the permit-exempt and architect columns, 35 in the limited-impact and architect columns, 3 in the architect column alone (B5, K1, K2) and 2 in the limited-impact column alone (B7 and D2, which therefore do not carry the architect exemption); each of the 175 numbered rows has a mark line. A spot check of the Gazette's own table of 29 April 2025 as page images (pp. 45483 to 45486: rows A9 to A13, B1 to B9, C1 to C3, D1, D2 and E1) showed the same marks; the other rows were not compared with the Gazette, whose table has no usable text layer in the archived copy.","B9 (demolition or repair ordered by the mayor after a recognised natural calamity) is marked but not described further here. The nomenclature has no row for purely interior works; whether such works need a permit at all is governed by art. D.IV.4 of the decretal part and was not researched here. Art. R.IV.1-1 excludes from the permit exemption the enlargement, demolition and veranda works on heritage-protected property (see lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5); the passage read does not say whether the architect mark still applies to them.","Source: Wallex consolidated annex to art. R.IV.1-1 (v.41.2, 'version applicable à partir du 1er mai 2025'), archived as walloon-codt-r-iv-1-1-nomenclature-wallex-2025; it begins in the definitions (11° onwards), so the first paragraphs of art. R.IV.1-1 are quoted from the Gazette of 29 April 2025. Whether the table changed after the version archived, and force on 10 December 2026, were not verified. Rubrics U1, V1 and V2 entered into force on 1 July 2025 and are not covered here. The German-speaking Community's own version of R.IV.1-1 is not covered.","Art. R.IV.1-2 adds further acts that need no architect (see lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'structure portante', 'non visible depuis la voirie', 'mêmes matériaux' or 'tonalité similaire' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e24","e25"],"note":"Start of the Walloon Government decree of 10 April 2025 that replaced Art. R.IV.1-1 of the CoDT (Art. 7, first paragraph). The rows are read from the Wallex table for the same date, not from the Gazette table. An earlier table applied before. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4

- inputSha256: `d835705951f7d038e214d062fc520592edd7d35e9eb09f48c0d1a8fecd8a2d4d`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-4cb6e6d579029b9c49049193 (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-389a2403576c4c06cd5d571e (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-4b3b0a137c1d49ce64da3cef (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-877545d8c479ece2b5b89a66 (context), walloon-road-works-decree-2009/p-dbc1e8970bf3f3f996c1e4f2 (context), walloon-road-works-decree-2009/p-1f5e202213309991187fe091 (cited), walloon-road-works-decree-2009/p-347a9f9b5ef5a0062ec31dfe (context), walloon-road-works-decree-2009/p-40e96fd45bc9b0f656a38d99 (context), walloon-road-works-decree-2009/p-141e0df94b7c6c6b0fa4d4c0 (cited), walloon-road-works-decree-2009/p-0620ab8c13c49fc2b51e1d28 (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-57522cf34ed07404e7695a62 (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-ab54ff10f9ee5baae002281b (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-0f100c1f45734f48fc8b2d6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4","kind":"exception","title":"Walloon technical regulation of 20 March 2015 (approved 16 July 2015) art. 2: works under, on or above Walloon roads and watercourses are exempt from inclusion in the programming of the decree of 30 April 2009 for urgency, a final court decision whose time limits exclude programming, or limited type or size: works outside the strategic plan, budget or investment programme; regional-domain works without opening it (except resurfacing); a perimeter under 500 m outside dense zones and the structuring network, or under 50 m inside them; openings under 5 m² and at most 5 m long without opening traffic lanes; and ordinary watercourse maintenance","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-389a2403576c4c06cd5d571e","quote":"Les chantiers et les types de chantiers visés à l'article 10, alinéa 2 du décret sont dispensés de figurer dans la programmation:"},{"id":"e2","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-389a2403576c4c06cd5d571e","quote":"1° en vertu de l'urgence: toute intervention préventive ou consécutive à des incidents portant atteinte à la sécurité des biens ou des personnes"},{"id":"e3","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-389a2403576c4c06cd5d571e","quote":"2° en vertu d'une décision des autorités judiciaires qui n'est plus susceptible de recours."},{"id":"e4","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-389a2403576c4c06cd5d571e","quote":"a) les travaux non inscrits au plan stratégique, au budget ou au programme d'investissement des personnes reprises à l'article 8 du décret;"},{"id":"e5","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-389a2403576c4c06cd5d571e","quote":"c) les travaux d'un périmètre de moins 500 m et pour autant qu'ils soient situés en dehors des zones denses"},{"id":"e6","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-389a2403576c4c06cd5d571e","quote":"d) les travaux d'un périmètre de moins 50 m qui sont situés soit dans les zones denses"},{"id":"e7","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-389a2403576c4c06cd5d571e","quote":"e) les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres"},{"id":"e8","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-389a2403576c4c06cd5d571e","quote":"b) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci, à l'exception du renouvellement du revêtement de la voirie;"},{"id":"e9","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-389a2403576c4c06cd5d571e","quote":"f) les travaux ordinaires de curage, d'entretien et de réparation"},{"id":"e10","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-4cb6e6d579029b9c49049193","quote":"2° « zone dense »: la zone composée des parcelles jouxtant le périmètre du chantier et sur lesquelles figure au moins un bâtiment affecté à un service public ou plus de dix immeubles bâtis par cent mètres de périmètre."},{"id":"e11","sourceId":"walloon-road-works-decree-2009","passageId":"p-1f5e202213309991187fe091","quote":"Les personnes (...) visées à l'article 8, établissent la programmation de leurs chantiers avant de les coordonner."},{"id":"e12","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-389a2403576c4c06cd5d571e","quote":"ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire."},{"id":"e13","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-389a2403576c4c06cd5d571e","quote":"Cette dispense de programmation est applicable lorsque les délais imposés dans cette décision ne permettent pas la programmation;"},{"id":"e14","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-389a2403576c4c06cd5d571e","quote":"effondrement de berge menaçant un ouvrage, une voie de communication, un bâtiment ou portant atteinte à l'intégrité du cours d'eau"},{"id":"e15","sourceId":"walloon-road-works-decree-2009","passageId":"p-141e0df94b7c6c6b0fa4d4c0","quote":"Les articles 10 et 11 du décret entrent en vigueur le 1er juin 2017."},{"id":"e16","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-ab54ff10f9ee5baae002281b","quote":"En vigueur du 12/09/2015 au ..."}],"actor":{"text":"Persons of art. 8 of the Walloon decree of 30 April 2009 (network operators and those entitled to carry out works on roads or watercourses) who must programme their works.","evidenceIds":["e11"]},"action":{"text":"Sites and types of sites of art. 10, second paragraph, of the decree are exempt from being included in the programming.","evidenceIds":["e1"]},"conditions":[{"text":"Ground 1 of 3 (the three grounds are alternatives; any one is enough): urgency. Any preventive intervention or one following incidents affecting the safety of goods or persons or needed to keep public and emergency services running, notably a water or gas leak, network rupture, electrical incident, imminent risk to a cable or pipe, road collapse, or a bank collapse threatening a structure, a communication route or a building or harming the integrity of the watercourse.","evidenceIds":["e2","e14"]},{"text":"Ground 2 of 3 (alternative to the others): a final court decision no longer open to appeal, where its time limits do not allow programming.","evidenceIds":["e3","e13"]},{"text":"Ground 3 of 3 (alternative to the others): by type or limited size; items a) to f) are themselves alternatives (any one is enough): a) works not in the strategic plan, budget or investment programme of the art. 8 persons; b) works on the regional public domain not requiring it to be opened, except road resurfacing; c) a perimeter under 500 m, provided the works are outside the dense zones, the structuring network and the zones defined by the Government (outside all three); d) a perimeter under 50 m inside the dense zones, the structuring network or the zones defined by the Government (any one of them); e) works without opening traffic lanes with a public-domain opening under 5 m² and at most 5 m long; f) ordinary cleaning, maintenance and repair works within the meaning of art. 6 of the law of 28 December 1967, and all works under, on or above non-navigable watercourses that do not require opening the manager's domain.","evidenceIds":["e4","e8","e5","e6","e7","e9","e12"]}],"quantities":[{"text":"Perimeter under 500 m ('moins de', exclusive) (outside dense zones and structuring network) or under 50 m (inside; exclusive); opening under 5 m² ('inférieure à', exclusive) and a length of at most 5 m ('maximale', inclusive). A dense zone has at least one public-service building or more than ten numbered buildings per hundred metres of site perimeter on adjoining plots.","evidenceIds":["e5","e6","e7","e10"]}],"limitations":["Research package rq-43da623a0aa3e7b7af3b34043315e757 (walloon-site-coordination-exemptions-decree-2015-07-16-fr). Assigned passage p-389a2403576c4c06cd5d571e (regulation art. 2); context passages p-4cb6e6d579029b9c49049193 (art. 1 definitions) and walloon-road-works-decree-2009 p-1f5e202213309991187fe091 (decree art. 10).","Source: Walloon Government order of 16 July 2015 approving the technical regulation of the Site Coordination Commission of 20 March 2015 on the exemptions of arts. 10, 12 and 19 of the decree of 30 April 2009 (Wallex French text; M.B. 2 September 2015; shown as in force from 12 September 2015 with no end date). Later amendments, and whether a newer regulation replaced it, were not verified. Applies in the Walloon Region only.","Context in walloon-road-works-decree-2009: art. 8 lists the persons who must register (network operators and anyone entitled to use the road or watercourse for works), art. 10 (programming, in force 1 June 2017 per the Wallex note), art. 12 (coordination) and art. 19 (execution authorisation). Registration under art. 8 is covered by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616.","For Flie: Flie does not file with the Walloon coordination platform (PoWalCo). A Walloon road or watercourse work order could hold the exemption ground chosen by the office and the information deadline as a reminder; the choice of exemption is the company's own and Flie must not claim an information was sent.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: removed the register link REG-8bdcdf61-234c-4ec6-9741-8523cefe7819 (declaration of works and Catena, RSZ declaration under art. 30bis); this record concerns the Walloon coordination of works on roads and watercourses and belongs to REG-21d350fa-36ce-433c-9ee8-9e67afa27362 (regional permits, environment and utilities, which covers occupation of public domain and Wallonia). The formal review names REG-21d350fa and stays valid."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-01","evidenceIds":["e15","e16"],"note":"Latest start among the parts: Art. 10 of the Walloon decree of 30 April 2009, the programming duty from which the works are exempt (Art. 52 of that decree). The exemption regulation itself has been in force since 12 September 2015. The archived decree is the version from 1 January 2021; Art. 10 only mentions the amending decree of 28 November 2013."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pipelines-act-1965 p-12e29a511cc5fc53a9f5da48 (context by lk-a37fed2c-3073-4429-8cbd-089bfa93da3f)

```text
Art. 15/28. [1 Onverminderd artikel 15/26, § 4 kan de Federale Overheidsdienst Financiën, bij ontstentenis van betaling of laattijdige betaling van het bedrag bedoeld in artikel 15/26, § 1 de beheerder van het aardgasvervoersnet, na hem te hebben gehoord of naar behoren te hebben opgeroepen, een verhoging van de bijdrage opleggen van maximum 10 % van het bedrag bedoeld in artikel 15/26, § 2. Deze verhoging wordt ingevorderd zoals de bijdrage bedoeld in artikel 15/26, § 1.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 20, 058; Inwerkingtreding : 30-12-2022>
HOOFDSTUK V. - [1 Uitvoering van de wet, de veiligheidsregels en Technische Codes voor de vervoerinstallaties]1
----------
(1)<W 2014-05-08/23, art. 33, 035; Inwerkingtreding : 14-05-2016>
```

### pipelines-act-1965 p-21ff3b2bb7fa13d8b42af425 (cited by lk-a37fed2c-3073-4429-8cbd-089bfa93da3f)

```text
Art. 16.Voor de uitvoering van deze wet bepaalt de Koning onder meer :
1° [1 ...]1;
2° welke overheden of diensten, behalve provincies en gemeenten, moeten worden geraadpleegd en binnen welke termijn zij hun advies moeten geven;
3° de procedure en de formaliteiten die in acht moeten worden genomen bij elk in artikel 9 bedoeld gebruik van het openbaar domein, of wanneer de centrale, provinciale of gemeentelijke overheden, overeenkomstig hetzelfde artikel, de op hun openbaar domein aangelegde vervoerinstallaties willen doen wijzigen;
4° de procedure die moet worden gevolgd voor de verklaring van openbaar nut bedoeld in artikel 10, en binnen welke termijn gevolg moet worden gegeven aan een aanvraag tot verklaring van openbaar nut;
5° (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002>
6° (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002>
7° de [2 schadebedingen]2 die mogen worden gesteld in geval van niet-nakoming van de verbintenissen inzake gasvervoer;
(8° de voorschriften die moeten worden in acht genomen door eenieder die, in de nabijheid van vervoerinstallaties door middel van leidingen, werken uitvoert, doet uitvoeren of beoogt uit te voeren.) [1 Deze voorschriften kunnen veiligheidsverplichtingen voorzien ten laste van de natuurlijke en rechtspersonen die werken uitvoeren in de nabijheid van leidingen, zonder afbreuk te doen aan de bepalingen van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten.]1 <W 1987-07-28/34, art. 1, 002; Inwerkingtreding : 1987-10-03>
De Koning bepaalt ook de schaal van de maximumretributies die de Staat, de provincie of de gemeente, overeenkomstig artikel 13, als vergoeding voor de bezetting van zijn openbaar of privaat domein mag heffen, alsmede de schaal van de minimumuitkeringen die krachtens hetzelfde artikel aan private personen verschuldigd zijn.
----------
(1)<W 2014-05-08/23, art. 34, 035; Inwerkingtreding : 14-05-2016>
(2)<W 2022-04-28/25, art. 32, 057; Inwerkingtreding : 01-01-2023>
Art. 16_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
Voor de uitvoering van deze wet bepaalt de Koning onder meer :
1° [1 ...]1;
2° welke overheden of diensten, behalve provincies en gemeenten, moeten worden geraadpleegd en binnen welke termijn zij hun advies moeten geven;
3° (NOTA : punt 3° opgeheven voor her Brussels Hoofdstedelijk Gewest voor zover het op de bouwplaatsen betrekking heeft. <ORD 2008-07-03/43, art. 91, 021; Inwerkingtreding : 01-11-2013>) de procedure en de formaliteiten die in acht moeten worden genomen bij elk in artikel 9 bedoeld gebruik van het openbaar domein, of wanneer de centrale, provinciale of gemeentelijke overheden, overeenkomstig hetzelfde artikel, de op hun openbaar domein aangelegde vervoerinstallaties willen doen wijzigen;
4° de procedure die moet worden gevolgd voor de verklaring van openbaar nut bedoeld in artikel 10, en binnen welke termijn gevolg moet worden gegeven aan een aanvraag tot verklaring van openbaar nut;
5° (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002, voorzover art. 15/3 invoegt in deze wet>
```

### pipelines-act-1965 p-d97d61ab7b28f7dd6632fde3 (context by lk-a37fed2c-3073-4429-8cbd-089bfa93da3f)

```text
6° (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002, voorzover art. 15/3 invoegt in deze wet>
7° de [2 schadebedingen]2 die mogen worden gesteld in geval van niet-nakoming van de verbintenissen inzake gasvervoer;
(8° de voorschriften die moeten worden in acht genomen door eenieder die, in de nabijheid van vervoerinstallaties door middel van leidingen, werken uitvoert, doet uitvoeren of beoogt uit te voeren.) [1 Deze voorschriften kunnen veiligheidsverplichtingen voorzien ten laste van de natuurlijke en rechtspersonen die werken uitvoeren in de nabijheid van leidingen, zonder afbreuk te doen aan de bepalingen van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten.]1 <W 1987-07-28/34, art. 1, 002; Inwerkingtreding : 1987-10-03>
De Koning bepaalt ook de schaal van de maximumretributies die de Staat, de provincie of de gemeente, overeenkomstig artikel 13, als vergoeding voor de bezetting van zijn openbaar of privaat domein mag heffen, alsmede de schaal van de minimumuitkeringen die krachtens hetzelfde artikel aan private personen verschuldigd zijn.
----------
(1)<W 2014-05-08/23, art. 34, 035; Inwerkingtreding : 14-05-2016>
(2)<W 2022-04-28/25, art. 32, 057; Inwerkingtreding : 01-01-2023>
```

### pipelines-works-royal-decree-1988 p-cfa2db442a03726a42c2d2b1 (context by lk-a37fed2c-3073-4429-8cbd-089bfa93da3f)

```text
Art. 8.[1 De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.]1
----------
(1)<KB 2019-04-22/17, art. 8, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-23a10ca2bb29e9230b5493b4 (cited by lk-a37fed2c-3073-4429-8cbd-089bfa93da3f)

```text
Aanhef
Gelet op de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen, inzonderheid op artikel 16, eerste lid, 8°, gewijzigd door de wet van 28 juli 1987;
Overwegende dat de bepalingen opgenomen in artikel 2, 2°, alsook in de hoofdstukken III, IV, V, VI en VII van de voormelde wet van 12 april 1965, werden uitgebreid door het koninklijk besluit van 15 juni 1967 tot het vervoer door middel van leidingen van vloeibare en/of vloeibaar gemaakte koolwaterstoffen andere dan deze beoogd door artikel 1, littera a, van deze wet, door het koninklijk besluit van 15 juni 1967 tot dit van pekel, natronloog en afvalvloeistoffen en door het koninklijk besluit van 14 maart 1969 tot dit van zuurstof in gasvormige toestand;
Overwegende dat de bepalingen van de artikelen 3, tweede lid, 6 tot en met 13, 15, eerste lid, 16 en 21 van de voormelde wet van 12 april 1965 door het koninklijk besluit van 19 februari 1971 van toepassing werden verklaard op het vervoer van nijverheidsafvalwaters door middel van collectoren langs het Albertkanaal;
Overwegende dat de uitbaters van ondergrondse installaties van openbaar nut een bijzondere kennis bezitten van de ondergrond, en dat zij veelvuldig en snel moeten kunnen tussenkomen;
Gelet op het advies van de Raad van State;
Op de voordracht van Onze Vice-Eerste Minister, Minister van Economische Zaken en het Plan en van Onze Staatssecretaris voor Energie,
.....
```

### pipelines-works-royal-decree-1988 p-23be97f8ecf0ecb2ea793b70 (context by lk-a37fed2c-3073-4429-8cbd-089bfa93da3f)

```text
Wijziging(en)
Koninklijk Besluit van 22-04-2019 gepubliceerd op 09-05-2019
Gewijzigde artikelen :
1; 2-5; 5/1; 6; 6/1-6/4; 7; 8
Koninklijk Besluit van 20-06-2007 gepubliceerd op 10-07-2007
Gewijzigde artikelen :
2; 3
Koninklijk Besluit van 18-01-2006 gepubliceerd op 31-01-2006
Gewijzigde artikelen :
1; 2; 3
```

### pipelines-act-1965 p-d8a992b53d90a8d0e00b9176 (context by lk-ec0bef12-e136-4d8e-b625-e7de940cacb0)

```text
Art. 10.Na onderzoek kan de Koning van openbaar nut verklaren het oprichten van een gasvervoerinstallatie onder, op of boven [1 het geheel of een deel van de private niet bebouwde gronden en die niet volledig omsloten zijn met een ondoordringbare muur of omheining]1.
Deze verklaring van openbaar nut verleent aan (de houder van een vervoervergunning), ten voordele van wie zij wordt gedaan, het recht gasvervoerinstallaties op te richten onder, op of boven deze private gronden, het toezicht op deze installaties te houden en de werken uit te voeren die nodig zijn voor de werking en het onderhoud ervan, onder de voorwaarden welke in die verklaring zijn genoemd. <W 1999-04-29/43, art. 8, 003; Inwerkingtreding : 05-06-2002>
[1 met de uitvoering van de werken van aanleg van de vervoerinstallatie mag slechts een aanvang worden genomen]1 twee maanden nadat de belanghebbende eigenaars en huurders op de hoogte zijn gebracht bij ter post aangetekend schrijven.
----------
(1)<W 2014-05-08/23, art. 24, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1°)>
```

### pipelines-act-1965 p-d8a999ae06461bc0ec502cde (cited by lk-ec0bef12-e136-4d8e-b625-e7de940cacb0)

```text
Art. 11.[1 Het gebruik waartoe het openbaar domein of privéterreinen die gedeeltelijk worden bezet, is bestemd, moet worden geëerbiedigd.]1 Deze bezetting brengt generlei bezitsberoving mee, maar vormt een wettelijke erfdienstbaarheid van openbaar nut die elke daad verbiedt welke de gasvervoerinstallatie of de exploitatie ervan kan schaden.
[1 ...]1.
[1 ...]1.
----------
(1)<W 2014-05-08/23, art. 25, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1°)>
```

### pipelines-act-1965 p-a3a03e43e7e0f39852745745 (context by lk-ec0bef12-e136-4d8e-b625-e7de940cacb0)

```text
Art. 12.[1 De eigenaar van het private erf dat met de erfdienstbaarheid zoals voorzien in artikel 11 is bezwaard, kan binnen de termijn door de Koning bepaald, aan de minister laten weten dat hij aan de gerechtigde van die erfdienstbaarheid vraagt het bezette gedeelte van het terrein aan te kopen.
Wanneer tussen de eigenaar van het bezwaarde erf en de houder van een vervoervergunning geen overeenstemming wordt bereikt over een verkoop in der minne, is het hiernavolgende artikel 14 van toepassing.
De vervoerinstallaties moeten worden verplaatst of, zo nodig, weggenomen op verzoek van de eigenaar van het bezwaarde erf of van degene die het recht heeft om er bouwwerken op uit te voeren of om het te omsluiten met een ondoordringbare muur of omheining.
Indien de betrokkenen waarvan sprake in het derde lid dit recht uitoefenen zonder de verplaatsing of het wegnemen van de vervoerinstallaties te eisen, behoudt de gerechtigde op de erfdienstbaarheid het recht om het toezicht op deze installaties uit te oefenen en om de werken uit te voeren die nodig zijn voor hun werking, hun onderhoud en hun herstelling.
De kosten veroorzaakt door het verplaatsen of wegnemen van de vervoerinstallaties komen ten laste van de gerechtigde op de erfdienstbaarheid; echter, de in het derde lid vermelde personen moeten minstens zes maanden voor zij de voorgenomen werken aanvangen, de gerechtigde op de erfdienstbaarheid hiervan schriftelijk verwittigen.]1
----------
(1)<W 2014-05-08/23, art. 26, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1°)>
```

### pipelines-act-1965 p-f6c2b17e6745f9a833369df0 (context by lk-ec0bef12-e136-4d8e-b625-e7de940cacb0)

```text
(1)<W 2011-06-11/13, art. 2, 028; Inwerkingtreding : 11-07-2011>
(2)<W 2012-01-08/02, art. 55, 029; Inwerkingtreding : 21-01-2012>
(3)<W 2014-03-26/06, art. 2, 034; Inwerkingtreding : 01-04-2014>
(4)<W 2014-05-08/23, art. 19, 035; Inwerkingtreding : 14-06-2014>
(5)<W 2015-07-08/01, art. 2, 037; Inwerkingtreding : 26-07-2015>
(6)<W 2016-12-25/03, art. 3, 039; Inwerkingtreding : 08-01-2017>
(7)<W 2017-07-31/04, art. 2, 041; Inwerkingtreding : 19-08-2017>
(8)<W 2017-07-31/04, art. 2, 041; Inwerkingtreding : 01-06-2019>
(9)<W 2019-05-09/10, art. 2, 042; Inwerkingtreding : 24-06-2019>
(10)<W 2019-05-02/30, art. 1, 043; Inwerkingtreding : 01-01-2020>
(11)<W 2020-06-12/10, art. 2, 047; Inwerkingtreding : 01-09-2021>
(12)<W 2021-05-18/04, art. 3, 048; Inwerkingtreding : 06-06-2021>
(13)<W 2021-06-04/21, art. 2, 053; Inwerkingtreding : 01-01-2022>
(14)<W 2022-02-14/04, art. 7, 054; Inwerkingtreding : 16-02-2022>
(15)<W 2022-02-28/03, art. 2, 055; Inwerkingtreding : 18-03-2022>
(16)<W 2023-05-21/02, art. 13, 060; Inwerkingtreding : 17-06-2023>
(17)<W 2026-03-11/08, art. 3, 067; Inwerkingtreding : 12-05-2026>
(18)<W 2026-07-12/05, art. 10, 068; Inwerkingtreding : 01-01-2027>
HOOFDSTUK II. - Draagwijdte van deze wet.
```

### pipelines-act-1965 p-4cbd1e477b77cb159f0f21bb (cited by lk-ec0bef12-e136-4d8e-b625-e7de940cacb0)

```text
Art. 2.<W 1999-04-29/43, art. 3, 003; Inwerkingtreding : onbepaald ; Inwerkingtreding : 05-06-2002 voorzover het art. 2, § 1 vervangt ; Inwerkingtreding : 24-10-2000 voorzover het art. 2, § 3 vervangt; ED 22-09-2001 voorzover het art. 2, § 2 invoegt> § 1. De bouw en de exploitatie van vervoerinstallaties zijn aan de voorschriften van deze wet onderworpen indien deze installaties zijn bestemd of worden gebruikt :
1° voor de bevoorrading in gas van [1 distributienetbeheerders]1;
2° voor één van de hierna vermelde doeleinden :
a) de bevoorrading in gas van eindafnemers van wie de gasafname aan iedere leveringsaansluiting bestendig minimum één miljoen m3 per jaar bedraagt;
b) het vervoer van gas zonder distributie of levering van gas op het Belgisch grondgebied;
c) de bevoorrading van een onderneming in gas waarvan de chemische samenstelling of de fysische eigenschappen (met uitzondering van het stikstofgehalte) verschillen van die van het gas geleverd door de distributieonderneming die de betrokken gemeente bevoorraadt;
d) de bevoorrading in gas van een eindafnemer aan wie de [1 distributienetbeheerder]1 die de betrokken gemeente bevoorraadt, niet een voldoende hoeveelheid gas levert overeenkomstig de algemene voorwaarden van het abonnement of van het bevoorradings- of leveringscontract, inzonderheid binnen de termijn die voor de uitvoering van de leveringen in voornoemde algemene voorwaarden is gesteld;
e) de bevordering van het meest economische verbruik van onvermijdelijke gassen;
f) de bevoorrading in gas van een onderneming in moeilijkheden door middel van tijdelijke installaties en gedurende de tijd die strikt nodig is voor het uitvoeren van de noodzakelijke herstellingen;
g) de verbinding tussen installaties voor gasproductie en de verschillende exploitatiezetels van eenzelfde onderneming;
h) de verbinding tussen productie-, vervoer- of distributie-installaties met het oog op uitwisseling, wederzijdse hulp of een beter benutten van deze installaties;
i) de verbinding tussen gasvelden, tussen gasfabrieken, tussen gasvelden of gasfabrieken en samendrukkings- of ontspanningsstations, tussen samendrukkingsstations, tussen ontspanningsstations of tussen samendrukkings- en ontspanningsstations.
§ 2. De levering van (aardgas) is aan de voorschriften van deze wet onderworpen indien zij gebeurt ter bevoorrading van distributieondernemingen, enerzijds, of van eindafnemers van wie de (aardgasafname) aan iedere leveringsaansluiting bestendig minimum één miljoen m3 per jaar bedraagt, anderzijds. <W 2001-07-16/30, art. 3, 005; Inwerkingtreding : 30-07-2001>
§ 3. De Koning kan het toepassingsgebied van deze wet of van sommige bepalingen ervan bij een in Ministerraad overlegd besluit uitbreiden :
1° tot de bouw en de exploitatie van andere installaties voor gasvervoer dan deze bedoeld in § 1, of tot andere leveringen van gas dan deze bedoeld in § 2;
2° tot de bouw en de exploitatie van leidingen voor het vervoer van andere producten dan gas.
[1 § 4. De door deze wet opgestelde regels voor aardgas, met inbegrip van LNG, zijn eveneens van toepassing, op niet-discriminerende wijze, op biogas en gas uit biomassa of andere gassoorten, in de mate dat het technisch mogelijk is om deze veilig te injecteren en te vervoeren over het aardgasvervoersnet en in de mate dat deze gassoorten in overeenstemming zijn met de toepassing van artikel 15/5undecies aangenomen gedragscode, en ook verenigbaar zijn met de kwaliteitsnormen die op het aardgasvervoersnet vereist worden.]1
[2 § 5. Tenzij uitdrukkelijk anders is bepaald in de wet van 11 juli 2023 betreffende het vervoer van waterstof door middel van leidingen, zijn de bepalingen van deze wet niet van toepassing op het vervoer van waterstof.]2
----------
(1)<W 2012-01-08/02, art. 56, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-act-1965 p-e7a45e71836b8e18e62d674b (context by lk-ec0bef12-e136-4d8e-b625-e7de940cacb0)

```text
(2)<W 2023-07-11/02, art. 29, 061; Inwerkingtreding : 04-08-2023>
HOOFDSTUK III. - (Bepalingen betreffende de vervoersvergunningen en de beheerders) <W 2005-06-01/33, art. 3, 011; Inwerkingtreding : 24-06-2005>
Afdeling 1-Vervoersvergunningen [1 ...]1 <Ingevoegd bij W 2005-06-01/33, art. 4; Inwerkingtreding : 24-06-2005>
----------
(1)<W 2013-12-26/14, art. 14, 033; Inwerkingtreding : 31-12-2013>
```

### pipelines-works-royal-decree-1988 p-e2cbbd99ccae0ae2383355a6 (context by lk-098a2972-34f1-4c76-8a13-7cae8ace3b12, lk-7957585d-cc46-443f-9d41-b69adf656824, lk-844199d1-7605-4c77-a0ce-bb46e1da04e5)

```text
Art. 5/1. [1 Herstellingswerken die spoed eisen.
Herstellingswerken die spoed eisen mogen in een beschermde zone onmiddellijk worden aangevat, nadat de aannemer (of de bouwheer) zich vergewist heeft van de aanwezigheid van de betrokken vervoerders, deze vervoerders telefonisch ervan in kennis heeft gesteld en met hen heeft overlegd over de te volgen werkmethode en veiligheidsmaatregelen. Deze kennisgeving wordt binnen vierentwintig uur per brief, e-mail of via een melding via het centraal meldpunt bevestigd met ontvangstbewijs.
Gedurende deze werken treft de bouwheer of zijn aannemer niettemin al de passende maatregelen ten einde de veiligheid en de goede instandhouding van de vervoerinstallaties te verzekeren.
Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen.
Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm, dan zal (zullen) de betrokken vervoerder(s) onmiddellijk telefonisch worden ingelicht door de aannemer.
De werken met gebruik van mechanische middelen in de beschermde zone worden stopgezet totdat de vervoerder(s) ter plaatse is/zijn om zijn/hun toestemming tot verderzetting van de werken te geven en om eventueel bijkomende maatregelen op te leggen.
In voorkomend geval zal het gebruik van mechanische middelen toegelaten worden zodra de vervoerder via telefoon, e-mail of fax meedeelt dat, rekening houdend met de ligging van de vervoersinstallaties, de ligging en de omvang van de werken en desgevallend bijkomende maatregelen, deze werken met mechanische middelen mogen uitgevoerd worden
Indien verderzetting met mechanische middelen niet toegelaten wordt en een voorlopige oplossing in het kader van de spoedeisende herstelling niet aangewezen is, zal de vervoerder onmiddellijk actie nemen om na de melding van de stopzetting van de werken op de betrokken locatie de leiding op tegensprekelijke wijze tussen de vervoerder en de aannemer uit te zetten. Desgevallend worden bijkomende maatregelen opgelegd om hem, indien mogelijk, de toestemming tot verderzetting van de werken te verstrekken. Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 3, 004; Inwerkingtreding : 01-07-2019>
HOOFDSTUK III. [1 - Uitvoering van werken door vervoerders of uitbaters van ondergrondse bouwwerken van openbaar nut.]1
----------
(1)<KB 2019-04-22/17, art. 4, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-d005a8d707b3a97f83022a68 (cited by lk-098a2972-34f1-4c76-8a13-7cae8ace3b12, lk-7957585d-cc46-443f-9d41-b69adf656824, lk-844199d1-7605-4c77-a0ce-bb46e1da04e5)

```text
Art. 6.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde.]1
----------
(1)<KB 2019-04-22/17, art. 5, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-c5b3530fa4aa01619f09f5fb (cited by lk-098a2972-34f1-4c76-8a13-7cae8ace3b12, lk-7957585d-cc46-443f-9d41-b69adf656824, lk-844199d1-7605-4c77-a0ce-bb46e1da04e5)

```text
Art. 6/1. [1 Algemene informatieverstrekking.
De vervoerders stellen jaarlijks voor het einde van de maand januari een digitale versie van de meest recente gegevens betreffende de aanwezigheid van de vervoersinstallaties alsook van hun geplande nieuwe vervoersinstallaties in het exploitatiegebied van elke betrokken uitbater van ondergrondse bouwwerken van openbaar nut gratis ter beschikking van deze laatsten. Deze informatie bestaat minstens uit de geografische coördinaten in Lambert 72, op schaal 1/10.000e, van de beschermde zones en uit de contactgegevens van elke betrokken vervoerder, met inbegrip van het telefoonnummer van een centrale dispatching of gelijkwaardig die 24/24h en 7/7d bereikbaar is.
Elke relevante wijziging aan die informatie wordt aan de uitbaters van ondergrondse bouwwerken van openbaar nut meegedeeld via een nieuwe digitale versie.
De uitbater van ondergrondse bouwwerken van openbaar nut of de vervoerder die werken wenst uit te voeren deelt aan de aannemer de informatie bedoeld in het eerste en tweede lid, die hij van de vervoerders heeft ontvangen en die nuttig is voor de uitvoering van de werken in het kader van de specifieke opdracht mee en wijst hem op de verplichtingen opgelegd door dit besluit. Deze overdracht van informatie ontheft de aannemer niet van zijn verplichtingen om via de voorziene procedure melding te doen en informatie aan te vragen.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-42fe6b048470d71868897e48 (cited by lk-098a2972-34f1-4c76-8a13-7cae8ace3b12, lk-7957585d-cc46-443f-9d41-b69adf656824, lk-844199d1-7605-4c77-a0ce-bb46e1da04e5)

```text
Art. 6/2. [1 Werken andere dan deze bepaald in de artikelen 6/3 en 6/4.
§ 1. Vanaf het ontwerpen van werken wint de bouwheer of, in zijn naam, de ontwerper, inlichtingen in, ten einde te weten of de ontworpen werken zich in een beschermde zone bevinden. Daartoe raadpleegt hij het centraal meldpunt om te weten of de ontworpen werken zich in een beschermde zone bevinden.
De bouwheer of, namens deze, de ontwerper verwittigt onmiddellijk de vervoerders van de aard, de planning en de plaats van de ontworpen werken door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na ontvangst van deze kennisgeving, geven de vervoerders de nuttige beschikbare inlichtingen over de bestaande vervoerinstallaties, waaronder de situatieplannen van de bestaande en, in voorkomend geval, van de in ontwerp zijnde vervoerinstallaties en de veiligheidsvoorschriften die voor en na de start van de werken moeten worden nageleefd.
Indien de vervoerder meer inlichtingen nodig heeft van de bouwheer of ontwerper over de ontworpen werken om hem de passende veiligheidsvoorschriften te kunnen bezorgen en/of indien hij meent dat bijzondere richtlijnen vereist zijn die eigen zijn aan de bestaande vervoersinstallaties en die de gangbare zorgvuldigheid en werkmethoden van de uitbater van ondergrondse bouwwerken van openbaar nut en zijn aannemers overschrijden, nodigt hij telefonisch, zo snel mogelijk na ontvangst van de kennisgeving bedoeld in het eerste lid, de bouwheer of de ontwerper uit voor overleg. Dit overleg vindt plaats binnen de vijftien werkdagen na ontvangst van deze kennisgeving. Indien dit door omstandigheden niet haalbaar is, kan in onderling overleg een datum binnen een redelijke termijn afgesproken worden. Voor werken waarbij de uitbater van ondergrondse bouwwerken van openbaar nut gebonden is aan een bindende termijn, vindt het overleg plaats binnen de termijn van vijftien werkdagen vanaf ontvangst van de kennisgeving bedoeld in het eerste lid of indien een langere termijn wordt overeengekomen, binnen de termijn zoals meegedeeld in het telefonisch contact.
De bouwheer of, namens deze, de ontwerper deelt aan de aannemer de ingewonnen inlichtingen en de te nemen maatregelen mee.
§ 2. Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties.
De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen de vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties, met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden.
Indien de vervoerder meer inlichtingen nodig heeft van de aannemer over de ontworpen werken om hem de passende veiligheidsvoorschriften te kunnen bezorgen en/of indien hij meent dat bijzondere richtlijnen vereist zijn die eigen zijn aan de bestaande vervoersinstallaties en die de gangbare zorgvuldigheid en werkmethoden van de uitbater van ondergrondse bouwwerken van openbaar nut en zijn aannemers overschrijden, nodigt hij telefonisch, zo snel mogelijk na ontvangst van de kennisgeving bedoeld in het tweede lid, de aannemer uit voor overleg. Dit overleg vindt plaats binnen de vijftien werkdagen vanaf ontvangst van deze kennisgeving. Indien dit door omstandigheden niet haalbaar is, kan in onderling overleg een datum binnen een redelijke termijn afgesproken worden. Voor werken waarbij de uitbater van ondergrondse bouwwerken van openbaar nut gebonden is aan een bindende termijn, vindt het overleg plaats binnen de termijn van vijftien werkdagen vanaf ontvangst van dat bericht of indien een langere termijn wordt overeengekomen, binnen de termijn zoals meegedeeld in het telefonisch contact.
De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken.
§ 3. Er kan niet tot de uitvoering van werken in een beschermde zone worden overgegaan dan nadat de aannemer in antwoord op zijn in paragraaf 2, tweede lid, bedoelde kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals bepaald in hetzelfde lid, ontvangen heeft.
Onverminderd de verplichtingen van de vervoerder zoals bepaald in de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen, mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen.
De vervoerder kan beslissen af te wijken van het tweede lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven. In voorkomend geval wordt de keuze van afwijking in het document van vaststelling bedoeld in het vierde lid opgenomen.
De betrokken vervoerder(s) maakt/maken ter plaatse een document van vaststelling op waarin de veiligheids- en instandhoudingsmaatregelen, en de vaststellingen worden opgenomen. Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken. Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer.
De aannemer is verantwoordelijk voor het instandhouden van de markering van het tracé van de vervoerinstallaties op de werf zoals zij werd vastgesteld in het document van vaststelling bedoeld in het vierde lid.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-37fd8d60cfa27614b9b7c4be (context by lk-098a2972-34f1-4c76-8a13-7cae8ace3b12, lk-7957585d-cc46-443f-9d41-b69adf656824, lk-844199d1-7605-4c77-a0ce-bb46e1da04e5)

```text
Art. 6/3. [1 Kleine geplande werken
§ 1. De bepalingen van deze paragraaf en paragraaf 2 zijn van toepassing op kleine geplande werken, andere dan manuele werken.
Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties.
De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen de vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties, met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden.
De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken.
Er kan niet tot de uitvoering van de werken in een beschermde zone worden overgegaan dan nadat de aannemer in antwoord op zijn in derde lid bedoelde kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals in hetzelfde lid bepaald, ontvangen heeft.
Onverminderd de verplichtingen van de vervoerder zoals bepaald in de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen, mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen.
De vervoerder kan beslissen af te wijken van het zesde lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven. In voorkomend geval wordt de keuze van afwijking in het document van vaststelling bedoeld in het zevende lid opgenomen.
De betrokken vervoerder(s) maakt/maken ter plaatse een document van vaststelling op waarin de veiligheids- en instandhoudingsmaatregelen, en de vaststellingen worden opgenomen. Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde worden raadpleegbaar op de plaats van de uitvoering van de werken. Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer.
De aannemer is verantwoordelijk voor het instandhouden van de markering van het tracé van de vervoerinstallaties op de werf zoals zij werd vastgesteld in het document van vaststelling bedoeld in het zevende lid.
§ 2. Kleine geplande werken die manueel worden uitgevoerd mogen in een beschermde zone worden aangevat, mits de bouwheer de betrokken vervoerders middels elektronische kennisgeving via het centraal meldpunt hiervan in kennis stelt. Deze kennisgeving gebeurt minstens drie werkdagen voorafgaand aan de aanvang van de werken. De betrokken vervoerders zijn niet verplicht te antwoorden op de kennisgeving.
De aannemer zal minstens drie werkdagen voorafgaand aan de aanvang van de werken telefonisch de start van de werken bevestigen aan de betrokken vervoerders. Tijdens deze telefonische melding kan de vervoerder aangeven aanwezig te willen zijn bij de aanvang van de werken.
Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen.
Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm, dan zal (zullen) de betrokken vervoerder(s) onmiddellijk telefonisch worden ingelicht hetzij door de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut, hetzij door de aannemer.
De werken met gebruik van mechanische middelen worden in de beschermde zone stopgezet totdat een van de vervoerder(s) zijn/hun toestemming tot verderzetting heeft/hebben gegeven en eventueel bijkomende maatregelen heeft/hebben opgelegd om veilig verder te werken. Deze vervoerder(s) zal/zullen ten laatste twee werkdagen na de melding van stopzetting van de werken na afspraak met de betrokken aannemer op de betrokken locatie de leiding op tegensprekelijke wijze tussen de vervoerder en de aannemer uitzetten, desgevallend bijkomende maatregelen opleggen, om, indien mogelijk, een toestemming tot verderzetting te verstrekken. Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken.
Tevens is het gebruik van mechanische middelen toegelaten zodra de vervoerder via telefoon, e-mail of fax meedeelt dat, rekening houdende met de ligging en de aard van de werken, de ligging van de vervoersinstallaties, en desgevallend bijkomende maatregelen, deze werken met mechanische middelen mogen worden uitgevoerd.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-0d7bd2b5b1c5ac751ee5298f (context by lk-098a2972-34f1-4c76-8a13-7cae8ace3b12, lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-7957585d-cc46-443f-9d41-b69adf656824, lk-844199d1-7605-4c77-a0ce-bb46e1da04e5)

```text
Tekst
HOOFDSTUK I. - Begripsbepalingen.
```

### pipelines-works-royal-decree-1988 p-e306bcb22b1291ec6570a257 (cited by lk-098a2972-34f1-4c76-8a13-7cae8ace3b12, lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-7957585d-cc46-443f-9d41-b69adf656824, lk-844199d1-7605-4c77-a0ce-bb46e1da04e5)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1° de werken: alle werken die onder, op of boven openbaar domein of particuliere eigendommen worden uitgevoerd en vervoerinstallaties kunnen schaden, onder meer het bouwen, het afbreken, het aanleggen van draineerbuizen, het diepploegen en diepwoelen, uitgraven of uitvoeren van grondwerk op een diepte van meer dan vijftig centimeter, het aanaarden, het boren, het persen, het inheien van palen of schuttingsplanken, het opstapelen op de grond van zware voorwerpen, het wijzigen van het grondprofiel, het aanplanten of verwijderen van diepwortelende planten, mijn-, graverij- of groefwerken, het verkeer met zware werktuigen buiten de hiervoor aangelegde wegen, het gebruik van springstoffen, het ruimen van grachten;
2° de bouwheer: elke natuurlijke of rechtspersoon die beslist werken te verwezenlijken, ongeacht of die voor het ontwerp of de uitvoering van de werken een beroep doet op derden;
3° de ontwerper: elke natuurlijke persoon of rechtspersoon belast met de studie van de uit te voeren werken en het opstellen van een ontwerp;
4° de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;
5° de vervoerder: de houder van een vervoersvergunning;
6° de beschermde zone: de zone die de vervoerinstallaties inkadert op 15 meter aan weerszijden van hun inplanting, in voorkomend geval uitgebreid tot de zone waar de uitvoering van de werken de stabiliteit van de voormelde zone of de integriteit van de vervoerinstallaties kan schaden, uitgezonderd voor de toepassing van hoofdstuk III waar de beschermde zone 15 meter aan weerszijden van de vervoerinstallaties bedraagt, of kleinere breedte zoals overeengekomen tussen de vervoerder en de uitbater van ondergrondse bouwwerken van openbaar nut;
7° de uitbater van ondergrondse bouwwerken van openbaar nut: de uitbater van ondergrondse bouwwerken aangewend als openbare nutsvoorzieningen, die regelmatige en veelvuldige ingrepen vergen, te weten de netten van de distributiediensten van water, elektriciteit, gas, stoom, warmte en warmwater, de netten van stadsverwarming, de netten van teledistributie en telecommunicatie, de rioleringsnetten, en de netten voor vervoer van elektriciteit door middel van ondergrondse kabels;
8° het centraal meldpunt: de internettoepassing die als doel heeft iedereen die werken plant de mogelijkheid te geven zich te informeren over de aanwezigheid van vervoersinstallaties in de nabijheid van de bedoelde werken; deze toepassing mag enkel worden geëxploiteerd door rechtspersonen die hiervoor zijn aangesteld door de minister bevoegd voor Energie. Met "centraal meldpunt" wordt ook bedoeld een met het centraal meldpunt verbonden en door een bevoegde gewestelijke overheid erkende internettoepassing met gelijkaardige doelstelling;
9° de kleine geplande werken: de werken zoals die van aansluiting, onderhoud, controle, bescherming en opzoeking, waarvoor enkel uitgravingen van geringe omvang nodig zijn. Het diepwoelen, diepploegen en het ruimen van grachten zijn eveneens kleine geplande werken;
10° de herstellingswerken die spoed eisen: elke interventie als reactie op een incident dat de veiligheid van personen of goederen in het gedrang brengt, of voor het behoud van de openbare dienstverlening. Worden onder andere beschouwd als herstellingswerken die spoed eisen: het lek op een water- of gasleiding, de onderbreking van een netwerk, een elektrisch incident, het dreigend risico van een incident op een kabel of leiding, de verzakking van de wegenis;
11° het manueel werken: het werken zonder hulpmiddelen die aangedreven zijn door een externe energiebron. Het werken met een zuigwagen met een zachte kop wordt gelijkgesteld met manueel werken;
12° de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen: de code zoals goedgekeurd door het ministerieel besluit van 7 juni 2017 tot goedkeuring van de Technische Code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen.]1
----------
(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>
HOOFDSTUK II. - Uitvoering van werken in een beschermde zone in het algemeen.
```

### pipelines-works-royal-decree-1988 p-d706e4d2bb6c0e5462a4b30c (cited by lk-098a2972-34f1-4c76-8a13-7cae8ace3b12, lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-7957585d-cc46-443f-9d41-b69adf656824, lk-844199d1-7605-4c77-a0ce-bb46e1da04e5)

```text
Art. 2.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-47a0b23ea1202b2d0795436a (context by lk-09c76cb5-897d-4e43-b1ba-32f89facfa42)

```text
Art. 3.[1 De bepalingen van dit artikel zijn van toepassing op de werken die geen kleine geplande werken zijn, noch herstellingswerken die spoed eisen.
Vanaf het ontwerpen van werken wint de bouwheer of, in zijn naam, de ontwerper, inlichtingen in, ten einde te weten of de ontworpen werken zich in een beschermde zone bevinden. Daartoe raadpleegt hij het centraal meldpunt om te weten of de ontworpen werken zich in een beschermde zone bevinden.
De bouwheer of, namens deze, de ontwerper verwittigt onmiddellijk de vervoerders van de aard, de planning en de plaats van de ontworpen werken door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na de ontvangst van deze kennisgeving, geven de vervoerders de nuttige beschikbare inlichtingen over de bestaande vervoerinstallaties, waaronder de situatieplannen van de bestaande en, in voorkomend geval, de in ontwerp zijnde vervoerinstallaties alsook de veiligheidsvoorschriften die voor en na de start van de werken moeten worden nageleefd.
Na ontvangst van die inlichtingen pleegt de bouwheer of, namens deze, de ontwerper met de vervoerders overleg over de omvang van de beschermde zone en over de maatregelen die moeten worden genomen ter beveiliging en instandhouding van de vervoerinstallaties. Bij dit overleg wordt nagegaan welke algemene en gebeurlijk bijzondere richtlijnen eigen aan iedere vervoerinstallatie bij het uitvoeren van werken in hun nabijheid moeten worden nageleefd, alsook de methoden van plaatsbepaling die vereist zijn in het geval van de ontworpen werken.
De bouwheer of, namens deze, de ontwerper deelt aan de aannemer de ingewonnen inlichtingen en de te nemen maatregelen mee.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-37dda205312d282f0a8f92b1 (cited by lk-09c76cb5-897d-4e43-b1ba-32f89facfa42)

```text
Art. 4.[1 De bepalingen van dit artikel zijn van toepassing op alle werken uitgezonderd de in artikel 5/1 bedoelde herstellingswerken die spoed eisen.
Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties.
De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen deze vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties, met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden.
Na ontvangst van die inlichtingen pleegt de aannemer overleg met de vervoerders en voorziet in de beschermde zone de bijkomende maatregelen die moeten genomen worden ten einde de veiligheid en de goede instandhouding van de vervoerinstallaties te verzekeren.
De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-c218bbbc97c7ee129e09cb22 (context by lk-09c76cb5-897d-4e43-b1ba-32f89facfa42)

```text
Art. 5.[1 Behoudens bij de in artikel 5/1 bedoelde herstellingswerken die spoed eisen, kan tot de uitvoering van de werken in een beschermde zone niet worden overgegaan dan nadat de aannemer in antwoord op zijn, in de artikelen 3, derde lid, en 4, derde lid, bedoelde, kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals bepaald in de artikelen 3, derde lid, en 4, derde lid, ontvangen heeft.
Onverminderd de verplichtingen van de vervoerder zoals bepaald in de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen, mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen.
De vervoerder kan beslissen af te wijken van het tweede lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven. In voorkomend geval wordt de keuze van afwijking in het document van vaststelling bedoeld in het vierde lid opgenomen.
De betrokken vervoerder(s) maakt/maken ter plaatse een document van vaststelling op waarin de veiligheids- en instandhoudingsmaatregelen, en de vaststellingen worden opgenomen. Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken. Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer.
De aannemer is verantwoordelijk voor het instandhouden van de markering van het tracé van de vervoerinstallaties op de werf zoals zij werd vastgelegd in het document van vaststelling bedoeld in het vierde lid.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### road-works-signalling-ministerial-decree-1999 p-531bee79f0e545f0f4cac297 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
b) Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst in het verlengde van het hek, ten einde gans het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
d) Indien de inplanting van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "UITGEZONDERD PLAATSELIJK VERKEER", van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven het verkeersbord geplaatst.
e) De inrichting bedoeld onder a) mag worden vervangen door of aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.1.3° Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
3.1.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
3.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan beïnvloeden.
3.2.1° Signalisatie op afstand :
a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf de inrichting geplaatst op de plaats waar het werk begint; zij mogen aangepast worden aan de plaatsgesteldheid.
b) Het verkeersbord A31 wordt geplaatst op 300 m en aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt geplaatst op 150 m. Een verkeersbord C43 dat de snelheid tot 50 km/h beperkt, mag onder het gevaarsbord aangebracht worden indien tenminste de plaatsgesteldheid niet voordien reeds een lagere snelheid vereiste.
Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval worden de verkeersborden A31, of een beter aangepast gevaarsbord, en C43 opgenomen in de inrichting.
3.2.2° Signalisatie ter plaatse aan het begin van het werk :
```

### road-works-signalling-ministerial-decree-1999 p-f700156632f75ea2e42c9cdd (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven de inrichting; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal lichten mag niet kleiner zijn dan drie.
Deze inrichting mag worden vervangen door of aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.2.3° Zijdelingse signalisatie :
a) De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van :
- ten minste 1,50 m wanneer slechts één van de categorieën van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
3.2.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
```

### road-works-signalling-ministerial-decree-1999 p-b9f54714fe083f514e858f07 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Art. 4. Werken van 3e categorie.
4.1. Werken die het verkeer sterk hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat ten minste een rijstrook of de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan.
4.1.1° Signalisatie op afstand :
a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de inrichting aangebracht op de plaats waar het werk begint.
Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dat geval wordt dit verkeersbord aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
b) Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43 dat de snelheid beperkt tot 30 km/h, geplaatst worden.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval worden de verkeersborden A31 en C43 opgenomen in de inrichting.
4.1.2° Signalisatie ter plaatse aan het begin van het werk :
a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, wordt geplaatst boven het hek; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1 m. Het aantal lichten mag niet kleiner zijn dan drie.
b) Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst in het verlengde van het hek, ten einde gans het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
d) Indien de opstelling van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "UITGEZONDERD PLAATSELIJK VERKEER" van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven het verkeersbord geplaatst.
e) De inrichting bedoeld onder a) mag vervangen worden door of aangevuld met de inrichting van type I van bijlage 3 bij dit besluit waarop het verkeersbord D1 is aangebracht.
4.1.3° Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
```

### road-works-signalling-ministerial-decree-1999 p-09163eaf5d12d26e7e46c833 (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
4.1.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het einde van het werk, of voorbij het laatste afbakeningsmiddel.
b) Op ten hoogste 50 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
4.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan beïnvloeden.
4.2.1° Signalisatie op afstand :
a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de inrichting, aangebracht op de plaats waar het werk begint.
Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dit geval wordt dit verkeersbord aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
b) Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43 dat de snelheid beperkt tot 30 km/h geplaatst worden.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval, worden de verkeersborden A31 en C43 opgenomen in de inrichting.
4.2.2° Signalisatie ter plaatse aan het begin van het werk :
Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven de inrichting; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal lichten mag niet kleiner zijn dan drie.
Deze inrichting mag vervangen worden door of aangevuld met een inrichting van type I van bijlage 3 bij dit besluit waarop het verkeersbord D1 is aangebracht.
4.2.3° Zijdelingse signalisatie :
a) De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
```

### road-works-signalling-ministerial-decree-1999 p-395ec86b3b08b527bf0b65e8 (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt om het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt een gang aangebracht langsheen het volledige werk van :
- ten minste 1,50 m wanneer slechts één van de categorieën van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht, overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
4.2.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
```

### road-works-signalling-ministerial-decree-1999 p-60f4bf01e0b014bb43515700 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Art. 5. Werken van 4e categorie.
5.1. De ligging van het werk noodzaakt de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen om het trottoir of fietspad te verlaten, zonder op de rijbaan te komen.
5.1.1° signalisatie op afstand :
een verkeersbord A31 aangevuld met een onderbord van type I van bijlage 1 bij dit besluit, wordt geplaatst op 50 m vóór het begin van het werk.
5.1.2° signalisatie ter plaatse aan het begin van het werk :
een inrichting van bijlage 4 bij dit besluit moet aan het begin van het werk geplaatst worden. Er moet ten minste één oranjegeel knipperlicht op de inrichting geplaatst worden.
5.1.3° zijdelingse signalisatie :
a) Langsheen het werk wordt een gang aangebracht van :
- ten minste 1,50 m wanneer slechts één van de categorieën van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
b) De zijdelingse afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt, wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit en op gepaste manier verlicht.
Wanneer verkeerskegels worden gebruikt, hebben zij een minimale hoogte van 0,40 m.
c) Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht.
Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Zij worden ten hoogste op 5 m van elkaar geplaatst.
Zij hebben een minimale hoogte van 0,40 m.
d) De zijdelingse signalisatie wordt op gepaste manier verlicht met witte of gele lampen.
5.1.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
```

### ghent-infrastructure-works-regulation-2021 p-111b3a0fdf9df016201d9485 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
De signalisatie aanvraag mag parallel ingediend worden met de vraag* voor het werk. Voor
signalisatieaanvragen waarvoor de urgentie wordt vermeld in de vraag*, houdt de Stad Gent de
beoordelingsperiode zo kort mogelijk.
De aanvraag vermeldt o.a. ook:
• De naam van de opdrachtgever
• Het dossiernummer van de opdrachtgever
• de naam van de verantwoordelijke voor de aangebrachte signalisatie; een telefoonnummer dat
24 uur op 24 en 7 dagen op 7 bereikbaar is
• De aannemer en zijn/haar werfleider en hun coördinaten (naam, adres, telefoonnummer en/of
GSM nummer).
• de werfzone op plan met aanduiding van de laad- en loszones (in het geval van werken van
categorie 1 en 2 en specifieke werken)
• de aanduiding van de stapelruimte op plan (in het geval van werken van categorie 1 en 2 en
specifieke werken)
• voorstel van afspraken met de relevante diensten als de huisvuilophaling, het openbaar vervoer
of de noodhulp niet meer kan verzekerd worden door de omvang of door de aard van de werken
• hoe de signalisatie rekening houdt met het STOP-beginsel (art. 4, al. 2, 1° Mobiliteitsdecreet) en
voldoende duidelijk is voor de zwakke weggebruikers
• omleidingssignalisatie indien van toepassing. De aanvraag doet hiervoor een voorstel.
• Voorstel van startdatum en duur van de werken
```

### ghent-infrastructure-works-regulation-2021 p-e0ec7cd47883800fdc3d6590 (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
In de signalisatievergunning voor werken kan de Stad Gent onder meer opnemen:
• specifieke 'minder hinder' voorwaarden en voorwaarden inzake toegankelijkheid, voor zover
gemotiveerd door specifieke omstandigheden,
• Een tijdsvenster voor de uitvoering van werken. Dit tijdsvenster en het tijdsvenster in het
antwoord*** op de vraag* (van zodra gekend) worden op elkaar afgestemd.
• Bijzondere voorwaarden voor de uitvoering van de werken.
De werken mogen pas starten nadat de nodige signalisatie is aangebracht volgens een goedgekeurd
signalisatieplan en nadat andere vereiste goedkeuringen (antwoord*** op vraag* voor werken
(art.17), …) en meldingen zijn gebeurd.
De signalisatievergunningverlener (of de contactpersoon van de Stad Gent na overleg met de
vergunningverlener) kan bijkomende richtlijnen geven omwille van de veiligheid of mobiliteit. Zij
bezorgt deze schriftelijk aan de aannemer (en in voorkomend geval aan de vergunningverlener) en
de aannemer past de signalisatie onmiddellijk aan.
Tijdens de duur van de werken zorgt het nutsbedrijf / de opdrachtgever ervoor dat het aanspreekpunt
werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het
werk vermeld wordt in het geel op een bord met zwarte achtergrond (M.B. 07.05.1999 betreffende
het signaleren van werken en verkeersbelemmeringen op de openbare weg).
Als deze signalisatie ontbreekt of niet conform de signalisatievergunning of bijkomende richtlijnen
werd aangebracht, dan meldt de Stad Gent of de politie dit aan de verantwoordelijke voor de
Reglement over infrastructuur- en nutswerken in Gent - pag 23 van 56
```

### ghent-infrastructure-works-regulation-2021 p-28039aa2de438ee5a6885df8 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
signalisatie. Deze plaats of corrigeert de signalisatie zo spoedig mogelijk, en uiterlijk binnen 1 u (zoals
bepaald in het SB 250) als de veiligheid in het gedrang is, of binnen 24 u in andere gevallen na de
melding door de Stad Gent of de politie. Als dit na 1 uur, respectievelijk 24 uur niet in orde werd
gebracht, dan kan de Stad Gent of de politie de ontbrekende signalisatie ambtshalve
plaatsen/verwijderen (eventueel door een gespecialiseerd bedrijf). Bij acute veiligheidsproblemen
kan de Stad Gent ook onmiddellijk ambtshalve optreden.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (foto’s) als bewijs
en kan ze de kosten (inclusief administratieve en personeelskosten) verhalen op het nutsbedrijf of de
opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Artikel 69. Inwerkingtreding en overgangsbepalingen
Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating
voor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en
schepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen
vaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de
uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest
(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)
De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit
reglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De
Stad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds
in uitvoering of concreet gepland zijn.
Tweejaarlijks wordt de werking van dit reglement geëvalueerd.
(einde reglement)
Reglement over infrastructuur- en nutswerken in Gent - pag 52 van 56
Reglement over infrastructuur- en nutswerken in Gent - pag 53 van 56
Bijlage
Overzicht van bijkomende bepalingen per artikel
Afdeling 1: Algemene bepalingen
1. Voorwerp van de code Interpretatieve nota
2. Doel van de code Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
3. Wettelijk en statutair kader Interpretatieve nota
4. Naleving van de code Aanvullende bepaling
5. Sperperiode Aanvullende bepaling
6. Installaties Aanvullende bepaling
7. Overdracht Interpretatieve nota
8. Contactpersoon van de Stad Gent Interpretatieve nota
9. Toezichter en/of contactpersoon van de opdrachtgever Interpretatieve nota
Afdeling 2: Planning, coördinatie en studie van de werken Interpretatieve nota
10. Meerjarenplanning Deels afwijkende bepaling
11. Jaarplanning van werken met het (nuts)bedrijf als opdrachtgever
12. Jaarplanning van werken met de Stad Gent als opdrachtgever
13. Coördinatie en studie van een werk
14. Coördinatie en studie van een louter nutswerk
15. Coördinatie en studie van een werk andere dan loutere nutswerken met de Stad Interpretatieve nota
Gent als opdrachtgever (bouwheer) Deels afwijkende bepaling
16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan
de Stad Gent als (mede)opdrachtgever
Afdeling 3: Vraag* voor werken, algemene toelating voor werken en melding van
werken
Interpretatieve nota
```

### road-works-signalling-ministerial-decree-1999 p-453252e6a5562c611f3f53e4 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer, afgegeven voor de datum van de inwerkingtreding van dit besluit, mag de signalisatie voor de werken geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart 1977 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg, met uitzondering voor de werken van de 1ste categorie.
HOOFDSTUK V. - Inwerkingtreding.
```

### road-works-signalling-ministerial-decree-1999 p-a5189d61b69a91c56a96fb0a (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad.
BIJLAGEN.
Art. N1. Bijlage 1. Onderborden.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17823).
Art. N2. Bijlage 2. Bakens voor de signalisatie op afstand, voor de zijdelingse signalisatie en op de fysische afscheiding.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17824-17827).
Art. N3. Bijlage 3. Boorden voor de signalisatie op afstand.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17828-17829).
Art. N4. Bijlage 4. Hekken voor signalisatie van werf.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17830).
```

### road-works-signalling-ministerial-decree-1999 p-d0d4966b031a62883b1dc4cb (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Handtekening
Brussel, 7 mei 1999.
De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE
De Staatssecretaris voor Veiligheid,
J. PEETERS
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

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
Dossiernummer : 1999050748
Naar boven
Naar boven
```

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Titel
1999014134
7 MEI 1999. - Ministerieel besluit betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg (NOTA : opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 11-02-2021)
Bron: Verkeerswezen
Publicatie: 21 mei 1999
Nummer: 1999014134
bladzijde: 17808
Dossiernummer: 1999-05-07/48
Inwerkingtreding : 1 juli 1999
Deze tekst wijzigt de volgende tekst:
1977032512
1 gearchiveerde versie
1 uitvoeringbesluit
```

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-5f1676d3-256b-46be-a49b-90427d0fef67)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### vcro-codex p-746cd607c17cbc81827eb641 (cited by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c, lk-d693286c-20be-4ac9-8075-12d1a990b289)

```text
§ 1. De Vlaamse Regering bepaalt de gevallen waarin de vergunningsplicht voor stedenbouwkundige handelingen vervangen wordt door een verplichte melding van de handelingen. De meldingsplicht kan alleen ingevoerd worden voor vergunningsplichtige stedenbouwkundige handelingen met een tijdelijk karakter.
De meldingsplicht, vermeld in het eerste lid, kan nooit worden ingevoerd voor handelingen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied.
```

### vcro-codex p-11d49a63d4fdb15149236381 (cited by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c, lk-d693286c-20be-4ac9-8075-12d1a990b289)

```text
§ 2. Een meldingsakte wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening. Een meldingsakte wordt ook gelijkgesteld met een voorafgaande toelating om te bouwen wat betreft de toepassing van artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, tenzij de meldingsakte alleen betrekking heeft op handelingen die niet gebouwd worden.
```

### vcro-codex p-60d43bc6973bd5f55f1a3a30 (context by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
§ 3. Regulariserende meldingen kunnen worden verricht onverminderd de strafbaarstelling van inbreuken op de meldingsplicht.
```

### flemish-permit-decree-2014 p-43343d23affdb9b797fbb430 (cited by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c, lk-d693286c-20be-4ac9-8075-12d1a990b289)

```text
Artikel 4.2.2 van dezelfde codex wordt vervangen door wat volgt:
"Art. 4.2.2. § 1. De Vlaamse Regering bepaalt de gevallen waarin de vergunningsplicht voor stedenbouwkundige handelingen vervangen wordt door een verplichte melding van de handelingen. De meldingsplicht betreft gevallen waarin de beoordelingsruimte van het bestuur minimaal is vanwege het eenvoudige en gangbare karakter van de handelingen in kwestie, of de onderworpenheid van de handelingen aan nauwkeurige stedenbouwkundige voorschriften, verkavelingsvoorschriften of integrale ruimtelijke voorwaarden als vermeld in artikel 4.3.1, § 2, tweede lid.
De Vlaamse Regering kan de werken die vrijgesteld zijn van de vergunningsplicht, vermeld in artikel 4.2.1, 5°, c), ook aan de meldingsplicht onderwerpen.
De meldingsplichten, vermeld in het eerste en het tweede lid, kunnen nooit worden ingevoerd voor handelingen die in een ruimtelijk kwetsbaar gebied liggen.
```

### flemish-permit-decree-2014 p-466b5661d4f240a22e99577d (cited by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c, lk-d693286c-20be-4ac9-8075-12d1a990b289)

```text
§ 2. Een melding wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening. Een melding wordt ook gelijkgesteld met een voorafgaande toelating om te bouwen wat betreft de toepassing van artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, tenzij de melding alleen betrekking heeft op handelingen die niet gebouwd worden.".
```

### flemish-permit-decree-2014 p-4e624530517ca42e65285ee2 (context by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
In artikel 4.2.3 van dezelfde codex worden de woorden "stedenbouwkundige vergunning" vervangen door de woorden "omgevingsvergunning voor stedenbouwkundige handelingen".
```

### vcro-codex p-c803303b139b81db17c3a525 (context by lk-d693286c-20be-4ac9-8075-12d1a990b289)

```text
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen;
12° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden. Het aanbrengen van isolatie aan de buitenzijde van een woning tot een maximum van 26 centimeter wordt beschouwd als aanpassingswerken binnen het bestaande bouwvolume;
13° ...;
14° verkavelen : een grond vrijwillig verdelen in twee of meer kavels om ten minste één van deze kavels te verkopen of te verhuren voor méér dan negen jaar, om er een recht van erfpacht of opstal op te vestigen, of om één van deze overdrachtsvormen aan te bieden, zelfs onder opschortende voorwaarde, zulks met het oog op woningbouw of de oprichting van constructies;
15° verkrot : niet voldoend aan de elementaire eisen van stabiliteit;
16° woning : een goed, vermeld in artikel 1.3, § 1, eerste lid, 66°, van de Vlaamse Codex Wonen van 2021;
17° zonevreemde constructie : hetzij een constructie die niet beantwoordt aan de voor het perceel geldende bestemmingsvoorschriften en die niet gelegen is binnen een minder dan vijftien jaar oude niet-vervallen verkaveling, hetzij een constructie die gelegen is in een reservatiestrook en die niet behoort tot de nutswerken waarvoor de reservatiestrook is afgebakend;
18° zorgwonen: een vorm van wonen waarbij voldaan is aan alle hiernavolgende voorwaarden:
a) in of bij een bestaande hoofdzakelijk vergunde woning wordt één ondergeschikte wooneenheid gecreëerd;
b) de ondergeschikte wooneenheid, vermeld in punt a), wordt gecreëerd met het oog op:
1) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon 65 jaar of ouder is;
2) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon die zorgbehoevend is. Een zorgbehoevende persoon is een persoon met een handicap, een persoon die in aanmerking komt voor een zorgbudget voor zwaar zorgbehoevenden, een zorgbudget voor ouderen met een zorgnood of een basisondersteuningsbudget als vermeld in artikel 4, eerste lid, 1°, 2° en 3°, van het decreet van 18 mei 2018 houdende de Vlaamse sociale bescherming, of een persoon die behoefte heeft aan ondersteuning om zich in zijn thuismilieu te kunnen handhaven. De kinderen ten laste van de zorgbehoevende persoon worden niet meegerekend bij het bepalen van het maximum van twee personen;
3) de huisvesting van de zorgverlener als de personen, vermeld in punt 1) of 2), gehuisvest blijven in de hoofdwooneenheid;
c) de eigendom, of ten minste de blote eigendom, op enerzijds de hoofdwooneenheid en anderzijds de ondergeschikte wooneenheid, vermeld in punt a), of de grond waarop die ondergeschikte wooneenheid tijdelijk wordt geplaatst, berust bij dezelfde titularis of titularissen.
```

### flemish-permit-decree-2014 p-978da8333f818b219fc75942 (context by lk-d693286c-20be-4ac9-8075-12d1a990b289)

```text
In artikel 4.2.1 van dezelfde codex worden de woorden "voorafgaande stedenbouwkundige vergunning" vervangen door de woorden "voorafgaande omgevingsvergunning voor stedenbouwkundige handelingen".
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7239f1abcd0bd6ab4f3e6465 (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-b0e6473c-ba38-450b-994f-31847bf3324e)

```text
provenant des travaux de curage d’un
cours d’eau.
U Utilisation d’un Utiliser habituellement un terrain pour le
terrain pour placement d’une ou plusieurs installations
dépôts et mobiles au sens de l’article D.IV.4, alinéa 1er,
installations 15°, b en vue de réaliser une « aire d’accueil à la
mobiles ferme » au sens de l’article 252/1.D du Code
wallon du Tourisme, en ce compris l’installation
ou la transformation des impétrants nécessaires
1 x x
à la viabilisation du terrain, pour autant qu’elle
soit conforme aux prescriptions décrétales et
règlementaires du plan de secteur.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
Utiliser habituellement un terrain pour :
a) le dépôt d’un ou plusieurs véhicules
usagés, de mitrailles, de matériaux ou de
déchets ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-8b00f5507d8df4d335200e61 (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-b0e6473c-ba38-450b-994f-31847bf3324e)

```text
le placement d’une ou plusieurs installations
mobiles, telles que roulottes, caravanes,
2 véhicules désaffectés et tentes, à l’exception x x
des installations mobiles autorisées par une
autorisation visée par le Code wallon du
tourisme, le décret du 4 mars 1991 relatif aux
conditions d’exploitation des terrains de
caravanage ou le décret de la Communauté
germanophone du 9 mai 1994.
V Structure Le placement d’un ou plusieurs abris mobiles au
destinée à 1 sens de l’article 1er D, 2° du Code wallon du x x
l’hébergement tourisme, aux conditions cumulatives suivantes :
91
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-3e9e2de9493bbbb6a50c8851 (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57)

```text
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
touristique et de a) l’abri mobile a une superficie maximale
loisirs de 50,00 m2 ;
b) son placement ou sa construction ne
nécessite pas de modification sensible du
relief du sol ;
c) il est situé :
- dans un camping touristique ou dans
un camping à la ferme autorisé en
vertu du Code wallon du Tourisme ;
- dans un terrain de caravanage
autorisé en vertu du décret du 4
mars 1991 relatif aux conditions
d’exploitation des terrains de
caravanage ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-98a541db009ed06cb06cfe7a (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57)

```text
- dans un camping autorisé en vertu
du décret du Conseil de la
Communauté germanophone du 9
mai 1994 sur le camping et les
terrains de camping.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
La construction d’une terrasse avec ou sans
balustrades qui respecte les conditions de
l’article 249 AGW, alinéa 1er, 3° et alinéa 2 du
Code wallon du Tourisme dans un camping
touristique.
Situation :
2 x x
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
Implantation : au niveau du sol.
Condition : la création ne requiert pas de
modification sensible du relief du sol au sens de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-96b304cae3af762884f18318 (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57)

```text
l’article R.IV.4-3.
La construction de cabanes en bois ou le
3 placement de tentes, tipis, yourtes et bulles en x x
zone forestière.
L’enlèvement ou la démolition des
hébergements touristiques ou de loisirs, de
4 terrasses visés aux points 1 à 3 pour autant que x x
les déchets provenant de la démolition ou de
l’enlèvement soient évacués.
92
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Vu l’avis 77.420/4 du Conseil d’État, donné le 19 février 2025, en application de l’article 84, § 1er, alinéa 1er, 2°, des
lois sur le Conseil d’État, coordonnées le 12 janvier 1973 ;
Considérant le règlement (UE) 2022/2577 du Conseil du 22 décembre 2022 établissant un cadre en vue d’accélérer
le déploiement des énergies renouvelables ;
Considérant la directive (UE) 2023/2413 du Parlement européen et du Conseil du 18 octobre 2033 modifiant la
directive (UE) 2018/2001, le règlement (UE) 2018/1999 et la directive 98/70/CE en ce qui concerne la promotion de
l’énergie produite à partir de sources renouvelables, et abrogeant la directive (UE) 2015/652 du Conseil ;
Considérant le décret du 29 avril 2024 relatif à l’accélération du déploiement des énergies renouvelables ;
Considérant l’arrêté du Gouvernement wallon du 15 février 2024 remplaçant la partie règlementaire du Code
wallon du Patrimoine et portant des dispositions diverses ;
Considérant l’arrêté du Gouvernement wallon du 23 juillet 2024 reportant l’entrée en vigueur des articles 43 et 45,
2°, ainsi que de certaines annexes de l’arrêté du Gouvernement wallon du 25 avril 2024 modifiant le Code du
développement territorial, partie règlementaire et abrogeant diverses dispositions en la matière ;
Considérant l’avis du Groupe transversal Inondation, donné le 28 novembre 2024 ;
Sur la proposition du Ministre du Territoire ;
Après délibération,
Arrête :
```

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu
par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :
« Art. R.IV.1-1. Actes, travaux et installations exonérés du permis d’urbanisme, d’impact limité ou qui ne requièrent
pas le concours obligatoire d’un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d’urbanisme ;
2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l’intervention obligatoire d’un architecte.
Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :
1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe et
qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe d’un
bien repris pastillé à l’inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit
patrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :
1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;
2° de l’avis préalable obligatoire du fonctionnaire délégué visé
```

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (context by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation
des sols ou au guide régional d’urbanisme ;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45481
3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l’application du décret du 28 novembre 2013 relatif
à la performance énergétique des bâtiments et de ses arrêtés d’exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes
et à l’intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d’une antenne ou
d’un site d’antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de
transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution
et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques
nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des
armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de
télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l’extérieur des murs,
de l’installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des
oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l’ensemble des parois du volume protégé qui est constitué de tous les espaces d’un bâtiment qui est
```

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e, lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Art. 8. Le Ministre qui a l’aménagement du territoire dans ses attributions est chargé de l’exécution du présent
arrêté.
Namur, le 10 avril 2025.
Pour le Gouvernement :
Le Ministre-Président et Ministre du Budget, des Finances, de la Recherche et du Bien-être animal,
A. DOLIMONT
Le Ministre du Territoire, des Infrastructures, de la Mobilité et des Pouvoirs locaux,
F. DESQUESNES
VERTALING
WAALSE OVERHEIDSDIENST
[C − 2025/003388]
10 APRIL 2025. — Besluit van de Waalse Regering ter vervanging van artikel R.IV.1-1 van hetWaalse Wetboek
van Ruimtelijke Ontwikkeling - Reglementair deel
De Waalse Regering,
Gelet op het Wetboek van Ruimtelijke Ontwikkeling, artikel D.IV.1, laatst gewijzigd bij het decreet van
13 december 2023;
Gelet op het Waalse Wetboek van Ruimtelijke Ontwikkeling (Reglementair deel);
Gelet op het rapport van 20 september 2024, opgemaakt overeenkomstig artikel 3, 2°, van het decreet van
11 april 2014 houdende uitvoering van de resoluties van de Vrouwenconferentie van de Verenigde Naties die
in september 1995 in Peking heeft plaatsgehad en tot integratie van de genderdimensie in het geheel van de
```

### gazette-2025-04-29-codt-r-iv-1-1 p-c2298017ea6abf5f29bb7946 (context by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e)

```text
Art. 6. In artikel 152 van hetzelfde besluit van 25 april 2024, zoals gewijzigd bij het besluit van de Waalse Regering
van 23 juli 2024, worden de volgende wijzigingen aangebracht:
1° in het tweede lid, worden de woorden ″43, 1° tot 26°, a), 45, 2°″ opgeheven;
2° in het tweede lid, wordt de zin ″Het laatste lid van artikel 43, waarbij een rubriek ″Z/1″, ″Handelszaken″ wordt
ingevoegd, treedt in werking op 1 augustus 2024.″ opgeheven.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-e0ab354a5fdcc528aa76cd8e (cited by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e)

```text
Art. 7. Dit besluit treedt in werking op 1 mei 2025.
In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-aab43ae710ad9822d18b9a88 (context by lk-8245fe24-57d3-4bf0-9dab-4e5dba0febb1, lk-8454870b-254f-41ab-8f90-5be478232d57, lk-b0e6473c-ba38-450b-994f-31847bf3324e)

```text
Art. 8. De Minister van Ruimtelijke Ordening is belast met de uitvoering van dit besluit.
Namen, 10 april 2025.
Voor de Regering:
De Minister-President en Minister van Begroting, Financiën, Onderzoek en Dierenwelzijn,
A. DOLIMONT
De Minister van Ruimtelijk Beleid, Infrastructuren, Mobiliteit en Plaatselijke Besturen,
F. DESQUESNES
AUTRES ARRETES — ANDERE BESLUITEN
SERVICE PUBLIC FEDERAL MOBILITE ET TRANSPORTS FEDERALE OVERHEIDSDIENST MOBILITEIT EN VERVOER
[C − 2025/003011] [C − 2025/003011]
8 AVRIL 2025. — Arrêté ministériel relatif à l’agrément d’un centre 8 APRIL 2025. — Ministerieel besluit betreffende de erkenning
d’examens pratiques dans le cadre de la navigation de plaisance van een praktijktestcentrum in het kader van de pleziervaart
La Ministre de la mer du Nord et Le Ministre de la Mobilite, De Minister van Noordzee en de Minister van Mobiliteit,
Vu le Code belge de la Navigation, l’article 5.2.2.6 ; Gelet op het Belgisch Scheepvaartwetboek, artikel 5.2.2.6;
Vu l’arrêté royal du 28 juin 2019 relatif à la navigation de plaisance, Gelet op het koninklijk besluit van 28 juni 2019 betreffende de
l’article 4.17 ; pleziervaart, artikel 4.17;
Considérant que le demandeur remplit toutes les conditions prévues Overwegende dat de aanvrager voldoet aan alle voorwaarden
aux articles 4.17 à 4.19 de l’arrêté royal du 28 juin 2019 relatif à la bepaald in de artikelen 4.17 tot en met 4.19 van het koninklijk besluit
navigation de plaisance, van 28 juni 2019 betreffende de pleziervaart,
Arrêtent : Besluiten:
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-00a06159517ec6b08d0fb67b (context by lk-8454870b-254f-41ab-8f90-5be478232d57)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
Actes et travaux Pour autant qu'il n'y ait pas d'élargissement de
sur le domaine l'assiette des voiries, le renouvellement des
public de la fondations et du revêtement des voiries,
voirie, des voies bermes, bordures, trottoirs, îlots et places
ferrées et des 1 publiques, à l'exception des changements de x x
cours d’eau revêtements constitués de pierres naturelles et,
pour les places publiques, pour autant que les
actes et travaux n’augmentent pas la superficie
des revêtements en matériau imperméable.
La pose, le renouvellement, le déplacement ou
l'enlèvement des éléments accessoires tels que
2 les radars, parapets, les glissières et bordures de x x
sécurité, à l'exception des murs de soutènement
et des écrans anti-bruits.
L'installation, le déplacement, la transformation
ou l'extension des réseaux de fluides, d’une
pression inférieure ou égale à 20 bars pour le
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-af2e06d7753d513165101bb0 (context by lk-b0e6473c-ba38-450b-994f-31847bf3324e)

```text
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
d’une construction ou d’une installation dûment
autorisée.
Pour la mise en œuvre d’un programme
d’action sur les rivières par une approche
intégrée et sectorisée visé à l’article D. 33/3 du
Livre II du Code de l’environnement,
constituant le Code de l’eau, qui concerne :
3 x x
a) les travaux de remblais ou de déblais
n’excédant pas 50 centimètres ;
b) le dépôt et l’étalement des produits
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-65b4ac53be4e0e79f8f90ba6 (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
pour l’épuration des eaux ;
11° unité fonctionnelle : un ensemble d’éléments qui sont situés à proximité l’un de l’autre et
qui, pris séparément peuvent avoir des fonctions différentes mais qui, conjointement,
contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d’un volume isolé, situé sur la même propriété que le
bâtiment principal et qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu’une véranda et
qui forme une unité fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé
au volume principal par un élément avec toiture. » ;
14° point d'accès sans fil à portée limitée : un équipement d'accès sans fil au réseau à faible
puissance, de taille réduite et de portée limitée, comprenant différents éléments tels
qu'une unité de traitement du signal, une unité de radiofréquence, un système d'antenne,
des connections câblées et un boitier, et utilisant le spectre radioélectrique sous licence
ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence
et en exemption de licence, qui peut être utilisé comme une partie d'un réseau de
communications électroniques public, qui peut être équipé d'une ou plusieurs antennes
à faible impact visuel, et qui permet l'accès sans fil des utilisateurs aux réseaux de
communications électroniques quelle que soit la topologie de réseau sous-jacente, qu'il
s'agisse d'un réseau mobile ou fixe ;
15° zone d’actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-882ec6125af9a2c4395546ad (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
et travaux ou implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout
ou en partie dans une zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa
élevé par ruissellement concentré identifié dans la cartographie de l’aléa d’inondation
adoptée par l’autorité de bassin en application de l’article D.53-2 du livre II du Code de
l’environnement ;
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non
motorisé au sens du 2.15.2, 1°, et les cycles motorisés au sens de l’article 2.15.3 du Code
de la route.
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-577bbbcbbeeae35e35dc8b44 (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
installations
A Modification de Le placement des matériaux de parements
l’enveloppe d’un d’élévation ou de couvertures de toiture
bâtiment formant l’enveloppe du bâtiment ou le
1 x x
(isolation, remplacement de ceux-ci par d’autres matériaux
élévations, en vue d’atteindre les normes énergétiques en
toiture, baies) vigueur aux conditions suivantes :
64
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-8cc66a675f0624f5c307b6b2 (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
L'installation d’une pompe à chaleur, inférieure
à 50 MW, en ce compris la pompe à chaleur
géothermique qui atteint une profondeur
maximale de 500 mètres.
6 Situation : x x
a) en zone d’activité économique
b) les actes et travaux ne sont pas situés
dans une zone soumise à un aléa élevé
d’inondation.
Le placement de mâts de mesure temporaires en
vue de l’installation d’éoliennes
7 x x
Situation : en dehors de la zone naturelle.
Durée : maximum 2 ans
La suppression ou l’enlèvement des éléments
8 x x
visés aux points 1 à 7 pour autant que les
82
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-0b509f84ab2e4c5e84d2b78f (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
déchets provenant de la suppression ou de
l’enlèvement soient évacués.
M Clôtures, murs de La pose de clôtures de 2,00 m de hauteur
clôtures, murs de maximum constituées soit
soutènement qui a) de piquets reliés entre eux par des fils ou
délimitent la treillis avec, éventuellement, à la base,
propriété. une plaque de béton ou un muret de 1,00
m de hauteur maximum ;
b) de piquets reliés entre eux par une ou
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-251a285329ed9de229b2232d (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
deux traverses horizontales
c) de palissades en bois de 1,00 m de
1 x x
hauteur maximum ;
d) de gabions d’une épaisseur maximale de
20 cm et de 1,00 m de hauteur maximum.
La pose de portiques, portillons ou portails
d'une hauteur maximale de 2,00 m permettant
une large vue sur la propriété.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
La pose de clôtures de 2,00 m de hauteur
maximum non visibles depuis la voirie ou à
l’arrière d’un bâtiment.
2 x x
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
La pose de clôtures, de portiques, portails ou de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7dcd1189d9f424f8722d6ff1 (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
portillons qui ne remplissent pas les conditions
3 x x
visées aux points 1 à 2 ou qui ne sont pas visés
au point 1 et 2.
La construction ou la transformation de murs
4 de soutènement de moins de 0,70 m de haut, x x
en ce compris en gabions.
La construction ou la transformation de murs de
soutènement de plus de 0,70 m de haut ou de
5 x x
murs de clôture aux abords d’une construction
ou d’une installation dûment autorisée.
A l’exception de la démolition des murs
entourant un cimetière, la démolition ou
6 l’enlèvement des éléments visés aux points 1 à 3 x x
pour autant que les déchets provenant de la
démolition ou de l’enlèvement soient évacués.
83
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9763077a2ee40f69e781cbea (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
A l’exception de la démolition des murs
entourant un cimetière, la démolition ou
l’enlèvement des éléments visés aux points 4 et
5 pour autant que les déchets provenant de la
7 x x
démolition ou de l’enlèvement soient évacués.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-c75efd77d34f46efa3a80ff5 (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
formant une unité fonctionnelle avec cette
construction.
Hauteur maximale : 3,50 m.
La création de chemins en matériaux
perméables, aux abords d’une ou plusieurs
3 constructions existantes, au niveau du sol et qui x x
ne requiert pas de modification sensible du relief
du sol au sens de l’article R.IV.4-3.
La création de terrasses aux abords d’une ou
plusieurs constructions existantes.
Situation : Les actes et travaux ne sont pas situés
dans une zone soumise à un aléa élevé
d’inondation.
4 x x
Implantation : au niveau du sol.
Condition : la création ne requiert pas de
modification sensible du relief du sol au sens de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-f161cd4f90465a0af494154b (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
l’article R.IV.4-3.
Le placement de serres de jardin qui totalisent
une superficie maximale de 20 m2.
5 Situation : x x
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
S’ils sont visibles depuis le domaine public, pour
autant qu’ils ne délimitent pas la propriété :
a) la pose de clôture constituées soit
i) de piquets reliés entre eux par des
fils ou treillis avec, éventuellement, à
la base, une plaque de béton ou un
muret de 1,00 m de hauteur
maximum ;
ii) de piquets reliés entre eux par une
6 ou deux traverses horizontales ; x x
iii) de palissades en bois de 1,00 m de
hauteur maximum ;
iv) de gabions d’une épaisseur
maximale de 20 cm et de 1,00 m de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-d4aa362bf87ff009328f9e1a (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
hauteur maximum ;
b) la pose de portique, portail, portillon
d’une hauteur maximale de 2,00 m ;
c) la construction et la transformation de
murs de soutènement, en ce compris en
78
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
gabions, d’une hauteur maximale de 1.00
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-bf64d14a40e46cd671ba0743 (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
m;
d) la construction et la transformation de
murs d’une hauteur maximale de 1,00 m.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
S’ils ne sont pas visibles depuis le domaine
public, pour autant qu’ils ne délimitent pas la
propriété :
a) la pose de clôture constituées soit
i) de piquets reliés entre eux par des
fils ou treillis avec, éventuellement, à
la base, une plaque de béton ou un
muret de 1,00 m de hauteur
maximum ;
ii) de piquets reliés entre eux par une
ou deux traverses horizontales ;
iii) de palissades en bois ;
iv) de gabions d’une épaisseur
7 x x
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-a494a623a26bdbb426286b03 (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4)

```text
maximale de 20 cm;
b) la pose de portique, portail, portillon
d’une hauteur maximale de 2,00 m ;
c) la construction et la transformation de
murs de soutènement, en ce compris en
gabions, d’une hauteur maximale de 1.00
m;
d) la construction et la transformation de
murs d’une hauteur maximale de 2,00 m.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
Les aménagements, accessoires, mobiliers de
jardins, non visés aux points 1 à 7 ou qui ne
8 x x
remplissent pas les conditions visées aux points
1 à 7.
La démolition, suppression ou l’enlèvement des
éléments visés aux points 1 à 8 pour autant que
9 x x
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-a5e9e5d152c748c5c84b6f1c (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
les déchets provenant de la démolition, de la
suppression ou de l’enlèvement soient évacués.
79
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
K Habitations 1 Le placement d’habitations légères
x
légères au sens préfabriquées ou en kit.
du Code wallon Le placement d’habitations légères non visées
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-779beb3e49d0bec86bfec4ae (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Descriptions/caractéristiques
installations
a) les matériaux présentent le même aspect
extérieur ;
b) l'accroissement d'épaisseur n'excède pas
0,30 m ;
c) lorsque le bien est soumis aux
dispositions du guide régional
d’urbanisme relatives aux zones
protégées de certaines communes en
matière d’urbanisme ou relatives aux
bâtisses en site rural, ou aux articles
R.II.36-6 à R.II.36-9, D.II.37, §4, R.II.37-3,
R.II.37-4 et R.II.37-7 à R.II.37-9, R.II.37-11,
R.II.37-12, les couleurs et les matériaux
sont conformes aux indications et
prescriptions concernées .
La réalisation de façade(s) végétale(s) non
visible(s) depuis la voirie ou de toiture(s)
2 x x
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9ea79ac17a26ab6e37f09534 (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
de l’habitation au point 1 pour autant qu’elles soient :
durable a) sans étage ;
2 b) d’une superficie inférieure à 40m² ; x
d’une hauteur maximale de 2,50 m sous
corniche, 3,50 m au faîte et, le cas échéant, 3,20
m à l’acrotère.
Energies Le placement d'un ou de plusieurs modules de
renouvelables production d'électricité ou de chaleur dont la
Modules de source d’énergie est solaire, ainsi que
production l’installation de stockage d'énergie qui y est
d'électricité ou de associée et qui est localisée sur la même
chaleur propriété telle une batterie, lorsque le ou les
modules :
a) soit sont intégrés dans ou placés sur un
bâtiment existant, en façade ou en
toiture ;
b) soit sont intégrés dans ou placés sur un
structure artificielle existante dont
l’objectif principal n’est pas la production
d’énergie solaire ou le stockage
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-35a7e6bdee899c9cd532d22a (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
d’énergie.
Un module est intégré :
1 x x
a) soit lorsqu’il est fixé sur une toiture à
L
versant(s), la projection du débordement
dans le plan vertical est inférieure ou
égale à 0,30 m et la différence entre les
pentes du module et de la toiture de ce
bâtiment est inférieure ou égale à 15
degrés ;
b) soit lorsqu’il est fixé sur une toiture plate,
le débordement vertical est de 1,50 m
maximum et la pente du module est de 35
degrés maximum ;
c) soit lorsqu’il est fixé sur une élévation, la
projection du débordement dans le plan
horizontal est comprise entre 1,20 et 1,50
m et la pente du module est comprise
entre 25 et 45 degrés.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-df845e252b4c30cd98ed9edd (context by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
Le placement d'un ou de plusieurs modules de
2 x x
production d'électricité ou de chaleur dont la
80
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
source d’énergie est solaire, ainsi que
l’installation de stockage d'énergie qui y est
associée telle une batterie et qui est localisée
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-cc599ed1cfcfa828f3947fc7 (context by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
sur la même propriété :
a) lorsque le ou les modules sont posés au
sol :
Situation :
i) Les actes et travaux ne sont pas
situés dans une zone soumise à un
aléa élevé d’inondation.
ii) dans une zone
• d’activité économique, à l’exclusion
de la zone de dépendances
d’extraction, dans les espaces
résiduaires des propriétés
comportant au moins un bâtiment
occupé par une entreprise ;
• de services publics et
d’équipements communautaires
marquée de la surimpression
« C.E.T », dans un site accueillant un
centre d’enfouissement technique.
Implantation :
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-79f0d6e9da0c461600e65fed (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
i) à 1,00 m minimum des limites
mitoyennes ;
ii) en dehors du périmètre ou du
dispositif d’isolement de la zone
d’activité économique visé à l’article
D.II.28, alinéa 3, du Code ou de la
zone de services publics et
d’équipements communautaires
marquée de la surimpression
« C.E.T » visé à l’article D.II.26, §2,
alinéa 5, du Code.
Hauteur maximale : 3 mètres.
b) lorsque le ou les modules sont flottants,
sur un bassin industriel.
Le remplacement d'un ou de plusieurs modules
de production d'électricité ou de chaleur dont la
3 x x
source d’énergie est solaire, ainsi que
l’installation de stockage d'énergie qui y est
81
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-1b1218e9366d8472dd357a8c (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
associée telle une batterie et qui est localisée sur
la même propriété lorsqu’ils n'impliquent pas
l'utilisation d'espace supplémentaire et sont
conformes aux mesures d'atténuation des
incidences sur l'environnement applicables
établies pour l'installation d'origine.
Le placement ou le remplacement d'un ou de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-8b0781c1c75c8400de7d41eb (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
plusieurs modules de production d'électricité ou
de chaleur dont la source d’énergie est solaire,
ainsi que l’installation de stockage d'énergie qui
4 y est associée telle une batterie et qui est x x
localisée sur la même propriété qui ne
remplissent pas les conditions visées aux points
1 à 3 et qui ne sont pas visées à l’article D.IV.48,
alinéas 5 à 7.
L'installation d’une pompe à chaleur non liée à
un processus industriel en ce compris la pompe
à chaleur géothermique qui atteint une
profondeur maximale de 500 mètres.
Situation :
• au sol, en toiture plate ou fixé en façade
5 x x
à une distance de 3 m par rapport aux
limites mitoyennes et non visible depuis
la voirie de desserte.
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-79cade15fb89515c43082ec2 (context by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
des murs de soutènement ou des
déversoirs de barrages ;
b) la démolition, la réparation ou la
reconstruction, nécessitée par la calamité
naturelle reconnue, des murs de
soutènement bordant une voirie ou une
voie ferrée ;
23 x x
c) la réfection ou l'aménagement, nécessité
par la calamité naturelle reconnue, des
berges et du lit mineur des cours d’eau,
ainsi que des ouvrages préexistants se
trouvant au sein de ceux-ci, y compris les
travaux d’amélioration ou de
modification du lit mineur ;
d) la reconstruction, nécessitée par la
calamité naturelle reconnue, de ponts de
chemin de fer ou de ponts qui supportent
une voirie, y compris en cas de
modification du nombre de piles, sous
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-b4163dfcd9652b0c86736d12 (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
réserve du maintien des conditions
offertes aux différents usagers, à savoir
les bandes de roulage ou les voies ferrées,
les trottoirs et les pistes cyclables, et pour
autant que la localisation soit inchangée.
X Egouttage, L’installation, le déplacement, la transformation
canalisation et de raccordements privés, en ce compris les
réseaux en 1 armoires techniques, aux réseaux enterrés de x x
dehors du fluide, d'énergie, de télécommunication ainsi
domaine public que l’installation, le déplacement, la
96
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-0ddf56b2b290a1ee3538649a (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
limité
Actes / travaux /
Descriptions/caractéristiques
installations
de la voirie, des transformation de citernes à eau ou
voies ferrées et combustibles enfouies, drains, avaloirs, filets
des cours d’eau, d'eau, regards, taques et fosses septiques et
forages et prises tout autre système d'épuration individuelle des
d’eau eaux usées domestiques pour autant que,
cumulativement :
a) les déblais éventuels nécessaires à ces
aménagements n’entrainent aucune
modification sensible du relief du sol au
sens de l’article R.IV.4-3 sur le restant de
la propriété ;
b) ces dispositifs soient en rapport avec
l'infrastructure nécessaire à
l'aménagement de la propriété et situés
exclusivement sur celle-ci.
Situation :
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-bc5d2ca7c1ca680457e46cca (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
2 Les raccordements privés, en ce compris les
armoires techniques, aux réseaux enterrés de
fluide, d'énergie, de télécommunication ainsi
que le placement de citernes à eau ou
combustibles enfouies, drains, avaloirs, filets x x
d'eau, regards, taques et fosses septiques et
tout autre système d'épuration individuelle qui
ne remplissent pas les conditions visées au point
1.
3 Le placement de citernes aériennes. x x
4 L’insertion ou le renforcement de réseaux
enterrés de fluide, d'énergie, de
télécommunication dans un site technique déjà
aménagé pour autant que, cumulativement :
a) les travaux projetés sont propres à la
fonction du site ;
b) les installations, bâtiments, constructions
et revêtement existants ont été x x
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-c56c5636bd4019b39a3d2928 (context by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
légalement autorisés ;
c) les travaux ne visent pas la construction
d’un bâtiment ;
d) l’emprise au sol ne réduit pas les
périmètres ou les dispositifs d’isolement
existants.
Situation :
97
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9435e3941b57a2b6fec7252c (context by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
Hauteur : le niveau supérieur du mur de
soutènement n'excède pas 0,70 m.
Le placement de serres-tunnels destinées à la
culture de plantes agricoles ou horticoles et qui
sont enlevées après la récolte.
4 x x
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
Les filets anti-grêle qui impliquent une structure
ancrée au sol et le placement ou la construction
5 x x
des éléments qui ne remplissent pas les
conditions visées aux points 1 à 4.
Le placement d’une installation de prise d’eau
dans un cours d’eau non navigable ou non
classé, destinée exclusivement à l’abreuvement
6 du bétail. x x
Situation :
Les actes et travaux ne sont pas situés dans une
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-007aa1962c19141655de733f (cited by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
zone soumise à un aléa élevé d’inondation.
La démolition et l’enlèvement des éléments
visés aux points 1 à 6 pour autant que les
7 x x
déchets provenant de la démolition ou de
l’enlèvement soient évacués.
P Constructions et Les constructions provisoires d'infrastructures
installations de chantiers relatifs à des actes et travaux
provisoires autorisés, en ce compris les réfectoires,
logements et sanitaires ainsi que les pavillons
d'accueil, pendant la durée des actes et travaux
1 x x
et pour autant que le chantier se poursuive de
manière continue.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
86
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-e331f72baa1d1f0d888c0424 (context by lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26)

```text
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
Le placement d'installations à caractère social,
culturel, sportif ou récréatif, en ce compris les
emplacements de stationnement en plein air y
relatifs, pour une durée maximale de nonante
2 jours pour autant qu'au terme de ce délai, le x x
bien retrouve son état initial.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9f00fc74e5de31cc985321be (context by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
protégées de certaines communes en matière
d’urbanisme ou relatives aux bâtisses en site
rural, les actes et travaux soient conformes au
guide.
Le placement ou le remplacement des éléments
12 visés au point 11 qui ne remplissent pas les x x
conditions.
66
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-476a163eb66cd3573d4934f2 (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
installations
La démolition ou l’enlèvement des éléments
visés aux points 11 et 12 pour autant que les
13 x x
déchets provenant de la démolition ou de
l’enlèvement soient évacués.
B Transformation Le remplacement de la structure portante
d’une d’une toiture sans modification du volume
1 x x
construction construit et pour autant que les points A1 et A8
existante soient respectés.
La transformation sans agrandissement d’une
construction existante en vue de créer une ou
plusieurs pièces non destinées à l’habitation ou
2 x x
à l’hébergement touristique, pour autant que, le
cas échéant, les actes et travaux soient repris
aux points A1, A2, A4, A5, A7, A8, A9 et A11.
La transformation sans agrandissement d’une
construction existante non visée aux points 1 et
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-53a059af109fff713db0722b (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
3 x x
2 et qui ne portent pas atteinte à la structure
portante de la construction.
La transformation avec agrandissement
conforme aux prescriptions décrétales et
réglementaires du plan de secteur ou aux
normes du guide régional d’urbanisme d’une
construction existante en vue de créer une pièce
non destinée à l’habitation ou à l’hébergement
touristique, aux conditions cumulatives
suivantes :
a) un seul volume secondaire par propriété,
c’est-à-dire qu’il n’existe pas d’autre
volume secondaire sur la propriété, et
qu’il n’existe pas plus d’une véranda sur
4 la propriété ; x x
b) l’extension est d’une emprise au sol
inférieure ou égale 40,00 m² et est :
i) soit un volume secondaire sans
étage, ni sous-sol ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-548f2001bc0732a435b8329f (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
ii) soit la prolongation du volume
principal et l’ensemble formé est
sans étage, ni sous-sol ;
c) l’extension est effectuée dans des
matériaux de tonalité similaire à ceux de
la construction existante ;
d) l’extension est implantée à 2,00 m
minimum de la limite mitoyenne ;
67
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-d9cc1453e327ff0324f46a55 (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Descriptions/caractéristiques
installations
e) les actes et travaux ne sont pas situés
dans une zone soumise à un aléa élevé
d’inondation.
La transformation d’une construction existante
qui répond aux conditions cumulatives reprises
au point 4 et qui n’est pas conforme aux
5 x
prescriptions décrétales et réglementaires du
plan de secteur ou aux normes du guide régional
d’urbanisme.
6 Le placement d’un escalier extérieur. x x
La transformation d’une construction existante
autre que celles visées aux points 1 à 6 pour
7 x
autant que l’emprise au sol de l’ensemble formé
soit au maximum doublée.
La démolition ou l’enlèvement d’un volume
secondaire, d’un escalier extérieur ou d’un
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-4104c2d32f193ca43388b68b (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
8 appareil de conditionnement d’air, pour autant x x
que les déchets provenant de la démolition
soient évacués.
La démolition ou la réparation des bâtiments,
constructions, ou installations qui menacent
ruine en raison d’une calamité naturelle
reconnue, pour autant que la démolition ou la
réparation soit ordonnée par le bourgmestre en
9 x x
application de l’article 135, §2, de la nouvelle loi
communale.
La réparation s’entend comme étant les actes et
travaux ne portant pas atteintes aux structures
portantes du volume construit.
C Véranda Conforme aux prescriptions décrétales et
réglementaires du plan de secteur ou aux
normes du guide régional d’urbanisme.
Une seule par propriété c’est-à-dire qu’il n’existe
pas d’autre véranda sur la propriété et qu’il
n’existe pas plus d’un volume secondaire sur la
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-0de9d8ff9d695fa88e3c43b6 (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
propriété.
1 x x
Situation : érigée en contiguïté avec un bâtiment
existant, à l'arrière de ce bâtiment par rapport à
la voirie de desserte. Les actes et travaux ne sont
pas situés dans une zone soumise à un aléa élevé
d’inondation.
Implantation : à 2,00 m minimum de la limite
mitoyenne.
68
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7315c565ffbde643dc30b67a (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
Superficie maximale : 40,00 m².
Volumétrie : sans étage, toiture plate ou à un
versant ou plusieurs versants
Hauteurs maximales calculées par rapport au
niveau naturel du sol et pour autant que le
niveau de gouttière soit inférieur au niveau de
gouttière du volume principal et aux conditions
cumulatives suivantes :
a) 3,00 m sous corniche ;
b) 5,00 m au faîte ;
c) le cas échéant, 3,20 m à l'acrotère.
Matériaux : structure légère et parois
majoritairement en verre ou en polycarbonate
tant en élévation qu’en toiture
La construction d’une véranda d’une superficie
2 maximale de 40,00 m² qui ne remplit pas les x x
conditions visées au point 1.
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-79747d0142ba1bc8bd9a6f84 (cited by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
La démolition d’une véranda pour autant que les
3 déchets provenant de la démolition soient x x
évacués.
D Création d’un ou La création d’un deuxième logement dans un
plusieurs bâtiment pour autant que les actes et travaux
1 x x
logements de transformation ne requièrent pas
l’intervention obligatoire d’un architecte.
La création d’un logement qui ne remplit pas
2 les conditions visées au point 1 ou la création x
de plusieurs logements dans un bâtiment.
E Placement Conforme aux prescriptions décrétales et
d’installations et réglementaires du plan de secteur ou aux
construction ou normes du guide régional d’urbanisme.
reconstruction Un seul par propriété c’est-à-dire qu’il n’en
d’un volume existe pas d’autre sur la propriété.
annexe tels que : 1 Non destiné à l’habitation ou à l’hébergement
touristique.
• garage, Situation :
x x
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-027e91992e42aa133ac96177 (context by lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
• atelier, • Les actes et travaux ne sont pas situés
• pool house, dans une zone soumise à un aléa élevé
• dalle de d’inondation. .
stockage, • Sauf lorsqu’il s’agit d’un volume destiné à
• bâtiments un véhicule motorisé, il est érigé à
préfabriqués, l'arrière d’un bâtiment existant.
•… • Lorsqu’il s’agit d’un volume destiné à un
véhicule motorisé, ce volume est en
69
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-4cb6e6d579029b9c49049193 (cited by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
Art. 1 er.Définitions.
Pour l'application du présent règlement, on entend par:
1° « décret »: le décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers, sous, sur et au-dessus des voiries ou des cours d'eau;
2° « zone dense »: la zone composée des parcelles jouxtant le périmètre du chantier et sur lesquelles figure au moins un bâtiment affecté à un service public ou plus de dix immeubles bâtis par cent mètres de périmètre. Par « bâtiment affecté à un service public », on entend notamment les bâtiments scolaires, administrations, hôpitaux, postes, casernes de pompiers et de police et par « immeubles bâtis », les immeubles pourvus d'un numéro de police;
3° « réseau structurant »: tel que défini et listé à l'article 2 de l'annexe à l'arrêté du Gouvernement wallon du 29 avril 2010 déterminant la date d'entrée en vigueur et portant exécution de l'article 2 du décret du 10 décembre 2009 modifiant le décret du 10 mars 1994 relatif à la création de la Société wallonne de Financement complémentaire des Infrastructures;
4° « voie de circulation »: bande de chaussée permettant la circulation d'une file de véhicules. Une voie de circulation peut être réservée à certains usagers ou à une utilisation particulière (voie pour autobus,...) et signalée comme telle.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-389a2403576c4c06cd5d571e (cited by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
Art. 2.Travaux dispensés de programmation.
Les chantiers et les types de chantiers visés à l'article 10, alinéa 2 du décret sont dispensés de figurer dans la programmation:
1° en vertu de l'urgence: toute intervention préventive ou consécutive à des incidents portant atteinte à la sécurité des biens ou des personnes ou destinée à assurer la pérennité des services publics et des services d'urgence. Est notamment considérée comme incident nécessitant une intervention urgente: la fuite sur un réseau d'eau ou de gaz, la rupture de réseau, l'incident électrique, le risque imminent d'incident sur un câble ou une canalisation, l'effondrement de la chaussée, effondrement de berge menaçant un ouvrage, une voie de communication, un bâtiment ou portant atteinte à l'intégrité du cours d'eau;
2° en vertu d'une décision des autorités judiciaires qui n'est plus susceptible de recours. Cette dispense de programmation est applicable lorsque les délais imposés dans cette décision ne permettent pas la programmation;
3° en vertu du type de travaux ou en vertu de leur importance limitée:
a) les travaux non inscrits au plan stratégique, au budget ou au programme d'investissement des personnes reprises à l'article 8 du décret;
b) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci, à l'exception du renouvellement du revêtement de la voirie;
c) les travaux d'un périmètre de moins 500 m et pour autant qu'ils soient situés en dehors des zones denses, du réseau structurant ou des zones préalablement définies par le Gouvernement;
d) les travaux d'un périmètre de moins 50 m qui sont situés soit dans les zones denses, soit le réseau structurant, soit dans des zones préalablement définies par le Gouvernement;
e) les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres, notamment, le placement armoire, le raccordement, les poteaux,...;
f) les travaux ordinaires de curage, d'entretien et de réparation au sens de l'article 6 de la loi du 28 décembre 1967 ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-4b3b0a137c1d49ce64da3cef (context by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
Art. 3.Travaux dispensés de coordination.
Les chantiers et les types de chantiers visés à l'article 12, alinéa 2 du décret sont dispensés de coordination:
1° en vertu de l'urgence: toute intervention préventive ou consécutive à des incidents portant atteinte à la sécurité des biens ou des personnes ou destinée à assurer la pérennité des services publics et des services d'urgence. Est notamment considérée comme incident nécessitant une intervention urgente: la fuite sur un réseau d'eau ou de gaz, la rupture de réseau, l'incident électrique, le risque imminent d'incident sur un câble ou une canalisation, l'effondrement de la chaussée, l'effondrement de berge menaçant un ouvrage, une voie de communication, un bâtiment ou portant atteinte à l'intégrité du cours d'eau;
2° en vertu d'une décision des autorités judiciaires qui n'est plus susceptible de recours. Cette dispense de coordination est applicable lorsque les délais imposés dans cette décision ne permettent pas la coordination;
3° en vertu d'une mise en demeure de la Commission européenne lorsque la procédure de coordination rend impossible l'exécution des travaux dans le délai prescrit par le droit européen;
4° en vertu du type de travaux ou en vertu de leur importance limitée:
a) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci, à l'exception du renouvellement du revêtement de la voirie;
b) les travaux d'un périmètre de moins 500 m et pour autant qu'ils soient situés en dehors des zones denses, du réseau structurant ou des zones préalablement définies par le Gouvernement,
c) les travaux d'un périmètre de moins 50 m qui sont situés soit dans les zones denses, soit sur le réseau structurant, soit dans des zones préalablement définies par le Gouvernement;
d) les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres notamment: le placement d'armoire, le raccordement, les poteaux,...;
e) les travaux ordinaires de curage, d'entretien et de réparation au sens de l'article 6 de la loi du 28 décembre 1967 ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-877545d8c479ece2b5b89a66 (context by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
Art. 2.
Le Ministre des Pouvoirs locaux est chargé de l'exécution du présent arrêté.
Namur, le 16 juillet 2015.
Le Ministre-Président,
P. MAGNETTE
Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l’Énergie,
P. FURLAN
Règlement technique de la Commission de coordination des chantiers du 20 mars 2015 relatif aux dispenses prévues aux articles 10, 12, et 19 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau
```

### walloon-road-works-decree-2009 p-dbc1e8970bf3f3f996c1e4f2 (context by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
Art. 9.
DRW du 28 novembre 2013, art. 10, 1°
Les personnes (...) visées à l'article 8 qui sont restées en défaut de s'être fait connaître ne peuvent exécuter, dans les trois années qui suivent leur déclaration tardive, aucun chantier.
La Commissionpeut déterminer dans un règlement,les motifs légitimes pour lesquels il peut être dérogé à l'alinéa précédent. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge.
DRW du 28 novembre 2013, art. 10, 4°
En application de l'article 28, les personnes visées à l'article 8 peuvent introduire un recours à l'encontre de la décision d'interdiction d'exécution de chantier prévue à l'alinéa 1erauprès du Gouvernement. (modifié par décret du 28 novembre 2013)
Chapitre II
La programmation des chantiers
```

### walloon-road-works-decree-2009 p-1f5e202213309991187fe091 (cited by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
Art. 10.
DRW du 28 novembre 2013, art. 11, 1°
Les personnes (...) visées à l'article 8, établissent la programmation de leurs chantiers avant de les coordonner.
DRW du 28 novembre 2013, art. 11, 2°
La Commission détermine, dans un règlement, la liste des chantiers et types de chantiers qui sont dispensés de figurer dans la programmation en raison notamment de l'urgence, d'une décision des autorités judiciaires qui n'est plus susceptible de recours ou de leur importance limitée. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge (modifié par décret du 28 novembre 2013) .
Cet article entrera en vigueur le 1er juin 2017 (voyez l'article 52, al. 2 ).
```

### walloon-road-works-decree-2009 p-347a9f9b5ef5a0062ec31dfe (context by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
Art. 11.
DRW du 28 novembre 2013, art. 12, 1°
Les personnes visées à l'article 8 envoient à la Commission, au moins annuellement, la programmation de leurs projets de chantiers, compte tenu de leurs propres obligations.
Le début des travaux ne peut avoir lieu dans un délai inférieur à six mois à partir du moment où leur programmation a été envoyée à la Commission.
La Commission est chargée, dès réception, de communiquer aux personnes visées à l'article 8 les programmations des chantiers.
DRW du 28 novembre 2013, art. 12, 2°
Pour les gestionnaires de câbles et de canalisations agissant dans le cadre d'une activité libéralisée, le délai visé à l'alinéa 2 peut être réduit à 4 mois. La décision quant à la demande de réduction est prise par la Commission dans un règlement. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge.
DRW du 28 novembre 2013, art. 12, 3°
La Commission définit, dans un règlement, la forme et le contenu de la programmation. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge (modifié par décret du 28 novembre 2013) .
Chapitre III
La coordination des chantiers
Section première
Généralités
```

### walloon-road-works-decree-2009 p-40e96fd45bc9b0f656a38d99 (context by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
Art. 51.
Le présent décret n'est pas applicable aux notifications de voirie, aux déclarations préalables de travaux, aux demandes d'autorisation ou de permissions de voirie, introduites avant l'entrée en vigueur du présent décret en exécution de:
DRW du 22 juillet 2010, art. 128, 2°
1° (...- décret du 28 novembre 2013)
2° des articles 12 et 14 de la loi du 28 décembre 1967 relative aux coins d'eau non navigables;
3° l'article 1er, alinéas 4 et 5, de la loi du 17 janvier 1938 réglant l'usage par les autorités publiques, associations et communes et concessionnaires de services publics ou d'utilité publique, des domaines publics de l'État, des provinces et des communes, pour l'établissement et l'entretien de canalisations et notamment des canalisations d'eau et de gaz;
4° l'article 19 du décret du 12 avril 2001 relatif à l'organisation du marché régional de l'électricité;
5° l'article 19 du décret du 19 décembre 2002 relatif à l'organisation du marché régional du gaz.
Cet article entrera en vigueur le 1er décembre 2017 (voyez l'article 52, al. 3 ).
```

### walloon-road-works-decree-2009 p-141e0df94b7c6c6b0fa4d4c0 (cited by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
Art. 52.
Les articles 1er, 8, 9, 26, 27, 28, 43 et 44 entrent en vigueur le 1er janvier 2017.
Les articles 10 et 11 du décret entrent en vigueur le 1er juin 2017.
Les articles 12 à 25, 29 à 42, 45 à 49, 2° et 50 à 51 entrent en vigueurle 1er avril 2018 (Décrets du 21 décembre 2016 et 30 novembre 2017)
Promulguons le présent décret, ordonnons qu'il soit publié au Moniteur belge .
Namur, le 30 avril 2009.
Le Ministre-Président,
R. DEMOTTE
Le Ministre du Logement, des Transports et du Développement territorial,
A. ANTOINE
Le Ministre du Budget, des Finances et de l'Équipement,
M. DAERDEN
Le Ministre des Affaires intérieures et de la Fonction publique,
Ph. COURARD
Le Ministre de l'Économie, de l'Emploi, du Commerce extérieur et du Patrimoine,
J.-C. MARCOURT
La Ministre de la Recherche, des Technologies nouvelles et des Relations extérieures,
Mme M.-D. SIMONET
Le Ministre de la Formation,
M. TARABELLA
```

### walloon-road-works-decree-2009 p-0620ab8c13c49fc2b51e1d28 (context by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
Le Ministre de la Santé, de l'Action sociale et de l'Égalité des Chances,
D. DONFUT
Le Ministre de l'Agriculture, de la Ruralité, de l'Environnement et du Tourisme,
B. LUTGEN
Conseil d’Etat
M.B. du 18/06/2009, p. 42597
(Numac : 2009202577)
En vigueur du 01/01/2021 au ...
Du 01/01/2021 au ...
Du 09/07/2018 au 31/12/2020
Du 01/07/2018 au 08/07/2018
Du 08/12/2017 au 30/06/2018
Du 20/11/2017 au 07/12/2017
Du 01/01/2017 au 19/11/2017
Informations utiles
Ce décret a été modifié par:
- le décret-programme du 22 juillet 2010
- le décret du 16 juin 2011
- le décret du 18 juillet 2012
- le décret du 19 décembre 2012
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-57522cf34ed07404e7695a62 (context by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
§2. Les chantiers suivants font cependant l'objet d'une information auprès du gestionnaire au plus tard cinq jours avant le début des travaux:
1° en vertu de leur importance limitée: les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres notamment: placement armoire, raccordement, poteaux...;
2° en vertu du type de travaux:
a) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci, à l'exception du renouvellement du revêtement de la voirie,
b) les travaux ordinaires de curage, d'entretien et de réparation au sens de l'article 6 de la loi du 28 décembre 1967 ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-ab54ff10f9ee5baae002281b (cited by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
Art. 5.Personnes dispensées mais considérées comme bénéficiaires d'autorisation.
Les personnes dispensées à l'article 4 sont néanmoins considérées comme bénéficiaires d'autorisation pour l'application des articles 29, 32, 34, 35, 36 37, 39, 38, 40, 41, et 42, du décret.
Vu et annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 relatif aux dispenses prévues aux articles 10, 12 et 19 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président,
P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55941
(Numac : 2015203920)
En vigueur du 12/09/2015 au ...
Du 12/09/2015 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-0f100c1f45734f48fc8b2d6b (context by lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4)

```text
Accès rapides
Gallilex
```

