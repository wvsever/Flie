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
  "detail": "run by the remote factory executor at 88704f54511690a04f4fdb083cc5c54bbd94c4bf"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 88704f54511690a04f4fdb083cc5c54bbd94c4bf"
 }
]
```

## lk-09c76cb5-897d-4e43-b1ba-32f89facfa42

- inputSha256: `2163a6109307672767454ea90965d58fb56eea28b27699371b90f07d48aacf0b`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-47a0b23ea1202b2d0795436a (context), pipelines-works-royal-decree-1988/p-37dda205312d282f0a8f92b1 (cited), pipelines-works-royal-decree-1988/p-c218bbbc97c7ee129e09cb22 (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (cited), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-09c76cb5-897d-4e43-b1ba-32f89facfa42","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 4 (chapter II, from 1 July 2019): before starting any works other than urgent repairs, the contractor (aannemer) consults the central point on the presence of transport installations, notifies the transporters of place, planning and nature of the works electronically through the central point, consults them after their answer (due within fifteen working days), provides the extra measures in the protected zone, and confirms the actual start to the transporters by telephone at least three working days in advance","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"De bepalingen van dit artikel zijn van toepassing op alle werken uitgezonderd de in artikel 5/1 bedoelde herstellingswerken die spoed eisen."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen deze vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties"},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"Na ontvangst van die inlichtingen pleegt de aannemer overleg met de vervoerders en voorziet in de beschermde zone de bijkomende maatregelen die moeten genomen worden ten einde de veiligheid en de goede instandhouding van de vervoerinstallaties te verzekeren."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37dda205312d282f0a8f92b1","quote":"De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d706e4d2bb6c0e5462a4b30c","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de werken: alle werken die onder, op of boven openbaar domein of particuliere eigendommen worden uitgevoerd en vervoerinstallaties kunnen schaden, onder meer het bouwen, het afbreken, het aanleggen van draineerbuizen, het diepploegen en diepwoelen, uitgraven of uitvoeren van grondwerk op een diepte van meer dan vijftig centimeter, het aanaarden, het boren, het persen, het inheien van palen of schuttingsplanken, het opstapelen op de grond van zware voorwerpen, het wijzigen van het grondprofiel, het aanplanten of verwijderen van diepwortelende planten, mijn-, graverij- of groefwerken, het verkeer met zware werktuigen buiten de hiervoor aangelegde wegen, het gebruik van springstoffen, het ruimen van grachten;"},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;"}],"actor":{"text":"The contractor (aannemer): any natural or legal person who carries out works, for its own account or for a client, outside an employment contract.","evidenceIds":["e2","e3","e9"]},"action":{"text":"Before starting the works, consults the central point about the presence of transport installations; notifies the transporters of the place, planning and nature of the works by an electronic message through the central point; after receiving their information, consults them and provides the additional measures in the protected zone; and confirms the actual start of the works to the transporters concerned by telephone.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"Works (werken) means all works under, on or above public or private land that can harm transport installations, including building, demolition, laying drainage pipes, deep ploughing, excavation or earthworks deeper than 50 cm, drilling, pressing, driving piles or sheet piles, stacking heavy objects, changing the ground profile, planting or removing deep-rooting plants, quarrying, heavy machinery off the roads, explosives and ditch clearing.","evidenceIds":["e8"]},{"text":"Chapter II applies when the works do not fall under chapter III (client is a transporter or recognised utility operator; separate propositions).","evidenceIds":["e7"]}],"exceptions":[{"text":"Urgent repair works of art. 5/1 are excluded from art. 4.","evidenceIds":["e1"]}],"timing":[{"text":"Central point consultation and notification before the start; transporters answer within fifteen working days of receiving the notification; telephone confirmation of the actual start at least three working days before the works begin.","evidenceIds":["e2","e4","e6"]}],"quantities":[{"text":"Fifteen working days; three working days; excavation or earthworks deeper than fifty centimetres listed as works.","evidenceIds":["e4","e6","e8"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","Art. 5/1 (urgent repairs under chapter II: start after telephone notice and consultation, confirmation within twenty-four hours by letter, e-mail or central point, 25 cm mechanical top-layer rule) was read as context but is outside this batch and is not covered by a proposition here. The decree itself sets no penalty. The Act of 12 April 1965 does: art. 17/2, § 1, 2° (administrative fine of €50 to €20,000 for breaching implementing decrees based on arts. 16 and 17) and art. 19 (criminal penalties for breaching the Act's implementing decrees), recorded in lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4; whether and how they apply to a given breach of art. 4 was not established.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd

- inputSha256: `899511d7fc284ad3e14dfc3456677079ca5dec8a8d197b40184e16ec1961c576`
- dependencyDigests: `{}`
- passages: public-road-code-royal-decree-2024/p-3936eb755dd8aa9e860e4fca (context), public-road-code-royal-decree-2024/p-c34b042a516085d211394907 (cited), public-road-code-royal-decree-2024/p-983e1c4129ba1de1cc6c6be4 (context), public-road-code-royal-decree-2024/p-0f70f4dfb9ba793d182161e6 (context), public-road-code-royal-decree-2024/p-625220546926f686841918c0 (cited), public-road-code-royal-decree-2024/p-23cd472cd9044eff0ed6ec38 (context), public-road-code-amendment-royal-decree-2026-06-30/p-eb6649778cfe57b4e70a1275 (context), public-road-code-amendment-royal-decree-2026-06-30/p-179d4bbb17da0e07f23a2add (cited), public-road-code-amendment-royal-decree-2026-06-30/p-b64008ba6ae153429939bb03 (context), flemish-traffic-regulation-2024/p-42bd1a09238d04cdc9e7ab66 (context), flemish-traffic-regulation-2024/p-206c1886a7d633f728a80be1 (cited), flemish-traffic-regulation-2024/p-fa1bb2c7f34a99d8acdea1fd (cited), flemish-traffic-regulation-2024/p-30a3dc8a054d85ce26cfb778 (cited), flemish-traffic-regulation-2024/p-beb4e580634aee3732202e53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd","kind":"definition","title":"Code of the public road (royal decree of 3 June 2024, in force 1 June 2027), art. 5 (wording of the royal decree of 30 June 2026): signallers (signaalgevers) may give directions only to protect crossing or accompanied children, persons with a disability or older persons, groups of road users, cultural, sports and tourist events, and cycle races and non-motorised sports competitions; they wear a retro-reflective vest marked \"signaalgever\" with a C3 disc or red light, and give no directions where traffic lights regulate traffic or on motorways and expressways; the report to the 2024 code says references to site managers (werfleiders) were removed as a regional competence; in Flanders from 1 June 2027, art. 5 of the Flemish traffic regulation makes site supervisors (werfopzichters) of works on the public road signallers, with a C3 disc or red light and a vest marked with their function","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"De weggebruikers moeten onmiddellijk gevolg geven aan de aanwijzingen van de signaalgevers."},{"id":"e2","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"De signaalgevers mogen aanwijzingen geven aan de weggebruikers in de volgende gevallen:"},{"id":"e3","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"om de veiligheid te verzekeren bij het oversteken of begeleiden van kinderen te voet of per fiets, personen met een handicap of oudere personen;"},{"id":"e4","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"om de veiligheid te verzekeren van groepen weggebruikers tijdens hun tocht;"},{"id":"e5","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"om de veiligheid te verzekeren tijdens culturele, sportieve en toeristische evenementen;"},{"id":"e6","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"om de veiligheid te verzekeren tijdens wielerwedstrijden en niet gemotoriseerde sportwedstrijden- of competities."},{"id":"e7","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"een retro-reflecterende veiligheidsvest dragen met het opschrift \"signaalgever\" op de voorkant en de achterkant"},{"id":"e8","sourceId":"public-road-code-royal-decree-2024","passageId":"p-c34b042a516085d211394907","quote":"Zij mogen op plaatsen waar het verkeer geregeld wordt door verkeerslichten, op autowegen en op autosnelwegen en op de opritten en afritten ervan geen aanwijzingen geven."},{"id":"e9","sourceId":"public-road-code-royal-decree-2024","passageId":"p-625220546926f686841918c0","quote":"De verwijzing naar werfleiders en begeleiders van uitzonderlijk vervoer wordt uit de tekst geschrapt, aangezien deze onder de bevoegdheid van de gewesten vallen."},{"id":"e10","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-179d4bbb17da0e07f23a2add","quote":"Er wordt heringevoerd dat de schijf waarop het verkeersbord C3 afgebeeld is en die door signaalgevers wordt gebruikt, moet voldoen aan het model dat is vastgesteld door de minister die bevoegd is voor het wegverkeer"},{"id":"e11","sourceId":"flemish-traffic-regulation-2024","passageId":"p-206c1886a7d633f728a80be1","versionId":"1516917","versionStart":"2027-06-01","quote":"volgen de weggebruikers onmiddellijk de aanwijzingen op die worden gegeven door de volgende signaalgevers:"},{"id":"e12","sourceId":"flemish-traffic-regulation-2024","passageId":"p-206c1886a7d633f728a80be1","versionId":"1516917","versionStart":"2027-06-01","quote":"de werfopzichters van het personeel van de werken op de openbare weg;"},{"id":"e13","sourceId":"flemish-traffic-regulation-2024","passageId":"p-fa1bb2c7f34a99d8acdea1fd","versionId":"1516917","versionStart":"2027-06-01","quote":"Om het verkeer stil te leggen en om het verkeer om te leiden via een andere reisweg, gebruiken de signaalgevers, vermeld in paragraaf 1, een schijf waarop het verkeersbord C3 is afgebeeld"},{"id":"e14","sourceId":"flemish-traffic-regulation-2024","passageId":"p-30a3dc8a054d85ce26cfb778","versionId":"1516917","versionStart":"2027-06-01","quote":"De signaalgevers, vermeld in paragraaf 1, dragen een retroreflecterend veiligheidsvest met hun functie als opschrift op de voor- en achterkant."}],"actor":{"text":"Signallers (signaalgevers) under the federal Code of the public road, and road users who must follow their directions.","evidenceIds":["e1","e2"]},"action":{"text":"Signallers may direct traffic only in the four listed cases, wearing the marked vest and using the C3 disc (of the model set by the road-traffic minister) or a red light; road users must follow their directions at once.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e10"]},"conditions":[{"text":"No directions where traffic lights regulate traffic, or on motorways, expressways and their slip roads.","evidenceIds":["e8"]}],"exceptions":[{"text":"Works sites are not among the listed cases; the 2024 report to the King says references to site managers (werfleiders) and escorts of exceptional transport were removed because these fall under regional competence.","evidenceIds":["e3","e4","e5","e6","e9"]},{"text":"In Flanders from 1 June 2027, art. 5 of the Flemish traffic regulation adds the site supervisors (werfopzichters) of the staff of works on the public road as signallers whose directions road users follow at once; they stop or divert traffic with a C3 disc (properties set by the Flemish minister) or the red light, and wear a retro-reflective vest marked with their function on the front and back.","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (archived as `road-code-1975`, Justel text updated to 16 October 2026); its corresponding rule was not compared for this proposition. Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","Amending text: royal decree of 30 June 2026 amending the royal decree of 3 June 2024 on the Code of the public road and annexes (Belgian Official Gazette 15 July 2026, numac 2026004490, in force 16 July 2026 by its art. 62; erratum published 27 July 2026), Justel page archived by the project (SHA-256 e192f24d…4138cf). Its \"Verslag aan de Koning\" is an explanatory report to the King, not normative text; statements quoted from it are the minister's explanation only.","For Flanders, art. 5 of the Flemish traffic regulation (Codex version from 1 June 2027) was read on 10 December 2026; it states no minimum age, training or appointment rule for site supervisors, and the properties of the C3 disc set by the Flemish minister are not archived. The Brussels and Walloon rules on signallers at works were not read in this follow-up. The minimum ages in art. 5, § 3, 2° of the federal Code are not covered.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780

- inputSha256: `1881029edab0c02cef478e757707ab513f8f56767fa1195af78912d24276261f`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (context), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (cited), pipelines-works-royal-decree-1988/p-c5b3530fa4aa01619f09f5fb (cited), pipelines-works-royal-decree-1988/p-42fe6b048470d71868897e48 (cited), pipelines-works-royal-decree-1988/p-37fd8d60cfa27614b9b7c4be (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, arts. 6 and 6/2 (chapter III, from 1 July 2019): where the client is a transporter or a recognised operator of underground public utility works, for works other than small planned works and urgent repairs, the client or designer checks and notifies through the central point from the design stage, the contractor consults the central point and notifies the transporters before starting and confirms the start by telephone at least three working days in advance; a transporter needing more information invites the client or the contractor by telephone to a consultation held within fifteen working days; works in the protected zone wait for all transporters' information and need trial trenches in the transporter's presence (unless the transporter waives) and a signed findings document on site","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Werken andere dan deze bepaald in de artikelen 6/3 en 6/4."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Vanaf het ontwerpen van werken wint de bouwheer of, in zijn naam, de ontwerper, inlichtingen in"},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties."},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"nodigt hij telefonisch, zo snel mogelijk na ontvangst van de kennisgeving bedoeld in het tweede lid, de aannemer uit voor overleg. Dit overleg vindt plaats binnen de vijftien werkdagen vanaf ontvangst van deze kennisgeving."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Er kan niet tot de uitvoering van werken in een beschermde zone worden overgegaan dan nadat de aannemer in antwoord op zijn in paragraaf 2, tweede lid, bedoelde kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals bepaald in hetzelfde lid, ontvangen heeft."},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald"},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken."},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"uitgezonderd voor de toepassing van hoofdstuk III waar de beschermde zone 15 meter aan weerszijden van de vervoerinstallaties bedraagt, of kleinere breedte zoals overeengekomen tussen de vervoerder en de uitbater van ondergrondse bouwwerken van openbaar nut"},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c5b3530fa4aa01619f09f5fb","quote":"Deze overdracht van informatie ontheft de aannemer niet van zijn verplichtingen om via de voorziene procedure melding te doen en informatie aan te vragen."},{"id":"e13","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-42fe6b048470d71868897e48","quote":"De vervoerder kan beslissen af te wijken van het tweede lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven."}],"actor":{"text":"The client (a transporter or recognised utility operator) or its designer, and the contractor carrying out the works for that client.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Client or designer: from the design stage, checks and notifies through the central point (§ 1). Contractor: before starting, consults the central point, notifies the transporters electronically through it, confirms the actual start by telephone, does not work in the protected zone before receiving all transporters' information, locates the installation with trial trenches in the transporter's presence and signs the findings document kept consultable on site (§§ 2-3).","evidenceIds":["e3","e4","e5","e7","e8","e9","e10"]},"conditions":[{"text":"Chapter III applies when the client is a transporter or an operator of underground public utility works recognised by the federal energy minister or delegate; art. 6/2 covers works other than small planned works (art. 6/3) and urgent repairs (art. 6/4).","evidenceIds":["e1","e2"]},{"text":"For chapter III the protected zone is 15 m on either side of the installation, or a smaller width agreed between the transporter and the utility operator.","evidenceIds":["e11"]},{"text":"Information the utility operator passes on from the transporters' yearly data does not release the contractor from notifying and requesting information through the procedure.","evidenceIds":["e12"]}],"exceptions":[{"text":"The transporter may decide that no trial trenches are dug, or that it need not be present when they are dug (art. 6/2, § 3, third paragraph); that choice is recorded in the findings document.","evidenceIds":["e13"]}],"timing":[{"text":"If the transporter needs more information or considers special instructions necessary, it invites the contractor by telephone as soon as possible; the consultation takes place within fifteen working days of the notification (a later date may be agreed if circumstances require). Telephone confirmation of the start at least three working days before the works.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Fifteen working days; three working days; protected zone 15 m or an agreed smaller width.","evidenceIds":["e6","e7","e11"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","Who counts as a recognised operator of underground public utility works (art. 1, 7°, with recognition by the energy minister in art. 6) and the list of recognised operators were not verified. The § 2 consultation clause also refers to binding deadlines of the utility operator; their source is not in the text.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-414514ef-d478-4eef-a966-7e743739c36b

- inputSha256: `258a2c98cc57273635259a4cf80fa7a1df9711fcb895304149f3676d4cec0a89`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-42fe6b048470d71868897e48 (context), pipelines-works-royal-decree-1988/p-37fd8d60cfa27614b9b7c4be (cited), pipelines-works-royal-decree-1988/p-7cd03c10ae62bc1d5673e42f (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context), pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (context), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (cited), pipelines-works-royal-decree-1988/p-c5b3530fa4aa01619f09f5fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-414514ef-d478-4eef-a966-7e743739c36b","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 6/3, § 1 (chapter III, small planned works other than manual works, from 1 July 2019): before starting, the contractor consults the central point and notifies the transporters electronically through it, confirms the start by telephone at least three working days in advance, may not work in the protected zone before receiving all transporters' information (due within fifteen working days), and works only after trial trenches in the transporter's presence (unless waived) and a findings document signed by contractor and transporter, consultable on site","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De bepalingen van deze paragraaf en paragraaf 2 zijn van toepassing op kleine geplande werken, andere dan manuele werken."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen de vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee"},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Er kan niet tot de uitvoering van de werken in een beschermde zone worden overgegaan dan nadat de aannemer in antwoord op zijn in derde lid bedoelde kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals in hetzelfde lid bepaald, ontvangen heeft."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald"},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De vervoerder kan beslissen af te wijken van het zesde lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven."},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde worden raadpleegbaar op de plaats van de uitvoering van de werken."},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de kleine geplande werken: de werken zoals die van aansluiting, onderhoud, controle, bescherming en opzoeking, waarvoor enkel uitgravingen van geringe omvang nodig zijn. Het diepwoelen, diepploegen en het ruimen van grachten zijn eveneens kleine geplande werken;"},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde."}],"actor":{"text":"The contractor carrying out small planned works, other than manual works, for a transporter or recognised utility operator.","evidenceIds":["e1","e2","e11"]},"action":{"text":"Consults the central point and notifies the transporters electronically through it before starting; confirms the actual start by telephone; waits for all transporters' information before working in the protected zone; locates the installation with trial trenches in the transporter's presence; and signs the transporter's findings document, which stays consultable on site.","evidenceIds":["e2","e3","e5","e6","e7","e9"]},"conditions":[{"text":"Small planned works: works such as connection, maintenance, inspection, protection and investigation that need only small excavations; deep subsoiling, deep ploughing and ditch clearing also count.","evidenceIds":["e10"]},{"text":"Chapter III applies only where the client is a transporter or a recognised operator of underground public utility works.","evidenceIds":["e11"]},{"text":"The paragraph covers small planned works other than manual works.","evidenceIds":["e1"]}],"exceptions":[{"text":"The transporter may waive the trial trenches or its presence at them; the choice is recorded in the findings document.","evidenceIds":["e8"]}],"timing":[{"text":"Transporters answer within fifteen working days of the notification; telephone confirmation at least three working days before the start.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Fifteen working days; three working days.","evidenceIds":["e4","e5"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","The first sentence of § 1 says that \"deze paragraaf en paragraaf 2\" apply to small planned works other than manual works, while § 2 deals with manual small planned works; the copy is quoted as archived and this apparent inconsistency was not resolved. \"Is te allen tijde worden raadpleegbaar\" is the copy's wording.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-608832f4-cb9a-47e7-88b2-d4505472b646

- inputSha256: `8333051f3365f63fb8b4d9bcb60d11e27051f644db7a19ac12f789efff6c32a6`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-37dda205312d282f0a8f92b1 (context), pipelines-works-royal-decree-1988/p-c218bbbc97c7ee129e09cb22 (cited), pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-608832f4-cb9a-47e7-88b2-d4505472b646","kind":"prohibition","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 5 (chapter II, from 1 July 2019): except for urgent repairs, works in a protected zone may not start before the contractor has received the useful information from all transporters concerned, and may only be carried out after the contractor, in the transporter's presence, has located the installation with trial trenches (proefsleuven) and taken all protective measures, unless the transporter waives; the transporter draws up an on-site findings document signed by contractor and transporter that must be available on site at all times, and the contractor keeps the marking of the pipeline route on site","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"Behoudens bij de in artikel 5/1 bedoelde herstellingswerken die spoed eisen"},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"kan tot de uitvoering van de werken in een beschermde zone niet worden overgegaan dan nadat de aannemer in antwoord op zijn, in de artikelen 3, derde lid, en 4, derde lid, bedoelde, kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals bepaald in de artikelen 3, derde lid, en 4, derde lid, ontvangen heeft."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"De vervoerder kan beslissen af te wijken van het tweede lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven."},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"De betrokken vervoerder(s) maakt/maken ter plaatse een document van vaststelling op waarin de veiligheids- en instandhoudingsmaatregelen, en de vaststellingen worden opgenomen. Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-c218bbbc97c7ee129e09cb22","quote":"De aannemer is verantwoordelijk voor het instandhouden van de markering van het trac"},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de beschermde zone: de zone die de vervoerinstallaties inkadert op 15 meter aan weerszijden van hun inplanting, in voorkomend geval uitgebreid tot de zone waar de uitvoering van de werken de stabiliteit van de voormelde zone of de integriteit van de vervoerinstallaties kan schaden"}],"actor":{"text":"The contractor carrying out works in a protected zone; the transporter(s) concerned for the findings document.","evidenceIds":["e2","e3","e5"]},"action":{"text":"Does not start works in the protected zone until the useful available information from all transporters concerned has been received; carries out the works only after locating the installations by trial trenches in the transporter's presence and taking all protective measures; signs the on-site findings document drawn up by the transporter and keeps it consultable on site at all times; maintains the marking of the installation route on site as fixed in that document.","evidenceIds":["e2","e3","e5","e7"]},"conditions":[{"text":"Protected zone: 15 m on either side of the installation, extended where works can harm the zone's stability or the installation's integrity.","evidenceIds":["e8"]},{"text":"If the transporter does not come to the site, it draws up a document with its assessment and sends it to the contractor.","evidenceIds":["e6"]}],"exceptions":[{"text":"Urgent repair works of art. 5/1 are excluded from the bar on starting before all information is received.","evidenceIds":["e1"]},{"text":"The transporter may decide that no trial trenches are dug, or that it need not be present when they are dug; that choice is recorded in the findings document.","evidenceIds":["e4"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","The obligation to keep the findings document consultable on site \"at all times\" is the only on-site document duty in the cited text; the decree does not say in which form (paper or digital) it is kept. Whether a digital copy on a phone satisfies \"te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken\" was not established.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5

- inputSha256: `8cd5acffe4ee47dee1c8e88fbf0db534b1af0b67a548cc1e14545db06577cbc9`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-42fe6b048470d71868897e48 (context), pipelines-works-royal-decree-1988/p-37fd8d60cfa27614b9b7c4be (cited), pipelines-works-royal-decree-1988/p-7cd03c10ae62bc1d5673e42f (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context), pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (context), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (cited), pipelines-works-royal-decree-1988/p-c5b3530fa4aa01619f09f5fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 6/3, § 2 (chapter III, manual small planned works, from 1 July 2019): manual small planned works may start in a protected zone once the client has notified the transporters electronically through the central point at least three working days in advance (no answer required) and the contractor has confirmed the start by telephone at least three working days in advance; where manual work is impossible the top layer may be removed mechanically to at most 25 cm under the transporter's prior rules; if the hard top layer is thicker, the transporter is told at once and mechanical work in the zone stops until permission, the transporter staking out the pipeline jointly with the contractor within two working days and recording it in a document kept on site","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Kleine geplande werken die manueel worden uitgevoerd mogen in een beschermde zone worden aangevat, mits de bouwheer de betrokken vervoerders middels elektronische kennisgeving via het centraal meldpunt hiervan in kennis stelt. Deze kennisgeving gebeurt minstens drie werkdagen voorafgaand aan de aanvang van de werken. De betrokken vervoerders zijn niet verplicht te antwoorden op de kennisgeving."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De aannemer zal minstens drie werkdagen voorafgaand aan de aanvang van de werken telefonisch de start van de werken bevestigen aan de betrokken vervoerders. Tijdens deze telefonische melding kan de vervoerder aangeven aanwezig te willen zijn bij de aanvang van de werken."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm, dan zal (zullen) de betrokken vervoerder(s) onmiddellijk telefonisch worden ingelicht"},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De werken met gebruik van mechanische middelen worden in de beschermde zone stopgezet totdat een van de vervoerder(s) zijn/hun toestemming tot verderzetting heeft/hebben gegeven en eventueel bijkomende maatregelen heeft/hebben opgelegd om veilig verder te werken."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"ten laatste twee werkdagen na de melding van stopzetting van de werken"},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Tevens is het gebruik van mechanische middelen toegelaten zodra de vervoerder via telefoon, e-mail of fax meedeelt dat"},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"het manueel werken: het werken zonder hulpmiddelen die aangedreven zijn door een externe energiebron. Het werken met een zuigwagen met een zachte kop wordt gelijkgesteld met manueel werken;"},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde."}],"actor":{"text":"The client (a transporter or recognised utility operator) for the electronic notice; the contractor for the telephone confirmation, the top-layer limit and the stop.","evidenceIds":["e1","e2","e10"]},"action":{"text":"Client: notifies the transporters electronically through the central point before manual small planned works in a protected zone. Contractor: confirms the start by telephone; removes the top layer mechanically only where manual work is impossible, to at most 25 cm and following the transporter's prior rules; stops mechanical work in the zone if the hard top layer proves thicker, until a transporter permits continuation; signs the joint record kept on site.","evidenceIds":["e1","e2","e3","e4","e5","e7"]},"conditions":[{"text":"Manual work means working without tools powered by an external energy source; a vacuum excavator with a soft head counts as manual work.","evidenceIds":["e9"]},{"text":"Chapter III applies only where the client is a transporter or a recognised operator of underground public utility works.","evidenceIds":["e10"]}],"exceptions":[{"text":"Mechanical means are also allowed as soon as the transporter states by telephone, e-mail or fax that the works may be done mechanically.","evidenceIds":["e8"]},{"text":"The transporters need not answer the notification.","evidenceIds":["e1"]}],"timing":[{"text":"Electronic notice and telephone confirmation at least three working days before the start; after a stop is reported, the transporter stakes out the pipe jointly with the contractor by appointment at the latest two working days later.","evidenceIds":["e1","e2","e6"]}],"quantities":[{"text":"Mechanical removal of the top layer to a maximum thickness of 25 cm; three working days; two working days.","evidenceIds":["e1","e3","e4","e6"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","The text says the transporter \"zal\" stake out the pipe within two working days; it does not state the consequence if it does not. Whether the 25 cm limit is measured from the surface or refers only to a hard top layer (asphalt, concrete) is not defined beyond the wording \"bovenste (harde) toplaag\".","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-dfe85876-249f-403e-974d-230971cfc041

- inputSha256: `ac710721e5fa531b7a6cb6a17665d42bf273e549a8768b141b58288d3ef3e976`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-37fd8d60cfa27614b9b7c4be (context), pipelines-works-royal-decree-1988/p-7cd03c10ae62bc1d5673e42f (cited), pipelines-works-royal-decree-1988/p-ed7f1e4b79e16e1e720b2187 (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context), pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (context), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (cited), pipelines-works-royal-decree-1988/p-c5b3530fa4aa01619f09f5fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dfe85876-249f-403e-974d-230971cfc041","kind":"exception","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 6/4 (chapter III, urgent repair works, from 1 July 2019): urgent repairs may start immediately in a protected zone after the transporter or utility operator wishing to work, or the contractor, has informed the transporters by telephone and consulted them on method and safety measures; the top layer may be removed mechanically to at most 25 cm; if the hard top layer is thicker the transporter is told at once and, unless safety of persons or goods is at stake, mechanical work stops until the transporter on site permits it or allows it by telephone, e-mail or fax; the telephone notice is confirmed within eight days by letter or e-mail","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"Herstellingswerken die spoed eisen mogen in een beschermde zone onmiddellijk worden aangevat, nadat de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut, of de aannemer, de vervoerders ervan per telefoon in kennis heeft gesteld en met hem (hen) overlegt over de te volgen werkmethode en veiligheidsmaatregelen."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm"},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"Tenzij de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut van oordeel is dat de veiligheid van personen of goederen in gedrang is, worden in principe de werken met gebruik van mechanische middelen in de beschermde zone stopgezet totdat de vervoerder(s) ter plaatse is/zijn om zijn/hun toestemming tot verderzetting te geven en om eventueel bijkomende maatregelen op te leggen."},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"De kennisstelling bedoeld in het eerste lid wordt binnen acht dagen door de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut per brief of per e-mail bevestigd."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de herstellingswerken die spoed eisen: elke interventie als reactie op een incident dat de veiligheid van personen of goederen in het gedrang brengt, of voor het behoud van de openbare dienstverlening."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde."},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-7cd03c10ae62bc1d5673e42f","quote":"In voorkomend geval zal het gebruik van mechanische middelen toegelaten worden zodra de vervoerder via telefoon, e-mail of fax meedeelt dat"}],"actor":{"text":"The transporter or utility operator that wants the works done, or the contractor, for the telephone notice; the contractor for the stop; the transporter or utility operator for the written confirmation.","evidenceIds":["e1","e4","e6"]},"action":{"text":"May start urgent repairs in a protected zone immediately after informing the transporters by telephone and consulting them on working method and safety measures; removes the top layer mechanically only where manual work is impossible and to at most 25 cm; informs the transporter at once if the hard top layer is thicker; in principle stops mechanical work until the transporter on site permits it; records the joint staking-out on site.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Urgent repair works: any intervention in response to an incident that endangers the safety of persons or goods, or to maintain public service.","evidenceIds":["e7"]},{"text":"Chapter III applies only where the client is a transporter or a recognised operator of underground public utility works.","evidenceIds":["e8"]}],"exceptions":[{"text":"Mechanical work need not stop if the transporter or utility operator wishing to work considers that the safety of persons or goods is at stake.","evidenceIds":["e4"]},{"text":"Mechanical means are allowed as soon as the transporter states by telephone, e-mail or fax that, given the location of the installations, the location and extent of the works and any additional measures, the works may be done mechanically.","evidenceIds":["e9"]}],"timing":[{"text":"Start immediately after the telephone notice and consultation; written confirmation of the notice by letter or e-mail within eight days.","evidenceIds":["e1","e6"]}],"quantities":[{"text":"Mechanical removal of the top layer to at most 25 cm; confirmation within eight days.","evidenceIds":["e2","e3","e6"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","For urgent repairs under chapter II (client is neither a transporter nor a recognised utility operator), art. 5/1 applies instead: confirmation within twenty-four hours by letter, e-mail or central point, and no exception from the stop for safety reasons; it was read as context only and is outside this batch.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-e2500539-d84e-43a5-a6c4-f592766650ca

- inputSha256: `be7548c82c8c12d8c10f38802b249a802e0e957e2f00fa6838d3e3f464497594`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (cited), pipelines-works-royal-decree-1988/p-47a0b23ea1202b2d0795436a (cited), pipelines-works-royal-decree-1988/p-37dda205312d282f0a8f92b1 (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2500539-d84e-43a5-a6c4-f592766650ca","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 3 (chapter II, from 1 July 2019): for works that are neither small planned works nor urgent repairs, the client (bouwheer) or the designer on its behalf checks through the central point (centraal meldpunt), from the design stage, whether the planned works lie in a protected zone, notifies the transporters at once electronically through the central point, consults them after their answer (due within fifteen working days) and passes the information and measures to the contractor","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"De bepalingen van dit artikel zijn van toepassing op de werken die geen kleine geplande werken zijn, noch herstellingswerken die spoed eisen."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"Vanaf het ontwerpen van werken wint de bouwheer of, in zijn naam, de ontwerper, inlichtingen in, ten einde te weten of de ontworpen werken zich in een beschermde zone bevinden. Daartoe raadpleegt hij het centraal meldpunt om te weten of de ontworpen werken zich in een beschermde zone bevinden."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"De bouwheer of, namens deze, de ontwerper verwittigt onmiddellijk de vervoerders van de aard, de planning en de plaats van de ontworpen werken door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"Binnen vijftien werkdagen na de ontvangst van deze kennisgeving, geven de vervoerders de nuttige beschikbare inlichtingen over de bestaande vervoerinstallaties"},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"Na ontvangst van die inlichtingen pleegt de bouwheer of, namens deze, de ontwerper met de vervoerders overleg over de omvang van de beschermde zone en over de maatregelen die moeten worden genomen ter beveiliging en instandhouding van de vervoerinstallaties."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"De bouwheer of, namens deze, de ontwerper deelt aan de aannemer de ingewonnen inlichtingen en de te nemen maatregelen mee."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d706e4d2bb6c0e5462a4b30c","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de bouwheer: elke natuurlijke of rechtspersoon die beslist werken te verwezenlijken, ongeacht of die voor het ontwerp of de uitvoering van de werken een beroep doet op derden;"},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de beschermde zone: de zone die de vervoerinstallaties inkadert op 15 meter aan weerszijden van hun inplanting, in voorkomend geval uitgebreid tot de zone waar de uitvoering van de werken de stabiliteit van de voormelde zone of de integriteit van de vervoerinstallaties kan schaden"},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"het centraal meldpunt: de internettoepassing die als doel heeft iedereen die werken plant de mogelijkheid te geven zich te informeren over de aanwezigheid van vervoersinstallaties in de nabijheid van de bedoelde werken"}],"actor":{"text":"The client (bouwheer: whoever decides to have works carried out, whether or not it uses third parties for design or execution), or the designer on its behalf.","evidenceIds":["e2","e3","e5","e6","e8"]},"action":{"text":"From the design stage, consults the central point to know whether the planned works lie in a protected zone; immediately notifies the transporters of the nature, planning and place of the planned works by an electronic message through the central point; after receiving their information consults them on the extent of the protected zone and the protective measures; and passes the information obtained and the measures to be taken to the contractor.","evidenceIds":["e2","e3","e5","e6","e10"]},"conditions":[{"text":"Applies to works that are neither small planned works nor urgent repair works, under chapter II, that is, when the works do not fall under chapter III (works whose client is a transporter or a recognised operator of underground public utility works).","evidenceIds":["e1","e7"]},{"text":"Protected zone: 15 m on either side of the transport installation, extended where the works can harm the stability of that zone or the integrity of the installation.","evidenceIds":["e9"]}],"timing":[{"text":"From the design stage; notification \"onmiddellijk\" (immediately); the transporters give the useful available information, including location plans and safety rules, within fifteen working days of receiving the notification.","evidenceIds":["e2","e3","e4"]}],"quantities":[{"text":"Protected zone of 15 m on either side of the installation; fifteen working days for the transporters' answer.","evidenceIds":["e4","e9"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","The decree does not say what happens if a transporter does not answer within fifteen working days; art. 5 (separate proposition) bars works in a protected zone until the contractor has received the information from all transporters concerned.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-eeaa3b14-b5fd-4678-958d-f94d028210d4

- inputSha256: `4c7655ade86dd1aac58aa22974c7646df5a206dbb5e648da6c79783bb75c4d1e`
- dependencyDigests: `{}`
- passages: public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (cited), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context), public-road-code-amendment-royal-decree-2026-06-30/p-74a1f81a7c238d45fdab3120 (cited), public-road-code-amendment-royal-decree-2026-06-30/p-8f5d2ffcb91bb51354e24fc9 (cited), public-road-code-amendment-royal-decree-2026-06-30/p-2a725a92233cd1f108729050 (context), public-road-code-royal-decree-2024/p-0bc5da49260e3fb9c2ad53b3 (context), public-road-code-royal-decree-2024/p-0ea0792f6046419d413c6e50 (cited), public-road-code-amendment-royal-decree-2026-06-30/p-61ad1f70e1323cc11e6a917b (context), public-road-code-amendment-royal-decree-2026-06-30/p-caaf6d07267f82acf38c96b3 (context), public-road-code-amendment-royal-decree-2026-06-30/p-5c3900c6bf13b16b112cfe6f (cited), public-road-code-amendment-royal-decree-2026-06-30/p-39d25dba56d032a2c6a83558 (context), road-code-1975/p-198f2e57674cb485b32adef9 (context), road-code-1975/p-f08596d48fdd3e066d50d863 (cited), road-code-1975/p-a524562edffb143cdc9498a2 (context), road-code-1975/p-b866f812503d53e23cfa5aa2 (context), road-code-1975/p-3c8dc2e3a6d5f8cf88ecbd9b (cited), road-code-1975/p-122c5991535953fad7a31d2c (context), council-of-state-judgment-266069-2026-03-18/p-8e61b7c432699d16c694f5fe (context), council-of-state-judgment-266069-2026-03-18/p-a4d8c326724d011060797f5c (cited), council-of-state-judgment-266069-2026-03-18/p-3b41c9438adb5b500e3fd8ec (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eeaa3b14-b5fd-4678-958d-f94d028210d4","kind":"deadline","title":"Code of the public road (royal decree of 3 June 2024), arts. 84 to 86 with arts. 57 and 58 of the royal decree of 30 June 2026: the Code enters into force on 1 June 2027 (postponed from 1 September 2026) and repeals the general road traffic regulation of 1 December 1975; traffic signs under the 1975 regulation are deemed to have the same meaning as the corresponding signs of the Code until 1 January 2045, but signs F17 and F18 and the markings of arts. 72.5 and 72.6 of the 1975 regulation keep their meaning only until 1 June 2030; in the 1975 regulation F17 and F18 are the signs for a carriageway with a bus lane and for a special crossable bed reserved for regular public transport, and arts. 72.5 and 72.6 the matching markings; art. 8, § 2 of the Code (minimum driving ages) was annulled by Council of State judgment 266.069 of 18 March 2026 and is not part of what enters into force","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e2","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-8f5d2ffcb91bb51354e24fc9","quote":"In artikel 86 van hetzelfde besluit wordt de datum van \"1 september 2026\" vervangen door de datum \"1 juni 2027\"."},{"id":"e3","sourceId":"public-road-code-royal-decree-2024","passageId":"p-0ea0792f6046419d413c6e50","quote":"Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e4","sourceId":"public-road-code-royal-decree-2024","passageId":"p-bfbcceeb26912ed24f025c9f","quote":"worden tot 1 januari 2045 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit."},{"id":"e5","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-74a1f81a7c238d45fdab3120","quote":"de verkeersborden F17, F18 en de wegmarkeringen die overeenstemmen met de artikelen 72.5 en 72.6 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, behouden hun betekenis tot 1 juni 2030."},{"id":"e6","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-74a1f81a7c238d45fdab3120","quote":"jusqu'au 1er janvier 2045."},{"id":"e7","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-5c3900c6bf13b16b112cfe6f","quote":"Dit besluit treedt in werking de dag volgend op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e8","sourceId":"road-code-1975","passageId":"p-f08596d48fdd3e066d50d863","quote":"Aanduiding van de rijstroken van een rijbaan met een strook voorbehouden voor autobussen."},{"id":"e9","sourceId":"road-code-1975","passageId":"p-f08596d48fdd3e066d50d863","quote":"Aanwijzing van een bijzondere overrijdbare bedding, voorbehouden aan het verkeer van voertuigen van geregelde diensten voor gemeenschappelijk vervoer."},{"id":"e10","sourceId":"road-code-1975","passageId":"p-3c8dc2e3a6d5f8cf88ecbd9b","quote":"72.5. [7 Busstrook]7"},{"id":"e11","sourceId":"road-code-1975","passageId":"p-3c8dc2e3a6d5f8cf88ecbd9b","quote":"72.6. [7 Bijzondere overrijdbare bedding]7"},{"id":"e12","sourceId":"council-of-state-judgment-266069-2026-03-18","passageId":"p-a4d8c326724d011060797f5c","quote":"De Raad van State vernietigt artikel 8, § 2, van het koninklijk besluit van"},{"id":"e13","sourceId":"council-of-state-judgment-266069-2026-03-18","passageId":"p-a4d8c326724d011060797f5c","quote":"integrale vernietiging van artikel 8, § 2, van het koninklijk besluit van 3 juni 2024,"},{"id":"e14","sourceId":"council-of-state-judgment-266069-2026-03-18","passageId":"p-a4d8c326724d011060797f5c","quote":"2, van het koninklijk besluit van 3 juni 2024 afsplitsbaar is van de rest van het"}],"actor":{"text":"Road users and road authorities; for Flie, any rule or display that cites the Code of the public road.","evidenceIds":["e1","e3"]},"action":{"text":"The Code applies from 1 June 2027 and the 1975 general road traffic regulation is repealed; signs placed under the 1975 regulation keep the meaning of the corresponding new signs during the transition.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Signs F17 and F18 and the markings of arts. 72.5 and 72.6 of the 1975 regulation keep their meaning only until 1 June 2030 (art. 85, § 2 as replaced by art. 57 of the 2026 decree). In the 1975 regulation F17 indicates the lanes of a carriageway with a lane reserved for buses, F18 a special crossable bed reserved for regular public transport, and arts. 72.5 and 72.6 are the bus-lane and special-crossable-bed markings (art. 71 captions and art. 72 headings; the images are not in the copy).","evidenceIds":["e5","e8","e9","e10","e11"]},{"text":"Art. 8, § 2 of the Code (minimum ages for driving on the public road) was annulled in full by Council of State judgment 266.069 of 18 March 2026, which found it separable from the rest of the royal decree; the judgment does not affect the entry into force of the other provisions.","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"Entry into force 1 June 2027 (date replaced by art. 58 of the decree of 30 June 2026, itself in force the day after its publication of 15 July 2026); 1975 signs deemed equivalent until 1 January 2045 (the French text of art. 85, § 1 was re-worded by art. 57 with the same date); F17, F18 and the 72.5/72.6 markings until 1 June 2030.","evidenceIds":["e1","e2","e4","e5","e6","e7"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (`road-code-1975`, Justel text updated to 16 October 2026); of it only art. 71 (signs F17 and F18), art. 72 (markings 72.5 and 72.6) and the transitional art. 85 were read for this proposition. Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","Amending text: royal decree of 30 June 2026 amending the royal decree of 3 June 2024 on the Code of the public road and annexes (Belgian Official Gazette 15 July 2026, numac 2026004490, in force 16 July 2026 by its art. 62; erratum published 27 July 2026), Justel page archived by the project (SHA-256 e192f24d…4138cf). Its \"Verslag aan de Koning\" is an explanatory report to the King, not normative text; statements quoted from it are the minister's explanation only.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","The regional codes and their own commencement and repeal dates were not re-read for this proposition; the header of the 1975 copy still marks the regulation repealed for Wallonia and Brussels from 1 September 2026, which the legal-sources register records as stale (the Walloon and Brussels codes moved to 1 June 2027). Art. 8, § 2: Council of State judgment 266.069 of 18 March 2026 (`council-of-state-judgment-266069-2026-03-18`, read on 10 December 2026) annuls it in full on the Flemish Region's action, for failure to consult the legislation section on the version adopted, and orders publication by extract; the archived Justel copy of the Code (text to 31 August 2026) still prints art. 8, § 2 without an annulment note, so that printed text must not be relied on. The report to the King on the 2026 decree says the paragraph must be rewritten before 1 June 2027; no rewriting decree is archived and none was verified. Flie uses no minimum driving age, so this changes no Flie behaviour and is not an open question.","In the 1975 copy the images of F17, F18 and the 72.5 and 72.6 markings are not included (\"Model niet opgenomen\", \"Beeld niet opgenomen\"); their meaning is read from the captions and headings only. Art. 85.33 of the 1975 regulation lets school transport vehicles and taxis use bus lanes until 31 May 2027 even without the sign or word of art. 72.5 (date set by art. 61 of the royal decree of 30 June 2026); it was read as context and is not a claim here.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22

- inputSha256: `31e634ff1c27c9e88f1e98009c264e52e648e15e4adc43a7a1ae95b86fa330c6`
- dependencyDigests: `{}`
- passages: public-road-code-royal-decree-2024/p-cd621f16568543a977d286a1 (context), public-road-code-royal-decree-2024/p-2c6d50efb69ade0fea9a77ab (cited), public-road-code-royal-decree-2024/p-1b9643f54cd38ae97ac3db88 (context), public-road-code-amendment-royal-decree-2026-06-30/p-abb05fac8449755a382e3b71 (context), public-road-code-amendment-royal-decree-2026-06-30/p-9ef74222df9a55fa93655ee0 (cited), public-road-code-amendment-royal-decree-2026-06-30/p-90a45dd977fbad24daf4b3dd (context), public-road-code-amendment-royal-decree-2026-06-30/p-5c5fcdf5fe4b1b8cb116c9fe (context), public-road-code-amendment-royal-decree-2026-06-30/p-c633eee72343ea6fe40a264e (cited), public-road-code-amendment-royal-decree-2026-06-30/p-1e8b9a1892a20712293790ac (context), public-road-code-amendment-royal-decree-2026-06-30/p-751eda7371b0ef0af4879ff4 (context), public-road-code-amendment-royal-decree-2026-06-30/p-b2d7084f53212e73b4c3ecd0 (cited), public-road-code-amendment-royal-decree-2026-06-30/p-163cd44c82fc4207f08aabfc (context), public-road-code-amendment-royal-decree-2026-06-30/p-40e2e27e7431b3756fb5b42e (context), public-road-code-amendment-royal-decree-2026-06-30/p-14f731dfd0a80357be79dea2 (cited), public-road-code-amendment-royal-decree-2026-06-30/p-97f129d7c6c18967725a711b (context), public-road-code-royal-decree-2024/p-b0e3a8cbe46f4161bd416676 (context), public-road-code-royal-decree-2024/p-94d606f0c1f7072a4a339097 (cited), public-road-code-royal-decree-2024/p-f9434bd32ab6e5a044af31dc (context), flemish-traffic-regulation-2024/p-95f23ebffc9aeca613b46f0d (context), flemish-traffic-regulation-2024/p-cb9b4dd85c76f6fa57baa35c (cited), flemish-traffic-regulation-2024/p-63e049c0ab45e08c7676c36d (context), flemish-traffic-regulation-2024/p-1589051e95d8b5128e03bcf6 (context), flemish-traffic-regulation-2024/p-5dd82077ecab6f90dff7370e (cited), flemish-traffic-regulation-2024/p-6c24a0f99a4ab8c64b104bb4 (context), road-code-1975/p-122c5991535953fad7a31d2c (context), road-code-1975/p-174e657f5f5b2d1a65501433 (cited), road-code-1975/p-4dc7a96f52edbd05bd5a09d5 (context), road-works-signalling-ministerial-decree-1999/p-b0ea9bc2c303776ee07b102e (context), road-works-signalling-ministerial-decree-1999/p-186b5b51ba86cadcc7612ea6 (cited), road-works-signalling-ministerial-decree-1999/p-d13cd54c4b59c61c7d59f1c8 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22","kind":"amendment","title":"Code of the public road (royal decree of 3 June 2024, in force 1 June 2027), art. 77, § 10 as amended by art. 54 of the royal decree of 30 June 2026: in case of works, temporary yellow road markings (no longer \"orange-yellow markings or orange-yellow studs\") may replace white markings and make the other white markings at the same place void; the report to the King recalls that temporary signs use fluorescent yellow foil (PTV 662, table 3, or equivalent) and adds variants of the temporary works signs F80, F81 and F83; the 2024 report says the former rules on signalling works (old art. 78) were not retained because they are a regional competence; in Flanders from 1 June 2027, art. 55 of the Flemish traffic regulation puts works signalling on whoever carries out the works and requires the authorisation of the mayor (or on a motorway the Flemish minister) for temporary lane markings; until 31 May 2027 the 1975 regulation describes temporary markings as orange lines or orange studs","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"public-road-code-royal-decree-2024","passageId":"p-2c6d50efb69ade0fea9a77ab","quote":"Ingeval van werken kunnen tijdelijke [1 gele wegmarkeringen]1 de witte wegmarkeringen vervangen; ze maken de andere witte wegmarkeringen die op dezelfde plaats zijn aangebracht waardeloos."},{"id":"e2","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-9ef74222df9a55fa93655ee0","quote":"worden de woorden \"oranje-gele wegmarkeringen of oranje-gele lichtspijkers\" vervangen door de woorden \"gele wegmarkeringen\""},{"id":"e3","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-c633eee72343ea6fe40a264e","quote":"Ter herinnering, de kleur van de folie voor tijdelijke borden moet voldoen aan fluorescerend geel volgens tabel 3 (PTV 4 - type 1/2/3 (geen veroudering)) van PTV 662 of gelijkwaardig. Daarom wordt de verwijzing naar de kleur \"oranje\" geschrapt."},{"id":"e4","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-c633eee72343ea6fe40a264e","quote":"De verwijzing naar \"oranje-gele lichtspijkers\" wordt geschrapt omdat deze in de praktijk niet worden gebruikt."},{"id":"e5","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-b2d7084f53212e73b4c3ecd0","quote":"Er zijn varianten toegevoegd van de aanwijzingsborden F80, F81 en F83 (tijdelijke aanwijzingen bij werken) zonder vermelding van de afstand."},{"id":"e6","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-14f731dfd0a80357be79dea2","quote":"De kleur van de folie voor tijdelijke borden moet voldoen aan fluorescerend geel volgens tabel 3 (PTV 4 - type 1/2/3 (geen veroudering)) van PTV 662 of gelijkwaardig."},{"id":"e7","sourceId":"public-road-code-royal-decree-2024","passageId":"p-94d606f0c1f7072a4a339097","quote":"Het oude artikel 78 met betrekking tot het signaleren van werken en verkeersbelemmeringen wordt niet langer behouden; het betreft een gewestelijke bevoegdheid."},{"id":"e8","sourceId":"flemish-traffic-regulation-2024","passageId":"p-cb9b4dd85c76f6fa57baa35c","versionId":"1516967","versionStart":"2027-06-01","quote":"Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert."},{"id":"e9","sourceId":"flemish-traffic-regulation-2024","passageId":"p-cb9b4dd85c76f6fa57baa35c","versionId":"1516967","versionStart":"2027-06-01","quote":"voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:"},{"id":"e10","sourceId":"flemish-traffic-regulation-2024","passageId":"p-cb9b4dd85c76f6fa57baa35c","versionId":"1516967","versionStart":"2027-06-01","quote":"de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1°."},{"id":"e11","sourceId":"flemish-traffic-regulation-2024","passageId":"p-5dd82077ecab6f90dff7370e","versionId":"1516964","versionStart":"2027-06-01","quote":"en ook de manier waarop de werken en verkeersbelemmeringen worden gesignaleerd."},{"id":"e12","sourceId":"road-code-1975","passageId":"p-174e657f5f5b2d1a65501433","quote":"Voorlopige markeringen om bij werken het verkeer te kanaliseren, worden gevormd door ofwel oranje doorlopende of onderbroken strepen, ofwel door oranje spijkers."},{"id":"e13","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-186b5b51ba86cadcc7612ea6","quote":"kalenderdagen, dan worden overlangse voorlopige markeringen die de rijstroken aanduiden aangebracht."},{"id":"e14","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"}],"actor":{"text":"Road authorities and whoever signals works on the public road; road users who must follow the markings.","evidenceIds":["e1"]},"action":{"text":"In case of works, temporary yellow road markings may replace the white markings and make the other white markings at the same place void; art. 54 of the 2026 amendment replaced the former reference to orange-yellow markings or studs with \"gele wegmarkeringen\".","evidenceIds":["e1","e2"]},"conditions":[{"text":"According to the reports to the King (explanatory, not normative): temporary signs must use fluorescent yellow foil under table 3 of PTV 662 or equivalent, the reference to orange was removed for that reason, orange-yellow studs were dropped as unused, and variants of the temporary works signs F80, F81 and F83 without distance were added.","evidenceIds":["e3","e4","e5","e6"]},{"text":"The federal code no longer contains the 1975 rule on signalling works and obstructions (old art. 78); the 2024 report to the King calls it a regional competence.","evidenceIds":["e7"]},{"text":"In Flanders from 1 June 2027, art. 55 of the Flemish traffic regulation (the successor of old art. 78) puts the signalling of works on whoever carries out the works, and temporary lane markings, like priority, prohibition, mandatory, stopping and parking signs, may only be applied with the authorisation of the Flemish minister or delegate on a motorway or of the mayor or the mayor's delegate on other roads; the Flemish ministers set how works and obstacles are signalled (art. 52).","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"Art. 54 of the amending decree in force 16 July 2026; the code itself applies from 1 June 2027.","evidenceIds":["e2"]},{"text":"Until 31 May 2027 the 1975 regulation (art. 73.1) describes temporary markings that channel traffic at works as orange continuous or broken lines or orange studs, and the ministerial decree of 7 May 1999 (art. 2.1.1.5°, category 1 works on motorways) requires temporary lane markings where traffic must be channelled at works lasting more than 7 calendar days; the copy of that decree marks it repealed for the Walloon Region from 1 March 2021.","evidenceIds":["e12","e13","e14"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (archived as `road-code-1975`, Justel text updated to 16 October 2026); of it only arts. 2.2, 73.1 and 78 were read for this proposition. Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","Amending text: royal decree of 30 June 2026 amending the royal decree of 3 June 2024 on the Code of the public road and annexes (Belgian Official Gazette 15 July 2026, numac 2026004490, in force 16 July 2026 by its art. 62; erratum published 27 July 2026), Justel page archived by the project (SHA-256 e192f24d…4138cf). Its \"Verslag aan de Koning\" is an explanatory report to the King, not normative text; statements quoted from it are the minister's explanation only.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","PTV 662 is a paid text listed in the texts to buy and was not read; the colour rule for sign foil stays the report's explanation only. The Flemish rules replacing old art. 78 (arts. 52, 55 to 57 of the Flemish traffic regulation of 19 July 2024, Codex version from 1 June 2027) were read on 10 December 2026; Justel lists no implementing decree of that regulation, so no Flemish ministerial decree on how works are signalled is archived, and whether the ministerial decree of 7 May 1999 (`road-works-signalling-ministerial-decree-1999`, based on the 1975 regulation) still applies in Flanders after 1 June 2027 is not in the copies. Art. 55 does not repeat the 1999 rule that the authorisation is kept on the works. The colour moves from orange (1975 regulation, art. 73.1) to yellow (Code, art. 77, § 10) on 1 June 2027; these are successive texts, not a conflict between texts in force at the same time, and Flie shows no marking colour, so no open question is recorded. The Walloon government decree of 16 December 2020 (`walloon-worksite-signalling-decree-2020`, art. 72) repeals the 1999 decree for Wallonia; its own rules on temporary markings and the Brussels rule replacing art. 78 were not read for this proposition.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pipelines-works-royal-decree-1988 p-47a0b23ea1202b2d0795436a (cited by lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-e2500539-d84e-43a5-a6c4-f592766650ca)

```text
Art. 3.[1 De bepalingen van dit artikel zijn van toepassing op de werken die geen kleine geplande werken zijn, noch herstellingswerken die spoed eisen.
Vanaf het ontwerpen van werken wint de bouwheer of, in zijn naam, de ontwerper, inlichtingen in, ten einde te weten of de ontworpen werken zich in een beschermde zone bevinden. Daartoe raadpleegt hij het centraal meldpunt om te weten of de ontworpen werken zich in een beschermde zone bevinden.
De bouwheer of, namens deze, de ontwerper verwittigt onmiddellijk de vervoerders van de aard, de planning en de plaats van de ontworpen werken door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na de ontvangst van deze kennisgeving, geven de vervoerders de nuttige beschikbare inlichtingen over de bestaande vervoerinstallaties, waaronder de situatieplannen van de bestaande en, in voorkomend geval, de in ontwerp zijnde vervoerinstallaties alsook de veiligheidsvoorschriften die voor en na de start van de werken moeten worden nageleefd.
Na ontvangst van die inlichtingen pleegt de bouwheer of, namens deze, de ontwerper met de vervoerders overleg over de omvang van de beschermde zone en over de maatregelen die moeten worden genomen ter beveiliging en instandhouding van de vervoerinstallaties. Bij dit overleg wordt nagegaan welke algemene en gebeurlijk bijzondere richtlijnen eigen aan iedere vervoerinstallatie bij het uitvoeren van werken in hun nabijheid moeten worden nageleefd, alsook de methoden van plaatsbepaling die vereist zijn in het geval van de ontworpen werken.
De bouwheer of, namens deze, de ontwerper deelt aan de aannemer de ingewonnen inlichtingen en de te nemen maatregelen mee.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-37dda205312d282f0a8f92b1 (cited by lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-608832f4-cb9a-47e7-88b2-d4505472b646, lk-e2500539-d84e-43a5-a6c4-f592766650ca)

```text
Art. 4.[1 De bepalingen van dit artikel zijn van toepassing op alle werken uitgezonderd de in artikel 5/1 bedoelde herstellingswerken die spoed eisen.
Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties.
De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen deze vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties, met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden.
Na ontvangst van die inlichtingen pleegt de aannemer overleg met de vervoerders en voorziet in de beschermde zone de bijkomende maatregelen die moeten genomen worden ten einde de veiligheid en de goede instandhouding van de vervoerinstallaties te verzekeren.
De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-c218bbbc97c7ee129e09cb22 (cited by lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-608832f4-cb9a-47e7-88b2-d4505472b646)

```text
Art. 5.[1 Behoudens bij de in artikel 5/1 bedoelde herstellingswerken die spoed eisen, kan tot de uitvoering van de werken in een beschermde zone niet worden overgegaan dan nadat de aannemer in antwoord op zijn, in de artikelen 3, derde lid, en 4, derde lid, bedoelde, kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals bepaald in de artikelen 3, derde lid, en 4, derde lid, ontvangen heeft.
Onverminderd de verplichtingen van de vervoerder zoals bepaald in de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen, mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen.
De vervoerder kan beslissen af te wijken van het tweede lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven. In voorkomend geval wordt de keuze van afwijking in het document van vaststelling bedoeld in het vierde lid opgenomen.
De betrokken vervoerder(s) maakt/maken ter plaatse een document van vaststelling op waarin de veiligheids- en instandhoudingsmaatregelen, en de vaststellingen worden opgenomen. Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken. Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer.
De aannemer is verantwoordelijk voor het instandhouden van de markering van het trac� van de vervoerinstallaties op de werf zoals zij werd vastgelegd in het document van vaststelling bedoeld in het vierde lid.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-e306bcb22b1291ec6570a257 (cited by lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b, lk-608832f4-cb9a-47e7-88b2-d4505472b646, lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5, lk-dfe85876-249f-403e-974d-230971cfc041, lk-e2500539-d84e-43a5-a6c4-f592766650ca)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1� de werken: alle werken die onder, op of boven openbaar domein of particuliere eigendommen worden uitgevoerd en vervoerinstallaties kunnen schaden, onder meer het bouwen, het afbreken, het aanleggen van draineerbuizen, het diepploegen en diepwoelen, uitgraven of uitvoeren van grondwerk op een diepte van meer dan vijftig centimeter, het aanaarden, het boren, het persen, het inheien van palen of schuttingsplanken, het opstapelen op de grond van zware voorwerpen, het wijzigen van het grondprofiel, het aanplanten of verwijderen van diepwortelende planten, mijn-, graverij- of groefwerken, het verkeer met zware werktuigen buiten de hiervoor aangelegde wegen, het gebruik van springstoffen, het ruimen van grachten;
2� de bouwheer: elke natuurlijke of rechtspersoon die beslist werken te verwezenlijken, ongeacht of die voor het ontwerp of de uitvoering van de werken een beroep doet op derden;
3� de ontwerper: elke natuurlijke persoon of rechtspersoon belast met de studie van de uit te voeren werken en het opstellen van een ontwerp;
4� de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;
5� de vervoerder: de houder van een vervoersvergunning;
6� de beschermde zone: de zone die de vervoerinstallaties inkadert op 15 meter aan weerszijden van hun inplanting, in voorkomend geval uitgebreid tot de zone waar de uitvoering van de werken de stabiliteit van de voormelde zone of de integriteit van de vervoerinstallaties kan schaden, uitgezonderd voor de toepassing van hoofdstuk III waar de beschermde zone 15 meter aan weerszijden van de vervoerinstallaties bedraagt, of kleinere breedte zoals overeengekomen tussen de vervoerder en de uitbater van ondergrondse bouwwerken van openbaar nut;
7� de uitbater van ondergrondse bouwwerken van openbaar nut: de uitbater van ondergrondse bouwwerken aangewend als openbare nutsvoorzieningen, die regelmatige en veelvuldige ingrepen vergen, te weten de netten van de distributiediensten van water, elektriciteit, gas, stoom, warmte en warmwater, de netten van stadsverwarming, de netten van teledistributie en telecommunicatie, de rioleringsnetten, en de netten voor vervoer van elektriciteit door middel van ondergrondse kabels;
8� het centraal meldpunt: de internettoepassing die als doel heeft iedereen die werken plant de mogelijkheid te geven zich te informeren over de aanwezigheid van vervoersinstallaties in de nabijheid van de bedoelde werken; deze toepassing mag enkel worden ge�xploiteerd door rechtspersonen die hiervoor zijn aangesteld door de minister bevoegd voor Energie. Met "centraal meldpunt" wordt ook bedoeld een met het centraal meldpunt verbonden en door een bevoegde gewestelijke overheid erkende internettoepassing met gelijkaardige doelstelling;
9� de kleine geplande werken: de werken zoals die van aansluiting, onderhoud, controle, bescherming en opzoeking, waarvoor enkel uitgravingen van geringe omvang nodig zijn. Het diepwoelen, diepploegen en het ruimen van grachten zijn eveneens kleine geplande werken;
10� de herstellingswerken die spoed eisen: elke interventie als reactie op een incident dat de veiligheid van personen of goederen in het gedrang brengt, of voor het behoud van de openbare dienstverlening. Worden onder andere beschouwd als herstellingswerken die spoed eisen: het lek op een water- of gasleiding, de onderbreking van een netwerk, een elektrisch incident, het dreigend risico van een incident op een kabel of leiding, de verzakking van de wegenis;
11� het manueel werken: het werken zonder hulpmiddelen die aangedreven zijn door een externe energiebron. Het werken met een zuigwagen met een zachte kop wordt gelijkgesteld met manueel werken;
12� de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen: de code zoals goedgekeurd door het ministerieel besluit van 7 juni 2017 tot goedkeuring van de Technische Code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen.]1
----------
(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>
HOOFDSTUK II. - Uitvoering van werken in een beschermde zone in het algemeen.
```

### pipelines-works-royal-decree-1988 p-d706e4d2bb6c0e5462a4b30c (cited by lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b, lk-608832f4-cb9a-47e7-88b2-d4505472b646, lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5, lk-dfe85876-249f-403e-974d-230971cfc041, lk-e2500539-d84e-43a5-a6c4-f592766650ca)

```text
Art. 2.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-0d7bd2b5b1c5ac751ee5298f (context by lk-09c76cb5-897d-4e43-b1ba-32f89facfa42, lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b, lk-608832f4-cb9a-47e7-88b2-d4505472b646, lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5, lk-dfe85876-249f-403e-974d-230971cfc041, lk-e2500539-d84e-43a5-a6c4-f592766650ca)

```text
Tekst
HOOFDSTUK I. - Begripsbepalingen.
```

### public-road-code-royal-decree-2024 p-3936eb755dd8aa9e860e4fca (context by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
Art. 4. Bevelen van bevoegde personen.
� 1. De weggebruikers moeten onmiddellijk gevolg geven aan de bevelen van de bevoegde personen.
� 2. Als bevelen worden onder andere beschouwd:
1� de arm recht opgestoken. Dit betekent dat alle weggebruikers moeten stoppen. Wie zich reeds op het kruispunt bevindt, moet het zo snel mogelijk vrijmaken;
2� de arm of de armen horizontaal uitgestrekt. Dit betekent dat de weggebruikers die naderen uit een richting die de arm of armen dwarsen, moeten stoppen;
3� het heen en weer zwaaien met een rood licht. Dit betekent dat de weggebruikers naar wie het licht gericht is, moeten stoppen.
� 3. De bevelen gericht tot de in beweging zijnde weggebruikers kunnen slechts gegeven worden door personen die de kentekens van hun functie dragen.
Die kentekens moeten zowel `s nachts als bij dag te herkennen zijn.
� 4. Elke bestuurder van een stilstaand of geparkeerd voertuig moet dit verplaatsen zodra hij daartoe door een bevoegd persoon aangemaand wordt.
Weigert de bestuurder of is hij afwezig, dan mag de bevoegde persoon ambtshalve voor de verplaatsing van het voertuig zorgen. De verplaatsing gebeurt op risico en kosten van de bestuurder en de burgerlijk aansprakelijke personen, behalve wanneer de bestuurder afwezig is en het voertuig reglementair is geparkeerd.
Zonder het optreden van een bevoegd persoon kan dit recht in dezelfde omstandigheden, niet door een weggebruiker uitgeoefend worden.
� 5. Elke weggebruiker die meer dan 15 jaar oud is moet zijn identiteitskaart of het als zodanig geldend bewijs overhandigen op elk door een bevoegd persoon gedaan verzoek naar aanleiding van een overtreding op de wet betreffende de politie over het Wegverkeer, of haar uitvoeringsbesluiten, of van een verkeersongeval.
De vrijstellingen, toelatingen en doorgangskaarten bepaald in deze code moeten worden overhandigd op elk door een bevoegd persoon gedaan verzoek.
```

### public-road-code-royal-decree-2024 p-c34b042a516085d211394907 (cited by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
Art. 5.Aanwijzingen van signaalgevers.
� 1. De weggebruikers moeten onmiddellijk gevolg geven aan de aanwijzingen van de signaalgevers.
� 2. De signaalgevers mogen aanwijzingen geven aan de weggebruikers in de volgende gevallen:
1� om de veiligheid te verzekeren bij het oversteken of begeleiden van kinderen te voet of per fiets, personen met een handicap of oudere personen;
2� om de veiligheid te verzekeren van groepen weggebruikers tijdens hun tocht;
3� om de veiligheid te verzekeren tijdens culturele, sportieve en toeristische evenementen;
4� om de veiligheid te verzekeren tijdens wielerwedstrijden en niet gemotoriseerde sportwedstrijden- of competities.
� 3. De signaalgevers moeten:
1� een retro-reflecterende veiligheidsvest dragen met het opschrift "signaalgever" op de voorkant en de achterkant en uitgerust zijn met een schijf waarop het verkeersbord C3 afgebeeld is [1 en waarvan het model bepaald wordt door de minister bevoegd voor het wegverkeer]1 of met het in artikel 4, � 2, 3� bedoelde rood licht;
2� een minimumleeftijd hebben van:
a) 25 jaar voor groepen motorfietsers;
b) 18 jaar voor wielerwedstrijden en niet gemotoriseerde sportwedstrijden of competities of tijdens culturele, sportieve en toeristische evenementen, groepen ruiters;
c) 16 jaar voor het oversteken of begeleiden van kinderen, personen met een handicap, oudere personen of voor groepen weggebruikers andere dan motorfietsers of ruiters.
� 4. Met het oog op het verzekeren van een vlotte doorstroming en veilig verkeer, mogen de signaalgevers de volgende aanwijzingen geven [1 met de schijf of het rood licht bedoeld in � 3, 1�]1:
1� het verkeer stilleggen;
2� het verkeer omleiden [1 ...]1.
Zij mogen op plaatsen waar het verkeer geregeld wordt door verkeerslichten, op autowegen en op autosnelwegen en op de opritten en afritten ervan geen aanwijzingen geven.
----------
(1)<KB 2026-06-30/09, art. 3, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-983e1c4129ba1de1cc6c6be4 (context by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
Art. 6. Hi�rarchische rangorde van de bevelen en aanwijzingen, verkeerstekens en verkeersregels.
De weggebruikers moeten gevolg geven, in de volgende volgorde, aan:
1� de bevelen van de bevoegde personen gegeven overeenkomstig artikel 4;
2� de verkeerslichten wanneer deze regelmatig zijn naar de vorm en voldoende zichtbaar zijn.
Evenwel:
a) de voorrangsborden blijven gelden bij het oranje-geel knipperlicht en bij de lichten geplaatst boven de rijstroken of andere delen van de openbare weg, bedoeld in artikel 59;
b) het voorrangsbord B22 blijft gelden bij de verkeerslichten bedoeld in de artikelen 57 en 60;
3� de aanwijzingen van de signaalgevers gegeven overeenkomstig artikel 5 van dit reglement;
4� de verkeersborden en wegmarkeringen wanneer deze regelmatig zijn naar de vorm en voldoende zichtbaar zijn;
5� de verkeersregels zoals opgenomen in deze code.
HOOFDSTUK 3. - Regels voor het gebruik van de openbare weg.
Afdeling 1. - Algemene gedragsregels voor de weggebruikers.
```

### public-road-code-royal-decree-2024 p-0f70f4dfb9ba793d182161e6 (context by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
Art. 4 - Bevelen van bevoegde personen.
Bepaalde formuleringen van artikel 4 worden aangepast om redenen van duidelijkheid en ook de bepaling met betrekking tot de verplichting de identiteitskaart of het als zodanig geldend bewijs te overhandigen op elk door een bevoegd persoon gedaan verzoek, naar aanleiding van een overtreding of ongeval, (oud artikel 59.1 en 52) werd hier opgenomen.
In zijn advies heeft de Raad van State aangegeven dat paragraaf 4, 2de lid, een rechtsgrondslag vereiste. Bevraagd hierover heeft Centrex Wegverkeer, in een nota van 27 mei 2024, gesteld dat het noodzakelijk is de regel te behouden die stelt dat de verplaatsing op eigen risico en kosten van de bestuurder gebeurt. Er moet worden opgemerkt dat deze regel slechts in twee gevallen van toepassing is, namelijk wanneer het voertuig reglementair geparkeerd is en de bestuurder ter plaatse aanwezig is, maar weigert zijn voertuig te verplaatsen op bevel van de politie, of wanneer de bestuurder afwezig is maar het voertuig niet reglementair geparkeerd is. In beide gevallen heeft de bestuurder de bepalingen van de Code van de openbare weg niet nageleefd, en deze niet-naleving vormt per definitie een fout, waarvan de bestuurder tot op zekere hoogte de gevolgen moet aanvaarden. Om rechtsonzekerheid over dit punt te voorkomen, moet de opportuniteit van een wettelijke basis verder worden onderzocht. In afwachting daarvan zou de loutere afschaffing van de regel problematisch zijn voor de goede uitvoering van de administratieve politietaken.
De regels met betrekking tot de verplichting tot het overhandigen van alle vrijstellingen, toelatingen en doorgangskaarten op elke door een bevoegd persoon gedaan verzoek, worden eveneens in dit artikel gegroepeerd.
In de Franse tekst wordt het woord "pr�senter" vervangen door het woord "soumettre" en in de Nederlandse tekst wordt het woord "vertonen" vervangen door het woord "overhandigen" om duidelijk te maken dat deze zaken, op verzoek van de bevoegde personen, daadwerkelijk aan hen moeten worden overhandigd.
```

