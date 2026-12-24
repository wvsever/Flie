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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-09c76cb5-897d-4e43-b1ba-32f89facfa42

- inputSha256: `0196bcd1d1a28650e345e91f81a51c14847fc882704527ddfa3c3274a87911de`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-47a0b23ea1202b2d0795436a (context), pipelines-works-royal-decree-1988/p-37dda205312d282f0a8f92b1 (cited), pipelines-works-royal-decree-1988/p-c218bbbc97c7ee129e09cb22 (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (cited), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-09c76cb5-897d-4e43-b1ba-32f89facfa42","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 4 (chapter II, from 1 July 2019): before starting any works other than urgent repairs, the contractor (aannemer) consults the central point on the presence of transport installations, notifies the transporters of place, planning and nature of the works electronically through the central point, consults them after their answer (due within fifteen working days), provides the extra measures in the protected zone, and confirms the actual start to the transporters by telephone at least three working days in advance","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"De bepalingen van dit artikel zijn van toepassing op alle werken uitgezonderd de in artikel 5/1 bedoelde herstellingswerken die spoed eisen."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen deze vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties"},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"Na ontvangst van die inlichtingen pleegt de aannemer overleg met de vervoerders en voorziet in de beschermde zone de bijkomende maatregelen die moeten genomen worden ten einde de veiligheid en de goede instandhouding van de vervoerinstallaties te verzekeren."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d706e4d2bb6c0e5462a4b30c","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de werken: alle werken die onder, op of boven openbaar domein of particuliere eigendommen worden uitgevoerd en vervoerinstallaties kunnen schaden, onder meer het bouwen, het afbreken, het aanleggen van draineerbuizen, het diepploegen en diepwoelen, uitgraven of uitvoeren van grondwerk op een diepte van meer dan vijftig centimeter, het aanaarden, het boren, het persen, het inheien van palen of schuttingsplanken, het opstapelen op de grond van zware voorwerpen, het wijzigen van het grondprofiel, het aanplanten of verwijderen van diepwortelende planten, mijn-, graverij- of groefwerken, het verkeer met zware werktuigen buiten de hiervoor aangelegde wegen, het gebruik van springstoffen, het ruimen van grachten;"},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;"},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden."},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"het centraal meldpunt: de internettoepassing die als doel heeft iedereen die werken plant de mogelijkheid te geven zich te informeren over de aanwezigheid van vervoersinstallaties in de nabijheid van de bedoelde werken; deze toepassing mag enkel worden geëxploiteerd door rechtspersonen die hiervoor zijn aangesteld door de minister bevoegd voor Energie."},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"Met \"centraal meldpunt\" wordt ook bedoeld een met het centraal meldpunt verbonden en door een bevoegde gewestelijke overheid erkende internettoepassing met gelijkaardige doelstelling;"}],"actor":{"text":"The contractor (aannemer): any natural or legal person who carries out works, for its own account or for a client, outside an employment contract.","evidenceIds":["e2","e3","e9"]},"action":{"text":"Before starting the works, consults the central point about the presence of transport installations; notifies the transporters of the place, planning and nature of the works by an electronic message through the central point; after receiving their information, consults them and provides the additional measures in the protected zone; and confirms the actual start of the works to the transporters concerned by telephone.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"Works (werken) means all works under, on or above public or private land that can harm transport installations, including building, demolition, laying drainage pipes, deep ploughing, excavation or earthworks deeper than 50 cm, drilling, pressing, driving piles or sheet piles, stacking heavy objects, changing the ground profile, planting or removing deep-rooting plants, quarrying, heavy machinery off the roads, explosives and ditch clearing.","evidenceIds":["e8"]},{"text":"Chapter II applies when the works do not fall under chapter III (client is a transporter or recognised utility operator; separate propositions).","evidenceIds":["e7"]},{"text":"The central point (centraal meldpunt) is the internet application, operated only by legal persons designated by the federal energy minister, through which anyone planning works can find out whether transport installations are nearby; it also covers an internet application with a similar purpose that is connected to it and recognised by a competent regional authority (art. 1, 8°).","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Urgent repair works of art. 5/1 are excluded from art. 4.","evidenceIds":["e1"]}],"timing":[{"text":"Central point consultation and notification before the start; transporters answer within fifteen working days of receiving the notification with the useful available information on the existence and location of the installations, including new or modified installations, and notify the contractor of the general and specific safety measures to be observed; telephone confirmation of the actual start at least three working days before the works begin.","evidenceIds":["e2","e4","e10","e6"]}],"quantities":[{"text":"Fifteen working days; three working days; excavation or earthworks deeper than fifty centimetres listed as works.","evidenceIds":["e4","e6","e8"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","Art. 5/1 (urgent repairs under chapter II: start after telephone notice and consultation, confirmation within twenty-four hours by letter, e-mail or central point, 25 cm mechanical top-layer rule) was read as context but is outside this batch and is not covered by a proposition here. The decree itself sets no penalty. The Act of 12 April 1965 does: art. 17/2, § 1, 2° (administrative fine of €50 to €20,000 for breaching implementing decrees based on arts. 16 and 17) and art. 19 (criminal penalties for breaching the Act's implementing decrees), recorded in lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed (administrative fine) and lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb (criminal penalty), successors of the split record lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4; whether and how they apply to a given breach of art. 4 was not established.","LR5 improvement 2026-12-24: added the content of the transporters' answer under art. 4, third paragraph (new or modified installations; general and specific safety measures to be observed) and the full art. 1, 8° definition of the central point, which also covers a connected internet application recognised by a competent regional authority. Not split: art. 4 sets one pre-start procedure for one actor (the contractor) and one trigger (works under chapter II other than urgent repairs); the transporters' fifteen-working-day answer is stated only as timing. The ban on starting works in the protected zone before all transporters have answered, the trial trenches, the findings document and the route marking are in art. 5 (lk-608832f4-cb9a-47e7-88b2-d4505472b646); urgent repairs (art. 5/1) are outside this record.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780

- inputSha256: `1881029edab0c02cef478e757707ab513f8f56767fa1195af78912d24276261f`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (context), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (cited), pipelines-works-royal-decree-1988/p-c5b3530fa4aa01619f09f5fb (cited), pipelines-works-royal-decree-1988/p-42fe6b048470d71868897e48 (cited), pipelines-works-royal-decree-1988/p-37fd8d60cfa27614b9b7c4be (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, arts. 6 and 6/2 (chapter III, from 1 July 2019): where the client is a transporter or a recognised operator of underground public utility works, for works other than small planned works and urgent repairs, the client or designer checks and notifies through the central point from the design stage, the contractor consults the central point and notifies the transporters before starting and confirms the start by telephone at least three working days in advance; a transporter needing more information invites the client or the contractor by telephone to a consultation held within fifteen working days; works in the protected zone wait for all transporters' information and need trial trenches in the transporter's presence (unless the transporter waives) and a signed findings document on site","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Werken andere dan deze bepaald in de artikelen 6/3 en 6/4."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Vanaf het ontwerpen van werken wint de bouwheer of, in zijn naam, de ontwerper, inlichtingen in"},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties."},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"nodigt hij telefonisch, zo snel mogelijk na ontvangst van de kennisgeving bedoeld in het tweede lid, de aannemer uit voor overleg. Dit overleg vindt plaats binnen de vijftien werkdagen vanaf ontvangst van deze kennisgeving."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Er kan niet tot de uitvoering van werken in een beschermde zone worden overgegaan dan nadat de aannemer in antwoord op zijn in paragraaf 2, tweede lid, bedoelde kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals bepaald in hetzelfde lid, ontvangen heeft."},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald"},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken."},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"uitgezonderd voor de toepassing van hoofdstuk III waar de beschermde zone 15 meter aan weerszijden van de vervoerinstallaties bedraagt, of kleinere breedte zoals overeengekomen tussen de vervoerder en de uitbater van ondergrondse bouwwerken van openbaar nut"},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c5b3530fa4aa01619f09f5fb","quote":"Deze overdracht van informatie ontheft de aannemer niet van zijn verplichtingen om via de voorziene procedure melding te doen en informatie aan te vragen."},{"id":"e13","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De vervoerder kan beslissen af te wijken van het tweede lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven."}],"actor":{"text":"The client (a transporter or recognised utility operator) or its designer, and the contractor carrying out the works for that client.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Client or designer: from the design stage, checks and notifies through the central point (§ 1). Contractor: before starting, consults the central point, notifies the transporters electronically through it, confirms the actual start by telephone, does not work in the protected zone before receiving all transporters' information, locates the installation with trial trenches in the transporter's presence and signs the findings document kept consultable on site (§§ 2-3).","evidenceIds":["e3","e4","e5","e7","e8","e9","e10"]},"conditions":[{"text":"Chapter III applies when the client is a transporter or an operator of underground public utility works recognised by the federal energy minister or delegate; art. 6/2 covers works other than small planned works (art. 6/3) and urgent repairs (art. 6/4).","evidenceIds":["e1","e2"]},{"text":"For chapter III the protected zone is 15 m on either side of the installation, or a smaller width agreed between the transporter and the utility operator.","evidenceIds":["e11"]},{"text":"Information the utility operator passes on from the transporters' yearly data does not release the contractor from notifying and requesting information through the procedure.","evidenceIds":["e12"]}],"exceptions":[{"text":"The transporter may decide that no trial trenches are dug, or that it need not be present when they are dug (art. 6/2, § 3, third paragraph); that choice is recorded in the findings document.","evidenceIds":["e13"]}],"timing":[{"text":"If the transporter needs more information or considers special instructions necessary, it invites the contractor by telephone as soon as possible; the consultation takes place within fifteen working days of the notification (a later date may be agreed if circumstances require). Telephone confirmation of the start at least three working days before the works.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Fifteen working days; three working days; protected zone 15 m or an agreed smaller width.","evidenceIds":["e6","e7","e11"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","Who counts as a recognised operator of underground public utility works (art. 1, 7°, with recognition by the energy minister in art. 6) and the list of recognised operators were not verified. The § 2 consultation clause also refers to binding deadlines of the utility operator; their source is not in the text.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the duties of different actors and triggers in art. 6/2: the client's or designer's design-stage consultation, notification and hand-over (§ 1), the contractor's consultation, notification and telephone confirmation before the start (§ 2) and the protected-zone conditions (§ 3); split after the initial reviews claude-w25-rev-a, claude-w25-rev-b (package lp-30a8f1840a47677b433ab040) and gpt62-lr7c-20261220-1723. Original meaning and history are kept.","successorIds":["lk-844199d1-7605-4c77-a0ce-bb46e1da04e5","lk-098a2972-34f1-4c76-8a13-7cae8ace3b12","lk-7957585d-cc46-443f-9d41-b69adf656824"]}}
```

## lk-414514ef-d478-4eef-a966-7e743739c36b

- inputSha256: `faf2c327dae7551b0309204f1faddbb78e4f944f96f3b93d7d6a823417c1a39e`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-42fe6b048470d71868897e48 (context), pipelines-works-royal-decree-1988/p-37fd8d60cfa27614b9b7c4be (cited), pipelines-works-royal-decree-1988/p-7cd03c10ae62bc1d5673e42f (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context), pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (context), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (cited), pipelines-works-royal-decree-1988/p-c5b3530fa4aa01619f09f5fb (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-414514ef-d478-4eef-a966-7e743739c36b","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 6/3, § 1 (chapter III, small planned works other than manual works, from 1 July 2019): before starting, the contractor consults the central point and notifies the transporters electronically through it, confirms the start by telephone at least three working days in advance, may not work in the protected zone before receiving all transporters' information (due within fifteen working days), and works only after locating the installations with trial trenches in the transporter's presence (unless the transporter waives the trenches or its presence) and taking all protective and conservation measures; the transporter draws up a findings document signed by contractor and transporter and consultable on site, or, if it does not come on site, sends the contractor a document with its assessment; the contractor maintains the route marking on site as fixed in the findings document","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De bepalingen van deze paragraaf en paragraaf 2 zijn van toepassing op kleine geplande werken, andere dan manuele werken."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen de vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee"},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Er kan niet tot de uitvoering van de werken in een beschermde zone worden overgegaan dan nadat de aannemer in antwoord op zijn in derde lid bedoelde kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals in hetzelfde lid bepaald, ontvangen heeft."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald"},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De vervoerder kan beslissen af te wijken van het zesde lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven."},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde worden raadpleegbaar op de plaats van de uitvoering van de werken."},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de kleine geplande werken: de werken zoals die van aansluiting, onderhoud, controle, bescherming en opzoeking, waarvoor enkel uitgravingen van geringe omvang nodig zijn. Het diepwoelen, diepploegen en het ruimen van grachten zijn eveneens kleine geplande werken;"},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde."},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen."},{"id":"e13","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer."},{"id":"e14","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De aannemer is verantwoordelijk voor het instandhouden van de markering van het tracé van de vervoerinstallaties op de werf zoals zij werd vastgesteld in het document van vaststelling bedoeld in het zevende lid."},{"id":"e15","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c5b3530fa4aa01619f09f5fb","quote":"Deze overdracht van informatie ontheft de aannemer niet van zijn verplichtingen om via de voorziene procedure melding te doen en informatie aan te vragen."},{"id":"e16","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden."}],"actor":{"text":"The contractor carrying out small planned works, other than manual works, for a transporter or recognised utility operator.","evidenceIds":["e1","e2","e11"]},"action":{"text":"Consults the central point and notifies the transporters electronically through it before starting; confirms the actual start by telephone; waits for all transporters' information before working in the protected zone; locates the installation with trial trenches in the transporter's presence and takes all measures to protect and preserve the installations before working; signs the transporter's findings document, which stays consultable on site; and maintains the marking of the route of the installations on site as fixed in that document.","evidenceIds":["e2","e3","e5","e6","e7","e12","e9","e14"]},"conditions":[{"text":"Small planned works: works such as connection, maintenance, inspection, protection and investigation that need only small excavations; deep subsoiling, deep ploughing and ditch clearing also count.","evidenceIds":["e10"]},{"text":"Chapter III applies only where the client is a transporter or a recognised operator of underground public utility works.","evidenceIds":["e11"]},{"text":"The paragraph covers small planned works other than manual works.","evidenceIds":["e1"]},{"text":"Information that the utility operator or transporter wishing to carry out works passes on to the contractor from the transporters' yearly data (art. 6/1) does not release the contractor from notifying and requesting information through the procedure.","evidenceIds":["e15"]}],"exceptions":[{"text":"The transporter may waive the trial trenches or its presence at them; the choice is recorded in the findings document. The text names only these two derogations from the sixth paragraph. Where the transporter does not come on site, it draws up a document with its assessment and sends it to the contractor.","evidenceIds":["e8","e13"]}],"timing":[{"text":"Transporters answer within fifteen working days of the notification with the useful available information, including new or modified installations, and the general and specific safety measures to be observed; telephone confirmation at least three working days before the start.","evidenceIds":["e4","e16","e5"]}],"quantities":[{"text":"Fifteen working days; three working days.","evidenceIds":["e4","e5"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","The first sentence of § 1 says that \"deze paragraaf en paragraaf 2\" apply to small planned works other than manual works, while § 2 deals with manual small planned works; the copy is quoted as archived and this apparent inconsistency was not resolved. \"Is te allen tijde worden raadpleegbaar\" is the copy's wording.","LR5 improvement 2026-12-24: added three elements of § 1 that the record omitted: the works may only be carried out after all protective and conservation measures have been taken (sixth paragraph), a transporter that does not come on site sends the contractor a document with its assessment (eighth paragraph), and the contractor is responsible for maintaining the route marking as fixed in the findings document (ninth paragraph); also the content of the transporters' answer and the art. 6/1 rule that information passed on from the transporters' yearly data does not replace notification. The same procedure for other works under chapter III is in art. 6/2 (successors lk-098a2972-34f1-4c76-8a13-7cae8ace3b12 and lk-7957585d-cc46-443f-9d41-b69adf656824 of the split record lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31

- inputSha256: `9646b63954b85e1575153eeb9f71d928121eba54ce06f043e5dacf51b09312d0`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-d8a999ae06461bc0ec502cde (context), pipelines-act-1965/p-a3a03e43e7e0f39852745745 (cited), pipelines-act-1965/p-501d06a2775a9bbc231b24fe (context), pipelines-act-1965/p-949b442a216388765b8a7ec6 (context), pipelines-act-1965/p-f833bfac94260ffd2dc02151 (cited), pipelines-act-1965/p-5602acb4b04c73924e25b6e3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31","kind":"deadline","title":"Gas Act of 12 April 1965, art. 12 (as replaced by the act of 8 May 2014, from 1 March 2017): the owner of private land burdened with the art. 11 easement, or the person entitled to build on it or to enclose it with an impenetrable wall or fence, may require the transport installations to be moved or, if necessary, removed at the cost of the easement holder, but must notify the easement holder in writing at least six months before starting the intended works; if they build without requiring a move, the easement holder keeps the right to supervise the installations and carry out the works needed for their operation, maintenance and repair","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"De vervoerinstallaties moeten worden verplaatst of, zo nodig, weggenomen op verzoek van de eigenaar van het bezwaarde erf of van degene die het recht heeft om er bouwwerken op uit te voeren of om het te omsluiten met een ondoordringbare muur of omheining."},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"De kosten veroorzaakt door het verplaatsen of wegnemen van de vervoerinstallaties komen ten laste van de gerechtigde op de erfdienstbaarheid; echter, de in het derde lid vermelde personen moeten minstens zes maanden voor zij de voorgenomen werken aanvangen, de gerechtigde op de erfdienstbaarheid hiervan schriftelijk verwittigen."},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"Indien de betrokkenen waarvan sprake in het derde lid dit recht uitoefenen zonder de verplaatsing of het wegnemen van de vervoerinstallaties te eisen, behoudt de gerechtigde op de erfdienstbaarheid het recht om het toezicht op deze installaties uit te oefenen en om de werken uit te voeren die nodig zijn voor hun werking, hun onderhoud en hun herstelling."},{"id":"e4","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"<W 2014-05-08/23, art. 26, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1"},{"id":"e5","sourceId":"pipelines-act-1965","passageId":"p-f833bfac94260ffd2dc02151","quote":"\"ondoordringbare muur\" : de muur die bestemd is om de toegang tot een private grond te verhinderen;"},{"id":"e6","sourceId":"pipelines-act-1965","passageId":"p-f833bfac94260ffd2dc02151","quote":"\"ondoordringbare omheining\" : de omheining gelijkwaardig aan een muur bestemd om de toegang tot een private grond te verhinderen."},{"id":"e7","sourceId":"pipelines-act-1965","passageId":"p-f833bfac94260ffd2dc02151","quote":"De omheiningen van weilanden, velden of bossen worden, ongeacht het gebruikte materiaal, niet beschouwd als ondoordringbare omheiningen."}],"actor":{"text":"The owner of private land burdened with the gas transport easement, or the person entitled to build on it or to enclose it with an impenetrable wall or fence.","evidenceIds":["e1"]},"action":{"text":"Notifies the easement holder (the transport operator) in writing before starting the intended works, and may require the installations to be moved or removed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"If they build or enclose without requiring a move, the easement holder keeps the right to supervise the installations and to carry out works for their operation, maintenance and repair.","evidenceIds":["e3"]},{"text":"An impenetrable wall is a wall intended to prevent access to private land; an impenetrable fence is a fence equivalent to a wall intended to prevent access to private land; fences of meadows, fields or woods are never impenetrable fences, whatever the material (art. 1, 72° and 73°).","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Written notice at least six months before the intended works start. Art. 12 in this wording since 1 March 2017 (act of 8 May 2014, art. 26).","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Costs of moving or removing the installations are borne by the easement holder.","evidenceIds":["e2"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Gas Act), consolidated Dutch text from the Justel database as archived (SHA-256 b9226473…f8e8; text updated to 20 July 2026 according to the title note). The archived extraction carries no version dates or IDs for this article. The act's scope is set by art. 2 (transport installations for supplying distribution system operators, large end customers of at least one million m³ per year, transit and the other listed purposes; hydrogen transport excluded by art. 2, § 5); it does not cover local distribution networks, which are regional matters. The authentic Belgian Official Gazette text and the other implementing royal decrees were not read. Follow-up 10 December 2026: the royal decree of 21 September 1988 on works near transport installations (pipelines-works-royal-decree-1988) was read; it sets a protected zone of 15 metres on either side of the installations, consultation of the central contact point, notice to the transport operators, trial trenches and a signed record before works in the zone, and is covered by separate propositions (lk-e2500539, lk-09c76cb5, lk-608832f4, lk-304408ba (split into lk-844199d1, lk-098a2972 and lk-7957585d), lk-414514ef, lk-80ae8983, lk-dfe85876). The Justel extraction shows replacement characters (�) for some accented letters and no cleaner copy is archived, so affected sentences are described rather than quoted.","The notice duty is that of the owner or person entitled to build; whether a contractor acting for them may or must send it was not established. The royal decree setting the purchase-request period of art. 12, first paragraph was not identified in the archive (10 December 2026).","LR5 improvement 2026-12-24: the purchase request of art. 12, first and second paragraphs (the owner of the burdened private land may, within a period set by the King, notify the minister that it asks the easement holder to buy the occupied part of the land; failing an amicable sale with the permit holder, art. 14 applies; passage p-a3a03e43e7e0f39852745745) is an independent right, not a condition of the move or removal request, and is no longer listed as a condition. The actor no longer adds the owner's contractor, which the text does not name. Added the definitions of impenetrable wall and fence (art. 1, 72° and 73°), under which fences of meadows, fields or woods never count.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281

- inputSha256: `d7cf152718c6bd0bef0cc0d7218282b21285a95dac79c24c2d3cd9cb7cd3031d`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-819c7dab541423cbc8eb333a (context), pipelines-act-1965/p-cc91632bf9e2dcbf906b81a5 (cited), pipelines-act-1965/p-d8a992b53d90a8d0e00b9176 (context), pipelines-act-1965/p-c47fc768b94e8c3962c1ae22 (context), pipelines-act-1965/p-87b9a7e1ae44ef51c2ebc0cc (cited), pipelines-act-1965/p-7aecb89bbd5086c5ac79e779 (context), pipelines-act-1965/p-12e29a511cc5fc53a9f5da48 (context), pipelines-act-1965/p-21ff3b2bb7fa13d8b42af425 (cited), pipelines-act-1965/p-d97d61ab7b28f7dd6632fde3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281","kind":"financial","title":"Gas Act of 12 April 1965, art. 9, third paragraph: the State, province and municipality have the same right as the King under the second paragraph to have the location or route of gas transport installations on their public domain changed; the changes are at the cost of the operator where imposed for public safety, landscape protection, a public service, waterways, canals and public roads, or changes in access to properties along the public road, and otherwise at the cost of the State, province or municipality, which may then ask for a prior price estimate and, if the price is disputed, carry out the works themselves","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"heeft het recht alle werken uit te voeren, onder, op of boven het openbaar domein, die nodig zijn voor de oprichting, de werking en het onderhoud in goede staat van de gasvervoerinstallaties."},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"en met inachtneming van alle ter zake geldende wets- en verordeningsbepalingen."},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"Ditzelfde recht bezitten ook de Staat, de provincie en de gemeente ten aanzien van de gasvervoerinstallaties op hun openbaar domein opgericht."},{"id":"e4","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"De aldus verrichte wijzigingen geschieden op kosten van degene die de gasvervoerinstallatie exploiteert, indien zij zijn opgelegd hetzij terwille van de openbare veiligheid, hetzij terwille van de vrijwaring van het landschapsschoon, hetzij in het belang van een openbare dienst of van de waterlopen, kanalen en openbare wegen, hetzij wegens verandering in de toegangen tot de eigendommen gelegen langs de openbare weg."},{"id":"e5","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"In de andere gevallen komen de kosten ten laste van de Staat, de provincie of de gemeente; deze laatste kunnen dan een voorafgaande prijsberekening vragen; als er onenigheid is over de prijs van de uit te voeren werken, kunnen zij ze zelf uitvoeren."},{"id":"e6","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"heeft het Grondwettelijk Hof het achtste tot elfde lid van artikel 9 vernietigd"},{"id":"e7","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"Wanneer 's lands belang het vereist, heeft de Koning het recht de ligging of het"},{"id":"e8","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"De kosten van deze wijzigingen komen ten laste van degene die de gasvervoerinstallatie exploiteert."},{"id":"e9","sourceId":"pipelines-act-1965","passageId":"p-87b9a7e1ae44ef51c2ebc0cc","quote":"(NOTA : Art. 9 ; 13 ; 15/1 gewijzigd met ingang op een onbepaalde datum bij W 2014-05-08/23, art. 23; 27; 28, 035; Inwerkingtreding"},{"id":"e10","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"de procedure en de formaliteiten die in acht moeten worden genomen bij elk in artikel 9 bedoeld gebruik van het openbaar domein, of wanneer de centrale, provinciale of gemeentelijke overheden, overeenkomstig hetzelfde artikel, de op hun openbaar domein aangelegde vervoerinstallaties willen doen wijzigen;"}],"actor":{"text":"The operator of the gas transport installation (cost bearer; under the first paragraph the holder of a transport permit carries out its works on the public domain in accordance with the permit conditions and all applicable laws and regulations) and the State, province or municipality on whose public domain the installation lies.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Where the public authority has the location or route of a transport installation on its public domain changed for one of the listed reasons (including public roads and waterways), the operator bears the cost; in other cases the authority bears it.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Second paragraph: where the national interest requires it, the King may have the location or route of the gas transport installation and the related works changed, at the operator's cost. The 'same right' of the State, province and municipality in the third paragraph is this right, for installations on their own public domain.","evidenceIds":["e7","e8","e3"]},{"text":"Art. 16, first paragraph, 3°: the King sets the procedure and formalities for each use of the public domain under art. 9 and for the case where central, provincial or municipal authorities want to have installations on their public domain changed.","evidenceIds":["e10"]}],"exceptions":[{"text":"In the other cases the cost is borne by the State, province or municipality, which may ask for a prior price estimate and, if the price is disputed, carry out the works itself.","evidenceIds":["e5"]}],"timing":[{"text":"The Justel note records that the Constitutional Court annulled the eighth to eleventh paragraphs of art. 9 (inserted in 2014) in so far as they apply to regional public domain; the three paragraphs quoted here are the first to third paragraphs shown in the archived text, not the annulled ones.","evidenceIds":["e6"]},{"text":"The title note of the archived text says arts. 9, 13 and 15/1 are amended by the act of 8 May 2014, arts. 23, 27 and 28, with effect from a date not yet fixed; the three paragraphs stated here are the text shown as in force, and the amended version is future law without an entry-into-force date in the archived text.","evidenceIds":["e9"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Gas Act), consolidated Dutch text from the Justel database as archived (SHA-256 b9226473…f8e8; text updated to 20 July 2026 according to the title note). The archived extraction carries no version dates or IDs for this article. The act's scope is set by art. 2 (transport installations for supplying distribution system operators, large end customers of at least one million m³ per year, transit and the other listed purposes; hydrogen transport excluded by art. 2, § 5); it does not cover local distribution networks, which are regional matters. The authentic Belgian Official Gazette text and the other implementing royal decrees were not read. Follow-up 10 December 2026: the royal decree of 21 September 1988 on works near transport installations (pipelines-works-royal-decree-1988) was read; it sets a protected zone of 15 metres on either side of the installations, consultation of the central contact point, notice to the transport operators, trial trenches and a signed record before works in the zone, and is covered by separate propositions (lk-e2500539, lk-09c76cb5, lk-608832f4, lk-304408ba (split into lk-844199d1, lk-098a2972 and lk-7957585d), lk-414514ef, lk-80ae8983, lk-dfe85876). The Justel extraction shows replacement characters (�) for some accented letters and no cleaner copy is archived, so affected sentences are described rather than quoted.","The archived text shows art. 9 with three paragraphs and a note that the Constitutional Court (judgment 08/2016 of 21 January 2016) annulled the eighth to eleventh paragraphs inserted by the act of 8 May 2014 in so far as they apply to regional public domain; the title note says arts. 9, 13 and 15/1 were amended by that act with effect from a date not yet fixed. The cost-allocation rules for relocations (definitions in art. 1, 47°-49°, and the compensation fund of art. 13/1) were not read in full. How the paragraphs in force relate to the inserted, partly annulled paragraphs was not established.","Relevant to a road-works contractor only indirectly: who pays for moving a transport pipeline in a public road project is settled between the authority and the operator.","LR5 improvement 2026-12-24: narrowed to the third paragraph of art. 9 (relocation at the request of the State, province or municipality and its cost), following the review finding that the first paragraph is a different rule: the first paragraph gives the holder of a transport permit the right to carry out all works under, on or above the public domain needed to build, operate and maintain gas transport installations, in accordance with the permit conditions and all applicable laws and regulations; it is kept only as context for the actor and is no longer stated as a condition of the cost rule. Added the title note on the future-law amendment of 2014 (e9) and art. 16, first paragraph, 3° (e10); implementing decrees under art. 16, 3° were not read, and point 3° is repealed for the Brussels-Capital Region as regards worksites.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4

- inputSha256: `e27a212911fd6d0f17788f3935086d37dead74bad9ab306fb6cad9c8c7150151`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-12e29a511cc5fc53a9f5da48 (context), pipelines-act-1965/p-21ff3b2bb7fa13d8b42af425 (cited), pipelines-act-1965/p-d97d61ab7b28f7dd6632fde3 (context), pipelines-act-1965/p-10ffbbab1c1f6c49001eecea (context), pipelines-act-1965/p-b5ffa2b7f18fd23bd3d7e4b3 (cited), pipelines-act-1965/p-2f9ca5aeefd788a3ff215383 (cited), pipelines-act-1965/p-c77c30827c443fddf28b42cf (context), pipelines-act-1965/p-2f7609c7d50a594ee00b7c08 (cited), pipelines-act-1965/p-b8614dc5b71d595161424522 (context), pipelines-works-royal-decree-1988/p-cfa2db442a03726a42c2d2b1 (context), pipelines-works-royal-decree-1988/p-23a10ca2bb29e9230b5493b4 (cited), pipelines-works-royal-decree-1988/p-23be97f8ecf0ecb2ea793b70 (context), pipelines-act-1965/p-dfbde299ea804137a1d591a7 (context), pipelines-act-1965/p-3e56931c129aa21cdc0b316e (context), pipelines-act-1965/p-60d3ca0162820a8fb22442f2 (cited), pipelines-act-1965/p-ba6a0cbb4b4516e1cb61d956 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4","kind":"reference","title":"Act of 12 April 1965 on the transport of gaseous and other products by pipeline, art. 16, first paragraph, 8° (wording from 14 May 2016): the King sets the rules to be observed by everyone who carries out, has carried out or plans works near pipeline transport installations, which may impose safety obligations on those carrying out works, without prejudice to chapter V of the Well-being at Work Act of 4 August 1996; the royal decree of 21 September 1988 is based on it; art. 17/1 keeps those obligations alongside the permit holder's own duty of means; art. 20/1, § 2 lets the King attach criminal penalties of at most six months' imprisonment and a fine of €495.79 to provisions of implementing decrees He designates; separately, art. 17/2, § 1, 2° sets an administrative fine of €50 to €20,000 for breaching implementing decrees based on arts. 16 and 17, and art. 19 sets criminal penalties for breaching the Act's implementing decrees","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"Voor de uitvoering van deze wet bepaalt de Koning onder meer :"},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"de voorschriften die moeten worden in acht genomen door eenieder die, in de nabijheid van vervoerinstallaties door middel van leidingen, werken uitvoert, doet uitvoeren of beoogt uit te voeren."},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"Deze voorschriften kunnen veiligheidsverplichtingen voorzien ten laste van de natuurlijke en rechtspersonen die werken uitvoeren in de nabijheid van leidingen, zonder afbreuk te doen aan de bepalingen van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten."},{"id":"e4","sourceId":"pipelines-act-1965","passageId":"p-b5ffa2b7f18fd23bd3d7e4b3","quote":"Zonder afbreuk te doen aan de verplichtingen in hoofde van de betrokkenen bij de uitvoering van werken in de nabijheid van vervoerinstallaties bedoeld in het koninklijk besluit van 21 september 1988, moeten de vervoerinstallaties aan de interne en externe belastingen kunnen weerstaan waaraan zij kunnen worden onderworpen in normale bedrijfsomstandigheden zoals beschreven in de Technische Codes."},{"id":"e5","sourceId":"pipelines-act-1965","passageId":"p-2f7609c7d50a594ee00b7c08","quote":"De Koning kan strafsancties bepalen voor inbreuken op de bepalingen van de uitvoeringsbesluiten van deze wet die Hij aanduidt. Deze strafsancties mogen een gevangenisstraf van zes maanden en een geldboete van [1 495,79 euro]1 niet overschrijden."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-23a10ca2bb29e9230b5493b4","quote":"Gelet op de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen, inzonderheid op artikel 16, eerste lid, 8"},{"id":"e7","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"De volgende personen worden bestraft met een administratieve geldboete van 50 tot 20.000 euro :"},{"id":"e8","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"zij die de bepalingen van deze wet of een van de uitvoeringsbesluiten ervan die genomen zijn op basis van de artikelen 16 en 17 overtreden."},{"id":"e9","sourceId":"pipelines-act-1965","passageId":"p-60d3ca0162820a8fb22442f2","quote":"van deze wet en van de besluiten gesteld tot uitvoering van deze wet wordt gestraft met gevangenisstraf van acht dagen tot een maand en met geldboete van [1 2,48 euro tot 2.478,94 euro ]1, of met"}],"actor":{"text":"The King (federal government), for rules binding everyone who carries out, has carried out or plans works near pipeline transport installations.","evidenceIds":["e1","e2"]},"action":{"text":"Sets the rules to be observed for works near pipeline transport installations, which may include safety obligations for the natural and legal persons carrying out such works; the royal decree of 21 September 1988 cites art. 16, first paragraph, 8° as its legal basis.","evidenceIds":["e2","e3","e6"]},"conditions":[{"text":"The rules apply without prejudice to chapter V of the Well-being at Work Act of 4 August 1996 (temporary or mobile construction sites) and its implementing decrees.","evidenceIds":["e3"]},{"text":"The permit holder's duty that its installations withstand normal internal and external loads is a duty of means and applies without prejudice to the obligations of those involved in works near the installations under the royal decree of 21 September 1988.","evidenceIds":["e4"]}],"quantities":[{"text":"Criminal penalties the King may set for designated provisions of implementing decrees: at most six months' imprisonment and a fine of €495.79.","evidenceIds":["e5"]},{"text":"Art. 17/2, § 1, 2° (in force 14 June 2014): an administrative fine of €50 to €20,000 for those who breach the Act or one of its implementing decrees taken on the basis of arts. 16 and 17.","evidenceIds":["e7","e8"]},{"text":"Art. 19: breach \"(van artikel 22) van deze wet en van de besluiten gesteld tot uitvoering van deze wet\" is punished with eight days to one month of imprisonment and a fine of €2.48 to €2,478.94, or one of these; the scope of the words \"(van artikel 22)\" is not settled here.","evidenceIds":["e9"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Belgian Official Gazette 7 May 1965, numac 1965041214, in force 17 June 1965), Justel consolidation with text updates to 20 July 2026, as archived by the project (SHA-256 b9226473…5feec8e8), plain text without version IDs. The title note marks the Act repealed for the Walloon Region as regards environmental protection for installations covered by the decree of 11 March 1999; its effect on the cited articles was not verified. Amendment notes are as printed in the copy; the authentic Gazette texts were not verified.","The archived text of the royal decree of 21 September 1988 contains no article designating provisions for criminal penalties under art. 20/1, § 2. Justel's list of the 185 implementing decrees of the Act (`pipelines-act-1965-implementing-decrees-list`, a secondary source giving titles only, saved 10 December 2026) shows no decree made under art. 20/1, § 2; the only penalty decree in it is the royal decree of 15 March 1966 on penalties for breaches of gas-transport commitments (\"strafbepalingen die toepasselijk zijn in geval van niet-nakoming van de verbintenissen inzake gasvervoer\"), which predates art. 20/1 and, per the archive note of 10 December 2026, rests on art. 16, 7°. Such a designation may not exist; its absence is not proven. Independently of art. 20/1, § 2, the archived Act attaches sanctions to breaches of implementing decrees in art. 17/2, § 1, 2° (administrative fine) and art. 19 (criminal penalties), and the 1988 decree rests on art. 16, first paragraph, 8°; these two articles were added by the second reading of 10 December 2026, the first research pass having left them out. In art. 19 the words \"(van artikel 22)\", inserted by the Act of 29 April 1999, leave open whether the article covers every implementing decree or only art. 22 and its decrees. That reading, how the administrative fine and the criminal penalty relate, who the offender is for a given breach of the 1988 decree, the designation of the competent officials (art. 17/2, § 2) and the criminal-law surcharge multiplier were not established.","Art. 16 also appears in a separate version for the Brussels-Capital Region in the copy (passage p-d97d61ab7b28f7dd6632fde3), with point 3° repealed for Brussels as regards worksites; point 8° reads the same there.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining five provisions with different actors and legal effects: the King's power under art. 16, first paragraph, 8°, the permit holder's duty of means (art. 17/1, § 2), the King's power to set criminal penalties for designated decree provisions (art. 20/1, § 2), the administrative fine (art. 17/2, § 1, 2°) and the criminal penalty (art. 19); split after the blind initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-30a8f1840a47677b433ab040). Original meaning and history are kept.","successorIds":["lk-a37fed2c-3073-4429-8cbd-089bfa93da3f","lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed","lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb"]}}
```

