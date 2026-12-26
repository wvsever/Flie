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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at eb5a4a524b5f0e6818b1010846ee19e33c2511f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.8,
  "detail": "run by the remote factory executor at eb5a4a524b5f0e6818b1010846ee19e33c2511f8"
 }
]
```

## lk-07fde9d5-43cc-4389-8f09-8562242e5fac

- inputSha256: `4ddb4dfaaedd277de885bca8b87ac2e28a1386fb109cb8e63c9f321133c097d1`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (cited), pipelines-works-royal-decree-1988/p-47a0b23ea1202b2d0795436a (cited), pipelines-works-royal-decree-1988/p-37dda205312d282f0a8f92b1 (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07fde9d5-43cc-4389-8f09-8562242e5fac","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 3 (chapter II, from 1 July 2019): for works that are neither small planned works nor urgent repairs, the client (bouwheer) or the designer on its behalf checks through the central point, from the design stage, whether the works lie in a protected zone, notifies the transporters at once, consults them after their answer and passes the information and measures to the contractor","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"De bepalingen van dit artikel zijn van toepassing op de werken die geen kleine geplande werken zijn, noch herstellingswerken die spoed eisen."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"Vanaf het ontwerpen van werken wint de bouwheer of, in zijn naam, de ontwerper, inlichtingen in, ten einde te weten of de ontworpen werken zich in een beschermde zone bevinden. Daartoe raadpleegt hij het centraal meldpunt om te weten of de ontworpen werken zich in een beschermde zone bevinden."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"De bouwheer of, namens deze, de ontwerper verwittigt onmiddellijk de vervoerders van de aard, de planning en de plaats van de ontworpen werken door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt."},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"Na ontvangst van die inlichtingen pleegt de bouwheer of, namens deze, de ontwerper met de vervoerders overleg over de omvang van de beschermde zone en over de maatregelen die moeten worden genomen ter beveiliging en instandhouding van de vervoerinstallaties."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"De bouwheer of, namens deze, de ontwerper deelt aan de aannemer de ingewonnen inlichtingen en de te nemen maatregelen mee."},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d706e4d2bb6c0e5462a4b30c","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de bouwheer: elke natuurlijke of rechtspersoon die beslist werken te verwezenlijken, ongeacht of die voor het ontwerp of de uitvoering van de werken een beroep doet op derden;"},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de beschermde zone: de zone die de vervoerinstallaties inkadert op 15 meter aan weerszijden van hun inplanting, in voorkomend geval uitgebreid tot de zone waar de uitvoering van de werken de stabiliteit van de voormelde zone of de integriteit van de vervoerinstallaties kan schaden"},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"het centraal meldpunt: de internettoepassing die als doel heeft iedereen die werken plant de mogelijkheid te geven zich te informeren over de aanwezigheid van vervoersinstallaties in de nabijheid van de bedoelde werken"},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"Bij dit overleg wordt nagegaan welke algemene en gebeurlijk bijzondere richtlijnen eigen aan iedere vervoerinstallatie bij het uitvoeren van werken in hun nabijheid moeten worden nageleefd, alsook de methoden van plaatsbepaling die vereist zijn in het geval van de ontworpen werken."},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"Met \"centraal meldpunt\" wordt ook bedoeld een met het centraal meldpunt verbonden en door een bevoegde gewestelijke overheid erkende internettoepassing met gelijkaardige doelstelling;"},{"id":"e13","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de kleine geplande werken: de werken zoals die van aansluiting, onderhoud, controle, bescherming en opzoeking, waarvoor enkel uitgravingen van geringe omvang nodig zijn. Het diepwoelen, diepploegen en het ruimen van grachten zijn eveneens kleine geplande werken;"},{"id":"e14","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de herstellingswerken die spoed eisen: elke interventie als reactie op een incident dat de veiligheid van personen of goederen in het gedrang brengt, of voor het behoud van de openbare dienstverlening."},{"id":"e15","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d706e4d2bb6c0e5462a4b30c","quote":"(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e16","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-47a0b23ea1202b2d0795436a","quote":"(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e17","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>"}],"actor":{"text":"The client (bouwheer: whoever decides to have works carried out, whether or not it uses third parties for design or execution), or the designer on its behalf.","evidenceIds":["e2","e3","e5","e6","e8"]},"action":{"text":"From the design stage, consults the central point to know whether the planned works lie in a protected zone; immediately notifies the transporters of the nature, planning and place of the planned works by an electronic message through the central point; after receiving their information consults them on the extent of the protected zone and the protective measures; and passes the information obtained and the measures to be taken to the contractor.","evidenceIds":["e2","e3","e5","e6","e10"]},"conditions":[{"text":"Applies to works that are neither small planned works nor urgent repair works, under chapter II, that is, when the works do not fall under chapter III (works whose client is a transporter or a recognised operator of underground public utility works).","evidenceIds":["e1","e7"]},{"text":"Protected zone: 15 m on either side of the transport installation, extended where the works can harm the stability of that zone or the integrity of the installation.","evidenceIds":["e9"]},{"text":"The consultation settles the general and any special guidelines for each installation and the methods for locating it.","evidenceIds":["e11"]},{"text":"A connected web application recognised by the competent regional authority also counts as the central point.","evidenceIds":["e10","e12"]},{"text":"Small planned works are works such as connection, maintenance, inspection, protection and investigation that need only small excavations; deep subsoiling, deep ploughing and ditch clearing also count (art. 1, 9°). Only such works, and urgent repair works, fall outside art. 3; other works do not fall outside it because the job is small.","evidenceIds":["e1","e13"]},{"text":"Urgent repair works are any intervention in response to an incident that endangers the safety of persons or goods, or to maintain the public service (art. 1, 10°).","evidenceIds":["e14"]}],"timing":[{"text":"From the design stage; notification immediately (\"onmiddellijk\"); consultation after the information of the transporters has been received.","evidenceIds":["e2","e3","e5"]}],"quantities":[{"text":"Protected zone of 15 m on either side of the installation.","evidenceIds":["e9"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","The decree does not say what happens if a transporter does not answer within fifteen working days; art. 5 (separate proposition) bars works in a protected zone until the contractor has received the information from all transporters concerned.","The contractor has its own check under art. 4 (lk-09c76cb5) and may not start before all information is received (art. 5, lk-608832f4).","Split on 26 December 2026 from lk-e2500539-d84e-43a5-a6c4-f592766650ca; this record states only the duties of the client or designer (art. 3).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e2500539-d84e-43a5-a6c4-f592766650ca","evidenceIds":["e2"],"note":"Atomic successor: the duties of the client or designer (art. 3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e15","e16","e17"],"note":"Start of the present wording of Arts. 2 and 3 of the Royal Decree of 21 September 1988, as replaced by the Royal Decree of 22 April 2019 (Justel markers). The definitions in Art. 1 have the same start. An earlier wording of the decree applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-125e3268-f612-4694-9b06-826db98c575c

- inputSha256: `9a0d05db2d7660a2d4d7c8a030434745b300f8fcc7b073c049553c12a0384a38`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context), eu-ai-act-regulation-2024-1689/p-d1598328f41fd4dd23bbbe33 (context), eu-ai-act-regulation-2024-1689/p-aec36169b0562a76aa9daf1f (cited), eu-ai-act-regulation-2024-1689/p-518476543e71a9381f1ab7f2 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-125e3268-f612-4694-9b06-826db98c575c","kind":"deadline","title":"AI Act Article 111(4), transition ended on 2 December 2026: providers of AI systems that generate synthetic audio, image, video or text and were placed on the market before 2 August 2026 had until 2 December 2026 to comply with the marking duty of Article 50(2)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren, zorgen ervoor dat de outputs van het AI-systeem worden gemarkeerd in een machineleesbaar formaat en detecteerbaar zijn als kunstmatig gegenereerd of gemanipuleerd."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"Deze verplichting is niet van toepassing voor zover de AI-systemen een ondersteunende functie voor standaardbewerking vervullen of de door de gebruiksverantwoordelijke of de semantiek daarvan verstrekte inputdata niet substantieel wijzigen, of wanneer het bij wet is toegestaan strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."}],"actor":{"text":"Providers of AI systems generating synthetic audio, image, video or text, including general-purpose AI systems.","evidenceIds":["e1"]},"action":{"text":"Until 2 December 2026: take the necessary steps to comply with Article 50(2), that is, mark the outputs in a machine-readable format so that they are detectable as artificially generated or manipulated. The extra time is over; Article 50(2) now applies to these older systems too.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The system was placed on the market before 2 August 2026. Systems placed on the market from that date had no extra time.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"Article 50(2) sets no duty to the extent that the system has an assistive function for standard editing or does not substantially alter the input data, or where the law allows it for detecting, preventing, investigating or prosecuting criminal offences.","evidenceIds":["e3"]}],"timing":[{"text":"Last day to comply: 2 December 2026. This period has ended. Article 50 applies in general from 2 August 2026.","evidenceIds":["e1","e4"]}],"limitations":["The duty binds the provider of the AI system, not a company that only uses it (deployer). The transition concerned Article 50(2) only, not the other paragraphs of Article 50. The rule on how and when the information is given is in lk-258bfc23-7e84-48b6-bffa-7a165907375f.","LR5 improvement 2026-12-26: the end of the transition stated; the content and exceptions of Article 50(2) added.","Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744. The authentic Official Journal acts and later amendments were not read. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-02","evidenceIds":["e4","e1"],"note":"The extra time concerned Article 50(2) of Regulation (EU) 2024/1689 (AI Act), which applies from the general date of 2 August 2026 (Article 113). Article 111(4) was added by Regulation (EU) 2026/1744 (Official Journal of 24 July 2026)."},"applicationUntil":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1"],"note":"Exclusive: the providers had to comply by 2 December 2026 at the latest. Only the extra time ended; Article 50(2) itself continues."},"verifiedOn":"2026-12-26"}}
```

## lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8

- inputSha256: `64821e2dc8292f011720fe7ea453719f59412d9fe72ef0de9077d52ce463a59d`
- dependencyDigests: `{}`
- passages: cwape-gas-connection-regulation-2015-250m3/p-3c208382b045bcc819b7d6e7 (context), cwape-gas-connection-regulation-2015-250m3/p-c3559a434cb36770f19725d4 (cited), cwape-gas-connection-regulation-2015-250m3/p-b076a30d27b4784040e133c2 (cited), cwape-gas-connection-regulation-2015-250m3/p-de276f42559add4c0b62e38b (cited), cwape-gas-connection-regulation-2015-250m3/p-99ab236dafb925380e36e58b (context), walloon-gas-distribution-technical-regulation-2007/p-f241f212ee9582b37e1add1f (context), walloon-gas-distribution-technical-regulation-2007/p-37703ac9ca0e77655c627255 (cited), walloon-gas-distribution-technical-regulation-2007/p-8b9cb10c362bbe7458cebd37 (context), walloon-gas-distribution-technical-regulation-2007/p-9974e3e7ecefdd9e15fe4f86 (cited), walloon-gas-distribution-technical-regulation-2007/p-fe3b92f504ac68991c54cb1c (cited), walloon-gas-distribution-technical-regulation-2007/p-2df24d8ee1a67621e681f5a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8","kind":"prohibition","title":"Walloon gas connection regulation ≥250 m³(n)/h (CWaPE-approved 26 March 2015), VIII.a-VIII.b: only the GRD may operate valves on the distribution network and restore supply after an incident, emergency or safety-device action; the first opening of the meter and the reopening of a sealed meter may only be done by the GRD or its agent; the network user or its delegate may close the valve directly upstream of its access point and re-arm the pressure regulator with all safety precautions (not the valve where seals were placed or the GRD advises against it, R.T. Gaz art. 55, § 3), but the valve may be reopened only by the GRD or with its explicit consent; putting the interior installation back under gas is the user's responsibility","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-c3559a434cb36770f19725d4","quote":"VIII.a. Généralités"},{"id":"e2","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-c3559a434cb36770f19725d4","quote":"Le GRD peut seul procéder aux manipulations des vannes ou robinets situés sur le réseau de distribution y\n38 compris les stations ou lignes de régulation de pression ou de détente."},{"id":"e3","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-c3559a434cb36770f19725d4","quote":"Si une interruption de l’alimentation en gaz naturel survient à la suite d’un incident ou d’une situation d’urgence ou\n43 en raison de l’action d’un appareil de sécurité sur le réseau, le rétablissement de l’alimentation en gaz naturel ne\n44 peut être effectué que par le GRD."},{"id":"e4","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-c3559a434cb36770f19725d4","quote":"Dans tous les cas, la première ouverture du compteur ou la réouverture du compteur scellé ne peut s'effectuer"},{"id":"e5","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-b076a30d27b4784040e133c2","quote":"que par le GRD ou son mandataire."},{"id":"e6","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-b076a30d27b4784040e133c2","quote":"Par dérogation à ce qui précède l’URD ou la personne déléguée à cette fin par lui, peut toutefois, en respectant\n54 toutes les mesures de précaution requises relatives à la sécurité, actionner le robinet situé directement en amont\n55 de son point d’accès, à l’exception cependant ou d’une contre-indication émanant du GRD. Dans ce cas, la\n56 réouverture de la vanne ne peut être effectuée que par le GRD ou qu’avec l’accord explicite de celui-ci."},{"id":"e7","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-b076a30d27b4784040e133c2","quote":"Par dérogation, l’URD ou la personne déléguée à cette fin par lui, peut\n4 également, en respectant toutes les mesures de précaution requises relatives à la sécurité, réarmer le\n5 manodétenteur desservant son installation"},{"id":"e8","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-b076a30d27b4784040e133c2","quote":"L'intervention du GRD consiste en la remise sous gaz du Point d'accès. Le cas échéant, la remise sous gaz de"},{"id":"e9","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-de276f42559add4c0b62e38b","quote":"l'installation intérieure de l’URD relève de la responsabilité de ce dernier."},{"id":"e10","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-de276f42559add4c0b62e38b","quote":"si les\n21 interventions et/ou les manœuvres (notamment de mise en ou hors service) s’effectuent à la demande de l’URD,\n22 les frais de ces interventions et manœuvres peuvent être portées à charge de ce dernier."},{"id":"e11","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-37703ac9ca0e77655c627255","quote":"Seul le GRD est autorisé à effectuer des interventions et/ou manoeuvres sur l'ouvrage de raccordement."},{"id":"e12","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-9974e3e7ecefdd9e15fe4f86","quote":"actionner le robinet situé directement en amont de son point d'accès, à l'exception cependant du cas où des scellés ont été posés ou d'une autre contre-indication émanant du GRD."},{"id":"e13","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-fe3b92f504ac68991c54cb1c","quote":"Si une interruption de l'alimentation en gaz naturel survient à la suite d'un incident ou d'une situation d'urgence ou en raison de l'action d'un appareil de sécurité sur le réseau, le rétablissement de l'alimentation en gaz naturel ne peut être effectué que par le GRD."},{"id":"e14","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-b076a30d27b4784040e133c2","quote":"Des conventions spécifiques d’exploitation pourront être établies dans d’éventuelles conditions particulières de\n51 raccordement."},{"id":"e15","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-9974e3e7ecefdd9e15fe4f86","quote":"Le contrat de raccordement établi sur base du présent R.T.GAZ peut comporter des dispositions particulières dérogeant au présent article."},{"id":"e16","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-c3559a434cb36770f19725d4","quote":"Les manœuvres accomplies à la demande de l’URD doivent toujours être planifiées à temps et en\n41 concertation avec le GRD."},{"id":"e17","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-c3559a434cb36770f19725d4","quote":"L’URD devra collaborer à la\n46 mise en œuvre méthodique de cette procédure de reconnexion en donnant immédiatement accès aux\n47 représentants du GRD à sa première demande."}],"actor":{"text":"Anyone other than the GRD (including the network user and its installers), with a limited exception for the network user or its delegate.","evidenceIds":["e2","e6","e7"]},"action":{"text":"Does not operate distribution-network valves, does not open the meter for the first time or reopen a sealed meter, and does not restore supply after an incident, emergency or safety-device action; these acts are reserved to the GRD or its agent.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"After a GRD restoration, the GRD puts the access point back under gas; putting the interior installation back under gas is the URD's responsibility.","evidenceIds":["e8","e9"]},{"text":"The R.T. Gaz says the same: only the GRD may intervene on or operate the connection (art. 55, § 1), the URD or its delegate may operate the valve directly upstream of its access point unless seals were placed or the GRD advises against it (art. 55, § 3), and after an incident, an emergency or the action of a safety device only the GRD may restore the gas supply (art. 55, § 4).","evidenceIds":["e11","e12","e13"]},{"text":"Manoeuvres at the request of the URD are planned in time and together with the GRD.","evidenceIds":["e16"]},{"text":"The URD cooperates in the reconnection by giving the GRD access immediately, at its first request.","evidenceIds":["e17"]}],"exceptions":[{"text":"The URD or its delegate may, with all safety precautions, operate the valve directly upstream of its access point, but not where seals were placed (binding R.T. Gaz art. 55, § 3) or the GRD advises against it; reopening that valve needs the GRD or its explicit consent.","evidenceIds":["e6","e12"]},{"text":"The URD or its delegate may, with all safety precautions, re-arm the pressure regulator serving its installation.","evidenceIds":["e7"]},{"text":"The connection contract may contain particular provisions that derogate from the rule that only the GRD operates the connection (R.T. Gaz art. 55, § 3); the regulation also allows specific operating agreements in particular connection conditions (VIII.a).","evidenceIds":["e15","e14"]}],"quantities":[{"text":"Interventions and operations (including putting into or out of service) done at the URD's request may be charged to the URD, subject to public-service rules.","evidenceIds":["e10"]}],"limitations":["Package rq-6a4f751081ee5e1dd1d68005fa02f5bf (passages p-c3559a43…, p-b076a30d…, p-de276f42…). Source: the model connection regulation for gas distribution connections with a capacity of 250 m³(n)/h or more ('Règlement de raccordement Gaz Ind'), document as approved by the CWaPE management committee on 26 March 2015 (archived PDF, SHA-256 4a7b8d7d…). It is a network operator's conditions under the connection contract, not law; The CWaPE register page as archived (cwape-regulations-and-contracts-register, see lk-d61a6a00-e43f-49c9-b43c-213782f37536) lists this 2015 regulation as the latest approved version for all distribution operators; ORES (4 September 2025) and RESA (25 November 2021) also have approved connection contracts for 250 m³(n)/h or more, which were not read.","Applies only to network users (URD) whose connection capacity is 250 m³(n)/h or more, i.e. large industrial connections, as defined in section I; smaller connections fall under a different operator regulation (for ORES below 250 m³(n)/h see ores-gas-connection-regulation-2014). The R.T. GAZ (Walloon government decree of 12 July 2007) prevails in case of conflict; it is archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text; whether it includes all later amendments was not verified) and was read for the follow-up of 10 December 2026: art. 55, §§ 1, 3 and 4, recorded above, match VIII.a and VIII.b; the R.T. Gaz does not mention the re-arming of the pressure regulator in the passages read, and its other provisions were not compared.","The general rule of IV.d (only the GRD operates the connection; the URD may operate the valve in the metering device downstream of the meter unless sealed) is in passages assigned to batch P1-104 (p-30c3cd3d…, p-5acc87c3…) and is related; it was read as context only.","The extracted sentence 'à l’exception cependant ou d’une contre-indication émanant du GRD' is garbled in the source (a word seems missing); it is read as 'except where the GRD advises against it'.","Who may act as the URD's 'personne déléguée' and which safety precautions apply is not stated. Gas-installer qualification rules are not in this text.","Flie could show on a Walloon industrial gas job that meter opening and supply restoration are booked with the GRD, never by the crew; it does not record or claim any meter opening.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist.","Start: section II says that the regulation applies from the day it is published on the website of the GRD or the CWaPE. That day is not archived; 26 March 2015 is only the approval date."]}
```

## lk-255f4b65-121b-48fc-9ac5-c722e33e6f15

- inputSha256: `4647b63e58cedb7fe698b28d1b19ff2cff618347252260253b517c65e7080d72`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-4503db820b44041184bcc409 (context), eu-ai-act-regulation-2024-1689/p-6f317df9ab9c2a829dd3bb3f (cited), eu-ai-act-regulation-2024-1689/p-95a20ac8d1bf378c82a952e6 (cited), eu-ai-act-regulation-2024-1689/p-7a4221d1523b449dd173904c (context), eu-ai-act-regulation-2024-1689/p-4610159d3ebe1733394d90a7 (cited), eu-ai-act-regulation-2024-1689/p-d1598328f41fd4dd23bbbe33 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (context), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (cited), eu-ai-act-regulation-2024-1689/p-20153e11ac2ce5ce0a22e222 (context), eu-ai-act-regulation-2024-1689/p-74dfb16b1b6b7e85b818af70 (context), eu-ai-act-regulation-2024-1689/p-f9586dd430c274c30d44e9b3 (cited), eu-ai-act-regulation-2024-1689/p-f0bf8f68d9a2de96645ee720 (context), eu-ai-act-regulation-2024-1689/p-673468fe55f099a96234de16 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-255f4b65-121b-48fc-9ac5-c722e33e6f15","kind":"obligation","title":"AI Act Article 49(2) with Annex VIII, section B, future rule (Article 6 applies to Annex III systems from 2 December 2027): a provider that considers its Annex III system not high-risk under Article 6(3) registers it with the listed information and keeps that information up to date","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6f317df9ab9c2a829dd3bb3f","quote":"Voor wat betreft AI-systemen met een hoog risico die moeten worden geregistreerd in overeenstemming met artikel 49, lid 2, wordt de volgende informatie verstrekt en daarna actueel gehouden:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6f317df9ab9c2a829dd3bb3f","quote":"de naam, het adres en de contactgegevens van de aanbieder;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4610159d3ebe1733394d90a7","quote":"Alvorens een AI-systeem in de handel te brengen of in gebruik te stellen dat naar oordeel van de aanbieder geen hoog risico inhoudt volgens artikel 6, lid 3, registreert die aanbieder of in voorkomend geval de gemachtigde zichzelf en dat systeem in de in artikel 71 bedoelde EU-databank."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"Een aanbieder die van mening is dat een in bijlage III bedoeld AI-systeem geen hoog risico inhoudt, documenteert zijn beoordeling voordat dat systeem in de handel wordt gebracht of in gebruik wordt gesteld. Die aanbieder is onderworpen aan de registratieverplichting van artikel 49, lid 2."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-f9586dd430c274c30d44e9b3","quote":"De in afdelingen A en B van bijlage VIII vermelde gegevens worden in de EU-databank ingevoerd door de aanbieder of, in voorkomend geval, de gemachtigde."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6f317df9ab9c2a829dd3bb3f","quote":"indien de informatie wordt ingediend door een andere persoon namens de aanbieder, de naam, het adres en de contactgegevens van die persoon;\n3.\nde naam, het adres en de contactgegevens van de gemachtigde, indien van toepassing;"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-95a20ac8d1bf378c82a952e6","quote":"de handelsnaam van het AI-systeem, evenals eventuele aanvullende ondubbelzinnige verwijzingen waarmee het AI-systeem kan worden geïdentificeerd en getraceerd;\n5.\neen beschrijving van het beoogde doel van het AI-systeem;\n6.\nde voorwaarde of voorwaarden uit hoofde van artikel 6, lid 3, waaronder het AI-systeem niet wordt beschouwd als een systeem met een hoog risico;"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-95a20ac8d1bf378c82a952e6","quote":"de status van het AI-systeem (in de handel, in gebruik, niet langer in de handel/in gebruik, teruggeroepen)."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4610159d3ebe1733394d90a7","quote":"Voor AI-systemen met een hoog risico als bedoeld in de punten 1, 6 en 7 van bijlage III, op het gebied van rechtshandhaving, migratie, asiel en grenstoezichtsbeheer, vindt de in de leden 1, 2 en 3 van dit artikel bedoelde registratie plaats in een beveiligd niet-openbaar gedeelte van de in artikel 71 bedoelde EU-databank en bevat deze alleen de volgende informatie, voor zover van toepassing, als bedoeld in:"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4610159d3ebe1733394d90a7","quote":"afdeling B, punten 1 tot en met 5, en punten 8 en 9 van bijlage VIII;"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"}],"actor":{"text":"Provider of an AI system listed in Annex III that the provider itself considers not high-risk under Article 6(3), or its authorised representative where applicable. A company that only uses the system (deployer) is not bound by this rule.","evidenceIds":["e3","e4","e6"]},"action":{"text":"Enter this information in the EU database and keep it up to date: name, address and contact details of the provider, of the person who submits on its behalf and of the authorised representative, where applicable; trade name and other references that identify the system; intended purpose; the condition or conditions of Article 6(3) under which the system is not high-risk; and its status (on the market, in service, no longer so, recalled).","evidenceIds":["e1","e2","e6","e7","e8","e9"]},"conditions":[{"text":"The system is listed in Annex III and the provider considers it not high-risk under Article 6(3). Not every AI system without high risk has to be registered.","evidenceIds":["e3","e4"]},{"text":"An Annex III system that profiles natural persons is always high-risk and cannot use this route.","evidenceIds":["e5"]}],"exceptions":[{"text":"Law enforcement, migration, asylum and border control (Annex III, points 1, 6 and 7): registration in a secure, non-public part of the database, with only points 1 to 5, 8 and 9 of section B as far as applicable. The archived text of section B no longer has a point 9.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Not yet applicable to Annex III systems on 26 December 2026: Article 6 applies to them from 2 December 2027 (Article 113, third paragraph, point (c)).","evidenceIds":["e13","e14"]},{"text":"Register before the system is placed on the market or put into service.","evidenceIds":["e3"]}],"limitations":["Section B speaks of high-risk systems registered under Article 49(2), but Article 49(2) concerns systems that the provider considers not high-risk.","UNKNOWN: Article 49 itself is in Chapter III, Section 5, for which Article 113 sets no separate date, so the general date of 2 August 2026 covers it. The archived text does not say whether it has any effect before Article 6 applies to Annex III systems on 2 December 2027; no conclusion is drawn here.","The registration duty itself is in lk-9fe92d7b-bf77-436e-a0cc-695692491875 and the assessment under Article 6(3) in lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0.","LR5 improvement 2026-12-26: who is bound, the full list of information, the restricted section and the start added.","Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744. The authentic Official Journal acts and later amendments were not read. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-02","evidenceIds":["e12","e13","e14"],"note":"Future rule. Latest start among the parts the rule needs: Article 49(2) concerns Annex III systems that the provider considers not high-risk under Article 6(3), and Article 6 applies to Annex III systems only from 2 December 2027 (Article 113, third paragraph, point (c), as changed by Regulation (EU) 2026/1744). Article 49 itself is in Chapter III, Section 5, which falls under the general application date of 2 August 2026; whether it already has effect before 2 December 2027 is not settled in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9

- inputSha256: `8b188acb786f96ed25057b9197693f7151c7df065fe04afe2edd28a112299aea`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-b2ce302adbbd2f976e6f4d26 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-e1483b934767d3b19ea2a7a5 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-a8a008e66fd5a1d3ccb91c78 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-744580074a94b9e2d2a27771 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-ef7342bb6ef4a67ffe9c3007 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-12aea6a5af80fb8c9fb45508 (context), public-road-code-royal-decree-2024/p-1f32c1e63386cb9977778baa (context), public-road-code-royal-decree-2024/p-58768afad98d2f34d6656904 (cited), public-road-code-royal-decree-2024/p-24475874ed3016d83e0b6570 (cited), public-road-code-royal-decree-2024/p-c7a7b8d006cd5d5b17c94d0f (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (context), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9","kind":"prohibition","title":"Flemish traffic regulation art. 17 (from 1 June 2027): on the public road it is prohibited to leave motor vehicles that can no longer be driven, and trailers, parked for more than 24 consecutive hours; to leave lorries, buses and other motor vehicles of the legal class 'auto', vehicle combinations and trailers with a maximum authorised mass above 7.5 tonnes parked within built-up areas for more than eight consecutive hours except where sign E9 (with or without a sub-sign) is placed; and to leave advertising vehicles parked for more than three consecutive hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-e1483b934767d3b19ea2a7a5","quote":"Art. 17. Het is verboden om op de openbare weg:"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-e1483b934767d3b19ea2a7a5","quote":"motorvoertuigen die niet meer kunnen rijden en aanhangwagens langer dan vierentwintig uur na elkaar te laten parkeren;"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-e1483b934767d3b19ea2a7a5","quote":"binnen de bebouwde kommen auto's, slepen en aanhangwagens met een maximale toegelaten massa van meer dan 7,5 ton langer dan acht uur na elkaar te laten parkeren, behalve op de plaatsen waar het verkeersbord E9 of het verkeersbord E9 met onderbord is aangebracht;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-e1483b934767d3b19ea2a7a5","quote":"reclamevoertuigen langer dan drie uur na elkaar te laten parkeren."},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e6","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-ef7342bb6ef4a67ffe9c3007","quote":"Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024."},{"id":"e8","sourceId":"public-road-code-royal-decree-2024","passageId":"p-58768afad98d2f34d6656904","quote":"29. Auto: elk motorvoertuig, dat niet beantwoordt aan de bepaling van het gemotoriseerd voortbewegingstoestel, van de bromfiets, van de motorfiets en van de drie- en van de vierwieler met motor."},{"id":"e9","sourceId":"public-road-code-royal-decree-2024","passageId":"p-58768afad98d2f34d6656904","quote":"35. Autobus: elke auto ontworpen en gebouwd voor het vervoer van zittende en staande passagiers met meer dan acht zitplaatsen"},{"id":"e10","sourceId":"public-road-code-royal-decree-2024","passageId":"p-24475874ed3016d83e0b6570","quote":"37. Vrachtauto: elke auto ontworpen en gebouwd voor het vervoer van goederen waarvan de maximale toegelaten massa 3.500 kg overschrijdt."},{"id":"e11","sourceId":"public-road-code-royal-decree-2024","passageId":"p-24475874ed3016d83e0b6570","quote":"44. Sleep: elke groep voertuigen die aan elkaar gekoppeld zijn met het doel door één en dezelfde kracht te worden voortbewogen."},{"id":"e12","sourceId":"public-road-code-royal-decree-2024","passageId":"p-24475874ed3016d83e0b6570","quote":"48. Parkeren: het stilstaan van een voertuig voor een langere tijdspanne dan nodig is voor het in- of uitstappen van personen of voor het laden of lossen van goederen."},{"id":"e13","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Whoever parks vehicles or trailers on the public road in Flanders, for example a company's site trailers, heavy trucks or signed vans.","evidenceIds":["e1"]},"action":{"text":"Does not leave the listed vehicles parked on the public road beyond the stated consecutive durations.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The eight-hour limit covers lorries. The Dutch text says \"auto's\", and terms have the meaning of the federal Code of the public road: \"auto\" is every motor vehicle other than a motorised personal transport device, a moped, a motorcycle or a motor tricycle or quadricycle. Lorries (goods vehicles above 3,500 kg) and buses are defined as a kind of \"auto\". A combination (sleep) is a group of vehicles coupled together to be moved by one force.","evidenceIds":["e3","e7","e8","e9","e10","e11"]},{"text":"The limits apply to parking: standing still for longer than is needed to let people get in or out or to load or unload goods.","evidenceIds":["e7","e12"]}],"exceptions":[{"text":"The eight-hour limit for vehicles above 7.5 tonnes in built-up areas does not apply where sign E9 (with or without sub-sign) is placed.","evidenceIds":["e3"]}],"quantities":[{"text":"Trailers and vehicles that can no longer drive: 24 consecutive hours; lorries, buses and other vehicles of the class \"auto\", combinations and trailers above 7.5 t maximum authorised mass in built-up areas: eight hours; advertising vehicles: three hours.","evidenceIds":["e2","e3","e4","e8","e10"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Neither the Flemish regulation nor art. 2 of the federal Code, as archived, defines 'reclamevoertuig' (advertising vehicle); whether a van with company lettering is one is UNKNOWN here. A municipal occupation permit for a trailer or container on the road is governed by other rules, not read.","Terms take the meaning of the royal decree of 3 June 2024 on the Code of the public road, unless art. 2 of the Flemish regulation defines them itself; the definitions quoted here were read in the archived consolidation (text to 31 August 2026). The English words are translations.","LR7 improvement 2026-12-26: \"cars\" replaced, because the legal term also covers lorries and buses; the definitions of the federal Code added.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e5","e6","e13"],"note":"Future rule, not yet in force: art. 62 of the Flemish Government decree of 19 July 2024 lets art. 17 start on 1 June 2027. Art. 1 of the decree of 26 June 2026 postponed it from 1 September 2026; the Justel header still shows that older date. A further postponement after 10 July 2026 was not checked. The federal Code, whose definitions apply, starts on the same day (art. 86 of the royal decree of 3 June 2024)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43

- inputSha256: `649f2d45759e3cd4b5b095533146c7d1b6af34e15059705bcf0741de54f53ec7`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-003eca83c7e198d963db56df (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b7cb2155b23c965f37f6604c (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-9edebcbea145579c61781777 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-b2ce302adbbd2f976e6f4d26 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-e1483b934767d3b19ea2a7a5 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-a8a008e66fd5a1d3ccb91c78 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-908e323813b6c59e95cc188f (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5fb2cb7002d4127b641444e0 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-744580074a94b9e2d2a27771 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-ef7342bb6ef4a67ffe9c3007 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-12aea6a5af80fb8c9fb45508 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-dbd99fb35f9a59b2b69afd5c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-9f51124a03406ec6396b84fa (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-00d62f1fffe99b1b2e9a24eb (context), flemish-traffic-regulation-government-decree-2024-07-19/p-0b92dc41e6055b2e204862a2 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-65e16fc07833258e45481ac0 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-a164929194ad5925de1c17d5 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context), public-road-code-royal-decree-2024/p-1f32c1e63386cb9977778baa (cited), public-road-code-royal-decree-2024/p-58768afad98d2f34d6656904 (cited), public-road-code-royal-decree-2024/p-24475874ed3016d83e0b6570 (cited), public-road-code-royal-decree-2024/p-c7a7b8d006cd5d5b17c94d0f (context), public-road-code-royal-decree-2024/p-afe98cd1c4deaa6d5c65484f (context), public-road-code-royal-decree-2024/p-66989641a7680da526d05a44 (context), public-road-code-royal-decree-2024/p-6dac62130161b98b16393e97 (cited), public-road-code-royal-decree-2024/p-b1c7b51198eaa35af0d8e414 (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (context), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43","kind":"obligation","title":"Flemish traffic regulation arts. 14-16 (from 1 June 2027): limited parking time applies only where sign E9 with the parking-disc symbol (M25) is placed, singly or zonally, and unless the signs say otherwise on working days (every day except Sundays and statutory public holidays) from 9:00 to 18:00 for at most two hours; when parked there, every \"auto\" (passenger car, van, lorry or towing vehicle), four-wheeled moped and motorised three- or four-wheeler displays a parking disc on the inside of the windscreen (or on the front of the vehicle if there is no windscreen) set to the mark after the arrival time; the driver may not change it or show incorrect indications while parked, and the vehicle leaves when the authorised time expires; art. 16 disapplies these rules where a special parking arrangement exists for holders of a municipal parking card (the card is displayed and replaces the disc), for vehicles used by persons with a disability displaying the disability parking card (only with the holder transported or driving), and for vehicles parked in front of a property entrance whose registration number is legibly displayed at the entrance; where parking is checked electronically by number plate, neither card needs to be displayed (art. 23)","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"Art. 14. De beperkte parkeertijd geldt alleen:"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"op de plaatsen aangeduid door een verkeersbord E9, dat is aangevuld met het symbool van de parkeerschijf (M25);"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"Tenzij afwijkende voorwaarden zijn aangebracht op de signalisatie, geldt de beperkte parkeertijd op werkdagen van 9 uur tot 18 uur en voor een maximum vergunde parkeerduur van twee uur."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"In het tweede lid wordt verstaan onder werkdag: elke dag, uitgezonderd zondag en de wettelijke feestdagen"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"is het parkeren van auto's, vierwielige bromfietsen en drie- en vierwielers met motor alleen toegestaan als op het voertuig een parkeerschijf is aangebracht.\nDe parkeerschijf wordt duidelijk zichtbaar op de binnenkant van de voorruit aangebracht."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"plaatst de bestuurder de pijl van de parkeerschijf op het streepje dat volgt op het tijdstip van aankomst.\nDe aanduidingen van de parkeerschijf mogen niet worden gewijzigd voor het voertuig de parkeerplaats heeft verlaten."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"Het voertuig verlaat de parkeerplaats uiterlijk bij het verstrijken van de vergunde parkeerduur."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"De regels, vermeld in artikel 15, gelden niet als er een bijzondere parkeerregeling is voor personen met een gemeentelijke parkeerkaart."},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"In het geval, vermeld in het eerste lid, wordt de gemeentelijke parkeerkaart duidelijk zichtbaar op de binnenkant van de voorruit aangebracht."},{"id":"e10","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"In het geval, vermeld in het eerste lid, vervangt een gemeentelijke parkeerkaart de parkeerschijf als het gebruik van een parkeerschijf verplicht is."},{"id":"e11","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"De regels, vermeld in artikel 15, gelden niet voor de voertuigen die worden gebruikt door personen met een handicap, als een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document is aangebracht."},{"id":"e12","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"kan een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document alleen worden gebruikt als de titularis ervan wordt vervoerd in het voertuig dat wordt geparkeerd of als de titularis ervan zelf dat voertuig bestuurt."},{"id":"e13","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"De regels, vermeld in artikel 15, gelden niet voor voertuigen die geparkeerd staan voor de inrit van eigendommen, als het kenteken van het voertuig leesbaar op de inrit is aangebracht."},{"id":"e14","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"Als er geen voorruit is, wordt de parkeerschijf op het voorste gedeelte van het voertuig aangebracht."},{"id":"e15","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"Het is verboden om onjuiste aanduidingen op de parkeerschijf te laten verschijnen."},{"id":"e16","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-908e323813b6c59e95cc188f","quote":"Als de parkeermeter of parkeerautomaat buiten gebruik is, wordt de parkeerschijf gebruikt conform artikel 15."},{"id":"e17","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-ef7342bb6ef4a67ffe9c3007","quote":"gemeentelijke parkeerkaart: een kaart die de gemeente uitreikt en die de houder ervan recht geeft op een bijzondere parkeerregeling conform een reglement dat de gemeente vaststelt;"},{"id":"e18","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9f51124a03406ec6396b84fa","quote":"Bij gebruik van een elektronisch toezichtsysteem op basis van het kenteken van het voertuig wordt de bijzondere parkeerregeling voor beperkte parkeertijd, betalend parkeren of parkeren op voorbehouden plaatsen gecontroleerd op basis van de kentekenplaat van het voertuig en hoeft er geen gemeentelijke parkeerkaart, parkeerkaart voor personen met een handicap of het daarmee gelijkgesteld document te worden aangebracht."},{"id":"e19","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-65e16fc07833258e45481ac0","quote":"Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken."},{"id":"e20","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e21","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."},{"id":"e22","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-ef7342bb6ef4a67ffe9c3007","quote":"Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024."},{"id":"e23","sourceId":"public-road-code-royal-decree-2024","passageId":"p-58768afad98d2f34d6656904","quote":"29. Auto: elk motorvoertuig, dat niet beantwoordt aan de bepaling van het gemotoriseerd voortbewegingstoestel, van de bromfiets, van de motorfiets en van de drie- en van de vierwieler met motor."},{"id":"e24","sourceId":"public-road-code-royal-decree-2024","passageId":"p-58768afad98d2f34d6656904","quote":"34. Bestelwagen: elke auto ontworpen en gebouwd voor het vervoer van goederen waarvan de maximale toegelaten massa 3.500 kg niet overschrijdt."},{"id":"e25","sourceId":"public-road-code-royal-decree-2024","passageId":"p-24475874ed3016d83e0b6570","quote":"37. Vrachtauto: elke auto ontworpen en gebouwd voor het vervoer van goederen waarvan de maximale toegelaten massa 3.500 kg overschrijdt."},{"id":"e26","sourceId":"public-road-code-royal-decree-2024","passageId":"p-24475874ed3016d83e0b6570","quote":"38. Trekkend voertuig: elke auto ontworpen en gebouwd voor het trekken van een [1 aanhangwagen]1."},{"id":"e27","sourceId":"public-road-code-royal-decree-2024","passageId":"p-1f32c1e63386cb9977778baa","quote":"26. Motorfiets: elk tweewielig motorvoertuig met of zonder zijspanwagen en dat niet beantwoordt aan de bepaling van het gemotoriseerd voortbewegingstoestel of van de bromfiets."},{"id":"e28","sourceId":"public-road-code-royal-decree-2024","passageId":"p-58768afad98d2f34d6656904","quote":"De driewielers met motor met twee wielen die op dezelfde as zijn gemonteerd en waarvan de afstand tussen de middens van de contactvlakken van deze wielen met de grond kleiner is dan 0,46 m worden gelijkgesteld met motorfietsen."},{"id":"e29","sourceId":"public-road-code-royal-decree-2024","passageId":"p-24475874ed3016d83e0b6570","quote":"39. Aanhangwagen: elk voertuig dat bestemd is om door een ander te worden voortbewogen."},{"id":"e30","sourceId":"public-road-code-royal-decree-2024","passageId":"p-24475874ed3016d83e0b6570","quote":"47. Stilstaan: het stilstaan van een voertuig voor een tijdspanne die nodig is voor het in- of uitstappen van personen of voor het laden of lossen van goederen."},{"id":"e31","sourceId":"public-road-code-royal-decree-2024","passageId":"p-24475874ed3016d83e0b6570","quote":"48. Parkeren: het stilstaan van een voertuig voor een langere tijdspanne dan nodig is voor het in- of uitstappen van personen of voor het laden of lossen van goederen. Tanken of de batterij van een elektrisch of hybride elektrisch voertuig opladen wordt beschouwd als parkeren."},{"id":"e32","sourceId":"public-road-code-royal-decree-2024","passageId":"p-6dac62130161b98b16393e97","quote":"Een opschrift of een symbool in witte kleur op het verkeersbord of op een onderbord bepaalt of beperkt de betekenis ervan."},{"id":"e33","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Drivers who park an \"auto\", a four-wheeled moped or a motorised three- or four-wheeler. \"Auto\" does not mean only a passenger car: it is every motor vehicle that is not a motorised mobility device, moped, motorcycle or motorised three- or four-wheeler (Code of the public road, art. 2, 29°). It therefore includes company vans (\"bestelwagen\", maximum authorised mass up to 3,500 kg), lorries (\"vrachtauto\", above 3,500 kg) and towing vehicles, for example when parked near a site.","evidenceIds":["e5","e22","e23","e24","e25","e26"]},"action":{"text":"When parking an \"auto\" (lorries and vans included) or another listed vehicle, display a correctly set parking disc on the inside of the windscreen (on the front of the vehicle if there is no windscreen), do not change it or show incorrect indications while parked, and leave by the end of the authorised parking time.","evidenceIds":["e5","e14","e6","e15","e7","e23","e25"]},"conditions":[{"text":"Only at places or in zones marked by sign E9 with the parking-disc symbol M25.","evidenceIds":["e1","e2"]},{"text":"Only when the vehicle is parked: it stands still for longer than is needed for people to get in or out or for goods to be loaded or unloaded; refuelling or charging counts as parking (Code of the public road, art. 2, 48°). Standing only for the time needed to load or unload is \"stilstaan\", not parking (art. 2, 47°); arts. 14 to 16 and 23 contain no separate rule for loading zones.","evidenceIds":["e5","e22","e31","e30"]},{"text":"Art. 19 § 1: at places with parking meters or ticket machines that are out of order, the parking disc is used in accordance with art. 15.","evidenceIds":["e16"]}],"exceptions":[{"text":"Different conditions shown on the signs replace the default hours and duration. A text or symbol on sign E9 or on its sub-sign can also define or limit what the sign means, for example for which vehicles.","evidenceIds":["e3","e32"]},{"text":"Art. 15 § 1 does not list motorcycles, two- or three-wheeled mopeds or trailers, so it does not require a disc on them. A motorised three-wheeler whose two wheels on one axle are less than 0.46 m apart is treated as a motorcycle. A trailer is a separate vehicle moved by another; the lorry, van or car that tows it remains an \"auto\" and needs the disc. Arts. 14 to 16 and 23 contain no exception for lorries.","evidenceIds":["e5","e22","e27","e28","e29","e23","e26"]},{"text":"Art. 16 § 1: the art. 15 rules do not apply where there is a special parking arrangement for persons with a municipal parking card (a card issued by the municipality giving its holder a special parking arrangement under a municipal regulation, art. 2, 1°); the card is then displayed on the inside of the windscreen and replaces the disc where a disc is compulsory.","evidenceIds":["e8","e17","e9","e10"]},{"text":"Art. 16 § 2: the art. 15 rules do not apply to vehicles used by persons with a disability when the disability parking card or an equivalent document is displayed; it may be used only if its holder is transported in, or drives, the parked vehicle.","evidenceIds":["e11","e12"]},{"text":"Art. 16 § 3: the art. 15 rules do not apply to vehicles parked in front of the entrance of a property when the vehicle's registration number is legibly displayed at the entrance.","evidenceIds":["e13"]},{"text":"Art. 23: where an electronic system checks the special parking arrangement by number plate, no municipal parking card, disability parking card or equivalent document has to be displayed. The article does not mention the parking disc.","evidenceIds":["e18"]},{"text":"Art. 48: except for arts. 4 and 5, the decree does not apply to priority vehicles using the blue flashing lights and the special sound device.","evidenceIds":["e19"]}],"timing":[{"text":"Default: working days (every day except Sundays and statutory public holidays) 9:00-18:00, maximum two hours.","evidenceIds":["e3","e4"]},{"text":"Applies from 1 June 2027 (art. 62); the Code of the public road, which gives the definitions, starts on the same day (art. 86).","evidenceIds":["e20","e21","e33"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The archived HTML is Latin-1 encoded; quotations follow the decoded extraction. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Whether a special arrangement for municipal parking-card holders exists, who may hold such a card and whether contractors' vehicles qualify depend on the municipal regulation, which is not covered. Paid parking under arts. 18-20 is not covered beyond the art. 19 § 1 use of the disc when a meter or machine is out of order.","Under art. 2, second paragraph, terms not defined in art. 2 take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (archived as public-road-code-royal-decree-2024). Its definitions of \"auto\", van, lorry, towing vehicle, trailer, motorcycle, motorised three-wheeler, stopping and parking were checked. Art. 15 § 3 says that \"the vehicle\" leaves in time without repeating the list of § 1; whether that time limit also binds vehicles that need no disc is not decided here.","Separate rules, not restated here: the 24-hour limit for trailers and the eight-hour limit for vehicles above 7.5 tonnes in built-up areas except where sign E9 is placed (art. 17, record lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9). Signs or markings can forbid parking altogether; a disc does not lift such a ban.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e20","e21"],"note":"Future rule, not yet in force: art. 62 of the Flemish Government decree of 19 July 2024 (Flemish traffic regulation) lets arts. 14 to 16, 19, 23 and 48 start on 1 June 2027. Art. 1 of the decree of 26 June 2026 postponed it from 1 September 2026; the Justel header still shows that older date. A further postponement after 10 July 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1

- inputSha256: `d09c3205d5d7737f60556504ace1ccf36a626fc02f9169a1892ba8ab36b49ead`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-95a20ac8d1bf378c82a952e6 (context), eu-ai-act-regulation-2024-1689/p-673468fe55f099a96234de16 (cited), eu-ai-act-regulation-2024-1689/p-645a0626c7abaa6d20d095c4 (context), eu-ai-act-regulation-2024-1689/p-5f190c44fb26689b45f976d4 (context), eu-ai-act-regulation-2024-1689/p-e9fbe03aedf2336c234fad65 (cited), eu-ai-act-regulation-2024-1689/p-632cec2f0d94240eeccc779b (cited), eu-ai-act-regulation-2024-1689/p-9b2eea23c7afb2ad1739cc12 (context), eu-ai-act-regulation-2024-1689/p-7a4221d1523b449dd173904c (context), eu-ai-act-regulation-2024-1689/p-4610159d3ebe1733394d90a7 (cited), eu-ai-act-regulation-2024-1689/p-d1598328f41fd4dd23bbbe33 (cited), eu-ai-act-regulation-2024-1689/p-aec36169b0562a76aa9daf1f (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1","kind":"obligation","title":"AI Act Article 60(4)(c) with Annex IX (high-risk classification starts on 2 December 2027 for Annex III systems and on 2 August 2028 for Annex I systems): a provider or prospective provider may test a high-risk AI system in real-world conditions outside a sandbox only after registering the test with the listed information","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-673468fe55f099a96234de16","quote":"Wat betreft tests onder reële omstandigheden die moeten worden geregistreerd in overeenstemming met artikel 60, wordt de volgende informatie verstrekt en daarna up-to-date gehouden:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-673468fe55f099a96234de16","quote":"een Uniebreed uniek identificatienummer van de tests onder reële omstandigheden;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-673468fe55f099a96234de16","quote":"informatie over het opschorten of beëindigen van tests onder reële omstandigheden."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-e9fbe03aedf2336c234fad65","quote":"AI-systemen met een hoog risico kunnen onder reële omstandigheden buiten AI-testomgevingen voor regelgeving worden getest door aanbieders of potentiële aanbieders van in bijlage III vermelde AI-systemen met een hoog risico of van AI-systemen met een hoog risico die onder de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie vallen, in overeenstemming met dit artikel en het in dit artikel bedoelde plan voor testen onder reële omstandigheden, onverminderd de verbodsbepalingen krachtens artikel 5."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-e9fbe03aedf2336c234fad65","quote":"Aanbieders of potentiële aanbieders mogen alleen testen onder reële omstandigheden als is voldaan aan alle volgende voorwaarden:"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-632cec2f0d94240eeccc779b","quote":"de aanbieder of potentiële aanbieder, met uitzondering van aanbieders of potentiële aanbieders van in de punten 1, 6 en 7 van bijlage III bedoelde AI-systemen met een hoog risico op de gebieden rechtshandhaving, migratie, asiel en grenstoezichtsbeheer en AI-systemen met een hoog risico als bedoeld in punt 2 van bijlage III, heeft het testen onder reële omstandigheden geregistreerd overeenkomstig artikel 71, lid 4, met een Uniebreed uniek identificatienummer en de in bijlage IX gespecificeerde informatie; de aanbieder of potentiële aanbieder van in de punten 1, 6 en 7 van bijlage III bedoelde AI-systemen met een hoog risico op de gebieden van rechtshandhaving, migratie, asiel en grenstoezichtsbeheer, heeft het testen onder reële omstandigheden geregistreerd in het beveiligde niet-openbare gedeelte van de EU-databank overeenkomstig artikel 49, lid 4, punt d), met een Uniebreed uniek identificatienummer en de daarin gespecificeerde informatie; de aanbieder of potentiële aanbieder van in punt 2 van bijlage III bedoelde AI-systemen met een hoog risico heeft het testen onder reële omstandigheden geregistreerd overeenkomstig artikel 49, lid 5;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-673468fe55f099a96234de16","quote":"ee naam en de contactgegevens van de aanbieder of potentiële aanbieder en van de gebruiksverantwoordelijken die betrokken zijn bij de tests onder reële omstandigheden;\n3.\neen korte beschrijving van het AI-systeem, het beoogde doel ervan en andere informatie die nodig is voor de identificatie van het systeem;\n4.\neen samenvatting van de voornaamste kenmerken van het plan voor de tests onder reële omstandigheden;"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-673468fe55f099a96234de16","quote":"Informatie die moet worden ingediend bij de registratie van de in bijlage III vermelde AI-systemen met een hoog risico, met betrekking tot tests onder reële omstandigheden overeenkomstig artikel 60"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4610159d3ebe1733394d90a7","quote":"de punten 1, 2, 3 en 5 van bijlage IX."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d1598328f41fd4dd23bbbe33","quote":"AI-systemen met een hoog risico als bedoeld in punt 2 van bijlage III worden op nationaal niveau geregistreerd."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Provider or prospective provider that tests, in real-world conditions outside an AI regulatory sandbox, a high-risk AI system listed in Annex III or covered by the Union legislation in Annex I, section A.","evidenceIds":["e4","e5","e6"]},"action":{"text":"Register the test and keep the information up to date: an EU-wide unique identification number of the test; name and contact details of the provider or prospective provider and of the deployers involved; a brief description of the system, its intended purpose and other identifying information; a summary of the main characteristics of the test plan; and information on suspension or ending of the test.","evidenceIds":["e1","e2","e3","e7","e6"]},"conditions":[{"text":"The test falls under Article 60. Registration is one of the conditions that must all be met before the test may take place; the others, such as an approved test plan, are not listed here.","evidenceIds":["e4","e5","e6"]},{"text":"The heading of Annex IX names only Annex III systems, while Article 60(1), as changed by Regulation (EU) 2026/1744, also covers systems under Annex I, section A.","evidenceIds":["e8","e4"]}],"exceptions":[{"text":"Law enforcement, migration, asylum and border control (Annex III, points 1, 6 and 7): registration in the secure, non-public part of the EU database, with only points 1, 2, 3 and 5 of Annex IX.","evidenceIds":["e6","e9"]},{"text":"Annex III, point 2: registration at national level (Article 49(5)).","evidenceIds":["e6","e10"]}],"timing":[{"text":"Article 60 itself falls under the general application date of 2 August 2026. The rules that classify systems as high-risk apply only from 2 December 2027 (Annex III) and 2 August 2028 (Article 6(1) and Annex I) under Article 113.","evidenceIds":["e11","e12","e13","e14"]},{"text":"The test is registered before it starts and the information is kept up to date afterwards.","evidenceIds":["e1","e5","e6"]}],"limitations":["UNKNOWN: Article 113 does not say whether Article 60 already binds tests of planned Annex III or Annex I systems before the classification rules of Article 6 apply. A provider that plans such a test before those dates should have this checked and not conclude from the start date of this record that no registration is needed.","Tests inside an AI regulatory sandbox and tests of systems under Annex I, section B (Article 60 bis) are not covered here. This is not a duty for ordinary software tests, such as unit or integration tests.","LR5 improvement 2026-12-26: who is bound, the registration duty of Article 60(4)(c), its exceptions and the dates added.","Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744. The authentic Official Journal acts and later amendments were not read. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e11","e12","e13","e14"],"note":"Latest start among the parts the rule needs. Article 60 is in Chapter VI, which falls under the general application date of 2 August 2026, but it concerns high-risk systems, and the rules that classify systems as high-risk apply only from 2 December 2027 (Annex III) and 2 August 2028 (Article 6(1) and Annex I) under Article 113. The record covers both groups, so the later date is given: for Annex III systems the rule applies at the latest from 2 December 2027. Whether Article 60 already has effect before then is uncertain; Article 113 does not say so."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-6126d818-c75c-4686-bdb4-24c27cba64e7

- inputSha256: `6372361b1fd43c9bda53714e151f32c6292a14b7a73526bcf70e92a2949f4c91`
- dependencyDigests: `{}`
- passages: cwape-gas-connection-regulation-2015-250m3/p-35bbc93d5b17bab22f5288a4 (context), cwape-gas-connection-regulation-2015-250m3/p-f9da01f43f752454131a34bd (cited), cwape-gas-connection-regulation-2015-250m3/p-c61f0894bda2c23e776e8ae1 (cited), cwape-gas-connection-regulation-2015-250m3/p-f0b2de0e91635f375c96de83 (cited), cwape-gas-connection-regulation-2015-250m3/p-3e6d1711b3d1767d86db5648 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6126d818-c75c-4686-bdb4-24c27cba64e7","kind":"deadline","title":"Walloon gas connection regulation ≥250 m³(n)/h (CWaPE-approved 26 March 2015), IV.j: a network user needs the GRD's prior written consent for tests on its installations likely to affect the network, the connection or another user's installations; when tests show an installation does not meet the R.T. GAZ or the regulation, the GRD gives formal notice to make the necessary changes at the user's cost within two months, failing which the GRD may carry them out at the user's cost","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-f9da01f43f752454131a34bd","quote":"IV.j. Inspections et essais"},{"id":"e2","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-f9da01f43f752454131a34bd","quote":"L’URD qui souhaite procéder à des essais sur ses installations ou faire procéder par le GRD à des essais sur le\n56 dispositif de comptage faisant partie de son raccordement doit obtenir l’accord préalable et écrit du GRD si ces\n57 essais peuvent vraisemblablement avoir une incidence non négligeable sur le réseau, sur le raccordement ou sur\n58 les installations d’un autre URD."},{"id":"e3","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-c61f0894bda2c23e776e8ae1","quote":"Lorsque le GRD soupçonne que le raccordement ou qu’une installation de l’URD n’est pas conforme au présent\n13 Règlement ou au R.T. GAZ, ou lorsqu’il estime qu’un raccordement ou une installation de l’URD peut nuire à la\n14 sécurité, à la fiabilité ou à l’efficacité du réseau ou nuire à une autre partie, il peut faire procéder à des essais ou\n15 obtenir de l’URD qu’il effectue ces essais"},{"id":"e4","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-c61f0894bda2c23e776e8ae1","quote":"Dans le mois qui suit les essais effectués par ou sur ordre du GRD, celui-ci transmet un rapport aux Parties\n30 concernées pour autant que les données contenues dans ce rapport ne soient pas confidentielles."},{"id":"e5","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-f0b2de0e91635f375c96de83","quote":"démontrent qu’une installation ne répond pas aux exigences du R.T. GAZ, ou ne répond pas aux exigences du\n32 présent règlement, le GRD met en demeure l’URD de procéder, suivant le prescrit du présent règlement, à ses\n33 frais et dans un délai de deux mois, aux modifications et adaptations nécessaires. Le cas échéant, si l’URD n’a\n34 pas accompli les modifications requises, le GRD pourra les réaliser au nom et à charge de ce dernier."},{"id":"e6","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-f0b2de0e91635f375c96de83","quote":"Les frais\n35 des essais qui ont révélé l’infraction ainsi que les frais des nouveaux essais qui seront accomplis pour vérifier les\n36 modifications apportées à l’installation, sont à charge de l’URD."},{"id":"e7","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-c61f0894bda2c23e776e8ae1","quote":"moyennant une notification préalable aux Parties concernées par ces\n16 essais, excepté en cas d’urgence. Le GRD et l’URD se concerteront quant aux essais à effectuer, quant à la\n17 procédure et à la planification à suivre et quant aux moyens à y consacrer. A défaut d’accord entre ces derniers,\n18 le GRD décide de procéder aux essais selon ses prescriptions raisonnables et non discriminatoires. La\n19 notification préalable et la concertation ne sont pas d’application en cas d’urgence."},{"id":"e8","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-f0b2de0e91635f375c96de83","quote":"Dans les autres cas, les frais des essais sont\n37 supportés par la Partie qui les a demandés."},{"id":"e9","sourceId":"cwape-gas-connection-regulation-2015-250m3","passageId":"p-f9da01f43f752454131a34bd","quote":"Toute demande émanant d’un URD qui vise à procéder à des essais sur ses propres installations doit être\n2 motivée et mentionner les données techniques relatives aux essais demandés, leur nature, la procédure\n3 envisagée, la planification et les installations sur lesquelles les essais devront être effectués."}],"actor":{"text":"The network user (URD) and the GRD.","evidenceIds":["e2","e5"]},"action":{"text":"The URD obtains the GRD's prior written consent for tests likely to have a non-negligible effect on the network, the connection or another user's installations; after GRD tests reveal non-conformity, the URD makes the necessary changes at its own cost within two months of the formal notice.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The GRD may carry out tests, or have the URD carry them out, when it suspects non-conformity with the regulation or the R.T. GAZ, or when it considers that a connection or an installation may harm the safety, reliability or efficiency of the network or harm another party. It first notifies the parties concerned and consults the URD on the tests, the procedure and the planning; without agreement the GRD decides, under its reasonable and non-discriminatory rules.","evidenceIds":["e3","e7"]},{"text":"A request of the URD for tests on its own installations gives reasons and states the technical data, the nature of the tests, the procedure, the planning and the installations.","evidenceIds":["e9"]}],"exceptions":[{"text":"Prior notice and consultation for tests by or for the GRD do not apply in an emergency.","evidenceIds":["e7"]}],"timing":[{"text":"The GRD sends a test report to the parties concerned within one month of tests done by or on its order (unless the data are confidential).","evidenceIds":["e4"]},{"text":"Remedial changes: within two months of the GRD's formal notice; otherwise the GRD may carry them out in the URD's name and at its cost.","evidenceIds":["e5"]}],"quantities":[{"text":"The URD bears the cost of the tests that revealed the infringement and of the re-tests verifying the changes; in other cases the party that requested the tests bears their cost.","evidenceIds":["e6","e8"]}],"limitations":["Package rq-6a4f751081ee5e1dd1d68005fa02f5bf (passages p-f9da01f4…, p-c61f0894…, p-f0b2de0e…). Source: the model connection regulation for gas distribution connections with a capacity of 250 m³(n)/h or more ('Règlement de raccordement Gaz Ind'), document as approved by the CWaPE management committee on 26 March 2015 (archived PDF, SHA-256 4a7b8d7d…). It is a network operator's conditions under the connection contract, not law; The CWaPE register page as archived (cwape-regulations-and-contracts-register, see lk-d61a6a00-e43f-49c9-b43c-213782f37536) lists this 2015 regulation as the latest approved version for all distribution operators; ORES (4 September 2025) and RESA (25 November 2021) also have approved connection contracts for 250 m³(n)/h or more, which were not read.","Applies only to network users (URD) whose connection capacity is 250 m³(n)/h or more, i.e. large industrial connections, as defined in section I; smaller connections fall under a different operator regulation (for ORES below 250 m³(n)/h see ores-gas-connection-regulation-2014). The R.T. GAZ (Walloon government decree of 12 July 2007) prevails in case of conflict; it is archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text; whether it includes all later amendments was not verified) and was read for the follow-up of 10 December 2026: art. 19, § 3 requires the GRD's prior written approval only for tests on URD installations that functionally form part of the distribution network (art. 18), and art. 100 sets its own regime for non-conforming installations that cause damage or nuisance (a deadline set by the GRD, a registered formal notice, interruption after ten working days, subject to other agreements); how these relate to IV.j was not settled.","The two-month period starts from the formal notice ('met en demeure'); how the notice is given (registered letter or otherwise) is not stated here. A comparable two-month adaptation rule with a 14-working-day shutdown after registered notice is in IV.c (passage p-30c3cd3d…, batch P1-104) and was read only as context.","The technical requirements of the R.T. GAZ beyond the articles named above, the NBN standards and the Synergrid prescriptions named in section III.c.1 were not read.","For an installer working on such a site, Flie could record the GRD's notice date and a due date two months later as the customer's deadline; it must not mark the installation as conforming.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist.","Start: section II says that the regulation applies from the day it is published on the website of the GRD or the CWaPE. That day is not archived; 26 March 2015 is only the approval date."]}
```

## lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5

- inputSha256: `a45e1142d0e9b399c53a046266d632b896a0c7dbc136cfdcb95b2ee920e9f411`
- dependencyDigests: `{}`
- passages: pipelines-works-royal-decree-1988/p-42fe6b048470d71868897e48 (context), pipelines-works-royal-decree-1988/p-37fd8d60cfa27614b9b7c4be (cited), pipelines-works-royal-decree-1988/p-7cd03c10ae62bc1d5673e42f (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context), pipelines-works-royal-decree-1988/p-e2cbbd99ccae0ae2383355a6 (context), pipelines-works-royal-decree-1988/p-d005a8d707b3a97f83022a68 (cited), pipelines-works-royal-decree-1988/p-c5b3530fa4aa01619f09f5fb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5","kind":"obligation","title":"Royal decree of 21 September 1988 on works near transport pipelines, art. 6/3, § 2 (chapter III, manual small planned works, from 1 July 2019): manual small planned works may start in a protected zone once the client has notified the transporters electronically through the central point at least three working days in advance (no answer required) and the contractor has confirmed the start by telephone at least three working days in advance; where manual work is impossible the top layer may be removed mechanically to at most 25 cm under the transporter's prior rules; if the hard top layer is thicker, the transporter is told at once and mechanical work in the zone stops until permission, the transporter staking out the pipeline jointly with the contractor within two working days and recording it in a document kept on site","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Kleine geplande werken die manueel worden uitgevoerd mogen in een beschermde zone worden aangevat, mits de bouwheer de betrokken vervoerders middels elektronische kennisgeving via het centraal meldpunt hiervan in kennis stelt. Deze kennisgeving gebeurt minstens drie werkdagen voorafgaand aan de aanvang van de werken. De betrokken vervoerders zijn niet verplicht te antwoorden op de kennisgeving."},{"id":"e2","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De aannemer zal minstens drie werkdagen voorafgaand aan de aanvang van de werken telefonisch de start van de werken bevestigen aan de betrokken vervoerders. Tijdens deze telefonische melding kan de vervoerder aangeven aanwezig te willen zijn bij de aanvang van de werken."},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Als manueel werken niet mogelijk is, is het toegelaten om, volgens de voorschriften van de vervoerder die voorafgaand werden meegedeeld, de bovenste toplaag over een maximale dikte van 25 cm met mechanische middelen te verwijderen."},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Als bij de uitvoering van de werken blijkt dat de bovenste harde toplaag dikker is dan 25 cm, dan zal (zullen) de betrokken vervoerder(s) onmiddellijk telefonisch worden ingelicht"},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"De werken met gebruik van mechanische middelen worden in de beschermde zone stopgezet totdat een van de vervoerder(s) zijn/hun toestemming tot verderzetting heeft/hebben gegeven en eventueel bijkomende maatregelen heeft/hebben opgelegd om veilig verder te werken."},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"ten laatste twee werkdagen na de melding van stopzetting van de werken"},{"id":"e7","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Dit wordt ter plaatse tegensprekelijk opgetekend tussen de vervoerder en de aannemer. Dit document is te allen tijde raadpleegbaar op de plaats van de uitvoering van de werken."},{"id":"e8","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Tevens is het gebruik van mechanische middelen toegelaten zodra de vervoerder via telefoon, e-mail of fax meedeelt dat"},{"id":"e9","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"het manueel werken: het werken zonder hulpmiddelen die aangedreven zijn door een externe energiebron. Het werken met een zuigwagen met een zachte kop wordt gelijkgesteld met manueel werken;"},{"id":"e10","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde."},{"id":"e11","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"Tijdens deze telefonische melding kan de vervoerder aangeven aanwezig te willen zijn bij de aanvang van de werken."},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"uitgezonderd voor de toepassing van hoofdstuk III waar de beschermde zone 15 meter aan weerszijden van de vervoerinstallaties bedraagt, of kleinere breedte zoals overeengekomen tussen de vervoerder en de uitbater van ondergrondse bouwwerken van openbaar nut;"},{"id":"e13","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"de kleine geplande werken: de werken zoals die van aansluiting, onderhoud, controle, bescherming en opzoeking, waarvoor enkel uitgravingen van geringe omvang nodig zijn. Het diepwoelen, diepploegen en het ruimen van grachten zijn eveneens kleine geplande werken;"},{"id":"e14","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-37fd8d60cfa27614b9b7c4be","quote":"(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e15","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-d005a8d707b3a97f83022a68","quote":"(1)<KB 2019-04-22/17, art. 5, 004; Inwerkingtreding : 01-07-2019>"},{"id":"e16","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"(1)<KB 2019-04-22/17, art. 1, 004; Inwerkingtreding : 01-07-2019>"}],"actor":{"text":"The client (a transporter or recognised utility operator) for the electronic notice; the contractor for the telephone confirmation; the transporter or utility operator wishing to work, or the contractor, for reporting a thicker hard top layer; the transporter for staking out. The text does not name who must stop the mechanical work.","evidenceIds":["e1","e2","e10","e4","e5","e6"]},"action":{"text":"Client: notifies the transporters electronically through the central point before manual small planned works in a protected zone. Contractor: confirms the start by telephone; removes the top layer mechanically only where manual work is impossible, to at most 25 cm and following the transporter's prior rules. If the hard top layer proves thicker, the transporters are telephoned at once by the transporter or utility operator wishing to work or by the contractor, and mechanical work in the zone stops until a transporter permits continuation and sets any extra measures; transporter and contractor record the staking-out jointly on site.","evidenceIds":["e1","e2","e3","e4","e5","e7"]},"conditions":[{"text":"Manual work means working without tools powered by an external energy source; a vacuum excavator with a soft head counts as manual work.","evidenceIds":["e9"]},{"text":"Chapter III applies only where the client is a transporter or a recognised operator of underground public utility works.","evidenceIds":["e10"]},{"text":"During the telephone confirmation the transporter may say that it wants to be present at the start.","evidenceIds":["e11"]},{"text":"Under chapter III the protected zone is 15 m on either side of the installation, or a smaller width agreed between the transporter and the operator of the underground public-utility works (art. 1, 6°).","evidenceIds":["e12"]},{"text":"Small planned works are works such as connection, maintenance, inspection, protection and investigation that need only small excavations; deep subsoiling, deep ploughing and ditch clearing also count (art. 1, 9°).","evidenceIds":["e13"]}],"exceptions":[{"text":"Mechanical means are also allowed as soon as the transporter states by telephone, e-mail or fax that the works may be done mechanically.","evidenceIds":["e8"]},{"text":"The transporters need not answer the notification.","evidenceIds":["e1"]}],"timing":[{"text":"Electronic notice and telephone confirmation at least three working days before the start; after a stop is reported, the transporter stakes out the pipe jointly with the contractor by appointment at the latest two working days later.","evidenceIds":["e1","e2","e6"]}],"quantities":[{"text":"Mechanical removal of the top layer to a maximum thickness of 25 cm; three working days; two working days.","evidenceIds":["e1","e3","e4","e6"]}],"limitations":["Source: royal decree of 21 September 1988 on the rules and the consultation and information duties for works near installations for the transport of gaseous and other products by pipeline (Belgian Official Gazette 8 October 1988, numac 1988011271, in force 1 December 1988), Justel consolidation with text updates to 9 May 2019, as archived by the project (SHA-256 5f0c06c7…f1f8a3), plain text without version IDs or dates. Per the Justel notes the cited articles have their present wording from the royal decree of 22 April 2019 (in force 1 July 2019). Later amendments, the authentic Gazette text and the French and German texts were not verified.","The decree concerns transport installations held under a transport permit under the Act of 12 April 1965 (the transporter, vervoerder, is the holder of a transport permit, art. 1, 5°); it is not a general rule for all underground cables and pipes. Regional plan-request systems (for example the Flemish KLIP decree) are separate instruments and are not read here; the identity of the designated central point application (art. 1, 8°) is not in the text.","The text says the transporter \"zal\" stake out the pipe within two working days; it does not state the consequence if it does not. Whether the 25 cm limit is measured from the surface or refers only to a hard top layer (asphalt, concrete) is not defined beyond the wording \"bovenste (harde) toplaag\".","LR5 improvement 2026-12-26: the persons who may report a thicker top layer, the optional presence of the transporter and the joint record (the text does not ask for a signature) stated.","The first paragraph of art. 6/3 § 1 says that §§ 1 and 2 apply to small planned works other than manual works, while § 2 opens with small planned works done by hand. This record follows the opening words of § 2; the French text was not compared.","LR5 improvement 2026-12-26: the width of the protected zone under chapter III added.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e14","e15","e16"],"note":"Start of the present wording of Arts. 6 and 6/3 of the Royal Decree of 21 September 1988, as replaced or inserted by the Royal Decree of 22 April 2019 (Justel markers). The definitions in Art. 1 have the same start. Art. 6/3 is new since that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-965c3bc8-6927-4300-a8a6-944ea125e4b8

- inputSha256: `1b590805bb4d7044d2834ce4960566d6a0265b9d0a063480c8ca84fb885d0b68`
- dependencyDigests: `{}`
- passages: public-road-code-royal-decree-2024/p-0ea0792f6046419d413c6e50 (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (cited), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context), road-code-1975/p-282cd535dbd166da3c017ec1 (context), road-code-1975/p-56dbe99cd3e8b3551561e534 (cited), road-code-1975/p-0fb349f0db0c781d3bddd0f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-965c3bc8-6927-4300-a8a6-944ea125e4b8","kind":"exception","title":"Code of the public road (royal decree of 3 June 2024, in force 1 June 2027), art. 85, § 2: vehicles used for school transport and taxis may use bus lanes until 1 June 2030, even if the sign does not say so","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e15","sourceId":"public-road-code-royal-decree-2024","passageId":"p-bfbcceeb26912ed24f025c9f","quote":"De voertuigen die gebruikt worden voor het schoolvervoer en de taxi's mogen gebruik maken van de busbanen tot 1 juni 2030, ook wanneer dit niet is vermeld op het bord dat de busbaan aanduidt."},{"id":"e16","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e17","sourceId":"road-code-1975","passageId":"p-56dbe99cd3e8b3551561e534","quote":"85.33. De voertuigen die gebruikt worden voor het schoolvervoer en de taxi's mogen gebruik maken van de busstroken tot [4 31 mei 2027]4"}],"actor":{"text":"Drivers of vehicles used for school transport and of taxis.","evidenceIds":["e15"]},"action":{"text":"May use bus lanes even where the sign does not mention them.","evidenceIds":["e15"]},"timing":[{"text":"From 1 June 2027 until 1 June 2030. Before that, art. 85.33 of the 1975 Road Code gives school transport vehicles and taxis a similar permission until 31 May 2027.","evidenceIds":["e15","e16","e17"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (`road-code-1975`, Justel text updated to 16 October 2026); of it only art. 71 (signs F17 and F18), art. 72 (markings 72.5 and 72.6) and the transitional art. 85 were read for this proposition. Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","Amending text: royal decree of 30 June 2026 amending the royal decree of 3 June 2024 on the Code of the public road and annexes (Belgian Official Gazette 15 July 2026, numac 2026004490, in force 16 July 2026 by its art. 62; erratum published 27 July 2026), Justel page archived by the project (SHA-256 e192f24d…4138cf). Its \"Verslag aan de Koning\" is an explanatory report to the King, not normative text; statements quoted from it are the minister's explanation only.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","The regional codes and their own commencement and repeal dates were not re-read for this proposition; the header of the 1975 copy still marks the regulation repealed for Wallonia and Brussels from 1 September 2026, which the legal-sources register records as stale (the Walloon and Brussels codes moved to 1 June 2027). Art. 8, § 2: Council of State judgment 266.069 of 18 March 2026 (`council-of-state-judgment-266069-2026-03-18`, read on 10 December 2026) annuls it in full on the Flemish Region's action, for failure to consult the legislation section on the version adopted, and orders publication by extract; the archived Justel copy of the Code (text to 31 August 2026) still prints art. 8, § 2 without an annulment note, so that printed text must not be relied on. The report to the King on the 2026 decree says the paragraph must be rewritten before 1 June 2027; no rewriting decree is archived and none was verified. Flie uses no minimum driving age, so this changes no Flie behaviour and is not an open question.","In the 1975 copy the images of F17, F18 and the 72.5 and 72.6 markings are not included (\"Model niet opgenomen\", \"Beeld niet opgenomen\"); their meaning is read from the captions and headings only. Art. 85.33 of the 1975 regulation lets school transport vehicles and taxis use bus lanes until 31 May 2027 even without the sign or word of art. 72.5 (date set by art. 61 of the royal decree of 30 June 2026); it was read as context and is not a claim here.","Works vehicles are not named in this rule.","Split on 26 December 2026 from lk-eeaa3b14-b5fd-4678-958d-f94d028210d4; this record states only the use of bus lanes by school transport and taxis.","LR7 improvement 2026-12-26: start date and end date added, and the period before 1 June 2027 stated.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-eeaa3b14-b5fd-4678-958d-f94d028210d4","evidenceIds":["e15"],"note":"Atomic successor: the use of bus lanes by school transport and taxis."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e16"],"note":"Future rule, not yet in force: art. 86 of the royal decree of 3 June 2024 (Code of the public road), as changed by art. 58 of the royal decree of 30 June 2026, lets art. 85 start on 1 June 2027. A further postponement after 31 August 2026 was not checked."},"applicationUntil":{"status":"KNOWN","value":"2030-06-01","evidenceIds":["e15"],"note":"Exclusive: \"tot 1 juni 2030\" is read as up to and including 31 May 2030. The text does not say whether 1 June 2030 itself is included."},"verifiedOn":"2026-12-26"}}
```

## lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa

- inputSha256: `18c6c7532202728473dea8a982d1879e4dae2c5c4c0cde11cc8af8b9adfb4d6c`
- dependencyDigests: `{"lk-3815d626-9f17-492c-8b30-f806dd52f618": "f79c2c23e886af0ab51805fbffbbac62a1a459c6bd81d0d556daaca0dfe4c357"}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-44b80f13faea945b7dd48227 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a718193bf9291b4549621cc6 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-5de30bf068699ea96e66a910 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-42ee725443127d536fc8cda7 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-d5d4db045e2f51231c3d332d (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b27e7678ad765cd40414439f (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-38fe775b0cd9732b29a3125f (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a3bff387588df5961ecfb7b0 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-966b31c11fef46ab03b7c58d (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-2f3187a5fd66c3e8481d8a15 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-63b97ce200a8237d7528ffbd (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b8749ff0e5f6ca8552a7fcab (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-48fb8cfa8e0765de102314be (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a9cfef29e3913ae28d84e8d2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa","kind":"threshold","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 14: gas pipes of the distribution network, both distribution pipes and service pipes, are laid at a burial depth of at least 60 cm at construction (measured from the top of the pipe including coating, or of the casing, to the planned surface level), at least 80 cm for medium-pressure category C pipes, and at least 1.2 m below the rail foot at railway crossings and below the lowest theoretical and practical bed profile at watercourse crossings, over the full length of the crossing","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-a718193bf9291b4549621cc6","quote":"De ingravingsdiepte van leidingen is minstens 60 centimeter op het ogenblik van de aanleg. Die diepte wordt gemeten tussen de bovenste beschrijvende van de buis, inclusief bekleding, en het oppervlakteniveau Dat is voorzien bij de aanleg."},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-a718193bf9291b4549621cc6","quote":"In afwijking van het eerste lid bedraagt de ingravingsdiepte van de middendrukleiding, categorie C, minstens 80 centimeter."},{"id":"e3","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-a718193bf9291b4549621cc6","quote":"Als de leiding zich in een mantelbuis bevindt, wordt de ingravingsdiepte bepaald ten opzichte van de bovenste raaklijn van die mantelbuis."},{"id":"e4","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-a718193bf9291b4549621cc6","quote":"bij het kruisen van een spoorbaan: 1,2 meter onder de railvoet;"},{"id":"e5","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-a718193bf9291b4549621cc6","quote":"bij het kruisen van geklasseerde, niet-geklasseerde of bevaarbare waterlopen: 1,2 meter onder de laagste positie van het theoretisch en praktisch profiel van de waterloopbedding."},{"id":"e6","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-a718193bf9291b4549621cc6","quote":"De minimale ingravingsdiepte wordt nageleefd over de volledige lengte van de kruising op het ogenblik van de aanleg."},{"id":"e7","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-d5d4db045e2f51231c3d332d","quote":"Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75,"},{"id":"e8","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-a3bff387588df5961ecfb7b0","quote":"zijn de artikelen 14 tot en met 16, 18 en 27 tot en met 36 van toepassing op bestaande distributie-installaties die zijn ontworpen voor de inwerkingtreding van dit besluit maar waarvan de aanlegwerkzaamheden aanvatten of doorlopen na de inwerkingtreding."},{"id":"e9","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-5de30bf068699ea96e66a910","quote":"Art. 15. Afwijkingen op de minimale ingravingsdiepte, vermeld in artikel 14, zijn mogelijk in de volgende gevallen:"},{"id":"e10","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-5de30bf068699ea96e66a910","quote":"bij de aanwezigheid van hulpstukken op leidingen;"},{"id":"e11","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-5de30bf068699ea96e66a910","quote":"bij technische of economische bezwaren of moeilijkheden ter plaatse, waarbij de kosten van het naleven van de minimale ingravingsdiepte worden afgewogen tegen de gevolgen van het niet naleven van deze ingravingsdiepte."},{"id":"e12","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-5de30bf068699ea96e66a910","quote":"als de muurdoorvoer niet gerealiseerd wordt op de minimale ingravingsdiepte, vermeld in artikel 14."},{"id":"e13","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-42ee725443127d536fc8cda7","quote":"De herstellingen, de aanpassingen die geen uitbreidingen of geen volledige verplaatsingen over een lengte van meer dan 100 meter zijn en de vervangingen die vergelijkbaar zijn met herstellingen van de bestaande distributie-installaties mogen worden uitgevoerd hetzij in overeenstemming met dit besluit, hetzij in overeenstemming met de reglementaire voorschriften die van kracht waren op het ogenblik van de aanleg van die installaties."},{"id":"e14","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b18340795e56ad625a163684","quote":"23° middendrukleiding, categorie C: leiding waarvan de maximale bedrijfsdruk meer dan vijf bar bedraagt zonder zestien bar te overschrijden;"},{"id":"e15","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-5de30bf068699ea96e66a910","quote":"Als de minimale ingravingsdiepte niet gerespecteerd kan worden in het geval vermeld in het eerste lid, 2°, worden de bijkomende maatregelen genomen zoals beschreven in de bijzondere technische bepalingen."},{"id":"e16","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-5de30bf068699ea96e66a910","quote":"In het geval, vermeld in het eerste lid, 3°, wordt de dienstleiding zo dicht mogelijk bij de muurdoorvoer terug naar de ingravingsdiepte, vermeld in artikel 14, gebracht."},{"id":"e17","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b18340795e56ad625a163684","quote":"20° leiding: het deel van een distributie-installatie dat bestemd is voor de distributie van aardgas, met inbegrip van zowel de distributieleiding als de dienstleiding;"},{"id":"e18","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"9° dienstleiding: de leiding die de verbinding vormt tussen de distributieleiding, vanaf het aansluitingspunt, en de meter;"},{"id":"e19","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"6° binneninstallatie: de leiding met toebehoren na de meter;"},{"id":"e20","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-a9cfef29e3913ae28d84e8d2","quote":"Dienstleidingen kunnen:\n1° geheel of gedeeltelijk ondergronds zijn;\n2° ingegraven, of niet-ingegraven maar onder het maaiveld, zijn;\n3° bovengronds zijn."},{"id":"e21","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"}],"actor":{"text":"Whoever lays distribution pipes or service pipes for the network operator (the article names no actor).","evidenceIds":["e1","e17"]},"action":{"text":"Lays pipes at no less than the minimum burial depth at the time of construction.","evidenceIds":["e1","e6"]},"conditions":[{"text":"Art. 14 is not among the articles that art. 3, third paragraph, applies to existing installations; it applies to installations in the scope of art. 3 and, under art. 78, to installations designed before entry into force whose construction starts or continues afterwards.","evidenceIds":["e7","e8"]},{"text":"The decree covers new installations, and extensions and complete relocations over more than 100 m. Repairs, smaller adaptations and repair-like replacements may follow either this decree or the rules in force when the installation was laid (art. 3).","evidenceIds":["e13"]},{"text":"A pipe (leiding) is any part of a distribution installation meant for the distribution of natural gas, both the distribution pipe and the service pipe (art. 2, 20°). The service pipe connects the distribution pipe to the meter (art. 2, 9°). The indoor installation after the meter is not covered.","evidenceIds":["e17","e18","e19"]},{"text":"A burial depth concerns buried pipes. A service pipe may also run above ground, or below ground level without being buried (art. 12).","evidenceIds":["e20"]}],"exceptions":[{"text":"Art. 15 allows deviations from the minimum burial depth where there are fittings on pipes, where there are technical or economic objections or difficulties on site (weighing the cost of compliance against the consequences of non-compliance), and where the wall entry is not made at the minimum depth. In the technical or economic case the additional measures of the special technical provisions are taken. In the wall-entry case the service pipe is brought back to the art. 14 depth as close to the wall entry as possible.","evidenceIds":["e9","e10","e11","e12","e15","e16"]}],"quantities":[{"text":"At least 60 cm, measured from the top of the pipe including coating (or of the casing) to the planned surface level; at least 80 cm for medium-pressure category C.","evidenceIds":["e1","e2","e3"]},{"text":"At least 1.2 m below the rail foot at railway crossings and below the lowest bed profile at watercourse crossings, over the full crossing length.","evidenceIds":["e4","e5","e6"]},{"text":"Medium-pressure category C: maximum operating pressure above 5 bar and not above 16 bar (art. 2, 23°).","evidenceIds":["e14"]}],"limitations":["Archived Justel text of the Flemish government decree of 29 May 2026 (Gazette 16 July 2026, in force 26 July 2026 per the Justel header; SHA-256 c9692fa8…). The passages carry no version dates; whether the text was amended after it was archived, and whether it is in force unchanged on 9 December 2026, was not verified.","For third parties, art. 56 (outside the batch, read as context) requires checking before completing works that the cover matches the original laying depth.","Added on second reading (10 December 2026): the deviations of art. 15. In the technical or economic case additional measures from the special technical provisions (not saved) apply, and in the wall-entry case the service pipe returns to the art. 14 depth as close to the wall entry as possible.","The rule on existing installations is art. 3, third paragraph (art. 78 cites it so); the index labels that passage \"Art. 7\" only because its sentence begins with \"Artikel 7 tot en met 10\".","LR5 improvement 2026-12-26: the scope of art. 3 added.","LR5 improvement 2026-12-26: the conditions attached to the deviations of art. 15 quoted.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3815d626-9f17-492c-8b30-f806dd52f618","evidenceIds":["e13"],"note":"Art. 3 sets the scope of the decree."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-26","evidenceIds":["e21"],"note":"Entry into force that Justel shows for the Flemish Government Decree of 29 May 2026 on the safety of natural-gas distribution; the decree has no start clause of its own. Arts. 2, 3, 12, 14, 15 and 78 are original text. Art. 78 applies Arts. 14 and 15 also to installations designed earlier whose construction starts or continues after that day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27

- inputSha256: `8425912b285d19f6b74e4f8052b799442cd7ab5bfd3a3e6d471a36f02e3b6a7f`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-b18c6179fe6bcc6cecd89fe6 (context), eu-ai-act-regulation-2024-1689/p-4503db820b44041184bcc409 (cited), eu-ai-act-regulation-2024-1689/p-6f317df9ab9c2a829dd3bb3f (context), eu-ai-act-regulation-2024-1689/p-7a4221d1523b449dd173904c (context), eu-ai-act-regulation-2024-1689/p-4610159d3ebe1733394d90a7 (cited), eu-ai-act-regulation-2024-1689/p-d1598328f41fd4dd23bbbe33 (cited), eu-ai-act-regulation-2024-1689/p-74dfb16b1b6b7e85b818af70 (context), eu-ai-act-regulation-2024-1689/p-f9586dd430c274c30d44e9b3 (cited), eu-ai-act-regulation-2024-1689/p-f0bf8f68d9a2de96645ee720 (context), eu-ai-act-regulation-2024-1689/p-aec36169b0562a76aa9daf1f (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27","kind":"obligation","title":"AI Act Article 49(1) with Annex VIII, section A, future rule (Article 6 applies to Annex III systems from 2 December 2027): the provider of an Annex III high-risk AI system registers it with the listed information and keeps that information up to date","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4503db820b44041184bcc409","quote":"Voor wat betreft AI-systemen met een hoog risico die moeten worden geregistreerd in overeenstemming met artikel 49, lid 1, wordt de volgende informatie verstrekt en daarna actueel gehouden:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4503db820b44041184bcc409","quote":"de handelsnaam van het AI-systeem, evenals eventuele aanvullende ondubbelzinnige verwijzingen waarmee het AI-systeem kan worden geïdentificeerd en getraceerd;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4503db820b44041184bcc409","quote":"een beschrijving van het beoogde doel van het AI-systeem en van de componenten en functies die door dit AI-systeem worden ondersteund;"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4610159d3ebe1733394d90a7","quote":"Alvorens een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van de in punt 2 van bijlage III vermelde AI-systemen met een hoog risico, in de handel te brengen of in gebruik te stellen, registreert de aanbieder of in voorkomend geval de gemachtigde zichzelf en zijn systeem in de in artikel 71 bedoelde EU-databank."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-f9586dd430c274c30d44e9b3","quote":"De in afdelingen A en B van bijlage VIII vermelde gegevens worden in de EU-databank ingevoerd door de aanbieder of, in voorkomend geval, de gemachtigde."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4503db820b44041184bcc409","quote":"de naam, het adres en de contactgegevens van de aanbieder;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4610159d3ebe1733394d90a7","quote":"Voor AI-systemen met een hoog risico als bedoeld in de punten 1, 6 en 7 van bijlage III, op het gebied van rechtshandhaving, migratie, asiel en grenstoezichtsbeheer, vindt de in de leden 1, 2 en 3 van dit artikel bedoelde registratie plaats in een beveiligd niet-openbaar gedeelte van de in artikel 71 bedoelde EU-databank en bevat deze alleen de volgende informatie, voor zover van toepassing, als bedoeld in:"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4610159d3ebe1733394d90a7","quote":"afdeling A, punten 1 tot en met 10, van bijlage VIII, met uitzondering van punten 6, 8 en 9;"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d1598328f41fd4dd23bbbe33","quote":"AI-systemen met een hoog risico als bedoeld in punt 2 van bijlage III worden op nationaal niveau geregistreerd."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."}],"actor":{"text":"Provider of a high-risk AI system listed in Annex III, or its authorised representative where applicable. A company that only uses the system (deployer) is not bound by this rule.","evidenceIds":["e4","e5"]},"action":{"text":"Enter the information of Annex VIII, section A, in the EU database and keep it up to date, including the name, address and contact details of the provider, the trade name and other references that identify the system, its intended purpose, and the components and functions it supports.","evidenceIds":["e1","e2","e3","e5","e6"]},"conditions":[{"text":"The system is high-risk because it is listed in Annex III. Article 49(1) does not cover systems that are high-risk only through Annex I.","evidenceIds":["e4"]}],"exceptions":[{"text":"Annex III, point 2: these systems are not registered in the EU database under Article 49(1) but at national level (Article 49(5)).","evidenceIds":["e4","e9"]},{"text":"Law enforcement, migration, asylum and border control (Annex III, points 1, 6 and 7): registration in a secure, non-public part of the database, with only points 1 to 10 of section A, without points 6, 8 and 9, as far as applicable.","evidenceIds":["e7","e8"]},{"text":"Existing systems (Article 111(2)): where a high-risk system was placed on the market or put into service before the application date for Chapter III given in Article 113, the Regulation applies to its operators only if the design of the system is significantly changed from that date. Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030. The components of large-scale EU IT systems in Article 111(1) have their own final date.","evidenceIds":["e13"]}],"timing":[{"text":"Not yet applicable to Annex III systems on 26 December 2026: Article 6 applies to them from 2 December 2027 (Article 113, third paragraph, point (c)).","evidenceIds":["e11","e12"]},{"text":"Register before the system is placed on the market or put into service.","evidenceIds":["e4"]}],"limitations":["The list of information is not complete here; read all of Annex VIII, section A.","UNKNOWN: Article 49 itself is in Chapter III, Section 5, for which Article 113 sets no separate date, so the general date of 2 August 2026 covers it. The archived text does not say whether it has any effect before Article 6 applies to Annex III systems on 2 December 2027; no conclusion is drawn here.","UNKNOWN: Article 111(2) refers to one application date for Chapter III, but Article 113 gives that chapter more than one. The archived text does not say in words which date counts for which system.","The registration duty itself is in lk-7f7242d5-01bc-45fb-994e-988bf2f2c450. Whether a given software product is a high-risk AI system (Article 6) is not decided here.","LR5 improvement 2026-12-26: who is bound, the exceptions and the start added.","Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744. The authentic Official Journal acts and later amendments were not read. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-02","evidenceIds":["e10","e11","e12"],"note":"Future rule. Latest start among the parts the rule needs: Article 49(1) concerns Annex III high-risk systems, and Article 6 applies to Annex III systems only from 2 December 2027 (Article 113, third paragraph, point (c), as changed by Regulation (EU) 2026/1744). Article 49 itself is in Chapter III, Section 5, which falls under the general application date of 2 August 2026; whether it already has effect before 2 December 2027 is not settled in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc

- inputSha256: `89b1c7370461d0f3d2576ebb25c1e241e4fb747eee8f08ba70befda810e196e0`
- dependencyDigests: `{}`
- passages: road-code-1975/p-76921fa150d6ff9b677e8c76 (context), road-code-1975/p-e203cc77dc0cc85c61220747 (cited), road-code-1975/p-5090a281831716f6e5039a0b (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (context), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context), public-road-code-royal-decree-2024/p-0bc5da49260e3fb9c2ad53b3 (context), public-road-code-royal-decree-2024/p-0ea0792f6046419d413c6e50 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-50ca62741d7cd66cc20924e6 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context), brussels-public-road-code-2024/p-e2dc7a2077e5e43de5862971 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (cited), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context), walloon-public-road-code-decree-2025/p-0e1c200f6dd327a0da95f99c (context), walloon-public-road-code-decree-2025/p-c614d0e36d71bf36aad2cc34 (cited), walloon-public-road-code-decree-2025/p-12a6be73b4a69e73b9a7dfdc (cited), walloon-public-road-code-decree-2025/p-ff59d7dfd403c46d0d01fe0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc","kind":"prohibition","title":"1975 Road Code art. 32.1 and 32.2 (until 31 May 2027): orange-yellow flashing lights may only be used while the vehicle is actually used for the task for which it may carry them, or when its presence on the road hinders or endangers traffic; search lights and work projectors only when absolutely necessary and never hindering other drivers","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e12","sourceId":"road-code-1975","passageId":"p-e203cc77dc0cc85c61220747","quote":"De oranjegele knipperlichten mogen slechts gebruikt worden gedurende de tijd dat de voertuigen werkelijk gebruikt worden voor de taken om dewelke zij hiermede mogen uitgerust zijn, overeenkomstig het technisch reglement van de auto's, of wanneer hun aanwezigheid op de openbare weg een hinder of gevaar voor het verkeer vormt."},{"id":"e14","sourceId":"road-code-1975","passageId":"p-e203cc77dc0cc85c61220747","quote":"32.1. Zoeklichten en tijdens het werk te gebruiken projectoren, mogen slechts branden wanneer het volstrekt noodzakelijk is.\nDeze lichten, evenals de achteruitrijlichten, mogen in geen geval de andere bestuurders hinderen."},{"id":"e15","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e16","sourceId":"road-code-1975","passageId":"p-e203cc77dc0cc85c61220747","quote":"Deze lichten, evenals de achteruitrijlichten, mogen in geen geval de andere bestuurders hinderen."},{"id":"e17","sourceId":"road-code-1975","passageId":"p-e203cc77dc0cc85c61220747","quote":"De oranjegele knipperlichten van de takelwagens moeten op de plaats van het depanneren en gedurende het wegslepen gebruikt worden."},{"id":"e18","sourceId":"road-code-1975","passageId":"p-e203cc77dc0cc85c61220747","quote":"(De bestuurders van landbouwtractoren moeten één of twee oranjegele knipperlichten gebruiken"},{"id":"e19","sourceId":"public-road-code-royal-decree-2024","passageId":"p-0ea0792f6046419d413c6e50","quote":"Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e20","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b5f39022c3539bebdd0f242a","quote":"Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e21","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e22","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."},{"id":"e23","sourceId":"brussels-public-road-code-2024","passageId":"p-f368821688ec54215b77d170","quote":"Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven."},{"id":"e24","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1,"},{"id":"e25","sourceId":"walloon-public-road-code-decree-2025","passageId":"p-c614d0e36d71bf36aad2cc34","quote":"Art. 29. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, wordt opgeheven."},{"id":"e26","sourceId":"walloon-public-road-code-decree-2025","passageId":"p-12a6be73b4a69e73b9a7dfdc","quote":"Art. 30.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e27","sourceId":"road-code-1975","passageId":"p-e203cc77dc0cc85c61220747","quote":"Buiten die omstandigheden mogen zij niet branden."},{"id":"e28","sourceId":"road-code-1975","passageId":"p-e203cc77dc0cc85c61220747","quote":"(3)<KB 2023-03-12/01, art. 9, 102; Inwerkingtreding : 01-04-2023>"}],"actor":{"text":"Drivers and users of vehicles with these lights.","evidenceIds":["e12","e14"]},"action":{"text":"Use the flashing lights only in one of the two cases; use search lights and work projectors only when absolutely necessary and never so that they hinder other drivers.","evidenceIds":["e12","e14","e16"]},"conditions":[{"text":"Separate rules make the lights compulsory for tow trucks, tractors and some other vehicles (art. 32.2 and 32.3); they are not restated here. Tow trucks must use them at the place of the breakdown and while towing, and may not use them outside the circumstances that the article gives.","evidenceIds":["e17","e18","e27"]}],"timing":[{"text":"Until the federal Code of the public road replaces the 1975 regulation on 1 June 2027.","evidenceIds":["e19","e15","e20","e21","e22","e23","e24","e25","e26"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (archived as `road-code-1975`, Justel text updated to 16 October 2026). Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","Art. 28 of the technical regulation of cars (`vehicle-technical-royal-decree-1968`, Justel consolidation without version dates, read on 10 December 2026) appears in the copy in a general version and in Walloon, Brussels and Flemish versions; the quoted sentences are taken from the general version and the list of vehicles reads the same in the regional versions checked. Whether a contractor's vehicle that serves a site but not the road network or installations on, above or under the roads is covered, and any ministerial authorisation, were not established. Specific duties in art. 32.2 and 32.3 for tow trucks, agricultural vehicles and others are not covered.","Whether a region changed art. 32 of the 1975 regulation was not checked.","Split on 26 December 2026 from lk-274f12b5-3836-4dc7-8246-30740dd9974b; this record states only the rule in force until 31 May 2027.","LR5 improvement 2026-12-26: the ban on hindering other drivers added to the action.","LR5 improvement 2026-12-26: a remark on the new Code removed and the compulsory lights quoted.","LR7 improvement 2026-12-26: start date and end date added, repeal in the three Regions quoted, and the limit for tow trucks stated.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-274f12b5-3836-4dc7-8246-30740dd9974b","evidenceIds":["e12"],"note":"Atomic successor: the rule in force until 31 May 2027."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-01","evidenceIds":["e12","e14","e28"],"note":"Art. 32 of the 1975 Road Code has its present text since 1 April 2023, when the royal decree of 12 March 2023 (art. 9) last changed it, in art. 32.3, to which the record refers. Arts. 32.1 and 32.2, first paragraph, which hold the main rules, show no amendment marker and are older."},"applicationUntil":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e19","e15","e20","e21","e22","e23","e24","e25","e26"],"note":"Exclusive: the last day is 31 May 2027. The 1975 Road Code is repealed on 1 June 2027 at federal level and in the three Regions; the dates were moved to 1 June 2027 in 2026."},"verifiedOn":"2026-12-26"}}
```

## lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1

- inputSha256: `da34f841ae772731dea8637e4217250f4ad92b252b818e267b344ceb6fc3fbb7`
- dependencyDigests: `{}`
- passages: road-code-1975/p-122c5991535953fad7a31d2c (context), road-code-1975/p-174e657f5f5b2d1a65501433 (cited), road-code-1975/p-4dc7a96f52edbd05bd5a09d5 (context), road-works-signalling-ministerial-decree-1999/p-b0ea9bc2c303776ee07b102e (context), road-works-signalling-ministerial-decree-1999/p-186b5b51ba86cadcc7612ea6 (cited), road-works-signalling-ministerial-decree-1999/p-d13cd54c4b59c61c7d59f1c8 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (cited), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context), public-road-code-royal-decree-2024/p-0ea0792f6046419d413c6e50 (cited), public-road-code-royal-decree-2024/p-0bc5da49260e3fb9c2ad53b3 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-50ca62741d7cd66cc20924e6 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context), brussels-public-road-code-2024/p-e2dc7a2077e5e43de5862971 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (cited), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context), walloon-public-road-code-decree-2025/p-0e1c200f6dd327a0da95f99c (context), walloon-public-road-code-decree-2025/p-c614d0e36d71bf36aad2cc34 (cited), walloon-public-road-code-decree-2025/p-12a6be73b4a69e73b9a7dfdc (cited), walloon-public-road-code-decree-2025/p-ff59d7dfd403c46d0d01fe0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1","kind":"definition","title":"1975 Road Code art. 73 (until 31 May 2027): temporary markings that channel traffic at works are orange continuous or broken lines or orange studs, and make the white longitudinal markings at the same place void","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e12","sourceId":"road-code-1975","passageId":"p-174e657f5f5b2d1a65501433","quote":"Voorlopige markeringen om bij werken het verkeer te kanaliseren, worden gevormd door ofwel oranje doorlopende of onderbroken strepen, ofwel door oranje spijkers."},{"id":"e13","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-186b5b51ba86cadcc7612ea6","quote":"kalenderdagen, dan worden overlangse voorlopige markeringen die de rijstroken aanduiden aangebracht."},{"id":"e14","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e15","sourceId":"road-code-1975","passageId":"p-174e657f5f5b2d1a65501433","quote":"73.4. De voorlopige markeringen maken de andere witte overlangse markeringen die op dezelfde plaats zijn aangebracht waardeloos."},{"id":"e16","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e17","sourceId":"public-road-code-royal-decree-2024","passageId":"p-bfbcceeb26912ed24f025c9f","quote":"§ 1. De verkeerstekens bedoeld in het koninklijk besluit van 1 december 1975 betreffende de politie over het wegverkeer en het gebruik van de openbare weg worden tot 1 januari 2045 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit."},{"id":"e18","sourceId":"public-road-code-royal-decree-2024","passageId":"p-0ea0792f6046419d413c6e50","quote":"Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e19","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b5f39022c3539bebdd0f242a","quote":"Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e20","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e21","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."},{"id":"e22","sourceId":"brussels-public-road-code-2024","passageId":"p-f368821688ec54215b77d170","quote":"Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven."},{"id":"e23","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1,"},{"id":"e24","sourceId":"walloon-public-road-code-decree-2025","passageId":"p-c614d0e36d71bf36aad2cc34","quote":"Art. 29. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, wordt opgeheven."},{"id":"e25","sourceId":"walloon-public-road-code-decree-2025","passageId":"p-12a6be73b4a69e73b9a7dfdc","quote":"Art. 30.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e26","sourceId":"road-code-1975","passageId":"p-174e657f5f5b2d1a65501433","quote":"73.1. <KB 1997-07-16/32, art. 13, 010; Inwerkingtreding : 01-10-1997>"}],"actor":{"text":"Whoever signals works on the public road; road users who follow the markings.","evidenceIds":["e12"]},"action":{"text":"Temporary markings to channel traffic at works are orange continuous or broken lines or orange studs; they make the other white longitudinal markings at the same place void.","evidenceIds":["e12","e15"]},"conditions":[{"text":"The ministerial decree of 7 May 1999 (point 2.1.1, 5°) requires temporary lane markings where traffic must be channelled at category 1 works on motorways that strongly hinder traffic and last more than 7 calendar days. It does not repeat this duty for other public roads or for works that hinder traffic little. That decree is repealed for the Walloon Region from 1 March 2021.","evidenceIds":["e13","e14"]}],"timing":[{"text":"Until the federal Code of the public road replaces the 1975 regulation on 1 June 2027.","evidenceIds":["e18","e16","e19","e20","e21","e22","e23","e24","e25"]},{"text":"After 1 June 2027 the road signs of the 1975 regulation are deemed until 1 January 2045 to have the same meaning as the corresponding signs of the Code (art. 85, § 1).","evidenceIds":["e17"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (archived as `road-code-1975`, Justel text updated to 16 October 2026); of it only arts. 2.2, 73.1 to 73.4 and 78 were read for this proposition. Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","Amending text: royal decree of 30 June 2026 amending the royal decree of 3 June 2024 on the Code of the public road and annexes (Belgian Official Gazette 15 July 2026, numac 2026004490, in force 16 July 2026 by its art. 62; erratum published 27 July 2026), Justel page archived by the project (SHA-256 e192f24d…4138cf). Its \"Verslag aan de Koning\" is an explanatory report to the King, not normative text; statements quoted from it are the minister's explanation only.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","PTV 662 is a paid text listed in the texts to buy and was not read; the colour rule for sign foil stays the report's explanation only. The Flemish rules replacing old art. 78 (arts. 52, 55 to 57 of the Flemish traffic regulation of 19 July 2024, Codex version from 1 June 2027) were read on 10 December 2026; Justel lists no implementing decree of that regulation, so no Flemish ministerial decree on how works are signalled is archived, and whether the ministerial decree of 7 May 1999 (`road-works-signalling-ministerial-decree-1999`, based on the 1975 regulation) still applies in Flanders after 1 June 2027 is not in the copies. Art. 55 does not repeat the 1999 rule that the authorisation is kept on the works. The colour moves from orange (1975 regulation, art. 73.1) to yellow (Code, art. 77, § 10) on 1 June 2027; these are successive texts, not a conflict between texts in force at the same time, and Flie shows no marking colour, so no open question is recorded. The Walloon government decree of 16 December 2020 (`walloon-worksite-signalling-decree-2020`, art. 72) repeals the 1999 decree for Wallonia; its own rules on temporary markings and the Brussels rule replacing art. 78 were not read for this proposition.","Split on 26 December 2026 from lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22; this record states only the orange markings until 31 May 2027.","LR5 improvement 2026-12-26: the duty to place markings limited to motorway works that strongly hinder traffic.","That art. 85, § 1 also covers temporary orange markings follows from reading markings as road signs; the text does not name them. Whether new orange markings may still be placed after 1 June 2027 is not stated.","LR5 improvement 2026-12-26: the transitional rule of art. 85, § 1 added.","LR7 improvement 2026-12-26: start date and end date added, and the repeal in the three Regions quoted.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f3397c4e-74f6-4c53-91c5-d8efa76caf22","evidenceIds":["e12"],"note":"Atomic successor: the orange markings until 31 May 2027."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e14","e15","e26"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021. The rule on orange markings is older: art. 73.1 of the 1975 Road Code has its present wording since 1 October 1997 (royal decree of 16 July 1997, art. 13), and art. 73.4 shows no amendment marker."},"applicationUntil":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e18","e16","e19","e20","e21","e22","e23","e24","e25"],"note":"Exclusive: the last day is 31 May 2027. The 1975 Road Code is repealed on 1 June 2027 at federal level and in the three Regions; the dates were moved to 1 June 2027 in 2026."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107

- inputSha256: `850c9648800c9a76e062cdaeea5f6816646a730e62db0d89e0e970fee9bfd075`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-106f9f5a605d16125a55633d (context), eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (cited), eu-clp-regulation-1272-2008/p-899ba0dd3f34f17e0d10ad56 (context), eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (context), eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (cited), eu-clp-regulation-1272-2008/p-70db84ea2d270ae6b5a8764b (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context), eu-clp-regulation-1272-2008/p-c859798c1e2c414a4bada513 (context), eu-clp-regulation-1272-2008/p-c106d4462bde3b3b7daf2d45 (cited), eu-clp-regulation-1272-2008/p-a2526581a2cfc5e15500786a (cited), eu-clp-regulation-1272-2008/p-af061e7486246415e5db77f0 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-86896cc537a18963bd0a9ba2 (context), eu-clp-amending-regulation-2024-2865/p-aba26ade3d73dcc6e97f1073 (cited), eu-clp-amending-regulation-2024-2865/p-f18e773a77747da7872d898c (context), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107","kind":"obligation","title":"CLP Regulation Annex II, point 2.2: the label on the immediate packaging of cyanoacrylate adhesive carries EUH202, and suitable precautionary statements come with the packaging; an inner packaging of at most 10 ml can be exempt","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01b63d64d35d06bd826c7a10","quote":"h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"i) acute toxiciteit, alle categorieën;\nii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;\niii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;\niv) huidcorrosie, categorie 1, alle subcategorieën;\nv) ernstig oogletsel, categorie 1;\nvi) sensibilisatie van de luchtwegen, alle categorieën;\nvii) aspiratiegevaar;\nviii) mutageniteit in geslachtscellen, alle categorieën;\nix) kankerverwekkendheid, alle categorieën;\nx) voortplantingstoxiciteit, alle categorieën;\nxi) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028."},{"id":"e13","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e14","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-aba26ade3d73dcc6e97f1073","quote":"10)\npunt 1.5.2.4.1 wordt vervangen door:"},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"The supplier who labels the packaging of the adhesive; point 2.2 names no actor.","evidenceIds":["e1"]},"action":{"text":"Puts statement EUH202 on the label of the packaging that directly encloses the adhesive: „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.” Adds suitable precautionary statements to the packaging.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Small inner packaging, as part of the limited labelling that art. 29(2) allows when not all information fits on the label: the label elements of art. 17, which include the supplementary information and so this statement, need not be on an inner packaging of at most 10 ml that sits in an outer packaging meeting art. 17, in two cases (Annex I, point 1.5.2.4.1). (a) The mixture is supplied to a distributor or downstream user for scientific research and development or quality-control analysis. (c) The mixture must be labelled under Part 1 or 2 of Annex II and is not classified for acute toxicity, specific target organ toxicity (single exposure category 1 or 2, repeated exposure any category), skin corrosion category 1, serious eye damage category 1, respiratory sensitisation, aspiration hazard, germ cell mutagenicity, carcinogenicity, reproductive toxicity or endocrine disruption for human health. The product identifier and, where they apply, pictograms GHS01, GHS05, GHS06 and GHS08 stay on the inner label (1.5.2.4.2). Not for plant protection products or biocides (1.5.2.5).","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"Mixtures labelled under the text of point 1.5.2.4.1 that applied on 9 December 2024 and placed on the market before 1 July 2026 need not follow the amended text until 1 July 2028 (art. 61(7)).","evidenceIds":["e12"]}],"limitations":["Use the official wording of EUH202 in the language or languages of the label.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e13","e14","e15"],"note":"Latest start among the parts: Annex I, point 1.5.2.4.1, in its present wording comes from Annex I, point 10, of Regulation (EU) 2024/2865 and applies from 1 July 2026 (Art. 2(2), as replaced by Regulation (EU) 2025/2439). The label duty in Annex II, point 2.2, is older: original text (mark B), in Title III, which applies to mixtures from 1 June 2015 (Art. 62). Art. 25(6), which gives the scope of Part 2, was also reworded by Regulation (EU) 2024/2865; the earlier wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108

- inputSha256: `8aefd95ba0613c414033306146173bd20f1a358cf9f13e3ff3ed07a6827d67b9`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-106f9f5a605d16125a55633d (context), eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (cited), eu-clp-regulation-1272-2008/p-899ba0dd3f34f17e0d10ad56 (cited), eu-clp-regulation-1272-2008/p-b859f2b7816a2246894d8802 (context), eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (context), eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (cited), eu-clp-regulation-1272-2008/p-70db84ea2d270ae6b5a8764b (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context), eu-clp-regulation-1272-2008/p-c859798c1e2c414a4bada513 (context), eu-clp-regulation-1272-2008/p-c106d4462bde3b3b7daf2d45 (cited), eu-clp-regulation-1272-2008/p-a2526581a2cfc5e15500786a (cited), eu-clp-regulation-1272-2008/p-af061e7486246415e5db77f0 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-86896cc537a18963bd0a9ba2 (context), eu-clp-amending-regulation-2024-2865/p-aba26ade3d73dcc6e97f1073 (cited), eu-clp-amending-regulation-2024-2865/p-f18e773a77747da7872d898c (context), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108","kind":"obligation","title":"CLP Regulation Annex II, point 2.5: the label on the packaging of a mixture with epoxy compounds of an average molecular weight of 700 or lower carries EUH205 (\"Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.\"), unless the label already states this","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-899ba0dd3f34f17e0d10ad56","quote":"EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01b63d64d35d06bd826c7a10","quote":"h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"i) acute toxiciteit, alle categorieën;\nii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;\niii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;\niv) huidcorrosie, categorie 1, alle subcategorieën;\nv) ernstig oogletsel, categorie 1;\nvi) sensibilisatie van de luchtwegen, alle categorieën;\nvii) aspiratiegevaar;\nviii) mutageniteit in geslachtscellen, alle categorieën;\nix) kankerverwekkendheid, alle categorieën;\nx) voortplantingstoxiciteit, alle categorieën;\nxi) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028."},{"id":"e12","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e13","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-aba26ade3d73dcc6e97f1073","quote":"10)\npunt 1.5.2.4.1 wordt vervangen door:"},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."}],"actor":{"text":"The supplier who labels the packaging of the mixture; point 2.5 names no actor.","evidenceIds":["e1"]},"action":{"text":"Puts statement EUH205 on the packaging: „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”","evidenceIds":["e1","e2"]},"conditions":[{"text":"The mixture contains epoxy compounds with an average molecular weight of 700 or lower.","evidenceIds":["e1"]}],"exceptions":[{"text":"The information is already on the label of the packaging.","evidenceIds":["e1"]},{"text":"Small inner packaging, as part of the limited labelling that art. 29(2) allows when not all information fits on the label: the label elements of art. 17, which include the supplementary information and so this statement, need not be on an inner packaging of at most 10 ml that sits in an outer packaging meeting art. 17, in two cases (Annex I, point 1.5.2.4.1). (a) The mixture is supplied to a distributor or downstream user for scientific research and development or quality-control analysis. (c) The mixture must be labelled under Part 1 or 2 of Annex II and is not classified for acute toxicity, specific target organ toxicity (single exposure category 1 or 2, repeated exposure any category), skin corrosion category 1, serious eye damage category 1, respiratory sensitisation, aspiration hazard, germ cell mutagenicity, carcinogenicity, reproductive toxicity or endocrine disruption for human health. The product identifier and, where they apply, pictograms GHS01, GHS05, GHS06 and GHS08 stay on the inner label (1.5.2.4.2). Not for plant protection products or biocides (1.5.2.5).","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]}],"timing":[{"text":"Mixtures labelled under the text of point 1.5.2.4.1 that applied on 9 December 2024 and placed on the market before 1 July 2026 need not follow the amended text until 1 July 2028 (art. 61(7)).","evidenceIds":["e11"]}],"limitations":["EUH205 does not replace the safety data sheet or the workplace risk assessment.","LR5 improvement 2026-12-26: the molecular-weight condition and the EUH205 wording stated; lk-f7ac6c0a-8d95-4ea7-aaf6-3ae074f06109 merged into this record.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"relationships":[{"type":"MERGED_FROM","target":"lk-f7ac6c0a-8d95-4ea7-aaf6-3ae074f06109","evidenceIds":["e2"],"note":"lk-f7ac6c0a-8d95-4ea7-aaf6-3ae074f06109 held only the wording of EUH205; it is taken over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e12","e13","e14"],"note":"Latest start among the parts: Annex I, point 1.5.2.4.1, in its present wording comes from Annex I, point 10, of Regulation (EU) 2024/2865 and applies from 1 July 2026 (Art. 2(2), as replaced by Regulation (EU) 2025/2439). The label duty in Annex II, point 2.5, is older: original text (mark B), in Title III, which applies to mixtures from 1 June 2015 (Art. 62). Art. 25(6), which gives the scope of Part 2, was also reworded by Regulation (EU) 2024/2865; the earlier wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a

- inputSha256: `46c50f6266974235772966f831a3999bc5f84e2cbd4c66336f9c8f8a9f7f6033`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (context), eu-clp-regulation-1272-2008/p-899ba0dd3f34f17e0d10ad56 (cited), eu-clp-regulation-1272-2008/p-b859f2b7816a2246894d8802 (context), eu-clp-regulation-1272-2008/p-e7f0ac811ad0b11fcc9a09de (context), eu-clp-regulation-1272-2008/p-fc96a644bddd313f33e53f9f (cited), eu-clp-regulation-1272-2008/p-68bcdb43a8b64e7b311550e6 (context), eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (context), eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (cited), eu-clp-regulation-1272-2008/p-70db84ea2d270ae6b5a8764b (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context), eu-clp-regulation-1272-2008/p-c859798c1e2c414a4bada513 (context), eu-clp-regulation-1272-2008/p-c106d4462bde3b3b7daf2d45 (cited), eu-clp-regulation-1272-2008/p-a2526581a2cfc5e15500786a (cited), eu-clp-regulation-1272-2008/p-af061e7486246415e5db77f0 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-86896cc537a18963bd0a9ba2 (context), eu-clp-amending-regulation-2024-2865/p-aba26ade3d73dcc6e97f1073 (cited), eu-clp-amending-regulation-2024-2865/p-f18e773a77747da7872d898c (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a","kind":"obligation","title":"CLP Regulation Annex II, point 2.8: the label of a mixture that is not classified as sensitising but contains a sensitising substance at or above the limit of table 3.4.6 carries EUH208 with the name of that substance; EUH208 may be left off where the mixture is labelled under point 2.4 (isocyanates) or 2.5 (epoxy)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-899ba0dd3f34f17e0d10ad56","quote":"Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-899ba0dd3f34f17e0d10ad56","quote":"Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fc96a644bddd313f33e53f9f","quote":"Huidallergeen categorie 1 | | | ≥ 0,1 % (noot 1)\nHuidallergeen subcategorie 1A | | | ≥ 0,01 % (noot 1)\nHuidallergeen subcategorie 1B | | | ≥ 0,1 % (noot 1)"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fc96a644bddd313f33e53f9f","quote":"Inhalatieallergeen categorie 1 | ≥ 0,1 % (noot 1) | ≥ 0,1 % (noot 1)\nInhalatieallergeen subcategorie 1A | ≥ 0,01 % (noot 1) | ≥ 0,01 % (noot 1)\nInhalatieallergeen subcategorie 1B | ≥ 0,1 % (noot 1) | ≥ 0,1 % (noot 1)"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fc96a644bddd313f33e53f9f","quote":"Voor sensibiliserende stoffen met een specifieke concentratiegrens wordt de concentratiegrens voor elicitatie op een tiende van de specifieke concentratiegrens gesteld."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-899ba0dd3f34f17e0d10ad56","quote":"Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01b63d64d35d06bd826c7a10","quote":"h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;"},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"i) acute toxiciteit, alle categorieën;\nii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;\niii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;\niv) huidcorrosie, categorie 1, alle subcategorieën;\nv) ernstig oogletsel, categorie 1;\nvi) sensibilisatie van de luchtwegen, alle categorieën;\nvii) aspiratiegevaar;\nviii) mutageniteit in geslachtscellen, alle categorieën;\nix) kankerverwekkendheid, alle categorieën;\nx) voortplantingstoxiciteit, alle categorieën;\nxi) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;"},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan."},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen."},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028."},{"id":"e16","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e17","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-aba26ade3d73dcc6e97f1073","quote":"10)\npunt 1.5.2.4.1 wordt vervangen door:"},{"id":"e18","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"}],"actor":{"text":"The supplier who labels the packaging of the mixture; point 2.8 names no actor.","evidenceIds":["e1"]},"action":{"text":"Puts statement EUH208 on the label of the packaging, naming the sensitising substance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The mixture is not classified as sensitising, whatever its other classification, and contains at least one substance classified as sensitising at or above the limit of table 3.4.6.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where the mixture is labelled under point 2.4 or point 2.5, EUH208 may be left off the label for the substance concerned.","evidenceIds":["e6"]},{"text":"Small inner packaging, as part of the limited labelling that art. 29(2) allows when not all information fits on the label: the label elements of art. 17, which include the supplementary information and so this statement, need not be on an inner packaging of at most 10 ml that sits in an outer packaging meeting art. 17, in two cases (Annex I, point 1.5.2.4.1). (a) The mixture is supplied to a distributor or downstream user for scientific research and development or quality-control analysis. (c) The mixture must be labelled under Part 1 or 2 of Annex II and is not classified for acute toxicity, specific target organ toxicity (single exposure category 1 or 2, repeated exposure any category), skin corrosion category 1, serious eye damage category 1, respiratory sensitisation, aspiration hazard, germ cell mutagenicity, carcinogenicity, reproductive toxicity or endocrine disruption for human health. The product identifier and, where they apply, pictograms GHS01, GHS05, GHS06 and GHS08 stay on the inner label (1.5.2.4.2). Not for plant protection products or biocides (1.5.2.5).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Mixtures labelled under the text of point 1.5.2.4.1 that applied on 9 December 2024 and placed on the market before 1 July 2026 need not follow the amended text until 1 July 2028 (art. 61(7)).","evidenceIds":["e15"]}],"quantities":[{"text":"Table 3.4.6: 0.1 % for respiratory and skin sensitisers of category 1 and subcategory 1B, 0.01 % for subcategory 1A; for a substance with a specific concentration limit, one tenth of that limit.","evidenceIds":["e3","e4","e5"]}],"limitations":["Read point 2.8 omission and other labelling conditions; not independent classification.","LR5 improvement 2026-12-26: the exception for points 2.4 and 2.5 and the limits of table 3.4.6 added.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e16","e17","e18"],"note":"Latest start among the parts: Annex I, point 1.5.2.4.1, in its present wording comes from Annex I, point 10, of Regulation (EU) 2024/2865 and applies from 1 July 2026 (Art. 2(2), as replaced by Regulation (EU) 2025/2439). The label duty in Annex II, point 2.8, is older: it rests on Regulations (EU) No 286/2011 (M2, published 30 March 2011), (EU) 2016/918 (M12, published 14 June 2016) and (EU) 2019/521 (M19, published 28 March 2019). Their start clauses are not archived; the consolidated text of 1 July 2026 shows the wording in place on that day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b

- inputSha256: `d7e5d30ce0a7f0ea75c83091bf458e98c0964e08bcaa3d3e611f248b45d7f0b3`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (context), eu-clp-regulation-1272-2008/p-899ba0dd3f34f17e0d10ad56 (cited), eu-clp-regulation-1272-2008/p-b859f2b7816a2246894d8802 (context), eu-clp-regulation-1272-2008/p-e7f0ac811ad0b11fcc9a09de (context), eu-clp-regulation-1272-2008/p-fc96a644bddd313f33e53f9f (cited), eu-clp-regulation-1272-2008/p-68bcdb43a8b64e7b311550e6 (context), eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (context), eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (cited), eu-clp-regulation-1272-2008/p-70db84ea2d270ae6b5a8764b (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (context), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context), eu-clp-regulation-1272-2008/p-c859798c1e2c414a4bada513 (context), eu-clp-regulation-1272-2008/p-c106d4462bde3b3b7daf2d45 (cited), eu-clp-regulation-1272-2008/p-a2526581a2cfc5e15500786a (cited), eu-clp-regulation-1272-2008/p-af061e7486246415e5db77f0 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-86896cc537a18963bd0a9ba2 (context), eu-clp-amending-regulation-2024-2865/p-aba26ade3d73dcc6e97f1073 (cited), eu-clp-amending-regulation-2024-2865/p-f18e773a77747da7872d898c (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b","kind":"obligation","title":"CLP Regulation Annex II, point 2.8: the label of a mixture classified as sensitising also names every other sensitising substance present at or above the limit of table 3.4.6, beside the substance that led to the classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-899ba0dd3f34f17e0d10ad56","quote":"Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fc96a644bddd313f33e53f9f","quote":"Huidallergeen categorie 1 | | | ≥ 0,1 % (noot 1)\nHuidallergeen subcategorie 1A | | | ≥ 0,01 % (noot 1)\nHuidallergeen subcategorie 1B | | | ≥ 0,1 % (noot 1)"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fc96a644bddd313f33e53f9f","quote":"Inhalatieallergeen categorie 1 | ≥ 0,1 % (noot 1) | ≥ 0,1 % (noot 1)\nInhalatieallergeen subcategorie 1A | ≥ 0,01 % (noot 1) | ≥ 0,01 % (noot 1)\nInhalatieallergeen subcategorie 1B | ≥ 0,1 % (noot 1) | ≥ 0,1 % (noot 1)"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fc96a644bddd313f33e53f9f","quote":"Voor sensibiliserende stoffen met een specifieke concentratiegrens wordt de concentratiegrens voor elicitatie op een tiende van de specifieke concentratiegrens gesteld."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01b63d64d35d06bd826c7a10","quote":"h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"i) acute toxiciteit, alle categorieën;\nii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;\niii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;\niv) huidcorrosie, categorie 1, alle subcategorieën;\nv) ernstig oogletsel, categorie 1;\nvi) sensibilisatie van de luchtwegen, alle categorieën;\nvii) aspiratiegevaar;\nviii) mutageniteit in geslachtscellen, alle categorieën;\nix) kankerverwekkendheid, alle categorieën;\nx) voortplantingstoxiciteit, alle categorieën;\nxi) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028."},{"id":"e14","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e15","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-aba26ade3d73dcc6e97f1073","quote":"10)\npunt 1.5.2.4.1 wordt vervangen door:"},{"id":"e16","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"}],"actor":{"text":"The supplier who labels the packaging of the mixture; point 2.8 names no actor.","evidenceIds":["e1"]},"action":{"text":"States the names of those other sensitising substances on the label of the packaging.","evidenceIds":["e1"]},"conditions":[{"text":"The mixture is classified as sensitising. Beside the substance because of which it is classified, it contains one or more other substances classified as sensitising at or above the limit of table 3.4.6.","evidenceIds":["e1"]}],"exceptions":[{"text":"Small inner packaging, as part of the limited labelling that art. 29(2) allows when not all information fits on the label: the label elements of art. 17, which include the supplementary information and so the names of the sensitising substances, need not be on an inner packaging of at most 10 ml that sits in an outer packaging meeting art. 17, in two cases (Annex I, point 1.5.2.4.1). (a) The mixture is supplied to a distributor or downstream user for scientific research and development or quality-control analysis. (c) The mixture must be labelled under Part 1 or 2 of Annex II and is not classified for acute toxicity, specific target organ toxicity (single exposure category 1 or 2, repeated exposure any category), skin corrosion category 1, serious eye damage category 1, respiratory sensitisation, aspiration hazard, germ cell mutagenicity, carcinogenicity, reproductive toxicity or endocrine disruption for human health. The product identifier and, where they apply, pictograms GHS01, GHS05, GHS06 and GHS08 stay on the inner label (1.5.2.4.2). Not for plant protection products or biocides (1.5.2.5).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]}],"timing":[{"text":"Mixtures labelled under the text of point 1.5.2.4.1 that applied on 9 December 2024 and placed on the market before 1 July 2026 need not follow the amended text until 1 July 2028 (art. 61(7)).","evidenceIds":["e13"]}],"quantities":[{"text":"Table 3.4.6: 0.1 % for respiratory and skin sensitisers of category 1 and subcategory 1B, 0.01 % for subcategory 1A; for a substance with a specific concentration limit, one tenth of that limit.","evidenceIds":["e2","e3","e4"]}],"limitations":["Read complete point 2.8 and other applicable requirements; preserve supplier identity information.","LR5 improvement 2026-12-26: the label, the condition on other substances and the limits of table 3.4.6 stated.","Read in the archived consolidated text only; amendments after that consolidation were not checked. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e14","e15","e16"],"note":"Latest start among the parts: Annex I, point 1.5.2.4.1, in its present wording comes from Annex I, point 10, of Regulation (EU) 2024/2865 and applies from 1 July 2026 (Art. 2(2), as replaced by Regulation (EU) 2025/2439). The label duty in Annex II, point 2.8, is older: it rests on Regulations (EU) No 286/2011 (M2, published 30 March 2011) and (EU) 2019/521 (M19, published 28 March 2019). Their start clauses are not archived; the consolidated text of 1 July 2026 shows the wording in place on that day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b

- inputSha256: `06ab494eb7dab6ca4bf45cc955dc6dd4a67d81aa4ac5511458678bac16dbc5b1`
- dependencyDigests: `{}`
- passages: public-road-code-royal-decree-2024/p-0ea0792f6046419d413c6e50 (context), public-road-code-royal-decree-2024/p-bfbcceeb26912ed24f025c9f (cited), public-road-code-royal-decree-2024/p-72333dac1a20a6467933c6d7 (cited), public-road-code-amendment-royal-decree-2026-06-30/p-61ad1f70e1323cc11e6a917b (context), public-road-code-amendment-royal-decree-2026-06-30/p-74a1f81a7c238d45fdab3120 (cited), public-road-code-amendment-royal-decree-2026-06-30/p-8f5d2ffcb91bb51354e24fc9 (context), road-code-1975/p-198f2e57674cb485b32adef9 (context), road-code-1975/p-f08596d48fdd3e066d50d863 (cited), road-code-1975/p-a524562edffb143cdc9498a2 (context), road-code-1975/p-b866f812503d53e23cfa5aa2 (context), road-code-1975/p-3c8dc2e3a6d5f8cf88ecbd9b (cited), road-code-1975/p-122c5991535953fad7a31d2c (context), public-road-code-royal-decree-2024/p-ddaf971596f2871fb3751c4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b","kind":"deadline","title":"Code of the public road (royal decree of 3 June 2024, in force 1 June 2027), art. 85, §§ 1 to 3: signs under the 1975 regulation keep the meaning of the corresponding new signs until 1 January 2045; F17, F18 and the markings of arts. 72.5 and 72.6 only until 1 June 2030; F111 and F113 with zonal validity or marked \"Fietsstraat\" only until 1 January 2035","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e4","sourceId":"public-road-code-royal-decree-2024","passageId":"p-bfbcceeb26912ed24f025c9f","quote":"worden tot 1 januari 2045 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit."},{"id":"e5","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-74a1f81a7c238d45fdab3120","quote":"de verkeersborden F17, F18 en de wegmarkeringen die overeenstemmen met de artikelen 72.5 en 72.6 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, behouden hun betekenis tot 1 juni 2030."},{"id":"e6","sourceId":"public-road-code-amendment-royal-decree-2026-06-30","passageId":"p-74a1f81a7c238d45fdab3120","quote":"jusqu'au 1er janvier 2045."},{"id":"e8","sourceId":"road-code-1975","passageId":"p-f08596d48fdd3e066d50d863","quote":"Aanduiding van de rijstroken van een rijbaan met een strook voorbehouden voor autobussen."},{"id":"e9","sourceId":"road-code-1975","passageId":"p-f08596d48fdd3e066d50d863","quote":"Aanwijzing van een bijzondere overrijdbare bedding, voorbehouden aan het verkeer van voertuigen van geregelde diensten voor gemeenschappelijk vervoer."},{"id":"e10","sourceId":"road-code-1975","passageId":"p-3c8dc2e3a6d5f8cf88ecbd9b","quote":"72.5. [7 Busstrook]7"},{"id":"e11","sourceId":"road-code-1975","passageId":"p-3c8dc2e3a6d5f8cf88ecbd9b","quote":"72.6. [7 Bijzondere overrijdbare bedding]7"},{"id":"e15","sourceId":"public-road-code-royal-decree-2024","passageId":"p-bfbcceeb26912ed24f025c9f","quote":"§ 3. In afwijking van § 1, de verkeersborden F111 en F113 met een zonale geldigheid of met de vermelding \"Fietsstraat\" die overeenstemmen met het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, worden tot 1 januari 2035 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit."},{"id":"e16","sourceId":"public-road-code-royal-decree-2024","passageId":"p-72333dac1a20a6467933c6d7","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e17","sourceId":"public-road-code-royal-decree-2024","passageId":"p-bfbcceeb26912ed24f025c9f","quote":"§ 1. De verkeerstekens bedoeld in het koninklijk besluit van 1 december 1975 betreffende de politie over het wegverkeer en het gebruik van de openbare weg worden tot 1 januari 2045 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit."}],"actor":{"text":"Road users and road authorities.","evidenceIds":["e4"]},"action":{"text":"Treat signs of the 1975 regulation as having the meaning of the corresponding signs of the Code during the transition.","evidenceIds":["e4"]},"exceptions":[{"text":"Signs F17 and F18 and the markings of arts. 72.5 and 72.6 of the 1975 regulation keep their meaning only until 1 June 2030 (art. 85, § 2 as replaced by art. 57 of the 2026 decree). In the 1975 regulation F17 indicates the lanes of a carriageway with a lane reserved for buses, F18 a special crossable bed reserved for regular public transport, and arts. 72.5 and 72.6 are the bus-lane and special-crossable-bed markings (art. 71 captions and art. 72 headings; the images are not in the copy).","evidenceIds":["e5","e8","e9","e10","e11"]},{"text":"Signs F111 and F113 with zonal validity or marked \"Fietsstraat\": until 1 January 2035 (§ 3).","evidenceIds":["e15"]}],"timing":[{"text":"The transition starts with the Code, on 1 June 2027 (art. 86).","evidenceIds":["e16"]},{"text":"General transition until 1 January 2045 (the French text of § 1 was re-worded by art. 57 of the 2026 decree with the same date); F17, F18 and the 72.5 and 72.6 markings until 1 June 2030; F111 and F113 until 1 January 2035.","evidenceIds":["e4","e5","e6","e15"]}],"limitations":["Source: royal decree of 3 June 2024 on the Code of the public road (Belgian Official Gazette 20 September 2024, numac 2024005817), Justel consolidation with text updates to 31 August 2026, as archived by the project (SHA-256 49f298bf…125e9ce), registry status FUTURE_EFFECTIVE. The Code enters into force on 1 June 2027 (art. 86, date set by art. 58 of the royal decree of 30 June 2026); until then the general road traffic regulation of 1 December 1975 applies (`road-code-1975`, Justel text updated to 16 October 2026); of it only art. 71 (signs F17 and F18), art. 72 (markings 72.5 and 72.6) and the transitional art. 85 were read for this proposition. Amendments printed in the copy are dated 16 July 2026 (royal decree of 30 June 2026) or 1 September 2026 (royal decree of 27 August 2026); later amendments were not verified.","Amending text: royal decree of 30 June 2026 amending the royal decree of 3 June 2024 on the Code of the public road and annexes (Belgian Official Gazette 15 July 2026, numac 2026004490, in force 16 July 2026 by its art. 62; erratum published 27 July 2026), Justel page archived by the project (SHA-256 e192f24d…4138cf). Its \"Verslag aan de Koning\" is an explanatory report to the King, not normative text; statements quoted from it are the minister's explanation only.","The regions have their own road texts beside this federal code (the Brussels code of 29 August 2024, the Walloon government decree of 17 July 2025 and the Flemish traffic regulation of 19 July 2024, all from 1 June 2027); whether a regional text adds to or replaces the cited rule in a given region was not verified.","The regional codes and their own commencement and repeal dates were not re-read for this proposition; the header of the 1975 copy still marks the regulation repealed for Wallonia and Brussels from 1 September 2026, which the legal-sources register records as stale (the Walloon and Brussels codes moved to 1 June 2027). Art. 8, § 2: Council of State judgment 266.069 of 18 March 2026 (`council-of-state-judgment-266069-2026-03-18`, read on 10 December 2026) annuls it in full on the Flemish Region's action, for failure to consult the legislation section on the version adopted, and orders publication by extract; the archived Justel copy of the Code (text to 31 August 2026) still prints art. 8, § 2 without an annulment note, so that printed text must not be relied on. The report to the King on the 2026 decree says the paragraph must be rewritten before 1 June 2027; no rewriting decree is archived and none was verified. Flie uses no minimum driving age, so this changes no Flie behaviour and is not an open question.","In the 1975 copy the images of F17, F18 and the 72.5 and 72.6 markings are not included (\"Model niet opgenomen\", \"Beeld niet opgenomen\"); their meaning is read from the captions and headings only. Art. 85.33 of the 1975 regulation lets school transport vehicles and taxis use bus lanes until 31 May 2027 even without the sign or word of art. 72.5 (date set by art. 61 of the royal decree of 30 June 2026); it was read as context and is not a claim here.","The regions may set their own transition for their own signs; not read for this record.","Split on 26 December 2026 from lk-eeaa3b14-b5fd-4678-958d-f94d028210d4; this record states only the transition for signs and markings.","LR7 improvement 2026-12-26: start date and end date added.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-eeaa3b14-b5fd-4678-958d-f94d028210d4","evidenceIds":["e4"],"note":"Atomic successor: the transition for signs and markings."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e16"],"note":"Future rule, not yet in force: art. 86 of the royal decree of 3 June 2024 (Code of the public road), as changed by art. 58 of the royal decree of 30 June 2026, lets art. 85 start on 1 June 2027. A further postponement after 31 August 2026 was not checked."},"applicationUntil":{"status":"KNOWN","value":"2045-01-01","evidenceIds":["e17"],"note":"Exclusive end of the general rule: \"tot 1 januari 2045\" is read as up to and including 31 December 2044; the text does not say whether 1 January 2045 itself is included. The exceptions end earlier: F17, F18 and the markings of arts. 72.5 and 72.6 on 1 June 2030, F111 and F113 with zonal validity or marked \"Fietsstraat\" on 1 January 2035."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pipelines-works-royal-decree-1988 p-d706e4d2bb6c0e5462a4b30c (cited by lk-07fde9d5-43cc-4389-8f09-8562242e5fac, lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5)

```text
Art. 2.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-47a0b23ea1202b2d0795436a (cited by lk-07fde9d5-43cc-4389-8f09-8562242e5fac)

```text
Art. 3.[1 De bepalingen van dit artikel zijn van toepassing op de werken die geen kleine geplande werken zijn, noch herstellingswerken die spoed eisen.
Vanaf het ontwerpen van werken wint de bouwheer of, in zijn naam, de ontwerper, inlichtingen in, ten einde te weten of de ontworpen werken zich in een beschermde zone bevinden. Daartoe raadpleegt hij het centraal meldpunt om te weten of de ontworpen werken zich in een beschermde zone bevinden.
De bouwheer of, namens deze, de ontwerper verwittigt onmiddellijk de vervoerders van de aard, de planning en de plaats van de ontworpen werken door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na de ontvangst van deze kennisgeving, geven de vervoerders de nuttige beschikbare inlichtingen over de bestaande vervoerinstallaties, waaronder de situatieplannen van de bestaande en, in voorkomend geval, de in ontwerp zijnde vervoerinstallaties alsook de veiligheidsvoorschriften die voor en na de start van de werken moeten worden nageleefd.
Na ontvangst van die inlichtingen pleegt de bouwheer of, namens deze, de ontwerper met de vervoerders overleg over de omvang van de beschermde zone en over de maatregelen die moeten worden genomen ter beveiliging en instandhouding van de vervoerinstallaties. Bij dit overleg wordt nagegaan welke algemene en gebeurlijk bijzondere richtlijnen eigen aan iedere vervoerinstallatie bij het uitvoeren van werken in hun nabijheid moeten worden nageleefd, alsook de methoden van plaatsbepaling die vereist zijn in het geval van de ontworpen werken.
De bouwheer of, namens deze, de ontwerper deelt aan de aannemer de ingewonnen inlichtingen en de te nemen maatregelen mee.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-37dda205312d282f0a8f92b1 (context by lk-07fde9d5-43cc-4389-8f09-8562242e5fac)

```text
Art. 4.[1 De bepalingen van dit artikel zijn van toepassing op alle werken uitgezonderd de in artikel 5/1 bedoelde herstellingswerken die spoed eisen.
Vooraleer met de uitvoering van de werken te beginnen, raadpleegt de aannemer het centraal meldpunt om navraag te doen over de aanwezigheid van vervoerinstallaties.
De aannemer laat de vervoerders de plaats, de planning en de aard van de uit te voeren werken weten door de verzending van een kennisgeving in de vorm van een elektronisch bericht via het centraal meldpunt. Binnen vijftien werkdagen na ontvangst van de kennisgeving, delen deze vervoerders aan de aannemer de nuttige beschikbare inlichtingen mee over het bestaan en de ligging van de vervoerinstallaties, met inbegrip van de nieuwe of de gewijzigde installaties, en stellen hem in kennis van de algemene en specifieke veiligheidsmaatregelen die moeten nageleefd worden.
Na ontvangst van die inlichtingen pleegt de aannemer overleg met de vervoerders en voorziet in de beschermde zone de bijkomende maatregelen die moeten genomen worden ten einde de veiligheid en de goede instandhouding van de vervoerinstallaties te verzekeren.
De aannemer bevestigt telefonisch aan de betrokken vervoerders de effectieve start van de werken en dit ten minste drie werkdagen voorafgaand aan de aanvang van de werken.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-e306bcb22b1291ec6570a257 (cited by lk-07fde9d5-43cc-4389-8f09-8562242e5fac, lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5)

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

### pipelines-works-royal-decree-1988 p-0d7bd2b5b1c5ac751ee5298f (context by lk-07fde9d5-43cc-4389-8f09-8562242e5fac, lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5)

```text
Tekst
HOOFDSTUK I. - Begripsbepalingen.
```

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-125e3268-f612-4694-9b06-826db98c575c, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-125e3268-f612-4694-9b06-826db98c575c, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
Artikel 111
Reeds in de handel gebrachte of in gebruik gestelde AI-systemen
1.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht.
De in deze verordening vastgelegde eisen worden in aanmerking genomen bij de evaluatie van elk volgens de in bijlage X vermelde rechtshandelingen opgezet grootschalig IT-systeem die moet worden uitgevoerd zoals bepaald in die rechtshandelingen en wanneer die rechtshandelingen worden vervangen of gewijzigd.
▼M1
2.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen.
▼B
3.
Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen.
▼M1
4.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-125e3268-f612-4694-9b06-826db98c575c, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
Artikel 112
Evaluatie en toetsing
1.
De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd. De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad.
2.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar verricht de Commissie een evaluatie en brengt zij verslag uit bij het Europees Parlement en de Raad over het volgende:
a)
de noodzaak om bestaande gebiedsrubrieken uit te breiden of nieuwe gebiedsrubrieken toe te voegen aan bijlage III;
b)
wijzigingen van de lijst van AI-systemen die aanvullende transparantiemaatregelen vereisen krachtens artikel 50;
c)
wijzigingen ter verbetering van de doeltreffendheid van het toezicht- en governancesysteem.
3.
Uiterlijk op 2 augustus 2029 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Het verslag bevat een beoordeling van de structuur van de handhaving en de eventuele noodzaak van een Agentschap van de Unie om vastgestelde tekortkomingen op te lossen. Op basis van de bevindingen gaat dat verslag indien passend vergezeld van een voorstel tot wijziging van deze verordening. De verslagen worden openbaar gemaakt.
4.
In de in lid 2 bedoelde verslagen wordt specifieke aandacht besteed aan het volgende:
a)
de status van de financiële, technische en personele middelen van de nationale bevoegde autoriteiten teneinde de hun krachtens deze verordening toegewezen taken doeltreffend uit te voeren;
b)
de stand van zaken wat betreft sancties, met name administratieve geldboeten als bedoeld in artikel 99, lid 1, die door lidstaten zijn toegepast wegens inbreuken op deze verordening;
```

### eu-ai-act-regulation-2024-1689 p-d1598328f41fd4dd23bbbe33 (cited by lk-125e3268-f612-4694-9b06-826db98c575c, lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
AI-systemen met een hoog risico als bedoeld in punt 2 van bijlage III worden op nationaal niveau geregistreerd.
HOOFDSTUK IV
TRANSPARANTIEVERPLICHTINGEN VOOR AANBIEDERS EN GEBRUIKSVERANTWOORDELIJKEN VAN BEPAALDE AI-SYSTEMEN
```

### eu-ai-act-regulation-2024-1689 p-aec36169b0562a76aa9daf1f (cited by lk-125e3268-f612-4694-9b06-826db98c575c, lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
Artikel 50
Transparantieverplichtingen voor aanbieders en gebruiksverantwoordelijken van bepaalde AI-systemen
1.
Aanbieders zorgen ervoor dat AI-systemen die voor directe interactie met natuurlijke personen zijn bedoeld, zodanig worden ontworpen en ontwikkeld dat de betrokken natuurlijke personen worden geïnformeerd dat zij interageren met een AI-systeem, tenzij dit duidelijk is vanuit het oogpunt van een normaal geïnformeerde en redelijk omzichtige en oplettende natuurlijke persoon, rekening houdend met de omstandigheden en de gebruikscontext. Deze verplichting is niet van toepassing op bij wet toegestane AI-systemen voor het opsporen, voorkomen, onderzoeken of vervolgen van strafbare feiten, met inachtneming van passende waarborgen voor de rechten en vrijheden van derden, tenzij die systemen voor het publiek beschikbaar zijn om een strafbaar feit te melden.
2.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren, zorgen ervoor dat de outputs van het AI-systeem worden gemarkeerd in een machineleesbaar formaat en detecteerbaar zijn als kunstmatig gegenereerd of gemanipuleerd. Aanbieders zorgen ervoor dat hun technische oplossingen doeltreffend, interoperabel, robuust en betrouwbaar zijn voor zover dat technisch haalbaar is, rekening houdend met de specifieke kenmerken en beperkingen van de verschillende soorten content, de uitvoeringskosten en de algemeen erkende stand van de techniek, zoals tot uiting kan komen in relevante technische normen. Deze verplichting is niet van toepassing voor zover de AI-systemen een ondersteunende functie voor standaardbewerking vervullen of de door de gebruiksverantwoordelijke of de semantiek daarvan verstrekte inputdata niet substantieel wijzigen, of wanneer het bij wet is toegestaan strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen.
3.
Gebruiksverantwoordelijken van een systeem voor het herkennen van emoties of een systeem voor biometrische categorisering informeren de daaraan blootgestelde natuurlijke personen over de werking van het systeem en verwerken de persoonsgegevens in overeenstemming met Verordening (EU) 2016/679, Verordening (EU) 2018/1725 en Richtlijn (EU) 2016/680, indien van toepassing. Deze verplichting is niet van toepassing op voor biometrische categorisering en emotieherkenning gebruikte AI-systemen, die bij wet zijn toegestaan om strafbare feiten op te sporen, te voorkomen of te onderzoeken, met inachtneming van passende waarborgen voor de rechten en vrijheden van derden en overeenkomstig het Unierecht.
4.
Gebruiksverantwoordelijken van een AI-systeem dat beeld-, audio- of videocontent genereert of bewerkt die een deepfake vormt, maken bekend dat de content kunstmatig is gegenereerd of gemanipuleerd. Deze verplichting geldt niet wanneer het gebruik bij wet is toegestaan om strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen. Wanneer de content deel uitmaakt van een kennelijk artistiek, creatief, satirisch, fictief of analoog werk of programma, zijn de transparantieverplichtingen van dit lid beperkt tot de openbaarmaking van het bestaan van dergelijke gegenereerde of bewerkte content op een passende wijze die de weergave of het genot van het werk niet belemmert.
Gebruiksverantwoordelijken van een AI-systeem dat tekst genereert of bewerkt die wordt gepubliceerd om het publiek te informeren over aangelegenheden van algemeen belang, maken bekend dat de tekst kunstmatig is gegenereerd of bewerkt. Deze verplichting is echter niet van toepassing wanneer het gebruik bij wet is toegestaan om strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen of wanneer de door AI gegenereerde content een proces van menselijke toetsing of redactionele controle heeft ondergaan en wanneer een natuurlijke of rechtspersoon redactionele verantwoordelijkheid draagt voor de bekendmaking van de content.
5.
De in de leden 1 tot en met 4 bedoelde informatie wordt uiterlijk op het moment van de eerste interactie of blootstelling op duidelijke en te onderscheiden wijze aan de betrokken natuurlijke personen verstrekt. De informatie moet aan de toepasselijke toegankelijkheidseisen voldoen.
6.
De leden 1 tot en met 4 laten de voorschriften en verplichtingen van hoofdstuk III onverlet en doen geen afbreuk aan andere transparantieverplichtingen die zijn vastgelegd in het Unierecht of het nationale recht voor gebruiksverantwoordelijken van AI-systemen.
▼M1
7.
De Commissie stimuleert en faciliteert de opstelling van praktijkcodes op het niveau van de Unie om de doeltreffende uitvoering van de verplichtingen met betrekking tot het opsporen, markeren en labelen van kunstmatig gegenereerde of gemanipuleerde content te vergemakkelijken. De Commissie, die zoveel mogelijk rekening houdt met het advies van de AI-board, beoordeelt of de naleving van die praktijkcodes toereikend is om te voldoen aan de in de leden 2 en 4 van dit artikel bedoelde verplichtingen, overeenkomstig de in artikel 56, lid 6, uiteengezette procedure. Indien zij de praktijkcode ontoereikend acht, kan de Commissie overeenkomstig de onderzoeksprocedure van artikel 98, lid 2, een uitvoeringshandeling vaststellen waarin gemeenschappelijke regels voor de uitvoering van die verplichtingen worden gespecificeerd.
▼B
HOOFDSTUK V
```

### eu-ai-act-regulation-2024-1689 p-518476543e71a9381f1ab7f2 (context by lk-125e3268-f612-4694-9b06-826db98c575c)

```text
AI-MODELLEN VOOR ALGEMENE DOELEINDEN
AFDELING 1
Classificatieregels
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-125e3268-f612-4694-9b06-826db98c575c, lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-125e3268-f612-4694-9b06-826db98c575c, lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-125e3268-f612-4694-9b06-826db98c575c, lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
de artikelen 102 tot en met 110 van toepassing met ingang van 27 juli 2026.
▼B
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
Lijst van harmonisatiewetgeving van de Unie
Afdeling A — Lijst van harmonisatiewetgeving van de Unie op basis van het nieuwe wetgevingskader
▼M1 —————
▼B
2. Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1)
3. Richtlijn 2013/53/EU van het Europees Parlement en de Raad van 20 november 2013 betreffende pleziervaartuigen en waterscooters en tot intrekking van Richtlijn 94/25/EG (PB L 354 van 28.12.2013, blz. 90)
4. Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251)
5. Richtlijn 2014/34/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake apparaten en beveiligingssystemen bedoeld voor gebruik op plaatsen waar ontploffingsgevaar kan heersen (PB L 96 van 29.3.2014, blz. 309)
6. Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62)
7. Richtlijn 2014/68/EU van het Europees Parlement en de Raad van 15 mei 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van drukapparatuur (PB L 189 van 27.6.2014, blz. 164)
8. Verordening (EU) 2016/424 van het Europees Parlement en de Raad van 9 maart 2016 betreffende kabelbaaninstallaties en tot intrekking van Richtlijn 2000/9/EG (PB L 81 van 31.3.2016, blz. 1)
9. Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51)
10. Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG (PB L 81 van 31.3.2016, blz. 99)
11. Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1)
12. Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176)
Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie
```

### cwape-gas-connection-regulation-2015-250m3 p-3c208382b045bcc819b7d6e7 (context by lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8)

```text
9 les circonstances pendant la durée du cas de force majeure, pour autant que les événements ou
10 circonstances échappent aux possibilités de contrôle qui peuvent être raisonnablement attendues de la
11 part des Parties concernées et pour autant que l’événement ou la circonstance en cause ne pouvait être
12 évité (ou dont les conséquences ne pouvaient être évitées) par la mise en œuvre des règles de l’art.
13 c) Nonobstant les dispositions qui précèdent :
14 - une obligation pécuniaire qui aurait dû être exécutée avant la survenance du cas de force
15 majeure, devra être accomplie et ne pourra être suspendue ;
16 - la Partie défaillante qui est empêchée par un cas de force majeure informe l’autre Partie,
17 dès qu’elle est raisonnablement en mesure de le faire, des raisons de la non-exécution de
18 ses obligations et la durée probable de la force majeure;
19 - la Partie défaillante qui est empêchée par un cas de force majeure adoptera
20 raisonnablement toutes les mesures utiles pour mettre fin, le plus rapidement possible, à
21 son impossibilité d’exécuter ses obligations.
22 VII.c. Circonstances imprévisibles ou urgentes
23 Lors de la survenance de situations urgentes prévues par le R.T. GAZ, le GRD décide de la ligne de conduite à
24 adopter et prend, le cas échéant, les mesures qui s’imposent pour y remédier. Les décisions du GRD sont, à cet
25 égard, contraignantes pour toutes les parties concernées. Le GRD informera, a posteriori, l’URD des
26 circonstances et décision adoptées dans le cadre de la mise en œuvre de la présente disposition.
27
28 VII.d. Respect des normes
```

### cwape-gas-connection-regulation-2015-250m3 p-c3559a434cb36770f19725d4 (cited by lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8)

```text
29 L’attention de l’URD faisant exécuter des travaux ou prestations de service par un tiers dans l’immeuble ou dans
30 le site concerné ou qui est employeur et a du personnel dans l’immeuble ou dans le site concerné, est attirée sur
31 le fait qu’il est supposé, en sa qualité d’employeur ainsi que en sa qualité d’utilisateur professionnel, maîtriser et
32 respecter totalement les règles de sécurité et les normes qui sont d’application dans ses installations. Le GRD ne
33 pourra garantir l’URD contre les responsabilités qu’il endosse en ne respectant pas ces règles et normes.
34
35 VIII. PRINCIPES D’EXPLOITATION
36 VIII.a. Généralités
37 Le GRD peut seul procéder aux manipulations des vannes ou robinets situés sur le réseau de distribution y
38 compris les stations ou lignes de régulation de pression ou de détente.
39 La demande visant à procéder à des manœuvres peut émaner de l’URD auquel cas il en supportera les frais, ou
40 du GRD. Les manœuvres accomplies à la demande de l’URD doivent toujours être planifiées à temps et en
41 concertation avec le GRD.
42 Si une interruption de l’alimentation en gaz naturel survient à la suite d’un incident ou d’une situation d’urgence ou
43 en raison de l’action d’un appareil de sécurité sur le réseau, le rétablissement de l’alimentation en gaz naturel ne
44 peut être effectué que par le GRD. Dans ce cadre, il assumera la conduite de la procédure de reconnexion et la
45 remise en service du raccordement conformément à ses procédures de sécurité. L’URD devra collaborer à la
46 mise en œuvre méthodique de cette procédure de reconnexion en donnant immédiatement accès aux
47 représentants du GRD à sa première demande.
48 Dans tous les cas, la première ouverture du compteur ou la réouverture du compteur scellé ne peut s'effectuer
```

### cwape-gas-connection-regulation-2015-250m3 p-b076a30d27b4784040e133c2 (cited by lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8)

```text
49 que par le GRD ou son mandataire.
50 Des conventions spécifiques d’exploitation pourront être établies dans d’éventuelles conditions particulières de
51 raccordement.
52
53 Par dérogation à ce qui précède l’URD ou la personne déléguée à cette fin par lui, peut toutefois, en respectant
54 toutes les mesures de précaution requises relatives à la sécurité, actionner le robinet situé directement en amont
55 de son point d’accès, à l’exception cependant ou d’une contre-indication émanant du GRD. Dans ce cas, la
56 réouverture de la vanne ne peut être effectuée que par le GRD ou qu’avec l’accord explicite de celui-ci.
57
20/24 26/03/2015
Règlement de raccordement Gaz Ind
1 VIII.b. Rétablissement de l’alimentation
2 Comme stipulé à l’article IV.d. et VIII.a., seul le GRD est autorisé à effectuer des interventions et/ou manœuvres
3 sur l’ouvrage de raccordement. Par dérogation, l’URD ou la personne déléguée à cette fin par lui, peut
4 également, en respectant toutes les mesures de précaution requises relatives à la sécurité, réarmer le
5 manodétenteur desservant son installation
6 Si une interruption de l’alimentation en gaz naturel survient à la suite d’un incident ou d’une situation d’urgence ou
7 en raison de l’action d’un appareil de sécurité sur le réseau, le rétablissement de l’alimentation en gaz naturel ne
8 peut être effectué que par le GRD.
9 L'intervention du GRD consiste en la remise sous gaz du Point d'accès. Le cas échéant, la remise sous gaz de
```

### cwape-gas-connection-regulation-2015-250m3 p-de276f42559add4c0b62e38b (cited by lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8)

```text
10 l'installation intérieure de l’URD relève de la responsabilité de ce dernier.
11
12 En cas de coupure non planifiée du réseau de distribution ou du raccordement, le GRD doit être sur place dans
13 les délais prévus au R.T. GAZ avec les moyens appropriés pour commencer les travaux qui conduisent à
14 l'élimination du défaut.
15 Sauf cas de force majeure, impossibilité technique ou circonstances reconnues exceptionnelles (tempêtes,
16 violents orages, chutes de neige importantes, ...) par une instance publique notoirement habilitée à cette fin, s'il
17 constate que la réparation dépassera le délai prévu par le R.T. GAZ, le GRD prendra ses dispositions pour
18 rétablir l'alimentation du réseau par tout moyen de production provisoire qu'il jugera utile.
19
20 Sous réserve de dispositions légales ou réglementaires relatives aux obligations de service public, si les
21 interventions et/ou les manœuvres (notamment de mise en ou hors service) s’effectuent à la demande de l’URD,
22 les frais de ces interventions et manœuvres peuvent être portées à charge de ce dernier.
23 VIII.c. Prescriptions de sécurité relatives aux personnes et aux biens
24 Si, pour des raisons imputables au propriétaire du fonds ou à l’URD, la partie du raccordement ou des
25 installations sises sur son terrain devient inaccessible, la limite de prise en charge des frais d’entretien et de
26 réparation par le GRD est reportée en limite de propriété.
27
28 L’URD délivre une autorisation de travail à celui qui entretient les appareillages.
29
```

### cwape-gas-connection-regulation-2015-250m3 p-99ab236dafb925380e36e58b (context by lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8)

```text
30 L’URD est tenu de réaliser, à ses frais, l’ensemble des travaux requis pour assurer la mise en conformité de ses
31 installations au regard des exigences en matière de protection des personnes et des biens. En cas d’urgence ou
32 au cas où l’URD n’aurait pas accompli les modifications requises, le GRD pourra suspendre l’accès au risque et à
33 charge de l’URD.
34
35 VIII.d. Effaçabilité / Interruptions
36 Les éventuelles conditions d’effaçabilité sont fixées par le contrat de raccordement.
37
38
39 IX. TARIFICATION, FACTURATION ET PAIEMENTS
40 IX.a. Tarification
41 Les tarifs d’utilisation du réseau et des services auxiliaires appliqués par les GRD sont les tarifs approuvés, ou le
42 cas échéant imposés par la Il s’agit des tarifs périodiques relatifs au raccordement, des tarifs pour l’utilisation du
43 réseau et des tarifs pour les services auxiliaires approuvés par la CWaPE.
44
45 L’URD déclare avoir pris connaissance des coûts uniques et périodiques liés au raccordement, ainsi que des
46 tarifs d’utilisation du réseau et des services auxiliaires.
47
48 La Taxe sur la valeur ajoutée (T.V.A) n’est pas incluse dans les tarifs de raccordement. La T.V.A. s’additionne aux
49 prix du tarif et est intégralement à charge de l’URD. L’URD est considéré avoir pris connaissance des Tarifs
```

### walloon-gas-distribution-technical-regulation-2007 p-f241f212ee9582b37e1add1f (context by lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8)

```text
Art. 55.
```

### walloon-gas-distribution-technical-regulation-2007 p-37703ac9ca0e77655c627255 (cited by lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8)

```text
§1er. Seul le GRD est autorisé à effectuer des interventions et/ou manoeuvres sur l'ouvrage de raccordement.
```

### walloon-gas-distribution-technical-regulation-2007 p-8b9cb10c362bbe7458cebd37 (context by lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8)

```text
§2. Sous réserve de dispositions légales ou réglementaires relatives aux obligations de service public, si les interventions et/ou les manoeuvres (notamment de mise en ou hors service) s'effectuent à la demande de l'URD, les frais de ces interventions et manoeuvres peuvent être portées à charge de l'URD.
```

### walloon-gas-distribution-technical-regulation-2007 p-9974e3e7ecefdd9e15fe4f86 (cited by lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8)

```text
§3. Par dérogation au §1er, l'URD ou la personne déléguée à cette fin par lui, peut toutefois, en respectant toutes les mesures de précaution requises relatives à la sécurité, actionner le robinet situé directement en amont de son point d'accès, à l'exception cependant du cas où des scellés ont été posés ou d'une autre contre-indication émanant du GRD. Le contrat de raccordement établi sur base du présent R.T.GAZ peut comporter des dispositions particulières dérogeant au présent article.
```

### walloon-gas-distribution-technical-regulation-2007 p-fe3b92f504ac68991c54cb1c (cited by lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8)

```text
§4. Si une interruption de l'alimentation en gaz naturel survient à la suite d'un incident ou d'une situation d'urgence ou en raison de l'action d'un appareil de sécurité sur le réseau, le rétablissement de l'alimentation en gaz naturel ne peut être effectué que par le GRD.
```

### walloon-gas-distribution-technical-regulation-2007 p-2df24d8ee1a67621e681f5a9 (context by lk-2333cbeb-0b27-42fb-b455-42857c7c7fd8)

```text
Art. 56.
```

### eu-ai-act-regulation-2024-1689 p-4503db820b44041184bcc409 (cited by lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
5.3. De aangemelde instantie verricht periodieke audits om te controleren of de aanbieder het kwaliteitsbeheersysteem onderhoudt en toepast en verstrekt de aanbieder een auditverslag. In het kader van deze audits kan de aangemelde instantie aanvullende tests uitvoeren van de AI-systemen waarvoor een beoordelingscertificaat technische documentatie van de Unie is verstrekt.
BIJLAGE VIII
Informatie die moet worden verstrekt bij de registratie van AI-systemen met een hoog risico in overeenstemming met artikel 49
Afdeling A — Informatie die moet worden ingediend door aanbieders van AI-systemen met een hoog risico overeenkomstig artikel 49, lid 1
Voor wat betreft AI-systemen met een hoog risico die moeten worden geregistreerd in overeenstemming met artikel 49, lid 1, wordt de volgende informatie verstrekt en daarna actueel gehouden:
1.
de naam, het adres en de contactgegevens van de aanbieder;
2.
indien de informatie wordt ingediend door een andere persoon namens de aanbieder, de naam, het adres en de contactgegevens van die persoon;
3.
de naam, het adres en de contactgegevens van de gemachtigde, indien van toepassing;
4.
de handelsnaam van het AI-systeem, evenals eventuele aanvullende ondubbelzinnige verwijzingen waarmee het AI-systeem kan worden geïdentificeerd en getraceerd;
5.
een beschrijving van het beoogde doel van het AI-systeem en van de componenten en functies die door dit AI-systeem worden ondersteund;
6.
een basale en beknopte beschrijving van de door het systeem gebruikte informatie (data, input) en de operationele logica ervan;
7.
de status van het AI-systeem (in de handel, in gebruik, niet langer in de handel/in gebruik, teruggeroepen);
8.
```

### eu-ai-act-regulation-2024-1689 p-6f317df9ab9c2a829dd3bb3f (cited by lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
het type, het nummer en de verloopdatum van het door de aangemelde instantie verstrekte certificaat en de naam of het identificatienummer van die aangemelde instantie, indien van toepassing;
9.
een gescand exemplaar van het in punt 8 bedoelde certificaat, indien van toepassing;
10.
de lidstaten waarin het AI-systeem in de handel is gebracht, in gebruik is gesteld of op de markt in de Unie is aangeboden;
11.
een exemplaar van de in artikel 47 bedoelde EU-conformiteitsverklaring;
12.
een elektronische gebruiksaanwijzing; deze informatie wordt niet verstrekt voor AI-systemen met een hoog risico op het gebied van rechtshandhaving of migratie-, asiel- en grenstoezichtsbeheer, als bedoeld in bijlage III, punten 1, 6 en 7;
13.
een URL voor aanvullende informatie (facultatief).
Afdeling B — Informatie die moet worden ingediend door aanbieders van AI-systemen met een hoog risico overeenkomstig artikel 49, lid 2
Voor wat betreft AI-systemen met een hoog risico die moeten worden geregistreerd in overeenstemming met artikel 49, lid 2, wordt de volgende informatie verstrekt en daarna actueel gehouden:
1.
de naam, het adres en de contactgegevens van de aanbieder;
2.
indien de informatie wordt ingediend door een andere persoon namens de aanbieder, de naam, het adres en de contactgegevens van die persoon;
3.
de naam, het adres en de contactgegevens van de gemachtigde, indien van toepassing;
4.
```

### eu-ai-act-regulation-2024-1689 p-95a20ac8d1bf378c82a952e6 (cited by lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1)

```text
de handelsnaam van het AI-systeem, evenals eventuele aanvullende ondubbelzinnige verwijzingen waarmee het AI-systeem kan worden geïdentificeerd en getraceerd;
5.
een beschrijving van het beoogde doel van het AI-systeem;
6.
de voorwaarde of voorwaarden uit hoofde van artikel 6, lid 3, waaronder het AI-systeem niet wordt beschouwd als een systeem met een hoog risico;
▼M1 —————
▼B
8.
de status van het AI-systeem (in de handel, in gebruik, niet langer in de handel/in gebruik, teruggeroepen).
▼M1 —————
▼B
Afdeling C — Informatie die moet worden ingediend door gebruiksverantwoordelijken van AI-systemen met een hoog risico overeenkomstig artikel 49, lid 3
Voor wat betreft AI-systemen met een hoog risico die moeten worden geregistreerd in overeenstemming met artikel 49, lid 3, wordt de volgende informatie verstrekt en daarna actueel gehouden:
1.
de naam, het adres en de contactgegevens van de gebruiksverantwoordelijke;
2.
de naam, het adres en de contactgegevens van de persoon die namens de gebruiksverantwoordelijke informatie indient;
3.
de URL van de invoer van het AI-systeem in de EU-databank door de aanbieder ervan;
4.
```

### eu-ai-act-regulation-2024-1689 p-7a4221d1523b449dd173904c (context by lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
Artikel 48
CE-markering
1.
De CE-markering is onderworpen aan de algemene beginselen die zijn neergelegd in artikel 30 van Verordening (EG) nr. 765/2008.
2.
Voor digitaal aangeboden AI-systemen met een hoog risico wordt alleen een digitale CE-markering gebruikt als deze gemakkelijk toegankelijk is via de interface waarmee toegang wordt verkregen tot dat systeem of via een gemakkelijk toegankelijke machineleesbare code of andere elektronische middelen.
3.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op AI-systemen met een hoog risico aangebracht. Wanneer dit gezien de aard van het AI-systeem met een hoog risico niet mogelijk of niet gerechtvaardigd is, wordt de markering naargelang het geval op de verpakking of in de begeleidende documenten aangebracht.
4.
Indien van toepassing, wordt de CE-markering gevolgd door het identificatienummer van de aangemelde instantie die verantwoordelijk is voor de in artikel 43 beschreven conformiteitsbeoordelingsprocedures. Het identificatienummer van de aangemelde instantie wordt aangebracht door die instantie zelf dan wel overeenkomstig haar instructies door de aanbieder of door diens gemachtigde. Het identificatienummer wordt ook vermeld in reclamemateriaal waarin staat dat een AI-systeem met een hoog risico aan de eisen voor de CE-markering voldoet.
5.
Indien AI-systemen met een hoog risico onder andere Uniewetgeving vallen die ook betrekking heeft op het aanbrengen van de CE-markering, vermeldt de CE-markering dat de AI-systemen met een hoog risico tevens aan de voorschriften van die andere wetgeving voldoen.
```

### eu-ai-act-regulation-2024-1689 p-4610159d3ebe1733394d90a7 (cited by lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
Artikel 49
Registratie
1.
Alvorens een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van de in punt 2 van bijlage III vermelde AI-systemen met een hoog risico, in de handel te brengen of in gebruik te stellen, registreert de aanbieder of in voorkomend geval de gemachtigde zichzelf en zijn systeem in de in artikel 71 bedoelde EU-databank.
2.
Alvorens een AI-systeem in de handel te brengen of in gebruik te stellen dat naar oordeel van de aanbieder geen hoog risico inhoudt volgens artikel 6, lid 3, registreert die aanbieder of in voorkomend geval de gemachtigde zichzelf en dat systeem in de in artikel 71 bedoelde EU-databank.
3.
Alvorens een in bijlage III vermeld AI-systeem met een hoog risico in gebruik te stellen of te gebruiken, met uitzondering van de in punt 2 van bijlage III vermelde AI-systemen met een hoog risico, registreren gebruiksverantwoordelijken die overheidsinstanties, instellingen, organen of instanties van de Unie, of personen die namens hen optreden, zichzelf en selecteren zij het systeem en registreren zij het gebruik ervan in de in artikel 71 bedoelde EU-databank.
4.
Voor AI-systemen met een hoog risico als bedoeld in de punten 1, 6 en 7 van bijlage III, op het gebied van rechtshandhaving, migratie, asiel en grenstoezichtsbeheer, vindt de in de leden 1, 2 en 3 van dit artikel bedoelde registratie plaats in een beveiligd niet-openbaar gedeelte van de in artikel 71 bedoelde EU-databank en bevat deze alleen de volgende informatie, voor zover van toepassing, als bedoeld in:
a)
afdeling A, punten 1 tot en met 10, van bijlage VIII, met uitzondering van punten 6, 8 en 9;
b)
afdeling B, punten 1 tot en met 5, en punten 8 en 9 van bijlage VIII;
c)
afdeling C, punten 1, 2 en 3, van bijlage VIII;
d)
de punten 1, 2, 3 en 5 van bijlage IX.
Alleen de Commissie en de in artikel 74, lid 8, bedoelde nationale autoriteiten hebben toegang tot de respectieve in de eerste alinea van dit lid vermelde beperkt toegankelijke gedeelten van de EU-databank.
5.
```

### eu-ai-act-regulation-2024-1689 p-d8a0aac205b4891fba2c60e7 (context by lk-255f4b65-121b-48fc-9ac5-c722e33e6f15)

```text
Artikel 6
Classificatieregels voor AI-systemen met een hoog risico
1.
Ongeacht of een AI-systeem los van in de punten a) en b) bedoelde producten in de handel wordt gebracht of in gebruik wordt gesteld, wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:
a)
het AI-systeem is bedoeld om te worden gebruikt als veiligheidscomponent van een product of het AI-systeem is zelf een product dat valt onder de in bijlage I opgenomen harmonisatiewetgeving van de Unie;
b)
voor het product waarvan het AI-systeem de veiligheidscomponent op grond van punt a) vormt of voor het AI-systeem als product zelf moet een conformiteits-beoordeling door een derde partij worden uitgevoerd met het oog op het in de handel brengen of in gebruik stellen van dat product op grond van de in bijlage I opgenomen harmonisatiewetgeving van de Unie.
▼M1
1 bis.
Voor de toepassing van deze verordening, met inbegrip van lid 1 van dit artikel, worden AI-systemen die uitsluitend worden gebruikt voor niet-veiligheidsgerelateerde aspecten van bijstand aan gebruikers, optimalisering van de prestaties, efficiëntie van de dienstverlening, automatisering of gemak of kwaliteitscontrole, niet als veiligheidscomponenten aangemerkt.
1 ter.
Niettegenstaande lid 1 bis worden AI-systemen waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid in gevaar zou brengen, beschouwd als veiligheidscomponenten.
1 quater.
Een product dat uitsluitend vanwege andere risico’s dan risico’s voor de gezondheid en veiligheid, met name risico’s in verband met de verdeling van het radiospectrum of elektromagnetische interferentie die geen gevolgen hebben voor de gezondheid en veiligheid, aan een conformiteitsbeoordeling door een derde partij moet worden onderworpen, wordt niet geacht aan de voorwaarde van lid 1, punt b), te voldoen.
▼B
2.
Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd.
3.
In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt, onder meer doordat het de uitkomst van de besluitvorming niet wezenlijk beïnvloedt.
```

### eu-ai-act-regulation-2024-1689 p-7aca8284f01699e612a0c91d (cited by lk-255f4b65-121b-48fc-9ac5-c722e33e6f15)

```text
De eerste alinea is van toepassing wanneer aan een van de volgende voorwaarden is voldaan:
a)
het AI-systeem is bedoeld om een beperkte procedurele taak uit te voeren;
b)
het AI-systeem is bedoeld om het resultaat van een eerder voltooide menselijke activiteit te verbeteren;
c)
het AI-systeem is bedoeld om besluitvormingspatronen of afwijkingen van eerdere besluitvormingspatronen op te sporen en is niet bedoeld om de eerder voltooide menselijke beoordeling zonder behoorlijke menselijke toetsing te vervangen of te beïnvloeden, of
d)
het AI-systeem is bedoeld om een voorbereidende taak uit te voeren voor een beoordeling die relevant is voor de in bijlage III vermelde gebruiksgevallen.
Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert.
4.
Een aanbieder die van mening is dat een in bijlage III bedoeld AI-systeem geen hoog risico inhoudt, documenteert zijn beoordeling voordat dat systeem in de handel wordt gebracht of in gebruik wordt gesteld. Die aanbieder is onderworpen aan de registratieverplichting van artikel 49, lid 2. Op verzoek van de nationale bevoegde autoriteiten verstrekt de aanbieder de documentatie van de beoordeling.
5.
De Commissie verstrekt na raadpleging van de Europese raad voor artificiële intelligentie (de „AI-board”) en uiterlijk op 2 februari 2026 richtsnoeren voor de praktische uitvoering van dit artikel in overeenstemming met artikel 96, samen met een uitgebreide lijst van praktische voorbeelden van gebruiksgevallen van AI-systemen met een hoog risico en zonder hoog risico.
6.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om teneinde lid 3, tweede alinea, van dit artikel te wijzigen door nieuwe voorwaarden toe te voegen aan de daarin vastgelegde voorwaarden, of door hen te wijzigen, indien er concrete en betrouwbare bewijzen zijn voor het bestaan van AI-systemen die onder het toepassingsgebied van bijlage III vallen, maar die geen significant risico inhouden op schade voor de gezondheid, veiligheid of grondrechten van natuurlijke personen.
7.
De Commissie stelt overeenkomstig artikel 97 gedelegeerde handelingen vast om lid 3, tweede alinea, van dit artikel te wijzigen door de daarin vastgelegde voorwaarden te schrappen, indien er concrete en betrouwbare aanwijzingen zijn dat dit noodzakelijk is om het in deze verordening bepaalde niveau van bescherming van de gezondheid, de veiligheid en de grondrechten te behouden.
8.
Overeenkomstig de leden 6 en 7 van dit artikel vastgestelde wijzigingen van de in lid 3, tweede alinea, vastgelegde voorwaarden doen geen afbreuk aan het in deze verordening bepaalde algemene niveau van bescherming van de gezondheid, de veiligheid en de grondrechten, en zorgen voor samenhang met de op grond van artikel 7, lid 1, vastgestelde gedelegeerde handelingen en houdenrekening met markt- en technologische ontwikkelingen.
```

### eu-ai-act-regulation-2024-1689 p-20153e11ac2ce5ce0a22e222 (context by lk-255f4b65-121b-48fc-9ac5-c722e33e6f15)

```text
Artikel 7
Wijzigingen in bijlage III
1.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen tot wijziging van bijlage III door hieraan gebruiksgevallen van AI-systemen met een hoog risico toe te voegen of te wijzigen wanneer aan beide van de volgende voorwaarden is voldaan:
a)
de AI-systemen zijn bedoeld om te worden gebruikt op een van de gebieden als bedoeld in bijlage III;
b)
de AI-systemen vormen een risico op schade voor de gezondheid en veiligheid, of nadelige effecten op de grondrechten, en dat risico is gelijk aan of groter dan het risico op schade of nadelige effecten dat wordt gevormd door de AI-systemen met een hoog risico die reeds zijn opgenomen in bijlage III.
2.
Bij de beoordeling van de voorwaarde van lid 1, punt b), houdt de Commissie rekening met de volgende criteria:
a)
het beoogde doel van het AI-systeem;
b)
de mate waarin een AI-systeem is gebruikt of waarschijnlijk zal worden gebruikt;
c)
de aard van en de hoeveelheid gegevens die het AI-systeem verwerkt en gebruikt, met name of bijzondere categorieën persoonsgegevens worden verwerkt;
d)
de mate waarin het AI-systeem autonoom handelt en de mogelijkheid voor een mens om beslissingen of aanbevelingen die tot schade kunnen leiden terzijde te schuiven;
e)
de mate waarin het gebruik van een AI-systeem reeds schade voor de gezondheid en veiligheid of nadelige effecten op de grondrechten heeft veroorzaakt of aanleiding heeft gegeven tot aanzienlijke zorgen in verband met de waarschijnlijkheid van dergelijke schade of nadelige effecten, zoals aangetoond bijvoorbeeld door verslagen of gedocumenteerde beweringen die zijn ingediend bij de nationale bevoegde autoriteiten of, in voorkomend geval, door andere verslagen;
```

### eu-ai-act-regulation-2024-1689 p-74dfb16b1b6b7e85b818af70 (context by lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
9.
Indien instellingen, organen of instanties van de Unie binnen het toepassingsgebied van deze verordening vallen, treedt de Europese Toezichthouder voor gegevensbescherming op als de bevoegde autoriteit voor het toezicht daarop.
HOOFDSTUK VIII
EU-DATABANK VOOR AI-SYSTEMEN MET EEN HOOG RISICO
```

### eu-ai-act-regulation-2024-1689 p-f9586dd430c274c30d44e9b3 (cited by lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
Artikel 71
EU-databank voor in bijlage III vermelde AI-systemen met een hoog risico
1.
De Commissie zorgt in samenwerking met de lidstaten voor het opzetten en onderhouden van een EU-databank met de in de leden 2 en 3 van dit artikel bedoelde informatie betreffende in artikel 6, lid 2, bedoelde AI-systemen met een hoog risico die overeenkomstig de artikelen 49 en 60 zijn geregistreerd en AI-systemen die niet als AI-systemen met een hoog risico worden beschouwd op grond van artikel 6, lid 3, en die zijn geregistreerd overeenkomstig artikel 6, lid 4 en artikel 49. Bij het vaststellen van de functionele specificaties van een dergelijke databank raadpleegt de Commissie de deskundigen ter zake, en bij het bijwerken van die functionele specificaties raadpleegt de Commissie de AI-board.
2.
De in afdelingen A en B van bijlage VIII vermelde gegevens worden in de EU-databank ingevoerd door de aanbieder of, in voorkomend geval, de gemachtigde.
3.
De in afdeling C van bijlage VIII vermelde gegevens worden in de EU-databank ingevoerd door de gebruiksverantwoordelijke die, overeenkomstig artikel 49, leden 3 en 4, een overheidsinstantie, agentschap of orgaan is of namens hen optreedt.
4.
Uitgezonderd voor het in artikel 49, lid 4, en artikel 60, lid 4, punt c), bedoelde deel is de informatie in de overeenkomstig artikel 49 geregistreerde EU-databank op gebruikersvriendelijke wijze openbaar toegankelijk. De informatie moet gemakkelijk te doorzoeken en machineleesbaar zijn. De overeenkomstig artikel 60 geregistreerde informatie is alleen toegankelijk voor markttoezichtautoriteiten en de Commissie, tenzij de aanbieder of potentiële aanbieder toestemming heeft gegeven om de informatie ook toegankelijk te maken voor het publiek.
5.
De EU-databank bevat alleen persoonsgegevens voor zover die nodig zijn voor het verzamelen en verwerken van informatie overeenkomstig deze verordening. Die informatie bevat de namen en contactgegevens van natuurlijke personen die verantwoordelijk zijn voor de registratie van het systeem en wettelijk gemachtigd zijn de aanbieder of de gebruiksverantwoordelijke, naargelang het geval, te vertegenwoordigen.
6.
De Commissie is voor de EU-databank de verantwoordelijke voor de verwerking. Zij stelt adequate technische en administratieve ondersteuning ter beschikking van aanbieders, potentiële aanbieders en gebruiksverantwoordelijken. De EU-databank voldoet aan de toepasselijke toegankelijkheidseisen.
HOOFDSTUK IX
MONITORING NA HET IN DE HANDEL BRENGEN, INFORMATIE-UITWISSELING EN MARKTTOEZICHT
AFDELING 1
Monitoring na het in de handel brengen
```

### eu-ai-act-regulation-2024-1689 p-f0bf8f68d9a2de96645ee720 (context by lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
Artikel 72
Monitoring door aanbieders na het in de handel brengen en plan voor monitoring na het in de handel brengen voor AI-systemen met een hoog risico
1.
Aanbieders moeten een systeem voor monitoring na het in de handel brengen vaststellen en documenteren op een manier die evenredig is aan de aard van de AI-technologieën en de risico’s van het AI-systeem met een hoog risico.
2.
Het systeem voor monitoring na het in de handel brengen verzamelt, documenteert en analyseert actief en systematisch relevante data die door gebruiksverantwoordelijken kunnen zijn verstrekt of via andere bronnen kunnen zijn verzameld, over de prestaties van AI-systemen met een hoog risico gedurende hun hele levensduur, en die de aanbieder in staat stellen na te gaan of AI-systemen blijvend voldoen aan de in hoofdstuk III, afdeling 2, vermelde voorschriften. In voorkomend geval omvat de monitoring na het in de handel brengen een analyse van de interactie met andere AI-systemen. Deze verplichting geldt niet voor gevoelige operationele gegevens van gebruiksverantwoordelijken die rechtshandhavingsinstanties zijn.
▼M1
3.
Het systeem voor monitoring na het in de handel brengen, is gebaseerd op een plan voor monitoring na het in de handel brengen. Het plan voor monitoring na het in de handel brengen, maakt deel uit van de in bijlage IV bedoelde technische documentatie. De Commissie stelt uiterlijk op 2 september 2027 richtsnoeren vast, met inbegrip van een model, voor het plan voor monitoring na het in de handel brengen en houdt daarbij zoveel mogelijk rekening met het advies van de AI-board.
▼B
4.
Voor AI-systemen met een hoog risico die onder de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie vallen, hebben aanbieders, indien er krachtens die wetgeving reeds een systeem en een plan voor monitoring na het in de handel brengen zijn vastgesteld, ten behoeve van de consistentie, ter vermijding van doublures en om extra lasten tot een minimum te beperken, de keuze om de noodzakelijke in de leden 1, 2 en 3 beschreven elementen te integreren, met gebruikmaking van het in lid 3 bedoelde model, in systemen en plannen die reeds bestaan op grond van die wetgeving, mits dat een gelijkwaardig beschermingsniveau garandeert.
De eerste alinea van dit lid is ook van toepassing op in punt 5 van bijlage III bedoelde aI-systemen met een hoog risico die in de handel worden gebracht of in gebruik worden gesteld door financiële instellingen waarvoor krachtens het Unierecht inzake financiële diensten vereisten met betrekking tot hun interne governance, regelingen of processen gelden.
AFDELING 2
Delen van informatie over ernstige incidenten
```

### eu-ai-act-regulation-2024-1689 p-673468fe55f099a96234de16 (cited by lk-255f4b65-121b-48fc-9ac5-c722e33e6f15, lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1)

```text
een samenvatting van de bevindingen van de overeenkomstig artikel 27 uitgevoerde effectbeoordeling op het gebied van de grondrechten;
5.
een samenvatting van de gegevensbeschermingeffectbeoordeling die is uitgevoerd overeenkomstig artikel 35 van Verordening (EU) 2016/679 of artikel 27 van Richtlijn (EU) 2016/680, als nader bepaald in artikel 26, lid 8, van deze verordening, indien van toepassing.
BIJLAGE IX
Informatie die moet worden ingediend bij de registratie van de in bijlage III vermelde AI-systemen met een hoog risico, met betrekking tot tests onder reële omstandigheden overeenkomstig artikel 60
Wat betreft tests onder reële omstandigheden die moeten worden geregistreerd in overeenstemming met artikel 60, wordt de volgende informatie verstrekt en daarna up-to-date gehouden:
1.
een Uniebreed uniek identificatienummer van de tests onder reële omstandigheden;
2.
ee naam en de contactgegevens van de aanbieder of potentiële aanbieder en van de gebruiksverantwoordelijken die betrokken zijn bij de tests onder reële omstandigheden;
3.
een korte beschrijving van het AI-systeem, het beoogde doel ervan en andere informatie die nodig is voor de identificatie van het systeem;
4.
een samenvatting van de voornaamste kenmerken van het plan voor de tests onder reële omstandigheden;
5.
informatie over het opschorten of beëindigen van tests onder reële omstandigheden.
BIJLAGE X
Wetgevingshandelingen van de Unie over grootschalige IT-systemen in de ruimte van vrijheid, veiligheid en recht
1. Schengeninformatiesysteem
a)
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b2ce302adbbd2f976e6f4d26 (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 16. § 1. De regels, vermeld in artikel 15, gelden niet als er een bijzondere parkeerregeling is voor personen met een gemeentelijke parkeerkaart.
In het geval, vermeld in het eerste lid, wordt de gemeentelijke parkeerkaart duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
In het geval, vermeld in het eerste lid, vervangt een gemeentelijke parkeerkaart de parkeerschijf als het gebruik van een parkeerschijf verplicht is.
§ 2. De regels, vermeld in artikel 15, gelden niet voor de voertuigen die worden gebruikt door personen met een handicap, als een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document is aangebracht.
In het geval, vermeld in het eerste lid, wordt de parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
In het geval, vermeld in het eerste lid, vervangt een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document de parkeerschijf als het gebruik daarvan verplicht is.
In het geval, vermeld in het eerste lid, kan een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document alleen worden gebruikt als de titularis ervan wordt vervoerd in het voertuig dat wordt geparkeerd of als de titularis ervan zelf dat voertuig bestuurt.
§ 3. De regels, vermeld in artikel 15, gelden niet voor voertuigen die geparkeerd staan voor de inrit van eigendommen, als het kenteken van het voertuig leesbaar op de inrit is aangebracht.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-e1483b934767d3b19ea2a7a5 (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 17. Het is verboden om op de openbare weg:
1° motorvoertuigen die niet meer kunnen rijden en aanhangwagens langer dan vierentwintig uur na elkaar te laten parkeren;
2° binnen de bebouwde kommen auto's, slepen en aanhangwagens met een maximale toegelaten massa van meer dan 7,5 ton langer dan acht uur na elkaar te laten parkeren, behalve op de plaatsen waar het verkeersbord E9 of het verkeersbord E9 met onderbord is aangebracht;
3° reclamevoertuigen langer dan drie uur na elkaar te laten parkeren.
Onderafdeling 2. - Betalend parkeren
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-a8a008e66fd5a1d3ccb91c78 (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 18. Het betalend parkeren geldt alleen:
1° op de plaatsen waar een parkeermeter of parkeerautomaat is aangebracht;
2° op de plaatsen aangeduid door een verkeersbord E9, dat is aangevuld met het symbool van het betalend parkeren (M23);
3° binnen een zone afgebakend door borden E9 met zonale geldigheid, die zijn aangevuld met het symbool van het betalend parkeren (M23).
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43, lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43, lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43, lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-c3f1947af061f67c2e1e7d7f (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43, lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
- Om de coherentie te waarborgen tussen het federale regelgevende kader en het Vlaams verkeersreglement, en om rechtsonzekerheid te vermijden die zou ontstaan door een uiteenlopende inwerkingtreding, is het aangewezen de datum van inwerkingtreding van het Vlaams verkeersreglement overeenkomstig aan te passen aan het uitstel van de inwerkingtreding van het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg tot 1 juni 2027.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Mobiliteit, Openbare Werken, Havens en Sport.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-e76976572aeebbd8240d5fb6 (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43, lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
ART 1. (vanaf 2026-07-20)
In artikel 62 van het besluit van de Vlaamse Regering van 19 juli 2024 tot vaststelling van het Vlaams verkeersreglement wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-11487f03f7ac0f1d22812b56 (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43, lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
ART 2. (vanaf 2026-07-20)
De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor de weggebonden mobiliteit en het weggebonden transport, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-744580074a94b9e2d2a27771 (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Artikel 1. Dit besluit geldt binnen het Vlaamse Gewest voor het verkeer op de openbare weg en het gebruik ervan.
Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit.
Afdeling 2. - Definities
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ef7342bb6ef4a67ffe9c3007 (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 2. In dit besluit wordt verstaan onder:
1° gemeentelijke parkeerkaart: een kaart die de gemeente uitreikt en die de houder ervan recht geeft op een bijzondere parkeerregeling conform een reglement dat de gemeente vaststelt;
2° koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
3° koninklijk besluit van 10 oktober 1974: het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen;
4° koninklijk besluit van 3 juni 2024: het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024.
HOOFDSTUK 2. - Bevoegde personen en signaalgevers
Afdeling 1. - Bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-12aea6a5af80fb8c9fb45508 (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 3. Onverminderd de bevoegdheid van andere personen, zijn de volgende personen bevoegd om toezicht uit te oefenen op de naleving van dit besluit:
1° de personeelsleden die zijn aangewezen voor het toezicht op de openbare weg;
2° de wegeninspecteurs, vermeld in artikel 16 van het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport;
3° de personeelsleden die de Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, aanwijst ;
4° de personeelsleden van het Agentschap voor Natuur en Bos die zijn aangewezen voor het toezicht op de domeinbossen, voor de minder belangrijke openbare wegen die binnen de domeinbossen liggen, vermeld in artikel 12septies, § 2, tweede lid, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, en artikel 4, punt 10, van het Bosdecreet van 13 juni 1990;
5° het personeel van de maatschappijen voor het geregeld openbaar vervoer, die bekleed zijn met een mandaat van gerechtelijke politie, bij de uitoefening van hun dienst;
6° de veldwachters, vermeld in artikel 61 van het Veldwetboek;
7° het personeel dat is aangesteld om de bruggen die in de openbare weg liggen te bedienen en te bewaken, voor het verkeer op die bruggen en in de nabijheid ervan.
In het eerste lid, 4°, wordt verstaan onder Agentschap voor Natuur en Bos: het Agentschap, vermeld in artikel 29, § 1, 4°, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie.
```

### public-road-code-royal-decree-2024 p-1f32c1e63386cb9977778baa (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
a) elk tweewielig voertuig, met uitsluiting van de bromfietsen klasse A en van de gemotoriseerde voortbewegingstoestellen, met een door de constructie bepaalde maximumsnelheid van ten hoogste 45 km/u en met de volgende kenmerken:
- een cilinderinhoud van ten hoogste 50 cm3 met een netto-maximumvermogen van ten hoogste 4 kW indien het een motor met inwendige verbranding betreft, of
- een nominaal continu maximumvermogen van ten hoogste 4 kW indien het een elektrische motor betreft;
b) elk drie- of vierwielig voertuig, met uitsluiting van de bromfietsen klasse A, met een door de constructie bepaalde maximumsnelheid van ten hoogste 45 km/u en met de volgende kenmerken:
- een cilinderinhoud van ten hoogste 50 cm3 met een netto-maximumvermogen van ten hoogste 4 kW indien het een motor met elektrische ontsteking betreft, of
- een netto-maximumvermogen van ten hoogste 4 kW indien het een motor met compressieontsteking betreft, of
- een nominaal continu maximumvermogen van ten hoogste 4 kW indien het een elektrische motor betreft.
Voor vierwielige bromfietsen met een gesloten bestuurders- en passagiersruimte die maximaal van drie zijden toegankelijk is, bedraagt het netto-maximumvermogen of het nominaal continu maximumvermogen ten hoogste 6 kW;
3° ofwel een speedpedelec of bromfiets klasse P, dit wil zeggen elk tweewielig voertuig met pedalen, met uitsluiting van [1 ...]1 rijwielen, met een hulpaandrijving met als hoofddoel trapondersteuning waarvan de aandrijfkracht wordt onderbroken bij een voertuigsnelheid van maximum 45 km/u, en met de volgende kenmerken:
- een cilinderinhoud van ten hoogste 50 cm3 met een netto-maximumvermogen van ten hoogste 4 kW indien het een motor met inwendige verbranding betreft;
- een nominaal continu maximumvermogen van ten hoogste 4 kW indien het een elektrische motor betreft.
De maximale massa in rijklare toestand is beperkt tot 270 kg voor de driewielige bromfietsen en tot 425 kg voor de vierwielige bromfietsen; voor de elektrische voertuigen geldt die massa evenwel zonder de batterijen.
Drie- en vierwielige bromfietsen zijn uitgerust met maximaal twee zitplaatsen, inclusief de bestuurderszitplaats.
[1 De speedpedelecs worden gelijkgesteld met motorvoertuigen.]1
De driewielige bromfiets met twee wielen die op dezelfde as zijn gemonteerd en waarvan de afstand tussen de middens van de contactvlakken van deze wielen met de grond kleiner is dan 0,46 m, wordt beschouwd als bromfiets met twee wielen.
Bevestiging van een aanhangwagen aan een bromfiets brengt geen wijziging in de classificatie van dit voertuig.
[1 De niet bereden bromfiets met een breedte van maximum 1 meter wordt niet als voertuig beschouwd.]1
26. Motorfiets: elk tweewielig motorvoertuig met of zonder zijspanwagen en dat niet beantwoordt aan de bepaling van het gemotoriseerd voortbewegingstoestel of van de bromfiets.
Bevestiging van een aanhangwagen aan een motorfiets brengt geen wijziging in de classificatie van dit voertuig.
27. Driewieler met motor: elk driewielig motorvoertuig dat niet beantwoordt aan de bepaling van het gemotoriseerd voortbewegingstoestel of van de bromfiets en waarvan de maximale massa in rijklare toestand niet meer dan 1.000 kg bedraagt.
```

### public-road-code-royal-decree-2024 p-58768afad98d2f34d6656904 (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
De driewielers met motor met twee wielen die op dezelfde as zijn gemonteerd en waarvan de afstand tussen de middens van de contactvlakken van deze wielen met de grond kleiner is dan 0,46 m worden gelijkgesteld met motorfietsen.
Bevestiging van een aanhangwagen aan een driewieler met motor brengt geen wijziging in de classificatie van dit voertuig.
De bestuurders van driewielers met motor, uitgezonderd deze bedoeld in het tweede lid, worden gelijkgesteld met bestuurders van auto's.
28. Vierwieler met motor: elk vierwielig motorvoertuig dat niet beantwoordt aan de bepaling van het gemotoriseerd voortbewegingstoestel of van de bromfiets, met een massa in rijklare toestand van ten hoogste 450 kg of 600 kg voor voertuigen gebruikt voor het goederenvervoer. Voor de elektrische voertuigen geldt die massa zonder de batterijen.
Bevestiging van een aanhangwagen aan een vierwieler met motor brengt geen wijziging in de classificatie van dit voertuig.
De bestuurders van vierwielers met motor worden gelijkgesteld met bestuurders van auto's.
29. Auto: elk motorvoertuig, dat niet beantwoordt aan de bepaling van het gemotoriseerd voortbewegingstoestel, van de bromfiets, van de motorfiets en van de drie- en van de vierwieler met motor.
30. Personenauto: elke auto ontworpen en gebouwd voor het vervoer van personen met ten hoogste acht plaatsen, zonder die van de bestuurder.
31. Auto voor dubbelgebruik: elke auto ontworpen en gebouwd voor het vervoer van personen en goederen met ten hoogste acht plaatsen, zonder die van de bestuurder.
32. Minibus: elke auto ontworpen en gebouwd voor het vervoer van personen met ten hoogste acht plaatsen, zonder die van de bestuurder, en die voorzien is van een koetswerk van hetzelfde type als dat van bestelwagens of autobussen.
33. Kampeerwagen: elke auto met tenminste vier wielen, ontworpen en gebouwd voor het vervoer van passagiers, waarvan de constructie een woonaccommodatie omvat die ten minste bestaat uit de volgende uitrustingen:
1° zitplaatsen en een tafel;
2° slaapaccommodatie die al of niet met behulp van de zitplaatsen kan worden gecreëerd;
3° kookgelegenheid;
4° en opbergfaciliteiten.
Deze uitrusting moet vast zijn bevestigd; de tafel mag echter zodanig zijn ontworpen dat zij gemakkelijk opklapbaar is.
34. Bestelwagen: elke auto ontworpen en gebouwd voor het vervoer van goederen waarvan de maximale toegelaten massa 3.500 kg niet overschrijdt.
[1 Motorvoertuigen die geheel worden aangedreven door elektriciteit of waterstof, zoals bedoeld in de lijst van alternatieve brandstoffen gedefinieerd in artikel 2, a) en b) van Richtlijn 96/53/EG, en die zijn goedgekeurd overeenkomstig Verordening (EU) 2018/858, met een maximale toegelaten massa van meer dan 3 500 kg maar niet meer dan 4 250 kg worden gelijkgesteld met een bestelwagen, behalve voor de toepassing van het bord C21.]1
35. Autobus: elke auto ontworpen en gebouwd voor het vervoer van zittende en staande passagiers met meer dan acht zitplaatsen, die van de bestuurder niet meegerekend.
36. Autocar: elke auto ontworpen en gebouwd voor het vervoer van uitsluitend zittende passagiers met meer dan acht zitplaatsen, die van de bestuurder niet meegerekend.
```

### public-road-code-royal-decree-2024 p-24475874ed3016d83e0b6570 (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
37. Vrachtauto: elke auto ontworpen en gebouwd voor het vervoer van goederen waarvan de maximale toegelaten massa 3.500 kg overschrijdt.
38. Trekkend voertuig: elke auto ontworpen en gebouwd voor het trekken van een [1 aanhangwagen]1.
39. Aanhangwagen: elk voertuig dat bestemd is om door een ander te worden voortbewogen.
40. Oplegger: elke aanhangwagen zonder vooras, waarvan het voorste gedeelte steunt op het trekkend voertuig door middel van een specifiek dragende koppeling.
41. Kampeeraanhangwagen: elke aanhangwagen die gebouwd of omgebouwd is voor het verblijf van personen en waarvan de binneninrichting blijvend aan het koetswerk bevestigd is.
42. Landbouwvoertuig: elk landbouw- of bosbouwvoertuig op wielen of rupsbanden, met motor, ten minste twee assen en een door de constructie bepaalde maximumsnelheid van ten minste 6 km/u, dat voornamelijk voor tractiedoeleinden is bestemd en in het bijzonder is ontworpen voor het trekken, duwen, dragen of in beweging brengen van bepaalde verwisselbare uitrustingsstukken die voor gebruik in de land- of bosbouw zijn bestemd, of voor het trekken van aanhangwagens of uitrustingsstukken voor de land- of bosbouw; het kan zijn aangepast om een lading te vervoeren voor landbouw- of bosbouwdoeleinden en kan zijn uitgerust met één of meer zitplaatsen voor passagiers.
43. Prioritair voertuig: elk voertuig uitgerust met een of meerdere blauwe knipperlichten en een speciaal geluidstoestel.
44. Sleep: elke groep voertuigen die aan elkaar gekoppeld zijn met het doel door één en dezelfde kracht te worden voortbewogen.
45. Folkloristische voertuig: elk voertuig dat uitsluitend bestemd is voor folkloristische manifestaties en slechts bij uitzondering op de openbare weg komt ofwel ter gelegenheid van een toegelaten folkloristische manifestatie, of op de weg er naartoe ofwel voor proefritten met het oog op die manifestatie.
46. Passagiersruimte: het oorspronkelijk of door ombouw voor het vervoer van de bestuurder en de passagiers ingerichte deel van het voertuig en voorzien van zijdelingse bescherming of een dak.
III - Andere definities:
47. Stilstaan: het stilstaan van een voertuig voor een tijdspanne die nodig is voor het in- of uitstappen van personen of voor het laden of lossen van goederen.
48. Parkeren: het stilstaan van een voertuig voor een langere tijdspanne dan nodig is voor het in- of uitstappen van personen of voor het laden of lossen van goederen. Tanken of de batterij van een elektrisch of hybride elektrisch voertuig opladen wordt beschouwd als parkeren.
49. Deelvoertuig: voertuigen gebruikt via een vereniging of een vennootschap voor deelvoertuigen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop.
50. Voertuigen voor het geregeld openbaar vervoer: de voertuigen van de exploitanten die overeenkomstig Verordening (EG) nr. 1370/2007 van het Europees Parlement en de Raad van 23 oktober 2007 betreffende het openbaar personenvervoer per spoor en over de weg en tot intrekking van Verordening (EEG) nr. 1191/69 van de Raad en Verordening (EEG) nr. 1107/70 van de Raad zijn belast met een openbare dienstverplichting en die worden ingezet voor het geregeld openbaar vervoer van personen of de voertuigen die belast zijn met het toezicht, controle of onderhoud ervan.
51. [1 Parkeerkaart: een kaart die de houder ervan recht geeft op een bijzondere parkeerregeling, zoals voor onder meer bewoners, deelvoertuigen, personen met een handicap. De minister bevoegd voor personen met een handicap duidt de personen aan die de parkeerkaart voor personen met een handicap kunnen bekomen en de overheden die bevoegd zijn om ze af te geven; hij bepaalt er het model van, alsmede de modaliteiten van afgifte en van intrekking. Het document dat in een ander land door de bevoegde overheid van dat land aan personen met een handicap wordt afgegeven, wordt hiermee gelijkgesteld.]1
52. Plaatselijk verkeer of plaatselijke bediening:
1° de voertuigen van de bewoners en hun bezoekers, de voertuigen die er leveren en de voertuigen van en naar de aanliggende percelen;
2° de voertuigen voor het geregeld openbaar vervoer en de voertuigen gebruikt voor schoolvervoer;
3° de voertuigen voor het wegruimen van vuilnis;
```

### public-road-code-royal-decree-2024 p-c7a7b8d006cd5d5b17c94d0f (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
4° de voertuigen die dienen voor een werk op die openbare weg;
5° de prioritaire voertuigen;
6° rijwielen, speedpedelecs en [1 trek, -last of rijdieren]1;
7° de begeleidende voertuigen van een groep;
8° de voertuigen voor toezicht, controle en onderhoud van het wegennet, als de aard van hun opdracht het vereist.
53. Technisch reglement van de auto's: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen.
54. Technisch reglement van de bromfietsen en motorfietsen: het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen.
55. Lading: elk goed of materiaal dat door een voertuig wordt vervoerd.
56. Maximaal toegelaten massa (MTM): de maximale totale massa van het voertuig, bepaald volgens de weerstand van de onderdelen van het chassis overeenkomstig de voorschriften van het technisch reglement van de auto's.
57. Eigen massa: de massa van een rijklaar voertuig met carrosserie, uitrusting en toebehoren, dat brandstof, water en smeerolie heeft ingenomen, echter zonder inbegrip van de vervoerde personen of goederen.
58. Lege massa [1 ...]1: de eigen massa van het voertuig[1 ...]1 met de aanvullende uitrusting voor zijn normaal gebruik, alsook met de reglementaire uitrusting, met uitzondering van bijkomende benodigdheden.
59. Massa in beladen toestand (MBT): het geheel van de eigen massa van het voertuig en van de massa van zijn lading, van de bestuurder en van elke andere vervoerde persoon.
60. [1 Reddingsstrook: de vrije ruimte tussen twee rijstroken in een file.]1
----------
(1)<KB 2026-06-30/09, art. 1, 002; Inwerkingtreding : 16-07-2026>
HOOFDSTUK 2. - Bevoegde personen en signaalgevers.
```

### public-road-code-royal-decree-2024 p-bfbcceeb26912ed24f025c9f (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43, lk-965c3bc8-6927-4300-a8a6-944ea125e4b8, lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1, lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

```text
Art. 85.Overgangsbepalingen.
§ 1. De verkeerstekens bedoeld in het koninklijk besluit van 1 december 1975 betreffende de politie over het wegverkeer en het gebruik van de openbare weg worden tot 1 januari 2045 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit.
§ 2. [1 In afwijking van § 1, de verkeersborden F17, F18 en de wegmarkeringen die overeenstemmen met de artikelen 72.5 en 72.6 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, behouden hun betekenis tot 1 juni 2030. De voertuigen die gebruikt worden voor het schoolvervoer en de taxi's mogen gebruik maken van de busbanen tot 1 juni 2030, ook wanneer dit niet is vermeld op het bord dat de busbaan aanduidt.]1
§ 3. In afwijking van § 1, de verkeersborden F111 en F113 met een zonale geldigheid of met de vermelding "Fietsstraat" die overeenstemmen met het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, worden tot 1 januari 2035 geacht dezelfde betekenis te hebben als de respectievelijke verkeerstekens in dit besluit.
----------
(1)<KB 2026-06-30/09, art. 57, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-72333dac1a20a6467933c6d7 (cited by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43, lk-965c3bc8-6927-4300-a8a6-944ea125e4b8, lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1, lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

```text
Art. 86.Inwerkingtreding.
Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<KB 2026-06-30/09, art. 58, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-ddaf971596f2871fb3751c4a (context by lk-37120b31-b638-4e78-bfa9-6b0f24cf97c9, lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43, lk-965c3bc8-6927-4300-a8a6-944ea125e4b8, lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1, lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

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

### flemish-traffic-regulation-government-decree-2024-07-19 p-003eca83c7e198d963db56df (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 13. Als een motorfietser sneller rijdt tussen twee rijstroken of files dan de voertuigen die stoppen of traag rijden in die rijstroken of files, rijdt de motorfietser niet sneller dan 50 km/u en is het snelheidsverschil tussen de motorfietser en de voertuigen die zich in die rijstroken of files bevinden, niet meer dan 20 km/u.
Afdeling 3. - Parkeren met beperkte parkeertijd, betalend parkeren en parkeren op voorbehouden plaatsen
Onderafdeling 1. - Parkeren met beperkte parkeertijd
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b7cb2155b23c965f37f6604c (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 14. De beperkte parkeertijd geldt alleen:
1° op de plaatsen aangeduid door een verkeersbord E9, dat is aangevuld met het symbool van de parkeerschijf (M25);
2° binnen een zone afgebakend door verkeersborden E9 met zonale geldigheid, die zijn aangevuld met het symbool van de parkeerschijf (M25).
Tenzij afwijkende voorwaarden zijn aangebracht op de signalisatie, geldt de beperkte parkeertijd op werkdagen van 9 uur tot 18 uur en voor een maximum vergunde parkeerduur van twee uur.
In het tweede lid wordt verstaan onder werkdag: elke dag, uitgezonderd zondag en de wettelijke feestdagen, vermeld in artikel 1, eerste lid, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-9edebcbea145579c61781777 (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 15. § 1. Als de beperkte parkeertijd geldt, is het parkeren van auto's, vierwielige bromfietsen en drie- en vierwielers met motor alleen toegestaan als op het voertuig een parkeerschijf is aangebracht.
De parkeerschijf wordt duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerschijf op het voorste gedeelte van het voertuig aangebracht.
§ 2. Als de beperkte parkeertijd geldt, plaatst de bestuurder de pijl van de parkeerschijf op het streepje dat volgt op het tijdstip van aankomst.
De aanduidingen van de parkeerschijf mogen niet worden gewijzigd voor het voertuig de parkeerplaats heeft verlaten.
Het is verboden om onjuiste aanduidingen op de parkeerschijf te laten verschijnen.
§ 3. Het voertuig verlaat de parkeerplaats uiterlijk bij het verstrijken van de vergunde parkeerduur.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-908e323813b6c59e95cc188f (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 19. § 1. Op plaatsen met parkeermeters of parkeerautomaten wordt geparkeerd op de wijze en onder de voorwaarden die op die toestellen zijn vermeld.
Als de parkeermeter of parkeerautomaat buiten gebruik is, wordt de parkeerschijf gebruikt conform artikel 15.
Als meer dan één motorfiets wordt geparkeerd binnen een afgebakend parkeervak dat is bedoeld voor één auto, moet voor dat parkeervak maar één keer worden betaald.
§ 2. In afwijking van paragraaf 1 kan het betalend parkeren ook op andere wijzen en onder andere voorwaarden gebeuren, die ter plaatse worden aangeduid.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5fb2cb7002d4127b641444e0 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 20. § 1. De regels, vermeld in artikel 19, gelden niet als een bijzondere parkeerregeling is voorzien voor personen met een gemeentelijke parkeerkaart.
In het geval, vermeld in het eerste lid, wordt de gemeentelijke parkeerkaart duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
§ 2. De regels, vermeld in artikel 19, gelden niet als er een bijzondere parkeerregeling is voor de voertuigen die worden gebruikt door personen met een handicap, als een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document is aangebracht.
In het geval, vermeld in het eerste lid, wordt de parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
In het geval, vermeld in het eerste lid, kan de parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document alleen worden gebruikt als de titularis ervan wordt vervoerd in het voertuig dat wordt geparkeerd of als de titularis ervan zelf dat voertuig bestuurt.
Onderafdeling 3. - Parkeren op voorbehouden plaatsen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-dbd99fb35f9a59b2b69afd5c (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 22. § 1. Bij het parkeren op de parkeerplaatsen voorbehouden voor personen met een gemeentelijke parkeerkaart wordt de gemeentelijke parkeerkaart duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
§ 2. Bij het parkeren op de parkeerplaatsen voorbehouden voor personen met een handicap, zoals bedoeld in artikel 21, 1°, j), van koninklijk besluit van 3 juni 2024 wordt de parkeerkaart voor personen met een handicap of het daarmee gelijkgesteld document duidelijk zichtbaar op de binnenkant van het voertuig, of als er geen voorruit is, op het voorste gedeelte van het voertuig aangebracht.
De parkeerkaart voor personen met een handicap of het daarmee gelijkgesteld document mag alleen worden gebruikt wanneer de titularis er van wordt vervoerd in het voertuig dat wordt geparkeerd of wanneer hij zelf dat voertuig bestuurt.
Onderafdeling 4. - Bijzondere bepalingen over parkeren
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-9f51124a03406ec6396b84fa (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 23. Bij gebruik van een elektronisch toezichtsysteem op basis van het kenteken van het voertuig wordt de bijzondere parkeerregeling voor beperkte parkeertijd, betalend parkeren of parkeren op voorbehouden plaatsen gecontroleerd op basis van de kentekenplaat van het voertuig en hoeft er geen gemeentelijke parkeerkaart, parkeerkaart voor personen met een handicap of het daarmee gelijkgesteld document te worden aangebracht.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-00d62f1fffe99b1b2e9a24eb (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 24. Bij overtreding van de bepalingen van afdeling 3 kan het voertuig met een wielklem worden geïmmobiliseerd.
Onderafdeling 5. - Model van de parkeerschijf en de gemeentelijke parkeerkaart
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-0b92dc41e6055b2e204862a2 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Afdeling 3. - Prioritaire voertuigen en voertuigen van bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-65e16fc07833258e45481ac0 (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 48. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-a164929194ad5925de1c17d5 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 49. De bepalingen, vermeld in artikel 30 tot en met 34 en artikel 43, zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
```

### public-road-code-royal-decree-2024 p-afe98cd1c4deaa6d5c65484f (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
c) elektrische rolwagens voor personen met een verminderde mobiliteit;
d) zelf balancerende elektrische toestellen;
3° de gebruikers van niet-gemotoriseerde voortbewegingstoestellen waarmee niet sneller dan stapvoets wordt gereden, worden gelijkgesteld met voetgangers.
De gebruikers van niet-gemotoriseerde voortbewegingstoestellen waarmee sneller dan stapvoets wordt gereden, worden gelijkgesteld met fietsers;
4° De gebruikers van gemotoriseerde voortbewegingstoestellen worden gelijkgesteld met fietsers.
Echter, de personen met een verminderde mobiliteit die gemotoriseerde voortbewegingstoestellen gebruiken en waarmee niet sneller dan stapvoets wordt gereden, worden gelijkgesteld met voetgangers;
5° de gemotoriseerde voortbewegingstoestellen worden niet gelijkgesteld met motorvoertuigen.
[1 6° het niet bereden voortbewegingstoestel wordt niet als voertuig beschouwd.]1
23. Rijwiel:
1° elk voertuig met twee of meer wielen, dat wordt voortbewogen door middel van pedalen of van handpedalen door één of meer van de gebruikers en niet met een motor is uitgerust, zoals een fiets, een ligfiets, een velomobiel, een driewieler of een vierwieler. Een ligfiets is een rijwiel met een bestuurder in bijna liggende positie en een velomobiel is een ligfiets met een carrosserie.
De bevestiging van een elektrische hulpmotor met een nominaal continu vermogen van maximaal 0,25 kW, waarvan de aandrijfkracht geleidelijk vermindert en tenslotte wordt onderbroken wanneer het voertuig een snelheid van 25 km/u bereikt, of eerder, indien de bestuurder ophoudt met trappen, brengt geen wijziging in de classificatie als rijwiel;
2° elk twee-, drie- of vierwielig voertuig met pedalen, uitgerust met een hulpaandrijving met als hoofddoel trapondersteuning waarvan de aandrijfkracht wordt onderbroken bij een voertuigsnelheid van maximum 25 km/u.
De cilinderinhoud van een motor met inwendige verbranding bedraagt ten hoogste 50 cm3 en het netto-maximumvermogen 1 kW. Voor een elektrische motor bedraagt het nominaal continu maximumvermogen ten hoogste 1 kW;
3° Drie-en vierwielers die een breedte hebben van maximum 1 m worden gelijkgesteld met fietsen;
4° Bevestiging van een aanhangwagen aan een rijwiel brengt geen wijziging in de classificatie van dit voertuig.
[1 5° het niet bereden rijwiel met een breedte van maximum 1 meter wordt niet als voertuig beschouwd.]1
24. Motorvoertuig: elk voertuig uitgerust met een motor, bestemd om op eigen kracht te rijden.
25. Bromfiets:
1° ofwel een bromfiets klasse A, dit wil zeggen elk twee- of driewielig voertuig uitgerust met een motor met inwendige verbranding waarvan de cilinderinhoud ten hoogste 50 cm3 bedraagt met een netto-maximumvermogen van ten hoogste 4 kW, of met een elektrische motor met een nominaal continu maximumvermogen van ten hoogste 4 kW en met een door de constructie bepaalde maximumsnelheid van 25 km/u, met uitsluiting van de gemotoriseerde voortbewegingstoestellen;
2° ofwel een bromfiets klasse B, dit wil zeggen:
```

### public-road-code-royal-decree-2024 p-66989641a7680da526d05a44 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
D17
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108878)
verplicht gebruik van de dimlichten.
D18
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108878)
einde van het verplicht gebruik van de dimlichten, onverminderd artikel 44.
----------
(1)<KB 2026-06-30/09, art. 45, 002; Inwerkingtreding : 16-07-2026>
```

### public-road-code-royal-decree-2024 p-6dac62130161b98b16393e97 (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 68.Verkeersborden betreffende het stilstaan en parkeren.
§ 1. De verkeersborden betreffende het stilstaan en parkeren worden hierna afgebeeld:
1° verkeersborden voor parkeer- en stilstaanverbod:
E1
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108878)
parkeerverbod.
E3
(Beeld niet opgenomen om technische redenen, zie B.St. van 20-09-2024, p. 108879)
stilstaan en parkeren verboden.
De verkeersborden E1 en E3 gelden op de rijbaan en op de berm;
[1 ...]1
[1 ...]1
2° verkeersbord dat het parkeren toelaat of regelt:
E9
[1 (Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2026, p. 37958)]1
parkeren toegelaten.
Een opschrift of een symbool in witte kleur op het verkeersbord of op een onderbord bepaalt of beperkt de betekenis ervan.[1 Afhankelijk van de aanduidingen op het bord kan het bord vierkant of rechthoekig zijn.]1
§ 2. De verkeersborden betreffende het stilstaan en parkeren gelden langs de kant van de openbare weg waar zij geplaatst zijn en vanaf het verkeersbord tot en met het volgende kruispunt of [1 tot een ander verkeersteken betreffende het stilstaan en parkeren]1.
[1 ...]1
----------
```

### public-road-code-royal-decree-2024 p-b1c7b51198eaa35af0d8e414 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
(1)<KB 2026-06-30/09, art. 46, 002; Inwerkingtreding : 16-07-2026>
```

### eu-ai-act-regulation-2024-1689 p-645a0626c7abaa6d20d095c4 (context by lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1)

```text
Verordening (EU) 2018/1860 van het Europees Parlement en de Raad van 28 november 2018 betreffende het gebruik van het Schengeninformatiesysteem voor de terugkeer van illegaal verblijvende onderdanen van derde landen (PB L 312 van 7.12.2018, blz. 1)
b)
Verordening (EU) 2018/1861 van het Europees Parlement en de Raad van 28 november 2018 betreffende de instelling, de werking en het gebruik van het Schengeninformatiesysteem (SIS) op het gebied van grenscontroles, tot wijziging van de Overeenkomst ter uitvoering van het Akkoord van Schengen en tot wijziging en intrekking van Verordening (EG) nr. 1987/2006 (PB L 312 van 7.12.2018, blz. 14)
c)
Verordening (EU) 2018/1862 van het Europees Parlement en de Raad van 28 november 2018 betreffende de instelling, de werking en het gebruik van het Schengeninformatiesysteem (SIS) op het gebied van politiële en justitiële samenwerking in strafzaken, tot wijziging en intrekking van Besluit 2007/533/JBZ van de Raad en tot intrekking van Verordening (EG) nr. 1986/2006 van het Europees Parlement en de Raad en Besluit 2010/261/EU van de Commissie (PB L 312 van 7.12.2018, blz. 56)
2. Visuminformatiesysteem
a)
Verordening (EU) 2021/1133 van het Europees Parlement en de Raad van 7 juli 2021 tot wijziging van Verordeningen (EU) nr. 603/2013, (EU) 2016/794, (EU) 2018/1862, (EU) 2019/816 en (EU) 2019/818 wat betreft de voorwaarden voor toegang tot andere EU-informatiesystemen met het oog op het Visuminformatiesysteem (PB L 248 van 13.7.2021, blz. 1)
b)
Verordening (EU) 2021/1134 van het Europees Parlement en de Raad van 7 juli 2021 tot wijziging van de Verordeningen (EG) nr. 767/2008, (EG) nr. 810/2009, (EU) 2016/399, (EU) 2017/2226, (EU) 2018/1240, (EU) 2018/1860, (EU) 2018/1861, (EU) 2019/817 en (EU) 2019/1896 van het Europees Parlement en de Raad en tot intrekking van Beschikking 2004/512/EG van de Raad en 2008/633/JBZ van de Raad, met het oog op de herziening van het Visuminformatiesysteem (PB L 248 van 13.7.2021, blz. 11).
3. Eurodac
Verordening (EU 2024/1358 van het Europees Parlement en de Raad van 14 mei 2024 betreffende de instelling van „Eurodac” voor de vergelijking van biometrische gegevens om de Verordeningen (EU) 2024/1315 en (EU) 2024/1350 van het Europees Parlement en de Raad en Richtlijn 2001/55/EG van de Raad doeltreffend toe te passen en om illegaal verblijvende onderdanen van derde landen en staatlozen te identificeren en betreffende verzoeken van rechtshandhavingsinstanties van de lidstaten en Europol om vergelijkingen van Eurodac-gegevens ten behoeve van rechtshandhaving, tot wijziging van de Verordeningen (EU) 2018/1240 en (EU) 2019/818 van het Europees Parlement en de Raad en tot intrekking van Verordening (EU) nr. 603/2013 van het Europees Parlement en de Raad (PB L, 2024/1358, 22.5.2024, ELI: http://data.europa.eu/eli/reg/2024/1358/oj).
4. Inreis-uitreissysteem
Verordening (EU) 2017/2226 van het Europees Parlement en de Raad van 30 november 2017 tot instelling van een inreis-uitreissysteem (EES) voor de registratie van inreis- en uitreisgegevens en van gegevens over weigering van toegang ten aanzien van onderdanen van derde landen die de buitengrenzen overschrijden en tot vaststelling van de voorwaarden voor toegang tot het EES voor rechtshandhavingsdoeleinden en tot wijziging van de overeenkomst ter uitvoering van het te Schengen gesloten akkoord en Verordeningen (EG) nr. 767/2008 en (EU) nr. 1077/2011 (PB L 327 van 9.12.2017, blz. 20).
5. Europees systeem voor reisinformatie en -autorisatie
a)
Verordening (EU) 2018/1240 van het Europees Parlement en de Raad van 12 september 2018 tot oprichting van een Europees reisinformatie- en -autorisatiesysteem (Etias) en tot wijziging van de Verordeningen (EU) nr. 1077/2011, (EU) nr. 515/2014, (EU) 2016/399, (EU) 2016/1624 en (EU) 2017/2226 (PB L 236 van 19.9.2018, blz. 1)
b)
Verordening (EU) 2018/1241 van het Europees Parlement en de Raad van 12 september 2018 tot wijziging van Verordening (EU) 2016/794 met het oog op de oprichting van een Europees reisinformatie- en -autorisatiesysteem (Etias) (PB L 236 van 19.9.2018, blz. 72)
6. Europees Strafregisterinformatiesysteem over onderdanen van derde landen en staatlozen
```

### eu-ai-act-regulation-2024-1689 p-5f190c44fb26689b45f976d4 (context by lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1)

```text
d)
in het kader van de testomgeving te verwerken persoonsgegevens bevinden zich in een functioneel gescheiden, geïsoleerde en beschermde omgeving voor dataverwerking onder de controle van de potentiële aanbieder, waarbij alleen bevoegde personen toegang hebben tot deze data;
e)
aanbieders kunnen de oorspronkelijk verzamelde gegevens alleen verder delen in overeenstemming met het Unierecht inzake gegevensbescherming; persoonsgegevens die in de testomgeving worden aangemaakt mogen niet buiten de testomgeving worden gedeeld;
f)
de verwerking van persoonsgegevens in het kader van de testomgeving mag niet leiden tot maatregelen of besluiten die gevolgen hebben voor de betrokkenen, noch gevolgen hebben voor de toepassing van hun rechten die zijn vastgelegd in het Unierecht inzake de bescherming van persoonsgegevens;
g)
in het kader van de testomgeving verwerkte persoonsgegevens worden beschermd met passende technische en organisatorische maatregelen en worden gewist nadat de deelname aan de testomgeving is beëindigd of de periode van bewaring van de persoonsgegevens ten einde is gekomen;
h)
de logbestanden van de verwerking van persoonsgegevens in het kader van de testomgeving worden bijgehouden voor de duur van de deelname aan de testomgeving, tenzij anders is bepaald in het Unierecht of het nationale recht;
i)
een volledige en gedetailleerde beschrijving van het proces en de onderbouwing van het trainen, testen en valideren van het AI-systeem wordt samen met de testresultaten bewaard als onderdeel van de in bijlage IV bedoelde technische documentatie;
j)
een korte samenvatting van het in de testomgeving ontwikkelde AI-project en de doelstellingen en verwachte resultaten ervan worden op de website van de bevoegde autoriteiten gepubliceerd; deze verplichting heeft geen betrekking op gevoelige operationele gegevens in verband met de activiteiten van rechtshandhavingsinstanties en grenstoezichts-, immigratie- of asielautoriteiten.
2.
Met het oog op de voorkoming, het onderzoek, de opsporing en de vervolging van strafbare feiten of de tenuitvoerlegging van straffen, met inbegrip van de bescherming tegen en de voorkoming van bedreigingen voor de openbare veiligheid, onder de controle en de verantwoordelijkheid van rechtshandhavingsinstanties, is de verwerking van persoonsgegevens in AI-testomgevingen voor regelgeving gebaseerd op specifiek Unie- of nationaal recht en onderworpen aan dezelfde cumulatieve voorwaarden als bedoeld in lid 1.
3.
Lid 1 doet geen afbreuk aan het Unie- of nationale recht waarin verwerking voor andere doeleinden dan die uitdrukkelijk vermeld in die wetgeving wordt uitgesloten, noch aan het Unie- of nationale recht tot vaststelling van de grondslag voor de verwerking van persoonsgegevens die noodzakelijk is voor het ontwikkelen, testen of trainen van innovatieve AI-systemen of een andere rechtsgrondslag, met naleving van het Unierecht inzake de bescherming van persoonsgegevens.
```

### eu-ai-act-regulation-2024-1689 p-e9fbe03aedf2336c234fad65 (cited by lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1)

```text
Artikel 60
Testen van AI-systemen met een hoog risico onder reële omstandigheden buiten AI-testomgevingen voor regelgeving
▼M1
1.
AI-systemen met een hoog risico kunnen onder reële omstandigheden buiten AI-testomgevingen voor regelgeving worden getest door aanbieders of potentiële aanbieders van in bijlage III vermelde AI-systemen met een hoog risico of van AI-systemen met een hoog risico die onder de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie vallen, in overeenstemming met dit artikel en het in dit artikel bedoelde plan voor testen onder reële omstandigheden, onverminderd de verbodsbepalingen krachtens artikel 5.
▼B
De Commissie specificeert, door middel van uitvoeringshandelingen, de precieze onderdelen van het plan voor tests onder reële omstandigheden. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 98, lid 2, bedoelde onderzoeksprocedure.
Dit lid doet geen afbreuk aan Unie- of nationale wetgeving voor het testen onder reële omstandigheden van AI-systemen met een hoog risico die verband houden met producten die onder de in bijlage I vermelde harmonisatiewetgeving van de Unie vallen.
▼M1
2.
Aanbieders of potentiële aanbieders kunnen zelf of in samenwerking met een of meer gebruiksverantwoordelijken of potentiële gebruiksverantwoordelijken onder reële omstandigheden tests uitvoeren op in bijlage III bedoelde AI-systemen met een hoog risico of AI-systemen met een hoog risico die onder de in bijlage I, afdeling A, vermelde harmonisatiewetgeving van de Unie vallen, op elk moment vóór het in de handel brengen of in gebruik stellen van het AI-systeem met een hoog risico.
▼B
3.
Het testen van AI-systemen met een hoog risico onder reële omstandigheden uit hoofde van dit artikel doet geen afbreuk aan de ethische toetsing die op grond van het Unie- of nationale recht is vereist.
4.
Aanbieders of potentiële aanbieders mogen alleen testen onder reële omstandigheden als is voldaan aan alle volgende voorwaarden:
a)
de aanbieder of potentiële aanbieder heeft een plan voor tests onder reële omstandigheden opgesteld en ingediend bij de markttoezichtautoriteit in de lidstaat waar onder reële omstandigheden moet worden getest;
b)
de markttoezichtautoriteit in de lidstaat waar onder reële omstandigheden moet worden getest, heeft het testen onder reële omstandigheden en het plan voor tests onder reële omstandigheden goedgekeurd; indien de markttoezichtautoriteit binnen dertig dagen geen antwoord heeft gegeven, worden het testen onder reële omstandigheden en het plan voor tests onder reële omstandigheden geacht te zijn goedgekeurd; indien het nationale recht niet voorziet in een stilzwijgende goedkeuring, blijft het testen onder reële omstandigheden onderworpen aan een toestemming;
```

### eu-ai-act-regulation-2024-1689 p-632cec2f0d94240eeccc779b (cited by lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1)

```text
c)
de aanbieder of potentiële aanbieder, met uitzondering van aanbieders of potentiële aanbieders van in de punten 1, 6 en 7 van bijlage III bedoelde AI-systemen met een hoog risico op de gebieden rechtshandhaving, migratie, asiel en grenstoezichtsbeheer en AI-systemen met een hoog risico als bedoeld in punt 2 van bijlage III, heeft het testen onder reële omstandigheden geregistreerd overeenkomstig artikel 71, lid 4, met een Uniebreed uniek identificatienummer en de in bijlage IX gespecificeerde informatie; de aanbieder of potentiële aanbieder van in de punten 1, 6 en 7 van bijlage III bedoelde AI-systemen met een hoog risico op de gebieden van rechtshandhaving, migratie, asiel en grenstoezichtsbeheer, heeft het testen onder reële omstandigheden geregistreerd in het beveiligde niet-openbare gedeelte van de EU-databank overeenkomstig artikel 49, lid 4, punt d), met een Uniebreed uniek identificatienummer en de daarin gespecificeerde informatie; de aanbieder of potentiële aanbieder van in punt 2 van bijlage III bedoelde AI-systemen met een hoog risico heeft het testen onder reële omstandigheden geregistreerd overeenkomstig artikel 49, lid 5;
d)
de aanbieder of potentiële aanbieder die onder reële omstandigheden test, is in de Unie gevestigd of heeft een in de Unie gevestigde wettelijke vertegenwoordiger aangewezen;
e)
gegevens die zijn verzameld en verwerkt met het oog op het testen onder reële omstandigheden mogen alleen aan derde landen worden doorgegeven mits er passende en toepasselijke waarborgen uit hoofde van het Unierecht worden toegepast;
f)
het testen onder reële omstandigheden duurt niet langer dan nodig is om de doelstellingen ervan te verwezenlijken en in geen geval langer dan zes maanden, met een mogelijke verlenging van nog eens zes maanden indien de aanbieder of potentiële aanbieder de markttoezichtautoriteit daar vooraf van in kennis stelt, met een uitleg waarom een dergelijke verlenging noodzakelijk is;
g)
proefpersonen die onder reële omstandigheden worden getest en die tot kwetsbare groepen behoren vanwege hun leeftijd of handicap, worden naar behoren beschermd;
h)
indien een aanbieder of potentiële aanbieder het testen onder reële omstandigheden organiseert in samenwerking met een of meer gebruiksverantwoordelijken of potentiële gebruiksverantwoordelijken, worden zij geïnformeerd over alle aspecten van het testen die relevant zijn voor hun beslissing om deel te nemen, en krijgen zij de relevante gebruiksinstructies van het AI-systeem als bedoeld in artikel 13; de aanbieder of potentiële aanbieder en de gebruiksverantwoordelijke of potentiële gebruiksverantwoordelijke sluiten een overeenkomst waarin hun taken en verantwoordelijkheden worden gespecificeerd teneinde te waarborgen dat de bepalingen voor het testen onder reële omstandigheden uit hoofde van deze verordening en ander toepasselijk Unie- en nationaal recht worden nageleefd;
i)
de proefpersonen die onder reële omstandigheden worden getest, hebben geïnformeerde toestemming gegeven overeenkomstig artikel 61, of, in het geval van rechtshandhaving, indien het vragen om geïnformeerde toestemming het testen van het AI-systeem onder reële omstandigheden onmogelijk zou maken, de test zelf en het resultaat van de test onder reële omstandigheden hebben geen negatieve gevolgen voor de proefpersonen en hun persoonsgegevens worden na de uitvoering van test gewist;
j)
op het testen onder reële omstandigheden wordt daadwerkelijk toezicht gehouden door de aanbieder of potentiële aanbieder, alsook door gebruiksverantwoordelijken of potentiële gebruiksverantwoordelijken via personen die voldoende zijn gekwalificeerd op het relevante gebied en beschikken over de nodige capaciteiten, opleiding en bevoegdheden om hun taken uit te voeren;
k)
de voorspellingen, aanbevelingen of beslissingen van het AI-systeem kunnen daadwerkelijk worden teruggedraaid en genegeerd.
5.
Proefpersonen van het testen onder reële omstandigheden of hun wettelijke vertegenwoordiger, al naargelang het geval, kunnen zich, zonder nadelige gevolgen en zonder enige rechtvaardiging, te allen tijde uit het testen terugtrekken door hun geïnformeerde toestemming in te trekken, waarna zij om de onmiddellijke en permanente verwijdering van hun persoonsgegevens kunnen verzoeken. De intrekking van de geïnformeerde toestemming heeft geen gevolgen voor de reeds uitgevoerde activiteiten.
```

### eu-ai-act-regulation-2024-1689 p-9b2eea23c7afb2ad1739cc12 (context by lk-4ae65d86-a4ce-4a43-91f9-5b7d6c6d18b1)

```text
6.
Overeenkomstig artikel 75 verlenen de lidstaten hun markttoezichtautoriteiten de bevoegdheid om aanbieders en potentiële aanbieders te verplichten informatie te verstrekken, om onaangekondigde inspecties op afstand of ter plaatse uit te voeren en om toezicht te houden op de uitvoering van het testen onder reële omstandigheden en de aanverwante AI-systemen met een hoog risico. Markttoezichtautoriteiten gebruiken deze bevoegdheden om ervoor te zorgen dat het testen onder reële omstandigheden zich veilig kan ontwikkelen.
7.
Elk ernstig incident dat tijdens het testen onder reële omstandigheden wordt vastgesteld, wordt gemeld bij de nationale markttoezichtautoriteit overeenkomstig artikel 73. De aanbieder of potentiële aanbieder neemt onmiddellijke risicobeperkende maatregelen of, bij gebreke daarvan, schorst het testen onder reële omstandigheden totdat dergelijke risicobeperkende maatregelen zijn getroffen, of beëindigt anders het testen. De aanbieder of potentiële aanbieder stelt een procedure vast voor het onmiddellijk terugroepen van het AI-systeem bij een dergelijke beëindiging van het testen onder reële omstandigheden.
8.
Aanbieders of potentiële aanbieders stellen de nationale markttoezichtautoriteit in de lidstaat waar er onder reële omstandigheden moet worden getest, in kennis van de opschorting of beëindiging van het testen onder reële omstandigheden en van de eindresultaten.
9.
De aanbieder of potentiële aanbieder zijn aansprakelijk op grond van het toepasselijke Unie- en nationale aansprakelijkheidsrecht voor schade die tijdens het testen onder reële omstandigheden wordt veroorzaakt.
▼M1
```

### cwape-gas-connection-regulation-2015-250m3 p-35bbc93d5b17bab22f5288a4 (context by lk-6126d818-c75c-4686-bdb4-24c27cba64e7)

```text
32 ou du propriétaire de l’immeuble ou du site concerné après cet enlèvement sont à la charge de l’URD. Le GRD
33 est également tenu de réaliser les travaux susvisés avec la prudence requise afin de limiter les risques de dégâts
34 à concurrence de ceux strictement nécessaires à la réalisation des travaux.
35 IV.i. Modification des caractéristiques du raccordement ou des installations intérieures
36 L’URD prend contact avec le GRD avant de réaliser d’éventuelles adaptations de ses installations qui peuvent
37 avoir une influence sur le raccordement ou le cas échéant sur les conditions de prélèvement et l’informe de ces
38 modifications. A défaut de communiquer une telle information, la responsabilité du GRD ne pourra pas être
39 engagée pour les défectuosités et les dommages qui ont pour origine ces modifications techniques.
40 L’URD s'engage à informer le GRD dans les plus brefs délais de toute modification des caractéristiques de
41 prélèvement de ses installations ou de tout autre fait pertinent.
42
43 En cas de modification des caractéristiques de prélèvement, ou en cas de modifications imputables à l’URD des
44 conditions qui prévalaient lors de la demande de raccordement, le GRD modifie si nécessaire le raccordement
45 aux frais de l’URD afin de préserver la sécurité, les possibilités de surveillance et d’entretien aisé du
46 raccordement, le fonctionnement correct des appareils et accessoires du raccordement et le relevé aisé des
47 dispositifs de comptage.
48
49 Le renouvellement de l’ensemble des équipements de raccordement en raison de modifications des installations
50 de l'URD ou du propriétaire de l’immeuble ou du site est à charge de ces derniers.
51
```

### cwape-gas-connection-regulation-2015-250m3 p-f9da01f43f752454131a34bd (cited by lk-6126d818-c75c-4686-bdb4-24c27cba64e7)

```text
52 Les frais qui résultent de ces modifications, y compris le cas échéant ceux relatifs au renouvellement de
53 l’ensemble des équipements, sont à charge de l’URD ou du propriétaire de l'immeuble ou du site.
54 IV.j. Inspections et essais
55 L’URD qui souhaite procéder à des essais sur ses installations ou faire procéder par le GRD à des essais sur le
56 dispositif de comptage faisant partie de son raccordement doit obtenir l’accord préalable et écrit du GRD si ces
57 essais peuvent vraisemblablement avoir une incidence non négligeable sur le réseau, sur le raccordement ou sur
58 les installations d’un autre URD.
59
12/24 26/03/2015
Règlement de raccordement Gaz Ind
1 Toute demande émanant d’un URD qui vise à procéder à des essais sur ses propres installations doit être
2 motivée et mentionner les données techniques relatives aux essais demandés, leur nature, la procédure
3 envisagée, la planification et les installations sur lesquelles les essais devront être effectués.
4 Toute demande émanant d’un URD qui vise à faire procéder par le GRD à des essais sur des installations du
5 raccordement doit être motivée et mentionner les données techniques relatives aux essais demandés ainsi que
6 les installations sur lesquelles les essais devraient être effectués.
7
8 Dès réception d’une telle demande, le GRD apprécie, sur la base des données qu’elle contient, son opportunité. Il
9 autorise, le cas échéant, les essais demandés et approuve la procédure (e.a. quant à savoir qui réalisera les
10 essais) et la planification à suivre. Il avertit les Parties qui, selon lui, sont concernées par les essais demandés.
```

### cwape-gas-connection-regulation-2015-250m3 p-c61f0894bda2c23e776e8ae1 (cited by lk-6126d818-c75c-4686-bdb4-24c27cba64e7)

```text
11
12 Lorsque le GRD soupçonne que le raccordement ou qu’une installation de l’URD n’est pas conforme au présent
13 Règlement ou au R.T. GAZ, ou lorsqu’il estime qu’un raccordement ou une installation de l’URD peut nuire à la
14 sécurité, à la fiabilité ou à l’efficacité du réseau ou nuire à une autre partie, il peut faire procéder à des essais ou
15 obtenir de l’URD qu’il effectue ces essais, moyennant une notification préalable aux Parties concernées par ces
16 essais, excepté en cas d’urgence. Le GRD et l’URD se concerteront quant aux essais à effectuer, quant à la
17 procédure et à la planification à suivre et quant aux moyens à y consacrer. A défaut d’accord entre ces derniers,
18 le GRD décide de procéder aux essais selon ses prescriptions raisonnables et non discriminatoires. La
19 notification préalable et la concertation ne sont pas d’application en cas d’urgence. En cas d’incident, l’URD
20 veillera à ce que le droit d’accès du GRD puisse effectivement et immédiatement être exercé.
21
22 Le GRD qui effectue, ou qui assiste à des essais sur les installations d’un URD, se conformera aux prescriptions
23 de sécurité éventuelles de cet URD applicables aux personnes et aux biens. Avant l’accomplissement d’essais
24 sur ses installations, l’URD est tenu de communiquer ses prescriptions de sécurité éventuellement applicables
25 aux personnes, aux biens et aux préposés du GRD qui effectuent ou assistent auxdits essais. A défaut pour
26 l’URD de communiquer lesdites prescriptions, le GRD utilisera ses propres prescriptions de sécurité applicables
27 aux personnes et aux biens.
28
29 Dans le mois qui suit les essais effectués par ou sur ordre du GRD, celui-ci transmet un rapport aux Parties
30 concernées pour autant que les données contenues dans ce rapport ne soient pas confidentielles. Si les essais
```

### cwape-gas-connection-regulation-2015-250m3 p-f0b2de0e91635f375c96de83 (cited by lk-6126d818-c75c-4686-bdb4-24c27cba64e7)

```text
31 démontrent qu’une installation ne répond pas aux exigences du R.T. GAZ, ou ne répond pas aux exigences du
32 présent règlement, le GRD met en demeure l’URD de procéder, suivant le prescrit du présent règlement, à ses
33 frais et dans un délai de deux mois, aux modifications et adaptations nécessaires. Le cas échéant, si l’URD n’a
34 pas accompli les modifications requises, le GRD pourra les réaliser au nom et à charge de ce dernier. Les frais
35 des essais qui ont révélé l’infraction ainsi que les frais des nouveaux essais qui seront accomplis pour vérifier les
36 modifications apportées à l’installation, sont à charge de l’URD. Dans les autres cas, les frais des essais sont
37 supportés par la Partie qui les a demandés.
38 IV.k. Accès des personnes aux installations de raccordement
39 L’URD s’engage à assurer l’accès aisé, à tout moment, à ses installations et au raccordement (en ce compris le
40 dispositif de comptage) au profit du GRD et de ses préposés, même sur simple demande verbale, afin de lui
41 permettre d’accomplir des manœuvres d’exploitation, d’exercer son droit de contrôle et d’exécuter en général ses
42 obligations.
43
44 Si, pour une raison quelconque, le GRD ne peut accéder à une installation afin d’y exécuter une intervention, il
45 facturera directement à l’URD ou au propriétaire de l’immeuble concerné tous les coûts relatifs à la couverture du
46 préjudice qui en découle.
47
48 En vue de garantir au GRD les facilités requises pour qu’il puisse intervenir efficacement sur les installations
49 concernées, l’URD est tenu de consulter le GRD et de suivre son avis au sujet de travaux ou de construction(s)
50 qui devraient être effectués à proximité immédiate des canalisations afin de trouver une solution acceptable pour
```

### cwape-gas-connection-regulation-2015-250m3 p-3e6d1711b3d1767d86db5648 (context by lk-6126d818-c75c-4686-bdb4-24c27cba64e7)

```text
51 les deux Parties en ce qui concerne la sécurité et le bon fonctionnement du raccordement. L’URD s’engage à
52 supporter les coûts afférant à ces modifications du raccordement.
53
54 Dans le cas d’installations de raccordement comportant des cabines ou coffrets de détente se trouvant dans des
55 établissements industriels, le barillet et les clefs d'accès sont mis à la disposition des parties suivant les
56 prescriptions du GRD.
57
58 Le GRD ne pourra en aucun cas être tenu responsable de l’aggravation des dommages au raccordement ou de
59 l’aggravation des dommages résultant de toute défectuosité de fonctionnement, d’anomalie, de perturbations du
60 raccordement (en ce compris le dispositif de comptage) qui découle d’une limitation de l’accès à ses installations.
61
62 Si, pour des raisons imputables au propriétaire du fonds ou à l’URD, la partie du raccordement ou des
63 installations sises sur son terrain devient inaccessible, le GRD peut, après mise en demeure du propriétaire ou de
64 l’URD, interrompre l’accès.
65
13/24 26/03/2015
Règlement de raccordement Gaz Ind
1 Au cas où l’accès aux installations de l’URD est soumis à des procédures d’accès et de sécurité spécifiques,
2 celles-ci doivent être préalablement communiquées au GRD. A défaut, le GRD appliquera ses propres
3 prescriptions en matière de sécurité applicables aux personnes et aux biens.
```

### pipelines-works-royal-decree-1988 p-42fe6b048470d71868897e48 (context by lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5; excerpt; retrieve the complete passage with source.passages)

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
De aannemer is verantwoordelijk voor het instandhouden van de markering van het t
[... 222 more characters]
```

### pipelines-works-royal-decree-1988 p-37fd8d60cfa27614b9b7c4be (cited by lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5)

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

### pipelines-works-royal-decree-1988 p-7cd03c10ae62bc1d5673e42f (context by lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5)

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

### pipelines-works-royal-decree-1988 p-e2cbbd99ccae0ae2383355a6 (context by lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5)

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

### pipelines-works-royal-decree-1988 p-d005a8d707b3a97f83022a68 (cited by lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5)

```text
Art. 6.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de bouwheer een vervoerder is of een uitbater van ondergrondse bouwwerken van openbaar nut erkend door de minister bevoegd voor Energie, of door zijn afgevaardigde.]1
----------
(1)<KB 2019-04-22/17, art. 5, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-c5b3530fa4aa01619f09f5fb (context by lk-80ae8983-85a3-49e9-ba57-fddd2b38ada5)

```text
Art. 6/1. [1 Algemene informatieverstrekking.
De vervoerders stellen jaarlijks voor het einde van de maand januari een digitale versie van de meest recente gegevens betreffende de aanwezigheid van de vervoersinstallaties alsook van hun geplande nieuwe vervoersinstallaties in het exploitatiegebied van elke betrokken uitbater van ondergrondse bouwwerken van openbaar nut gratis ter beschikking van deze laatsten. Deze informatie bestaat minstens uit de geografische coördinaten in Lambert 72, op schaal 1/10.000e, van de beschermde zones en uit de contactgegevens van elke betrokken vervoerder, met inbegrip van het telefoonnummer van een centrale dispatching of gelijkwaardig die 24/24h en 7/7d bereikbaar is.
Elke relevante wijziging aan die informatie wordt aan de uitbaters van ondergrondse bouwwerken van openbaar nut meegedeeld via een nieuwe digitale versie.
De uitbater van ondergrondse bouwwerken van openbaar nut of de vervoerder die werken wenst uit te voeren deelt aan de aannemer de informatie bedoeld in het eerste en tweede lid, die hij van de vervoerders heeft ontvangen en die nuttig is voor de uitvoering van de werken in het kader van de specifieke opdracht mee en wijst hem op de verplichtingen opgelegd door dit besluit. Deze overdracht van informatie ontheft de aannemer niet van zijn verplichtingen om via de voorziene procedure melding te doen en informatie aan te vragen.]1
----------
(1)<Ingevoegd bij KB 2019-04-22/17, art. 6, 004; Inwerkingtreding : 01-07-2019>
```

### public-road-code-royal-decree-2024 p-0ea0792f6046419d413c6e50 (cited by lk-965c3bc8-6927-4300-a8a6-944ea125e4b8, lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1, lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

```text
Art. 84. Opheffing.
Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### road-code-1975 p-282cd535dbd166da3c017ec1 (context by lk-965c3bc8-6927-4300-a8a6-944ea125e4b8)

```text
(Model niet opgenomen om technische redenen. Zie B.St. 14/03/1991, p. 4936)
Voorbeeld van een wegwijzer die de installaties aankondigt die voorkomen op de verkeersborden F 71, F 73 en F 75.) <KB 1991-02-01/36, art. 2, 004; Inwerkingtreding : 01-04-1991>
85.26. (De verkeersborden aangebracht overeenkomstig de bepalingen van het ministerieel besluit van 25 november 1987 betreffende de bewegwijzering van door het publiek bezochte etablissementen en plaatsen, mogen behouden worden tot 1 januari 1995.
Deze termijn kan verlengd worden door de Minister van Verkeerswezen.) <KB 1991-02-01/36, art. 2, 004; Inwerkingtreding : 01-04-1991>
85.27. <Ingevoegd bij KB 1991-09-18/32, art. 35; Inwerkingtreding : 01-01-1992> De verkeersborden die overeenstemmen met de hierna afgebeelde modellen, mogen behouden worden tot 1 januari 2000.
Voorrangsweg.
(Model niet opgenomen om technische redenen. Zie B.St. 23/10/1991, p. 23821)
Einde voorrangsweg.
(Model niet opgenomen om technische redenen. Zie B.St. 23/10/1991, p. 23822)
Verkeersbord dat het verkeersbord B 11 aankondigt op de bij benadering aangeduide afstand
(Model niet opgenomen om technische redenen. Zie B.St. 23/10/1991, p. 23822)
85.28. <Ingevoegd bij KB 1991-09-18/32, art. 35; Inwerkingtreding : 01-01-1992> De verkeersborden die overeenstemmen met het hierna afgebeelde model, mogen behouden worden tot 1 januari 1993.
Douanepost.
Verbod voorbij te rijden zonder te stoppen.
Aan de Belgisch-Duitse grens wordt het opschrift aangevuld met het woord " Zoll ".
Het opschrift mag vervangen worden door het woord " Taxes ".
(Model niet opgenomen om technische redenen. Zie B.St. 23/10/1991, p. 23822)
85.29. <Ingevoegd bij KB 1991-09-18/32, art. 35; Inwerkingtreding : 01-01-1992> De verkeersborden die overeenstemmen met de hierna afgebeelde modellen, mogen behouden worden tot 1 januari 1995.
Begin van een zone met beperkte parkeertijd (blauwe zone).
(Model niet opgenomen om technische redenen. Zie B.St. 23/10/1991, p. 23823)
```

### road-code-1975 p-56dbe99cd3e8b3551561e534 (cited by lk-965c3bc8-6927-4300-a8a6-944ea125e4b8)

```text
Einde van een zone met beperkte parkeertijd.
(Model niet opgenomen om technische redenen. Zie B.St. 23/10/1991, p. 23823)
85.30. <Ingevoegd bij KB 1991-09-18/32, art. 35; Inwerkingtreding : 01-01-1992> Het onderbord dat verplicht gemaakt wordt luidens de bepaling van artikel 65.6. moet geplaatst worden vóór 1 januari 1993.
[2 85.31. Elke vrijstelling zoals bedoeld in artikel 35.2.1, 4°, die niet langer overeenstemt met het door de minister bepaalde model, verliest haar geldigheid op een door de minister te bepalen tijdstip.]2
[3 85.32. De verkeersborden F111 en F113 met een zonale geldigheid mogen behouden worden tot 1 januari 2032.
Tot 1 januari 2035 mogen de verkeersborden F111 en F113 met de vermelding "Fietsstraat" behouden worden om respectievelijk het begin en het einde van een fietszone aan te duiden.".
85.33. De voertuigen die gebruikt worden voor het schoolvervoer en de taxi's mogen gebruik maken van de busstroken tot [4 31 mei 2027]4, ook in afwezigheid van het bord of van het woord bedoeld in artikel 72.5, a) en b).]3
----------
(1)<KB 2014-01-29/13, art. 21, 062; Inwerkingtreding : 01-03-2014>
(2)<KB 2022-01-23/03, art. 3, 097; Inwerkingtreding : 01-03-2022>
(3)<KB 2023-03-12/01, art. 18, 102; Inwerkingtreding : 01-04-2023>
(4)<KB 2026-06-30/09, art. 61, 109; Inwerkingtreding : 16-07-2026>
Art. 85_VLAAMS_GEWEST.
OVERGANGSBEPALINGEN.
85.1. (...) (Was in werking alleen tot 01-01-1978.)
(85.2. De hierna weergegeven verkeersborden mogen behouden worden tot 1 juni 2015.
F1
(Beeld niet opgenomen om technische redenen. Zie B.S. 08-05-2003, p. 24930).
Begin van een bebouwde kom.
Dit verkeersbord moet rechts worden geplaatst op elke toegangsweg tot een bebouwde kom, het mag links herhaald worden.
```

### road-code-1975 p-0fb349f0db0c781d3bddd0f1 (context by lk-965c3bc8-6927-4300-a8a6-944ea125e4b8)

```text
F3
(Beeld niet opgenomen om technische redenen. Zie B.S. 08-05-2003, p. 24930).
Einde van een bebouwde kom.) <KB 2003-04-04/66, art. 37, 025; Inwerkingtreding : 01-01-2004>
85.3 (De kinderbeveiligingssystemen die vóór 1 september 2006, overeenkomstig de vigerende normen ten tijde van hun ingebruikneming, zijn goedgekeurd en die niet beantwoorden aan de op het ogenblik van de inwerkingtreding van het koninklijk besluit van 22 augustus 2006 tot wijziging van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg van toepassing zijnde normen, mogen worden gebruikt tot 9 mei 2008.
Tot 9 mei 2008 mag, in afwijking van artikel 35.1.1, tweede lid, wanneer het, in voertuigen bestemd voor het vervoer van personen met ten hoogste acht zitplaatsen, die van de bestuurder niet meegerekend, en in voertuigen bestemd voor het vervoer van goederen met een maximale toegelaten massa van ten hoogste 3,5 ton, na installatie van twee kinderbeveiligingssystemen, niet mogelijk is nog een derde kinderbeveiligingssysteem te installeren en deze beveiligingssystemen in gebruik zijn, op de andere zitplaatsen dan de zitplaatsen voorin in het voertuig, een derde kind van minder dan 3 jaar en kleiner dan 135 cm worden vervoerd, indien het de veiligheidsgordel draagt.) <KB 2006-08-22/31, art. 5, 031; Inwerkingtreding : 01-09-2006>
[1 85.4. De verkeersborden die overeenstemmen met de hierna afgebeelde modellen, mogen behouden worden tot 31 december 2018.
(Verkeersbord niet opgenomen om technische redenen, zie B.St. van 13-02-2014, p. 12419)
Begin van een zone met beperkte parkeertijd.
(Verkeersbord niet opgenomen om technische redenen, zie B.St. van 13-02-2014, p. 12419)
Einde van een zone met beperkte parkeertijd.]1
85.4. tot 85.23. (...) (Waren in werking alleen tot 01-01-1978.)
85.24. (De bewegwijzering die de naam van de buitenlandse bestemmingen niet vermeldt overeenkomstig de bepalingen van artikel 71.1. mag behouden blijven tot 1 januari 1995.) <KB 1991-02-01/36, art. 2, 004; Inwerkingtreding : 01-04-1991>
85.25. (De verkeersborden die overeenstemmen met de hierna afgebeelde modellen, mogen behouden worden tot 1 januari 1995.
Deze termijn kan verlengd worden door de [2 Vlaamse minister, bevoegd voor het mobiliteitsbeleid, de openbare werken en het vervoer]2.
(F 33
(Model niet opgenomen om technische redenen. Zie B.St. 14/03/1991, p. 4935)
Wegwijzer.
Plaats van bijzondere aard of belang.
De afstand in km kan op de wegwijzer aangeduid zijn.) <KB 1991-02-01/36, art. 2, 004; Inwerkingtreding : 01-04-1991>
F 35
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-44b80f13faea945b7dd48227 (context by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Art. 13. Vanaf het ontwerp van de leidingen die niet ingegraven zijn, in het bijzonder bovengrondse doorgangen bij kunstwerken, houdt de distributienetbeheerder rekening met de vervormingen door temperatuurschommelingen of krachten die op de niet-ingegraven leidingen kunnen inwerken.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-a718193bf9291b4549621cc6 (cited by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Art. 14. § 1. De ingravingsdiepte van leidingen is minstens 60 centimeter op het ogenblik van de aanleg. Die diepte wordt gemeten tussen de bovenste beschrijvende van de buis, inclusief bekleding, en het oppervlakteniveau Dat is voorzien bij de aanleg.
In afwijking van het eerste lid bedraagt de ingravingsdiepte van de middendrukleiding, categorie C, minstens 80 centimeter.
Als de leiding zich in een mantelbuis bevindt, wordt de ingravingsdiepte bepaald ten opzichte van de bovenste raaklijn van die mantelbuis.
§ 2. In de volgende gevallen is de volgende minimale ingravingsdiepte van toepassing:
1° bij het kruisen van een spoorbaan: 1,2 meter onder de railvoet;
2° bij het kruisen van geklasseerde, niet-geklasseerde of bevaarbare waterlopen: 1,2 meter onder de laagste positie van het theoretisch en praktisch profiel van de waterloopbedding.
De minimale ingravingsdiepte wordt nageleefd over de volledige lengte van de kruising op het ogenblik van de aanleg.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-5de30bf068699ea96e66a910 (cited by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Art. 15. Afwijkingen op de minimale ingravingsdiepte, vermeld in artikel 14, zijn mogelijk in de volgende gevallen:
1° bij de aanwezigheid van hulpstukken op leidingen;
2° bij technische of economische bezwaren of moeilijkheden ter plaatse, waarbij de kosten van het naleven van de minimale ingravingsdiepte worden afgewogen tegen de gevolgen van het niet naleven van deze ingravingsdiepte.
3° als de muurdoorvoer niet gerealiseerd wordt op de minimale ingravingsdiepte, vermeld in artikel 14.
Als de minimale ingravingsdiepte niet gerespecteerd kan worden in het geval vermeld in het eerste lid, 2°, worden de bijkomende maatregelen genomen zoals beschreven in de bijzondere technische bepalingen.
In het geval, vermeld in het eerste lid, 3°, wordt de dienstleiding zo dicht mogelijk bij de muurdoorvoer terug naar de ingravingsdiepte, vermeld in artikel 14, gebracht.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-42ee725443127d536fc8cda7 (cited by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Art. 3. Dit besluit is van toepassing op de volgende installaties:
1° nieuwe distributie-installaties;
2° uitbreidingen en volledige verplaatsingen over een lengte van meer dan 100 meter van bestaande distributie-installaties vanaf deze zijn ontworpen na de inwerkingtreding van dit besluit.
De herstellingen, de aanpassingen die geen uitbreidingen of geen volledige verplaatsingen over een lengte van meer dan 100 meter zijn en de vervangingen die vergelijkbaar zijn met herstellingen van de bestaande distributie-installaties mogen worden uitgevoerd hetzij in overeenstemming met dit besluit, hetzij in overeenstemming met de reglementaire voorschriften die van kracht waren op het ogenblik van de aanleg van die installaties. Bij het maken van deze afweging zal de distributienetbeheerder in de mate van het mogelijke de bepalingen van dit besluit toepassen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-d5d4db045e2f51231c3d332d (cited by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Artikel 7 tot en met 10, 17, 37 tot en met 63 en 67 tot en met 75 zijn van toepassing op bestaande distributie-installaties, met uitzondering van artikel 75, 1° tot en met 3°. Artikel 64 en 65 zijn van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de plannen en technische documenten. Artikel 66 is van toepassing op bestaande distributie-installaties in de mate waarin de distributienetbeheerder beschikt over de vermelde gegevens.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b27e7678ad765cd40414439f (context by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Art. 4. Dit besluit is van toepassing op de volgende personen:
1° de distributienetbeheerder;
2° elke natuurlijke of rechtspersoon die werken in de nabijheid van distributie-installaties wil aanvatten;
3° elke natuurlijke of rechtspersoon die belast is met toezicht op werken in de nabijheid van distributie-installaties.
HOOFDSTUK 2. - Technische kenmerken van het aardgasdistributienet
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-38fe775b0cd9732b29a3125f (context by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Art. 77. Het koninklijk besluit van 28 juni 1971 betreffende de te nemen veiligheidsmaatregelen bij de oprichting en bij de exploitatie van installaties voor gasdistributie door middel van leidingen wordt opgeheven.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-a3bff387588df5961ecfb7b0 (cited by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Art. 78. Met behoud van de toepassing van artikel 3, derde lid, zijn de artikelen 14 tot en met 16, 18 en 27 tot en met 36 van toepassing op bestaande distributie-installaties die zijn ontworpen voor de inwerkingtreding van dit besluit maar waarvan de aanlegwerkzaamheden aanvatten of doorlopen na de inwerkingtreding.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-966b31c11fef46ab03b7c58d (context by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Art. 79. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor de omgeving en de natuur, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-2f3187a5fd66c3e8481d8a15 (context by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Art. 16. Bij de aanleg van leidingen worden de volgende minimumafstanden geëerbiedigd tussen de leiding en andere ondergrondse installaties. Die minimumafstanden worden gemeten tussen de beschrijvende van de leidingen, met inbegrip van de bekleding:
1° 10 centimeter in geval van een kruising;
2° 20 centimeter in geval van een parallel tracé.
Als die minimumafstanden niet geëerbiedigd kunnen worden, worden bijzondere compenserende veiligheidsmaatregelen genomen overeenkomstig de bijzondere technische bepalingen.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b18340795e56ad625a163684 (cited by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
e) een langdurige onderbreking van de aardgastoevoer naar een groot aantal distributienetgebruikers;
f) beschadiging van een middendrukleiding, categorie C, met lekkage tot gevolg;
g) verontrusting van de publieke opinie;
h) elke andere gebeurtenis waarover de distributienetbeheerder het nuttig acht om de toezichthouders te informeren;
16° incident: een ongewenste gebeurtenis met betrekking tot een distributie-installatie;
17° KLIP: het Kabel en Leiding Informatie Portaal, vermeld in artikel 2, § 1, 1°, van het KLIP-decreet van 14 maart 2008;
18° kunstwerk: een door de mens vervaardigd bouwwerk waarvan bewoning niet de hoofdfunctie is;
19° lagedrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk geen honderd mbar overschrijdt;
20° leiding: het deel van een distributie-installatie dat bestemd is voor de distributie van aardgas, met inbegrip van zowel de distributieleiding als de dienstleiding;
21° maximale bedrijfsdruk: de maximumdruk waarbij een systeem onder normale bedrijfsvoorwaarden continu uitgebaat kan worden;
22° middendrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk meer dan honderd mbar bedraagt zonder zestien bar te overschrijden;
23° middendrukleiding, categorie C: leiding waarvan de maximale bedrijfsdruk meer dan vijf bar bedraagt zonder zestien bar te overschrijden;
24° nieuwe distributie-installatie: het geheel of een deel van een distributie-installatie ontworpen vanaf de inwerkingtreding van dit besluit;
25° normale bedrijfsvoorwaarden: de afwezigheid van storing in enig apparaat of in enig regelsysteem;
26° noodplan: het noodplan, vermeld in artikel 70;
27° station: een installatie waarvan de belangrijkste functie het regelen van het debiet of de druk, het meten, het verwerken of het beheren van de stromen is;
28° toezichthouders: de personen, vermeld in artikel 16.1.3, § 3, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
29° werken: werken die onder, op of boven domeingoederen of private goederen worden uitgevoerd en distributie-installaties kunnen schaden.
Afdeling 2. - Toepassingsgebied
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-63b97ce200a8237d7528ffbd (cited by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Art. 2. In dit besluit wordt verstaan onder:
1° aansluiting: de dienstleiding en de meter;
2° aansluitingspunt: de fysieke plaats van het punt waar de aansluiting is verbonden met de aardgasdistributieleiding of de verdeelleiding van het gesloten distributienet voor aardgas;
3° bedrijfsdruk: de druk van het aardgasdistributienet onder normale bedrijfsvoorwaarden, die altijd lager dan of gelijk aan de maximale bedrijfsdruk is;
4° bestaande distributie-installatie: het geheel of een deel van een distributie-installatie dat in gebruik genomen of ontworpen is vóór de inwerkingtreding van deze veiligheidscode;
5° bijzondere technische bepalingen: de bijzondere technische bepalingen, vermeld in artikel 75 van dit besluit;
6° binneninstallatie: de leiding met toebehoren na de meter;
7° componenten: constructie-elementen van een distributie-installatie;
8° derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1, 2° tot en met 4°, van het koninklijk besluit van 21 september 1988 betreffende de voorschriften en de verplichtingen van raadpleging en informatie bij het uitvoeren van werken in de nabijheid van installaties van vervoer van gasachtige en andere produkten door middel van leidingen, een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;
9° dienstleiding: de leiding die de verbinding vormt tussen de distributieleiding, vanaf het aansluitingspunt, en de meter;
10° distributie-installatie: de leidingen, de stations, de opslagmiddelen, de gebouwen, de machines, en in het algemeen, alle toestellen en elementen die nodig zijn voor de aardgasdistributie;
11° distributieleiding: de leiding gelegen tussen de stations en de dienstleiding;
12° distributienetbeheerder: de aardgasdistributienetbeheerder, vermeld in artikel 1.1.3, 7°, van het Energiedecreet van 8 mei 2009;
13° distributienetgebruiker: de netgebruiker, vermeld in artikel 1.1.3, 91° /1, van het Energiedecreet van 8 mei 2009, die aardgas injecteert op of afneemt van een distributienet;
14° druk: de druk die gemeten wordt boven de atmosferische druk, ook overdruk genoemd;
15° groot incident: een incident met een of meer van volgende gevolgen:
a) een brand of explosie;
b) een overlijden of ernstige verwondingen;
c) materiële schade die de integriteit van de distributie-installatie in gevaar kan brengen;
d) ernstige materiële schade bij derden;
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b8749ff0e5f6ca8552a7fcab (context by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Artikel 1. Dit besluit wordt aangehaald als: de Veiligheidscode Aardgasdistributie van 2026.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-48fb8cfa8e0765de102314be (context by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Art. 11. Distributieleidingen worden in de mate van het mogelijke geplaatst op het openbaar domein en ingegraven. Distributieleidingen hoeven niet ingegraven te worden bij gasdrukreduceer- of meetinstallaties of bij bovengrondse doorgangen in of op kunstwerken.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-a9cfef29e3913ae28d84e8d2 (cited by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Art. 12. Dienstleidingen worden deels aangelegd op het openbaar domein of deels op privaat domein of op private goederen, of binnen een gebouw naargelang de plaatselijke situatie. Dienstleidingen kunnen:
1° geheel of gedeeltelijk ondergronds zijn;
2° ingegraven, of niet-ingegraven maar onder het maaiveld, zijn;
3° bovengronds zijn.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-aac9b92b494f580bde582114 (context by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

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
Dossiernummer : 2026052909
Naar boven
Naar boven
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-c518a591c8b56810a9595ca2 (cited by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Titel
2026005281
29 MEI 2026. - Besluit van de Vlaamse Regering tot regeling van de veiligheidsmaatregelen bij de oprichting en exploitatie van aardgasdistributie-installaties en bij werken in de nabijheid van die installaties
Bron: Vlaamse Overheid
Publicatie: 16 juli 2026
Nummer: 2026005281
bladzijde: 38375
Dossiernummer: 2026-05-29/09
Inwerkingtreding : 26 juli 2026
Deze tekst wijzigt de volgende tekst:
1971062803
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-a20f3de007063811cddb9c42 (context by lk-d7d7bf6f-6584-4397-8c51-99372e45a7fa)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities en toepassingsgebied
Afdeling 1. - Definities
```

### eu-ai-act-regulation-2024-1689 p-b18c6179fe6bcc6cecd89fe6 (context by lk-dd1b76a7-b0d7-4937-8cb9-224e17d95a27)

```text
4.1. In aanvulling op de in punt 3 bedoelde aanvraag, wordt een aanvraag bij een aangemelde instantie naar keuze ingediend door de aanbieder voor de beoordeling van de technische documentatie die betrekking heeft op het AI-systeem dat de aanbieder voornemens is in de handel te brengen of in gebruik te stellen en waarop het in punt 3 bedoelde kwaliteitsbeheersysteem van toepassing is.
4.2. De aanvraag omvat:
a)
de naam en het adres van de aanbieder;
b)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend;
c)
de in bijlage IV bedoelde technische documentatie.
4.3. De technische documentatie wordt beoordeeld door de aangemelde instantie. Indien relevant en beperkt tot wat nodig is om haar taken uit te voeren, wordt aan de aangemelde instantie volledige toegang verleend tot de gebruikte reeksen trainings-, validatie- en testdata, onder meer, indien passend en met inachtneming van beveiligingswaarborgen, via API’s of andere relevante technische middelen en instrumenten die toegang op afstand mogelijk maken.
4.4. Bij de beoordeling van de technische documentatie kan de aangemelde instantie eisen dat de aanbieder nader bewijs overlegt of nadere tests uitvoert, zodat een passende conformiteitsbeoordeling kan worden uitgevoerd om te controleren of het AI-systeem voldoet aan de eisen van hoofdstuk III, afdeling 2. Indien de aangemelde instantie niet tevreden is met de door de aanbieder uitgevoerde tests, voert de aangemelde instantie zelf toereikende tests uit, voor zover passend.
4.5. Indien dat noodzakelijk is om te beoordelen of het AI-systeem met een hoog risico voldoet aan de eisen van hoofdstuk III, afdeling 2, nadat alle andere redelijke manieren om de conformiteit te verifiëren, zijn uitgeput of ontoereikend zijn gebleken, en na een met redenen omkleed verzoek, krijgt de aangemelde instantie eveneens toegang tot de trainings- en getrainde modellen van het AI-systeem, met inbegrip van de relevante parameters ervan. Die toegang is onderworpen aan het bestaande Unierecht inzake de bescherming van intellectuele eigendom en bedrijfsgeheimen.
4.6. Het besluit van de aangemelde instantie wordt meegedeeld aan de aanbieder of diens gemachtigde. In deze kennisgeving zijn de conclusies van de beoordeling van de technische documentatie opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
Indien het AI-systeem voldoet aan de eisen van hoofdstuk III, afdeling 2, geeft de aangemelde instantie een beoordelingscertificaat technische documentatie van de Unie af. Het certificaat bevat naam en adres van de aanbieder, de controlebevindingen, de eventuele voorwaarden voor de geldigheid van het certificaat en de noodzakelijke gegevens voor de identificatie van het AI-systeem.
Het certificaat en de bijlagen daarbij bevatten alle relevante informatie voor de evaluatie van de conformiteit van het AI-systeem en maken het mogelijk het in gebruik zijnde AI-systeem te controleren, indien van toepassing.
Indien het AI-systeem niet voldoet aan de eisen van hoofdstuk III, afdeling 2, weigert de aangemelde instantie een beoordelingscertificaat technische documentatie van de Unie te verstrekken en brengt zij de aanvrager hiervan op de hoogte met vermelding van de precieze redenen voor de weigering.
Indien het AI-systeem niet voldoet aan de eis met betrekking tot de gebruikte trainingsdata, moet het AI-systeem opnieuw worden getraind voorafgaand aan de aanvraag voor een nieuwe conformiteitsbeoordeling. In dit geval bevat de met redenen omklede beoordelingsbeslissing van de aangemelde instantie waarin het beoordelingscertificaat technische documentatie van de Unie wordt geweigerd de specifieke overwegingen ten aanzien van de kwaliteitsdata die worden gebruikt voor de training van het AI-systeem, met name over de redenen waarom deze niet voldoen.
4.7. Eventuele wijzigingen in het AI-systeem die van invloed kunnen zijn op de naleving door het AI-systeem van de eisen of het beoogde doel, worden beoordeeld door de aangemelde instantie die het beoordelingscertificaat technische documentatie van de Unie heeft verstrekt. De aanbieder informeert die aangemelde instantie over zijn voornemen om een van voornoemde wijzigingen door te voeren of wanneer hij zich anderszins bewust wordt van het bestaan van dergelijke wijzigingen. De aangemelde instantie beoordeelt de voorgenomen wijzigingen en beslist of deze een nieuwe conformiteitsbeoordeling vereisen overeenkomstig artikel 43, lid 4, dan wel of een aanvulling op het beoordelingscertificaat technische documentatie van de Unie volstaat. In het laatste geval beoordeelt de aangemelde instantie de wijzigingen, stelt zij de aanbieder in kennis van haar besluit en verstrekt hem, indien de wijzigingen worden goedgekeurd, een aanvulling op het beoordelingscertificaat technische documentatie van de Unie.
5. Toezicht op het goedgekeurde kwaliteitsbeheersysteem.
5.1. Het doel van het door de aangemelde instantie in punt 3 bedoelde uitgevoerde toezicht is te waarborgen dat de aanbieder naar behoren voldoet aan de algemene voorwaarden van het goedgekeurde kwaliteitsbeheersysteem.
5.2. De aanbieder stelt de aangemelde instantie in staat om voor beoordelingsdoeleinden toegang te krijgen tot de locatie waar het ontwerp, de ontwikkeling en het testen van de AI-systemen plaatsvindt. De aanbieder deelt voorts alle nodige informatie met de aangemelde instantie.
```

### road-code-1975 p-76921fa150d6ff9b677e8c76 (context by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc)

```text
Art. 31. GEBRUIK VAN DE LICHTEN BIJ HET STILSTAAN OF PARKEREN.
31.1. Tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 meter, moet de aanwezigheid op de openbare weg van de hierna vermelde voertuigen, weggebruikers en dieren, op de volgende wijze gesignaleerd worden :
31.1.1. Motorvoertuigen, met uitzondering van de tweewielige bromfietsen, volgens de voorgeschreven uitrusting :
vooraan, door een of twee witte of gele standlichten;
achteraan, door een of twee rode lichten.
Evenwel : 1° bij mistig weer, sneeuwval of felle regen, mogen de dimlichten of voormistlichten gebruikt worden;
(2° bij mistig weer, sneeuwval of felle regen mogen ook de achtermistlichten gebruikt worden.) <KB 11-05-1982, art. 3>
3° binnen de bebouwde kommen mogen de standlichten en de rode achterlichten vervangen worden door een parkeerlicht, wanneer het voertuig evenwijdig met de aslijn van de rijbaan geplaatst is en er geen aanhangwagen aan gekoppeld is.
Alleen het parkeerlicht dat zich aan de kant van de aslijn van de rijbaan bevindt, mag gebruikt worden.
31.1.2. Voertuigen, weggebruikers en dieren, vermeld in artikel 30.3., met uitzondering van de rijwielen :
door dezelfde lichten als voorgeschreven wanneer zij de openbare weg volgen;
wanneer die lichten, om technische redenen, niet kunnen gebruikt worden :
vooraan, door een wit of geel licht;
achteraan, door een rood licht.
Die lichten worden aan de kant van de aslijn van de rijbaan aangebracht.
Onder de in 31.1.1.3° bepaalde voorwaarden mogen de niet aangekoppelde aanhangwagens eveneens gesignaleerd worden door een parkeerlicht.
31.2. Het gebruik van de in artikel 31.1. voorgeschreven lichten is alleen verplicht wanneer de openbare verlichting niet toelaat het voertuig van op ongeveer 100 meter duidelijk te zien.
```

### road-code-1975 p-e203cc77dc0cc85c61220747 (cited by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc)

```text
Art. 32.GEBRUIK VAN SPECIALE LICHTEN.
32.1. Zoeklichten en tijdens het werk te gebruiken projectoren, mogen slechts branden wanneer het volstrekt noodzakelijk is.
Deze lichten, evenals de achteruitrijlichten, mogen in geen geval de andere bestuurders hinderen.
32.2. De oranjegele knipperlichten mogen slechts gebruikt worden gedurende de tijd dat de voertuigen werkelijk gebruikt worden voor de taken om dewelke zij hiermede mogen uitgerust zijn, overeenkomstig het technisch reglement van de auto's, of wanneer hun aanwezigheid op de openbare weg een hinder of gevaar voor het verkeer vormt.
De oranjegele knipperlichten van de takelwagens moeten op de plaats van het depanneren en gedurende het wegslepen gebruikt worden.
Buiten die omstandigheden mogen zij niet branden.
(De bestuurders van landbouwtractoren moeten één of twee oranjegele knipperlichten gebruiken die zodanig zijn geplaatst dat zij in alle richtingen zichtbaar zijn, tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 meter en, bestendig op openbare wegen met meer dan twee rijstroken.) <KB 1991-09-18/32, art. 14, 006; Inwerkingtreding : 01-01-1992>
[2 De oranje-gele knipperlichten van het openings- en sluitingsvoertuig, zoals bepaald in het koninklijk besluit van 28 juni 2019 tot reglementering van de wielerwedstrijden en van de alle-terreinwedstrijden, moeten tijdens de wielerwedstrijd gebruikt worden.]2
[1 32.3. In afwijking van artikel 32.2 moeten de takelvoertuigen en de voertuigen van de door het openbaar ministerie of door de federale of lokale politie opgeroepen personen of diensten, wanneer zij op de pechstrook rijden om zich naar de plaats van een incident op of langs de autosnelweg of autoweg te begeven, [3 of die op de reddingsstrook rijden,]3 één of twee oranjegele knipperlichten gebruiken.]1
----------
(1)<KB 2014-01-29/13, art. 11, 062; Inwerkingtreding : 01-03-2014>
(2)<KB 2019-09-16/02, art. 2, 084; Inwerkingtreding : 01-01-2020>
(3)<KB 2023-03-12/01, art. 9, 102; Inwerkingtreding : 01-04-2023>
```

### road-code-1975 p-5090a281831716f6e5039a0b (context by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc)

```text
Art. 32bis. <KB 23-06-1978, art. 6> GELIJKTIJDIG GEBRUIK VAN AL DE RICHTINGSAANWIJZERS.
De inrichting die toelaat al de richtingsaanwijzers van een voertuig gelijktijdig te laten werken, mag slechts gebruikt worden in de gevallen voorzien in (artikelen 39bis.2. en 51) of om de andere weggebruikers te wijzen op een dreigend gevaar voor ongeval. <KB 1991-09-18/32, art. 15, 006; Inwerkingtreding : 01-09-1992>
```

### public-road-code-royal-decree-2024 p-0bc5da49260e3fb9c2ad53b3 (context by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 83.Uitrusting en afmetingen van gespannen.
§ 1. Reflectoren:
1° gespannen moeten achteraan twee rode reflectoren voeren.
Deze reflectoren moeten een driehoekige vorm hebben; zij moeten vast aangebracht zijn en goedgekeurd zijn. Een [1 van de]1 toppen van de driehoek moet naar boven gericht zijn, terwijl de tegenoverliggende zijde horizontaal ligt;
2° een of meer oranje reflectoren mogen op de zijkanten van het voertuig aangebracht worden;
3° de reflectoren moeten altijd goed zichtbaar zijn.
§ 2. Remmen:
gespannen moeten voorzien zijn van een voldoende doelmatige reminrichting.
Deze bepaling geldt niet voor tweewielige gespannen waarvan de massa in beladen toestand niet meer dan 1.000 kg bedraagt en waarvan de bespanning zodanig is dat het voertuig tezelfdertijd als het trekdier stilhoudt.
§ 3. Afmetingen:
de afmetingen van gespannen mogen niet groter zijn dan deze bepaald door het technisch reglement van de auto's.
----------
(1)<KB 2026-06-30/09, art. 56, 002; Inwerkingtreding : 16-07-2026>
HOOFDSTUK 11. - Opheffing, overgangsbepalingen en inwerkingtreding.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-50ca62741d7cd66cc20924e6 (context by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 60. Het is verboden:
1° de grenswaarden voor het geluidsniveau te overschrijden die zijn vastgesteld in het koninklijk besluit van 15 maart 1968 of het koninklijk besluit van 10 oktober 1974;
2° luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het koninklijk besluit van 15 maart 1968.
HOOFDSTUK 9. - Slotbepalingen
```

### brussels-public-road-code-2024 p-e2dc7a2077e5e43de5862971 (context by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 24. Artikel 3 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt aangevuld met een punt 15°, luidend als volgt :
"de havenkapiteins en adjunct-havenkapiteins en de haveninspecteurs, als bedoeld in de wet van 5 mei 1936 tot vaststelling van het statuut der havenkapiteins, evenals de leidend ambtenaar, de adjunct-leidend ambtenaar of de ambtenaar van niveau A die daartoe is aangesteld door de raad van bestuur van de publiekrechtelijke Gewestelijke Vennootschap van de Haven van Brussel als bedoeld in de ordonnantie van de Brusselse Hoofdstedelijke Regering van 3 december 1992 betreffende de exploitatie en de ontwikkeling van het kanaal, de haven, de voorhaven, en de aanhorigheden ervan in het Brusselse Hoofdstedelijk Gewest, en dit in het exclusieve kader van de controles die worden verricht op de openbare weg van het havendomein, als afgebakend door de bijlagen 2 en 3 bedoeld in artikel 1, tweede lid, van het besluit van de Brusselse Hoofdstedelijke Executieve van 27 mei 1993 houdende bepaling van het bestek waaraan de Haven van Brussel is onderworpen."
```

### brussels-public-road-code-2024 p-f368821688ec54215b77d170 (cited by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven.
```

### brussels-public-road-code-2024 p-c6188d3a919beb78120e861f (cited by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad.
----------
(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-7f28c5d71766005926f25b9c (context by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 27. De minister bevoegd voor Verkeersveiligheid en Vervoer over de Weg wordt belast met de uitvoering van dit besluit.
```

### walloon-public-road-code-decree-2025 p-0e1c200f6dd327a0da95f99c (context by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 28. Artikel 84 van het besluit van de Waalse Regering van 23 mei 2019 betreffende de overdrachten van bevoegdheden in de Waalse Overheidsdienst, laatstelijk gewijzigd bij het besluit van de Waalse Regering van 16 december 2020 tot wijziging van het besluit van de Waalse Regering van 23 mei 2019 betreffende de overdrachten van bevoegdheden in de Waalse Overheidsdienst, wordt aangevuld met de punten 6° en 7°, luidend als volgt:
"6° overeenkomstig artikel 13 van het besluit van de Waalse Regering van 17 juli 2025 betreffende de geregionaliseerde regels van de ode van de openbare weg, is de directeur-generaal gemachtigd om voor verkeersborden die in experimenten worden gebruikt, de voorwaarden te bepalen waaronder hij afwijkingen van de gewestelijke regels van de Code van de openbare weg toestaat;
7° overeenkomstig artikel 23 van het besluit van de Waalse Regering van 17 juli 2025 betreffende de geregionaliseerde regels van de Code van de openbare weg wordt de directeur-generaal gemachtigd om alle voorlopige maatregelen te nemen om het verkeer op een bepaald punt van de openbare weg te regelen wegens bijzondere omstandigheden . ".
HOOFDSTUK 11. - Slotbepalingen
```

### walloon-public-road-code-decree-2025 p-c614d0e36d71bf36aad2cc34 (cited by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 29. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, wordt opgeheven.
```

### walloon-public-road-code-decree-2025 p-12a6be73b4a69e73b9a7dfdc (cited by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 30.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BWG 2026-06-25/02, art. 4, 002; Inwerkingtreding : 02-07-2026>
```

### walloon-public-road-code-decree-2025 p-ff59d7dfd403c46d0d01fe0f (context by lk-e2995875-21d1-41ae-823e-eeb00b7c4bbc, lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 31. De Minister bevoegd voor Verkeersveiligheid is belast met de uitvoering van dit besluit.
BIJLAGE.
Art. N.
Bevelen en aanwijzingen
a De bevelen van bevoegde personen niet opvolgen. Art. 4 174 €
b Het niet opvolgen van de aanwijzingen van werfsignaalgevers, beambten aangesteld voor het toezicht op de bruggen wegverkeerscoördinatoren en begeleiders van uitzonderlijke voertuigen. Art. 5 174 €
Te groot voertuig inclusief lading of alleen de lading
c Overmatige lengte in strijd met verkeersborden. Art. 32 bis van het Technisch reglement, art. 8 en art. 12 58 €
d Overmatige hoogte in strijd met verkeersborden. Art. 32 bis van het Technisch reglement, art. 8 en art. 12 58 €
e Overmatige breedte in strijd met verkeersborden. Art. 32 bis van het Technisch reglement, art. 8 en art. 12 58 €
Overtollige massa
f) Overmatige breedte in strijd met verkeersborden. Art. 32 bis van het Technisch reglement, art. 17 en art. 12 174 €
Signalisatie van de lading
g De lading wordt niet correct gesignaleerd. Art. 9 116 €
Vastzetten
h De lading wordt niet correct vastgezet. Art. 10 116 €
Bescherming van de weginfrastructuur
i Op bruggen moeten bestuurders van voertuigen en slepen met een maximale toegelaten massa van meer dan 7,5 ton een minimumafstand van 15 meter bewaren. Art. 14., lid 1. 116 €
j Op bruggen moeten bestuurders van voertuigen en slepen met een maximale toegelaten massa van meer dan 7,5 ton een minimumafstand van 50 meter bewaren. Art. 14., lid 2 116 €
k) Gebruikers moeten alle nodige maatregelen nemen om schade aan de weg te voorkomen. Om dit te doen, passen bestuurders hun snelheid aan, verlichten ze de lading van hun voertuig of nemen ze een andere weg. Art. 15 116 €
```

### road-code-1975 p-122c5991535953fad7a31d2c (context by lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1, lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

```text
(1)<KB 2011-06-11/04, art. 12, 049; Inwerkingtreding : 01-09-2011>
(2)<KB 2011-06-11/04, art. 13, 049; Inwerkingtreding : 01-09-2011>
(3)<KB 2012-05-26/06, art. 2, 054; Inwerkingtreding : 22-06-2012>
(4)<KB 2012-05-26/06, art. 3, 054; Inwerkingtreding : 22-06-2012>
(5)<KB 2016-07-21/34, art. 31, 069; Inwerkingtreding : 01-10-2016>
(6)<W 2021-12-23/33, art. 3, 095; Inwerkingtreding : 03-02-2022>
(7)<KB 2023-03-12/01, art. 16-17, 102; Inwerkingtreding : 01-04-2023>
```

### road-code-1975 p-174e657f5f5b2d1a65501433 (cited by lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 73. OVERLANGSE VOORLOPIGE MARKERINGEN DIE DE RIJSTROKEN AANDUIDEN.
73.1. <KB 1997-07-16/32, art. 13, 010; Inwerkingtreding : 01-10-1997> Voorlopige markeringen om bij werken het verkeer te kanaliseren, worden gevormd door ofwel oranje doorlopende of onderbroken strepen, ofwel door oranje spijkers.
De oranje doorlopende en onderbroken strepen hebben dezelfde betekenis als de doorlopende en de onderbroken strepen bedoeld in de artikelen 72.2. en 72.3..
Wanneer spijkers gebruikt worden, kunnen de markeringen bestaan uit :
1° een doorlopende streep;
2° een onderbroken streep.
73.2. Een doorlopende streep is gevormd door oranje spijkers op korte en regelmatige afstanden van elkaar geplaatst.
Deze streep heeft dezelfde betekenis als de witte doorlopende streep bedoeld in artikel 72.2.
73.3. Een onderbroken streep is gevormd door oranje spijkers, in groepen geplaatst. In elke groep zijn de spijkers op korte en regelmatige afstanden van elkaar geplaatst.
Een merkelijk grotere afstand scheidt de opeenvolgende groepen. Deze streep heeft dezelfde betekenis als de witte onderbroken streep bedoeld in artikel 72.3.
73.4. De voorlopige markeringen maken de andere witte overlangse markeringen die op dezelfde plaats zijn aangebracht waardeloos.
<Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15695>
```

### road-code-1975 p-4dc7a96f52edbd05bd5a09d5 (context by lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 74. OVERLANGSE MARKERINGEN DIE EEN FIETSPAD AANDUIDEN.
Het deel van de openbare weg dat afgebakend is door twee evenwijdige witte onderbroken strepen en dat niet breed genoeg is voor het autoverkeer, is een fietspad.
<Model niet opgenomen om technische redenen. Zie B.St. 09/12/1975, p. 15695>
```

### road-works-signalling-ministerial-decree-1999 p-b0ea9bc2c303776ee07b102e (context by lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Art. 2. Werken van 1e categorie.
2.1. Werken die het verkeer sterk hinderen.
Het betreft werken die op welke plaats ook, zo breed zijn dat ten minste één rijstrook of de breedte van één rijstrook onttrokken wordt aan het verkeer op de rijbaan.
2.1.1. Op de autosnelwegen.
2.1.1.1° Signalisatie op afstand :
a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf het verkeersbord A31; zij mogen aangepast worden aan de plaatsgesteldheid.
b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het werk. Indien de plaatsgesteldheid het toelaat, wordt een geleiding vanaf dit verkeersbord uitgezet.
Indien het verkeersbord A31 geplaatst wordt op een plaats die verder af ligt, moet de afstand waarop het werk opgesteld is, bij benadering vermeld worden op een onderbord van het type I van bijlage 1 bij dit besluit.
In dit geval begint de geleiding eveneens op deze plaats.
De geleiding wordt aangebracht door de middelen van type I van bijlage 2 bij dit besluit.
Deze bakens zijn ten hoogste 5 m van elkaar verwijderd.
Er worden ten minste twee verkeersborden D1, waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven de bakens, op ongeveer 50 m van elkaar.
Afwisselend wordt minstens één baken op twee voorzien van een verlichting met witte of geelachtige lampen.
De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval, worden de verkeersborden A31 en D1 opgenomen in de inrichting.
c) De verkeersborden van het model F79 tot F85 worden geplaatst op 1.500 m en herhaald op 1.000 m en op 250 m.
Op het eerste verkeersbord wordt een oranjegeel knipperlicht aangebracht.
d) Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt geplaatst op 1.100 m; het wordt op 300 m aangekondigd door een identiek verkeersbord, aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
Een verkeersbord C43 dat de snelheid beperkt tot 70 km/h wordt geplaatst op 500 m en herhaald op 150 m.
Indien de plaatsgesteldheid het vereist, wordt op 150 m evenwel een verkeersbord C43 geplaatst, dat de snelheid beperkt tot 50 km/h.
De toelating waarvan sprake in artikel 1.2.1. van dit besluit mag bovendien voorbij het verkeersbord A31 een snelheidsbeperking tot 30 km/h voorzien.
```

### road-works-signalling-ministerial-decree-1999 p-186b5b51ba86cadcc7612ea6 (cited by lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
e) Een verkeersbord A51 aangevuld met een onderbord met de vermelding " FILE MOGELIJK " wordt geplaatst tussen 3.000 en 1.500 m voor het begin van de werken. Het verkeersbord A51 wordt aangevuld met een oranjegeel knipperlicht. Het mag voordien herhaald worden. Dit bord mag opgenomen worden in de inrichting van type I van bijlage 3 bij dit besluit.
f) Alle verkeersborden worden zowel links als rechts van de rijbaan geplaatst.
2.1.1.2° Signalisatie ter plaatse aan het begin van het werk :
Aan het begin van het werk en op elke rijstrook die voor het verkeer wordt afgesloten, wordt de inrichting van type II van bijlage 3 bij dit besluit geplaatst.
Het verkeersbord A31 wordt niet op de inrichting aangebracht.
2.1.1.3° Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht :
- hetzij door middelen van type II van bijlage 2 bij dit besluit. Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen en worden geplaatst op een afstand van ten minste 0,50 m van de werkzone teneinde een veiligheidszone te creëren;
- hetzij door een fysische afscheiding van afwisselend witte en rode kleur of waarop de middelen van type III van bijlage 2 bij dit besluit zijn aangebracht.
2.1.1.4° Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ongeveer 50 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Ongeveer 150 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,15 m.
2.1.1.5° Overlangse voorlopige markeringen die de rijstroken aanduiden :
Indien het verkeer moet gekanaliseerd worden bij werken met een duur van méér dan 7 kalenderdagen, dan worden overlangse voorlopige markeringen die de rijstroken aanduiden aangebracht.
2.1.2. Op de andere openbare wegen :
2.1.2.1° Signalisatie op afstand :
De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 1° is van toepassing.
Evenwel :
a) De verkeersborden van het model F79 tot F85 worden geplaatst op een afstand van 1.000 m tot 800 m en herhaald op 250 m.
```

### road-works-signalling-ministerial-decree-1999 p-d13cd54c4b59c61c7d59f1c8 (context by lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
b) Het verkeersbord C43 dat de snelheid beperkt tot 90 km/h, wordt geplaatst tussen 750 m en 550 m; het wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld door een onderbord van het type I van bijlage 1 bij dit besluit.
Het verkeersbord C43 dat de snelheid beperkt tot 70 km/h, wordt geplaatst tussen 550 m en 350 m.
De afstand tussen de verkeersborden C43 die de snelheid beperken tot 90 km/h en tot 70 km/h, mag niet kleiner zijn dan 200 m.
De verkeersborden C43 zijn altijd ten minste 50 m verwijderd van de verkeersborden van het model F79 tot F85.
2.1.2.2° Signalisatie ter plaatse aan het begin van het werk :
a) Indien op de rijstroken of het gedeelte van de rijbaan alle verkeer verboden is, wordt de inrichting van type II van bijlage 3 bij dit besluit geplaatst.
Het verkeersbord A31 wordt niet op de inrichting aangebracht.
Deze inrichting wordt geplaatst op elke rijstrook die voor het verkeer wordt afgesloten.
b) Indien op het gedeelte van de rijbaan dat voor het verkeer gesloten wordt het plaatselijk verkeer wordt toegelaten, wordt een inrichting van bijlage 4 bij dit besluit geplaatst.
Boven het hek wordt in het midden een verkeersbord C3 aangebracht, aangevuld met een onderbord " UITGEZONDERD PLAATSELIJK VERKEER " van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond.
Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
2.1.2.3° Zijdelingse signalisatie :
De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 3° is van toepassing.
2.1.2.4° Signalisatie van het einde van het werk :
De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 4° is van toepassing.
2.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan beïnvloeden.
2.2.1. Op de autosnelwegen.
2.2.1.1° Signalisatie op afstand :
A. De inrichting van het werk brengt een rijbaanversmalling mee.a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf het verkeersbord A31; zij mogen aangepast worden aan de plaatsgesteldheid.b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het werk. Indien de plaatsgesteldheid het toelaat, wordt te beginnen vanaf dit verkeersbord, een geleiding uitgezet.
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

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

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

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

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-f0e4a3ab-ec1d-4445-8dbd-c650d7095ef1)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### eu-clp-regulation-1272-2008 p-106f9f5a605d16125a55633d (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108)

```text
Stoffen en mengsels, als zodanig volgens punt 2.1 van bijlage I niet als ontplofbaar ingedeeld, die echter in de praktijk bij verhitting in voldoende afgesloten toestand explosief gedrag kunnen vertonen. Zo zullen met name bepaalde stoffen die bij verhitting in een stalen vat explosief ontleden, dit in een minder stevige verpakking niet doen.
1.2. Gezondheidseigenschappen
1.2.1. EUH029 — „Vormt giftig gas in contact met water”
Stoffen en mengsels die in contact met water of vochtige lucht een mogelijkerwijs gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1, 2 of 3 ontwikkelen, bijvoorbeeld aluminiumfosfide, fosforpentasulfide.
1.2.2. EUH031 — „Vormt giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 3 ontwikkelen, bijvoorbeeld natriumhypochloriet, bariumpolysulfide.
1.2.3. EUH032 — „Vormt zeer giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1 of 2 ontwikkelen, bijvoorbeeld cyaniden, natriumazide.
1.2.4. EUH066 — „Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken”
Stoffen en preparaten die reden kunnen geven tot bezorgdheid als gevolg van droge huid, schilferen of kloven maar niet voldoen aan de criteria voor huidirritatie in bijlage I, punt 3.2, op basis van:
— waarnemingen, of
— relevante aanwijzingen betreffende hun voorspelde effecten op de huid.
1.2.5. EUH070 — „Giftig bij oogcontact”
Stoffen of mengsels waarbij een oogirritatietest duidelijk wijst op systemische toxiciteit of leidt tot sterfte bij de proefdieren en dit waarschijnlijk wordt veroorzaakt door opname van de stof of het mengsel via de slijmvliezen van de ogen. De vermelding wordt ook gebruikt als er aanwijzingen zijn voor het optreden van systemische toxiciteit na oogcontact bij mensen.
De vermelding wordt ook gebruikt als een stof of mengsel een andere stof bevat die hiervoor is geëtiketteerd, als de concentratie van deze stof gelijk is aan of groter dan 0,1 %, tenzij anders aangegeven in deel 3 van bijlage VI.
1.2.6. EUH071 — „Bijtend voor de luchtwegen”
Stoffen en mengsels waarvoor gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit, naast de indeling voor toxiciteit bij inademing, berust op een bijtende werking, overeenkomstig bijlage I, punt 3.1.2.3.3 en noot 1 van tabel 3.1.3.
Stoffen en mengsels waarvoor, naast de indeling voor huidcorrosie, geen testgegevens over acute toxiciteit bij inademing beschikbaar zijn en die kunnen worden ingeademd.
2. DEEL 2: SPECIALE VOORSCHRIFTEN VOOR AANVULLENDE ETIKETTERINGSELEMENTEN VOOR BEPAALDE MENGSELS
▼M22
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (cited by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (cited by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”
2.6. Aan het grote publiek verkochte mengsels die actief chloor bevatten
Op het etiket van de verpakking van preparaten die meer dan 1 % actief chloor bevatten, wordt de volgende vermelding aangebracht:
EUH206 — „Let op! Niet in combinatie met andere producten gebruiken; er kunnen gevaarlijke gassen (chloor) vrijkomen.”
2.7. Mengsels die cadmium(legeringen) bevatten en die bestemd zijn om te worden gebruikt voor het lassen en solderen
Op het etiket van de verpakking van dergelijke mengsels wordt de volgende vermelding aangebracht:
EUH207 — „Let op! Bevat cadmium. Bij het gebruik ontwikkelen zich gevaarlijke dampen. Zie de aanwijzingen van de fabrikant. Neem de veiligheidsvoorschriften in acht.”
▼M2
2.8 Mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten
Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:
EUH208 — „Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken.”
Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld.
▼M12
Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof.
▼B
2.9. Vloeibare mengsels die gehalogeneerde koolwaterstoffen bevatten
Op het etiket van de verpakking van vloeibare mengsels die geen vlampunt of een vlampunt tussen 60 en 93 oC hebben en die een gehalogeneerde koolwaterstof en meer dan 5 % licht ontvlambare of ontvlambare stoffen bevatten, wordt een van de volgende vermeldingen aangebracht, al naar gelang het om licht ontvlambare of ontvlambare stoffen gaat:
EUH209 — „Kan bij gebruik licht ontvlambaar worden” of
EUH209A — „Kan bij gebruik ontvlambaar worden”
2.10. Niet voor het grote publiek bestemde mengsels
```

### eu-clp-regulation-1272-2008 p-1a21edf7b5fa8e75da6b83c2 (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Artikel 16
Indeling van stoffen die in de inventaris van indelingen en etiketteringen zijn opgenomen
1. Fabrikanten en importeurs mogen een stof anders indelen dan in de inventaris van indelingen en etiketteringen is gebeurd, mits zij bij de kennisgeving overeenkomstig artikel 40 de redenen voor de indeling aan het Agentschap meedelen.
2. Lid 1 is niet van toepassing als de in de inventaris van indelingen en etiketteringen opgenomen indeling een geharmoniseerde indeling is die in bijlage VI, deel 3, is opgenomen.
TITEL III
VOORLICHTING OVER DE GEVAREN VIA HET ETIKET
HOOFDSTUK 1
Inhoud van het etiket
```

### eu-clp-regulation-1272-2008 p-01b63d64d35d06bd826c7a10 (cited by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Artikel 17
Algemene voorschriften
1. Als gevaarlijk ingedeelde stoffen en mengsels die zijn verpakt, worden van een etiket voorzien dat de volgende elementen bevat:
a) de naam, het adres en het telefoonnummer van de leverancier(s);
b) de nominale hoeveelheid van de stof of het mengsel in de aan het publiek aangeboden verpakking, tenzij die hoeveelheid elders op de verpakking wordt vermeld;
c) productidentificaties zoals vermeld in artikel 18;
d) indien toepasselijk, gevarenpictogrammen overeenkomstig artikel 19;
e) indien toepasselijk, signaalwoorden overeenkomstig artikel 20;
f) indien toepasselijk, gevarenaanduidingen overeenkomstig artikel 21;
g) indien toepasselijk, de toepasselijke veiligheidsaanbevelingen overeenkomstig artikel 22;
h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25.
2. Het etiket wordt gesteld in de officiële taal of talen van de lidstaat (lidstaten) waar de stof of het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
Leveranciers mogen op het etiket meer talen gebruiken dan door de lidstaten wordt vereist, mits in alle gebruikte talen dezelfde gegevens worden vermeld.
```

### eu-clp-regulation-1272-2008 p-70db84ea2d270ae6b5a8764b (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Artikel 18
Productidentificaties
1. Het etiket bevat gegevens aan de hand waarvan de stof of het mengsel kan worden geïdentificeerd (hierna „productidentificaties” genoemd).
Voor de identificatie van de stof of het mengsel wordt dezelfde term gebruikt als in het veiligheidsinformatieblad dat wordt opgesteld overeenkomstig artikel 31 van Verordening (EG) nr. 1907/2006 (hierna „veiligheidsinformatieblad” genoemd), onverminderd artikel 17, lid 2, van deze verordening.
2. De productidentificatie van een stof bestaat ten minste uit het volgende:
a) indien de stof in bijlage VI, deel 3, is opgenomen, een naam en een identificatienummer zoals aldaar vermeld;
b) indien de stof niet in bijlage VI, deel 3, is opgenomen, maar wel in de inventaris van indelingen en etiketteringen, een naam en een identificatienummer zoals aldaar vermeld;
c) indien de stof noch in bijlage VI, deel 3, noch in de inventaris van indelingen en etiketteringen is opgenomen, het door de CAS toegekende nummer, hierna „CAS-nummer” genoemd, en de naam volgens de nomenclatuur van de IUPAC, hierna „IUPAC-nomenclatuur” genoemd, of het CAS-nummer en een andere internationale chemische naam of namen; of
d) indien er geen CAS-nummer beschikbaar is, de naam volgens de IUPAC-nomenclatuur of een andere internationale chemische naam of namen.
Indien de naam volgens de IUPAC-nomenclatuur meer dan 100 tekens lang is, mag een van de andere namen worden gebruikt (gangbare naam, handelsnaam, afkorting) als bedoeld in sectie 2.1.2 van bijlage VI van Verordening (EG) nr. 1907/2006, mits in de kennisgeving overeenkomstig artikel 40 de naam volgens de IUPAC-nomenclatuur en de gebruikte andere naam worden vermeld.
3. De productidentificatie van een mengsel bestaat uit:
a) de handelsnaam of de benaming van het mengsel, en
b) de identiteit van alle stoffen in het mengsel die bijdragen tot de indeling van het mengsel wat betreft acute toxiciteit, huidcorrosie of ernstig oogletsel, mutageniteit in geslachtscellen, kankerverwekkendheid, voortplantingstoxiciteit, sensibilisatie van de luchtwegen of de huid, specifieke doelorgaantoxiciteit (STOT) of aspiratiegevaar.
Indien op grond van het bepaalde onder b) een groot aantal chemische namen zou moeten worden vermeld, kan met vier chemische namen worden volstaan, tenzij meer dan vier namen nodig zijn om de aard en de ernst van de gevaren aan te geven.
Vermeld worden de chemische namen van de stoffen die in eerste instantie aanleiding geven tot de belangrijkste gezondheidsgevaren waarop de indeling en de gekozen bijbehorende gevarenaanduidingen gebaseerd zijn.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (cited by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
```

### eu-clp-regulation-1272-2008 p-85de53858830bd1745a1ecdb (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Artikel 30
Aanpassing van de informatie op het etiket
1. In geval van een wijziging van de indeling of etikettering van een stof of een mengsel, die leidt tot de toevoeging van een nieuwe gevarenklasse of een strengere indeling, of die nieuwe aanvullende informatie op het etiket overeenkomstig artikel 25 vereist, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen zes maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
2. Indien een andere dan de in lid 1 van dit artikel bedoelde wijziging van de indeling of etikettering van een stof of mengsel vereist is, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen 18 maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
3. De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling. In dergelijke gevallen zorgt de leverancier ervoor dat het etiket wordt bijgewerkt op de datum die in de desbetreffende gedelegeerde handeling is vastgesteld.
4. De leverancier van een stof die of een mengsel dat onder het toepassingsgebied van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012 valt, werkt het etiket bij overeenkomstig die verordeningen.
▼B
HOOFDSTUK 2
Aanbrengen van etiketten
```

### eu-clp-regulation-1272-2008 p-c859798c1e2c414a4bada513 (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
15) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 2, indien de stof of het mengsel niet aan het publiek wordt aangeboden;
16) acuut gevaar voor het aquatisch milieu, categorie 1;
17) chronisch gevaar voor het aquatisch milieu, categorie 1 of 2.
De vrijstellingen van Richtlijn 75/324/EEG, op grond waarvan kleine pakketten van aërosolen niet als ontvlambaar hoeven te worden geëtiketteerd, is van toepassing op spuitbussen.
1.5.2.1.2. De voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën mogen uit de bij artikel 17 voorgeschreven etiketteringselementen worden weggelaten:
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) ontvlambare gassen van categorie 2;
2) giftig voor de voortplanting; effecten op of via lactatie.
3) chronisch gevaar voor het aquatisch milieu, categorie 3 of 4.
1.5.2.1.3. ►M2 De pictogrammen, signaalwoorden, gevarenaanduidingen en voorzorgsmaatregelen die aan de volgende gevarencategorieën verbonden zijn, mogen uit de krachtens artikel 17 vereiste etiketteringselementen worden weggelaten: ◄
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) bijtend voor metalen.
1.5.2.2. Etikettering van oplosbare verpakkingen voor eenmalig gebruik
De bij artikel 17 voorgeschreven etiketteringselementen mogen van oplosbare verpakkingen voor eenmalig gebruik worden weggelaten:
a) bij oplosbare verpakkingen met een inhoud van ten hoogste 25 ml;
▼M2
b) wanneer de inhoud van de oplosbare verpakking in uitsluitend een of meer van de bij punt 1.5.2.1.1, onder b), 1.5.2.1.2, onder b), of 1.5.2.1.3, onder b), vermelde gevarencategorieën is ingedeeld, en
▼B
```

### eu-clp-regulation-1272-2008 p-c106d4462bde3b3b7daf2d45 (cited by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
c) wanneer de oplosbare verpakkingen in een buitenverpakking zit die volledig aan de eisen van artikel 17 voldoet.
1.5.2.3. Punt 1.5.2.2 is niet van toepassing op stoffen of mengsels die onder Richtlijn 91/414/EEG of Richtlijn 98/8/EG vallen.
▼M4
1.5.2.4. Etikettering van binnenverpakkingen met een totale inhoud van ten hoogste 10 ml
▼M37
1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:
a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;
b) de stof of het mengsel behoeft overeenkomstig de delen 1 of 2 van bijlage II niet te worden geëtiketteerd en is niet ingedeeld in een van de volgende gevarenklassen en -categorieën:
i) acute toxiciteit, alle categorieën;
ii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;
iii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;
iv) huidcorrosie, categorie 1, alle subcategorieën;
v) ernstig oogletsel, categorie 1;
vi) sensibilisatie van de luchtwegen, alle categorieën;
vii) aspiratiegevaar;
viii) mutageniteit in geslachtscellen, alle categorieën;
ix) kankerverwekkendheid, alle categorieën;
x) voortplantingstoxiciteit, alle categorieën;
xi) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17.
```

### eu-clp-regulation-1272-2008 p-a2526581a2cfc5e15500786a (cited by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
▼M4
1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan. Indien meer dan twee pictogrammen zijn toegewezen, krijgen „GHS06” en „GHS08” voorrang op „GHS01” en „GHS05”.
1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen.
▼M37
1.6. Etiketteringselementen waarvan het is toegestaan dat zij alleen op een digitaal etiket worden verstrekt
Aanvullende informatie zoals bedoeld in artikel 25, lid 3.
▼B
2. DEEL 2: FYSISCHE GEVAREN
2.1. Ontplofbare stoffen
2.1.1. Definities
2.1.1.1. Onder de klasse ontplofbare stoffen vallen:
a) ontplofbare stoffen en mengsels;
b) ontplofbare voorwerpen, met uitzondering van apparatuur die ontplofbare stoffen of mengsels in zodanige hoeveelheid of van zodanige aard bevat dat onopzettelijke of accidentele ontsteking of inleiding ervan geen effecten buiten die apparatuur teweegbrengt door scherfwerking, brand, rook, warmte of lawaai; en tevens
▼M19
c) niet onder a) en b) hierboven vermelde stoffen, mengsels en voorwerpen die vervaardigd zijn om een praktisch explosief of pyrotechnisch effect teweeg te brengen.
▼B
2.1.1.2. Voor de toepassing van deze verordening wordt verstaan onder:
„ontplofbare stoffen of mengsels”: vaste of vloeibare stoffen of mengsels van stoffen die als zodanig door een chemische reactie gassen kunnen ontwikkelen met een zodanige temperatuur en druk, en met zodanige snelheid dat schade aan de omgeving wordt toegebracht. Hieronder vallen ook pyrotechnische stoffen die geen gassen ontwikkelen;
„pyrotechnische stoffen of mengsels”: stoffen of mengsels van stoffen bestemd om als gevolg van niet-detonatieve, zichzelf onderhoudende exotherme chemische reacties een effect te veroorzaken in de vorm van warmte, licht, geluid, gas of rook of een combinatie daarvan;
„instabiele ontplofbare stoffen”: ontplofbare stoffen of mengsels die thermisch instabiel zijn en/of te gevoelig zijn om normaal te worden behandeld, vervoerd en gebruikt;
```

### eu-clp-regulation-1272-2008 p-af061e7486246415e5db77f0 (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
„ontplofbare voorwerpen”: voorwerpen die een of meer ontplofbare stoffen of mengsels bevatten;
„pyrotechnische voorwerpen”: voorwerpen die een of meer pyrotechnische stoffen of mengsels bevatten;
„intentionele ontplofbare stoffen”: stoffen, mengsels en voorwerpen die vervaardigd zijn om een praktisch explosief of pyrotechnisch effect teweeg te brengen.
2.1.2. Indelingscriteria
2.1.2.1. Stoffen, mengsels en voorwerpen van deze klasse worden als instabiele ontplofbare stoffen ingedeeld op basis van de flowchart in figuur 2.1.2. ►M4 De testmethoden staan beschreven in deel I van de UN RTDG, Manual of Tests and Criteria. ◄
2.1.2.2. Stoffen, mengsels en voorwerpen van deze klasse die niet als instabiele ontplofbare stof zijn ingedeeld, worden aan de hand van het soort gevaar dat zij opleveren in een van de volgende subklassen ingedeeld:
a) Subklasse 1.1 stoffen, mengsels en voorwerpen met gevaar voor massa-explosie (een massa-explosie is een explosie die vrijwel onmiddellijk nagenoeg de volledige aanwezige hoeveelheid treft);
b) Subklasse 1.2 stoffen, mengsels en voorwerpen met gevaar voor scherfwerking, maar zonder gevaar voor massa-explosie;
c) Subklasse 1.3 stoffen, mengsels en voorwerpen met gevaar voor brand en hetzij een gering gevaar voor luchtdrukwerking, hetzij een gering gevaar voor scherfwerking, of beide, maar zonder gevaar voor massa-explosie:
i) waarvan de verbranding aanzienlijke warmtestraling oplevert; of
ii) die een voor een uitbranden, waarbij een geringe luchtdruk- of scherfwerking, of beide, optreden;
d) Subklasse 1.4 stoffen, mengsels en voorwerpen die geen groot gevaar opleveren:
— stoffen, mengsels en voorwerpen die slechts een gering gevaar opleveren bij ontsteking of inleiding. De gevolgen blijven in hoofdzaak beperkt tot de verpakking en er valt geen scherfwerking van enige omvang of reikwijdte te verwachten. Een van buitenaf inwerkende brand mag niet leiden tot een vrijwel onmiddellijke ontploffing van nagenoeg de gehele inhoud van de verpakking;
e) Subklasse 1.5 zeer weinig gevoelige stoffen of mengsels met gevaar voor massa-explosie:
— stoffen en mengsels met gevaar voor massa-explosie, maar die zo weinig gevoelig zijn dat er onder normale omstandigheden een zeer geringe kans bestaat op inleiding of op de overgang van verbranding naar detonatie;
▼M19
f) Subklasse 1.6 extreem weinig gevoelige voorwerpen zonder gevaar voor massa-explosie:
— voorwerpen die voornamelijk extreem weinig gevoelige stoffen of mengsels bevatten;
— en een verwaarloosbare kans op een onbedoelde inleiding of voortplanting vertonen.
▼B
```

### eu-clp-regulation-1272-2008 p-84cb9aff4dccf35bf40ed49b (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Artikel 60
Intrekking
Richtlijn 67/548/EEG en Richtlijn 1999/45/EG worden met ingang van 1 juni 2015 ingetrokken.
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (cited by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Artikel 61
Overgangsbepalingen
1. Tot 1 december 2010 worden stoffen ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 67/548/EEG.
Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG.
2. In afwijking van artikel 62, tweede alinea, van deze verordening en in aanvulling op de voorschriften van lid 1 van dit artikel, mogen stoffen en mengsels respectievelijk vóór 1 december 2010 en 1 juni 2015 overeenkomstig deze verordening worden ingedeeld, geëtiketteerd en verpakt. In dat geval zijn de etiketterings- en verpakkingsbepalingen van de Richtlijnen 67/548/EEG en 1999/45/EG niet van toepassing.
3. Van 1 december 2010 tot en met 1 juni 2015 worden stoffen zowel overeenkomstig Richtlijn 67/548/EEG als overeenkomstig deze verordening ingedeeld. Zij worden overeenkomstig deze verordening geëtiketteerd en verpakt.
4. In afwijking van artikel 62, tweede alinea, van deze verordening, behoeven stoffen die overeenkomstig Richtlijn 67/548/EEG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 december 2010 op de markt zijn gebracht, tot 1 december 2012 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
In afwijking van artikel 62, tweede alinea, van deze verordening hoeven mengsels die overeenkomstig Richtlijn 1999/45/EG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 juni 2015 op de markt zijn gebracht, tot 1 juni 2017 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
5. Indien een stof of mengsel vóór 1 december 2010 respectievelijk 1 juni 2015 al overeenkomstig Richtlijn 67/548/EEG of Richtlijn 1999/45/EG is ingedeeld, kunnen fabrikanten, importeurs en downstreamgebruikers de indeling van de stof of het mengsel wijzigen met behulp van de omzettingstabel in bijlage VII.
6. De lidstaten kunnen tot 1 december 2011 bestaande en striktere indelings- en etiketteringsstelsels voor in bijlage VI, deel 3, van deze verordening vermelde stoffen handhaven, mits van die indelingen en etiketteringselementen overeenkomstig de vrijwaringsclausule van Richtlijn 67/548/EEG vóór 20 januari 2009 aan de Commissie kennis is gegeven en de lidstaat vóór 1 juni 2009 bij het Agentschap overeenkomstig artikel 37, lid 1, van deze verordening een voorstel voor harmonisering van de betrokken indeling en etikettering indient.
Als voorwaarde geldt dat de Commissie, overeenkomstig de vrijwaringclausule van Richtlijn 67/548/EEG, vóór 20 januari 2009 over het voorstel voor indeling en etikettering nog geen besluit heeft genomen.
Indien het in de eerste alinea bedoelde voorstel voor geharmoniseerde indeling en etikettering niet, dan wel in een gewijzigde vorm, overeenkomstig artikel 37, lid 5, is vermeld in deel 3 van bijlage VI, geldt de in de eerste alinea genoemde vrijstelling niet meer.
▼M37
7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028.
8. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 18, lid 3, artikel 31, lid 3, en punt 1.2.1 van bijlage I zoals van toepassing op 9 december 2024 en die vóór 1 januari 2027 in de handel zijn gebracht, is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 (7) uiterlijk op 1 januari 2029.
▼B
```

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Artikel 62
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHRIFTEN VOOR DE INDELING EN ETIKETTERING VAN GEVAARLIJKE STOFFEN EN MENGSELS
Deze bijlage bevat de criteria voor de indeling in gevarenklassen en in onderverdelingen daarvan, alsmede nadere bepalingen voor de toepassing van die criteria.
1. DEEL 1: ALGEMENE BEGINSELEN VOOR DE INDELING EN ETIKETTERING
1.0. Definities
Gas: een stof die
i) bij 50 oC een dampspanning heeft van meer dan 300 kPa (absoluut); of
ii) bij 20 oC volledig gasvormig is bij een standaarddruk van 101,3 kPa;
Vloeistof: een stof die of een mengsel dat
i) bij 50 oC een dampspanning heeft van maximaal 300 kPa (3 bar);
ii) bij 20 oC en een standaarddruk van 101,3 kPa niet volledig gasvormig is;
iii) en een smeltpunt of beginsmeltpunt heeft van 20 oC of minder bij een standaarddruk van 101,3 kPa;
Vaste stof: een stof die of een mengsel dat niet beantwoordt aan de definities van vloeistof of gas.
1.1. Indeling van stoffen en mengsels
1.1.0. Samenwerking om aan de voorschriften van deze verordening te voldoen
```

### eu-clp-application-dates-regulation-2025-2439 p-2e771df0230b297d19153f7a (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Artikel 1
Wijziging van Verordening (EU) 2024/2865
```

### eu-clp-application-dates-regulation-2025-2439 p-aa2edba3454e27b076a45e53 (cited by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Artikel 2 van Verordening (EU) 2024/2865 wordt als volgt gewijzigd:
a)
lid 2 wordt vervangen door:
“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”
;
b)
lid 3 wordt vervangen door:
“3. Artikel 1, punten 1 en 9, artikel 1, punten 24, punt b) en d), en bijlage IV zijn van toepassing met ingang van 1 januari 2027.”
;
c)
het volgende lid wordt ingevoegd:
“3 bis. Artikel 1, punten 14, 15, punt c), 26 en 27, bijlage I, punten 2 en 3, en bijlage II, punt 2, zijn van toepassing met ingang van 1 januari 2028.”
;
d)
lid 4 wordt vervangen door:
“4. In afwijking van artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, artikel 31, lid 1, artikel 35, artikel 40, leden 1 en 2, en artikel 42, lid 1, derde alinea, van Verordening (EG) nr. 1272/2008, en bijlage I, punten 1.2.1, 1.5.1.2, en 1.5.2.4.1, bijlage II, deel 3, bij Verordening (EG) nr. 1272/2008, zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 30 juni 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 18 en 22, artikel 1, punt 23, punt a), van deze verordening, en bijlage I, punten 4, 8 en 10, en bijlage II, punt 1, bij deze verordening.”
;
e)
lid 5 wordt vervangen door:
“5. In afwijking van artikel 1, lid 1, artikel 18, lid 3, punt b), artikel 45, leden 1 en 3, van Verordening (EG) nr. 1272/2008 en bijlage VIII, deel A, punten 1 en 2.1 en punt 2.4, eerste alinea, deel B, punt 1, punt 3.1, derde alinea, punt 3.6, punt 3.7, tabel 3, eerste rij, punt 4.1, eerste alinea, deel C., punten 1.2 en 1.4, deel D, punten 1, 2 en 3, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 31 december 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 1 en 9, artikel 1, punten 24, b) en d), van deze verordening en bijlage IV bij deze verordening.”
```

### eu-clp-application-dates-regulation-2025-2439 p-ac9bd87bfff7f6e06f31ec77 (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
;
f)
het volgende lid wordt toegevoegd:
“6. In afwijking van artikel 30, artikel 31, lid 3, artikel 48 van Verordening (EG) nr. 1272/2008, en bijlage I, punt 1.2.1, en bijlage II, deel 5, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024 mogen stoffen en mengsels tot en met 31 december 2027 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punt 14, punt 15, c), en punt 26 van deze verordening en bijlage I, punten 2 en 3, en bijlage II, punt 2, bij deze verordening.”.
```

### eu-clp-amending-regulation-2024-2865 p-86896cc537a18963bd0a9ba2 (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
1.2.1.6.2.
De binnenbladzijden van het uitvouwbare etiket bevatten alle in artikel 17, lid 1, bepaalde etiketteringselementen, met uitzondering van het gevarenpictogram en de leveranciersidentificatie, in elk van de op de voorpagina vermelde talen en gegroepeerd per taal, met gebruikmaking van de afkorting van de taal (landcode of taalcode).
1.2.1.6.3.
De achterpagina van het uitvouwbare etiket bevat alle etiketteringselementen die op de voorpagina worden vermeld, met uitzondering van de afkortingen voor de talen die in de binnenpagina’s worden gebruikt.”;
5)
het volgende punt wordt toegevoegd:
“1.3.7. Munitie
In het geval van munitie die een stof of mengsel is en die door een vuurwapen wordt afgeschoten, mogen de etiketteringselementen op de tussenverpakking worden aangebracht in plaats van op de binnenverpakking, of, indien er geen tussenverpakking is, op de buitenverpakking.”;
6)
de titel van punt 1.5.1 wordt vervangen door:
“1.5.1. Vrijstelling van artikel 31 overeenkomstig artikel 29, lid 1 ”;
7)
punt 1.5.1.1 wordt vervangen door:
“1.5.1.1.
Indien artikel 29, lid 1, van toepassing is, kunnen de etiketteringselementen zoals bedoeld in artikel 17 aangebracht worden op een hangkaartje of op een buitenverpakking.”;
8)
punt 1.5.1.2 wordt vervangen door:
“1.5.1.2.
Indien punt 1.5.1.1 van toepassing is, staan op het etiket van een binnenverpakking ten minste de gevarenpictogrammen, de signaalwoorden, de in artikel 18, lid 2, bedoelde productidentificatie voor stoffen of de in artikel 18, lid 3, punt a), bedoelde handelsnaam of benaming voor mengsels, alsmede de naam en het telefoonnummer van de leveranciers van de stof of het mengsel vermeld.”;
9)
```

### eu-clp-amending-regulation-2024-2865 p-aba26ade3d73dcc6e97f1073 (cited by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
de titel van punt 1.5.2 wordt vervangen door:
“1.5.2. Vrijstelling van artikel 17 overeenkomstig artikel 29, lid 2 ”;
10)
punt 1.5.2.4.1 wordt vervangen door:
“1.5.2.4.1.
De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:
a)
de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;
b)
de stof of het mengsel behoeft overeenkomstig de delen 1 of 2 van bijlage II niet te worden geëtiketteerd en is niet ingedeeld in een van de volgende gevarenklassen en -categorieën:
i)
acute toxiciteit, alle categorieën;
ii)
specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;
iii)
specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;
iv)
huidcorrosie, categorie 1, alle subcategorieën;
v)
ernstig oogletsel, categorie 1;
```

### eu-clp-amending-regulation-2024-2865 p-f18e773a77747da7872d898c (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
vi)
sensibilisatie van de luchtwegen, alle categorieën;
vii)
aspiratiegevaar;
viii)
mutageniteit in geslachtscellen, alle categorieën;
ix)
kankerverwekkendheid, alle categorieën;
x)
voortplantingstoxiciteit, alle categorieën;
xi)
hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
c)
de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17.”;
11)
het volgende punt wordt toegevoegd:
“1.6. Etiketteringselementen waarvan het is toegestaan dat zij alleen op een digitaal etiket worden verstrekt
Aanvullende informatie zoals bedoeld in artikel 25, lid 3.”.
BIJLAGE II
Bijlage II bij Verordening (EG) nr. 1272/2008 wordt als volgt gewijzigd:
```

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107, lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108; excerpt; retrieve the complete passage with source.passages)

```text
Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsvoorschriften vastgelegd in deze verordening te voldoen.
Leveranciers in een bedrijfstak mogen samenwerken om de overgangsregelingen bedoeld in artikel 61 voor in de handel gebrachte stoffen en mengsels te beheren.
Leveranciers in een bedrijfstak mogen door middel van de vorming van een netwerk of via andere middelen samenwerken om gegevens en deskundigheid te delen bij de indeling van stoffen en mengsels overeenkomstig Titel II van deze verordening. In dit geval leggen leveranciers in een bedrijfstak de basis waarop indelingsbeslissingen worden genomen volledig vast in documenten en stellen zij de documentatie, samen met de gegevens en informatie waarop de indelingen zijn gebaseerd, ter beschikking van de bevoegde autoriteiten en, op verzoek, aan de handhavingsautoriteiten. Wanneer leveranciers in een bedrijfstak aldus samenwerken, blijft iedere leverancier evenwel volledig verantwoordelijk voor de indeling, etikettering en verpakking van de stoffen en mengsels die hij in de handel brengt, en voor de naleving van alle andere voorschriften van deze verordening.
Het netwerk kan ook worden gebruikt om informatie en beste praktijken uit te wisselen met het oog op vereenvoudiging van de nakoming van de kennisgevingsverplichtingen.
1.1.1. Rol en gebruik van de mening van deskundigen en bepaling van de bewijskracht
1.1.1.1. Indien de criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, of indien uitsluitend de in artikel 6, lid 5, bedoelde informatie beschikbaar is, wordt overeenkomstig respectievelijk artikel 9, lid 3, of artikel 9, lid 4, de bewijskracht bepaald met behulp van de mening van deskundigen.
1.1.1.2. Voor de indeling van mengsels kan de mening van deskundigen op een aantal gebieden worden gebruikt, zodat bestaande informatie voor zoveel mogelijk mengsels ter bescherming van de gezondheid van de mens en het milieu kan worden gebruikt. Deskundig advies kan ook nodig zijn bij het interpreteren van gegevens voor de gevarenindeling van stoffen, vooral wanneer er beoordeling van de bewijskracht nodig is.
▼M37
1.1.1.3. Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over het gevaar naast elkaar wordt gelegd, bijvoorbeeld de resultaten van relevante in-vitrotests, relevante gegevens over dieren, ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken, epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen. Voor stoffen wordt ook de informatie afkomstig uit de categoriebenadering (groepering, “read-across”) en (Q)SAR-resultaten in aanmerking genomen. Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Er wordt rekening gehouden met relevante informatie over stoffen die verwant zijn aan de stof die wordt ingedeeld, waar passend. Informatie over stoffen of mengsels die verwant zijn met het mengsel dat wordt ingedeeld, wordt overeenkomstig artikel 9, lid 4, in aanmerking genomen. Ook wordt rekening gehouden met de in onderzoeksresultaten vervatte informatie inzake de werkingsplaats en het werkingsmechanisme of de werkingswijze. In de bepaling van de bewijskracht moeten tegelijkertijd de positieve en de negatieve resultaten worden betrokken.
▼B
1.1.1.4. Voor de indeling van gezondheidsgevaren (Deel 3) geldt dat gevaarlijke gevolgen die zijn vastgesteld in passende dierproeven of bij de ervaring met mensen en die consistent zijn met de indelingscriteria normaliter indeling rechtvaardigen. Wanneer er gegevens over zowel mensen als dieren beschikbaar zijn en deze elkaar tegenspreken, worden de kwaliteit en de betrouwbaarheid van de gegevens uit beide bronnen geëvalueerd om een besluit over de indeling te nemen. Over het algemeen hebben adequate, betrouwbare en representatieve gegevens over mensen (waaronder epidemiologische studies, wetenschappelijk gefundeerde casestudies als omschreven in deze bijlage of statistisch onderbouwde ervaring) voorrang op andere gegevens. Het is echter mogelijk dat aan correct opgezette en uitgevoerde epidemiologische studies onvoldoende proefpersonen deelnemen om relatief zeldzame, maar niettemin significante effecten te kunnen opsporen teneinde mogelijk verstorende factoren te beoordelen. Positieve resultaten van correct uitgevoerde dierproeven worden dan ook niet noodzakelijkerwijs ontkracht door een gebrek aan positieve ervaring bij mensen, maar vereisen een beoordeling van de degelijkheid, kwaliteit en het statistische onderscheidingsvermogen van zowel de gegevens over mensen als die over dieren.
1.1.1.5. Bij de indeling van gezondheidsgevaren (Deel 3) zijn de blootstellingsroute, mechanistische informatie en stofwisselingsonderzoeken van belang voor de bepaling van de relevantie van een effect bij mensen. Wanneer dergelijke informatie twijfel doet rijzen omtrent de relevantie bij mensen en de degelijkheid en kwaliteit van die gegevens is bevestigd, kan een lagere indeling gerechtvaardigd zijn. Wanneer er wetenschappelijke bewijzen zijn dat het werkingsmechanisme of de werkingswijze niet relevant is voor mensen, wordt de stof of het mengsel niet ingedeeld.
1.1.2. Specifieke concentratiegrenzen, vermenigvuldigingsfactoren M en algemene ondergrenzen
1.1.2.1. Specifieke concentratiegrenzen of vermenigvuldigingsfactoren worden toegepast overeenkomstig artikel 10.
1.1.2.2. Ondergrenzen
1.1.2.2.1. Ondergrenzen geven aan wanneer met de aanwezigheid van een stof rekening moet worden gehouden met het oog op indeling van een stof die of een mengsel dat de betreffende gevaarlijke stof bevat, als geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel (zie artikel 11).
1.1.2.2.2. De in artikel 11 bedoelde ondergrenzen zijn als volgt:
a) Voor de gezondheids- en milieugevaren in de delen 3, 4 en 5 van deze bijlage:
i) voor stoffen waarvoor een specifieke concentratiegrens is bepaa
[... 872 more characters]
```

### eu-clp-regulation-1272-2008 p-b859f2b7816a2246894d8802 (context by lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108, lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Op het etiket van mengsels die niet als gevaarlijk zijn ingedeeld maar die de volgende stoffen bevatten:
▼M2
— ≥ 0,1 % of meer van een stof die is ingedeeld als huidallergeen van categorie 1 of 1B, inhalatieallergeen van categorie 1 of 1B of kankerverwekkende stof van categorie 2, of
— ≥ 0,01 % of meer van een stof die is ingedeeld als huidallergeen van categorie 1A of inhalatieallergeen van categorie 1A, of
▼M19
— ≥ een tiende van de specifieke concentratiegrens voor een stof die is ingedeeld als huidallergeen of inhalatieallergeen met een specifieke concentratiegrens, of
▼B
— 0,1 % of meer van een stof die is ingedeeld als giftig voor de voortplanting van categorie 1A, 1B of 2, of voor effecten op of via lactatie; of
— een of meer stoffen in een afzonderlijke concentratie van ≥ 1 gewichtsprocent voor niet-gasvormige mengsels en van ≥ 0,2 volumeprocent voor gasvormige mengsels die
— zijn ingedeeld wegens andere gevaren voor de gezondheid of het milieu; of
— waarvoor in de Gemeenschap grenswaarden voor beroepsmatige blootstelling zijn vastgesteld.
▼M32
— ≥ 0,1 % of meer van een stof die is ingedeeld als hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2; of
— ≥ 0,1 % of meer van een stof die is ingedeeld als hormoonontregelaar met gevolgen voor het milieu van categorie 2.
▼B
wordt de volgende vermelding aangebracht:
EUH210 — „Veiligheidsinformatieblad op verzoek verkrijgbaar”.
2.11. Aerosolen
Opgemerkt zij dat aerosolen ook onderworpen zijn aan de bepalingen voor het kenmerken overeenkomstig punt 2.2 en punt 2.3 van de bijlage bij Richtlijn 75/324/EEG.
▼M22
```

### eu-clp-regulation-1272-2008 p-e7f0ac811ad0b11fcc9a09de (context by lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
3.4.3.3. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.4.3.3.1. Het mengsel wordt als inhalatie- of huidallergeen ingedeeld als ten minste één bestanddeel als inhalatie- of huidallergeen is ingedeeld en ten minste in een hoeveelheid van de in ►M2 tabel 3.4.5 ◄ vermelde algemene concentratiegrens voor vaste/vloeibare stoffen en gassen in het mengsel aanwezig is.
3.4.3.3.2. Sommige als allergenen ingedeelde stoffen kunnen bij reeds voor de stof of het mengsel gesensibiliseerde personen een reactie bewerkstelligen wanneer zij in een mengsel aanwezig zijn in een hoeveelheid beneden de in ►M2 tabel 3.4.5 ◄ vermelde concentraties (zie noot 1 bij ►M2 tabel 3.4.6 ◄ ).
▼M2
Tabel 3.4.5
Algemene concentratiegrenzen voor als inhalatie- of huidallergeen ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld als: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Inhalatieallergeen categorie 1 | Huidallergeen categorie 1
Vaste/vloeibare stof | Gas | Alle fysische toestanden
Inhalatieallergeen categorie 1 | ≥ 1,0 % | ≥ 0,2 %
Inhalatieallergeen subcategorie 1A | ≥ 0,1 % | ≥ 0,1 %
Inhalatieallergeen subcategorie 1B | ≥ 1,0 % | ≥ 0,2 %
Huidallergeen categorie 1 | | | ≥ 1,0 %
Huidallergeen subcategorie 1A | | | ≥ 0,1 %
Huidallergeen subcategorie 1B | | | ≥ 1,0 %
▼M2
Tabel 3.4.6
Concentratiegrenzen voor elicitatie van bestanddelen van een mengsel
Bestanddeel ingedeeld als: | Concentratiegrenzen voor elicitatie
Inhalatieallergeen categorie 1 | Huidallergeen categorie 1
```

### eu-clp-regulation-1272-2008 p-fc96a644bddd313f33e53f9f (cited by lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Vaste/vloeibare stof | Gas | Alle fysische toestanden
Inhalatieallergeen categorie 1 | ≥ 0,1 % (noot 1) | ≥ 0,1 % (noot 1)
Inhalatieallergeen subcategorie 1A | ≥ 0,01 % (noot 1) | ≥ 0,01 % (noot 1)
Inhalatieallergeen subcategorie 1B | ≥ 0,1 % (noot 1) | ≥ 0,1 % (noot 1)
Huidallergeen categorie 1 | | | ≥ 0,1 % (noot 1)
Huidallergeen subcategorie 1A | | | ≥ 0,01 % (noot 1)
Huidallergeen subcategorie 1B | | | ≥ 0,1 % (noot 1)
▼M19
Noot 1:
Deze concentratiegrens voor elicitatie wordt gebruikt voor de toepassing van de speciale etiketteringsvoorschriften van bijlage II, afdeling 2.8, ter bescherming van al gesensibiliseerde personen. Voor mengsels die een bestanddeel bevatten in een hoeveelheid gelijk aan of boven deze concentratie, is een veiligheidsinformatieblad vereist. Voor sensibiliserende stoffen met een specifieke concentratiegrens wordt de concentratiegrens voor elicitatie op een tiende van de specifieke concentratiegrens gesteld.
▼B
3.4.4. Voorlichting over de gevaren
▼M2
3.4.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.4.7 vermelde etiketteringselementen gebruikt.
▼M4
Tabel 3.4.7.
Etiketteringselementen voor inhalatie- of huidallergenen
Indeling | Sensibilisatie van de luchtwegen | Sensibilisering van de huid
Categorie 1 en subcategorieën 1A en 1B | Categorie 1 en subcategorieën 1A en 1B
GHS-pictogrammen | [image: image] | [image: image]
```

### eu-clp-regulation-1272-2008 p-68bcdb43a8b64e7b311550e6 (context by lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | H334: Kan bij inademing allergie- of astmasymptomen of ademhalingsmoeilijkheden veroorzaken | H317: Kan een allergische huidreactie veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P261 P284 | P261 P272 P280
Veiligheidsaanbevelingen i.v.m. reactie | P304 + P340 P342 + P311 | P302 + P352 P333 + P313 P321 P362 + P364
Veiligheidsaanbevelingen i.v.m. opslag
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501
▼B
3.5. Mutageniteit in geslachtscellen
3.5.1. Definities en algemene overwegingen
▼M19
3.5.1.1. Onder „mutageniteit in geslachtscellen” wordt verstaan erfelijke genetische mutaties, waaronder erfelijke structurele en numerieke chromosomale afwijkingen van geslachtscellen die zich voordoen na blootstelling aan een stof of mengsel.
▼M19
3.5.1.2. De algemenere begrippen „genotoxisch” en „genotoxiciteit” worden gebruikt voor stoffen of processen die de structuur, de informatie of de segregatie van DNA veranderen, waaronder ook stoffen en processen die DNA-beschadigingen opleveren doordat zij de normale replicatieprocessen beïnvloeden of die op niet-fysiologische wijze de DNA-replicatie (tijdelijk) veranderen. Resultaten van genotoxiciteitstests worden gewoonlijk beschouwd als indicatoren van mutagene effecten.
3.5.1.3. De algemenere begrippen „genotoxisch” en „genotoxiciteit” worden gebruikt voor stoffen of processen die de structuur, de informatie of de segregatie van DNA veranderen, waaronder ook stoffen en processen die DNA-beschadigingen opleveren doordat zij de normale replicatieprocessen beïnvloeden of die op niet-fysiologische wijze de DNA-replicatie (tijdelijk) veranderen. Resultaten van genotoxiciteitstests worden gewoonlijk beschouwd als indicatoren van mutagene effecten.
▼B
3.5.2. Indelingscriteria voor stoffen
3.5.2.1. Onder deze gevarenklasse vallen voornamelijk stoffen die erfelijk overdraagbare mutaties in de geslachtscellen van mensen kunnen veroorzaken. Bij de indeling van stoffen en mengsels in deze gevarenklasse wordt echter ook rekening gehouden met de resultaten van tests op mutageniteit of genotoxiciteit die in vitro of in vivo in somatische en geslachtscellen van zoogdieren worden uitgevoerd.
3.5.2.2. Stoffen worden overeenkomstig tabel 3.5.1 in een van de twee categorieën voor mutageniteit in geslachtscellen ingedeeld.
Tabel 3.5.1
Gevarencategorieën voor mutagene stoffen in geslachtscellen
```

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML//EN" "xhtml-strict.dtd">
02008R1272 — NL — 01.07.2026 — 031.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B | ►C8 VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 ◄ (Voor de EER relevante tekst) (PB L 353 van 31.12.2008, blz. 1)
Gewijzigd bij:
| | Publicatieblad
nr. | blz. | datum
►M1 | VERORDENING (EG) Nr. 790/2009 VAN DE COMMISSIE van 10 augustus 2009 | L 235 | 1 | 5.9.2009
►M2 | VERORDENING (EU) nr. 286/2011 van de Commissie van 10 maart 2011 | L 83 | 1 | 30.3.2011
M3 | VERORDENING (EU) Nr. 618/2012 VAN DE COMMISSIE van 10 juli 2012 | L 179 | 3 | 11.7.2012
►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013
►M5 | VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013 | L 158 | 1 | 10.6.2013
M6 | VERORDENING (EU) Nr. 758/2013 VAN DE COMMISSIE van 7 augustus 2013 | L 216 | 1 | 10.8.2013
M7 | VERORDENING (EU) Nr. 944/2013 VAN DE COMMISSIE van 2 oktober 2013 | L 261 | 5 | 3.10.2013
►M8 | VERORDENING (EU) Nr. 605/2014 VAN DE COMMISSIE van 5 juni 2014 | L 167 | 36 | 6.6.2014
M9 | Gewijzigd bij: VERORDENING (EU) 2015/491 VAN DE COMMISSIE van 23 maart 2015 | L 78 | 12 | 24.3.2015
►M10 | VERORDENING (EU) Nr. 1297/2014 VAN DE COMMISSIE van 5 december 2014 | L 350 | 1 | 6.12.2014
►M11 | VERORDENING (EU) 2015/1221 VAN DE COMMISSIE van 24 juli 2015 | L 197 | 10 | 25.7.2015
►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016
►M13 | VERORDENING (EU) 2016/1179 VAN DE COMMISSIE van 19 juli 2016 | L 195 | 11 | 20.7.2016
```

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (context by lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a, lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b)

```text
M14 | VERORDENING (EU) 2017/542 VAN DE COMMISSIE van 22 maart 2017 | L 78 | 1 | 23.3.2017
►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017
►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018
M17 | Bericht betreffende de indeling van pek, koolteer, hoge temperatuur als Aquatic Acute 1 en Aquatic Chronic 1 overeenkomstig Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad 2018/C 239/03 | C 239 | 3 | 9.7.2018
►M18 | VERORDENING (EU) 2018/1480 VAN DE COMMISSIE van 4 oktober 2018 | L 251 | 1 | 5.10.2018
►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019
►M20 | VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019 | L 198 | 241 | 25.7.2019
►M21 | GEDELEGEERDE VERORDENING (EU) 2020/11 VAN DE COMMISSIE van 29 oktober 2019 | L 6 | 8 | 10.1.2020
►M22 | GEDELEGEERDE VERORDENING (EU) 2020/217 van de Commissie van 4 oktober 2019 | L 44 | 1 | 18.2.2020
►M23 | GEDELEGEERDE VERORDENING (EU) 2020/1182 VAN DE COMMISSIE van 19 mei 2020 | L 261 | 2 | 11.8.2020
M24 | GEDELEGEERDE VERORDENING (EU) 2020/1413 VAN DE COMMISSIE van 29 juni 2020 | L 326 | 1 | 8.10.2020
►M25 | GEDELEGEERDE VERORDENING (EU) 2020/1676 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 1 | 13.11.2020
►M26 | GEDELEGEERDE VERORDENING (EU) 2020/1677 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 3 | 13.11.2020
►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021
M28 | GEDELEGEERDE VERORDENING (EU) 2021/797 VAN DE COMMISSIE van 8 maart 2021 | L 176 | 1 | 19.5.2021
►M29 | GEDELEGEERDE VERORDENING (EU) 2021/849 VAN DE COMMISSIE van 11 maart 2021 | L 188 | 27 | 28.5.2021
M30 | GEDELEGEERDE VERORDENING (EU) 2021/1962 VAN DE COMMISSIE van 12 augustus 2021 | L 400 | 16 | 12.11.2021
►M31 | GEDELEGEERDE VERORDENING (EU) 2022/692 VAN DE COMMISSIE van 16 februari 2022 | L 129 | 1 | 3.5.2022
►M32 | GEDELEGEERDE VERORDENING (EU) 2023/707 VAN DE COMMISSIE van 19 december 2022 | L 93 | 7 | 31.3.2023
►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023
```

### public-road-code-amendment-royal-decree-2026-06-30 p-61ad1f70e1323cc11e6a917b (context by lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

```text
Art. 56. In artikel 83, § 1, 1°, tweede lid, van hetzelfde besluit, in de Nederlandse tekst, wordt het woord "der" vervangen door de woorden "van de".
```

### public-road-code-amendment-royal-decree-2026-06-30 p-74a1f81a7c238d45fdab3120 (cited by lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

```text
Art. 57. In artikel 85 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° paragraaf 1, de Franse tekst, wordt vervangen als volgt:
" § 1er. La signalisation routière visée à l'arrêté royal du 1er décembre 1975 portant règlement général sur la police de la circulation routière et de l'usage de la voie publique est réputée avoir la même signification que la signalisation routière respective prévue dans le présent arrêté, et ce, jusqu'au 1er janvier 2045.";
2° paragraaf 2 wordt vervangen als volgt:
" § 2. In afwijking van § 1, de verkeersborden F17, F18 en de wegmarkeringen die overeenstemmen met de artikelen 72.5 en 72.6 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, behouden hun betekenis tot 1 juni 2030. De voertuigen die gebruikt worden voor het schoolvervoer en de taxi's mogen gebruik maken van de busbanen tot 1 juni 2030, ook wanneer dit niet is vermeld op het bord dat de busbaan aanduidt.";
3° in paragraaf 3 worden in de Franse tekst de volgende wijzigingen aangebracht:
a) de woorden "En dérogation du § 1er" worden vervangen door de woorden "En dérogation au § 1er";
b) de woorden "les signaux routiers respectifs prévus" worden vervangen door de woorden "la signalisation routière respective prévue".
```

### public-road-code-amendment-royal-decree-2026-06-30 p-8f5d2ffcb91bb51354e24fc9 (context by lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

```text
Art. 58. In artikel 86 van hetzelfde besluit wordt de datum van "1 september 2026" vervangen door de datum "1 juni 2027".
```

### road-code-1975 p-198f2e57674cb485b32adef9 (context by lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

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

### road-code-1975 p-f08596d48fdd3e066d50d863 (cited by lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

```text
De streep tussen de rijstroken kan eventueel een onderbroken streep zijn.
(Het bord mag aangevuld worden om de voorsorteringsstroken voorbehouden voor het verkeer van fietsers en bestuurders van tweewielige bromfietsen aan te duiden.) <KB 1990-07-20/40, art. 25, 1°, 002; Inwerkingtreding : 01-01-1991>
(F 14
(Model niet opgenomen om technische redenen. Zie B.St. 25/09/1990, p. 18245)
Opstelvak voor fietsers en bestuurders van tweewielige bromfietsen.) <KB 1990-07-20/40, art. 25, 2°, 002; Inwerkingtreding : 01-01-1991>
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

### road-code-1975 p-a524562edffb143cdc9498a2 (context by lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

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

### road-code-1975 p-b866f812503d53e23cfa5aa2 (context by lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

```text
(11)<KB 2022-07-30/21, art. 23, 100; Inwerkingtreding : 01-10-2022>
HOOFDSTUK III. - WEGMARKERINGEN.
```

### road-code-1975 p-3c8dc2e3a6d5f8cf88ecbd9b (cited by lk-fae55ac3-69c5-4e1c-8ed1-2c04a5f8926b)

```text
Art. 72.OVERLANGSE MARKERINGEN DIE DE RIJSTROKEN AANDUIDEN.
72.1. Deze wegmarkeringen zijn wit en kunnen bestaan uit :
1° een doorlopende streep;
2° een onderbroken streep;
3° een naast elkaar getrokken doorlopende en onderbroken streep.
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