### public-road-code-royal-decree-2024 p-625220546926f686841918c0 (cited by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
Art. 5 - Aanwijzingen van signaalgevers.
Het nieuw artikel 5 groepeert, op een duidelijke en gestructureerde manier, alle regels die betrekking hebben op signaalgevers (bevoegdheden, uitrusting, leeftijd, ...) die vroeger verspreid waren over verschillende artikelen (artikel 40bis: gemachtigd opzichters; artikel 41.3� : signaalgevers, wegkapiteins, groepsleiders en werfopzichters; artikel 43bis en ter: wegkapiteins; artikel 59.19: signaalgevers; artikel 59.21: opzichters). Voortaan bestaat er ��n statuut voor alle types van signaalgevers. Het huidige stelsel wordt licht gewijzigd, maar de vereenvoudiging gebeurde vooral door het bestaande te groeperen en te herschrijven en overbodige terminologie weg te laten.
De verwijzing naar werfleiders en begeleiders van uitzonderlijk vervoer wordt uit de tekst geschrapt, aangezien deze onder de bevoegdheid van de gewesten vallen.
Voor wat betreft de voorwaarden van de uitoefening voorziet artikel 5, � 3, 1� nu in een standaarduitrusting, bestaande uit een bord C3 en een retro-reflecterende veiligheidsvest met het opschrift "signaalgever" op de voorkant en op de achterkant. Het dragen van de armband wordt geschrapt.
� 3, 2� voorziet de minimumleeftijden van de signaalgevers, van de hoogste naar de laagste leeftijd, dus 25, 18 en 16 jaar.
� 4 verduidelijkt wat de signaalgevers wel en niet mogen doen. Deze bepaling is in twee opzichten belangrijk. Enerzijds voor de signaalgever, die zo zijn bevoegdheid en de daaruit voortvloeiende verantwoordelijkheid kent, en anderzijds voor de weggebruiker. Want hoewel hij niet met een bevoegde persoon te maken heeft, moet hij toch begrijpen dat de aanwijzingen wettig zijn.
In vergelijking met de bevelen van bevoegde personen zijn de aanwijzingen van de signaalgevers beperkt tot wat strikt noodzakelijk is voor het goede verloop van de activiteiten waarvoor zij worden ingezet.
Het is in ieder geval uitgesloten dat een signaalgever het verkeer stillegt of bevelen geeft aan de bestuurders en voetgangers op kruispunten met verkeerslichten. Indien nodig zal er een bevoegd persoon aanwezig zijn, ofwel zullen de verkeerslichten buiten werking gesteld worden (oranje knipperlicht).
Het is ook uitgesloten dat een signaalgever aanwijzingen geeft op een autosnelweg, een autoweg of op de op- en uitritten ervan, om te vermijden dat het verkeer op die assen zou worden verstoord.
De opleiding voor de "gemachtigde opzichters (voormalige naam van de signaalgevers die groepen kinderen, ouderen of gehandicapten begeleiden) wordt achterwege gelaten omdat er geen opleiding is voorzien voor de andere soorten signaalgevers die dezelfde verantwoordelijkheden hebben.
Het blijft vanzelfsprekend aan te raden dat gemeenten die beroep doen op signaalgevers, bijvoorbeeld aan een oversteek in de buurt van een school, een opleiding organiseren over de belangrijkste regels die deze personen moeten kennen.
```

### public-road-code-royal-decree-2024 p-23cd472cd9044eff0ed6ec38 (context by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
Art. 6 - Hi�rarchische rangorde van de bevelen en aanwijzingen, verkeerstekens en verkeerregels.
Het nieuwe artikel 6, dat een fusie is van de oude artikelen 5 en 6, legt duidelijk de rangorde vast tussen de bevelen van bevoegde personen, de verkeerslichten, de aanwijzingen van de signaalgevers, de verkeersborden en de wegmarkeringen, en de algemene verkeersregels. Met algemene verkeersregels wordt bedoeld de verkeersregels die gelden in afwezigheid van verkeerstekens die een afwijking op die verkeersregels tot doel hebben.
In artikel 6, 4�, wordt de oude formulering van artikel 5 opgenomen, met uitzondering van de regel die stelt dat de verkeerstekens "overeenkomstig dit reglement" moeten worden geplaatst.
HOOFDSTUK 3. - Regels voor het gebruik van de openbare weg.
Afdeling 1. - Algemene gedragsregels voor de weggebruikers.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-eb6649778cfe57b4e70a1275 (context by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
Artikel 2.
Dit artikel verleent de controleurs die deel uitmaken van het personeel van de veiligheidsdienst en van de infrastructuurbeheerder als bedoeld in de wet op de politie van de spoorwegen, bij de uitoefening van hun dienst, het recht om bevelen te geven en verduidelijkt de betekenis van het verbod om een spoorwegovergang te betreden.
Punt 51 van de definities met betrekking tot de parkeerkaart voor personen met een handicap wordt aangepast om deze definitie, die als wettelijke grondslag dient voor het ministerieel besluit van 7 mei 1999 betreffende de parkeerkaart voor personen met een handicap, op verzoek van de betrokken administratie aan te vullen.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-179d4bbb17da0e07f23a2add (cited by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
Artikel 3.
Er wordt heringevoerd dat de schijf waarop het verkeersbord C3 afgebeeld is en die door signaalgevers wordt gebruikt, moet voldoen aan het model dat is vastgesteld door de minister die bevoegd is voor het wegverkeer (zie het ministerieel besluit van 1 december 1975 tot vaststelling van de kenmerken van bepaalde schijven, signalen en borden, voorgeschreven door de algemene verkeersreglementering).
Voor meer duidelijkheid wordt in � 4 van artikel 5 van de Code van de openbare weg uitdrukkelijk vermeld op welke manier signaalgevers aanwijzingen kunnen geven, meer bepaald met behulp van de schijf of het rood licht.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-b64008ba6ae153429939bb03 (context by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
Artikel 4.
In het opschrift van artikel 6 van de Code van de openbare weg worden in de Franse tekst de woorden "signaux routiers" vervangen door de woorden "signalisation routi�re" omdat deze term omvattender verwijst naar verkeersborden, wegmarkeringen en verkeerslichten. De term "signaux" verwijst alleen naar verkeersborden.
```