## lk-ae5b90a3-8dde-4fcd-b23b-16412aac8474

- inputSha256: `0219e9140bee64befd6edaaba2825f237c7325d64c4e46c8d52f0f3c4be61c53`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (context), ores-gas-connection-regulation-2014/p-98082d1ca5e5346e73a17eb1 (cited), ores-gas-connection-regulation-2014/p-1477f30d22ccc14c50cab5a0 (cited), ores-gas-connection-regulation-2014/p-8a744600f7d05cd998042faa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae5b90a3-8dde-4fcd-b23b-16412aac8474","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.h: the GRD removes a connection on a written request by registered letter from the building owner after checking no network user still uses it; only the GRD or a contractor it mandates may remove its part; the GRD may remove or disconnect a connection at the URD's cost for safety or fraud reasons or if unused for more than one year, after warning the owner; removal costs on written request of the URD or of the owner (if no URD uses it) or after the GRD's notification when unused for over a year are borne by the owner, while on request of the URD the disconnection and restoration costs in the property are borne by the URD","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-98082d1ca5e5346e73a17eb1","quote":"Tout raccordement peut être enlevé par le GRD sur demande écrite par lettre recommandée du\npropriétaire du bien immeuble et après vérification par le GRD que plus aucun utilisateur du réseau\nde distribution n’en fasse encore usage.\nSeul le GRD ou un entrepreneur mandaté par ce dernier peut enlever la partie du raccordement et\ndes équipements qui sont sa propriété."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-98082d1ca5e5346e73a17eb1","quote":"Le GRD a le droit, pour des raisons de sécurité ou de fraude, ou si le raccordement n’a plus été utilisé\ndepuis plus d’un an, d'enlever ou de déconnecter, aux frais de l’URD, tout raccordement, après en\navoir averti le propriétaire de l'immeuble"},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-1477f30d22ccc14c50cab5a0","quote":"demande écrite du propriétaire de l’immeuble concerné si aucun URD ne fait usage du raccordement,\nsoit conformément à une notification faite par le GRD au propriétaire au cas où l’URD ne fait plus\nusage du raccordement depuis plus d’un an, sont à charge du propriétaire de l’immeuble concerné."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-1477f30d22ccc14c50cab5a0","quote":"Lorsque l’enlèvement est effectué à la demande de l’URD, les frais de déconnexion d’un\nraccordement, ainsi que les frais de remise en état initial des locaux, des voies d’accès et des terrains\nsitués dans la propriété de l’URD ou du propriétaire de l’immeuble concerné après cet enlèvement\nsont à la charge de l’URD."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-98082d1ca5e5346e73a17eb1","quote":"Les frais et les coûts d’enlèvement d’un raccordement exécuté soit à la demande écrite de l’URD, à la"}],"actor":{"text":"The building owner requesting removal of a gas connection (for example before demolition), and ORES as GRD.","evidenceIds":["e1"]},"action":{"text":"Requests removal by registered letter; the GRD removes the connection after checking that no network user still uses it; only the GRD or its mandated contractor removes the GRD's part.","evidenceIds":["e1"]},"conditions":[{"text":"The GRD may remove or disconnect a connection for safety or fraud reasons, or if it has not been used for more than one year, at the URD's cost after warning the owner.","evidenceIds":["e2"]}],"timing":[{"text":"Unused for more than one year allows removal or disconnection by the GRD after warning the owner.","evidenceIds":["e2"]}],"quantities":[{"text":"Removal costs are borne by the owner of the building where the removal is carried out at the written request of the URD, at the written request of the owner (if no URD uses the connection), or following the GRD's notification to the owner when the URD has not used the connection for more than a year.","evidenceIds":["e5","e3"]},{"text":"Where the removal is carried out at the URD's request, the disconnection costs and the costs of restoring rooms, access ways and land in the property are borne by the URD.","evidenceIds":["e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","p-1477f30d22ccc14c50cab5a0 is a context passage after the assigned p-98082d1ca5e5346e73a17eb1. Lead times for removal are not stated in the quoted text.","For Flie: a demolition project could track the removal request date and GRD confirmation as company-entered data.","The text puts the removal costs on the owner also where the URD asked in writing, then puts disconnection and restoration costs on the URD when the removal is at the URD's request, and the right of the GRD to remove for safety, fraud or non-use is 'aux frais de l’URD'; section IV.b adds that these costs are borne by 'the URD or the owner as the case may be'. Who finally pays in a given case is not settled by the quoted text.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the owner's removal request and the GRD-only removal with the GRD's own removal or disconnection right (a different actor and trigger) and two cost rules, led by operator conditions although the binding R.T. Gaz arts. 106-107 regulate the same matter; split after the blind initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-30a8f1840a47677b433ab040). Original meaning and history are kept.","successorIds":["lk-fb37e62b-41c6-4357-9562-c5294e17f131","lk-51de679f-8645-4cf4-8f31-4feee2474d03"]}}
```

## lk-df80d045-18eb-4208-b816-cbbd10fe8a13

- inputSha256: `a9cf4315d6a9679f8648cf6458e8d327b18e6c16778664b0e2ddde43c70511b1`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (context), ores-gas-connection-regulation-2014/p-c97651b46759f330a4fc97fa (cited), ores-gas-connection-regulation-2014/p-ff3a578d47db1e14c5b70071 (context), ores-gas-connection-regulation-2014/p-13cc891a98fd29f5359b73ee (context), ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (cited), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (cited), ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (cited), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (cited), ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df80d045-18eb-4208-b816-cbbd10fe8a13","kind":"prohibition","title":"ORES gas connection regulation (2014), sections IV.a, IV.b, IV.d and IV.f: unless otherwise agreed, the GRD owns the connection up to and including the meter; only the GRD maintains its part, and only the GRD or a contractor it mandates may place, modify, reinforce, move or remove it; only the GRD may operate the connection and any outside valves; the URD or owner may not move or reposition GRD equipment, must keep the connection on its land usable and not damage it or make access substantially harder; the URD or its delegate may, with all safety precautions, operate the valve in the meter set downstream of the meter unless sealed or contra-indicated; manoeuvres at the URD's request or caused by an incident in its installation are at its cost","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c97651b46759f330a4fc97fa","quote":"Sauf dérogation contractuelle, le GRD est exclusivement propriétaire du raccordement jusqu’au et y\ncompris le dispositif de comptage."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-388df628274d6eee5a393b92","quote":"Le GRD est seul habilité à réaliser l’entretien de la partie du raccordement qui est sa propriété. Seul\nle GRD ou un entrepreneur mandaté par ce dernier, peut placer, modifier, renforcer, déplacer ou\nenlever la partie du raccordement et des équipements qui sont sa propriété."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-388df628274d6eee5a393b92","quote":"l’URD ou le propriétaire du fonds est tenu d’assurer le maintien utile des\ninstallations concernées et veille à ne pas poser ou ne pas autoriser d’acte susceptible\nd’endommager l’ouvrage de raccordement ou / d’en rendre l’accès techniquement ou\néconomiquement sensiblement plus difficile."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Seul le GRD est autorisé à effectuer des interventions et/ou manœuvres sur l’ouvrage de\nraccordement.\nLes manœuvres de connexion au réseau et d’exploitation des appareils constitutifs du raccordement\nrelèvent de la compétence exclusive du GRD. Les vannes extérieures éventuelles ne peuvent être\nmanœuvrées que par le GRD."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a32d53d3926363ec8b9cebb5","quote":"L’URD ou la personne déléguée à cette fin par lui, peut en respectant toutes les mesures de\nprécaution requises relatives à la sécurité, actionner la vanne, située dans le dispositif de comptage\nen aval du compteur à l’exception cependant du cas où des scellés ont été posés ou en cas de\ncontre-indication émanant du GRD."},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Par contre les manœuvres réalisées par le GRD à la demande de l’URD ou à la suite d’un incident\ndont l’origine se trouve dans les installations de celui-ci sont à charge de ce dernier."},{"id":"e7","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-cdeeb8fae935f7906e796052","quote":"En particulier, l’’URD ou le cas échéant le propriétaire de l’immeuble concerné s’interdit tout\ndéplacement/modification de position des équipements du GRD, qu’il s’agisse du raccordement ou du\ndispositif de comptage."}],"actor":{"text":"Anyone other than the GRD or a contractor mandated by it, in particular the URD, the building owner and contractors working for them.","evidenceIds":["e2","e4","e7"]},"action":{"text":"May not place, modify, reinforce, move, remove or operate the GRD's part of the connection (up to and including the meter) or any outside valves, nor move or reposition the connection or meter; the URD or owner keeps the connection on its land usable and does not damage it or make access substantially harder.","evidenceIds":["e1","e2","e3","e4","e7"]},"conditions":[{"text":"The GRD owns the connection up to and including the meter, save contractual derogation.","evidenceIds":["e1"]}],"exceptions":[{"text":"The URD or a person it delegates may, observing all safety precautions, operate the valve in the meter set downstream of the meter, except where seals are fitted or the GRD has given a contrary instruction.","evidenceIds":["e5"]}],"quantities":[{"text":"Manoeuvres by the GRD at the URD's request or after an incident originating in the URD's installation are charged to the URD.","evidenceIds":["e6"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text calls the URD's own valve 'la vanne, située dans le dispositif de comptage en aval du compteur'; section VIII.a/VIII.b (separate proposition) also allows the URD to operate the valve directly upstream of its access point and to rearm the pressure regulator; the two descriptions were not reconciled.","For Flie: a renovation work order near a gas meter could carry a note that moving the connection or meter is a GRD job to be requested; Flie must not plan such work as the company's own.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining GRD ownership, GRD-only works and maintenance, GRD-only manoeuvres with the URD valve exception and the manoeuvre cost rule, and the URD's or owner's prohibition on moving GRD equipment and duty to keep the connection usable, led by operator conditions although the binding R.T. Gaz arts. 4, 54 and 55 regulate the same matter; split after the blind initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-30a8f1840a47677b433ab040). Original meaning and history are kept.","successorIds":["lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a","lk-79756110-dc6d-4aab-846e-63a91da8e25e","lk-75d178c5-2899-409e-91f3-bbc8498bd678"]}}
```