### flemish-traffic-regulation-2024 p-42bd1a09238d04cdc9e7ab66 (context by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
§5. Weggebruikers die ouder zijn dan vijftien jaar, overhandigen hun identiteitskaart of het als zodanig geldend bewijs op elk verzoek van een bevoegd persoon, naar aanleiding van:
1° een overtreding op de wet betreffende de politie over het wegverkeer, gecoördineerd op 16 maart 1968 of de uitvoeringsbesluiten ervan;
2° een verkeersongeval.
```

### flemish-traffic-regulation-2024 p-206c1886a7d633f728a80be1 (cited by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
§1. Onverminderd de gevallen, vermeld in artikel 5, §2, van het koninklijk besluit van 3 juni 2024, volgen de weggebruikers onmiddellijk de aanwijzingen op die worden gegeven door de volgende signaalgevers:
1° de werfopzichters van het personeel van de werken op de openbare weg;
2° de verkeerscoördinators en de begeleiders van uitzonderlijke voertuigen, vermeld in artikel 1, 5° en 6°, van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer.
```

### flemish-traffic-regulation-2024 p-fa1bb2c7f34a99d8acdea1fd (cited by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
§2. De signaalgevers, vermeld in paragraaf 1, kunnen de aanwijzingen, vermeld in artikel 5, §4, eerste lid, 1° en 2°, van het koninklijk besluit van 3 juni 2024, geven.
Om het verkeer stil te leggen en om het verkeer om te leiden via een andere reisweg, gebruiken de signaalgevers, vermeld in paragraaf 1, een schijf waarop het verkeersbord C3 is afgebeeld en waarvan de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, de eigenschappen bepaalt, of met het rood licht, vermeld in artikel 4, §2, 3°, van het koninklijk besluit van 3 juni 2024.
```

### flemish-traffic-regulation-2024 p-30a3dc8a054d85ce26cfb778 (cited by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
§3. De signaalgevers, vermeld in paragraaf 1, dragen een retroreflecterend veiligheidsvest met hun functie als opschrift op de voor- en achterkant.
```

### flemish-traffic-regulation-2024 p-beb4e580634aee3732202e53 (context by lk-105b6784-495d-47a5-9b2e-bb6f7ef4badd)

```text
De bevelen van de bevoegde personen, de aanwijzingen van de signaalgevers, de verkeerstekens en de verkeersregels, volgen dezelfde hiërarchie als vermeld in artikel 6 van het koninklijk besluit van 3 juni 2024.
```

### pipelines-works-royal-decree-1988 p-e2cbbd99ccae0ae2383355a6 (context by lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b, lk-608832f4-cb9a-47e7-88b2-d4505472b646, lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5, lk-dfe85876-249f-403e-974d-230971cfc041)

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

### pipelines-works-royal-decree-1988 p-d005a8d707b3a97f83022a68 (cited by lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b, lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5, lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Art. 6.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde.]1
----------
(1)<KB 2019-04-22/17, art. 5, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-c5b3530fa4aa01619f09f5fb (cited by lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b, lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5, lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Art. 6/1. [1 Algemene informatieverstrekking.
De vervoerders stellen jaarlijks voor het einde van de maand januari een digitale versie van de meest recente gegevens betreffende de aanwezigheid van de vervoersinstallaties alsook van hun geplande nieuwe vervoersinstallaties in het exploitatiegebied van elke betrokken uitbater van ondergrondse bouwwerken van openbaar nut gratis ter beschikking van deze laatsten. Deze informatie bestaat minstens uit de geografische co�rdinaten in Lambert 72, op schaal 1/10.000e, van de beschermde zones en uit de contactgegevens van elke betrokken vervoerder, met inbegrip van het telefoonnummer van een centrale dispatching of gelijkwaardig die 24/24h en 7/7d bereikbaar is.
Elke relevante wijziging aan die informatie wordt aan de uitbaters van ondergrondse bouwwerken van openbaar nut meegedeeld via een nieuwe digitale versie.
De uitbater van ondergrondse bouwwerken van openbaar nut of de vervoerder die werken wenst uit te voeren deelt aan de aannemer de informatie bedoeld in het eerste en tweede lid, die hij van de vervoerders heeft ontvangen en die nuttig is voor de uitvoering van de werken in het kader van de specifieke opdracht mee en wijst hem op de verplichtingen opgelegd door dit besluit. Deze overdracht van informatie ontheft de aannemer niet van zijn verplichtingen om via de voorziene procedure melding te doen en informatie aan te vragen.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-42fe6b048470d71868897e48 (cited by lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b, lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5)

```text
Art. 6/2. [1 Werken andere dan deze bepaald in de artikelen 6/3 en 6/4.
� 1. Vanaf het ontwerpen van werken wint de bouwheer of, in zijn naam, de ontwerper, inlichtingen in, ten einde te weten of de ontworpen werken zich in een beschermde zone bevinden. Daartoe raadpleegt hij het centraal meldpunt om te weten of de ontworpen werken zich in een beschermde zone bevinden.
De bouwheer of, namens deze, de ontwerper verwittigt onmiddellijk de vervoerders van de aard, de planning en de plaats van de ontworpen werken door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na ontvangst van deze kennisgeving, geven de vervoerders de nuttige beschikbare inlichtingen over de bestaande vervoerinstallaties, waaronder de situatieplannen van de bestaande en, in voorkomend geval, van de in ontwerp zijnde vervoerinstallaties en de veiligheidsvoorschriften die voor en na de start van de werken moeten worden nageleefd.
Indien de vervoerder meer inlichtingen nodig heeft van de bouwheer of ontwerper over de ontworpen werken om hem de passende veiligheidsvoorschriften te kunnen bezorgen en/of indien hij meent dat bijzondere richtlijnen vereist zijn die eigen zijn aan de bestaande vervoersinstallaties en die de gangbare zorgvuldigheid en werkmethoden van de uitbater van ondergrondse bouwwerken van openbaar nut en zijn aannemers overschrijden, nodigt hij telefonisch, zo snel mogelijk na ontvangst van de kennisgeving bedoeld in het eerste lid, de bouwheer of de ontwerper uit voor overleg. Dit overleg vindt plaats binnen de vijftien werkdagen na ontvangst van deze kennisgeving. Indien dit door omstandigheden niet haalbaar is, kan in onderling overleg een datum binnen een redelijke termijn afgesproken worden. Voor werken waarbij de uitbater van ondergrondse bouwwerken van openbaar nut gebonden is aan een bindende termijn, vindt het overleg plaats binnen de termijn van vijftien werkdagen vanaf ontvangst van de kennisgeving bedoeld in het eerste lid of indien een langere termijn wordt overeengekomen, binnen de termijn zoals meegedeeld in het telefonisch contact.
De bouwheer of, namens deze, de ontwerper deelt aan de aannemer de ingewonnen inlichtingen en de te nemen maatregelen mee.
� 2. Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties.
De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen de vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties, met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden.
Indien de vervoerder meer inlichtingen nodig heeft van de aannemer over de ontworpen werken om hem de passende veiligheidsvoorschriften te kunnen bezorgen en/of indien hij meent dat bijzondere richtlijnen vereist zijn die eigen zijn aan de bestaande vervoersinstallaties en die de gangbare zorgvuldigheid en werkmethoden van de uitbater van ondergrondse bouwwerken van openbaar nut en zijn aannemers overschrijden, nodigt hij telefonisch, zo snel mogelijk na ontvangst van de kennisgeving bedoeld in het tweede lid, de aannemer uit voor overleg. Dit overleg vindt plaats binnen de vijftien werkdagen vanaf ontvangst van deze kennisgeving. Indien dit door omstandigheden niet haalbaar is, kan in onderling overleg een datum binnen een redelijke termijn afgesproken worden. Voor werken waarbij de uitbater van ondergrondse bouwwerken van openbaar nut gebonden is aan een bindende termijn, vindt het overleg plaats binnen de termijn van vijftien werkdagen vanaf ontvangst van dat bericht of indien een langere termijn wordt overeengekomen, binnen de termijn zoals meegedeeld in het telefonisch contact.
De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken.
� 3. Er kan niet tot de uitvoering van werken in een beschermde zone worden overgegaan dan nadat de aannemer in antwoord op zijn in paragraaf 2, tweede lid, bedoelde kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals bepaald in hetzelfde lid, ontvangen heeft.
Onverminderd de verplichtingen van de vervoerder zoals bepaald in de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen, mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen.
De vervoerder kan beslissen af te wijken van het tweede lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven. In voorkomend geval wordt de keuze van afwijking in het document van vaststelling bedoeld in het vierde lid opgenomen.
De betrokken vervoerder(s) maakt/maken ter plaatse een document van vaststelling op waarin de veiligheids- en instandhoudingsmaatregelen, en de vaststellingen worden opgenomen. Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken. Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer.
De aannemer is verantwoordelijk voor het instandhouden van de markering van het trac� van de vervoerinstallaties op de werf zoals zij werd vastgesteld in het document van vaststelling bedoeld in het vierde lid.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-37fd8d60cfa27614b9b7c4be (cited by lk-304408ba-4dc4-4bfa-9e2c-4cf564d9b780, lk-414514ef-d478-4eef-a966-7e743739c36b, lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5, lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Art. 6/3. [1 Kleine geplande werken
� 1. De bepalingen van deze paragraaf en paragraaf 2 zijn van toepassing op kleine geplande werken, andere dan manuele werken.
Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties.
De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen de vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties, met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden.
De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken.
Er kan niet tot de uitvoering van de werken in een beschermde zone worden overgegaan dan nadat de aannemer in antwoord op zijn in derde lid bedoelde kennisgeving, van alle betrokken vervoerders de nuttige beschikbare inlichtingen, zoals in hetzelfde lid bepaald, ontvangen heeft.
Onverminderd de verplichtingen van de vervoerder zoals bepaald in de technische code voor de bedrijfsvoering, het toezicht, het onderhoud en de inspecties van installaties voor het vervoer door middel van leidingen, mogen de werken door de aannemer slechts uitgevoerd worden nadat hij, in aanwezigheid van de vervoerder, door proefsleuven de ligging van de vervoerinstallaties op de plaats van de uit te voeren werken heeft bepaald en alle maatregelen ter beveiliging en instandhouding van die vervoerinstallaties heeft genomen.
De vervoerder kan beslissen af te wijken van het zesde lid door niet te laten overgaan tot het uitvoeren van proefsleuven of niet aanwezig te hoeven zijn bij het graven van de proefsleuven. In voorkomend geval wordt de keuze van afwijking in het document van vaststelling bedoeld in het zevende lid opgenomen.
De betrokken vervoerder(s) maakt/maken ter plaatse een document van vaststelling op waarin de veiligheids- en instandhoudingsmaatregelen, en de vaststellingen worden opgenomen. Dit document wordt door de aannemer en vervoerder ondertekend en is te allen tijde worden raadpleegbaar op de plaats van de uitvoering van de werken. Als de vervoerder zich niet op de plaats van de uitvoering van de werken begeeft, maakt hij een document op waarin zijn beoordeling is opgenomen en maakt hij het over aan de aannemer.
De aannemer is verantwoordelijk voor het instandhouden van de markering van het trac� van de vervoerinstallaties op de werf zoals zij werd vastgesteld in het document van vaststelling bedoeld in het zevende lid.
� 2. Kleine geplande werken die manueel worden uitgevoerd mogen in een beschermde zone worden aangevat, mits de bouwheer de betrokken vervoerders middels elektronische kennisgeving via het centraal meldpunt hiervan in kennis stelt. Deze kennisgeving gebeurt minstens drie werkdagen voorafgaand aan de aanvang van de werken. De betrokken vervoerders zijn niet verplicht te antwoorden op de kennisgeving.
De aannemer zal minstens drie werkdagen voorafgaand aan de aanvang van de werken telefonisch de start van de werken bevestigen aan de betrokken vervoerders. Tijdens deze telefonische melding kan de vervoerder aangeven aanwezig te willen zijn bij de aanvang van de werken.
Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen.
Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm, dan zal (zullen) de betrokken vervoerder(s) onmiddellijk telefonisch worden ingelicht hetzij door de vervoerder die werken wenst uit te voeren of de uitbater van ondergrondse bouwwerken van openbaar nut, hetzij door de aannemer.
De werken met gebruik van mechanische middelen worden in de beschermde zone stopgezet totdat een van de vervoerder(s) zijn/hun toestemming tot verderzetting heeft/hebben gegeven en eventueel bijkomende maatregelen heeft/hebben opgelegd om veilig verder te werken. Deze vervoerder(s) zal/zullen ten laatste twee werkdagen na de melding van stopzetting van de werken na afspraak met de betrokken aannemer op de betrokken locatie de leiding op tegensprekelijke wijze tussen de vervoerder en de aannemer uitzetten, desgevallend bijkomende maatregelen opleggen, om, indien mogelijk, een toestemming tot verderzetting te verstrekken. Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken.
Tevens is het gebruik van mechanische middelen toegelaten zodra de vervoerder via telefoon, e-mail of fax meedeelt dat, rekening houdende met de ligging en de aard van de werken, de ligging van de vervoersinstallaties, en desgevallend bijkomende maatregelen, deze werken met mechanische middelen mogen worden uitgevoerd.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-7cd03c10ae62bc1d5673e42f (cited by lk-414514ef-d478-4eef-a966-7e743739c36b, lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5, lk-dfe85876-249f-403e-974d-230971cfc041)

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

### pipelines-works-royal-decree-1988 p-ed7f1e4b79e16e1e720b2187 (context by lk-dfe85876-249f-403e-974d-230971cfc041)

```text
Art. 7. Dit besluit treedt in werking de eerste dag van de tweede maand volgend op die gedurende welke het in het Belgisch Staatsblad is bekendgemaakt.
```

### public-road-code-royal-decree-2024 p-bfbcceeb26912ed24f025c9f (cited by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 85.Overgangsbepalingen.
� 1. De verkeerstekens bedoeld in het koninklijk besluit van 1 december 1975 betreffende de politie over het wegverkeer en het gebruik van de openbare weg worden tot 1 januari 2045 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit.
� 2. [1 In afwijking van � 1, de verkeersborden F17, F18 en de wegmarkeringen die overeenstemmen met de artikelen 72.5 en 72.6 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, behouden hun betekenis tot 1 juni 2030. De voertuigen die gebruikt worden voor het schoolvervoer en de taxi's mogen gebruik maken van de busbanen tot 1 juni 2030, ook wanneer dit niet is vermeld op het bord dat de busbaan aanduidt.]1
� 3. In afwijking van � 1, de verkeersborden F111 en F113 met een zonale geldigheid of met de vermelding "Fietsstraat" die overeenstemmen met het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, worden tot 1 januari 2035 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit.
----------
(1)<KB 2026-06-30/09, art. 57, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-72333dac1a20a6467933c6d7 (cited by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 86.Inwerkingtreding.
Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<KB 2026-06-30/09, art. 58, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-ddaf971596f2871fb3751c4a (context by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 87. Uitvoeringsbepaling.
De minister bevoegd voor het Wegverkeer is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1.
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108931)
Gewijzigd bij :
<KB 2026-06-30/09, art. 60, 002; Inwerkingtreding : 16-07-2026> Art. N2.
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108943)
Gewijzigd bij :
<KB 2026-06-30/09, art. 60, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-amendment-royal-decree-2026-06-30 p-74a1f81a7c238d45fdab3120 (cited by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 57. In artikel 85 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1� paragraaf 1, de Franse tekst, wordt vervangen als volgt:
" � 1er. La signalisation routi�re vis�e � l'arr�t� royal du 1er d�cembre 1975 portant r�glement g�n�ral sur la police de la circulation routi�re et de l'usage de la voie publique est r�put�e avoir la m�me signification que la signalisation routi�re respective pr�vue dans le pr�sent arr�t�, et ce, jusqu'au 1er janvier 2045.";
2� paragraaf 2 wordt vervangen als volgt:
" � 2. In afwijking van � 1, de verkeersborden F17, F18 en de wegmarkeringen die overeenstemmen met de artikelen 72.5 en 72.6 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, behouden hun betekenis tot 1 juni 2030. De voertuigen die gebruikt worden voor het schoolvervoer en de taxi's mogen gebruik maken van de busbanen tot 1 juni 2030, ook wanneer dit niet is vermeld op het bord dat de busbaan aanduidt.";
3� in paragraaf 3 worden in de Franse tekst de volgende wijzigingen aangebracht:
a) de woorden "En d�rogation du � 1er" worden vervangen door de woorden "En d�rogation au � 1er";
b) de woorden "les signaux routiers respectifs pr�vus" worden vervangen door de woorden "la signalisation routi�re respective pr�vue".
```

### public-road-code-amendment-royal-decree-2026-06-30 p-8f5d2ffcb91bb51354e24fc9 (cited by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 58. In artikel 86 van hetzelfde besluit wordt de datum van "1 september 2026" vervangen door de datum "1 juni 2027".
```

### public-road-code-amendment-royal-decree-2026-06-30 p-2a725a92233cd1f108729050 (context by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 59. In bijlage 1 bij hetzelfde besluit worden de volgende wijzigingen aangebracht:
1� de afbeelding en de legende van het symbool P.12a worden vervangen als volgt:
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2026, p. 37977)
autocars en autobussen.";
2� de afbeelding en de legende van het symbool P.12b worden vervangen als volgt:
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2026, p. 37978)
voertuigen voor het geregeld openbaar vervoer.";
3� in de legende van het symbool P.18, in de Nederlandse tekst, wordt het woord "Auto's" vervangen door het woord "auto's";
4� het symbool P.19 en de legende worden vervangen als volgt:
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2026, p. 37978)
ruiters
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2026, p. 37978)
gespannen.".
5� het symbool P.25 wordt vervangen als volgt:
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2026, p. 37978)
6� het symbool P.26 wordt vervangen als volgt:
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2026, p. 37978)
7� het symbool P.27 wordt vervangen als volgt:
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2026, p. 37978)
8� het symbool P.28 wordt vervangen als volgt:
```

### public-road-code-royal-decree-2024 p-0bc5da49260e3fb9c2ad53b3 (context by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 83.Uitrusting en afmetingen van gespannen.
� 1. Reflectoren:
1� gespannen moeten achteraan twee rode reflectoren voeren.
Deze reflectoren moeten een driehoekige vorm hebben; zij moeten vast aangebracht zijn en goedgekeurd zijn. Een [1 van de]1 toppen van de driehoek moet naar boven gericht zijn, terwijl de tegenoverliggende zijde horizontaal ligt;
2� een of meer oranje reflectoren mogen op de zijkanten van het voertuig aangebracht worden;
3� de reflectoren moeten altijd goed zichtbaar zijn.
� 2. Remmen:
gespannen moeten voorzien zijn van een voldoende doelmatige reminrichting.
Deze bepaling geldt niet voor tweewielige gespannen waarvan de massa in beladen toestand niet meer dan 1.000 kg bedraagt en waarvan de bespanning zodanig is dat het voertuig tezelfdertijd als het trekdier stilhoudt.
� 3. Afmetingen:
de afmetingen van gespannen mogen niet groter zijn dan deze bepaald door het technisch reglement van de auto's.
----------
(1)<KB 2026-06-30/09, art. 56, 002; Inwerkingtreding : 16-07-2026>
HOOFDSTUK 11. - Opheffing, overgangsbepalingen en inwerkingtreding.
```

### public-road-code-royal-decree-2024 p-0ea0792f6046419d413c6e50 (cited by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 84. Opheffing.
Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-61ad1f70e1323cc11e6a917b (context by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 56. In artikel 83, � 1, 1�, tweede lid, van hetzelfde besluit, in de Nederlandse tekst, wordt het woord "der" vervangen door de woorden "van de".
```

### public-road-code-amendment-royal-decree-2026-06-30 p-caaf6d07267f82acf38c96b3 (context by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 61. In artikel 85.33 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, ingevoegd bij het koninklijk besluit van 12 maart 2023, wordt de datum "1 januari 2027" vervangen door de datum "31 mei 2027".
```

### public-road-code-amendment-royal-decree-2026-06-30 p-5c3900c6bf13b16b112cfe6f (cited by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 62. Inwerkingtreding.
Dit besluit treedt in werking de dag volgend op de bekendmaking ervan in het Belgisch Staatsblad.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-39d25dba56d032a2c6a83558 (context by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 63. Uitvoeringsbepaling.
De minister bevoegd voor het Wegverkeer is belast met de uitvoering van dit besluit.
```

### road-code-1975 p-198f2e57674cb485b32adef9 (context by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
De bijzondere verkeersregelen op de autowegen gelden vanaf de plaats waar het verkeersbord is aangebracht [3 ...]3.
Dit verkeersbord wordt rechts geplaatst en mag links herhaald worden.
Dit verkeersbord mag afgebeeld worden op de verkeersborden F 25, F 27, F 29, F 31, F 39 en F 41 om aan te duiden dat de gesignaleerde reisweg over een autoweg gaat.
F 11
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15687)
Einde van een autoweg.
Dit verkeersbord wordt rechts geplaatst en mag links herhaald worden.
(F 12a
(Model niet opgenomen om technische redenen. Zie B.St. 28/06/1978, p. 7408)
Begin van een woonerf (of van een erf) <KB 2003-04-04/66, art. 33, 025; Inwerkingtreding : 01-01-2004>
De bijzondere verkeersregelen in de woonerven (of erven) gelden vanaf de plaats waar het verkeersbord aangebracht is. <KB 2003-04-04/66, art. 33, 025; Inwerkingtreding : 01-01-2004>
Dit verkeersbord wordt rechts geplaatst aan elke toegang tot een woonerf (of erf;) het mag links herhaald worden.) <KB 23-06-1978, art. 10> <KB 2003-04-04/66, art. 33, 025; Inwerkingtreding : 01-01-2004>
(F 12b
(Model niet opgenomen om technische redenen. Zie B.St. 28/06/1978, p. 7409)
Einde van een woonerf (of van een erf). <KB 2003-04-04/66, art. 33, 025; Inwerkingtreding : 01-01-2004>
Dit verkeersbord wordt rechts geplaatst aan elke uitgang van een woonerf (of erf;) het mag links herhaald worden.) <KB 23-06-1978, art. 10> <KB 2003-04-04/66, art. 33, 025; Inwerkingtreding : 01-01-2004>
F 13
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15687)
Verkeersbord dat pijlen op de rijbaan aankondigt en de van een rijstrook voorschrijft.
Dit verkeersbord kan de verschillende richtingen aanduiden.
```

### road-code-1975 p-f08596d48fdd3e066d50d863 (cited by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
De streep tussen de rijstroken kan eventueel een onderbroken streep zijn.
(Het bord mag aangevuld worden om de voorsorteringsstroken voorbehouden voor het verkeer van fietsers en bestuurders van tweewielige bromfietsen aan te duiden.) <KB 1990-07-20/40, art. 25, 1�, 002; Inwerkingtreding : 01-01-1991>
(F 14
(Model niet opgenomen om technische redenen. Zie B.St. 25/09/1990, p. 18245)
Opstelvak voor fietsers en bestuurders van tweewielige bromfietsen.) <KB 1990-07-20/40, art. 25, 2�, 002; Inwerkingtreding : 01-01-1991>
F 15
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15687)
Verkeersbord dat de keuze van een richting voorschrijft.
- neerwaarts [5 of opwaarts]5 gerichte pijlen hebben betrekking op doorgaande richtingen;
- schuin opwaarts [5 of neerwaarts]5 gerichte pijlen hebben betrekking op afslaande richtingen;
- het aantal pijlen vertegenwoordigt het aantal rijstroken
F 17
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15687)
Aanduiding van de rijstroken van een rijbaan met een strook voorbehouden voor autobussen.
(F 18
(Model niet opgenomen om technische redenen. Zie B.St. 31/07/1997, p. 19626)
Aanwijzing van een bijzondere overrijdbare bedding, voorbehouden aan het verkeer van voertuigen van geregelde diensten voor gemeenschappelijk vervoer.) <KB 1997-07-16/32, art. 11, 010; Inwerkingtreding : 01-10-1997>
F 19
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15687)
Openbare weg met eenrichtingsverkeer.
```