## lk-e8a45c5b-e92e-4329-9570-c2836e548b95

- inputSha256: `c98ae93a5803c9dbe3b1d01e4bddf8de421aecce0e56ca083789283f8af15805`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (context), ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (cited), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (cited), ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (cited), ores-gas-connection-regulation-2014/p-98082d1ca5e5346e73a17eb1 (cited), ores-gas-connection-regulation-2014/p-1477f30d22ccc14c50cab5a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8a45c5b-e92e-4329-9570-c2836e548b95","kind":"obligation","title":"ORES gas connection regulation (2014), sections IV.e and IV.f: where works near the connection by or for the URD or building owner may damage or affect it or other parts of the network, they must consult the GRD beforehand; before works or tests on its installations the URD communicates its safety prescriptions to the GRD staff; the URD or owner informs third parties of the connection and network installations on the occasion of works or of a change of real rights such as a sale; it takes all precautions to avoid damage to the connection and, in particular before demolition of the building, asks the GRD beforehand to remove the connection at the owner's cost; it informs the GRD immediately of any damage or non-conformity it can reasonably see and reports damage to the connection to its insurer after a loss","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a32d53d3926363ec8b9cebb5","quote":"Sans préjudice des dispositions légales et/ou règlementaires en la matière, lorsque des travaux à\nexécuter à proximité du raccordement par ou pour le compte de l’URD ou du propriétaire de\nl’immeuble, risquent d’endommager ou d’influencer le raccordement ou d’autres parties du réseau de"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-cdeeb8fae935f7906e796052","quote":"distribution l’URD ou le propriétaire de l’immeuble doit se concerter au préalable avec le GRD.\nL’URD (ou le propriétaire de l’immeuble) est tenu d’informer les tiers de l’existence des installations\nde raccordement ou du réseau que ce soit à l’occasion de travaux ou d’une modification des droits\nréels sur l’immeuble comme par exemple une cession immobilière."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-cdeeb8fae935f7906e796052","quote":"L’URD ou le cas échéant le propriétaire de l’immeuble concerné a l’obligation de prendre toutes les\nprécautions nécessaires et utiles pour éviter tout dommage au raccordement. Le cas échéant, en\nparticulier en vue de la démolition de l’immeuble, il demandera préalablement au GRD l’enlèvement"},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2659f5d527a56564ad27c875","quote":"du raccordement, aux frais du propriétaire de l’immeuble.\nIl incombe à l’URD ou le cas échéant au propriétaire de l'immeuble concerné d'informer\nimmédiatement le GRD de toute avarie, dommage, altération ou inadaptation aux prescriptions\nlégales qu'il est raisonnablement en mesure de constater."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2659f5d527a56564ad27c875","quote":"l’URD ou le cas échéant\nle propriétaire de l’immeuble concerné est tenu de se concerter avec le GRD si le réseau de\ndistribution risque d’être endommagé à l’occasion de travaux qu’il envisage à proximité du\nraccordement."},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a32d53d3926363ec8b9cebb5","quote":"Avant l’exécution de travaux ou avant l’accomplissement d’essais sur ses installations, l’URD est tenu\nde communiquer ses prescriptions de sécurité éventuellement applicables aux personnes et aux\nbiens, aux préposés du GRD qui effectuent ou assistent auxdits travaux ou essais."},{"id":"e7","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-98082d1ca5e5346e73a17eb1","quote":"En cas de sinistre de l'immeuble, il incombe à l’URD ou le cas échéant au propriétaire de l’immeuble\nconcerné de signaler à sa compagnie d'assurance les détériorations survenues au raccordement."}],"actor":{"text":"The URD or building owner, including works carried out for them by a contractor near the gas connection.","evidenceIds":["e1","e2"]},"action":{"text":"Consults the GRD beforehand on works near the connection that may damage or affect it or the network; takes all precautions to avoid damage; before demolition asks the GRD to remove the connection; informs third parties (for example contractors or buyers) of the connection and network installations.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The duty to consult applies where the works, by or on behalf of the URD or owner, risk damaging or affecting the connection or other parts of the network.","evidenceIds":["e1","e5"]},{"text":"Before works or tests on its installations, the URD communicates any safety prescriptions applicable to persons and property to the GRD staff carrying out or attending them.","evidenceIds":["e6"]}],"timing":[{"text":"Removal of the connection is requested from the GRD before demolition of the building.","evidenceIds":["e3","e4"]},{"text":"Damage, alteration or non-conformity the URD or owner can reasonably see is reported to the GRD immediately.","evidenceIds":["e4"]},{"text":"After a loss affecting the building, the URD or owner reports damage to the connection to its insurer.","evidenceIds":["e7"]}],"quantities":[{"text":"Removal before demolition is at the building owner's cost.","evidenceIds":["e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Sector rules for works near underground pipes (Walloon cable-and-pipe plan consultation, federal rules on gas transport near pipelines) were not read; this contractual duty does not replace them.","Reporting a loss to the insurer (p-98082d1ca5e5346e73a17eb1) is included as a related duty.","For Flie: a demolition or excavation work order could carry a checklist item 'gas connection removal requested from GRD / GRD consulted', with dates and references entered by the company; Flie must not mark the connection as removed or safe.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining duties with different triggers and timing (prior consultation before works near the connection, informing third parties, precautions and removal request before demolition, immediate damage reporting, safety prescriptions before works or tests, reporting to the insurer), led by operator conditions although the binding R.T. Gaz arts. 56, 57 and 106 regulate the core duties; split after the blind initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-30a8f1840a47677b433ab040). Original meaning and history are kept.","successorIds":["lk-ca24060f-521f-4f10-bdb7-4c192fedf94d","lk-e91caf59-3e3b-4341-8828-ca27d28e84f3","lk-4ffc43d8-9545-4bbb-899e-02e1027b2342","lk-a3e12789-1b99-4cda-bb7e-1d2d9b893d7c"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### pipelines-works-royal-decree-1988 p-e306bcb22b1291ec6570a257 (cited by lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b)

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