### road-code-1975 p-a524562edffb143cdc9498a2 (context by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
F 21
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15688)
Rechts of links voorbijrijden toegelaten.
F 23a
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15688)
Nummer van een gewone weg.
F 23b
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15688)
Nummer van een autosnelweg.
F 23c
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15688)
Nummer van een internationale weg.
(F 23d
(Model niet opgenomen om technische redenen. Zie B.St. 15/11/2001, p. 38966)
Nummer van een ring.) <KB 2001-10-17/32, art. 3, 016; Inwerkingtreding : 01-01-2002>
F 25
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15688)
Voorwegwijzer.
F 27
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15688)
```

### road-code-1975 p-b866f812503d53e23cfa5aa2 (context by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
(11)<KB 2022-07-30/21, art. 23, 100; Inwerkingtreding : 01-10-2022>
HOOFDSTUK III. - WEGMARKERINGEN.
```

### road-code-1975 p-3c8dc2e3a6d5f8cf88ecbd9b (cited by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
Art. 72.OVERLANGSE MARKERINGEN DIE DE RIJSTROKEN AANDUIDEN.
72.1. Deze wegmarkeringen zijn wit en kunnen bestaan uit :
1� een doorlopende streep;
2� een onderbroken streep;
3� een naast elkaar getrokken doorlopende en onderbroken streep.
72.2. Een doorlopende streep betekent dat het iedere bestuurder verboden is deze te overschrijden.
Bovendien is het verboden links van een doorlopende streep te rijden wanneer deze de twee rijrichtingen scheidt.
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15693)
72.3. Een onderbroken streep betekent dat het iedere bestuurder verboden is deze te overschrijden, behalve om in te halen, om links af te slaan, om te keren of om van rijstrook te veranderen.
Wanneer de trekken van de onderbroken streep korter zijn en dichter bij elkaar getrokken, kondigen zij het naderen van een doorlopende streep aan.
(Modellen niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15694)
72.4. Wanneer een doorlopende en een onderbroken streep naast elkaar getrokken zijn, moet de bestuurder alleen rekening houden met de streep die zich aan zijn kant bevindt.
De bestuurders die deze strepen overschreden hebben om in te halen mogen ze evenwel opnieuw overschrijden om hun normale plaats op de rijbaan te hernemen.
(Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15694)
72.5. [7 Busstrook]7
(Beeld niet opgenomen om technische redenen, zie B.St. van 16-03-2023, p. 31794)
72.6. [7 Bijzondere overrijdbare bedding]7
(Beeld niet opgenomen om technische redenen, zie B.St. van 16-03-2023, p. 31797)
[5 72.7. Een onderbroken streep met kortere tussenafstanden en langere trekken dan de rijstrookmarkering bedoeld in artikel 72.3, bakent een spitsstrook af.]5
----------
```

### road-code-1975 p-122c5991535953fad7a31d2c (context by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4, lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
(1)<KB 2011-06-11/04, art. 12, 049; Inwerkingtreding : 01-09-2011>
(2)<KB 2011-06-11/04, art. 13, 049; Inwerkingtreding : 01-09-2011>
(3)<KB 2012-05-26/06, art. 2, 054; Inwerkingtreding : 22-06-2012>
(4)<KB 2012-05-26/06, art. 3, 054; Inwerkingtreding : 22-06-2012>
(5)<KB 2016-07-21/34, art. 31, 069; Inwerkingtreding : 01-10-2016>
(6)<W 2021-12-23/33, art. 3, 095; Inwerkingtreding : 03-02-2022>
(7)<KB 2023-03-12/01, art. 16-17, 102; Inwerkingtreding : 01-04-2023>
```

### council-of-state-judgment-266069-2026-03-18 p-8e61b7c432699d16c694f5fe (context by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
de Raad van State er voorts toe brengen vooruit te lopen op het advies van de Raad
van State, afdeling Wetgeving, over de bevoegdheidsvraag zoals deze zich te dezen
ECLI:BE:RVSCE:2026:ARR.266.069 XIV-39.923-13/15
stelt in het licht van de aangenomen en in het kader van onderhavig beroep
bestreden bepaling.
V. Omvang van de uit te spreken vernietiging
16. In haar laatste memorie betoogt de verzoekende partij dat zij de
vernietiging heeft gevraagd van het gehele artikel 8, § 2, van het koninklijk besluit
van 3 juni 2024 en dus niet beperkt tot punt 7° ervan.
17. Het bestreden besluit is een reglementair besluit. Het is derhalve
in beginsel één en ondeelbaar. Dit impliceert dat wanneer de Raad van State heeft
vastgesteld dat in een ontvankelijk annulatieberoep een gegrond middel wordt
aangevoerd, hij in beginsel het bestreden besluit in zijn geheel vernietigt. Wanneer,
in afwijking van het voornoemde beginsel wordt overgegaan tot een gedeeltelijke
vernietiging van het bestreden besluit, moet aan twee voorwaarden worden
voldaan. In de eerste plaats moet blijken dat de gedeeltelijke vernietiging aan
verzoeker volledige genoegdoening geeft in het licht van het door hem
aangevoerde belang. Vervolgens moet komen vast te staan dat het vernietigde
gedeelte kan worden afgesplitst van de rest van het bestreden besluit en dat de
overheid, ook afgezien van het afgesplitste gedeelte, voor het overige dezelfde
```

### council-of-state-judgment-266069-2026-03-18 p-a4d8c326724d011060797f5c (cited by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
beslissing zou hebben genomen. Er anders over oordelen, zou tot gevolg hebben
dat de Raad van State zich op het domein van de beleidsuitoefening van de
betrokken overheid zou begeven en zou overgaan tot hervorming van het besluit
waarvan het betreffende gedeelte een onlosmakelijk onderdeel is, vermits het
bestreden besluit voor het overige hoe dan ook zou blijven bestaan.
Er dient derhalve eerst nagegaan te worden of de gedeeltelijke
vernietiging tegemoetkomt aan het belang van de verzoekende partij, en daarna of
dit afsplitsbaar is van de rest.
18. Het hiervoor gegrond bevonden tweede middel verantwoordt de
integrale vernietiging van artikel 8, § 2, van het koninklijk besluit van 3 juni 2024,
welke vernietiging ook tegemoet blijkt te komen aan het belang van de
ECLI:BE:RVSCE:2026:ARR.266.069 XIV-39.923-14/15
verzoekende partij. Het is ook enkel van artikel 8, § 2, van het koninklijk besluit
van 3 juni 2024 dat zij de vernietiging vraagt.
Er wordt voorts door geen van de partijen betwist dat artikel 8, §
2, van het koninklijk besluit van 3 juni 2024 afsplitsbaar is van de rest van het
koninklijk besluit en dat de verwerende partij, ook afgezien deze bepaling, voor
het overige dezelfde beslissing zou hebben genomen.
BESLISSING
1. De Raad van State vernietigt artikel 8, § 2, van het koninklijk besluit van
```