### pipelines-works-royal-decree-1988 p-d706e4d2bb6c0e5462a4b30c (cited by lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b)

```text
Art. 2.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-0d7bd2b5b1c5ac751ee5298f (context by lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b)

```text
Tekst
HOOFDSTUK I. - Begripsbepalingen.
```

### pipelines-works-royal-decree-1988 p-e2cbbd99ccae0ae2383355a6 (context by lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b)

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

### pipelines-works-royal-decree-1988 p-d005a8d707b3a97f83022a68 (cited by lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b)

```text
Art. 6.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde.]1
----------
(1)<KB 2019-04-22/17, art. 5, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-c5b3530fa4aa01619f09f5fb (cited by lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b)

```text
Art. 6/1. [1 Algemene informatieverstrekking.
De vervoerders stellen jaarlijks voor het einde van de maand januari een digitale versie van de meest recente gegevens betreffende de aanwezigheid van de vervoersinstallaties alsook van hun geplande nieuwe vervoersinstallaties in het exploitatiegebied van elke betrokken uitbater van ondergrondse bouwwerken van openbaar nut gratis ter beschikking van deze laatsten. Deze informatie bestaat minstens uit de geografische coördinaten in Lambert 72, op schaal 1/10.000e, van de beschermde zones en uit de contactgegevens van elke betrokken vervoerder, met inbegrip van het telefoonnummer van een centrale dispatching of gelijkwaardig die 24/24h en 7/7d bereikbaar is.
Elke relevante wijziging aan die informatie wordt aan de uitbaters van ondergrondse bouwwerken van openbaar nut meegedeeld via een nieuwe digitale versie.
De uitbater van ondergrondse bouwwerken van openbaar nut of de vervoerder die werken wenst uit te voeren deelt aan de aannemer de informatie bedoeld in het eerste en tweede lid, die hij van de vervoerders heeft ontvangen en die nuttig is voor de uitvoering van de werken in het kader van de specifieke opdracht mee en wijst hem op de verplichtingen opgelegd door dit besluit. Deze overdracht van informatie ontheft de aannemer niet van zijn verplichtingen om via de voorziene procedure melding te doen en informatie aan te vragen.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-42fe6b048470d71868897e48 (cited by lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b)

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

### pipelines-works-royal-decree-1988 p-37fd8d60cfa27614b9b7c4be (cited by lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b)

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

### pipelines-works-royal-decree-1988 p-7cd03c10ae62bc1d5673e42f (context by lk-414514ef-d478-4eef-a966-7e743739c36b)

```text
Art. 6/4. [1 Herstellingswerken die spoed eisen
Herstellingswerken die spoed eisen mogen in een beschermde zone onmiddellijk worden aangevat, nadat de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut, of de aannemer, de vervoerders ervan per telefoon in kennis heeft gesteld en met hem (hen) overlegt over de te volgen werkmethode en veiligheidsmaatregelen.
Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen.
Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm, dan zal (zullen) de betrokken vervoerder(s) onmiddellijk telefonisch worden ingelicht hetzij door de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut, hetzij door de aannemer.
Tenzij de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut van oordeel is dat de veiligheid van personen of goederen in gedrang is, worden in principe de werken met gebruik van mechanische middelen in de beschermde zone stopgezet totdat de vervoerder(s) ter plaatse is/zijn om zijn/hun toestemming tot verderzetting te geven en om eventueel bijkomende maatregelen op te leggen.
In voorkomend geval zal het gebruik van mechanische middelen toegelaten worden zodra de vervoerder via telefoon, e-mail of fax meedeelt dat, rekening houdend met de ligging van de vervoersinstallaties, de ligging en de omvang van de werken en desgevallend bijkomende maatregelen, deze werken met mechanische middelen mogen uitgevoerd worden.
Indien verderzetting met mechanische middelen niet toegelaten wordt en een voorlopige oplossing in het kader van de spoedeisende herstelling niet aangewezen is, zal de vervoerder onmiddellijk actie nemen om na de melding van de stopzetting van de werken op de betrokken locatie de leiding op tegensprekelijke wijze tussen de vervoerder en de aannemer uit te zetten. Desgevallend worden bijkomende maatregelen opgelegd om hem, indien mogelijk, de toestemming tot verderzetting van de werken te verstrekken.
Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken.
De kennisstelling bedoeld in het eerste lid wordt binnen acht dagen door de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut per brief of per e-mail bevestigd.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
HOOFDSTUK IV. [1 - Slotbepalingen.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 7, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-act-1965 p-d8a999ae06461bc0ec502cde (context by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
Art. 11.[1 Het gebruik waartoe het openbaar domein of privéterreinen die gedeeltelijk worden bezet, is bestemd, moet worden geëerbiedigd.]1 Deze bezetting brengt generlei bezitsberoving mee, maar vormt een wettelijke erfdienstbaarheid van openbaar nut die elke daad verbiedt welke de gasvervoerinstallatie of de exploitatie ervan kan schaden.
[1 ...]1.
[1 ...]1.
----------
(1)<W 2014-05-08/23, art. 25, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1°)>
```

### pipelines-act-1965 p-a3a03e43e7e0f39852745745 (cited by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
Art. 12.[1 De eigenaar van het private erf dat met de erfdienstbaarheid zoals voorzien in artikel 11 is bezwaard, kan binnen de termijn door de Koning bepaald, aan de minister laten weten dat hij aan de gerechtigde van die erfdienstbaarheid vraagt het bezette gedeelte van het terrein aan te kopen.
Wanneer tussen de eigenaar van het bezwaarde erf en de houder van een vervoervergunning geen overeenstemming wordt bereikt over een verkoop in der minne, is het hiernavolgende artikel 14 van toepassing.
De vervoerinstallaties moeten worden verplaatst of, zo nodig, weggenomen op verzoek van de eigenaar van het bezwaarde erf of van degene die het recht heeft om er bouwwerken op uit te voeren of om het te omsluiten met een ondoordringbare muur of omheining.
Indien de betrokkenen waarvan sprake in het derde lid dit recht uitoefenen zonder de verplaatsing of het wegnemen van de vervoerinstallaties te eisen, behoudt de gerechtigde op de erfdienstbaarheid het recht om het toezicht op deze installaties uit te oefenen en om de werken uit te voeren die nodig zijn voor hun werking, hun onderhoud en hun herstelling.
De kosten veroorzaakt door het verplaatsen of wegnemen van de vervoerinstallaties komen ten laste van de gerechtigde op de erfdienstbaarheid; echter, de in het derde lid vermelde personen moeten minstens zes maanden voor zij de voorgenomen werken aanvangen, de gerechtigde op de erfdienstbaarheid hiervan schriftelijk verwittigen.]1
----------
(1)<W 2014-05-08/23, art. 26, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1°)>
```

### pipelines-act-1965 p-501d06a2775a9bbc231b24fe (context by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
Art. 13. De gerechtigde op de erfdienstbaarheid, bepaald in artikel 11, is verplicht een vergoeding te betalen aan de eigenaar van het erf dat met deze erfdienstbaarheid bezwaard is of aan hen die de werkelijke rechten bezitten welke aan dit erf verbonden zijn.
Deze vergoeding kan ineens uitbetaald worden, en geldt dan als een forfaitaire vergoeding; zij kan ook worden uitbetaald in de vorm van een jaarlijkse vooruit te betalen uitkering.
De (houder van een vervoervergunning) moet bovendien de schade vergoeden die berokkend wordt door de werken welke hij uitvoert voor de oprichting of gedurende de exploitatie van zijn gasvervoerinstallaties, alsook de schade aan derden berokkend, hetzij uit hoofde van de werken, hetzij door de benuttiging van het erf dat met de erfdienstbaarheid bezwaard is; de vergoedingen voor de berokkende schade komen volledig ten laste van deze houder; zij zijn verschuldigd aan de personen aan wie de schade berokkend wordt; hun bedrag wordt vastgesteld hetzij in der minne, hetzij door de rechtbanken. <W 1999-04-29/43, art. 8, 003; Inwerkingtreding : 05-06-2002>
```

### pipelines-act-1965 p-949b442a216388765b8a7ec6 (context by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
55° " kwetsbare afnemer " : elke beschermde huishoudelijke afnemer in de zin van het punt 54° evenals elke eindafnemer die door de Gewesten als kwetsbaar wordt beschouwd;
56° " gesloten industrieel net " : een net binnen een geografisch afgebakende industriële of commerciële locatie of een locatie met gedeelde diensten dat in de eerste plaats bestemd is om de eindafnemers die op deze locatie gevestigd zijn te bedienen, dat geen huishoudelijke afnemers bevoorraadt en waarin :
a) de exploitatie of het productieproces van de gebruikers van dat net om specifieke technische of veiligheidsredenen geïntegreerd is; of
b) het aardgas wordt gedistribueerd aan de eigenaar of beheerder van het gesloten distributienet of de daarmee verwante bedrijven;
57° " beheerder van gesloten industrieel net " : natuurlijke of rechtspersoon, eigenaar van een gesloten industrieel net, of die beschikt over een gebruiksrecht op een dergelijk net. De natuurlijke of rechtspersoon die een eindafnemer via zijn aansluitingspunt aan het aardgasvervoersnet zonder financiële prestatie of compensatie laat afnemen, is geen beheerder van een gesloten industrieel net;
58° " gebruiker van een gesloten industrieel net " : een eindafnemer aangesloten op een gesloten industrieel net;
59° " transactie " : alle verrichtingen die leiden tot een controlewijziging van de beheerder van het aardgasvervoersnet en die van aard zijn om de naleving van de eisen van onafhankelijkheid van de artikel en 8/3 tot 8/6 en 15/1, § 2 in het gedrang te brengen en die met toepassing van artikel 8, § 4bis aan de Commissie moeten worden meegedeeld,
60° [12 "interconnector": een vervoersleiding die een grens tussen lidstaten overschrijdt of overspant met de bedoeling de nationale vervoersnetten van die lidstaten aan elkaar te koppelen, of een vervoersleiding tussen een lidstaat en een derde land tot aan het grondgebied van de lidstaten of tot aan de territoriale wateren van die lidstaat;]12
[6 60° bis: "beheerder van een interconnector": een natuurlijke of rechtspersoon die het beheer van een interconnector verzorgt en aangewezen is overeenkomstig artikel 8/1bis.]6
61° " aardgasderivaat " : een financieel instrument, bedoeld in de bepalingen die de punten 5, 6 en 7 van deel C van bijlage I bij Richtlijn 2004/39/EG van het Europees Parlement en de Raad van 21 april 2004 betreffende markten voor financiële instrumenten omzetten, wanneer het genoemde instrument betrekking heeft op aardgas;
62° " variabele energieprijs " : de prijs van de energiecomponent binnen een variabel contract die de leverancier aanrekent aan huishoudelijke eindafnemers en K.M.O.'s en die met regelmatige tussenpozen geïndexeerd wordt op basis van een contractueel overeengekomen indexeringsformule (exclusief nettarieven, taksen en heffingen);
63° [11 kmo's : de eindafnemers met een jaarlijks verbruik van minder dan 100 MWh gas voor het geheel, per eindafnemer, van hun toegangspunten op het transmissie-/vervoersnet en/of distributienet.]11 [4 ;]4 ]2
[4 64° "voorwetenschap" : elke voorwetenschap in de betekenis van artikel 2, (1), van de Verordening (EU) nr. 1227/2011;
65° "marktmanipulatie" : elke marktmanipulatie in de betekenis van artikel 2, (2), van de Verordening (EU) nr. 1227/2011;
66° "poging tot markmanipulatie" : elke poging tot marktmanipulatie in de betekenis van artikel 2, (3), van de Verordening (EU) nr. 1227/2011;
67° "Voor groothandel bestemde energieproducten" : elk voor de groothandel bestemd energieproduct in de betekenis van artikel 2, (4), van de Verordening (EU) nr. 1227/2011;
68° "verbruikscapaciteit" : de verbruikscapaciteit in de betekenis van artikel 2, (5), van de Verordening (EU) nr. 1227/2011;
69° "groothandelsmarkt voor energie" : de groothandelsmarkt voor energie in de betekenis van artikel 2, (6), van de Verordening (EU) nr. 1227/2011;]4
[4 70° "bebouwde grond" : de grond waarop zich een gebouw bevindt dat hoofdzakelijk of uitsluitend als functie heeft om personen op duurzame wijze in onder te brengen;
71° "niet bebouwde grond" : elke andere grond dan deze bedoeld in 70° ;
```

### pipelines-act-1965 p-f833bfac94260ffd2dc02151 (cited by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
72° "ondoordringbare muur" : de muur die bestemd is om de toegang tot een private grond te verhinderen;
73° "ondoordringbare omheining" : de omheining gelijkwaardig aan een muur bestemd om de toegang tot een private grond te verhinderen. De omheiningen van weilanden, velden of bossen worden, ongeacht het gebruikte materiaal, niet beschouwd als ondoordringbare omheiningen.]4
[7 74°[17 ...]17
75° [17 ...]17
[8 76° [17 ...]17
[7 77° [17 ...]17
78° [17 ...]17
[10 79° "netten voor warmtevoorziening op afstand": geheel van leidingen voor de warmtevoorziening vanuit een centrale productie-installatie om het verwarmen van gebouwen en de levering van huishoudelijk warm water te garanderen;]10
[13 80° "actief product" : het aanbod van een energieleveringscontract aan huishoudelijke afnemers en/of kmo's dat door hen kan worden onderschreven via de website of app van de leverancier en/of via prijsvergelijkers, al dan niet aangevuld met andere publieke kanalen;
81° "goedkoopste equivalent product" : het aanbod van een standaardcontract voor levering van aardgas aan huishoudelijke afnemers en/of kmo's dat de laagste prijs draagt binnen het gamma van de leverancier en dat dezelfde kenmerken heeft als het lopende contract van de afnemer, met name op het vlak van vaste of variabele prijs, duurtijd van de overeenkomst in geval van een bepaalde duur, diensten die zijn inbegrepen in de overeenkomst, exclusief online of niet, groene of grijze energie;]13
[14 82° "reserveprijs": de minimumprijs waartegen de beheerder van de opslaginstallatie voor aardgas akkoord gaat om de opslagcapaciteit te verkopen en waartegen hij de veiling start;
83° "Verordening (EU) 2017/1938": Verordening (EU) 2017/1938 van het Europees Parlement en de Raad van 25 oktober 2017 betreffende maatregelen tot veiligstelling van de gasleveringszekerheid en houdende intrekking van Verordening (EU) nr. 994/2010;]14
[15 84° "vaste vergoeding": forfaitaire vergoeding voor administratieve kosten of abonnementskosten die leveranciers of tussenpersonen kunnen aanrekenen aan eindafnemers;
85° "warmtebedrijf": elke natuurlijke of rechtspersoon die via netten voor warmtevoorziening op afstand warmte levert.]15
(NOTA : bij arrest nr 117/2013 van 07-08-2013 (B.S. 27-09-2013, eerste editie, p. 68336-68380), heeft het Grondwettelijk Hof de woorden « in de eerste plaats » en « , dat geen huishoudelijke afnemers bevoorraadt » in artikel 1, 56° vernietigd en de tweede zin in artikel 1, 57° vernietigd)
----------
(1)<W 2011-06-11/13, art. 2, 028; Inwerkingtreding : 11-07-2011>
(2)<W 2012-01-08/02, art. 55, 029; Inwerkingtreding : 21-01-2012>
(3)<W 2014-03-26/06, art. 2, 034; Inwerkingtreding : 01-04-2014>
(4)<W 2014-05-08/23, art. 19, 035; Inwerkingtreding : 14-06-2014>
```

### pipelines-act-1965 p-5602acb4b04c73924e25b6e3 (context by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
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
```

### pipelines-act-1965 p-819c7dab541423cbc8eb333a (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Art. 8/7. [1 Onder voorbehoud van artikel 4 worden alle vervoerinstallaties, ongeacht de begunstigde ervan, en alle werken uitgevoerd voor de aanleg en de uitbating van deze installaties, op onweerlegbare wijze geacht van openbaar nut te zijn.
De Koning bepaalt de nadere regels van het eerste lid van dit artikel.]1
----------
(1)<Ingevoegd bij W 2014-05-08/23, art. 22, 035; Inwerkingtreding : 01-03-2017>
```

### pipelines-act-1965 p-cc91632bf9e2dcbf906b81a5 (cited by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Art. 9.De (houder van een vervoervergunning) heeft het recht alle werken uit te voeren, onder, op of boven het openbaar domein, die nodig zijn voor de oprichting, de werking en het onderhoud in goede staat van de gasvervoerinstallaties. Deze werken moeten worden uitgevoerd overeenkomstig (de voorwaarden die in de vervoervergunning zijn vermeld), en met inachtneming van alle ter zake geldende wets- en verordeningsbepalingen. <W 1999-04-29/43, art. 8, 003; Inwerkingtreding : 05-06-2002>
Wanneer 's lands belang het vereist, heeft de Koning het recht de ligging of het tracé van de gasvervoerinstallatie en de desbetreffende werken te doen wijzigen. De kosten van deze wijzigingen komen ten laste van degene die de gasvervoerinstallatie exploiteert.
Ditzelfde recht bezitten ook de Staat, de provincie en de gemeente ten aanzien van de gasvervoerinstallaties op hun openbaar domein opgericht. De aldus verrichte wijzigingen geschieden op kosten van degene die de gasvervoerinstallatie exploiteert, indien zij zijn opgelegd hetzij terwille van de openbare veiligheid, hetzij terwille van de vrijwaring van het landschapsschoon, hetzij in het belang van een openbare dienst of van de waterlopen, kanalen en openbare wegen, hetzij wegens verandering in de toegangen tot de eigendommen gelegen langs de openbare weg. In de andere gevallen komen de kosten ten laste van de Staat, de provincie of de gemeente; deze laatste kunnen dan een voorafgaande prijsberekening vragen; als er onenigheid is over de prijs van de uit te voeren werken, kunnen zij ze zelf uitvoeren.
(NOTA : bij arrest nr 08/2016 van 21-01-2016 (B.St. 17-03-2016, p. 18178), heeft het Grondwettelijk Hof het achtste tot elfde lid van artikel 9 vernietigd, ingevoegd bij artikel 23 van W 2014-05-08/23, in zoverre zij van toepassing zijn op het openbaar domein bedoeld in artikel 6, § 1, X, eerste lid, 1° tot 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen)
```

### pipelines-act-1965 p-d8a992b53d90a8d0e00b9176 (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Art. 10.Na onderzoek kan de Koning van openbaar nut verklaren het oprichten van een gasvervoerinstallatie onder, op of boven [1 het geheel of een deel van de private niet bebouwde gronden en die niet volledig omsloten zijn met een ondoordringbare muur of omheining]1.
Deze verklaring van openbaar nut verleent aan (de houder van een vervoervergunning), ten voordele van wie zij wordt gedaan, het recht gasvervoerinstallaties op te richten onder, op of boven deze private gronden, het toezicht op deze installaties te houden en de werken uit te voeren die nodig zijn voor de werking en het onderhoud ervan, onder de voorwaarden welke in die verklaring zijn genoemd. <W 1999-04-29/43, art. 8, 003; Inwerkingtreding : 05-06-2002>
[1 met de uitvoering van de werken van aanleg van de vervoerinstallatie mag slechts een aanvang worden genomen]1 twee maanden nadat de belanghebbende eigenaars en huurders op de hoogte zijn gebracht bij ter post aangetekend schrijven.
----------
(1)<W 2014-05-08/23, art. 24, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1°)>
```

### pipelines-act-1965 p-c47fc768b94e8c3962c1ae22 (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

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
Dossiernummer : 1965041230
Naar boven
Naar boven
```

### pipelines-act-1965 p-87b9a7e1ae44ef51c2ebc0cc (cited by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Titel
1965041214
12 APRIL 1965. - Wet betreffende het vervoer van gasachtige produkten en andere door middel van leidingen. (NOTA : opgeheven voor het Waalse Gewest, wat betreft de milieubescherming voor de in het decreet van 11 maart 1999 betreffende de milieuvergunning bedoelde inrichtingen, bij DWG 1999-03-11/39, art. 175; Inwerkingtreding : 01-10-2002) (NOTA : Art. 9 ; 13 ; 15/1 gewijzigd met ingang op een onbepaalde datum bij W 2014-05-08/23, art. 23; 27; 28, 035; Inwerkingtreding : onbepaald ) (NOTA : Raadpleging van vroegere versies vanaf 23-09-1987 en tekstbijwerking tot 20-07-2026)
Publicatie: 7 mei 1965
Nummer: 1965041214
bladzijde: 5260
Dossiernummer: 1965-04-12/30
Inwerkingtreding : 17 juni 1965
67 gearchiveerde versies
185 uitvoeringbesluiten
```

### pipelines-act-1965 p-7aecb89bbd5086c5ac79e779 (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Inhoudstafel
HOOFDSTUK I. - Definities.
```

### pipelines-act-1965 p-12e29a511cc5fc53a9f5da48 (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281, lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 15/28. [1 Onverminderd artikel 15/26, § 4 kan de Federale Overheidsdienst Financiën, bij ontstentenis van betaling of laattijdige betaling van het bedrag bedoeld in artikel 15/26, § 1 de beheerder van het aardgasvervoersnet, na hem te hebben gehoord of naar behoren te hebben opgeroepen, een verhoging van de bijdrage opleggen van maximum 10 % van het bedrag bedoeld in artikel 15/26, § 2. Deze verhoging wordt ingevorderd zoals de bijdrage bedoeld in artikel 15/26, § 1.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 20, 058; Inwerkingtreding : 30-12-2022>
HOOFDSTUK V. - [1 Uitvoering van de wet, de veiligheidsregels en Technische Codes voor de vervoerinstallaties]1
----------
(1)<W 2014-05-08/23, art. 33, 035; Inwerkingtreding : 14-05-2016>
```

### pipelines-act-1965 p-21ff3b2bb7fa13d8b42af425 (cited by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281, lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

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

### pipelines-act-1965 p-d97d61ab7b28f7dd6632fde3 (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281, lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
6° (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002, voorzover art. 15/3 invoegt in deze wet>
7° de [2 schadebedingen]2 die mogen worden gesteld in geval van niet-nakoming van de verbintenissen inzake gasvervoer;
(8° de voorschriften die moeten worden in acht genomen door eenieder die, in de nabijheid van vervoerinstallaties door middel van leidingen, werken uitvoert, doet uitvoeren of beoogt uit te voeren.) [1 Deze voorschriften kunnen veiligheidsverplichtingen voorzien ten laste van de natuurlijke en rechtspersonen die werken uitvoeren in de nabijheid van leidingen, zonder afbreuk te doen aan de bepalingen van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten.]1 <W 1987-07-28/34, art. 1, 002; Inwerkingtreding : 1987-10-03>
De Koning bepaalt ook de schaal van de maximumretributies die de Staat, de provincie of de gemeente, overeenkomstig artikel 13, als vergoeding voor de bezetting van zijn openbaar of privaat domein mag heffen, alsmede de schaal van de minimumuitkeringen die krachtens hetzelfde artikel aan private personen verschuldigd zijn.
----------
(1)<W 2014-05-08/23, art. 34, 035; Inwerkingtreding : 14-05-2016>
(2)<W 2022-04-28/25, art. 32, 057; Inwerkingtreding : 01-01-2023>
```

### pipelines-act-1965 p-10ffbbab1c1f6c49001eecea (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
----------
(1)<W 2014-05-08/23, art. 35, 035; Inwerkingtreding : 14-05-2016>
```

### pipelines-act-1965 p-b5ffa2b7f18fd23bd3d7e4b3 (cited by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 17/1. [1 § 1. De vervoerinstallaties moeten worden ontworpen, gebouwd, geëxploiteerd en buiten gebruik gesteld overeenkomstig de regels voorzien in artikelen 16 en 17.
De houder van een vervoervergunning bouwt, exploiteert, onderhoudt, ontwikkelt en stelt een vervoerinstallatie buiten gebruik op een economische en veilige wijze en zet de redelijke middelen in om de veiligheid van goederen en personen te verzekeren, met respect voor het milieu.
§ 2. De verplichtingen voorzien in § 1 van dit artikel worden in hoofde van de houder van een vervoervergunning als voldaan beschouwd wanneer deze laatste deze wet en de uitvoeringsbesluiten voorzien in artikelen 16 en 17 van de wet alsook de vervoervergunning(en) naleeft.
Zonder afbreuk te doen aan de verplichtingen in hoofde van de betrokkenen bij de uitvoering van werken in de nabijheid van vervoerinstallaties bedoeld in het koninklijk besluit van 21 september 1988, moeten de vervoerinstallaties aan de interne en externe belastingen kunnen weerstaan waaraan zij kunnen worden onderworpen in normale bedrijfsomstandigheden zoals beschreven in de Technische Codes. Deze verplichting van de houder van de vervoervergunning is een middelenverbintenis.]1
----------
(1)<Ingevoegd bij W 2014-05-08/23, art. 36, 035; Inwerkingtreding : 14-05-2016>
```

### pipelines-act-1965 p-2f9ca5aeefd788a3ff215383 (cited by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 17/2.[1 § 1. De volgende personen worden bestraft met een administratieve geldboete van 50 tot 20.000 euro :
1° zij die zich verzetten tegen de onderzoeken en naspeuringen die krachtens deze wet plaatsvinden, zij die weigeren de informatie te verstrekken die zij krachtens deze wet verplicht zijn aan te leveren of zij die hen opzettelijk onjuiste of onvolledige informatie geven;
2° zij die de bepalingen van deze wet of een van de uitvoeringsbesluiten ervan die genomen zijn op basis van de artikelen 16 en 17 overtreden.
In geval van samenloop van inbreuken worden de bedragen van de administratieve boetes bij elkaar opgeteld, zonder dat hun totaal het vierdubbele van het maximum voorzien in het eerste lid kan overschrijden.
De ondernemingen zijn burgerlijk aansprakelijk voor de geldboetes waartoe hun beheerders, zaakvoerders of mandatarissen voor dergelijke inbreuken veroordeeld worden.
§ 2. Onverminderd de bevoegdheden van de officieren van gerechtelijke politie wijst de Koning de ambtenaren van de Overheidsdienst Economie, K.MO., Middenstand en Energie aan die bevoegd zijn om de inbreuken op deze wet en op de besluiten die in uitvoering ervan genomen zijn op te sporen en vast te stellen. Hun processen-verbaal zijn rechtsgeldig tot bewijs van het tegendeel.
[2 § 2/1. Wanneer is vastgesteld dat een handeling een inbreuk op deze wet of één van haar uitvoeringsbesluiten vormt, kunnen de ambtenaren bedoeld in paragraaf 2, een waarschuwing richten tot de overtreder waarbij die tot stopzetting van de handeling wordt aangemaand, overeenkomstig artikel XV.31 van het Wetboek van economisch recht.]2
§ 3. De daartoe gemachtigde agenten kunnen na inzage van de processen-verbaal waarin een inbreuk op de bepalingen van deze wet zijn vastgesteld en die zijn opgesteld door de agenten bedoeld in § 2, de overtreders voorstellen een som te betalen die bepaald wordt met toepassing van § 1, waardoor de openbare vordering teniet wordt gedaan. De betalings- en inningsmodaliteiten worden door de Koning bepaald.
§ 4. De natuurlijke of rechtspersoon aan wie een administratieve geldboete wordt opgelegd kan binnen de door de Koning bepaalde termijn voor betaling van de geldboete, bij de rechtbank van eerste aanleg van Brussel beroep aantekenen tegen de beslissing om een geldboete op te leggen.
Het beroep wordt ingediend via verzoekschrift op tegenspraak op basis van de artikelen 1034bis en volgens van het Gerechtelijk Wetboek.
Het beroep schorst de uitvoering van de beslissing.
De voorschriften van het eerste boek van het Strafwetboek zijn van toepassing, met inbegrip van Hoofdstuk VII en artikel 85.]1
----------
(1)<Ingevoegd bij W 2014-05-08/23, art. 37, 035; Inwerkingtreding : 14-06-2014>
(2)<W 2023-11-05/07, art. 64, 062; Inwerkingtreding : 21-12-2023>
HOOFDSTUK VI. - (Sancties). <W 1999-04-29/43, art. 18; Inwerkingtreding : 24-10-2000>
```

### pipelines-act-1965 p-c77c30827c443fddf28b42cf (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 20. Onverminderd de toepassing van de straffen bepaald bij de artikelen 271 tot 274 van het Strafwetboek wordt gestraft met gevangenisstraf van acht dagen tot één maand en met geldboete van [1 2,48 euro tot 2.478,94 euro]1, of met een van die straffen alleen, hij die de in artikel 18 genoemde officieren of ambtenaren opzettelijk belemmert of hindert in de uitvoering van de aldaar bepaalde opdrachten. In geval van herhaling wordt de geldboete verdubbeld en wordt de overtreder gestraft met gevangenisstraf van vijftien dagen tot drie jaar.
De bepalingen van het Eerste Boek van het Strafwetboek met inbegrip van hoofdstuk VII en artikel 85 zijn toepasselijk op de in het eerste lid bedoelde overtredingen.
----------
(1)<W 2012-01-08/02, art. 100, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-act-1965 p-2f7609c7d50a594ee00b7c08 (cited by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 20/1.<Ingevoegd bij W 1999-04-29/43, art. 21; Inwerkingtreding : onbepaald , Inwerkingtreding : 22-09-2001, dat artikel 20/1, § 1, 2° van deze wet invoegt, wat betreft de inbreuken op de bepalingen genomen in uitvoering van de artikelen 15/3 en 15/5 § 4 en Inwerkingtreding : 05-06-2002, betreffende de inbreuken op artikel 3 van deze wet > § 1. Worden gestraft met gevangenisstraf van één maand tot één jaar en met geldboete van [1 1,24 tot 495,79 euro]1 of met één van deze straffen alleen :
1° zij die de verificaties en onderzoeken van de Commissie (...) krachtens deze wet hinderen, weigeren hun informatie te verstrekken die zij gehouden zijn mee te delen krachtens deze wet, of hun bewust verkeerde of onvolledige informatie verstrekken; <W 2007-03-16/32, art. 8, 018; Inwerkingtreding : 05-04-2007>
2° zij die de bepalingen van de artikelen 3, 15/3 en 15/5, § 4 overtreden.
§ 2. De Koning kan strafsancties bepalen voor inbreuken op de bepalingen van de uitvoeringsbesluiten van deze wet die Hij aanduidt. Deze strafsancties mogen een gevangenisstraf van zes maanden en een geldboete van [1 495,79 euro]1 niet overschrijden.
§ 3. De bepalingen van het eerste boek van het Strafwetboek zijn van toepassing op de inbreuken bepaald in §§ 1 en 2. De vennootschappen zijn burgerlijk aansprakelijk voor de geldboeten waarvoor hun bestuurders, zaakvoerders of lasthebbers wegens dergelijke inbreuken worden veroordeeld.
(NOTA : Inwerkingtreding van § 1, 1°, en §§ 2 en 3 vastgesteld op 24-10-2000 door KB 2000-09-21/34, art. 2, 1°)
----------
(1)<W 2012-01-08/02, art. 101, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-act-1965 p-b8614dc5b71d595161424522 (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 20/1bis. [1 Elke overtreding op de door deze wet en de uitvoeringsbesluiten ervan uitgevaardigde vertrouwelijkheidsregels wordt bestraft met de straffen bepaald bij artikel 458 van het Strafwetboek. De bepalingen van Boek I van het Strafwetboek, met inbegrip van hoofdstuk VII en artikel 85, zijn van toepassing.]1
----------
(1)<Ingevoegd bij W 2012-01-08/02, art. 102, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-works-royal-decree-1988 p-cfa2db442a03726a42c2d2b1 (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 8.[1 De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.]1
----------
(1)<KB 2019-04-22/17, art. 8, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-23a10ca2bb29e9230b5493b4 (cited by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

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

### pipelines-works-royal-decree-1988 p-23be97f8ecf0ecb2ea793b70 (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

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

### pipelines-act-1965 p-dfbde299ea804137a1d591a7 (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 18.<W 2008-12-22/32, art. 68, 023; Inwerkingtreding : 29-12-2008> § 1. Onverminderd de bevoegdheden van de officieren van gerechtelijke politie, wijst de Koning de ambtenaren van de Federale Overheidsdienst Economie, KMO, Middenstand en Energie aan die bevoegd zijn om de overtredingen bedoeld in artikel 19 en 20/1 op te sporen en vast te stellen; hun proces-verbaal heeft bewijskracht tot het tegenbewijs wordt geleverd.
De in het eerste lid bedoelde ambtenaren kunnen :
1° gebouwen, werkplaatsen en hun aanhorigheden tijdens de openings- of werkuren betreden, wanneer dat voor de uitoefening van hun opdracht noodzakelijk is;
2° alle dienstige vaststellingen doen, zich documenten, stukken, boeken en voorwerpen die bij de opsporing en vaststelling nodig zijn, doen vertonen en die in beslag nemen.
Wanneer deze handelingen de kenmerken van een huiszoeking vertonen, mogen ze door de in het eerste lid bedoelde ambtenaren enkel worden gesteld met machtiging van de onderzoeksrechter of de voorzitter van de rechtbank van eerste aanleg die daartoe bij verzoekschrift is aangezocht.
§ 2. De Koning wijst de ambtenaren van de Federale Overheidsdienst Economie, KMO, Middenstand en Energie aan die belast zijn met de administratieve controle op de naleving van deze wet en haar uitvoeringsbesluiten.
§ 3. Onverminderd artikel 8 van het Wetboek van Strafvordering, wijst de Koning de leden van het Directiecomité en de personeelsleden van de Commissie aan die bekleed zijn met de hoedanigheid van officier van gerechtelijke politie.
De leden bedoeld in het voorgaande lid zijn bevoegd om inbreuken op [1 het artikel [2 15/14, § 2, tweede lid, 5° bis]2, 12° en 13°, 16° tot 18°, 20°, 23° en 25°, op het artikel 15/14bis, op het artikel 15/14ter, op het artikel 15/16, § 1, [2 evenals op artikelen 3, 4 en 5 van de Verordening (EU) nr. 1227/2011]2 wat betreft de uitvoering van de opdrachten van de commissie bedoeld in het artikel [2 15/14, § 2, tweede lid, 5° bis]2, 12° en 13°, 16° tot 18°, 23° en 25°, op het artikel 15/14bis, op het artikel 15/14ter en op het artikel 15/16, § 1bis]1, van deze wet en op de uitvoeringsbesluiten ervan op te sporen en vast te stellen, door middel van processen-verbaal die bewijs opleveren tot het tegendeel. Hiertoe kunnen zij :
1° gebouwen, werkplaatsen en hun aanhorigheden tijdens de openings- of werkuren betreden, wanneer zulks voor de uitoefening van hun opdracht noodzakelijk is;
2° alle dienstige vaststellingen doen, zich documenten, stukken, boeken en voorwerpen die bij de opsporing en vaststelling van inbreuken nodig zijn, doen vertonen en die in beslag nemen;
3° alle inlichtingen verzamelen en alle geschreven of mondelinge verklaringen of getuigenissen afnemen;
4° bijstand verlenen in het kader van de uitvoering van de beslissingen van de Commissie.
[2 Om de toepassing van de artikelen 3, 4 en 5 van de Verordening (EU) nr. 1227/2011 te garanderen kan de commissie eisen dat haar, in het kader van en met het oog op het onderzoek, bestaande overzichten van telefoon- en dataverkeer worden bezorgd.]2
Wanneer die daden de kenmerken van een huiszoeking dragen, mogen ze alleen met toepassing van de artikelen 87 tot 90 van het Wetboek van Strafvordering worden ingesteld.
[2 Wanneer de handelingen de kenmerken hebben van het afluisteren van telefoonverkeer, kunnen zij enkel gesteld worden met toepassing van de artikelen 90ter tot 90decies van het Wetboek van strafvordering.
Wanneer een persoon een verklaring of gelijk welke schriftelijke of mondelinge getuigentis aflegt overeenkomstig § 3, tweede lid, 2°, wordt hij bijgestaan door een raadsman.]2
De leden bedoeld in het eerste lid, kunnen voor de uitvoering van hun opdrachten een beroep doen op de openbare macht en beschikken over alle middelen die aan de agenten van de openbare macht worden toegekend. Onverminderd de bijzondere wetten die de geheimhouding van de verklaringen garanderen, zijn de openbare besturen gehouden hun bijstand te verlenen aan deze leden in de uitoefening van hun opdrachten. De leden kunnen eveneens de bijstand vorderen van de overtreder of van zijn aangestelden.
De leden bedoeld in het eerste lid oefenen hun opdracht van officier van gerechtelijke politie uit volgens de regels bepaald door een koninklijk besluit overlegd in Ministerraad, op voorstel van de commissie. Zij leggen de eed af voor de Minister van Justitie, overeenkomstig de bepalingen in uitvoering van het decreet van 31 juli 1831. In hun hoedanigheid van officier van gerechtelijke politie, zijn zij onderworpen aan het toezicht van de procureur-generaal.
----------
(1)<W 2012-01-08/02, art. 97, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-act-1965 p-3e56931c129aa21cdc0b316e (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 18/6. [1 De artikelen XV.69, XV.71, XV.73 en XV.74 van het Wetboek van economisch recht zijn toepasselijk op de strafrechtelijke inbreuken bedoeld in artikel 18/4.]1
----------
(1)<Ingevoegd bij W 2023-11-05/07, art. 70, 062; Inwerkingtreding : 21-12-2023>
```

### pipelines-act-1965 p-60d3ca0162820a8fb22442f2 (cited by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 19. Overtreding (van artikel 22) van deze wet en van de besluiten gesteld tot uitvoering van deze wet wordt gestraft met gevangenisstraf van acht dagen tot een maand en met geldboete van [1 2,48 euro tot 2.478,94 euro ]1, of met één van die straffen alleen. In geval van herhaling wordt de geldboete verdubbeld en wordt de overtreder gestraft met gevangenisstraf van vijftien dagen tot drie jaar. <W 1999-04-29/43, art. 20, 003; Inwerkingtreding : 05-06-2002>
De bepalingen van het Eerste Boek van het Strafwetboek met inbegrip van hoofdstuk VII en artikel 85 zijn toepasselijk op de in het eerste lid bedoelde overtredingen.
De artikelen 523 en 525 van het Strafwetboek zijn toepasselijk op de opzettelijke beschadiging of vernieling van eender welke gasvervoerinstallatie.
----------
(1)<W 2012-01-08/02, art. 98, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-act-1965 p-ba6a0cbb4b4516e1cb61d956 (context by lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4)

```text
Art. 19bis. [1 De aardgasondernemingen aan de Algemene Directie Energie, op straffe van dwangsom van een maximumbedrag van 1 % van de jaaromzet van de betrokken activiteit in België, alle informatie mede die ze nodig heeft voor de uitoefening van zijn opdrachten krachtens deze wet.]1
----------
(1)<Ingevoegd bij W 2012-01-08/02, art. 99, 029; Inwerkingtreding : 21-01-2012>
```

### ores-gas-connection-regulation-2014 p-2659f5d527a56564ad27c875 (cited by lk-ae5b90a3-8dde-4fcd-b23b-16412aac8474, lk-df80d045-18eb-4208-b816-cbbd10fe8a13, lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

```text
du raccordement, aux frais du propriétaire de l’immeuble.
Il incombe à l’URD ou le cas échéant au propriétaire de l'immeuble concerné d'informer
immédiatement le GRD de toute avarie, dommage, altération ou inadaptation aux prescriptions
légales qu'il est raisonnablement en mesure de constater. A défaut d’une telle notification par l’URD
ou le cas échéant le propriétaire de l'immeuble concerné, ou en cas de notification tardive pour
remédier efficacement à toute avarie, dommage, altération ou inadaptation constatée, la
responsabilité du GRD ne peut être engagée sans préjudice des actions et constatations auxquelles
le GRD est légalement tenu.
Les installations de l’URD ou le cas échéant du propriétaire de l’immeuble concerné ne peuvent
occasionner aucun dommage de quelque nature que ce soit au GRD ou à des tiers. L’URD ou le cas
échéant le propriétaire de l’immeuble concerné est tenu de réaliser, à ses frais, l’ensemble des
travaux requis pour assurer la mise en conformité de ses installations au regard des exigences en
matière de protection des personnes et des biens.
Sans préjudice des dispositions légales et/ou réglementaires en la matière, l’URD ou le cas échéant
le propriétaire de l’immeuble concerné est tenu de se concerter avec le GRD si le réseau de
distribution risque d’être endommagé à l’occasion de travaux qu’il envisage à proximité du
raccordement.
L’URD ou le cas échéant le propriétaire de l’immeuble est tenu d’informer les tiers de l’existence des
installations de raccordement que ce soit à l’occasion de travaux ou de la modification des droits réels
sur l’immeuble comme par exemple une cession immobilière.
```

### ores-gas-connection-regulation-2014 p-98082d1ca5e5346e73a17eb1 (cited by lk-ae5b90a3-8dde-4fcd-b23b-16412aac8474, lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

```text
En cas de sinistre de l'immeuble, il incombe à l’URD ou le cas échéant au propriétaire de l’immeuble
concerné de signaler à sa compagnie d'assurance les détériorations survenues au raccordement.
IV.g. Dommages résultant des travaux de raccordement
Conformément à l’article 25sexies du Décret, le GRD est tenu à réparation des dommages causés
par les travaux auxquels il a procédé lors de l'établissement ou de l'exploitation de ses installations,
ainsi qu'à l'indemnisation des dommages causés à des tiers, soit du fait de ces travaux, soit de
l'utilisation du fonds grevé de la servitude; les indemnités du chef des dommages causés sont
entièrement à charge de ce gestionnaire; elles sont dues aux personnes qui subissent ces
dommages; leur montant est déterminé soit à l'amiable, soit par les tribunaux
IV.h. Enlèvement du raccordement
Tout raccordement peut être enlevé par le GRD sur demande écrite par lettre recommandée du
propriétaire du bien immeuble et après vérification par le GRD que plus aucun utilisateur du réseau
de distribution n’en fasse encore usage.
Seul le GRD ou un entrepreneur mandaté par ce dernier peut enlever la partie du raccordement et
des équipements qui sont sa propriété. Avant l’enlèvement il vérifiera que plus aucun URD n’en fasse
encore l’usage.
Le GRD a le droit, pour des raisons de sécurité ou de fraude, ou si le raccordement n’a plus été utilisé
depuis plus d’un an, d'enlever ou de déconnecter, aux frais de l’URD, tout raccordement, après en
avoir averti le propriétaire de l'immeuble
Les frais et les coûts d’enlèvement d’un raccordement exécuté soit à la demande écrite de l’URD, à la
```

### ores-gas-connection-regulation-2014 p-1477f30d22ccc14c50cab5a0 (cited by lk-ae5b90a3-8dde-4fcd-b23b-16412aac8474, lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

```text
demande écrite du propriétaire de l’immeuble concerné si aucun URD ne fait usage du raccordement,
soit conformément à une notification faite par le GRD au propriétaire au cas où l’URD ne fait plus
usage du raccordement depuis plus d’un an, sont à charge du propriétaire de l’immeuble concerné.
Lorsque l’enlèvement est effectué à la demande de l’URD, les frais de déconnexion d’un
raccordement, ainsi que les frais de remise en état initial des locaux, des voies d’accès et des terrains
situés dans la propriété de l’URD ou du propriétaire de l’immeuble concerné après cet enlèvement
sont à la charge de l’URD. Le GRD est également tenu de réaliser les travaux susvisés avec la
prudence requise afin de limiter les risques de dégâts à concurrence de ceux strictement nécessaires
à la réalisation des travaux.
IV.i. Modification des caractéristiques du raccordement ou des installations intérieures
L’URD prend contact avec le GRD avant de réaliser d’éventuelles adaptations de ses installations et
l’informe des modifications qui peuvent avoir une influence sur le raccordement ou le cas échéant sur
les conditions de prélèvement. A défaut de communiquer une telle information, la responsabilité du
GRD ne pourra pas être engagée pour les défectuosités et les dommages qui ont pour origine ces
modifications techniques.
L’URD s'engage à informer le GRD dans les plus brefs délais de toute modification des
caractéristiques de prélèvement ou d’injection de ses installations ou de tout autre fait pertinent.
En cas de modification des caractéristiques de prélèvement, ou en cas de modifications imputables à
l’URD des conditions qui prévalaient lors de la demande de raccordement, le GRD modifie le
raccordement aux frais de l’URD afin de préserver la sécurité, les possibilités de surveillance et
```

### ores-gas-connection-regulation-2014 p-8a744600f7d05cd998042faa (context by lk-ae5b90a3-8dde-4fcd-b23b-16412aac8474)

```text
d’entretien aisé du raccordement, le fonctionnement correct des appareils et accessoires du
raccordement et le relevé aisé des dispositifs de comptage.
Le renouvellement de l’ensemble des équipements de raccordement en raison de modifications des
installations de l'URD ou du propriétaire de l’immeuble est à charge de ces derniers.
Les frais qui résultent de ces modifications, y compris le cas échéant ceux relatifs au renouvellement
de l’ensemble des équipements, sont à charge de l’URD ou du propriétaire de l'immeuble.
IV.j. Inspections et essais
L’URD qui souhaite procéder à des essais sur ses installations ou faire procéder par le GRD à des
essais sur le dispositif de comptage faisant partie de son raccordement doit obtenir l’accord préalable
et écrit du GRD si ces essais peuvent vraisemblablement avoir une incidence non négligeable sur le
réseau, sur le raccordement ou sur les installations d’un autre URD.
Toute demande émanant d’un URD qui vise à procéder à des essais sur ses propres installations doit
être motivée et mentionner les données techniques relatives aux essais demandés, leur nature, la
procédure envisagée, la planification et les installations sur lesquelles les essais devront être
effectués.
Toute demande émanant d’un URD qui vise à faire procéder par le GRD à des essais sur des
installations du raccordement doit être motivée et mentionner les données techniques relatives aux
essais demandés ainsi que les installations sur lesquelles les essais devraient être effectués.
Dès réception d’une telle demande, le GRD apprécie, sur la base des données qu’elle contient, son
opportunité. Il autorise, le cas échéant, les essais demandés et approuve la procédure (e.a. quant à
```

### ores-gas-connection-regulation-2014 p-58a6bc8b1d19e2083b736af4 (context by lk-df80d045-18eb-4208-b816-cbbd10fe8a13)

```text
La percée du mur de l'immeuble peut être confiée aux soins de l’URD ou du propriétaire de l'immeuble
selon les dispositions du R.T. GAZ, et le cas échéant les indications du GRD.
La percée dans le mur doit être obturée soit par l’URD soit par le propriétaire de l'immeuble, de manière
à la rendre étanche à l’eau et au gaz, sauf dans le cas où le GRD offre cette prestation.
En dehors des immeubles bâtis en domaine privé et jusqu’ y compris 1 mètre de la percée du mur, le
GRD peut demander à l’URD la pose de la conduite de raccordement suivant les prescriptions du
GRD ou la pose d’une gaine en attente pour placer la future conduite de raccordement.
L'orifice de passage du branchement ne peut être utilisé pour d'autres canalisations.
III.c.6. Contrat de fourniture, code EAN
Avant la mise en service du raccordement, l’URD a l’obligation de conclure un contrat de fourniture avec
un Fournisseur titulaire d’une licence en Région wallonne. Le Fournisseur l’enregistre informatiquement
dans le registre d’accès du GRD (Move-in). Sous réserve des dispositions reprises notamment sous le
présent article III. et sous l’article VIII, un raccordement n’est mis en service qu’après l’enregistrement
du Fournisseur de l’URD dans le registre d’accès tenu par le GRD.
Le GRD attribue un code EAN au point d’accès. Un point d’accès ne peut concerner qu’un seul URD.
Le GRD veille à l’existence pour chaque raccordement d’un Fournisseur et d’un affréteur. Le client
final peut avoir pour un point d'accès plusieurs fournisseurs titulaires d'une licence de fourniture
valable. Pour ce faire, il doit passer un contrat avec un des fournisseurs pour qu’il assume toutes les
obligations imposées par le R.T. Gaz. La responsabilité du gestionnaire du réseau de distribution se
limite à la mesure globale, le fournisseur principal se chargeant lui-même de répartir les
```

### ores-gas-connection-regulation-2014 p-c97651b46759f330a4fc97fa (cited by lk-df80d045-18eb-4208-b816-cbbd10fe8a13)

```text
consommations entre les fournisseurs du point d’accès. Cette disposition n'est applicable que lorsque
le débit est mesuré. La désignation du ou des fournisseurs doit avoir une durée minimale de 3 mois.
III.c.7. Dispositions particulières
L’établissement d’un réseau privé, d’une conduite directe ou la revente de gaz à un tiers ne peut avoir
lieu qu’en respectant les conditions prévues par le Décret.
Les conditions et modalités éventuelles y afférentes figurent sur le site internet du GRD concerné ou
peuvent être obtenues après simple demande écrite.
IV. DISPOSITIONS RELATIVES A L’OUVRAGE DE RACCORDEMENT
IV.a. Contenu et propriété de l’ouvrage de raccordement
L’ouvrage de raccordement comporte l'ensemble des installations situées entre le réseau de
distribution existant et le Point d'accès. Il comprend la tuyauterie et ses accessoires ainsi que le cas
échéant le système de détente. L’éventuelle cabine de détente comprend tous les appareils
nécessaires à la détente, à la régulation, à la sécurité du poste et au comptage du gaz. Le dispositif
de comptage fait partie de l’ouvrage de raccordement, lui-même faisant partie du réseau de
distribution.
Sauf dérogation contractuelle, le GRD est exclusivement propriétaire du raccordement jusqu’au et y
compris le dispositif de comptage.
Sans préjudice de la situation existante et sauf dérogation contractuelle, le GRD est le propriétaire de
l’installation de détente, de régulation et de comptage.
Tout URD qui renonce à l’utilisation de son point d’accès (déménagement, cessation d’activités,...)
```

### ores-gas-connection-regulation-2014 p-ff3a578d47db1e14c5b70071 (context by lk-df80d045-18eb-4208-b816-cbbd10fe8a13)

```text
avertit son fournisseur au plus tôt, et si possible un mois à l’avance. Ce dernier informe le GRD en
vue de lui permettre la clôture des index et la mise hors service éventuelle du point d’accès. En cas
de déménagement vers un autre point d’accès, le fournisseur prévient également le gestionnaire du
réseau de distribution de la nouvelle adresse (index et mise en service du point d’accès). Un
formulaire permettant de transcrire ces informations et d’acter un relevé d’index contradictoire est mis
à disposition des URD par le fournisseur.
IV.b. Entretien et maintenance
Le GRD veille à la qualité et à la sécurité de fonctionnement des équipements du raccordement, pour
autant que les moyens, nécessaires et proportionnés à la bonne exécution de ses missions, dont il
doit se doter ou qui sont mis à sa disposition, ainsi que les informations qu’il reçoit, notamment de
l’URD, du fournisseur, du GRT (Gestionnaire du réseau de transport) et d’autres GRD le lui
permettent, et ce conformément au R.T.GAZ.
Chacune des Parties supporte la responsabilité et les coûts et charges pour le bon fonctionnement et
le maintien en état (entretien et réparation) des installations du raccordement qui sont leur propriété
(ou, dans le cas de l’URD qui n’est pas propriétaire de l’immeuble, des installations dont il a la
jouissance en accord avec le propriétaire).
L’URD ou le propriétaire de l'immeuble veille au bon état de fonctionnement et d'entretien des
installations en domaine privé, en ce compris la partie du raccordement qui est sa propriété ou sur
laquelle il dispose du contrôle effectif ou d’un droit de jouissance en accord avec le propriétaire de
l’immeuble et/ou le détenteur de droits réels.
```

### ores-gas-connection-regulation-2014 p-13cc891a98fd29f5359b73ee (context by lk-df80d045-18eb-4208-b816-cbbd10fe8a13)

```text
L’URD ou le propriétaire du bien concerné et/ou le détenteur de droits réels a l’obligation de prendre
toutes les précautions nécessaires et utiles pour éviter tout dommage au raccordement en domaine
privé et assume seul la responsabilité des accidents ou dommages pouvant survenir en raison de l’
existence ou de l’usage des dites installations, qu’elles soient ou non en service. L’URD se porte fort
pour le propriétaire du bien concerné et/ou le détenteur de droits réels.
L’URD informera ainsi le propriétaire du bien concerné et/ou le détenteur de droits réels de l’existence
et/ou du tracé d’un nouveau raccordement. Si nécessaire, il les mettra immédiatement en demeure
de prendre les précautions nécessaires pour éviter tout dommage. L’URD veille au bon état du
dispositif de comptage sous sa garde et à ce que celui-ci ne puisse être soumis à des influences
extérieures pouvant provoquer des dégradations du matériel ou des altérations des mesures.
L’URD ne peut, en aucune façon, modifier la position du dispositif de comptage de sa propre initiative.
L’URD ou le propriétaire de l'immeuble a également la garde des scellés placés par le GRD sur le
dispositif de comptage ou tout équipement de raccordement en général.
Sans préjudice des dispositions régionales en matière d’indemnisation, les frais et les coûts d’une
mise hors service, d’une remise en service ou de l’enlèvement d’un raccordement - à la demande
écrite du propriétaire du bien concerné (si aucun URD n’en fait usage) ou après notification par le
GRD au propriétaire (si l’URD n’en fait plus usage depuis plus d’un an) - sont à charge de l’URD ou
du propriétaire selon les cas. Les coûts de remise en état initial des locaux, des voies d’accès et des
terrains situés dans la propriété de l’URD (ou du propriétaire de l’immeuble) sont à charge du
propriétaire ou de l’URD
```

### ores-gas-connection-regulation-2014 p-388df628274d6eee5a393b92 (cited by lk-df80d045-18eb-4208-b816-cbbd10fe8a13)

```text
Le propriétaire de l’immeuble ou l’URD assume seul la responsabilité des accidents ou dommages
pouvant survenir en raison de l’existence ou de l’usage des installations intérieures du raccordement
qui sont leur propriété (ou, dans le cas de l’URD qui n’est pas propriétaire de l’immeuble, des
installations dont il a la jouissance en accord avec le propriétaire).
Le GRD est seul habilité à réaliser l’entretien de la partie du raccordement qui est sa propriété. Seul
le GRD ou un entrepreneur mandaté par ce dernier, peut placer, modifier, renforcer, déplacer ou
enlever la partie du raccordement et des équipements qui sont sa propriété. Pour ce faire, le GRD
agira conformément aux dispositions légales ou règlementaires en vigueur et conformément aux
prescriptions qui lui sont propres.
En ce qui concerne l’ouvrage de raccordement et des câbles et conduites éventuels sis sur son
terrain et leur tracé, l’URD ou le propriétaire du fonds est tenu d’assurer le maintien utile des
installations concernées et veille à ne pas poser ou ne pas autoriser d’acte susceptible
d’endommager l’ouvrage de raccordement ou / d’en rendre l’accès techniquement ou
économiquement sensiblement plus difficile.
IV.c. Remplacement ou adaptation des installations de raccordement
Le GRD assure le remplacement des ouvrages de raccordement qui sont sa propriété si tel
remplacement est nécessaire pour l’exécution de ses obligations en matière d’entretien et de
réparation de ces installations ainsi que ses obligations de service public et de métrologie.
L’URD adaptera les installations à ses frais en vue de les rendre conformes aux prescriptions décrites
à l’article. III.C.1.ci-dessus. A défaut pour l’URD de procéder aux adaptations requises endéans les
```

### ores-gas-connection-regulation-2014 p-949e43d6201a99e054e98adb (cited by lk-df80d045-18eb-4208-b816-cbbd10fe8a13, lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

```text
deux mois qui suivent sa prise de connaissance de la situation, le GRD peut, dans les quatorze (14)
jours ouvrables qui suivent l’envoi d’une mise en demeure par voie recommandée, mettre le
raccordement hors service. Cette mise hors service peut être accomplie immédiatement, sans délai
préalable, lorsque la situation présente un danger pour les personnes ou les biens ou lorsque cette
situation entraîne des perturbations au réseau de distribution.
Le renouvellement de l’ensemble des équipements de raccordement rendu nécessaire en raison de
modification des installations de l'URD ou du propriétaire de l’immeuble est à charge de ces derniers.
Le renouvellement de l’ensemble des équipements de raccordement d’un URD non-résidentiel rendu
nécessaire en raison de la vétusté de ces installations est à charge du GRD, sauf dommages causés
par l’URD, demande d’augmentation de capacité ou modification des installations de l’URD.
IV.d. Manœuvres
Seul le GRD est autorisé à effectuer des interventions et/ou manœuvres sur l’ouvrage de
raccordement.
Les manœuvres de connexion au réseau et d’exploitation des appareils constitutifs du raccordement
relèvent de la compétence exclusive du GRD. Les vannes extérieures éventuelles ne peuvent être
manœuvrées que par le GRD.
Le coût des interventions d’exploitation normales réalisées sur le réseau à l'initiative du GRD n'est
pas facturé directement à l’URD mais fait partie du tarif d’utilisation du réseau.
Par contre les manœuvres réalisées par le GRD à la demande de l’URD ou à la suite d’un incident
dont l’origine se trouve dans les installations de celui-ci sont à charge de ce dernier.
```

### ores-gas-connection-regulation-2014 p-a32d53d3926363ec8b9cebb5 (cited by lk-df80d045-18eb-4208-b816-cbbd10fe8a13, lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

```text
L’URD ou la personne déléguée à cette fin par lui, peut en respectant toutes les mesures de
précaution requises relatives à la sécurité, actionner la vanne, située dans le dispositif de comptage
en aval du compteur à l’exception cependant du cas où des scellés ont été posés ou en cas de
contre-indication émanant du GRD.
IV.e. Travaux aux installations en exploitation
Pendant l’exploitation des installations (à savoir le réseau et les installations des utilisateurs du
réseau) et durant l’exécution de travaux sur les installations ou à proximité de celles-ci, le GRD et
l’URD respecteront les dispositions légales et réglementaires en matière de protection des personnes
et des biens.
Le GRD qui effectue, fait effectuer ou assiste à des essais ou à des travaux sur ou dans les environs
des installations d’un URD, se conformera aux prescriptions de sécurité éventuelles de cet URD
applicables aux personnes et aux biens.
Avant l’exécution de travaux ou avant l’accomplissement d’essais sur ses installations, l’URD est tenu
de communiquer ses prescriptions de sécurité éventuellement applicables aux personnes et aux
biens, aux préposés du GRD qui effectuent ou assistent auxdits travaux ou essais. A défaut pour
l’URD de communiquer lesdites prescriptions en temps utile, le GRD utilisera ses propres
prescriptions de sécurité applicables aux personnes et aux biens.
Sans préjudice des dispositions légales et/ou règlementaires en la matière, lorsque des travaux à
exécuter à proximité du raccordement par ou pour le compte de l’URD ou du propriétaire de
l’immeuble, risquent d’endommager ou d’influencer le raccordement ou d’autres parties du réseau de
```

### ores-gas-connection-regulation-2014 p-cdeeb8fae935f7906e796052 (cited by lk-df80d045-18eb-4208-b816-cbbd10fe8a13, lk-e8a45c5b-e92e-4329-9570-c2836e548b95)

```text
distribution l’URD ou le propriétaire de l’immeuble doit se concerter au préalable avec le GRD.
L’URD (ou le propriétaire de l’immeuble) est tenu d’informer les tiers de l’existence des installations
de raccordement ou du réseau que ce soit à l’occasion de travaux ou d’une modification des droits
réels sur l’immeuble comme par exemple une cession immobilière.
IV.f. Dommages aux installations de raccordement
L’URD ou le GRD, assume pour la partie d’installation qui les concerne respectivement la
responsabilité des accidents ou dommages pouvant survenir en raison de l’existence ou de l’usage
de l’installation qui est sa propriété ou dont il a la garde jusqu’à la limite de propriété sans préjudice
des actions et constatations auxquelles le GRD est légalement tenu.
L’URD ou le cas échéant le propriétaire de l’immeuble concerné, gardien du raccordement, veille
jusqu’à la limite de propriété foncière au bon fonctionnement et au bon état des installations sous sa
garde, en ce compris la partie du raccordement qui est sous sa garde ou sur laquelle il dispose d’un
droit de jouissance en accord avec le propriétaire de l’immeuble ou qui est sa propriété, sans
préjudice des actions et constatations auxquelles le GRD est légalement tenu.
En particulier, l’’URD ou le cas échéant le propriétaire de l’immeuble concerné s’interdit tout
déplacement/modification de position des équipements du GRD, qu’il s’agisse du raccordement ou du
dispositif de comptage.
L’URD ou le cas échéant le propriétaire de l’immeuble concerné a l’obligation de prendre toutes les
précautions nécessaires et utiles pour éviter tout dommage au raccordement. Le cas échéant, en
particulier en vue de la démolition de l’immeuble, il demandera préalablement au GRD l’enlèvement
```