### council-of-state-judgment-266069-2026-03-18 p-3b41c9438adb5b500e3fd8ec (context by lk-eeaa3b14-b5fd-4678-958d-f94d028210d4)

```text
3 juni 2024 ‘betreffende de Code van de openbare weg’.
2. Dit arrest dient bij uittreksel te worden bekendgemaakt op dezelfde wijze
als het gedeeltelijk vernietigde besluit.
3. De verwerende partij wordt verwezen in de kosten van het beroep tot
nietigverklaring, begroot op een rolrecht van 200 euro, een bijdrage van 24
euro en een rechtsplegingsvergoeding van 770 euro, die verschuldigd is aan
de verzoekende partij.
Dit arrest is uitgesproken te Brussel, op achttien maart tweeduizend zesentwintig,
door de Raad van State, XIVe kamer, samengesteld uit:
Geert Debersaques, kamervoorzitter,
Kaat Leus, staatsraad,
Inge Vos, staatsraad,
bijgestaan door
Joris Casneuf, griffier.
De griffier De voorzitter
Joris Casneuf Geert Debersaques
ECLI:BE:RVSCE:2026:ARR.266.069 XIV-39.923-15/15
```

### public-road-code-royal-decree-2024 p-cd621f16568543a977d286a1 (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Art. 77.Andere wegmarkeringen.
� 1. Voorsorteringspijlen:
witte voorsorteringspijlen duiden de rijstrook aan die de bestuurders moeten volgen om in de door de pijlen aangewezen richting te rijden.
Op het kruispunt moeten de bestuurders bovendien de of ��n van de richtingen volgen die aangeduid zijn op de rijstrook waarin zij zich bevinden.
Voorbeeld:
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108923)
� 2. Witte rijstrookverminderingspijlen:
deze pijlen kondigen een vermindering van het aantal rijstroken aan die in de gevolgde richting mogen gebruikt worden.
Voorbeeld:
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108923)
� 3. Opschriften:
witte opschriften op de rijbaan herhalen de door verkeersborden gegeven aanwijzingen.
Voorbeelden:
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108924)
� 4. Verkeersgeleider en verdrijvingsvlak:
voorbeeld:
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108924)
De bestuurders mogen niet rijden, stilstaan of parkeren op verkeersgeleiders of verdrijvingsvlakken gemarkeerd door witte schuine strepen.
� 5. Parkeerplaatsen:
witte wegmarkeringen, T-markeringen, hoekmarkeringen of een wegbedekking in een ander kleur waarop de letter P is vermeld, bakenen parkeerplaatsen af.
```

### public-road-code-royal-decree-2024 p-2c6d50efb69ade0fea9a77ab (cited by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Voorbeelden:
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108924)
Parkeerplaatsen afgebakend in de parkeerstrook maken geen deel uit van de rijbaan.
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108925)
Parkeerplaatsen afgebakend op de rijbaan door middel van T-markeringen, hoekmarkeringen of een wegbedekking in een ander kleur waarop de letter P is vermeld, blijven deel uitmaken van de rijbaan.
Rekken of het symbool op de grond van een fiets, van een voortbewegingstoestel, van een bromfiets, van een motorfiets, gedeeld of niet, duiden de parkeerplaats aan die respectievelijk is voorbehouden voor fietsen, voor voortbewegingstoestellen, voor bromfietsen met een maximum breedte van 1 m of voor motorfietsen met een maximum breedte van 1 m, gedeeld of niet.
� 6. Opstelvak voor fietsers en bestuurders van tweewielige bromfietsen:
de zone afgebakend door twee stopstrepen en waarin het symbool van een fiets in het wit is gereproduceerd duidt de plaats aan waar alleen de fietsers en bestuurders van tweewielige bromfietsen zich tijdens de rode fase van de verkeerslichten mogen opstellen.
Voorbeeld:
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108925)
� 7. Voorsorteringsstrook voor fietsers en bestuurders van tweewielige bromfietsen:
een voorsorteringsstrook afgebakend door witte doorlopende strepen, met daarin het symbool van de fiets en een pijl die de te volgen richting aanduidt, is voorbehouden voor fietsers en bestuurders van tweewielige bromfietsen.
� 8. Dambord:
een dambordmarkering die bestaat uit witte vierkanten bakent de busbaan, de plaats die busbanen met elkaar verbindt, de plaats die het begin of het einde aankondigt van een busbaan alsook de plaats van een spoorwegovergang af. Het stilstaan en parkeren is er verboden.
� 9. Zigzagmarkeringen:
een witte doorlopende streep in zigzag duidt de plaats aan voorbehouden voor het stilstaan. Het parkeren is er verboden; het woord "BUS" dat de zigzagmarkering aanvult betekent dat het gaat over een halte voor het geregeld openbaar vervoer.
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108926)
� 10. Ingeval van werken kunnen tijdelijke [1 gele wegmarkeringen]1 de witte wegmarkeringen vervangen; ze maken de andere witte wegmarkeringen die op dezelfde plaats zijn aangebracht waardeloos.
[1 ...]1
----------
```

### public-road-code-royal-decree-2024 p-1b9643f54cd38ae97ac3db88 (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
(1)<KB 2026-06-30/09, art. 54, 002; Inwerkingtreding : 16-07-2026>
HOOFDSTUK 9. - Borden op voertuigen.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-abb05fac8449755a382e3b71 (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Art. 53. In artikel 76, van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1� paragraaf 4 wordt vervangen als volgt:
" � 4. Oversteekplaatsen voor fietsers en bestuurders van tweewielige bromfietsen:
twee evenwijdige onderbroken strepen die bestaan uit kleine witte vierkanten duiden een oversteekplaats voor fietsers en bestuurders van tweewielige bromfietsen zonder voorrang aan.
Voorbeeld:
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2026, p. 37976)
twee evenwijdige onderbroken strepen duiden een oversteekplaats voor fietsers en bestuurders van tweewielige bromfietsen met voorrang aan.
Voorbeelden:
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2026, p. 37976)
2� paragraaf 5 wordt opgeheven.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-9ef74222df9a55fa93655ee0 (cited by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Art. 54. In artikel 77, � 10, eerste lid, van hetzelfde besluit, worden de woorden "oranje-gele wegmarkeringen of oranje-gele lichtspijkers" vervangen door de woorden "gele wegmarkeringen" en wordt het woord "voorbeeld" samen met de afbeelding opgeheven.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-90a45dd977fbad24daf4b3dd (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Art. 55. In artikel 78, � 1, van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1� de afbeelding van het bord V1 wordt vervangen als volgt:
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2026, p. 37977)
2� de afbeelding van het bord V2 wordt vervangen als volgt:
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2026, p. 37977)
```

### public-road-code-amendment-royal-decree-2026-06-30 p-5c5fcdf5fe4b1b8cb116c9fe (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Artikel 53.
In artikel 76 zijn de wegmarkeringen voor oversteekplaatsen voor fietsers en bestuurders van tweewielige bromfietsen aangepast om een duidelijk onderscheid te maken tussen niet-prioritaire en prioritaire oversteekplaatsen.
Wanneer de oversteekplaats wordt aangeduid met kleine witte vierkanten, betekent dit dat fietsers en bestuurders van tweewielige bromfietsen geen voorrang hebben.
Wanneer de oversteekplaats wordt aangeduid met onderbroken strepen (= fietspad), betekent dit dat fietsers en bestuurders van tweewielige bromfietsen w�l voorrang hebben.
De paragraaf over witte lichtspijkers op kruispunten, die fietspaden met elkaar kunnen verbinden, wordt weggelaten omdat er geen verkeersregels aan gekoppeld zijn. Deze lichtspijkers dienen enkel om de aandacht van bestuurders te vestigen op de mogelijke aanwezigheid van actieve weggebruikers.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-c633eee72343ea6fe40a264e (cited by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Artikel 54.
Ter herinnering, de kleur van de folie voor tijdelijke borden moet voldoen aan fluorescerend geel volgens tabel 3 (PTV 4 - type 1/2/3 (geen veroudering)) van PTV 662 of gelijkwaardig. Daarom wordt de verwijzing naar de kleur "oranje" geschrapt.
De verwijzing naar "oranje-gele lichtspijkers" wordt geschrapt omdat deze in de praktijk niet worden gebruikt.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-1e8b9a1892a20712293790ac (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Artikel 55.
Het symbool op het bord V2 (voertuigen bestemd voor het gemeenschappelijk vervoer van personen met een handicap) wordt vervangen door het internationale symbool voor personen met een handicap.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-751eda7371b0ef0af4879ff4 (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Artikel 46.
De bepalingen met betrekking tot de draagwijdte van de verkeersborden E1 en E3 in combinatie met onderborden, zijn niet langer opgenomen want overbodig (art. 68). De draagwijdte van combinaties van verkeersborden met onderborden wordt immers in algemene zin geregeld.
Een kleine vormelijke correctie is aangebracht aan de afbeelding van het verkeersbord E9. Er wordt tevens toegevoegd dat dit verkeersbord zowel vierkant als rechthoekig kan zijn, afhankelijk van de aanduidingen die op het verkeersbord worden aangebracht.
De draagwijdte van de verkeerstekens met betrekking tot het stilstaan en parkeren is licht aangepast. Dit om nauwkeuriger aan te geven dat ze gelden tot de plaats waar een ander verkeersteken dat betrekking heeft op het stilstaan en parkeren is opgesteld, en niet tot de plaats waar een "andere parkeerregeling" begint. Zo wordt het duidelijk dat het enkel gaat om verkeersborden en wegmarkeringen. Het tweede lid werd opgeheven omdat het geen meerwaarde biedt rekening houdend met de mogelijkheid om de onderborden M21 (bv. "op het plein") te gebruiken.
De code van de openbare weg biedt wegbeheerders de mogelijkheid om verkeersborden flexibeler te combineren met onderborden. Het is belangrijk dat deze combinaties coherent en begrijpelijk zijn voor de weggebruikers.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-b2d7084f53212e73b4c3ecd0 (cited by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Artikel 47.
De algemene regel betreffende de draagwijdte van de aanwijzingsborden is duidelijker geformuleerd (art. 69). Deze borden moeten door weggebruikers worden in acht genomen wanneer ze zichtbaar zijn in de gevolgde rijrichting, zodat de informatie op de meest geschikte plaats aan de weggebruikers kan worden meegedeeld. Er wordt tevens toegevoegd dat dit verkeersbord zowel vierkant als rechthoekig kan zijn, afhankelijk van de aanduidingen die op het verkeersbord worden aangebracht.
De symbolen F6 (afrit) en F7 (verkeerswisselaar) worden logischerwijze opgenomen in bijlage 2.
Op het verkeersbord F17 is het nieuw bussymbool (zie artikel 56) aangebracht dat duidelijker aangeeft dat de busbaan in de eerste plaats voorbehouden is voor de voertuigen voor het geregeld openbaar vervoer.
Een nieuw aanwijzingsbord F36 is toegevoegd om voetgangers en fietsers naar een bepaald deel van de openbare weg te leiden.
Nieuwe varianten van het aanwijzingsbord F41 (omleiding) zijn toegevoegd ter illustratie van een omleiding rechtdoor en van een specifieke omleiding voor voetgangers en fietsers.
Een nieuw aanwijzingsbord F42 is toegevoegd om het einde van een omleiding aan te duiden.
Een nieuw aanwijzingsbord F78 is toegevoegd om de aanwezigheid van toiletten aan te duiden, bijvoorbeeld op een parking langs de autosnelweg.
Er zijn varianten toegevoegd van de aanwijzingsborden F80, F81 en F83 (tijdelijke aanwijzingen bij werken) zonder vermelding van de afstand.
Ter herinnering, de kleur van de folie voor tijdelijke borden moet voldoen aan fluorescerend geel volgens tabel 3 (PTV 4 - type 1/2/3 (geen veroudering)) van PTV 662 of gelijkwaardig.
Een variant van het aanwijzingsbord F96 (bord dat een uitwijking aankondigt) zonder vermelding van de afstand is toegevoegd.
Tot slot zijn enkele kleine vormelijke verbeteringen aangebracht aan de afbeeldingen en de legendes van een paar verkeersborden.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-163cd44c82fc4207f08aabfc (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Artikel 48.
De algemene regel met betrekking tot de draagwijdte van de verkeersborden met bijzondere voorschriften is duidelijker geformuleerd (art. 70). Deze verkeersborden moeten door weggebruikers in acht genomen worden wanneer ze zich rechts van het gevolgde weggedeelte bevinden. Door te specifi�ren dat het gaat om het gevolgde weggedeelte wordt het risico op verwarring bij de weggebruikers aanzienlijk verminderd. Er wordt tevens toegevoegd dat dit verkeersbord zowel vierkant als rechthoekig kan zijn, afhankelijk van de aanduidingen die op het verkeersbord worden aangebracht.
De afbeeldingen van de verkeersborden R1 (begin van een schoolomgeving) en R3 (einde van de schoolomgeving) zijn aangepast en de legendes zijn aangevuld om te verduidelijken dat er ook een andere snelheidsbeperking op het verkeersbord kan zijn vermeld.
De legende van de verkeersborden R5 (begin van een erf), R9 (begin van een voorbehouden weg), R14 (begin van een voetgangerszone), R17 (begin van een fietszone), R21 (begin van een luchthavengebied) en R25 (begin van een bebouwde kom) is telkens aangepast om te verduidelijken dat de vermelde maximumsnelheid op deze borden louter informatief is. Immers, de maximumsnelheid die er geldt wordt immers bepaald door de regionale regelgeving.
Er zijn enkele voorbeelden van het verkeersbord R9 toegevoegd die rekening houden met de herformulering van het artikel over de voorbehouden wegen (zie supra, artikel 15). Er kan een nieuw symbool op het verkeersbord worden aangebracht om toegang te verlenen aan rijwielen met een breedte van meer dan een meter (zie infra, artikel 59).
De legende van verkeersbord R12 (begin van een niet verplicht fietspad) en het verkeersbord R33 (begin van een autoweg) is telkens aangevuld om duidelijk aan te geven dat de bijzondere voorschriften gelden tot het volgende kruispunt. In tegenstelling tot andere verkeersborden met bijzondere voorschriften hebben de verkeersborden R12 en R33 namelijk geen zonale draagwijdte.
Een laatste wijziging betreft de herformulering van de draagwijdte van de verkeersborden met bijzondere voorschriften. In het algemeen gelden die vanaf het beginbord tot het eindbord. Ze zijn echter niet van toepassing op plaatsen binnen dat gebied waar door een verkeersteken een andere regeling is voorzien en evenmin wanneer het verkeersbord met bijzondere voorschriften zelf zijn toepassingsgebied afbakent (zoals bij de borden R12 en R33, die gelden tot het volgende kruispunt).
```

### public-road-code-amendment-royal-decree-2026-06-30 p-40e2e27e7431b3756fb5b42e (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Artikel 39.
Er worden twee verbeteringen aangebracht in de Franse en in de Nederlandse tekst van artikel 62.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-14f731dfd0a80357be79dea2 (cited by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Artikel 40 & 41.
In de Franse tekst wordt het woord "routier" geschrapt om duidelijk te maken dat deze afdeling uitsluitend betrekking heeft op de verkeersborden.
Er wordt op gewezen dat de kleuren van de folies voor permanente verkeersborden moeten voldoen aan tabel 2 van de Europese norm NBN EN 12899 of gelijkwaardig.
De kleur van de folie voor tijdelijke borden moet voldoen aan fluorescerend geel volgens tabel 3 (PTV 4 - type 1/2/3 (geen veroudering)) van PTV 662 of gelijkwaardig.
Het lettertype dat op de verkeersborden wordt gebruikt, is het lettertype Schweizerische Normen-Vereinigung (SNV).
De mogelijke beeldvormen van het SNV zijn normaal (regular) of versmald (condensed).
Voor wegwijzers van algemeen belang of van toeristische aard (F34a, F35, F37) wordt Helvetica Medium Cursief gebruikt.
```

### public-road-code-amendment-royal-decree-2026-06-30 p-97f129d7c6c18967725a711b (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Artikel 42.
De algemene regel met betrekking tot de draagwijdte van de gevaarsborden (art. 64) is duidelijker geformuleerd. Deze verkeersborden moeten door bestuurders worden in acht genomen wanneer ze zich rechts van of boven het gevolgde weggedeelte bevinden. Door te specifi�ren dat het gaat om het gevolgde weggedeelte wordt het risico op verwarring bij de bestuurders aanzienlijk verminderd.
Enkele kleine vormelijke correcties zijn aangebracht aan de afbeeldingen van verschillende verkeersborden (lettertype, symbool, ...). De legende van het verkeersbord A5 is verduidelijkt in de Nederlandse tekst en de legende van verkeersbord A13 verwijst nu ook naar een oneffen wegdek.
```

### public-road-code-royal-decree-2024 p-b0e3a8cbe46f4161bd416676 (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Artikel 45, 45bis, 46 en 47, met betrekking tot de lading worden niet behouden omdat dit een regionale bevoegdheid is geworden; deze worden dus niet langer vermeld.
Oud artikel 48 - Uitzonderlijk vervoer.
```

### public-road-code-royal-decree-2024 p-94d606f0c1f7072a4a339097 (cited by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Artikel 48 betreft een regionale bevoegdheid en wordt dus niet langer opgenomen in het nieuwe koninklijk besluit.
Oud artikel 48bis - Uitzonderlijk vervoer en vervoer van gevaarlijke goederen.
Dit artikel behoort alleen voor wat betreft het vervoer van ontplofbare, radioactieve of dierlijke stoffen nog tot de bevoegdheid van de federale overheid.
Het oude artikel 48bis.1, met betrekking tot de verplichting de autosnelwegen te volgen, wordt nu opgenomen in het artikel over de autosnelwegen (artikel 24, � 6).
Het oude artikel 48bis.2, met betrekking tot de verkeersborden C24a, b of c die de toegang verbieden voor voertuigen die gevaarlijke goederen vervoeren, wordt weggelaten omdat dit verbod, in de gehanteerde logica, reeds volgt uit de verkeersborden en dus niet hoeft herhaald te worden.
Oude artikel 54. - Handkarren.
Dit artikel wordt in de gehanteerde logica niet langer behouden want het wordt al geregeld door de algemene voorzichtigheidsplicht voorzien in artikel 7.
Oude artikel 56 - Voertuigen en dieren die vaartuigen jagen.
Dit artikel wordt niet behouden. De toepassing van dit artikel in het kader van folkloristische manifestaties lijkt zo beperkt dat het geen zin heeft dit nog op te nemen. Daarenboven wordt het gebruik van de lichten al geregeld in artikel 44.
Oude artikel 56bis - Folkloristische voertuigen.
Dit artikel wordt evenmin behouden. Een definitie van folkloristische voertuigen wordt voorzien en de bepaling over de slepen (artikel 40, � 2, 6� ) voorziet reeds dat ze meer dan ��n voertuig mogen trekken. Omdat het oude artikel 56bis geen andere bepalingen bevat, behalve het feit dat folkloristiche voertuigen niet aan een aantal bepalingen van het technisch reglement moeten voldoen (wat ook voorzien is in het technisch reglement), is het niet nodig een apart artikel over deze voertuigen te behouden. De uitzonderingen voorzien in artikel 56bis met betrekking tot de lading (oud art. 46) en het uitzonderlijk vervoer (oud art. 48) zijn een gewestelijke bevoegdheid.
Oude artikel 57 - Verkeer binnen de haven en luchthavens.
Omdat de federale overheid niet bevoegd is om te bepalen dat gemeenteraden aanvullende reglementen mogen nemen binnen die gebieden, wordt het oude artikel 57 niet behouden.
Om de weggebruikers erop te wijzen dat ze een luchthavengebied binnenrijden worden borden voorzien (R21 en R23, cf. artikel 70).
Oude artikel 58 - Verkeersbeperkingen bij dooiweder.
Dit artikel wordt niet behouden. Deze bepaling, biedt de gouverneurs de mogelijkheid om verkeersbeperkingen bij dooiweder in te stellen. Dit had vooral betrekking op de vroegere kasseiwegen die er bij dooiweer slecht konden bijliggen maar dat is niet meer van deze tijd. Daarenboven is dit geen federale bevoegdheid.
Oude artikelen 78 (Signalisatie van werken en verkeersbelemmeringen) en 80 (Het aanbrengen van de verkeerstekens)
Het oude artikel 78 met betrekking tot het signaleren van werken en verkeersbelemmeringen wordt niet langer behouden; het betreft een gewestelijke bevoegdheid. Hetzelfde geldt voor artikel 80 met betrekking tot het aanbrengen van de verkeerstekens.
Oude artikel 81 (Motorvoertuigen en hun aanhangwagens).
Het oud artikel 81.1 met betrekking tot de technische voorschriften voor motorvoertuigen dat bepaalde technische voorschriften waaraan motorvoertuigen en hun aanhangwagens moeten voldoen bepaalde, wordt niet behouden. Dit is immers vastgelegd in het Technisch Reglement van de auto's en het Technisch Reglement van de bromfietsen en motorfietsen. Het gaf geen toegevoegde waarde dit hier te vermelden, integendeel, het zorgt alleen maar voor verwarring omdat deze technische reglementen enkel van toepassing zijn op voertuigen die in Belgi� worden ingeschreven.
```

### public-road-code-royal-decree-2024 p-f9434bd32ab6e5a044af31dc (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Dit is de draagwijdte van het besluit dat U ter ondertekening wordt voorgelegd.
Ik heb de eer te zijn,
Sire,
Van Uwe Majesteit,
de zeer eerbiedige en zeer getrouwe dienaar,
De Minister van Mobiliteit,
G. GILKINET
Nota's
1 P.B. EU, L60/52, 2 maart 2013.
2 Advies nr. 27.691 van 1 juli 1998 en nr. 28.020 van 16 september 1998.
```

### flemish-traffic-regulation-2024 p-95f23ebffc9aeca613b46f0d (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Het is verboden op de openbare weg reclameborden, uithangborden of andere inrichtingen aan te brengen die voldoen aan een van de volgende voorwaarden:
1° ze kunnen de bestuurders verblinden;
2° ze kunnen de bestuurders in dwaling brengen;
3° ze stellen verkeersborden voor of bootsen ze na, ook al is het maar gedeeltelijk;
4° ze kunnen van ver met verkeersborden worden verward;
5° ze verminderen op enige andere wijze, dan de wijze, vermeld in punt 1° tot en met 4°, de doelmatigheid van de verkeersborden.
Het is verboden een luminositeit met een rode of groene tint te geven aan alle reclameborden, uithangborden of inrichtingen die zich, binnen een afstand van 75 meter van een verkeerslicht, op minder dan zeven meter boven de grond bevinden.
```

### flemish-traffic-regulation-2024 p-cb9b4dd85c76f6fa57baa35c (cited by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert.
Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:
1° de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;
2° de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1°.
De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt.
Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn beëindigd.
```

### flemish-traffic-regulation-2024 p-63e049c0ab45e08c7676c36d (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Verkeersbelemmeringen worden gesignaleerd door een van de volgende instanties of personen:
1° de overheid die het beheer van de openbare weg heeft, als het een belemmering betreft die niet te wijten is aan de daad van een derde;
2° diegene die de belemmering in het leven geroepen heeft.
Als diegene die de belemmering in het leven geroepen heeft, in gebreke blijft, signaleert de overheid die verantwoordelijk is voor het beheer van de openbare weg de verkeersbelemmeringen.
De kosten die voortvloeien uit de toepassing van het tweede lid, kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
```

### flemish-traffic-regulation-2024 p-1589051e95d8b5128e03bcf6 (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
De Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, kunnen ieder wat hem of haar betreft, in het kader van experimenten of pilootprojecten, bij wijze van uitzondering, onder de voorwaarden die ze vaststellen en beperkt in de tijd, afwijkingen toestaan op de bepalingen van dit besluit.
```

### flemish-traffic-regulation-2024 p-5dd82077ecab6f90dff7370e (cited by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
De Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, bepalen samen de minimale afmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens, met uitzondering van de verkeerstekens met betrekking tot douanestroken, aan overwegen en kruisingen met spoorwegen en op de militaire wegen, en ook de manier waarop de werken en verkeersbelemmeringen worden gesignaleerd.
```

### flemish-traffic-regulation-2024 p-6c24a0f99a4ab8c64b104bb4 (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
De verkeerstekens op de openbare weg mogen alleen worden aangebracht door personen die daarvoor bevoegd zijn.
```

### road-code-1975 p-174e657f5f5b2d1a65501433 (cited by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Art. 73. OVERLANGSE VOORLOPIGE MARKERINGEN DIE DE RIJSTROKEN AANDUIDEN.
73.1. <KB 1997-07-16/32, art. 13, 010; Inwerkingtreding : 01-10-1997> Voorlopige markeringen om bij werken het verkeer te kanaliseren, worden gevormd door ofwel oranje doorlopende of onderbroken strepen, ofwel door oranje spijkers.
De oranje doorlopende en onderbroken strepen hebben dezelfde betekenis als de doorlopende en de onderbroken strepen bedoeld in de artikelen 72.2. en 72.3..
Wanneer spijkers gebruikt worden, kunnen de markeringen bestaan uit :
1� een doorlopende streep;
2� een onderbroken streep.
73.2. Een doorlopende streep is gevormd door oranje spijkers op korte en regelmatige afstanden van elkaar geplaatst.
Deze streep heeft dezelfde betekenis als de witte doorlopende streep bedoeld in artikel 72.2.
73.3. Een onderbroken streep is gevormd door oranje spijkers, in groepen geplaatst. In elke groep zijn de spijkers op korte en regelmatige afstanden van elkaar geplaatst.
Een merkelijk grotere afstand scheidt de opeenvolgende groepen. Deze streep heeft dezelfde betekenis als de witte onderbroken streep bedoeld in artikel 72.3.
73.4. De voorlopige markeringen maken de andere witte overlangse markeringen die op dezelfde plaats zijn aangebracht waardeloos.
<Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15695>
```

### road-code-1975 p-4dc7a96f52edbd05bd5a09d5 (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Art. 74. OVERLANGSE MARKERINGEN DIE EEN FIETSPAD AANDUIDEN.
Het deel van de openbare weg dat afgebakend is door twee evenwijdige witte onderbroken strepen en dat niet breed genoeg is voor het autoverkeer, is een fietspad.
<Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15695>
```

### road-works-signalling-ministerial-decree-1999 p-b0ea9bc2c303776ee07b102e (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Art. 2. Werken van 1e categorie.
2.1. Werken die het verkeer sterk hinderen.
Het betreft werken die op welke plaats ook, zo breed zijn dat ten minste ��n rijstrook of de breedte van ��n rijstrook onttrokken wordt aan het verkeer op de rijbaan.
2.1.1. Op de autosnelwegen.
2.1.1.1� Signalisatie op afstand :
a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf het verkeersbord A31; zij mogen aangepast worden aan de plaatsgesteldheid.
b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het werk. Indien de plaatsgesteldheid het toelaat, wordt een geleiding vanaf dit verkeersbord uitgezet.
Indien het verkeersbord A31 geplaatst wordt op een plaats die verder af ligt, moet de afstand waarop het werk opgesteld is, bij benadering vermeld worden op een onderbord van het type I van bijlage 1 bij dit besluit.
In dit geval begint de geleiding eveneens op deze plaats.
De geleiding wordt aangebracht door de middelen van type I van bijlage 2 bij dit besluit.
Deze bakens zijn ten hoogste 5 m van elkaar verwijderd.
Er worden ten minste twee verkeersborden D1, waarvan de pijl onder een hoek van ongeveer 45� naar beneden gericht is, geplaatst boven de bakens, op ongeveer 50 m van elkaar.
Afwisselend wordt minstens ��n baken op twee voorzien van een verlichting met witte of geelachtige lampen.
De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval, worden de verkeersborden A31 en D1 opgenomen in de inrichting.
c) De verkeersborden van het model F79 tot F85 worden geplaatst op 1.500 m en herhaald op 1.000 m en op 250 m.
Op het eerste verkeersbord wordt een oranjegeel knipperlicht aangebracht.
d) Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt geplaatst op 1.100 m; het wordt op 300 m aangekondigd door een identiek verkeersbord, aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
Een verkeersbord C43 dat de snelheid beperkt tot 70 km/h wordt geplaatst op 500 m en herhaald op 150 m.
Indien de plaatsgesteldheid het vereist, wordt op 150 m evenwel een verkeersbord C43 geplaatst, dat de snelheid beperkt tot 50 km/h.
De toelating waarvan sprake in artikel 1.2.1. van dit besluit mag bovendien voorbij het verkeersbord A31 een snelheidsbeperking tot 30 km/h voorzien.
```

### road-works-signalling-ministerial-decree-1999 p-186b5b51ba86cadcc7612ea6 (cited by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
e) Een verkeersbord A51 aangevuld met een onderbord met de vermelding " FILE MOGELIJK " wordt geplaatst tussen 3.000 en 1.500 m voor het begin van de werken. Het verkeersbord A51 wordt aangevuld met een oranjegeel knipperlicht. Het mag voordien herhaald worden. Dit bord mag opgenomen worden in de inrichting van type I van bijlage 3 bij dit besluit.
f) Alle verkeersborden worden zowel links als rechts van de rijbaan geplaatst.
2.1.1.2� Signalisatie ter plaatse aan het begin van het werk :
Aan het begin van het werk en op elke rijstrook die voor het verkeer wordt afgesloten, wordt de inrichting van type II van bijlage 3 bij dit besluit geplaatst.
Het verkeersbord A31 wordt niet op de inrichting aangebracht.
2.1.1.3� Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht :
- hetzij door middelen van type II van bijlage 2 bij dit besluit. Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen en worden geplaatst op een afstand van ten minste 0,50 m van de werkzone teneinde een veiligheidszone te cre�ren;
- hetzij door een fysische afscheiding van afwisselend witte en rode kleur of waarop de middelen van type III van bijlage 2 bij dit besluit zijn aangebracht.
2.1.1.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ongeveer 50 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Ongeveer 150 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,15 m.
2.1.1.5� Overlangse voorlopige markeringen die de rijstroken aanduiden :
Indien het verkeer moet gekanaliseerd worden bij werken met een duur van m��r dan 7 kalenderdagen, dan worden overlangse voorlopige markeringen die de rijstroken aanduiden aangebracht.
2.1.2. Op de andere openbare wegen :
2.1.2.1� Signalisatie op afstand :
De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 1� is van toepassing.
Evenwel :
a) De verkeersborden van het model F79 tot F85 worden geplaatst op een afstand van 1.000 m tot 800 m en herhaald op 250 m.
```

### road-works-signalling-ministerial-decree-1999 p-d13cd54c4b59c61c7d59f1c8 (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
b) Het verkeersbord C43 dat de snelheid beperkt tot 90 km/h, wordt geplaatst tussen 750 m en 550 m; het wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld door een onderbord van het type I van bijlage 1 bij dit besluit.
Het verkeersbord C43 dat de snelheid beperkt tot 70 km/h, wordt geplaatst tussen 550 m en 350 m.
De afstand tussen de verkeersborden C43 die de snelheid beperken tot 90 km/h en tot 70 km/h, mag niet kleiner zijn dan 200 m.
De verkeersborden C43 zijn altijd ten minste 50 m verwijderd van de verkeersborden van het model F79 tot F85.
2.1.2.2� Signalisatie ter plaatse aan het begin van het werk :
a) Indien op de rijstroken of het gedeelte van de rijbaan alle verkeer verboden is, wordt de inrichting van type II van bijlage 3 bij dit besluit geplaatst.
Het verkeersbord A31 wordt niet op de inrichting aangebracht.
Deze inrichting wordt geplaatst op elke rijstrook die voor het verkeer wordt afgesloten.
b) Indien op het gedeelte van de rijbaan dat voor het verkeer gesloten wordt het plaatselijk verkeer wordt toegelaten, wordt een inrichting van bijlage 4 bij dit besluit geplaatst.
Boven het hek wordt in het midden een verkeersbord C3 aangebracht, aangevuld met een onderbord " UITGEZONDERD PLAATSELIJK VERKEER " van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond.
Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
2.1.2.3� Zijdelingse signalisatie :
De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 3� is van toepassing.
2.1.2.4� Signalisatie van het einde van het werk :
De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 4� is van toepassing.
2.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan be�nvloeden.
2.2.1. Op de autosnelwegen.
2.2.1.1� Signalisatie op afstand :
A. De inrichting van het werk brengt een rijbaanversmalling mee.a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf het verkeersbord A31; zij mogen aangepast worden aan de plaatsgesteldheid.b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het werk. Indien de plaatsgesteldheid het toelaat, wordt te beginnen vanaf dit verkeersbord, een geleiding uitgezet.
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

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

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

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

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

