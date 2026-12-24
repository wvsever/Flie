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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at f169a6b89814efe926e0ae983d75e3502ab23c10"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.7,
  "detail": "run by the remote factory executor at f169a6b89814efe926e0ae983d75e3502ab23c10"
 }
]
```

## lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3

- inputSha256: `f76e68e3d9fb13b455c8f6eccd266c08848462716f1d40b638c8c049a86b1005`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-72c493d192676a8f37e35596 (context), wellbeing-at-work-code-2017/p-89e860f50072edaff5d037cc (cited), wellbeing-at-work-code-2017/p-6cb14f4490bac2715001a47c (context), wellbeing-at-work-code-2017/p-291d6718ae798568b4910b4a (context), wellbeing-at-work-code-2017/p-8be02572c2c98692724073dd (cited), wellbeing-at-work-code-2017/p-511390b734f4f1704d5754d1 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3","kind":"obligation","title":"Every worker at a display-screen workstation must receive training on how to use it before starting and whenever its organisation is substantially changed, and workers must receive all information on well-being at their screen workstation, in particular on the measures taken under arts. VIII.2-3, VIII.2-5 and I.4-5; driver positions, transport and public systems, portable systems not used continuously at a workstation and small displays are excluded (Codex arts. VIII.2-1 and VIII.2-4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"Deze titel is van toepassing op de werkposten uitgerust met beeldschermen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"bestuurdersplaatsen op voertuigen of machines;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen in transportmiddelen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"zogenaamde \"draagbare\" systemen die niet aanhoudend worden gebruikt op een werkpost;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"conventionele schrijfmachines met leesvenster."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8be02572c2c98692724073dd","quote":"moet iedere werknemer een voorafgaande opleiding krijgen betreffende de wijze van gebruik van de beeldschermwerkpost en telkens wanneer de organisatie ervan ingrijpend wordt gewijzigd."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8be02572c2c98692724073dd","quote":"moeten de werknemers alle informatie ontvangen over alles wat verband houdt met [1 het welzijn]1 op hun beeldschermwerkpost en inzonderheid over de maatregelen die krachtens de artikelen VIII.2-3, VIII.2-5 en I.4-5 worden genomen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8be02572c2c98692724073dd","quote":"<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of workers at display-screen workstations (reading: art. VIII.2-4 is worded passively and does not name the duty-holder; the employer is read as responsible, as under the general training and information duties of arts. I.2-21 and I.2-16 it refers to).","evidenceIds":["e1","e8"]},"action":{"text":"Give every worker prior training on how to use the display-screen workstation, and again whenever its organisation is substantially changed; give the workers all information on everything related to well-being at their screen workstation, in particular on the measures taken under arts. VIII.2-3, VIII.2-5 and I.4-5.","evidenceIds":["e8","e9"]},"conditions":[{"text":"Workstations equipped with display screens (art. VIII.2-1, par. 1).","evidenceIds":["e1"]}],"exceptions":[{"text":"Title VIII.2 does not apply to driver positions on vehicles or machines, computer systems on means of transport, computer systems mainly intended for public use, 'portable' systems not used continuously at a workstation, calculators, cash registers and other equipment with a small display needed for its direct use, and conventional typewriters with a reading window (art. VIII.2-1, par. 2).","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Training before use and each time the organisation of the workstation is substantially changed.","evidenceIds":["e8"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Applies to every worker at a screen workstation, not only habitual users; without prejudice to arts. I.2-21 (training) and I.2-16 (information).","Relevant to office staff rather than site workers using Flie on a phone; whether a phone or tablet is a 'portable' system not used continuously at a workstation is a reading, not verified.","LR5 improvement 2026-12-12: split from the compound record lk-2c409d65-3142-4f92-b187-385ab3dc5d0c, which an independent review found joined independently amendable duties with different triggers or actors; this record is based on the archived consolidated text and the original keeps its text, evidence and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c409d65-3142-4f92-b187-385ab3dc5d0c","evidenceIds":["e1"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VIII.2-4, Art. VIII.2-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aaf59c65-3da7-4d54-8bef-a58dee5325be

- inputSha256: `ebd90ee6f1882ba2610b2cc49f74bd9fb2ce7ffca49b80d9b99e3a363af02366`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-3dfc4130cb203197cba5e1a6 (context), flemish-vlarema-2012/p-bde5aea1c8e6ae8b253fd14c (cited), flemish-vlarema-2012/p-829637951309e1486bd5123c (context), flemish-vlarema-2012/p-924f69bc071cf068795c0e01 (context), flemish-vlarema-2012/p-0228b9e3e01162c7381e1ca2 (cited), flemish-vlarema-2012/p-cebc472d79ad4a24750f688d (context), flemish-vlarema-2012/p-c7f18f3eb38ae45e394bd261 (context), flemish-vlarema-2012/p-53e772339e680deb170671f6 (cited), flemish-vlarema-2012/p-8c4d49dc9b4d69836b47340a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aaf59c65-3da7-4d54-8bef-a58dee5325be","kind":"obligation","title":"Flemish VLAREMA art. 6.1.1.2 § 1 and § 7 with art. 6.1.1.1, 7° (versions from 23 July 2026 and 8 April 2024): an identification form accompanies every transport of waste, and the carrier, or the waste producer carrying its own waste with its own vehicles, may transport waste only with it; exceptions include the self-employed person or small business with fewer than ten employees, not a waste processor, taking its own waste to a waste collection point, and the producer of waste arising from maintenance services provided to third parties taking that waste to its own business premises or to a processing installation; the exceptions keep the duty to hand over business waste against a delivery receipt; since 1 January 2023 the form is digital, from an OVAM-approved system, and the producer that makes its own arrangements, the collector, dealer or broker keeps it for at least five years","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"§ 1. Een identificatieformulier is aanwezig tijdens het vervoer van alle afvalstoffen, met uitzondering van :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"4° de afvalstoffenproducent van afvalstoffen die zijn ontstaan uit verleende onderhoudsdiensten bij derden, die de afvalstoffen naar zijn bedrijfsterrein of naar een verwerkingsinrichting brengt;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"De uitzondering op het gebruik van een identificatieformulier geldt met behoud van de verplichte afgifte van bedrijfsafvalstoffen tegen de ontvangst van een afgiftebewijs als vermeld in artikel 25 van het Materialendecreet."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"Vanaf 1 januari 2023 is het verplicht om een digitaal identificatieformulier te gebruiken, afgeleverd door een systeem dat door de OVAM werd goedgekeurd."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-0228b9e3e01162c7381e1ca2","versionId":"1499485","versionStart":"2024-04-08","quote":"7° de vervoerder en de afvalstoffenproducent die met eigen transportmiddelen de eigen afvalstoffen vervoert, mogen afvalstoffen alleen vervoeren als er een identificatieformulier als vermeld in artikel 6.1.1.2, bijgevoegd is;"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-53e772339e680deb170671f6","versionId":"1546449","versionStart":"2026-07-23","quote":"§ 7. De afvalstoffenproducent die zelf regelingen treft, de inzamelaar, afvalstoffenhandelaar of -makelaar bewaart het digitale, volledig ingevulde identificatieformulier gedurende een periode van minimaal vijf jaar."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"1° de inzameling in één ophaalronde van huishoudelijke afvalstoffen, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen of niet-gevaarlijke bedrijfsafvalstoffen;"}],"actor":{"text":"The carrier of waste, and the waste producer that transports its own waste with its own vehicles.","evidenceIds":["e6"]},"action":{"text":"Transports waste only with an identification form, digital since 1 January 2023, and keeps the completed form for at least five years where it makes its own arrangements.","evidenceIds":["e1","e6","e5","e7"]},"conditions":[{"text":"The exceptions keep the obligation to hand over business waste against a delivery receipt ('afgiftebewijs') under art. 25 of the Materials Decree.","evidenceIds":["e4"]}],"exceptions":[{"text":"No identification form is needed, among others, for: collection rounds of household-type or non-hazardous business waste; a self-employed person or small business with fewer than ten employees, not a waste processor, taking its own waste to a waste collection point; a producer taking waste that arose from maintenance services provided to third parties to its own business premises or to a processing installation.","evidenceIds":["e8","e2","e3"]}],"timing":[{"text":"A digital identification form from an OVAM-approved system has been compulsory since 1 January 2023; the completed digital form is kept for at least five years.","evidenceIds":["e5","e7"]}],"limitations":["Phase-2 follow-up of research batch P1-077 (rb-b40045c2fd9392c3225dc356), 9 December 2026, written from texts archived after the batch's first pass; see docs/legal-knowledge/research-results/p1-077.md.","Source: flemish-vlarema-2012 (Codex Vlaanderen WetgevingDocument 1021756). Codex VolledigDocument fetched on 9 December 2026 shows art. 6.1.1.2 in its version from 23 July 2026 and art. 6.1.1.1 in its version from 8 April 2024 as current, with no future version of either, and the same text as the archived copy. A consolidation is not the Official Gazette: the Gazette texts were not read.","Only § 1, the digital-form sentence and § 7 were claimed; the content of the form (§§ 2-3), signatures and copies (§§ 4-6), the other exceptions (§ 1, 2° and 5°-10°) and the other transport conditions of art. 6.1.1.1 (packing, separation of hazardous waste, registration of start and delivery by the carrier) were read but not claimed. Whether a construction site counts as 'maintenance services provided to third parties' is not settled by the text; new-build and demolition work may not be maintenance. Whether a contractor that transports its own waste must also be registered as a carrier was not examined. Art. 25 of the Materials Decree (delivery receipt) was not read here.","Septic-tank sludge is special waste under VLAREMA art. 4.1.2, 29° (see lk-77ed87eb).","For Flie: a work order that produces waste could hold the identification form number or the delivery receipt as an attachment for the office, as the company's own records; Flie must not issue identification forms or claim that an exception applies.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e1","e2","e3","e4","e5","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b76b1c8d-60b7-418f-aefc-9e0d4aae2cc6

- inputSha256: `8bc05f4705987fe214c2f81c9954fee07977b08640b314aba116203514e4d8e6`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-e363d2582060e0b9ff7941b4 (context), flemish-vlarema-2012/p-e2d8c99ffe8b535794f66dd6 (cited), flemish-vlarema-2012/p-63d32bc8301177d22b5707f8 (cited), flemish-vlarema-2012/p-34cd0b34f2846e73073c99e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b76b1c8d-60b7-418f-aefc-9e0d4aae2cc6","kind":"obligation","title":"VLAREMA art. 4.3.3/1 §§ 1-2 (version from 1 July 2024): the contractor of construction, demolition, dismantling and renovation works ensures that the art. 4.3.2 fractions arise separately on site and are collected and removed separately; for demolition works that need a demolition follow-up plan, and for permitted new-build of more than 1000 m3 non-residential or 5000 m3 mainly residential volume (single-family houses excluded), it draws up a waste management and demolition plan that must exist before the works start and be shown on first request","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-e2d8c99ffe8b535794f66dd6","versionId":"1499354","versionStart":"2024-07-01","quote":"§1. De opdrachtnemer van de bouw-, sloop-, ontmantelings- en renovatiewerken neemt de nodige maatregelen om ervoor te zorgen dat de fracties bouw- en sloopafval, vermeld in artikel 4.3.2, bij het bouwen, slopen, ontmantelen of renoveren op de werf als een afzonderlijke fractie vrijkomen en is verantwoordelijk voor de correcte gescheiden inzameling en afvoer van de afvalstoffen op de bouw- en sloopwerf volgens de bepalingen van onderafdeling 5.2.16."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-63d32bc8301177d22b5707f8","versionId":"1499354","versionStart":"2024-07-01","quote":"§2. Voor sloop-, ontmantelings- of renovatiewerken onder het toepassingsgebied van artikel 4.3.3, §1 en bij nieuwbouwwerken bij gebouwen waarvoor een omgevingsvergunning vereist is en waarvan het totale bouwvolume groter is dan 1000 m³ voor alle niet-residentiële gebouwen waarop de vergunning betrekking heeft, of groter dan 5000 m³ voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen, waarop de vergunning betrekking heeft stelt de opdrachtnemer van de bouw-, sloop-, ontmantelings- of renovatiewerken een afvalbeheer- en sloopplan op. Dit afvalbeheerplan moet beschikbaar zijn voor de start van de bouw-, sloop-, ontmantelings- of renovatiewerken."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-63d32bc8301177d22b5707f8","versionId":"1499354","versionStart":"2024-07-01","quote":"1° de voorafgaande afvoer van de afvalfracties die geen bouw- en sloopafval zijn;\n2° de fracties die gescheiden moeten worden ingezameld, conform artikel 4.3.2, en bestemd zijn voor hergebruik en materiaalrecyclage;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-63d32bc8301177d22b5707f8","versionId":"1499354","versionStart":"2024-07-01","quote":"3° voor sloopwerken onder het toepassingsgebied van artikel 4.3.3, §1 houdt het afvalbeheer- en sloopplan rekening met het conform verklaard sloopopvolgingsplan en geeft het bijkomend minstens:\na) een beschrijving van de randvoorwaarden bij slopen en ontmantelen waaronder technische uitvoeringsbeperkingen en hinder- en veiligheidsaspecten. Dit gebeurt door een gemotiveerde verklaring van de veiligheidscoördinator dat de respectievelijke fracties niet gescheiden kunnen vrijkomen en kunnen ingezameld worden omwille van veiligheid, stabiliteit of gevaar voor werknemers;\nb) een beschrijving van de gebruikte sloopmethode en -technieken en daaruit volgend de bepaling van de mogelijke implicaties op de kwaliteit van de ingezamelde fracties;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-63d32bc8301177d22b5707f8","versionId":"1499354","versionStart":"2024-07-01","quote":"4° de organisatie van de gescheiden inzameling op de werf van de verschillende afvalfracties;\n5° een overzicht van de verschillende inzamelrecipiënten voor afvalstoffen met aanduiding van welke stoffen dit wel en niet zal bevatten in functie van de afvoer naar daartoe vergunde inrichtingen;\n6° de organisatie van de afvoer van de afvalstoffen in functie van het vrijkomen van de verschillende fracties tijdens de bouw-, sloop-, ontmantelings- of renovatiewerken."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-63d32bc8301177d22b5707f8","versionId":"1499354","versionStart":"2024-07-01","quote":"Het afvalbeheerplan moet op eerste verzoek ter beschikking gesteld worden van de toezichthouder, de sloopbeheerorganisatie, de deskundige die het controlebezoek uitvoert in kader van de sloopopvolging en de OVAM.\nDe minister kan de bepalingen omtrent het afvalbeheer- en sloopplan, vermeld in het eerste lid, verder uitwerken. De OVAM kan een template van een afvalbeheer- en sloopplan ter beschikking stellen op zijn website."}],"actor":{"text":"The contractor (opdrachtnemer) of the construction, demolition, dismantling or renovation works.","evidenceIds":["e1","e2"]},"action":{"text":"Organises separate arising, collection and removal of the construction and demolition fractions on site and, within the scope of § 2, draws up a waste management and demolition plan.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The plan is required for demolition, dismantling or renovation works within art. 4.3.3 § 1 and for new-build works on buildings needing an environmental permit with a total building volume above 1000 m3 (all non-residential buildings of the permit) or above 5000 m3 (mainly residential buildings, single-family houses excluded).","evidenceIds":["e2"]},{"text":"The plan covers at least prior removal of waste that is not construction and demolition waste and the fractions to be collected separately for reuse and recycling.","evidenceIds":["e3"]},{"text":"For demolition under art. 4.3.3 § 1 it follows the approved demolition follow-up plan and adds the demolition boundary conditions, through a reasoned statement of the safety coordinator where fractions cannot be separated, and the demolition method and its effect on fraction quality.","evidenceIds":["e4"]},{"text":"It also covers the organisation of separate collection on site, an overview of containers with what they may and may not hold, and the planning of removals as fractions arise.","evidenceIds":["e5"]},{"text":"It is made available on first request to the supervisor, the demolition management organisation, the expert doing the control visit and OVAM; the minister may detail it and OVAM may publish a template.","evidenceIds":["e6"]}],"timing":[{"text":"The plan must be available before the construction, demolition, dismantling or renovation works start.","evidenceIds":["e2"]}],"quantities":[{"text":"Volume thresholds for new build: more than 1000 m3 non-residential, more than 5000 m3 mainly residential (single-family houses excluded).","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 4.3.3/1 is shown in its version 'vanaf 2024-07-01'; § 1 (p-e2d8c99ffe8b535794f66dd6) lies outside the batch and was cited as context. Whether a ministerial elaboration or an OVAM template exists was not checked.","For Flie: a site in Flanders could hold the plan as a document with its date before the start date and list the containers named in it; Flie must not compute building volumes or decide whether the plan is required.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.3.3/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c5375cbb-3b0b-4d71-89ec-715d58dcc515

- inputSha256: `b75310ccffa452aa7f927f82cb70cc7b5d731a4c2c110d53324f609c18cae2de`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context), flemish-vlarema-2012/p-0356f74ee647624047d716e0 (cited), flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (context), flemish-vlarema-2012/p-486e795730aa885584962b75 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5375cbb-3b0b-4d71-89ec-715d58dcc515","kind":"definition","title":"VLAREMA art. 1.2.1 § 2, 60°/2 (version from 23 July 2026): backfilling (opvulling) is a recovery operation in which non-hazardous waste is used to restore excavated areas or for engineering purposes in landscaping; the waste must replace non-waste materials, be suitable for those purposes and be limited to the quantity strictly necessary","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-0356f74ee647624047d716e0","versionId":"1546414","versionStart":"2026-07-23","quote":"60° /2 opvulling: een handeling voor nuttige toepassing waarbij niet-gevaarlijk afval wordt gebruikt voor het herstel van uitgegraven terreinen of voor civieltechnische toepassingen bij de landschapsaanleg. Afval dat wordt gebruikt voor opvulling moet dienen ter vervanging van niet-afvalmaterialen, geschikt zijn voor de voornoemde doelen en worden beperkt tot de hoeveelheid die strikt noodzakelijk is om die doelen te bereiken;"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"§2. In dit besluit wordt verstaan onder :"}],"actor":{"text":"Anyone applying VLAREMA (the Flemish waste and materials decree), including contractors that produce waste or use building materials.","evidenceIds":["e2"]},"action":{"text":"Backfilling means a recovery operation in which non-hazardous waste is used to reclaim excavated areas or for engineering purposes in landscaping; waste used for backfilling must substitute non-waste materials, be suitable for those purposes and be limited to the quantity strictly necessary to achieve them.","evidenceIds":["e1"]},"conditions":[{"text":"The definition applies for the purposes of VLAREMA ('In dit besluit wordt verstaan onder').","evidenceIds":["e2"]}],"limitations":["Split from lk-b1a0a7ee-8572-47e0-9320-9f0a38a6edbc (LR5 improvement 2026-12-16), which bundled six definitions of art. 1.2.1 § 2; this record holds only point 60°/2 (opvulling).","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 1.2.1 § 2 is shown in Codex version 1546414 'vanaf 2026-07-23' with no end date, which includes the amendments of the decree of 5 June 2026 (according to the LR5 initial reviews of 16 December 2026 those added only points 83°/0/1 and 83°/0/2). Official Gazette text not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b1a0a7ee-8572-47e0-9320-9f0a38a6edbc","evidenceIds":["e1"],"note":"Successor for the definition in art. 1.2.1 § 2, 60°/2, of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.2.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc

- inputSha256: `ed0996c9e92bf44d8fc217031e03df84a32c5ec22f2854346b115055e9500388`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-72c493d192676a8f37e35596 (context), wellbeing-at-work-code-2017/p-89e860f50072edaff5d037cc (cited), wellbeing-at-work-code-2017/p-6cb14f4490bac2715001a47c (context), wellbeing-at-work-code-2017/p-8be02572c2c98692724073dd (context), wellbeing-at-work-code-2017/p-511390b734f4f1704d5754d1 (cited), wellbeing-at-work-code-2017/p-775b658c9ba44fef40be8e37 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc","kind":"obligation","title":"For workers who habitually use display-screen equipment for a significant part of their normal working time, the employer must see to it that the worker has a special corrective device related only to the screen work, at the employer's cost, where the ophthalmological examination requires it and a normal corrective device does not allow screen work (Codex arts. VIII.2-1 and VIII.2-5, 2°)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"Deze titel is van toepassing op de werkposten uitgerust met beeldschermen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"bestuurdersplaatsen op voertuigen of machines;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen in transportmiddelen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"zogenaamde \"draagbare\" systemen die niet aanhoudend worden gebruikt op een werkpost;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-89e860f50072edaff5d037cc","quote":"conventionele schrijfmachines met leesvenster."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"gewoonlijk en gedurende een aanzienlijk deel van hun normale werktijd gebruik maken van beeldschermapparatuur"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"moet de werkgever ervoor waken dat de volgende maatregelen worden genomen"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"als de resultaten van het oftalmologisch onderzoek het vereisen en indien een normaal correctiemiddel de uitoefening van werk op een beeldscherm niet mogelijk maakt"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"moet de werknemer beschikken over een speciaal correctiemiddel dat uitsluitend met het betrokken werk verband houdt."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-511390b734f4f1704d5754d1","quote":"De kosten van dit speciale middel vallen ten laste van de werkgever."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of workers who habitually and for a significant part of their normal working time use display-screen equipment.","evidenceIds":["e8","e9"]},"action":{"text":"See to it that the worker has a special corrective device related exclusively to the screen work concerned; the cost of that special device is borne by the employer.","evidenceIds":["e9","e11","e12"]},"conditions":[{"text":"Workstations equipped with display screens (art. VIII.2-1, par. 1).","evidenceIds":["e1"]},{"text":"Only for workers who use display-screen equipment habitually and for a significant part of their normal working time.","evidenceIds":["e8"]},{"text":"The special corrective device is due only if the results of the ophthalmological examination require it and a normal corrective device does not allow work at a screen; the survey trigger of art. VIII.2-5, 1° does not apply to this duty.","evidenceIds":["e10"]}],"exceptions":[{"text":"Title VIII.2 does not apply to driver positions on vehicles or machines, computer systems on means of transport, computer systems mainly intended for public use, 'portable' systems not used continuously at a workstation, calculators, cash registers and other equipment with a small display needed for its direct use, and conventional typewriters with a reading window (art. VIII.2-1, par. 2).","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 12 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Art. VIII.2-3 was read as context: par. 1 requires a risk analysis of screen workstations at least every five years and appropriate measures; par. 2 lets that analysis be completed, where necessary, with a survey of the workers or another instrument under the occupational physician's responsibility, whose collective results go to the employer and the Committee. Those duties and the work-break measures of par. 3 are not recorded here.","Relevant to office staff rather than site workers using Flie on a phone; whether a phone or tablet is a 'portable' system not used continuously at a workstation is a reading, not verified.","LR5 improvement 2026-12-12: split from lk-b087a8d6-ddc1-4e99-8dd7-4eb518529d22, which a blind final review (run-lr5-opus-w3-finF5-b) found joined art. VIII.2-5, 1° and 2° with different triggers and consequences; this record states item 2° (special corrective device at the employer's cost). The adapted health assessment of item 1° is in lk-2806ae47-9e9f-4b92-9496-76f35b0217ea. The ophthalmological examination itself is not defined in art. VIII.2-5 and was not traced to another article. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b087a8d6-ddc1-4e99-8dd7-4eb518529d22","evidenceIds":["e9"],"note":"Atomic successor: art. VIII.2-5, 2° (special corrective device at the employer's cost)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VIII.2-1, Art. VIII.2-5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1

- inputSha256: `1c89b9ea60203982be9be7b3550ea34d0d0e6b28e82770d36cc024be67faaba7`
- dependencyDigests: `{}`
- passages: royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (cited), royal-decree-213-1983/p-a6b99715eb9397849c7d7684 (cited), royal-decree-213-1983/p-ec7a6f5d7af3d6827faa1955 (cited), royal-decree-213-1983/p-c94e7c80b503d64e1dd8b522 (context), royal-decree-213-1983/p-e6a960a2b8d164dbc8397e32 (context), royal-decree-213-1983/p-e6abca1e49b4b060d49b716c (cited), royal-decree-213-1983/p-011b65d5711e77fdf19fa14b (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (context), social-penal-code-2010/p-f4655a331c9706d5497f381e (context), social-penal-code-2010/p-2f3cf7a65a691c3402f999da (cited), social-penal-code-2010/p-23188aa46b3355190fdeb038 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1","kind":"prohibition","title":"Royal decree no. 213 arts. 3-4: PC 124 manual workers may not be employed on the rest days fixed under art. 2, second paragraph (literally the 1987-1992 dates; whether later statutory rest days are covered is open), except where Sunday work is allowed by art. 12 of the Labour Act or for customer service at building-materials traders; workers who do work get compensatory rest within six weeks","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen."},{"id":"e2","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;"},{"id":"e3","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen."},{"id":"e4","sourceId":"royal-decree-213-1983","passageId":"p-ec7a6f5d7af3d6827faa1955","quote":"hebben recht op inhaalrust"},{"id":"e5","sourceId":"royal-decree-213-1983","passageId":"p-ec7a6f5d7af3d6827faa1955","quote":"Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht."},{"id":"e6","sourceId":"royal-decree-213-1983","passageId":"p-e6abca1e49b4b060d49b716c","quote":"Inwerkingtreding : 1 januari 1983"},{"id":"e7","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen."},{"id":"e8","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"<W 2000-08-12/62, art. 169, 2"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"Art. 156.Werkverbod op rustdagen"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"een werknemer heeft laten werken op een rustdag, behalve in de wettelijke toegestane gevallen;"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"<W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>"}],"actor":{"text":"Employers under Joint Committee 124 employing manual workers.","evidenceIds":["e1"]},"action":{"text":"May not employ those workers on the rest days fixed under art. 2, second paragraph (see conditions for the scope question).","evidenceIds":["e1"]},"conditions":[{"text":"Workers employed on a rest day under these exceptions are entitled to compensatory rest.","evidenceIds":["e4"]},{"text":"Scope question: art. 3 refers to the days fixed under art. 2, second paragraph (the 1987-1992 dates); the entitlement to six rest days for every year after 2000 was inserted in art. 2 by the Act of 12 August 2000 without a matching change to arts. 3-4. Social Penal Code art. 156 ('Werkverbod op rustdagen') punishes making a worker work 'op een rustdag' in breach of this decree, which presupposes a ban, but penal law is read strictly. Whether the ban covers the post-2000 statutory rest days is not settled by the texts.","evidenceIds":["e1","e7","e8","e9","e10"]}],"exceptions":[{"text":"Work on those days is allowed when Sunday work is permitted by art. 12 of the Labour Act of 16 March 1971, or for workers assigned to customer service at building-materials traders.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The compensatory rest day must be granted within the six weeks following the day worked.","evidenceIds":["e5"]},{"text":"The decree applies from 1 January 1983.","evidenceIds":["e6"]}],"limitations":["Research package rq-ba5168e6d5805142c9a3254040e6bf23. Passages p-a6b99715eb9397849c7d7684 (art. 3) and p-ec7a6f5d7af3d6827faa1955 (art. 4).","Royal decree no. 213 of 26 September 1983 on working time in companies under the Joint Committee for Construction (Belgian Official Gazette 7 October 1983, in force 1 January 1983), archived Justel consolidated Dutch text with updates to 10 January 2022 (title passage p-e6abca1e49b4b060d49b716c). It is legislation (a special-powers royal decree with force of law); no binding-decree question arises. Amendments after 10 January 2022 were not checked.","The archived HTML renders the paragraph and degree signs and some accented letters (for example 'comité') as U+FFFD; quotes avoid those characters.","Arts. 3 and 4 refer only to the dates fixed under art. 2, second paragraph (1987-1992). The Act of 12 August 2000 inserted the post-2000 entitlement (cited by the annual decrees as art. 2, sixth paragraph) without amending arts. 3-4, and the annual decrees of 18 May 2022, 19 December 2025 and 4 October 2026 only fix dates and contain no ban. Social Penal Code art. 156 ('Werkverbod op rustdagen', level 2 sanction; lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5) punishes making a worker work 'op een rustdag' in breach of royal decree no. 213, which presupposes a ban, but penal law is read strictly. Whether the ban covers the post-2000 statutory days is therefore not settled by the texts: an open question for the company's advisor, not a conflict between sources, and no company-set value depends on it. The six conventional rest days have their own express ban in the PC 124 working-time agreements, which state that they apply without prejudice to the rest days of royal decree no. 213: the CAO of 10 February 2022, art. 3 (generally binding by royal decree of 8 January 2023), and the CAO of 2 July 2026, art. 7 (binding status not checked). Their exceptions differ from arts. 3-4 (they add a usual period of intense activity and exclude transport from the customer-service exception) and compensatory rest is due within 7 months in the intense-activity case (art. 4 and art. 8 respectively).","For Flie: planning or check-in on a statutory construction rest day for a PC 124 manual worker could be flagged to the office as possibly prohibited ('may be prohibited: royal decree no. 213 art. 3, Social Penal Code art. 156'), with the two exceptions shown; Flie must not block a worker on this basis.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e11","e6","e13"],"note":"1 July 2011 is the start of the Social Penal Code, whose Art. 156 the record cites only for its scope question. The ban and the compensatory rest of Art. 3 and Art. 4 of royal decree no. 213 already apply from 1 January 1983, and the quoted entitlement for the years after 2000 in Art. 2 from 10 September 2000. The archived copy shows no later amendment for the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cb0f26ff-6003-4a00-86f5-c20ac322e362

- inputSha256: `c55a4c153bbde06db7b1a727c6a61d3c5ae58a5515ea56370e496bd256b19766`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (cited), flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context), flemish-vlarema-2012/p-486e795730aa885584962b75 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-cb0f26ff-6003-4a00-86f5-c20ac322e362","kind":"definition","title":"VLAREMA art. 1.2.1 § 2, 29° (version from 23 July 2026): recycled aggregates (gerecycleerde granulaten) are aggregates from the mechanical treatment of inorganic material from built structures, such as concrete, asphalt, mixed and masonry granulate, recycled lumps, asphalt crusher sand, crusher screening sand, sorting screen granulate and sorting screen sand, that are certified under the unit regulation for recycled aggregates","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-aa31101884c11e8409b33408","versionId":"1546414","versionStart":"2026-07-23","quote":"29° gerecycleerde granulaten : granulaten die ontstaan door mechanische behandeling van anorganisch materiaal dat afkomstig is van bouwkundige constructies, zoals betongranulaat, asfaltgranulaat, menggranulaat,\nmetselwerkgranulaat, gerecycleerde brokken, brekerzand van asfalt, brekerzeefzand, sorteerzeefgranulaat en sorteerzeefzand en die gecertificeerd zijn volgens het eenheidsreglement gerecycleerde granulaten;"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"§2. In dit besluit wordt verstaan onder :"}],"actor":{"text":"Anyone applying VLAREMA (the Flemish waste and materials decree), including contractors that produce waste or use building materials.","evidenceIds":["e2"]},"action":{"text":"Recycled aggregates means aggregates produced by mechanical treatment of inorganic material from built structures, such as concrete granulate, asphalt granulate, mixed granulate, masonry granulate, recycled lumps, asphalt crusher sand, crusher screening sand, sorting screen granulate and sorting screen sand, that are certified under the unit regulation for recycled aggregates (eenheidsreglement gerecycleerde granulaten).","evidenceIds":["e1"]},"conditions":[{"text":"The definition applies for the purposes of VLAREMA ('In dit besluit wordt verstaan onder').","evidenceIds":["e2"]}],"limitations":["Split from lk-b1a0a7ee-8572-47e0-9320-9f0a38a6edbc (LR5 improvement 2026-12-16), which bundled six definitions of art. 1.2.1 § 2; this record holds only point 29° (gerecycleerde granulaten).","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 1.2.1 § 2 is shown in Codex version 1546414 'vanaf 2026-07-23' with no end date, which includes the amendments of the decree of 5 June 2026 (according to the LR5 initial reviews of 16 December 2026 those added only points 83°/0/1 and 83°/0/2). Official Gazette text not checked.","The unit regulation for recycled aggregates itself is not read here; whether a given batch is certified is a fact the supplier's documents establish.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b1a0a7ee-8572-47e0-9320-9f0a38a6edbc","evidenceIds":["e1"],"note":"Successor for the definition in art. 1.2.1 § 2, 29°, of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.2.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d3c085a7-7bce-4447-9dbb-5dcfdb553b4a

- inputSha256: `2bee6d128f8b2360c9e5fda5d203f746d75c42d91fdae0a17800eb553ded53d9`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-d93daa0c4bf857fa2cfc7614 (context), flemish-vlarema-2012/p-6f2745806ab892939550296f (cited), flemish-vlarema-2012/p-e53cf68652d7eda14f2fa185 (context), flemish-vlarema-2012/p-96e3b58a39e6992add97dfdc (context), flemish-vlarema-2012/p-5403c3c383402548ca17e92f (cited), flemish-vlarema-2012/p-e42516633121e0b495aeed72 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3c085a7-7bce-4447-9dbb-5dcfdb553b4a","kind":"obligation","title":"VLAREMA arts. 7.4.1 and 7.4.2 § 3 (version from 8 April 2024): each year OVAM selects, with reasons, Flemish users of raw materials and the raw materials on which they must report, publishing the list by 31 December of the previous year; a selected user reports annual totals of the selected raw materials from its incoming materials register, separately per kind, composition, application and origin (region within Belgium, country abroad)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-6f2745806ab892939550296f","versionId":"1499517","versionStart":"2024-04-08","quote":"De OVAM maakt jaarlijks een gemotiveerde selectie van Vlaamse grondstoffengebruikers en de grondstoffen waarover zij moeten rapporteren om gegevens te verzamelen over het gebruik van grondstoffen in het Vlaamse Gewest."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-6f2745806ab892939550296f","versionId":"1499517","versionStart":"2024-04-08","quote":"De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-5403c3c383402548ca17e92f","versionId":"1499518","versionStart":"2024-04-08","quote":"§ 3. De verslaggeving heeft betrekking op alle gebruikte grondstoffen die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid. De verslaggeving bevat de jaartotalen uit het inkomende materialenregister, vermeld in artikel 7.2.2.3. Voor grondstoffen die in aard, samenstelling, toepassingswijze of plaats van herkomst (binnen België het gewest, buiten België het land) verschillen, moeten afzonderlijke totalen worden ingevuld."}],"actor":{"text":"A Flemish user of raw materials selected by OVAM (for example a contractor using recycled aggregates, if selected).","evidenceIds":["e1"]},"action":{"text":"Reports annual totals of the selected raw materials it used, from its incoming materials register.","evidenceIds":["e3"]},"conditions":[{"text":"Separate totals for raw materials differing in nature, composition, application or place of origin (region within Belgium, country outside Belgium).","evidenceIds":["e3"]}],"timing":[{"text":"OVAM publishes the selection by 31 December of the year before the reporting year.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); arts. 7.4.1 and 7.4.2 are shown in their versions 'vanaf 2024-04-08'. The reporting deadline and §§ 1-2 of art. 7.4.2 and the incoming materials register (art. 7.2.2.3) were not in the batch and were not read.","Whether any construction company is on a current selection list was not checked.","For Flie: only relevant if the company is selected; the office would report itself.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-08","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.4.1, Art. 7.4.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d7722b9f-c50b-47f0-97e2-b80917eff0e7

- inputSha256: `0c529681152a49d2141fc31411fbd2d8c1fe9d75a604ab21c51482f629694f89`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-397fcea7b8eb8407d5ad6512 (context), flemish-vlarema-2012/p-cb60c95e5abeff45faf323d6 (cited), flemish-vlarema-2012/p-8e9abdd94105131f1b6a6333 (context), flemish-vlarema-2012/p-a535ec9ef7e867cac7f7e7b5 (context), flemish-vlarema-2012/p-3be10d6cb087cf87e7b1fed6 (cited), flemish-vlarema-2012/p-51e8e7a33a2704ef807559d7 (context), flemish-vlarema-2012/p-7f66c9b54f33c8add2a385aa (context), flemish-vlarema-2012/p-bf9cab783203a8a1c3a3760d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d7722b9f-c50b-47f0-97e2-b80917eff0e7","kind":"obligation","title":"VLAREMA arts. 2.3.2.2 (version from 27 August 2021) and 5.3.3.2 (version from 1 June 2012): recycled granulates used as raw material must meet the OVAM 'eenheidsreglement' for recycled granulates (a unit regulation approved by the minister and published by extract in the Belgian Official Gazette, governing inspection conditions and procedure); sorting facilities whose sorted rubble is crushed into recycled granulates need a quality assurance system under it; by way of derogation from art. 5.3.1.2, recycled granulates are taken directly and without intermediate storage to the place of use, unless the eenheidsreglement conditions are met","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-cb60c95e5abeff45faf323d6","versionId":"1431592","versionStart":"2021-08-27","quote":"De OVAM stelt een globaal beheersysteem voor gerecycleerde granulaten vast. Dat beheersysteem bevat minstens een door de minister goed te keuren eenheidsreglement dat de voorwaarden en de procedure voor de keuring van gerecycleerde granulaten regelt."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-cb60c95e5abeff45faf323d6","versionId":"1431592","versionStart":"2021-08-27","quote":"De gerecycleerde granulaten die als grondstof worden ingezet, moeten voldoen aan de bepalingen van het eenheidsreglement. Het eenheidsreglement voor gerecycleerde granulaten wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.\nSorteerinrichtingen waarvan het uitgesorteerde puin na verdere bewerking bij een breker wordt afgezet als gerecycleerd granulaat, beschikken over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement gerecycleerde granulaten."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-3be10d6cb087cf87e7b1fed6","versionId":"1191454","versionStart":"2012-06-01","quote":"In afwijking van artikel 5.3.1.2, tweede lid, worden gerecycleerde granulaten rechtstreeks en zonder tussenopslag afgevoerd naar de aanwendingslocatie, tenzij voldaan wordt aan de voorwaarden, vermeld in het eenheidsreglement."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-bf9cab783203a8a1c3a3760d","versionId":"1191448","versionStart":"2012-06-01","quote":"Als de gebruiksvoorwaarden, vermeld in deze afdeling, niet worden gerespecteerd of als de grondstoffen niet worden gebruikt voor de in de grondstofverklaring opgenomen toepassing, worden de betreffende materialen beschouwd als afvalstoffen.\nDe grondstoffen blijven ook tijdens het transport en gedurende de tussentijdse opslag met het oog op het effectieve gebruik grondstoffen."}],"actor":{"text":"Users and suppliers of recycled granulates used as a raw material (for example in road and site works), and sorting facilities whose rubble is crushed into granulates.","evidenceIds":["e2","e3"]},"action":{"text":"Use only recycled granulates that meet the eenheidsreglement and take them directly, without intermediate storage, to the place of use unless the eenheidsreglement conditions for storage are met.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The eenheidsreglement is part of an OVAM management system for recycled granulates, approved by the minister, and governs the conditions and procedure for inspecting recycled granulates.","evidenceIds":["e1"]},{"text":"Art. 5.3.3.2 derogates from the general rule of art. 5.3.1.2, second paragraph, that raw materials keep their status during transport and intermediate storage with a view to use.","evidenceIds":["e3","e4"]},{"text":"Under art. 5.3.1.2, first paragraph, materials whose use conditions are not respected count as waste.","evidenceIds":["e4"]}],"exceptions":[{"text":"Intermediate storage is possible where the conditions of the eenheidsreglement are met.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 2.3.2.2 is shown in a single version (Codex version 1431592, from 27 August 2021, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 5.3.3.2 is shown in its version from 1 June 2012 (Codex version 1191454) and art. 5.3.1.2 in its version from 1 June 2012 (1191448).","The eenheidsreglement itself (conditions, certificates, storage rules) is not in the archive and was not read; it should be archived before any rule is built.","Reading that a breach of the direct-transport rule makes the granulates waste rests on art. 5.3.1.2, first paragraph, and was not confirmed by guidance.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-08-27","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 2.3.2.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb

- inputSha256: `7870666db9446981899253e3de437f4e5b2f0af1f2c98457b6e12b376e616a25`
- dependencyDigests: `{"lk-9610a7fe-9db3-4e59-a214-d887233eb990": "9756455b0b081930fc47ddacfd4ee756e79c66c2f8ae9b9530df7893d600e66d"}`
- passages: flemish-vlarema-2012/p-f791721721ef6fff1f7a4911 (context), flemish-vlarema-2012/p-f607fb0027726663b862119b (cited), flemish-vlarema-2012/p-4ea884d78be7df3cd13ba0d0 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (context), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (cited), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (cited), flemish-vlarema-2012/p-452e00c74f4a40ba2b78068e (context), flemish-vlarema-2012/p-7f66c9b54f33c8add2a385aa (cited), flemish-vlarema-2012/p-bf9cab783203a8a1c3a3760d (cited), flemish-vlarema-2012/p-b01d554b6ecb156072f15239 (context), flemish-vlarema-2012/p-f1db50ba7883f675d626fc35 (cited), flemish-vlarema-2012/p-36282197b9cda7561fcdf662 (context), flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context), flemish-vlarema-2012/p-a535ec9ef7e867cac7f7e7b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb","kind":"obligation","title":"VLAREMA art. 5.3.3.5 § 1 (version from 8 April 2024): a raw material (grondstof: by-product or end-of-waste material) used as a building material (bouwstof) must fulfil a construction function when used and, when used on or in the soil, must be clearly distinguishable from the soil visually and on plan","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-f607fb0027726663b862119b","versionId":"1499395","versionStart":"2024-04-08","quote":"§1. De bouwstof moet bij het gebruik een bouwtechnische functie vervullen. Bij het gebruik van de bouwstof op of in de bodem moet de bouwstof duidelijk visueel en planmatig te onderscheiden zijn van de bodem."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-873fb0821dd13c858368ac09","versionId":"1546414","versionStart":"2026-07-23","quote":"12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-7f66c9b54f33c8add2a385aa","versionId":"1191447","versionStart":"2012-06-01","quote":"Deze afdeling bevat de voorwaarden die moeten zijn vervuld bij het gebruik van grondstoffen."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-f1db50ba7883f675d626fc35","versionId":"1249632","versionStart":"2014-09-22","quote":"De voorwaarden voor gebruik, vermeld in afdeling 2 van bijlage 2.2, gelden voor het gebruik van grondstoffen als bouwstoffen."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-aa31101884c11e8409b33408","versionId":"1546414","versionStart":"2026-07-23","quote":"35° grondstoffen : bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-bf9cab783203a8a1c3a3760d","versionId":"1191448","versionStart":"2012-06-01","quote":"Als de gebruiksvoorwaarden, vermeld in deze afdeling, niet worden gerespecteerd of als de grondstoffen niet worden gebruikt voor de in de grondstofverklaring opgenomen toepassing, worden de betreffende materialen beschouwd als afvalstoffen."}],"actor":{"text":"Whoever uses a raw material (by-product or end-of-waste material, such as certified recycled aggregates) as a building material, in practice the contractor placing it.","evidenceIds":["e1","e3","e4","e5"]},"action":{"text":"Uses the raw material as a building material only where it fulfils a construction (bouwtechnische) function and, when used on or in the soil, keeps it clearly distinguishable from the soil visually and on plan.","evidenceIds":["e1"]},"conditions":[{"text":"The building material is a raw material (grondstof: a by-product or a material that has reached end-of-waste status under arts. 36, 37 or 39 of the Materials Decree, art. 1.2.1 § 2, 35°) used as a building material: art. 5.3.3.5 sits in section 5.3 on materials that are not waste, whose art. 5.3.1.1 states that the section contains the conditions for the use of raw materials, and in subsection 5.3.3 on the use of raw materials as building materials (art. 5.3.3.1). Primary (virgin) building materials that are not raw materials in this sense are outside this article.","evidenceIds":["e3","e4","e5"]},{"text":"This rule is a use condition of section 5.3: under art. 5.3.1.2, if the use conditions of the section are not respected, or the raw materials are not used for the application stated in the raw material declaration, the materials concerned are regarded as waste (the waste rules that then apply are not covered by this record).","evidenceIds":["e6"]},{"text":"'Bouwstof' as defined in VLAREMA art. 1.2.1 § 2, 12°.","evidenceIds":["e2"]}],"limitations":["Split from lk-736012fd-ae5c-44d4-9dba-e18267830f79 (LR5 improvement 2026-12-16), which joined the four rules of art. 5.3.3.5 §§ 1-3; sibling successors lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26, lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b.","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.3.3.5 is shown in Codex version 1499395 'vanaf 2024-04-08' with no end date; the LR5 initial reviews of 16 December 2026 found no later or future version and found that the amending decree of 5 June 2026 does not touch this article. Official Gazette text not checked.","LR5 improvement 2026-12-16: both blind Opus final reviews of the package (run-lr5-opus-w20-g6-fa f1 and g6-fb f1, SCOPE) found that title, actor and conditions stated the rule for any building material although art. 5.3.3.5 governs only raw materials (grondstoffen) used as building materials; verified in the archived arts. 5.3.1.1 (version 1191447 from 1 June 2012), 5.3.3.1 (version 1249632 from 22 September 2014) and 1.2.1 § 2, 35° (version 1546414 from 23 July 2026). Title, actor and action are narrowed, a quoted scope condition is added and art. 5.3.1.2 (non-compliant use makes the material waste, version 1191448 from 1 June 2012) is added as a condition stating the consequence.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-736012fd-ae5c-44d4-9dba-e18267830f79","evidenceIds":["e1"],"note":"Successor for art. 5.3.3.5 § 1 of the compound original, from the same archived passage."},{"type":"DEPENDS_ON","target":"lk-9610a7fe-9db3-4e59-a214-d887233eb990","evidenceIds":["e1","e2"],"note":"The rule applies to a 'bouwstof' as defined in art. 1.2.1 § 2, 12°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e2","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.2.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dff0b74a-1108-4865-8401-e5edad941436

- inputSha256: `2cdfdfd15e244939928e374150c84125e6aad1c1a56aff5f58913b28c08a588b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-420c1171c6e51b8783b725d8 (cited), wellbeing-at-work-code-2017/p-d00fbcc373fc1768252c4a41 (cited), wellbeing-at-work-code-2017/p-d2a0708a07465d43696a1539 (cited), wellbeing-at-work-code-2017/p-164ac1f41e2e040aee5046e2 (context), wellbeing-at-work-code-2017/p-734670898330594a72b68665 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-5b4dfa0eedb4aa86d9e3f622 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-fa2c3be74764f57e074010bd (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-21b5bf4973155c9eb51d1819 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dff0b74a-1108-4865-8401-e5edad941436","kind":"obligation","title":"Work clothing for soiling activities (not protective clothing, which is PPE) must offer all safety, health and quality guarantees, introduce or increase no risk, suit the activity and the working conditions, take ergonomic requirements into account, fit the worker and be non-allergenic, durable, tear-resistant and suited to the season, and its outside may show only the company name, the worker's name, function marks and a barcode (Codex arts. IX.3-1 and IX.3-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"alle veiligheids-, gezondheids- en kwaliteitswaarborgen bieden;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"aangepast zijn zodat zij zelf geen risico invoert of bestaande risico's verhoogt;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"aangepast zijn aan de eisen voor het uitoefenen van de activiteiten door de werknemer en aan de geldende arbeidsvoorwaarden;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"rekening houden met de ergonomische eisen;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"aangepast zijn aan de maten van de werknemer;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"vervaardigd zijn uit niet - allergeen materiaal, slijtvast en niet scheurbaar zijn, en aangepast aan de seizoenen."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"De werkkledij mag aan de buitenkant geen opschriften vertonen, behalve, in voorkomend geval, de benaming van de onderneming, de naam van de werknemer, de merktekens van zijn functie en een \"streepjescode\"."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d2a0708a07465d43696a1539","quote":"zonder kosten voor de werknemers, werkkledij ter beschikking van de werknemers vanaf het begin van hun werkzaamheden"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"De werknemers dragen tijdens hun normale activiteiten werkkledij, indien de aard van de activiteiten bevuilend is en deze activiteiten geen risico's inhouden die het dragen van beschermende kledij noodzakelijk maken."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"De kledij die bedoeld is om de werknemer te beschermen tegen risico's, ongeacht of ze ook tegen bevuiling beschermt, is een PBM waarop de bepalingen van titel 2 van dit boek van toepassing zijn."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"wordt dit uniform of deze gestandaardiseerde kledij niet beschouwd als werkkledij, tenzij dit uniform of deze gestandaardiseerde kledij eveneens bedoeld is om te vermijden dat de werknemer zich vuil maakt door de aard van zijn activiteiten."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"(1)<KB 2023-06-11/05, art. 3, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"(1)<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d2a0708a07465d43696a1539","quote":"<KB 2023-06-11/05, art. 4, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"<KB 2023-06-11/05, art. 3, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e17","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-fa2c3be74764f57e074010bd","quote":"worden de woorden \"Onverminderd de toepassing van artikel I.2-14, tweede lid, stelt de werkgever,\" vervangen door de woorden \"De werkgever stelt\"."}],"actor":{"text":"The employer, which provides the work clothing (art. IX.3-3); the requirements are stated as requirements on the clothing itself.","evidenceIds":["e8"]},"action":{"text":"Ensure the work clothing offers all safety, health and quality guarantees; introduces no risk and does not increase existing risks; is adapted to the requirements of the worker's activities and the working conditions; takes ergonomic requirements into account; fits the worker; and is made of non-allergenic, wear-resistant and tear-resistant material suited to the seasons. Its outside shows no inscriptions other than, where applicable, the company name, the worker's name, the marks of the worker's function and a barcode.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Work clothing within Book IX title 3: clothing worn during normal activities that are soiling and carry no risks requiring protective clothing. Clothing meant to protect against risks, whether or not it also protects against soiling, is PPE governed by title 2 of Book IX; a uniform or standardised clothing prescribed by royal decree or a generally binding collective agreement is not work clothing unless it is also meant to keep the worker clean (art. IX.3-1).","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Art. IX.3-1 was replaced and item 2° of art. IX.3-2 § 1 amended by the royal decree of 11 June 2023, in force 1 August 2023.","evidenceIds":["e13","e12"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Negative scenario: clothing meant to protect against a risk on a site is PPE under Book IX title 2 and is not governed by this record, even if it also protects against soiling.","The worker's prohibition on loose work clothing near moving dangerous equipment (art. IX.3-2 § 1, last paragraph) is stated in lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d.","Relevance to Flie: printing a worker's name or a barcode on clothing is allowed by this text; Flie should not suggest other personal data on clothing.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-2032-imp): split from the compound record lk-e27e32ef-d8a4-48d7-ad97-669173a34162, which two blind Opus initial reviews (run-lr5-opus-w5-2032-a and -b) found bundled the requirements on the work clothing provided by the employer with the separate prohibition, addressed to the worker, on wearing loose work clothing near moving dangerous equipment; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e27e32ef-d8a4-48d7-ad97-669173a34162","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-08-01","evidenceIds":["e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.3-3, Art. IX.3-2, Art. IX.3-1. An earlier wording may have applied before this date. The royal decree of 12 May 2024 changed only the opening words of Art. IX.3-3 from 20 June 2024; the employer already provided the clothing and the quoted words did not change."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b

- inputSha256: `f140df92d21a347ca95c942dff7c2b0ec1ebaf7bc2727ae7598982b7ac802f82`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-4ea884d78be7df3cd13ba0d0 (context), flemish-vlarema-2012/p-27d22b7550958b4c596182f6 (cited), flemish-vlarema-2012/p-45f454f7db862ffb70a52b6b (context), flemish-vlarema-2012/p-452e00c74f4a40ba2b78068e (context), flemish-vlarema-2012/p-7f66c9b54f33c8add2a385aa (cited), flemish-vlarema-2012/p-bf9cab783203a8a1c3a3760d (cited), flemish-vlarema-2012/p-b01d554b6ecb156072f15239 (context), flemish-vlarema-2012/p-f1db50ba7883f675d626fc35 (cited), flemish-vlarema-2012/p-36282197b9cda7561fcdf662 (context), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context), flemish-vlarema-2012/p-aa31101884c11e8409b33408 (cited), flemish-vlarema-2012/p-36a3d93033e508f43fe5eac7 (context), flemish-vlarema-2012/p-a535ec9ef7e867cac7f7e7b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b","kind":"obligation","title":"VLAREMA art. 5.3.3.5 § 3, second paragraph (version from 8 April 2024): raw materials (grondstoffen: by-products or end-of-waste materials) used as building materials in temporary site constructions to give access to or set up the site must be removed before handover of the works once they have fulfilled their function, unless they can be used as building materials within the site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-27d22b7550958b4c596182f6","versionId":"1499395","versionStart":"2024-04-08","quote":"Bouwstoffen die gebruikt worden in tijdelijke werfconstructies voor het toegankelijk maken of het inrichten van de werf moeten worden verwijderd voor de oplevering van de werken als ze hun functie hebben vervuld, tenzij ze binnen de werf als bouwstoffen kunnen gebruikt worden."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-7f66c9b54f33c8add2a385aa","versionId":"1191447","versionStart":"2012-06-01","quote":"Deze afdeling bevat de voorwaarden die moeten zijn vervuld bij het gebruik van grondstoffen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-f1db50ba7883f675d626fc35","versionId":"1249632","versionStart":"2014-09-22","quote":"De voorwaarden voor gebruik, vermeld in afdeling 2 van bijlage 2.2, gelden voor het gebruik van grondstoffen als bouwstoffen."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-aa31101884c11e8409b33408","versionId":"1546414","versionStart":"2026-07-23","quote":"35° grondstoffen : bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-bf9cab783203a8a1c3a3760d","versionId":"1191448","versionStart":"2012-06-01","quote":"Als de gebruiksvoorwaarden, vermeld in deze afdeling, niet worden gerespecteerd of als de grondstoffen niet worden gebruikt voor de in de grondstofverklaring opgenomen toepassing, worden de betreffende materialen beschouwd als afvalstoffen."}],"actor":{"text":"Whoever uses raw materials (by-products or end-of-waste materials, such as certified recycled aggregates) as building materials in temporary site constructions, in practice the contractor.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Removes raw materials used as building materials in temporary site constructions for giving access to or setting up the site.","evidenceIds":["e1"]},"conditions":[{"text":"The building material is a raw material (grondstof: a by-product or a material that has reached end-of-waste status under arts. 36, 37 or 39 of the Materials Decree, art. 1.2.1 § 2, 35°) used as a building material: art. 5.3.3.5 sits in section 5.3 on materials that are not waste, whose art. 5.3.1.1 states that the section contains the conditions for the use of raw materials, and in subsection 5.3.3 on the use of raw materials as building materials (art. 5.3.3.1). Primary (virgin) building materials that are not raw materials in this sense are outside this article.","evidenceIds":["e2","e3","e4"]},{"text":"This rule is a use condition of section 5.3: under art. 5.3.1.2, if the use conditions of the section are not respected, or the raw materials are not used for the application stated in the raw material declaration, the materials concerned are regarded as waste (the waste rules that then apply are not covered by this record).","evidenceIds":["e5"]},{"text":"The temporary site construction has fulfilled its function.","evidenceIds":["e1"]}],"exceptions":[{"text":"Not required if the materials can be used as building materials within the site.","evidenceIds":["e1"]}],"timing":[{"text":"Before handover (oplevering) of the works.","evidenceIds":["e1"]}],"limitations":["Split from lk-736012fd-ae5c-44d4-9dba-e18267830f79 (LR5 improvement 2026-12-16); sibling successors lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-a31a7353-7b8d-46e0-b9fc-a2c73f1a2c26, lk-19a211c0-07b7-41f8-8364-9f1c29a6fb9a.","Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.3.3.5 is shown in Codex version 1499395 'vanaf 2024-04-08' with no end date; the LR5 initial reviews of 16 December 2026 found no later or future version and found that the amending decree of 5 June 2026 does not touch this article. Official Gazette text not checked.","For Flie: a site could carry an office reminder to remove temporary site roads of recycled material before the planned handover date; Flie must not decide whether reuse within the site is possible.","LR5 improvement 2026-12-16: both blind Opus final reviews of the package (run-lr5-opus-w20-g7-fa f1 and g7-fb f1, SCOPE) found that title, actor and conditions stated the rule for any building material although art. 5.3.3.5 governs only raw materials (grondstoffen) used as building materials; verified in the archived arts. 5.3.1.1 (version 1191447 from 1 June 2012), 5.3.3.1 (version 1249632 from 22 September 2014) and 1.2.1 § 2, 35° (version 1546414 from 23 July 2026). Title, actor and action are narrowed, a quoted scope condition is added and art. 5.3.1.2 (non-compliant use makes the material waste, version 1191448 from 1 June 2012) is added as a condition stating the consequence.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-736012fd-ae5c-44d4-9dba-e18267830f79","evidenceIds":["e1"],"note":"Successor for art. 5.3.3.5 § 3 al. 2 of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.2.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-efb7fc26-3823-407e-8222-68619dcf73b5

- inputSha256: `3c517318f20ccd4c8193d66ffeb3e9cca51d6a0347f38d6d475e46efe5abaecc`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-8c2eb12451fe3457205a30cb (context), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (cited), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (cited), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efb7fc26-3823-407e-8222-68619dcf73b5","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 14 b: showers where the nature of the work or care for health requires them (enough, large enough, with hot and cold running water, separate or separately used by men and women), otherwise enough washbasins with running water (warm where needed) near the workplaces and changing rooms","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"voldoende geschikte douches ter beschikking van de werknemers te worden gesteld."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. b. 2° De doucheruimten dienen groot genoeg te zijn om elke werknemer in staat te stellen zonder"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"De douchecellen dienen van warm en koud stromend water te zijn voorzien."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"Voor mannen en vrouwen dienen aparte doucheruimten te worden ingericht of de doucheruimten dienen"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. b. 1° Wanneer de aard van het werk of de zorg voor de gezondheid dat noodzakelijk maakt, dienen er"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"14. b. 3°. Wanneer er geen douches in de zin van punt 14, b, 1°, eerste alinea, noodzakelijk zijn, dienen in de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"nabijheid van de werkplekken en de kleedruimten voldoende geschikte wastafels met stromend (zo nodig warm)"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"Voor mannen en vrouwen dienen er aparte wastafels te worden geplaatst of de wastafels dienen gescheiden te"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"14. b. 4°. Indien de douche- of wasruimten en de kleedruimten van elkaar gescheiden zijn, dienen deze ruimten"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"onderling met elkaar in verbinding te staan."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Make enough suitable showers available to workers, large enough for each worker to wash unhindered under hygienic conditions and supplied with hot and cold running water, with separate shower rooms for men and women or separate use.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Applies where the nature of the work or care for health makes showers necessary (14 b 1°).","evidenceIds":["e6"]},{"text":"Where no showers are necessary under 14 b 1°, enough suitable washbasins with running (where needed warm) water must be placed near the workplaces and changing rooms, separate for men and women or separately used where decency requires (14 b 3°).","evidenceIds":["e7","e8","e9"]},{"text":"Where shower or washing rooms and changing rooms are separate, they must be connected to each other (14 b 4°).","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fdb5ae9d-c112-4636-ab99-61ffe0ce65bd

- inputSha256: `f08ab8a98171fd0c611960d4d7eca7b124f1dccc0c4532a8a3d6ff431a52b14c`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-91028574efa37b6962f182df (context), flemish-vlarema-2012/p-abd0b71b906a8873a9ef23cb (cited), flemish-vlarema-2012/p-52d71bc504eb02c4b56490d4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fdb5ae9d-c112-4636-ab99-61ffe0ce65bd","kind":"prohibition","title":"VLAREMA art. 4.4.2 (version from 1 June 2012): it is prohibited to mix a waste or intended raw material with one or more other materials so that the lower concentration of substances in it makes a disposal method allowed that is not allowed for the undiluted waste, lets waste that must be disposed of still be recovered, or lets a waste or intended raw material that does not qualify still be used as or turned into a raw material","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-abd0b71b906a8873a9ef23cb","versionId":"1191363","versionStart":"2012-06-01","quote":"Het is verboden om een afvalstof of beoogde grondstof te mengen met een of meer andere materialen om door de lagere concentratie van een of meer in de afvalstof aanwezige stoffen :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-abd0b71b906a8873a9ef23cb","versionId":"1191363","versionStart":"2012-06-01","quote":"1° voor de aldus verdunde afvalstof een verwijderingsmethode in aanmerking te laten komen die voor de niet-verdunde afvalstof niet is toegelaten;\n2° een afvalstof die moet worden verwijderd, alsnog nuttig te kunnen toepassen;\n3° een afvalstof of beoogde grondstof die niet in aanmerking komt om te worden aangewend als of om te worden omgevormd tot een grondstof, alsnog te kunnen aanwenden als of om te vormen tot een grondstof."}],"actor":{"text":"Anyone who holds or handles a waste or an intended raw material (the article names no specific actor); on a construction site this includes the producer of demolition waste, rubble or excavated material.","evidenceIds":["e1"]},"action":{"text":"Must not mix the waste or intended raw material with other materials in order to lower the concentration of substances present in it for one of the listed purposes.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The prohibition targets mixing whose purpose, through the lower concentration, is: to make a disposal method available that is not allowed for the undiluted waste; to recover a waste that must be disposed of; or to use as, or turn into, a raw material something that does not qualify for that.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 4.4.2 is shown in a single version (Codex version 1191363, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The article does not forbid every mixing; separate-collection duties and the conditions under which construction and demolition fractions may share a container are in VLAREMA art. 4.3.2 (see lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0) and were not re-read here.","Whether a given mixing on a site has a prohibited purpose is a factual and legal assessment for the company and its advisor; Flie cannot determine it from site records.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-06-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.4.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-72c493d192676a8f37e35596 (context by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.1-5. [1 Onverminderd de artikelen I.2-16 tot I.2-21, draagt de werkgever er zorg voor dat de werknemers en het Comit� informatie en een passende opleiding ontvangen inzake de musculoskeletale risico's op het werk, in het bijzonder betreffende:
1� de aard van de risico's en de biomechanische en andere risicofactoren zoals bedoeld in artikel VIII.1-1, evenals de mogelijke gevolgen voor de gezondheid, zoals MSA;
2� de getroffen preventiemaatregelen en de passende werkmethodes, evenals de wijze waarop deze worden toegepast;
3� de rol van de hi�rarchische lijn bij de toepassing en opvolging van de preventiemaatregelen;
4� het gezondheidstoezicht;
5� de werkwijze voor de opsporing en de melding van MSA of andere gezondheidsproblemen die door musculoskeletale risico's op het werk worden veroorzaakt.]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
Hoofdstuk III. [1 Gezondheidstoezicht]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
```

### wellbeing-at-work-code-2017 p-89e860f50072edaff5d037cc (cited by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.1-6. [1 De werkgever neemt de nodige maatregelen om de werknemers die worden blootgesteld aan musculoskeletale risico's op het werk zoals bedoeld in artikel I.4-1, � 2, 3�, b) te onderwerpen aan een passend gezondheidstoezicht.
Het gezondheidstoezicht wordt uitgevoerd volgens de bepalingen van boek I, titel 4.]1
----------
(1)<Ingevoegd bij KB 2024-03-19/08, art. 6, 027; Inwerkingtreding : 25-05-2024>
TITEL 2. - BEELDSCHERMEN
Art.VIII.2-1 . � 1. Deze titel is van toepassing op de werkposten uitgerust met beeldschermen.
� 2. Deze titel is niet van toepassing op :
1� bestuurdersplaatsen op voertuigen of machines;
2� computersystemen in transportmiddelen;
3� computersystemen die in de eerste plaats bestemd zijn voor gebruik door het publiek;
4� zogenaamde "draagbare" systemen die niet aanhoudend worden gebruikt op een werkpost;
5� rekenmachines, kassa's en andere apparatuur die voorzien is van een klein beeldscherm voor gegevens of hoeveelheden, dat nodig is voor het directe gebruik van die apparatuur;
6� conventionele schrijfmachines met leesvenster.
```

### wellbeing-at-work-code-2017 p-6cb14f4490bac2715001a47c (context by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.2-2. Voor de toepassing van deze titel wordt verstaan onder :
a) beeldscherm: een alfanumeriek of grafisch scherm, ongeacht het gebruikte afbeeldingsproc�d�;
b) beeldschermwerkpost: het geheel dat bestaat uit beeldschermapparatuur, in voorkomend geval voorzien van een toetsenbord of voorziening voor gegevensinvoer of de interface mens/machine bepalende programmatuur, facultatieve accessoires, nevenapparatuur met inbegrip van de schijveneenheid, een telefoon, een modem, een printer, een documenthouder, een stoel en een werktafel of werkvlak, alsmede de onmiddellijke werkomgeving.
```

### wellbeing-at-work-code-2017 p-291d6718ae798568b4910b4a (context by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3)

```text
Art. VIII.2-3.� 1. Onverminderd de bepalingen van boek I, titel 2, is de werkgever ertoe gehouden :
1� minstens om de vijf jaar een risicoanalyse te maken op het niveau van elke groep van beeldschermwerkposten en op het niveau van het individu om de risico's inzake welzijn te evalueren die voor de werknemers voortvloeien uit het werken met een beeldscherm, met name inzake de eventuele risico's voor het gezichtsvermogen en de problemen van lichamelijke en geestelijke belasting;
2� passende maatregelen te nemen op grond van de in 1� bedoelde risicoanalyse, teneinde de aldus vastgestelde risico's te voorkomen of te verhelpen, rekening houdend met de samenvoeging of de combinatie van de gevolgen ervan.
� 2. De risicoanalyse bedoeld in � 1, 1� wordt indien nodig aangevuld met een bevraging van de werknemers of met een ander instrument dat peilt naar de werkomstandigheden en/of eventuele gezondheidsproblemen gerelateerd aan het werken met een beeldscherm, uit te voeren onder de verantwoordelijkheid van de [1 preventieadviseur-arbeidsarts]1.
De collectieve resultaten hiervan worden door de [1 preventieadviseur-arbeidsarts]1 overgemaakt aan de werkgever en binnen de twee maanden na de overmaking voorgelegd aan het Comit�.
� 3. Na advies van de [1 preventieadviseur-arbeidsarts]1 en van het Comit� stelt de werkgever de maatregelen vast die nodig zijn om de activiteit van de werknemer zodanig te organiseren dat de dagelijkse werktijd met een beeldscherm op gezette tijden wordt onderbroken door rustpauzes of andersoortige activiteiten, waardoor de belasting van het werken met een beeldscherm wordt verlicht.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-8be02572c2c98692724073dd (cited by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.2-4.� 1. Onverminderd de bepalingen van artikel I.2-21 moet iedere werknemer een voorafgaande opleiding krijgen betreffende de wijze van gebruik van de beeldschermwerkpost en telkens wanneer de organisatie ervan ingrijpend wordt gewijzigd.
� 2.Onverminderd de bepalingen van artikel I.2-16 moeten de werknemers alle informatie ontvangen over alles wat verband houdt met [1 het welzijn]1 op hun beeldschermwerkpost en inzonderheid over de maatregelen die krachtens de artikelen VIII.2-3, VIII.2-5 en I.4-5 worden genomen.
----------
(1)<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-511390b734f4f1704d5754d1 (cited by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.2-5.Voor de werknemers die gewoonlijk en gedurende een aanzienlijk deel van hun normale werktijd gebruik maken van beeldschermapparatuur, moet de werkgever ervoor waken dat de volgende maatregelen worden genomen :
1� indien uit de bevraging of het ander instrument bedoeld in artikel VIII.2-3, � 2 blijkt dat er mogelijke gezondheidsproblemen zijn, wordt de betrokken werknemer door de [1 preventieadviseur-arbeidsarts]1 onderworpen aan een aangepaste gezondheidsbeoordeling;
2� als de resultaten van het oftalmologisch onderzoek het vereisen en indien een normaal correctiemiddel de uitoefening van werk op een beeldscherm niet mogelijk maakt, moet de werknemer beschikken over een speciaal correctiemiddel dat uitsluitend met het betrokken werk verband houdt. De kosten van dit speciale middel vallen ten laste van de werkgever.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Art.VIII.2-6 . De werkgever neemt passende maatregelen opdat de beeldschermwerkposten voldoen aan de minimumvoorschriften in bijlage VIII.2-1.
TITEL 3. - MANUEEL HANTEREN VAN LASTEN
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-a7889b67-ee99-4764-a7ea-d0f2c16ff3a3, lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### flemish-vlarema-2012 p-3dfc4130cb203197cba5e1a6 (context by lk-aaf59c65-3da7-4d54-8bef-a58dee5325be)

```text
§2. Bestaande ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, aanbesteed door de overheid, die al in gebruik genomen zijn vóór 1 januari 2027, vallen niet onder het verbod, vermeld in paragraaf 1.
Ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, kunnen nog tot en met 31 december 2029 in gebruik worden genomen.
```

### flemish-vlarema-2012 p-bde5aea1c8e6ae8b253fd14c (cited by lk-aaf59c65-3da7-4d54-8bef-a58dee5325be)

```text
§ 1. Een identificatieformulier is aanwezig tijdens het vervoer van alle afvalstoffen, met uitzondering van :
1° de inzameling in één ophaalronde van huishoudelijke afvalstoffen, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen of niet-gevaarlijke bedrijfsafvalstoffen;
2° de particulier die zijn afvalstoffen naar inzamelpunten van afvalstoffen brengt;
3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;
4° de afvalstoffenproducent van afvalstoffen die zijn ontstaan uit verleende onderhoudsdiensten bij derden, die de afvalstoffen naar zijn bedrijfsterrein of naar een verwerkingsinrichting brengt;
5° de leverancier van goederen die in het kader van de terugnameplicht, van de aanvaardingsplicht of van vrijwillige terugname, ter gelegenheid van een levering van goederen, lege verpakkingen of afgedankte goederen naar zijn bedrijfsterrein of naar een inzamelpunt voor afgedankte goederen brengt;
6° de houder van afvalstoffen die in het kader van de terugnameplicht, de aanvaardingsplicht of een vrijwillige terugname de afvalstoffen terugbrengt naar zijn leverancier van soortgelijke goederen;
7° het kringloopcentrum of het hergebruikcentrum voor EEA dat de ingezamelde afgedankte EEA, die een visuele voorselectie op herbruikbaarheid hebben ondergaan, vervoert naar een hergebruikcentrum voor EEA, met het oog op de voorbereiding voor hergebruik;
8° de afvalstoffenproducenten die hun afvalstoffen via pijpleidingen vervoeren.
9° de inzamelaar, afvalstoffenhandelaar of -makelaar die niet-gevaarlijke afvalstoffen van een recyclagepark naar een inzamelpunt van afvalstoffen of naar een verwerkingsinrichting brengt;
10° de afvalstoffenproducent die in het kader van een collectieve regeling met andere bedrijven die gevestigd zijn op hetzelfde bedrijventerrein, de eigen bedrijfsafvalstoffen vervoert naar een inzamelpunt van afvalstoffen op het bedrijventerrein waar hij zelf gevestigd is, en dat alleen voor die bedrijven bedoeld is, waarbij tijdens het transport het terrein niet verlaten wordt of de kortste route genomen wordt. Het bedrijventerrein is officieel ruimtelijk bestemd als bedrijventerrein en bevindt zich niet in een zeehavengebied.
De uitzondering op het gebruik van een identificatieformulier geldt met behoud van de verplichte afgifte van bedrijfsafvalstoffen tegen de ontvangst van een afgiftebewijs als vermeld in artikel 25 van het Materialendecreet.
De OVAM stelt een model van identificatieformulier ter beschikking via haar website.
Het is mogelijk een digitaal identificatieformulier te gebruiken na voorafgaande goedkeuring door de OVAM. De gegevens op het identificatieformulier moeten altijd voorgelegd kunnen worden aan de toezichthouder. Vanaf 1 januari 2023 is het verplicht om een digitaal identificatieformulier te gebruiken, afgeleverd door een systeem dat door de OVAM werd goedgekeurd.
```

### flemish-vlarema-2012 p-829637951309e1486bd5123c (context by lk-aaf59c65-3da7-4d54-8bef-a58dee5325be)

```text
§ 2. Het identificatieformulier voor niet-gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2);
7° omschrijving, hoeveelheid in ton en de EURAL-codes van de afvalstoffen, vermeld in bijlage 2.1;
8° vanaf 1 januari 2023, de geo-locatie van de start van het transport en de geo-locatie van de afgifte van de afvalstoffen door de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalstoffenproducent die zelf regelingen treft voor zijn afvalstoffen
Het identificatieformulier voor gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2) en de gebruikte techniek van de verwerking;
7° omschrijving, hoeveelheid in ton, chemische samenstelling en de EURAL-codes van de afvalstoffen, vermeld bijlage 2.1;
8° fysische eigenschappen van de afvalstoffen;
9° type en aantal verpakkingen;
10° speciale instructies voor het transport, indien van toepassing;
```

### flemish-vlarema-2012 p-924f69bc071cf068795c0e01 (context by lk-aaf59c65-3da7-4d54-8bef-a58dee5325be)

```text
g) maximum drie stukken metaal met een oppervlakte van meer dan 0,25 m2 of met een lengte van meer dan 1 m;
h) maximum drie stukken recycleerbaar textielafval met een oppervlakte van meer dan 0,25 m2;
i) maximum drie stukken puin met een oppervlakte van meer dan 0,5 m2;
j) maximum zestig liter puinafval;
k) maximum één pakket transparante of witte kunststoffolie van meer dan 30 liter;
l) maximum drie stukken EPS en recycleerbare harde kunststoffen met een oppervlakte van meer dan 0,5 m2;
m) maximum vijftig stukken PMD;
n) nul afvalbanden;
o) nul stukken gevaarlijk afval, AEEA, kga, asbestcement en asbesthoudende en asbestverdachte afvalstoffen;
p) Nul stukken niet-teerhoudend asfaltpuin, funderingsmaterialen die niet conform de bepalingen van het eenheidsreglement gerecycleerde granulaten kunnen verwerkt worden met een korrelgrootte boven 60 mm;
q) Nul stukken cellenbeton met een korrelgrootte boven 60 mm;
r) Nul stukken gipskartonplaten, gipsblokken met een oppervlakte van meer dan 0,5 m²;
De inzamelaar, afvalstoffenhandelaar of -makelaar is tot 1 januari 2023 vrij om zelf te kiezen of hij al dan niet overgaat tot nasortering om de hoeveelheden, vermeld in het eerste lid, punt 1°, te halen, alsook welke middelen hij daarvoor gebruikt.
De inzamelaar, afvalstoffenhandelaar of -makelaar is vrij om te bepalen of gesloten zakken worden geopend en of de inhoud daarvan wordt nagesorteerd. Ondoorzichtige zakken met een inhoud van meer dan 60 liter tellen mee voor de hoeveelheden, vermeld in het eerste lid, punt 1°. Ondoorzichtige zakken met een inhoud tot en met 60 liter tellen niet mee voor de hoeveelheden, vermeld in het eerste lid, punt 1°, en moeten niet geopend worden.
De inzamelaar, afvalstoffenhandelaar of -makelaar is vanaf 1 januari 2023 vrij om zelf te kiezen of hij al dan niet overgaat tot nasortering om de hoeveelheden, vermeld in het eerste lid, punt 2°, te halen, alsook welke middelen hij daarvoor gebruikt. De inzamelaar, afvalstoffenhandelaar of -makelaar is vrij om te bepalen of gesloten zakken worden geopend en of de inhoud daarvan wordt nagesorteerd. De hoeveelheden, vermeld in het eerste lid, punt 2°, moeten evenwel gehaald worden en zijn van toepassing op al het afval dat zich in zakken bevindt.
Zowel voor als na 1 januari 2023 gelden de volgende bepalingen:
1° sterk vervuild papier en karton en sterk vervuilde kunststoffen worden als niet-recycleerbaar beschouwd en mogen nog in het restafval aanwezig zijn dat naar verbranding wordt afgevoerd of verbrand wordt;
2° het verkleinen van stukken afval, voorafgaand aan een proces van nasortering, is alleen toegestaan indien dit gevolgd wordt door het gebruik van een geautomatiseerde sorteerlijn die erop gericht is de fracties vermeld in het eerste lid, punt 1° en punt 2° uitgebreid na te sorteren. Het verkleinen voorafgaand aan het gebruik van de sorteerlijn is enkel toegestaan als dat de effectiviteit van het sorteerproces aantoonbaar ten goede komt en ervoor zorgt dat er bij de nasortering meer recycleerbaar of gevaarlijk afval uitgehaald wordt. In ieder geval moet de verkleining voorafgaand aan de sorteerlijn beperkt worden tot stukken afval die zonder verkleining niet door een sorteerlijn verwerkt kunnen worden. De allergrootste stukken afval en gevaarlijk afval moeten voorafgaand aan het verkleinen nog maximaal door een kraan of handmatig worden uitgesorteerd. Het is verboden om te verkleinen alleen om de bepalingen rond stukgrootte makkelijker te behalen. Als er nog verkleind wordt na het sorteerproces, moet een controle van de hoeveelheden, vermeld in het eerste lid, punt 1° en punt 2°, nog mogelijk zijn voorafgaand aan dat verkleiningsproces en gelden de voorschriften omtrent de hoeveelheden ook voorafgaand aan dat verkleiningsproces;
3° als er een nasortering gebeurt, gelden de voorschriften over de hoeveelheden, vermeld in het eerste lid, punt 1° en 2°, op het bedrijfsrestafval dat de laatste stap van het sorteerproces heeft ondergaan alvorens het afval naar verbranding wordt afgevoerd. Degene die een nasortering verricht, kan duidelijk aantonen hoe het sorteerproces in elkaar zit, wat de laatste stap is en welk afval op de site al alle stappen heeft ondergaan. Als dat niet kan, gelden de voorschriften over de hoeveelheden, vermeld in het eerste lid, punt 1° en 2°, op al het afval dat aanwezig is op de site;
4° het sorteer(zeef)residu van bedrijfsrestafval wordt als brandbare afvalstof beschouwd en mag dus conform artikel 4.5.1 niet gestort worden, ook niet na verdere verwerking. Dit materiaal komt niet in aanmerking voor de afwijkingen, vermeld in artikel 4.5.1, tweede lid, ook niet na verdere verwerking.
```

### flemish-vlarema-2012 p-0228b9e3e01162c7381e1ca2 (cited by lk-aaf59c65-3da7-4d54-8bef-a58dee5325be)

```text
De volgende algemene vervoersvoorwaarden zijn van toepassing op elk vervoer van afvalstoffen, inclusief op het laden en lossen van die afvalstoffen :
1° de afvalstoffen moeten degelijk zijn verpakt;
2° de vervoerders en de afvalstoffenproducenten die met eigen transportmiddelen de eigen afvalstoffen vervoeren, moeten de verschillende soorten afvalstoffen die gescheiden worden aangeboden, van elkaar gescheiden houden en moeten de gevaarlijke afvalstoffen gescheiden houden van de niet-gevaarlijke afvalstoffen;
3° het is verboden afvalstoffen te verdunnen als vermeld in artikel 4.4.2;
4° de vervoersmiddelen en de recipiënten moeten technisch geschikt zijn voor de afvalstoffen die worden vervoerd, en moeten over de nodige keuringsattesten en certificaten beschikken. Ze moeten in goede staat van werking worden gehouden;
5° de vervoersmiddelen en de recipiënten moeten in- en uitwendig worden gereinigd om vermenging van verschillende soorten afvalstoffen te vermijden;
6° bij calamiteiten moeten onmiddellijk efficiënte maatregelen worden genomen om hinder en schade voor mens en milieu zo veel mogelijk te beperken. Daarvoor zijn de nodige kennis, richtlijnen en middelen beschikbaar. De afvalstoffen mogen in geen geval rechtstreeks naar het grondwater, de openbare riolering of het oppervlaktewater worden afgevoerd. Ze moeten worden verzameld en verwerkt overeenkomstig de aard van de afvalstoffen;
7° de vervoerder en de afvalstoffenproducent die met eigen transportmiddelen de eigen afvalstoffen vervoert, mogen afvalstoffen alleen vervoeren als er een identificatieformulier als vermeld in artikel 6.1.1.2, bijgevoegd is;
8° de vervoerder moet de start van het vervoer en de afgifte van de afvalstoffen registreren in het digitale identificatieformulier.
Punt 4°, 5° en 6° zijn niet van toepassing op de actoren, vermeld in artikel 6.1.1.2, § 1, 2° tot en met 8°.
```

### flemish-vlarema-2012 p-cebc472d79ad4a24750f688d (context by lk-aaf59c65-3da7-4d54-8bef-a58dee5325be)

```text
Verschillende inzamelaars, afvalstoffenhandelaars of -makelaars kunnen samenwerken om een afvalstof in te zamelen en naar een vergunde verwerker af te voeren. In dat geval wordt contractueel vastgelegd hoe de verplichtingen waaraan de inzamelaar, afvalstoffenhandelaar of -makelaar onderhevig is in het kader van hoofdstuk 6 en 7 van dit besluit verdeeld worden over de verschillende betrokken inzamelaars, afvalstoffenhandelaars of -makelaars. Hierbij worden tenminste de volgende verantwoordelijkheden contractueel verdeeld en vastgelegd:
1° wie staat in voor de opmaak van het identificatieformulier, zoals vermeld in artikel 6.1.1.2 §2 derde lid;
2° wie staat in voor de melding in MATIS, zoals vermeld in onderafdeling 7.3.4
3° wie staat in voor het bijhouden van het afvalstoffenregister, zoals vermeld in artikel 7.2.1.2;
4° wie staat in voor het treffen van de regelingen met de verwerker van de afvalstoffen bij uitvoer buiten het Vlaamse gewest
Als niet aan al de voorwaarden, vermeld in het eerste lid, is voldaan, zijn alle actoren betrokken in de samenwerking elk afzonderlijk verantwoordelijk voor alle verplichtingen, vermeld in dit artikel.
De betrokken inzamelaars, afvalstoffenhandelaars of -makelaars bewaren de overeenkomst minstens tot vijf jaar na de einddatum van het contract
```

### flemish-vlarema-2012 p-c7f18f3eb38ae45e394bd261 (context by lk-aaf59c65-3da7-4d54-8bef-a58dee5325be)

```text
§ 6. Op de plaats van bestemming wordt het identificatieformulier door de verwerker gedateerd en voor ontvangst ondertekend. Hij ontvangt binnen 24 uur na de ondertekening een kopie van het volledig ingevulde en ondertekende identificatieformulier en bewaart die kopie gedurende een periode van minimaal vijf jaar.
```

### flemish-vlarema-2012 p-53e772339e680deb170671f6 (cited by lk-aaf59c65-3da7-4d54-8bef-a58dee5325be)

```text
§ 7. De afvalstoffenproducent die zelf regelingen treft, de inzamelaar, afvalstoffenhandelaar of -makelaar bewaart het digitale, volledig ingevulde identificatieformulier gedurende een periode van minimaal vijf jaar.
```

### flemish-vlarema-2012 p-8c4d49dc9b4d69836b47340a (context by lk-aaf59c65-3da7-4d54-8bef-a58dee5325be)

```text
Naast de algemene voorwaarden, vermeld in deze afdeling, moeten inzamelaars, afvalstoffenhandelaars of -makelaars bijkomend :
1° informatie verstrekken aan de afvalstoffenproducenten over de afvalstoffen die verplicht gescheiden moeten worden aangeboden, als vermeld in artikel 4.3.2 en 4.3.4, en die afzonderlijk moeten worden gehouden bij de inzameling. Zij moeten daarbij informatie geven op maat van de individuele klant of minstens op maat van de sector;
1° /1 bij het inzamelen, het handelen of het makelen van bedrijfsrestval met de afvalstoffenproducent een contract afsluiten, met daarin duidelijke vermelding van de fracties, vermeld artikel 4.3.2, §1, en hun vooropgestelde inzamelwijze. Bij een aanpassing van de fracties vermeld artikel 4.3.2, §1 moet elke inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval deze contracten met zijn klanten stapsgewijs aanpassen vanaf de inwerkingtreding van deze nieuwe bepalingen: minstens 50% van de contracten moeten aangepast zijn na één jaar, minstens 75% na twee jaar en 100% na drie jaar. Verder moet de inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval handelen conform de bepalingen, vermeld in afdeling 5.5.;
1°/2 bij het inzamelen van papier- en kartonafval, houtafval, metaalafval, harde kunststoffen en folies in dezelfde recipiënt op de wijze, vermeld in artikel 4.3.2, met de afvalstoffenproducent een contract sluiten waarin de samengevoegde fracties worden gespecificeerd en waarin vermeld wordt dat de recipiënt geen andere afvalstoffen en geen bedrijfsrestafval mag bevatten, alsook de inhoud van de recipiënt overbrengen naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd. Als de recipiënt andere fracties blijkt te bevatten dan vermeld in voorgaande zin, dan moet de inhoud van de recipiënt behandeld worden als bedrijfsrestafval;
2° beschikken over en werken volgens een geactualiseerd intern kwaliteitsborgingssysteem, indien zij gevaarlijk afval inzamelen of erin handelen of makelen;
3° het gemeentelijk politiereglement over de inzameling van het huishoudelijk textielafval naleven;
4° voldoen aan de kwartaalmeldingen in het materialeninformatiesysteem zoals bepaald in onderafdelingen 7.3.2 en 7.3.3.
Het eerste lid, 1° /1, is niet van toepassing als voldaan is aan de volgende cumulatieve voorwaarden:
1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;
2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld in één ronde samen met huishoudelijk afval;
3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet.
In afwijking van het eerste lid, 2°, geldt dat de OVAM niet hoeft te beschikken over een geactualiseerd intern kwaliteitsborgingssysteem en geen keuring hoeft te laten uitvoeren als vermeld in artikel 6.1.1.6, § 2, voor het inzamelen, handelen en makelen van afvalstoffen die afkomstig zijn van ambtshalve verwijderingen en ambtshalve saneringen die in opdracht van de OVAM worden uitgevoerd binnen het kader van haar decretale opdracht.
In afwijking van het eerste lid, 2°, geldt dat de kennisgever, vermeld in verordening (EU) 2024/1157, niet hoeft te beschikken over een geactualiseerd intern kwaliteitsborgingssysteem en geen keuring hoeft te laten uitvoeren als vermeld in artikel 6.1.1.6, § 2, voor de transporten waarvoor een goedgekeurde kennisgeving is gedaan.
De minister kan voor bepaalde niet-gevaarlijke afvalstoffen of voor bepaalde bedrijfssectoren specifieke voorwaarden vaststellen, waaronder de verplichting te beschikken over en te werken volgens een geactualiseerd intern kwaliteitsborgingssysteem.
```

### flemish-vlarema-2012 p-e363d2582060e0b9ff7941b4 (context by lk-b76b1c8d-60b7-418f-aefc-9e0d4aae2cc6)

```text
Ten minste de volgende huishoudelijke afvalstoffen moeten gescheiden worden aangeboden en verder afzonderlijk worden gehouden bij de ophaling of inzameling :
1° klein gevaarlijk afval van huishoudelijke oorsprong;
2° glazen flessen en bokalen;
3° papier- en kartonafval;
4° grofvuil;
5° bioafval;
6° textielafval;
7° afgedankte elektrische en elektronische apparatuur;
8° afvalbanden;
9° puin;
10° asbestcementhoudende afvalstoffen;
11° pmd-afval;
12° afgedankte matrassen;
13° recycleerbare harde kunststoffen;
14° gebruikte dierlijke en plantaardige vetten en oliën.
Ten minste de volgende huishoudelijke afvalstoffen moeten gescheiden worden aangeboden en verder afzonderlijk worden gehouden bij de ophaling of inzameling, of, indien aantoonbaar niet mogelijk, naderhand uitgesorteerd worden :
1° houtafval;
2° metaalafval.
```

### flemish-vlarema-2012 p-e2d8c99ffe8b535794f66dd6 (cited by lk-b76b1c8d-60b7-418f-aefc-9e0d4aae2cc6)

```text
§1. De opdrachtnemer van de bouw-, sloop-, ontmantelings- en renovatiewerken neemt de nodige maatregelen om ervoor te zorgen dat de fracties bouw- en sloopafval, vermeld in artikel 4.3.2, bij het bouwen, slopen, ontmantelen of renoveren op de werf als een afzonderlijke fractie vrijkomen en is verantwoordelijk voor de correcte gescheiden inzameling en afvoer van de afvalstoffen op de bouw- en sloopwerf volgens de bepalingen van onderafdeling 5.2.16.
```

### flemish-vlarema-2012 p-63d32bc8301177d22b5707f8 (cited by lk-b76b1c8d-60b7-418f-aefc-9e0d4aae2cc6)

```text
§2. Voor sloop-, ontmantelings- of renovatiewerken onder het toepassingsgebied van artikel 4.3.3, §1 en bij nieuwbouwwerken bij gebouwen waarvoor een omgevingsvergunning vereist is en waarvan het totale bouwvolume groter is dan 1000 m³ voor alle niet-residentiële gebouwen waarop de vergunning betrekking heeft, of groter dan 5000 m³ voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen, waarop de vergunning betrekking heeft stelt de opdrachtnemer van de bouw-, sloop-, ontmantelings- of renovatiewerken een afvalbeheer- en sloopplan op. Dit afvalbeheerplan moet beschikbaar zijn voor de start van de bouw-, sloop-, ontmantelings- of renovatiewerken.
Dit afvalbeheer- en sloopplan bevat minstens bepalingen omtrent:
1° de voorafgaande afvoer van de afvalfracties die geen bouw- en sloopafval zijn;
2° de fracties die gescheiden moeten worden ingezameld, conform artikel 4.3.2, en bestemd zijn voor hergebruik en materiaalrecyclage;
3° voor sloopwerken onder het toepassingsgebied van artikel 4.3.3, §1 houdt het afvalbeheer- en sloopplan rekening met het conform verklaard sloopopvolgingsplan en geeft het bijkomend minstens:
a) een beschrijving van de randvoorwaarden bij slopen en ontmantelen waaronder technische uitvoeringsbeperkingen en hinder- en veiligheidsaspecten. Dit gebeurt door een gemotiveerde verklaring van de veiligheidscoördinator dat de respectievelijke fracties niet gescheiden kunnen vrijkomen en kunnen ingezameld worden omwille van veiligheid, stabiliteit of gevaar voor werknemers;
b) een beschrijving van de gebruikte sloopmethode en -technieken en daaruit volgend de bepaling van de mogelijke implicaties op de kwaliteit van de ingezamelde fracties;
4° de organisatie van de gescheiden inzameling op de werf van de verschillende afvalfracties;
5° een overzicht van de verschillende inzamelrecipiënten voor afvalstoffen met aanduiding van welke stoffen dit wel en niet zal bevatten in functie van de afvoer naar daartoe vergunde inrichtingen;
6° de organisatie van de afvoer van de afvalstoffen in functie van het vrijkomen van de verschillende fracties tijdens de bouw-, sloop-, ontmantelings- of renovatiewerken.
Het afvalbeheerplan moet op eerste verzoek ter beschikking gesteld worden van de toezichthouder, de sloopbeheerorganisatie, de deskundige die het controlebezoek uitvoert in kader van de sloopopvolging en de OVAM.
De minister kan de bepalingen omtrent het afvalbeheer- en sloopplan, vermeld in het eerste lid, verder uitwerken. De OVAM kan een template van een afvalbeheer- en sloopplan ter beschikking stellen op zijn website.
```

### flemish-vlarema-2012 p-34cd0b34f2846e73073c99e2 (context by lk-b76b1c8d-60b7-418f-aefc-9e0d4aae2cc6)

```text
§1. In dit artikel wordt verstaan onder sloopmateriaal: materiaal dat afkomstig is van sloop-, ontmantelings- of renovatiewerken.
Voor de puinfractie van sloopmateriaal afkomstig van de activiteiten, vermeld in artikel 4.3.3, paragraaf 1, die gescheiden ingezameld is in uitvoering van een conform verklaard sloopopvolgingsplan en afgevoerd wordt naar een inrichting voor de productie van gerecycleerde granulaten onder het eenheidsreglement, wordt voorafgaandelijk aan de afvoer, een verwerkingstoelating afgegeven door een erkende sloopbeheerorganisatie, tenzij anders is bepaald in de conformverklaring van het sloopopvolgingsplan. Deze verwerkingstoelating attesteert de selectieve inzameling van de puinfractie van het sloopmateriaal..
Voor alle ander sloopmateriaal, dat selectief is ingezameld in uitvoering van een goedgekeurd sloopopvolgingsplan, kan een erkende sloopbeheerorganisatie eveneens een verwerkingstoelating afleveren voorafgaandelijk aan de afvoer. Deze verwerkingstoelating attesteert de selectieve inzameling van het sloopmateriaal
```

### flemish-vlarema-2012 p-36a3d93033e508f43fe5eac7 (context by lk-c5375cbb-3b0b-4d71-89ec-715d58dcc515, lk-cb0f26ff-6003-4a00-86f5-c20ac322e362, lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
43° instelling voor verzorging : alle andere rust- en verzorgingstehuizen dan de rust- en verzorgingstehuizen, vermeld in 42°, alle rusthuizen, al dan niet met rvt-woongelegenheid, alle dagverzorgingscentra en alle andere psychiatrische verzorgingstehuizen dan de psychiatrische verzorgingstehuizen, vermeld in 42° ;
44° inzamelaar : de natuurlijke persoon of rechtspersoon die overgaat tot de inzameling van afvalstoffen;
44° /1 keukenafval en etensresten: alle voedselresten, met inbegrip van afgewerkte bak- en braadolie afkomstig van restaurants, cateringfaciliteiten en keukens, met inbegrip van centrale keukens en keukens van huishoudens;
45° kga : klein gevaarlijk afval van huishoudelijke oorsprong en van vergelijkbare bedrijfsmatige oorsprong als vermeld in punt 54°;
46° kringloopcentrum : een door de OVAM erkende rechtspersoon die over een inzamelingsdienst, sortering en verkoopsruimte beschikt en die in een binnen zijn erkenning afgebakend verzorgingsgebied potentieel herbruikbare goederen inzamelt, opslaat, sorteert, herstelt en verkoopt met producthergebruik als doel;
47° kunststof: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
48° landbouwfolie : kunststoffolie die wordt gebruikt in het kader van een landbouw, tuinbouw- of veeteeltactiviteit, met uitzondering van verpakkingen als vermeld in het samenwerkingsakkoord van 4 november 2008 betreffende de preventie en het beheer van verpakkingsafval;
49° ...;
50° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
50° /1 matrassen: producten die bestemd zijn om op te slapen en te rusten, die geschikt zijn voor het gebruik door de mens voor een lange periode, die bestaan uit een sterke hoes, gevuld met kernmaterialen, en die kunnen worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers. Een topper is een dunne matras die bovenop de normale matras wordt gelegd;
51° medisch afval : een bijzondere afvalstof die bestaat uit alle afvalstoffen, ongeacht de aard, het voorkomen of de samenstelling, die afkomstig zijn van geneeskundige of diergeneeskundige behandelingen;
52° menggranulaat : granulaat dat afkomstig is van het breken van metselwerk en beton, zodat het mengsel een minimaal gehalte aan beton bevat;
53° meststof of bodemverbeterend middel : elke stof waaraan een specifieke werking ter bevordering van de plantaardige productie wordt toegeschreven als vermeld in de federale wetgeving betreffende de handel in meststoffen en bodemverbeterende middelen en teeltsubstraten;
54° met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen : bedrijfsafvalstoffen van vergelijkbare aard, samenstelling en hoeveelheid als huishoudelijke afvalstoffen, die ontstaan ten gevolge van activiteiten die van dezelfde aard zijn als activiteiten van de normale werking van een particuliere huishouding;
55° metselwerkgranulaat : granulaat dat afkomstig is van het breken van metselwerk;
56° milieutechnische eenheid : de milieutechnische eenheid, vermeld in artikel 1.1.2 van titel II van het VLAREM;
57° decreet betreffende de omgevingsvergunning : het decreet van 25 april 2014 betreffende de omgevingsvergunning;
58° minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
59° niet-vormgegeven bouwstof : bouwstof die niet aan alle criteria van een vormgegeven bouwstof voldoet;
60° olie : alle soorten smeerolie of industriële olie, op minerale, synthetische, plantaardige of dierlijke basis, in het bijzonder olie voor verbrandingsmotoren, transmissiesystemen, alsook olie voor machines, turbines, warmteoverdracht en hydraulische systemen met uitzondering van pcb-oliën;
```

### flemish-vlarema-2012 p-0356f74ee647624047d716e0 (cited by lk-c5375cbb-3b0b-4d71-89ec-715d58dcc515)

```text
60° /1 onlinemarktplaats: een digitaal platform, portaal of een enig ander gelijkaardig elektronisch middel, applicatie of dienst, die een verkoper in staat stelt een overeenkomst op afstand, in de zin van artikel I.8, 15° van het Wetboek van economisch recht, af te sluiten met gebruikers van de onlinemarktplaats;
60° /2 opvulling: een handeling voor nuttige toepassing waarbij niet-gevaarlijk afval wordt gebruikt voor het herstel van uitgegraven terreinen of voor civieltechnische toepassingen bij de landschapsaanleg. Afval dat wordt gebruikt voor opvulling moet dienen ter vervanging van niet-afvalmaterialen, geschikt zijn voor de voornoemde doelen en worden beperkt tot de hoeveelheid die strikt noodzakelijk is om die doelen te bereiken;
61° organisch-biologische afvalstoffen : groenafval, gft-afval of organisch-biologische bedrijfsafvalstoffen;
61° /1 organisch-biologisch bedrijfsafval: het organisch-biologisch afval van bedrijven, met inbegrip van keukenafval en etensresten en levensmiddelenafval;
62° oude en vervallen geneesmiddelen : restanten van geneesmiddelen als vermeld in artikel 1 van de wet van 25 maart 1964 op de geneesmiddelen, met uitzondering van artikel 1bis van die wet, die farmaceutische specialiteiten zijn, en die aan een particulier werden verstrekt en waarvan hij zich ontdoet, wil ontdoen of moet ontdoen. Een specialiteit is elk vooraf bereid geneesmiddel dat onder een speciale benaming en in een bijzondere verpakking in de handel wordt gebracht;
63° pcb-houdend apparaat : elk toestel dat pcb's bevat of heeft bevat, zoals transformatoren, condensatoren, recipiënten die resthoeveelheden bevatten, en dat niet is gereinigd. Tenzij redelijkerwijs het tegendeel kan worden aangenomen, worden toestellen die mogelijk pcb's bevatten als pcb-houdende apparaten beschouwd;
64° pcb's : polychloorbifenylen, polychloorterfenylen, monomethyltetrachloordifenylmethaan, monomethyldichloordifenylmethaan, monomethyldibroomdifenylmethaan en alle mengsels waarvan het totale gehalte aan de bovenvermelde stoffen hoger is dan 0,005 gewichtsprocent;
65° percentage van hergebruik en recyclage : het percentage van het gewicht aan afvalstoffen, onderverdeeld per materiaalsoort als vermeld in artikel 3.4.4.5, die tot grondstof gerecycleerd worden, vermeerderd met de apparatuur, onderverdeeld per materiaalsoort, die wordt voorbereid voor hergebruik, ten opzichte van het totale gewicht van de overeenkomstige materiaalsoort van de afgedankte elektrische en elektronische apparatuur die werd ingezameld;
66° plastic: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
67° pmd-afval: afval van alle plastic verpakkingen, metalen verpakkingen en drankkartons bestemd voor gebruik door huishoudens of vergelijkbaar bedrijfsmatig gebruik, met uitzondering van afval afkomstig van klein gevaarlijk afval, en geëxpandeerd polystyreen verpakkingen voor non-food toepassingen;
68° producent: elke natuurlijke persoon of rechtspersoon die ongeacht de gebruikte verkooptechniek, met inbegrip van verkoop op afstand overeenkomstig de bepalingen van artikel I.8, 15° van het Wetboek van economisch recht:
a) is gevestigd op het grondgebied en een product vervaardigt onder zijn eigen naam of merk, of laat een product ontwerpen of vervaardigen dat hij onder zijn naam of merk op het grondgebied verhandelt of bestemt voor eigen gebruik;
b) is gevestigd op het grondgebied en een product op het grondgebied wederverkoopt of bestemt voor eigen gebruik dat door andere leveranciers is geproduceerd onder zijn eigen naam of merk. Daarbij wordt de wederverkoper niet als producent van het product aangemerkt als het merkteken van de producent, vermeld in punt a), op het product zichtbaar is;
c) is gevestigd op het grondgebied en beroepsmatig een product op de markt brengt;
d) is gevestigd buiten het grondgebied en een product via verkoop op afstand, in de zin van artikel I.8, 15° van het Wetboek van economisch recht, rechtstreeks of door gebruik van een online marktplaats, aan particuliere huishoudens of andere gebruikers dan particuliere huishoudens op het grondgebied verkoopt.
Diegene die uitsluitend voorziet in financiering op grond van of in het kader van een financieringsovereenkomst, en die de voor- en nadelen verbonden aan de eigendom niet draagt, wordt niet als producent van het product aangemerkt, tenzij hij ook optreedt als producent als vermeld in punt a) tot en met d);
69° producent van drukwerk : de uitgever of de persoon die handelt in opdracht van een buitenlandse uitgever, die drukwerk verspreidt in het Vlaamse Gewest. De uitgever is de persoon die het drukwerk laat aanmaken en die verantwoordelijk is voor de vorm en de inhoud;
70° puin : steenachtige fractie uit bouw- en sloopafval;
71° reclamedrukwerk : al het drukwerk dat minder dan vijfmaal per week verschijnt en waarin minder dan 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie met uitzondering van flyers ter promotie van activiteiten van lokale verenigingen;
72° recyclagevoet : het percentage van het gewicht aan gerecycleerd drukwerk ten opzichte van het totale gewicht aan drukwerk dat tijdens het voorgaande kalenderjaar door om het even welke producent van om het even welk drukwerk verspreid werd in het Vlaamse Gewest;
```

### flemish-vlarema-2012 p-77b86ac4a5256143eb42db1e (context by lk-c5375cbb-3b0b-4d71-89ec-715d58dcc515)

```text
73° regeneratie van afvalolie : iedere recyclingshandeling waardoor basisoliën kunnen worden geproduceerd door raffinage van afvalolie, in het bijzonder door uit die olie de verontreinigende stoffen, oxidatieproducten en additieven te verwijderen;
74° reiniging van pcb-houdende apparaten : het geheel van werkzaamheden waardoor een pcb-houdend apparaat opnieuw gebruikt, gerecycleerd of onder veilige omstandigheden verwijderd kan worden. De vervanging, namelijk de werkzaamheden waarbij pcb's worden vervangen door een passende vloeistof die geen pcb's bevat, wordt ook als reiniging beschouwd;
74° /1 risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie : alle risicohoudende medische afvalstoffen, behalve als ze zijn opgenomen in de lijst, vermeld in bijlage 5.2.3.C;
75° ruimingsspecie : ruimingsspecie als vermeld in artikel 2, 36°, van het Bodemdecreet;
76° ...;
77° ...;
77° /1 sorteerinrichting voor bouw- en sloopafval: een vergunde inrichting voor het uitsorteren van bouw- en sloopafval via een aparte installatie. De sortering is een aparte activiteit en vindt plaats voor het eventuele breekproces;
77° /2 sluikstorten: het bewust ontwijken van de huishoudelijke afvalophaling of bedrijfsafvalophaling door afvalstoffen achter te laten of te storten op niet-reglementaire plaatsen, tijdstippen of in de foute recipiënten;
78° sorteerzeefgranulaat: gerecycleerd granulaat met d ≥ 4mm en Dmax ≤ 80 mm dat verkregen is na het uitsorteren, afzeven en kalibreren van puin met fysische verontreiniging of met asbestverdachte materialen. Het sorteerzeefgranulaat is afkomstig van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78°/1 sorteerzeefpuin: afgezeefde grove inerte puinfractie met een korrelmaat groter dan 20 mm die verkregen is na het uitsorteren van puin met fysische verontreinigingen of asbestverdachte materialen, en die afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78/1/1° stalmest: mest als vermeld in artikel 3, §5, 19°, van het Mestdecreet;
79° sorteerzeefzand: gerecycleerd granulaat met Dmax = 20 mm dat verkregen is bij het uitsorteren van puin met fysische verontreinigingen en asbestverdachte materialen, en dat afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
79° /1 thuisverzorging: de geneeskundige of diergeneeskundige behandelingen in het huis van de belanghebbende, verstrekt door de beoefenaar van een geneeskundig beroep, al dan niet in georganiseerd verband;
80° ...;
81° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
82° tussenhandelaar : iedere natuurlijke persoon of rechtspersoon die producten verdeelt aan één of meer eindverkopers of andere tussenhandelaars in het Vlaamse Gewest;
83° vergisting : gecontroleerd afbraakproces door micro-organismen van organisch-biologisch afval en ander organisch-biologisch materiaal in afwezigheid van zuurstof waardoor biogas en een gehomogeniseerd product (het digestaat) worden gevormd;
83°/0 verordening (EU) 2023/1542: verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
83°/0/1 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
83°/0/2 verordening (EU) 2019/1020: verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011.
```

### flemish-vlarema-2012 p-486e795730aa885584962b75 (context by lk-c5375cbb-3b0b-4d71-89ec-715d58dcc515, lk-cb0f26ff-6003-4a00-86f5-c20ac322e362)

```text
§1. De begrippen en definities, vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, zijn van toepassing op dit besluit.
```

### flemish-vlarema-2012 p-1779a164b4b47395d7c3a512 (cited by lk-c5375cbb-3b0b-4d71-89ec-715d58dcc515, lk-cb0f26ff-6003-4a00-86f5-c20ac322e362, lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb)

```text
§2. In dit besluit wordt verstaan onder :
1° afgedankte EEA : EEA die afvalstoffen vormen in de zin van artikel 3, 1°, van het Materialendecreet, daaronder begrepen alle onderdelen, subeenheden en verbruiksmaterialen die deel uitmaken van het product op het moment dat het wordt afgedankt;
1°/1 afvalolie : alle soorten minerale, synthetische, plantaardige of dierlijke smeerolie of industriële olie die ongeschikt is geworden voor het gebruik waarvoor ze oorspronkelijk bestemd was, zoals gebruikte olie van verbrandingsmotoren en versnellingsbakken, alsook smeerolie, olie voor turbines en hydraulische oliën;
2° ...;
3° asfaltgranulaat : granulaat dat afkomstig is van de opbraak of het frezen van asfaltverhardingen;
4° baggerspecie : baggerspecie als vermeld in artikel 2, 35°, van het Bodemdecreet;
5° band : elke volle of luchtrubberband, met inbegrip van bandages, met uitzondering van fietsbanden;
6° batterij: elk toestel dat door rechtstreekse omzetting van chemische energie verkregen elektrische energie levert, met interne of externe opslag, en dat bestaat uit een of meer niet-oplaadbare of oplaadbare batterijcellen, -modules of -pakken. Het omvat ook een batterij die is voorbereid voor hergebruik, voorbereid voor herbestemming, herbestemd of geherfabriceerd als vermeld in artikel 3, lid 1, 1), van verordening (EU) 2023/1542. Een batterij als vermeld in artikel 1, lid 5, a) en b), van de voormelde verordening, valt niet onder deze definitie;
6° /1 bedrijfsrestafval: de fractie van bedrijfsafvalstoffen die niet selectief wordt aangeboden of ingezameld;
7° behandeld zuiveringsslib : zuiveringsslib dat overeenkomstig bijlage 2.3.1.D biologisch, chemisch of thermisch behandeld is door langdurige opslag of volgens een ander geschikt procedé, om de vergistbaarheid ervan en de hygiënische bezwaren tegen het gebruik ervan aanzienlijk te verminderen;
7° /1 beheerder van een onlinemarktplaats: iedere natuurlijke persoon of rechtspersoon die, al dan niet ten bezwarende titel, een onlinemarktplaats organiseert of beheert;
8° beoefenaar van een geneeskundig beroep : iedereen, bijvoorbeeld een arts, tandarts, dierenarts of verpleegkundige, die als werknemer of zelfstandige geneeskundige of diergeneeskundige behandelingen verstrekt;
9° betongranulaat : granulaat dat afkomstig is van het breken van beton;
9° /1 beveiligde zending: een van de hiernavolgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° bodem : de bodem, zoals gedefinieerd in artikel 2, 1°, van het Bodemdecreet;
11° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
11° /1 bouw- en sloopafval: afvalstoffen die geproduceerd worden door bouwwerkzaamheden en afkomstig zijn van de aangewende bouwmaterialen, exclusief hun verpakkingen, of afvalstoffen die geproduceerd worden door sloop-, renovatie- en ontmantelingswerkzaamheden nadat alle losse elementen verwijderd zijn die geen deel uitmaken van de constructie;
```

### flemish-vlarema-2012 p-873fb0821dd13c858368ac09 (cited by lk-c5375cbb-3b0b-4d71-89ec-715d58dcc515, lk-cb0f26ff-6003-4a00-86f5-c20ac322e362, lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;
13° brandstofresten: afval van reguliere brandstoffen die zijn bestemd voor het aandrijven van motoren, al dan niet vermengd met afvalolie;
14° brekerzeefzand : zand dat afkomstig is van het zeven, voorafgaand aan het breken van puin met uitzondering van asfaltpuin en freesasfalt;
15° calorische waarde : stookwaarde bij constante druk of onderste verbrandingswaarde nat;
15/1° categorie 3-materiaal: categorie 3-materiaal als vermeld in artikel 10 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van verordening (EG) nr. 1774/2002;
15°/2 CMA: compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet als vermeld in het VLAREL
16° compost : het stabiele, gehygiëniseerde en humusrijke eindproduct van de compostering van selectief ingezameld organisch-biologisch afval en ander biologisch materiaal;
17° compostering : gecontroleerd proces waarbij in aanwezigheid van zuurstof, door natuurlijke opwarming als gevolg van microbiële afbraakprocessen, organisch-biologisch afval en organisch-biologisch materiaal onder gecontroleerde omstandigheden worden omgezet in een gehygiëniseerd, gestabiliseerd en gehomogeniseerd product dat als bodemverbeterend middel kan worden gebruikt. Het composteerproces kan voorafgegaan worden door een anaerobe vergistingsstap;
18° recyclagepark : een met toepassing van titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid vergunde inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde gesorteerde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
19° dierlijke en plantaardige vetten en oliën : alle eetbare dierlijke of plantaardige oliën en vetten, en een mengsel ervan, die geschikt zijn om aangewend te worden bij het frituren van voedingsmiddelen, als vermeld in het koninklijk besluit van 22 januari 1988 betreffende het gebruik van eetbare oliën en voedingsvetten bij het frituren van voedingsmiddelen, door huishoudens of professionele gebruikers;
20° digestaat : het eindproduct van de anaerobe vergisting van selectief ingezameld organisch-biologisch afval, eventueel samen met mest of energiegewassen, met inbegrip van de nabehandeling;
21° drukwerk : dagbladen, weekbladen, maandbladen, tijdschriften, periodieken, gratis regionale pers, gratis publicaties, telefoongidsen en reclamedrukwerk die verdeeld worden in het Vlaamse Gewest;
22° eindverkoper : iedere natuurlijke persoon of rechtspersoon die in het Vlaamse Gewest producten te koop aanbiedt aan de consument;
23° elektrische en elektronische apparatuur, afgekort EEA: apparaten die om naar behoren te werken, afhankelijk zijn van elektrische stromen of elektromagnetische velden en apparaten voor het opwekken, overbrengen en meten van die stromen en velden, die bedoeld zijn voor gebruik met een spanning van maximaal 1000 volt bij wisselstroom en 1500 volt bij gelijkstroom en die onderworpen zijn aan de aanvaardingsplicht, vermeld in artikel 3.4.4.1;
23° /1 elektronische melding: elke melding die voldoet aan de voorwaarden, vermeld in artikel 2281 van het Burgerlijk Wetboek, via de elektronische webloketten op de website van de OVAM;
24° EURAL-code : een code uit de lijst van afvalstoffen, vermeld in bijlage 2.1;
25° financieringsovereenkomst: een lenings-, lease-, huur- of afbetalingsovereenkomst of een regeling met betrekking tot enig product, ongeacht of volgens die overeenkomst of regeling, dan wel volgens een aanvullende overeenkomst of regeling, eigendomsoverdracht van het product zal of kan plaatsvinden;
25° /1 folies: folies die worden gebruikt als secundaire verpakking of tertiaire verpakking;
25°/2 gehalte gerecycleerde kunststoffen, uitgedrukt in procent: het gehalte aan gerecycleerde kunststoffen in een materiaal of product wordt bepaald als de verhouding van de massa gerecycleerde kunststoffen tot de totale massa kunststoffen in het materiaal of product, vermenigvuldigd met 100;
25°/3 gemengd bouw- en sloopafval: de fractie van het bouw- en sloopafval die niet gescheiden wordt aangeboden of ingezameld;
```

### wellbeing-at-work-code-2017 p-775b658c9ba44fef40be8e37 (context by lk-c757a9a7-dd4e-4286-97d0-94d069afc5dc)

```text
Art. VIII.3-1. Voor de toepassing van deze titel wordt onder manueel hanteren van lasten verstaan, elke handeling waarbij een last door ��n of meer werknemers wordt vervoerd of ondersteund, zoals het optillen, neerzetten, duwen, trekken, dragen of verplaatsen van een last, en die vanwege de kenmerken ervan of ergonomisch ongunstige omstandigheden risico's inhoudt voor de werknemers, met name voor rugletsels.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### royal-decree-213-1983 p-a6b99715eb9397849c7d7684 (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen.
In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :
1° wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;
2° wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen.
```

### royal-decree-213-1983 p-ec7a6f5d7af3d6827faa1955 (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 4. De werklieden die in toepassing van artikel 3, tweede lid, gedurende de bij artikel 2, tweede lid, bedoelde rustdagen, worden tewerkgesteld, hebben recht op inhaalrust. Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht.
```

### royal-decree-213-1983 p-c94e7c80b503d64e1dd8b522 (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 5. De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijks forfaitair loon dat gelijk is aan de werkloosheidsuitkering, vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid wordt toegekend.
Dit loon valt ten laste van het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid en wordt betaald door de instellingen bedoeld in artikel 7 van de statuten van het genoemde Fonds volgens de nadere regels vastgesteld in gemeen overleg tussen deze instellingen en het Fonds.
(Lid 3 opgeheven) <KB 2001-06-10/58, art. 10, 009; Inwerkingtreding : 01-01-2003>
HOOFDSTUK 3. _ Financiering van de arbeidsduurvermindering.
```

### royal-decree-213-1983 p-e6a960a2b8d164dbc8397e32 (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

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
Dossiernummer : 1983092631
Naar boven
Naar boven
```

### royal-decree-213-1983 p-e6abca1e49b4b060d49b716c (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Titel
1983021152
26 SEPTEMBER 1983. - Koninklijk besluit nr. 213 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren. - (NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 10-01-2022)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 7 oktober 1983
Nummer: 1983021152
bladzijde: 12496
Dossiernummer: 1983-09-26/31
Inwerkingtreding : 1 januari 1983
14 gearchiveerde versies
40 uitvoeringbesluiten
```

### royal-decree-213-1983 p-011b65d5711e77fdf19fa14b (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Inhoudstafel
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### social-penal-code-2010 p-f4655a331c9706d5497f381e (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 155. Minimale arbeidsduur
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die een werknemer
nachtarbeid heeft doen of laten verrichten volgens een dagelijks werkrooster dat minder werkuren telt dan een
volledig werkrooster in de onderneming of dat minder dan zes uur telt.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
Afdeling 5. - Bouwsector
```

### social-penal-code-2010 p-2f3cf7a65a691c3402f999da (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 156.Werkverbod op rustdagen
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het
paritair comité voor het bouwbedrijf ressorteren :
1° een werknemer heeft laten werken op een rustdag, behalve in de wettelijke toegestane gevallen;
2° geen inhaalrustdag binnen de voorgeschreven termijn heeft toegekend aan de arbeider die op een rustdag
was tewerkgesteld;
3° [1 ...]1
----------
(1)<W 2016-02-29/09, art. 61, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-23188aa46b3355190fdeb038 (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 157.Dagelijks en wekelijks werkverbod
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de wet van 6 april 1960 betreffende de uitvoering van bouwwerken :
1° [1 ...]1;
2° bouwwerken heeft doen of laten uitvoeren op zaterdag of gedurende het gedeelte van de zaterdag tijdens
hetwelk aan de werknemers van de bouwnijverheid of een tak ervan rust is toegestaan, behalve in de wettelijk
toegestane gevallen.
Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
----------
(1)<W 2026-05-18/09, art. 11, 074; Inwerkingtreding : 01-06-2026>
Afdeling 6.
<Opgeheven bij W 2024-05-15/19, art. 71, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel
Dossiernummer : 2010-06-06/07
Titel
6 JUNI 2010. - Sociaal Strafwetboek
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 01-06-2026, zijn verwerkt.
Bron : JUSTITIE
Publicatie : Belgisch Staatsblad van 01-07-2010 bladzijde : 43712
Inwerkingtreding : 01-07-2011
Inhoudstafel
BOEK 1. - De preventie, de vaststelling en de vervolging van de inbreuken en hun bestraffing in het algemeen
TITEL 1. - Beleid inzake preventie en toezicht
HOOFDSTUK 1. - Algemene bepalingen
```

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### flemish-vlarema-2012 p-aa31101884c11e8409b33408 (cited by lk-cb0f26ff-6003-4a00-86f5-c20ac322e362, lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
26° geneeskundige of diergeneeskundige behandeling : elke behandeling, met of zonder instrumenten, die erop gericht is de lichamelijke en de geestelijke gezondheid van de mens of van het dier te bevorderen of te controleren. Medisch onderzoek in laboratoria en alle behandelingen in mortuaria, in onderzoeksinrichtingen, in bloedtransfusiecentra en in instellingen voor forensische geneeskunde worden ook als een geneeskundige of diergeneeskundige behandeling beschouwd;
27° geneeskundige praktijk : elke praktijk of groepspraktijk van een arts, tandarts, dierenarts of van een andere zelfstandige beoefenaar van een geneeskundig beroep, waar geneeskundige of diergeneeskundige behandelingen worden verstrekt of die de basis vormt voor de niet-georganiseerde thuisverzorging, alsook alle organisaties voor thuisverzorging, alle dierenklinieken en alle instellingen voor verzorging, vermeld in 43°, en alle andere psychiatrische ziekenhuizen dan de psychiatrische ziekenhuizen, vermeld in 42° ;
28° gerecycleerde brokken : brokken die afkomstig zijn van afgebroken, al dan niet gewapende betonmassieven, of van herwonnen steen of herwonnen bewerkte breuksteen, of van afgebroken baksteenmassieven;
29° gerecycleerde granulaten : granulaten die ontstaan door mechanische behandeling van anorganisch materiaal dat afkomstig is van bouwkundige constructies, zoals betongranulaat, asfaltgranulaat, menggranulaat,
metselwerkgranulaat, gerecycleerde brokken, brekerzand van asfalt, brekerzeefzand, sorteerzeefgranulaat en sorteerzeefzand en die gecertificeerd zijn volgens het eenheidsreglement gerecycleerde granulaten;
30° gft-afval: het keuken- en tuinafval dat afkomstig is van het gescheiden ingezamelde organische deel van het huishoudelijk afval. Het omvat composteerbaar keukenafval en etensresten en het gedeelte van het tuinafval dat bestaat uit niet-houtig, fijn materiaal;
31° gratis publicaties : elk drukwerk dat gratis verspreid wordt en dat geen reclamedrukwerk of gratis regionale pers is;
32° gratis regionale pers : alle drukwerk met vast verschijningsritme dat gratis verspreid wordt, met uitsluiting van het drukwerk dat uitgaat van een adverteerder of een daartoe opgerichte groep van adverteerders, waarin op jaarbasis minimaal 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie;
33° groenafval : het composteerbaar organisch afval dat onder meer vrijkomt in tuinen, plantsoenen, parken, oevers van waterlopen en wegbermen en natuurgebieden;
34° grofvuil : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding, en de vergelijkbare afvalstoffen die door hun omvang, hun aard of hun gewicht niet in de recipiënt voor huisvuilophaling kunnen worden geborgen en die huis aan huis worden ingezameld, alsook de restfractie die overblijft voor verbranden of storten na aanbieding in het recyclagepark;
35° grondstoffen : bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
36° grondstoffenproducent : elke natuurlijke persoon of rechtspersoon waarvan de activiteit bijproducten of materialen die het einde van de afvalfase hebben bereikt, voortbrengt, overeenkomstig artikel 36, 37 of 39 van het Materialendecreet;
37° grondstoffengebruiker : elke natuurlijke of rechtspersoon die bijproducten of materialen die het einde van de afvalfase hebben bereikt, overeenkomstig artikel 36, 37 of 39 van het materialendecreet, inzet in zijn procesvoering;
38° ...;
39° ...;
40° houder van pcb-houdende apparaten : de natuurlijke persoon of rechtspersoon die pcb's of een pcb-houdend apparaat in zijn bezit heeft;
40° /1 huishoudelijk restafval: de fractie van huishoudelijke afvalstoffen die niet selectief wordt aangeboden of ingezameld, inclusief niet-selectief ingezameld afval van straatvuilnisbakjes in beheer van de gemeenten of intergemeentelijke samenwerkingsverbanden, alsook het straat- en veegvuil en het afval van het opruimen van sluikstorten;
40° /2 in hoofdzaak residentiële gebouwen: gebouw of gebouwen waarvan de woonfunctie ten minste zesenzestig procent omvat van het totale betrokken bouwvolume; het betrokken bouwvolume is de som van de bouwvolumes van alle gebouwen opgenomen in dezelfde omgevingsvergunning;
41° ingedeelde inrichting : een inrichting waar een activiteit wordt uitgeoefend die is opgenomen in de indelingslijst, vermeld in 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
42° instelling voor geneeskunde : alle openbare en private ziekenhuizen, met uitzondering van de psychiatrische ziekenhuizen, alle poliklinieken, alle vaste of mobiele instellingen en eenheden of inrichtingen die geneeskundige behandelingen verstrekken aan ambulante of bedlegerige patiënten, alle psychiatrische ziekenhuizen op de campus van een ziekenhuis die behoren tot dezelfde inrichtende macht, alle rust- en verzorgingstehuizen op de campus van een ziekenhuis en die behoren tot dezelfde inrichtende macht en niet onder de erkenning van een rusthuis vallen, alle psychiatrische verzorgingstehuizen die gelegen zijn op de campus van een ziekenhuis en behoren tot dezelfde inrichtende macht, alle laboratoria en onderzoeksinrichtingen die, intern of extern aan een instelling verbonden, voor die instellingen en voor geneeskundige praktijken onderzoeken verrichten, alle laboratoria van de farmaceutische nijverheid, alle mobiele of vaste bloedtransfusiecentra, alle mortuaria waar lijkverzorging wordt uitgevoerd, en alle instellingen voor forensische geneeskunde;
```

### flemish-vlarema-2012 p-d93daa0c4bf857fa2cfc7614 (context by lk-d3c085a7-7bce-4447-9dbb-5dcfdb553b4a)

```text
De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de door hen geproduceerde grondstoffen. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen.
Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van de geproduceerde grondstoffen die afgevoerd werden in een hierboven gespecificeerd kwartaal moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
```

### flemish-vlarema-2012 p-6f2745806ab892939550296f (cited by lk-d3c085a7-7bce-4447-9dbb-5dcfdb553b4a)

```text
De OVAM maakt jaarlijks een gemotiveerde selectie van Vlaamse grondstoffengebruikers en de grondstoffen waarover zij moeten rapporteren om gegevens te verzamelen over het gebruik van grondstoffen in het Vlaamse Gewest.
De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is.
De OVAM publiceert samen met de lijst op haar webstek de verantwoording voor de samenstelling ervan op haar website.
```

### flemish-vlarema-2012 p-e53cf68652d7eda14f2fa185 (context by lk-d3c085a7-7bce-4447-9dbb-5dcfdb553b4a)

```text
§ 1. De grondstoffengebruikers die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid, brengen respectievelijk verslag uit over de in het vorige kalenderjaar gebruikte grondstoffen.
```

### flemish-vlarema-2012 p-96e3b58a39e6992add97dfdc (context by lk-d3c085a7-7bce-4447-9dbb-5dcfdb553b4a)

```text
§ 2. ...
```

### flemish-vlarema-2012 p-5403c3c383402548ca17e92f (cited by lk-d3c085a7-7bce-4447-9dbb-5dcfdb553b4a)

```text
§ 3. De verslaggeving heeft betrekking op alle gebruikte grondstoffen die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid. De verslaggeving bevat de jaartotalen uit het inkomende materialenregister, vermeld in artikel 7.2.2.3. Voor grondstoffen die in aard, samenstelling, toepassingswijze of plaats van herkomst (binnen België het gewest, buiten België het land) verschillen, moeten afzonderlijke totalen worden ingevuld.
```

### flemish-vlarema-2012 p-e42516633121e0b495aeed72 (context by lk-d3c085a7-7bce-4447-9dbb-5dcfdb553b4a)

```text
...
```

### flemish-vlarema-2012 p-397fcea7b8eb8407d5ad6512 (context by lk-d7722b9f-c50b-47f0-97e2-b80917eff0e7)

```text
...
```

### flemish-vlarema-2012 p-cb60c95e5abeff45faf323d6 (cited by lk-d7722b9f-c50b-47f0-97e2-b80917eff0e7)

```text
De OVAM stelt een globaal beheersysteem voor gerecycleerde granulaten vast. Dat beheersysteem bevat minstens een door de minister goed te keuren eenheidsreglement dat de voorwaarden en de procedure voor de keuring van gerecycleerde granulaten regelt.
De gerecycleerde granulaten die als grondstof worden ingezet, moeten voldoen aan de bepalingen van het eenheidsreglement. Het eenheidsreglement voor gerecycleerde granulaten wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
Sorteerinrichtingen waarvan het uitgesorteerde puin na verdere bewerking bij een breker wordt afgezet als gerecycleerd granulaat, beschikken over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement gerecycleerde granulaten.
De parameterlijsten uit de bijlagen, vermeld in artikel 2.3.2.1, kunnen beperkt worden tot een lijst als vermeld in het eenheidsreglement.
```

### flemish-vlarema-2012 p-8e9abdd94105131f1b6a6333 (context by lk-d7722b9f-c50b-47f0-97e2-b80917eff0e7)

```text
De materialen, vermeld in bijlage 2.2, afdeling 1, kunnen worden beschouwd als grondstoffen, bestemd voor gebruik als meststof of bodemverbeterend middel, als de voorwaarden van samenstelling, namelijk de maximale gehalten aan verontreinigende stoffen, vervuld zijn. De samenstellingsvoorwaarden voor grondstoffen die 2% of meer dan 2% droge stof bevatten, zijn vermeld in bijlage 2.3.1.A. De samenstellingsvoorwaarden voor grondstoffen die minder dan 2% droge stof bevatten, zijn vermeld in bijlage 2.3.1.B.
```

### flemish-vlarema-2012 p-a535ec9ef7e867cac7f7e7b5 (context by lk-d7722b9f-c50b-47f0-97e2-b80917eff0e7, lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
In het kader van een driejarig teeltplan mag om de drie jaar het drievoud gebruikt worden van de dosis, berekend op basis van de samenstelling en de gebruiksvoorwaarden, vermeld in bijlage 2.3.1.C.
```

### flemish-vlarema-2012 p-3be10d6cb087cf87e7b1fed6 (cited by lk-d7722b9f-c50b-47f0-97e2-b80917eff0e7)

```text
In afwijking van artikel 5.3.1.2, tweede lid, worden gerecycleerde granulaten rechtstreeks en zonder tussenopslag afgevoerd naar de aanwendingslocatie, tenzij voldaan wordt aan de voorwaarden, vermeld in het eenheidsreglement.
```

### flemish-vlarema-2012 p-51e8e7a33a2704ef807559d7 (context by lk-d7722b9f-c50b-47f0-97e2-b80917eff0e7)

```text
Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing.
```

### flemish-vlarema-2012 p-7f66c9b54f33c8add2a385aa (cited by lk-d7722b9f-c50b-47f0-97e2-b80917eff0e7, lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
Deze afdeling bevat de voorwaarden die moeten zijn vervuld bij het gebruik van grondstoffen.
```

### flemish-vlarema-2012 p-bf9cab783203a8a1c3a3760d (cited by lk-d7722b9f-c50b-47f0-97e2-b80917eff0e7, lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
Als de gebruiksvoorwaarden, vermeld in deze afdeling, niet worden gerespecteerd of als de grondstoffen niet worden gebruikt voor de in de grondstofverklaring opgenomen toepassing, worden de betreffende materialen beschouwd als afvalstoffen.
De grondstoffen blijven ook tijdens het transport en gedurende de tussentijdse opslag met het oog op het effectieve gebruik grondstoffen.
```

### flemish-vlarema-2012 p-f791721721ef6fff1f7a4911 (context by lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb)

```text
De minister werkt de voorwaarden uit voor een intern kwaliteitsborgingsysteem voor inrichtingen die gemengd bouw- en sloopafval verwerken en waar relevant ook voor inrichtingen voor tussenopslag.
Als de minister deze bepalingen vaststelt, moeten alle inrichtingen die gemengd bouw- en sloopafval verwerken binnen de door de minister vastgestelde termijn beschikken en werken volgens een geactualiseerd intern kwaliteitsborgingsysteem dat aan deze voorwaarden voldoet.
Deze kwaliteitsborging moet de tracering van de in- en uitgaande stromen garanderen en de kwaliteit van de bekomen fracties na verwerking monitoren zodat voldaan is aan onderafdeling 5.2.16 en er een continue optimalisatie is van de sorteerprocessen en het rendement van de sortering. Het kwaliteitsborgingsysteem is er op gericht dat maatregelen worden genomen om het sorteer(zeef)residu van gemengd bouw- en sloopafval dat bekomen wordt na het uitsorteren van het gemengd bouw- en sloopafval tot het minimum te beperken en de uitgesorteerde fracties die worden afgevoerd in functie van hergebruik of materiaalrecyclage te maximaliseren. Dit kan door een strikt acceptatiebeleid of door de gebruikte sorteertechnieken aan te passen.
De kwaliteitsborging bevat bepalingen over:
1° de vereisten inzake aard en samenstelling van de geaccepteerde stromen, de registratie van de geaccepteerde en geweigerde vrachten, het acceptatiebeleid en de opmaak en terugkoppeling van non-conformiteiten overeenkomstig artikel 5.2.16.5;
2° het voldoen aan de acceptatiecriteria van de respectieve vergunde verwerker naar waar wordt afgevoerd;
3° de indeling in te verwerken batchen en de minimale vereisten waaraan het behandelen moet voldoen. Het omvat een beschrijving van het productieproces en hoe de geaccepteerde stromen kunnen verwerkt worden zodat voldaan is aan de bepalingen van deze onderafdeling;
4° de opvolging van de correcte afvoer van de verschillende uitgesorteerde fracties in functie van hergebruik en materiaalrecyclage en van de correcte afvoer van de fijne en grove fractie van het afgezeefde sorteerresidu van gemengd bouw- en sloopafval;
5° het monitoren van de massabalans en van de effectiviteit van de sortering op basis van het gehalte recycleerbare fracties in de fijne fractie van het afgezeefde sorteerresidu van gemengd bouw- en sloopafval, zoals bepaald in paragraaf 2 van dit artikel;
6° niet-conformiteiten in kader van de kwaliteitsborging en, indien van toepassing, de opvolging van de remediërende acties om de kwaliteit van de uitgesorteerde fracties te verbeteren en de effectiviteit van de sortering te verbeteren zoals de aanpassing of optimalisatie van de sorteertechnieken, het aanscherpen van het acceptatiebeleid en soortgelijke acties.
De minister kan de methode bepalen voor de bepaling van de effectiviteit van de sortering op basis van het gehalte van een aantal recycleerbare fracties in de fijne fractie van het afgezeefde sorteerresidu van gemengd bouw- en sloopafval. De minister kan tevens bepalen wanneer maatregelen genomen moeten worden om de effectiviteit van de sortering te verbeteren.
```

### flemish-vlarema-2012 p-f607fb0027726663b862119b (cited by lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb)

```text
§1. De bouwstof moet bij het gebruik een bouwtechnische functie vervullen. Bij het gebruik van de bouwstof op of in de bodem moet de bouwstof duidelijk visueel en planmatig te onderscheiden zijn van de bodem.
```

### flemish-vlarema-2012 p-4ea884d78be7df3cd13ba0d0 (context by lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
§2. Het gebruik van een niet-vormgegeven bouwstof moet gebeuren volgens de lijst van toepassingen van bodemmaterialen voor bouwkundig bodemgebruik, vermeld in artikel 171 van het VLAREBO, tenzij het anders bepaald is in de grondstofverklaring of in de afleveringsbon in het geval van gerecycleerde granulaten onder het eenheidsreglement.
```

### flemish-vlarema-2012 p-452e00c74f4a40ba2b78068e (context by lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
De kosten voor de inname en verwijdering van het olie- en vethoudend scheepsbedrijfsafval worden in eerste instantie betaald door de beheerders van de havens en de waterwegen. De beheerders kunnen die kosten verhalen op het Instituut voor het Transport langs de Binnenwateren vzw.
De beheerders van de havens en de waterwegen zijn verplicht om per kwartaal de volgende gegevens te rapporteren aan het Instituut voor het Transport langs de Binnenwateren vzw :
1° de totale hoeveelheid ingenomen en verwijderd olie- en vethoudend afval;
2° de totale inname- en verwijderingskosten voor de hoeveelheden, vermeld in 1°.
```

### flemish-vlarema-2012 p-b01d554b6ecb156072f15239 (context by lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
Het gebruik van behandeld zuiveringsslib is alleen toegelaten als aan de volgende voorwaarden wordt voldaan :
1° de concentraties in de bodem, bepaald volgens punt 4 en 5 van bijlage 2.3.1.D, overschrijden voor geen enkel metaal de concentraties, vermeld in bijlage 2.3.1.E;
2° de bodem bezit een pH-waarde die hoger is dan 6;
3° bij de toepassing op grasland of akkerland wordt injectie in de bodem toegepast of wordt het behandeld zuiveringsslib onmiddellijk ondergeploegd.
Het gebruik van behandeld zuiveringsslib is verboden :
1° op weideland dat wordt beweid of op velden voor de teelt van voedergewassen als die voedergewassen worden geoogst vóór het verstrijken van een wachttermijn van ten minste zes weken;
2° op groente- en fruitaanplant gedurende de groeiperiode, met uitzondering van de aanplant van fruitbomen;
3° op bodems die bestemd zijn voor de teelt van groenten of vruchten die normaliter in rechtstreeks contact met de bodem staan en die normaliter rauw worden geconsumeerd, gedurende een periode van tien maanden, voorafgaand aan de oogst en tijdens de oogst zelf;
4° in gebieden die volgens de vigerende plannen van aanleg overeenstemmen met een van de bestemmingen, opgesomd onder bestemmingstype I van het VLAREBO, in stadstuinen en op alle verstedelijkte plaatsen die toegankelijk zijn voor publiek.
```

### flemish-vlarema-2012 p-f1db50ba7883f675d626fc35 (cited by lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
De voorwaarden voor gebruik, vermeld in afdeling 2 van bijlage 2.2, gelden voor het gebruik van grondstoffen als bouwstoffen.
```

### flemish-vlarema-2012 p-36282197b9cda7561fcdf662 (context by lk-de315ef9-8f4d-42a7-9df0-ddb57e4644bb, lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
Met behoud van de toepassing van andere wettelijke bepalingen neemt de kabel- en leidingbeheerder die een kabel of leiding definitief buiten dienst stelt volgens afnemende prioriteit, de volgende initiatieven voor het beheer van die kabel of leiding:
1° ze hergebruikt de kabel of leiding of delen ervan voor het oorspronkelijke doel of voor een ander doel, eventueel op een andere locatie;
2° ze hergebruikt de onderscheiden stoffen of materialen waaruit die kabel of leiding bestaat;
3° ze neemt de kabel of leiding weg die zichtbaar is in de opgebroken sleuf en beheert ze vervolgens volgens de regels die gelden voor het beheer van afvalstoffen;
4° ze laat de kabel of leiding ter plaatse nadat ze alle nodige maatregelen heeft genomen om schade en verontreiniging ten gevolge van de kabel of leiding of de aanwezigheid ervan te voorkomen;
5° ze neemt de kabels en leidingen weg wanneer geen van de vorige initiatieven aangewezen is.
Het bepalen van de te nemen maatregelen en de uitvoering ervan gebeurt met toepassing van de best beschikbare technieken. Daarbij houdt men in het bijzonder rekening met de gevaarseigenschappen van de kabels en leidingen of van de stoffen of materialen waaruit ze bestaan, zowel in eigen beheer als in de onmiddellijke nabijheid.
De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd. De termijn mag, als de kabels en leidingen overeenkomstig het eerste lid, 3° en 5° weggenomen worden, niet meer dan 36 maanden bedragen na het definitief buiten dienst stellen van de kabel of leiding, tenzij de openbaar domeinbeheerder verzoekt de termijn te verlengen.
```

### wellbeing-at-work-code-2017 p-420c1171c6e51b8783b725d8 (cited by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.3-1.[1 � 1. De werknemers dragen tijdens hun normale activiteiten werkkledij, indien de aard van de activiteiten bevuilend is en deze activiteiten geen risico's inhouden die het dragen van beschermende kledij noodzakelijk maken.
De kledij die bedoeld is om de werknemer te beschermen tegen risico's, ongeacht of ze ook tegen bevuiling beschermt, is een PBM waarop de bepalingen van titel 2 van dit boek van toepassing zijn.
� 2. Indien de werknemers, hetzij wegens de uitoefening van een overheidsfunctie, hetzij wegens gebruiken die eigen zijn aan het beroep en die toegelaten zijn door het bevoegd paritair comit�, verplicht zijn een uniform of gestandaardiseerde kledij te dragen die voorgeschreven is door een koninklijk besluit of een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, wordt dit uniform of deze gestandaardiseerde kledij niet beschouwd als werkkledij, tenzij dit uniform of deze gestandaardiseerde kledij eveneens bedoeld is om te vermijden dat de werknemer zich vuil maakt door de aard van zijn activiteiten.]1
----------
(1)<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>
HOOFDSTUK II. - Technische voorwaarden
```

### wellbeing-at-work-code-2017 p-d00fbcc373fc1768252c4a41 (cited by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.3-2.� 1. De werkkledij moet:
1� alle veiligheids-, gezondheids- en kwaliteitswaarborgen bieden;
2� [1 aangepast zijn zodat zij zelf geen risico invoert of bestaande risico's verhoogt;]1
3� aangepast zijn aan de eisen voor het uitoefenen van de activiteiten door de werknemer en aan de geldende arbeidsvoorwaarden;
4� rekening houden met de ergonomische eisen;
5� aangepast zijn aan de maten van de werknemer;
6� vervaardigd zijn uit niet - allergeen materiaal, slijtvast en niet scheurbaar zijn, en aangepast aan de seizoenen.
Een werknemer die in de nabijheid komt van in beweging zijnde arbeidsmiddelen of in beweging zijnde onderdelen van arbeidsmiddelen die een gevaar inhouden, mag geen loshangende werkkledij dragen.
� 2. De werkkledij mag aan de buitenkant geen opschriften vertonen, behalve, in voorkomend geval, de benaming van de onderneming, de naam van de werknemer, de merktekens van zijn functie en een "streepjescode".
----------
(1)<KB 2023-06-11/05, art. 3, 025; Inwerkingtreding : 01-08-2023>
HOOFDSTUK III. - Gebruiksvoorwaarden
```

### wellbeing-at-work-code-2017 p-d2a0708a07465d43696a1539 (cited by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.3-3.[1 [2 De werkgever stelt]2 zonder kosten voor de werknemers, werkkledij ter beschikking van de werknemers vanaf het begin van hun werkzaamheden en zorgt ten gepaste tijde voor de hernieuwing ervan. Hij blijft eigenaar van die werkkledij.
Rekening houdend met de criteria vastgelegd in artikel IX.3-2, � 1, betrekt de werkgever de bevoegde preventieadviseur alsook het Comit� bij de keuze van de werkkledij.
Zonder afbreuk te doen aan dit artikel, kan een collectieve arbeidsovereenkomst nadere regels bepalen betreffende de aard van de werkkledij en de frequentie voor de hernieuwing ervan, of een premie of vergoeding vaststellen voor het aanschaffen of hernieuwen van deze werkkledij.]1
----------
(1)<KB 2023-06-11/05, art. 4, 025; Inwerkingtreding : 01-08-2023>
(2)<KB 2024-05-12/20, art. 129, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-164ac1f41e2e040aee5046e2 (context by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.3-4.[1 � 1. De werkgever zorgt, of laat op zijn kosten zorgen, voor de reiniging van de werkkledij door middel van producten die zo weinig mogelijk allergeen zijn en voor de herstelling en het onderhoud in de normale staat van gebruik.
� 2. Het is verboden de werknemer zelf te laten instaan voor de reiniging, de herstelling en het onderhoud van zijn werkkledij, zelfs tegen de betaling van een premie of vergoeding.
� 3. In afwijking van � 2, kan een collectieve arbeidsovereenkomst toelaten dat de werknemers zelf instaan voor de reiniging, de herstelling en het onderhoud van hun werkkledij tegen betaling van een premie of vergoeding, indien de volgende voorwaarden worden vervuld:
1� uit de resultaten van de risicoanalyse blijkt dat de stoffen waaraan de werknemer tijdens het werk wordt blootgesteld en die ook aanwezig kunnen zijn op de werkkledij van deze werknemer, geen risico kunnen vormen voor de werknemer, andere personen of het milieu, indien de werknemer deze werkkledij mee naar huis neemt;
2� de bevoegde preventieadviseur en het Comit� geven een voorafgaand advies over de toelating voor de werknemer om zelf in te staan voor de reiniging, de herstelling of het onderhoud van de werkkledij;
3� de werknemers hebben de nodige instructies ontvangen om de reiniging, de herstelling en het onderhoud van de werkkledij adequaat te verrichten.
De bepalingen betreffende de reiniging, de herstelling en het onderhoud van de werkkledij door de werknemers zelf die zijn opgenomen in een algemeen verbindend verklaarde collectieve arbeidsovereenkomst die werd gesloten v��r 1 augustus 2023, blijven van toepassing na die datum, voor zover de werkgever de bepalingen van deze paragraaf toepast.]1
----------
(1)<KB 2023-06-11/05, art. 5, 025; Inwerkingtreding : 01-08-2023>
```

### wellbeing-at-work-code-2017 p-734670898330594a72b68665 (context by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.2-26. � 1. Onverminderd de controle opgelegd door artikel IX.2-21 bij elk gebruik, zijn de PBM tegen het vallen onderworpen aan een onderzoek door een EDTC, erkend voor de controle van hefwerktuigen:
1� wanneer deze PBM blijvend bevestigd zijn: telkens de betrokken PBM de val van een persoon hebben gestuit;
2� wanneer deze PBM niet blijvend bevestigd zijn: ten minste om de twaalf maanden en telkens de betrokken PBM de val van een persoon hebben gestuit.
Deze onderzoeken worden uitgevoerd overeenkomstig de instructies inzake controle bepaald in de gebruiksaanwijzing van de fabrikant van het PBM.
� 2. De EDTC stelt een verslag op van zijn vaststellingen.
Dit verslag vermeldt inzonderheid dat elke uitrusting die geen voldoende veiligheidswaarborgen meer biedt buiten dienst moet worden gesteld.
� 3. De werkgever houdt het in � 2 vermelde verslag ter beschikking van de met het toezicht belaste ambtenaar.
TITEL 3. - WERKKLEDIJ
HOOFDSTUK I. - Algemene beginselen
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-5b4dfa0eedb4aa86d9e3f622 (context by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. 128. In artikel IX.2-3 van dezelfde codex worden de woorden "Onverminderd de toepassing van artikel I.2-14, tweede lid, worden de PBM" vervangen door de woorden "De PBM worden".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-fa2c3be74764f57e074010bd (cited by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. 129. In artikel IX.3-3, eerste lid van dezelfde codex worden de woorden "Onverminderd de toepassing van artikel I.2-14, tweede lid, stelt de werkgever," vervangen door de woorden "De werkgever stelt".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-21b5bf4973155c9eb51d1819 (context by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. 130. In de artikelen X.3-4, § 1, X.3-7, eerste lid en X.5-7, tweede lid, 1° en 2° van dezelfde codex worden de woorden "de gezondheid en de veiligheid" en de woorden "de veiligheid of de gezondheid" telkens vervangen door de woorden "het welzijn" en worden de woorden "hun gezondheid en veiligheid" vervangen door de woorden "hun welzijn".
```

### flemish-vlarema-2012 p-27d22b7550958b4c596182f6 (cited by lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
§3. Bouwstoffen komen niet in aanmerking voor het ophogen van terreinen en het aanvullen van bouwputten, tenzij het anders bepaald is in de grondstofverklaring.
Bouwstoffen die gebruikt worden in tijdelijke werfconstructies voor het toegankelijk maken of het inrichten van de werf moeten worden verwijderd voor de oplevering van de werken als ze hun functie hebben vervuld, tenzij ze binnen de werf als bouwstoffen kunnen gebruikt worden.
```

### flemish-vlarema-2012 p-45f454f7db862ffb70a52b6b (context by lk-e99da31f-e1ae-4043-886c-f0a4aed1c71b)

```text
...
```

### royal-decree-2001-01-25 p-4365d0975a5f4737185c8fd5 (context by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 49bis. <Ingevoegd bij KB 2006-03-22/45, art. 6; Inwerkingtreding : 22-04-2006> In de gevallen van
bouwwerken of groepen van bouwwerken waarop de beginselen met betrekking tot de gedwongen mede-
eigendom van toepassing zijn, kunnen de mede-eigenaars, in hun hoedanigheid van eventuele toekomstige
opdrachtgevers, hun taken en verplichtingen inzake het gedeelte van het postinterventiedossier dat betrekking
heeft op de delen van deze bouwwerken in gedwongen mede-eigendom, aan de syndicus toevertrouwen.
De beslissing dienaangaande wordt opgenomen in de statuten bedoeld in artikel 577-4, § 1, van het Burgerlijk
Wetboek, wanneer de statuten voor de eerste maal zijn vastgesteld na 30 april 2006.
Wanneer de statuten vóór of op deze datum zijn vastgesteld, wordt de beslissing opgetekend in het proces-
verbaal van de algemene vergadering van de vereniging van mede-eigenaars en nadien in de statuten
overgeschreven, naar aanleiding van de eerstvolgende statutenwijziging om andere redenen.
Bij toepassing van het eerste lid, bevindt het postinterventiedossier zich op het kantoor van de syndicus van de
vereniging van mede-eigenaars, waar het kosteloos door iedere belanghebbende kan worden geraadpleegd, en
wordt de verplichting tot het overhandigen van het dossier tussen opeenvolgende eigenaars bij een gedeeltelijke
overdracht van het bouwwerk, beperkt tot de gedeelten ervan die betrekking hebben op de overgedragen
privatieve delen.
Onderafdeling IV. - Specifieke verplichtingen van de aannemers.
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (cited by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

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

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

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

### royal-decree-2001-01-25 p-8c2eb12451fe3457205a30cb (context by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
13. a. De werkgever dient ervoor te zorgen dat er op elk moment gekwalificeerd personeel aanwezig is om
eerste hulp te verlenen.
Er dienen maatregelen te worden getroffen om werknemers die betrokken zijn bij een ongeval of die plotseling
onwel worden, te kunnen vervoeren voor medische verzorging.
13. b. Wanneer de omvang van de bouwplaats of de aard van de werkzaamheden dat noodzakelijk maakt,
dienen een of meer ruimten beschikbaar te zijn voor het verlenen van eerste hulp.
13. c. De voor het verlenen van eerste hulp bestemde ruimten dienen te worden voorzien van de uitrusting en
de materialen die voor deze hulp absoluut noodzakelijk zijn en dienen gemakkelijk met brancards toegankelijk te
zijn.
Zij moeten worden gemarkeerd overeenkomstig de bepalingen betreffende de veiligheids- en
gezondheidssignalering op het werk.
13. d. Ook op alle plaatsen waar de arbeidsomstandigheden dat vereisen dient materiaal voor eerste hulp
aanwezig te zijn.
Dit materiaal dient te zijn voorzien van een passende markering en dient gemakkelijk bereikbaar te zijn.
Het adres en het telefoonnummer van de plaatselijke eerste hulppost moeten duidelijk zichtbaar zijn
aangegeven.
14. Sanitaire voorzieningen.
14. a. Kleedkamers en garderobekasten.
14. a. 1°. Indien de werknemers speciale werkkleding moeten dragen en hun uit gezondheids- of
betamelijkheidsoverwegingen niet kan worden verzocht zich in een andere ruimte om te kleden, dienen er voor
```

### royal-decree-2001-01-25 p-1a299f10fdf08b88d0bd075a (cited by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
hen geschikte kleedruimten beschikbaar gesteld te worden.
De kleedruimten dienen gemakkelijk toegankelijk, ruim genoeg en van zitplaatsen voorzien te zijn.
14. a. 2°. De kleedruimten dienen groot genoeg te zijn en zodanig te zijn uitgerust dat de werknemers eventueel
hun werkkleding alsmede hun eigen kleding en persoonlijke eigendommen kunnen laten drogen en deze achter
slot en grendel kunnen opbergen.
Indien de omstandigheden zulks vereisen (gevaarlijke stoffen, vocht en vuil) dienen werkkleding en eigen kleding
en persoonlijke eigendommen afzonderlijk te kunnen worden bewaard.
14. a. 3°. Er dienen aparte kleedruimten voor mannen en vrouwen te worden ingericht of die ruimten dienen
gescheiden te worden gebruikt.
14. a. 4°. Wanneer er geen kleedkamers in de zin van punt 14, a, 1°, eerste alinea, nodig zijn, dient elke
werknemer te kunnen beschikken over een ruimte waar hij zijn eigen kleding en persoonlijke eigendommen
achter slot en grendel kan bewaren.
14. b. Douches en wastafels.
14. b. 1° Wanneer de aard van het werk of de zorg voor de gezondheid dat noodzakelijk maakt, dienen er
voldoende geschikte douches ter beschikking van de werknemers te worden gesteld.
Voor mannen en vrouwen dienen aparte doucheruimten te worden ingericht of de doucheruimten dienen
gescheiden te worden gebruikt.
14. b. 2° De doucheruimten dienen groot genoeg te zijn om elke werknemer in staat te stellen zonder
belemmeringen en onder passende hygiënische omstandigheden toilet te maken.
De douchecellen dienen van warm en koud stromend water te zijn voorzien.
```

### royal-decree-2001-01-25 p-1acbc3dbaac192f185b169d8 (cited by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
14. b. 3°. Wanneer er geen douches in de zin van punt 14, b, 1°, eerste alinea, noodzakelijk zijn, dienen in de
Pagina 30 van 37 Copyright Belgisch S taatsblad 18-04-2023
nabijheid van de werkplekken en de kleedruimten voldoende geschikte wastafels met stromend (zo nodig warm)
water te worden geplaatst.
Voor mannen en vrouwen dienen er aparte wastafels te worden geplaatst of de wastafels dienen gescheiden te
worden gebruikt, wanneer de betamelijkheid zulks vereist.
14. b. 4°. Indien de douche- of wasruimten en de kleedruimten van elkaar gescheiden zijn, dienen deze ruimten
onderling met elkaar in verbinding te staan.
14. c. Toiletten en wasgelegenheid.
De werknemers dienen in de nabijheid van hun werkplek te kunnen beschikken over verpozingsruimten,
kleedkamers en douche- of wasruimten en speciale ruimten voorzien van voldoende toiletten en wastafels.
Voor mannen en vrouwen dienen aparte toiletten te worden ingericht of de toiletten dienen gescheiden te
worden gebruikt.
15. Verpozingsruimten en onderkomens.
15. a. Wanneer de veiligheid of de gezondheid van de werknemers zulks met name vanwege de aard van het
werk of het aantal werknemers of vanwege de afgelegenheid van de bouwplaats noodzakelijk maakt, dienen de
werknemers de beschikking te hebben over gemakkelijk bereikbare verpozingsruimten en/of onderkomens.
15. b. De verpozingsruimten en/of onderkomens dienen voldoende ruim bemeten te zijn en uitgerust met een
gezien het aantal werknemers voldoende aantal tafels en stoelen met rugleuning.
15. c. Bij ontbreken van dergelijke ruimten dienen de werknemers de beschikking te hebben over andere
```

### royal-decree-2001-01-25 p-4bf56afcac5089d123a6d1d7 (context by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
faciliteiten waar zij zich tijdens werkpauzes kunnen ophouden.
15. d. Vaste onderkomens moeten voldoende sanitaire voorzieningen, een eetruimte en een
ontspanningsruimte omvatten, behalve indien zij slechts bij uitzondering worden gebruikt.
Zij moeten uitgerust zijn met bedden, kasten, tafels en stoelen met rugleuning met inachtneming van het aantal
werknemers, en bij de verdeling moet rekening worden gehouden met de eventuele aanwezigheid van
werknemers van beide seksen.
15. e. In de verpozingsruimten en onderkomens dienen de nodige maatregelen te worden getroffen om niet-
rokers te beschermen tegen de door tabaksrook veroorzaakte overlast.
16. Zwangere vrouwen en zogende moeders.
Zwangere vrouwen en zogende moeders moeten de gelegenheid hebben om onder passende omstandigheden
te gaan liggen om uit te rusten.
17. Gehandicapte werknemers.
Bij de inrichting van werkplaatsen dient, in voorkomend geval, rekening te worden gehouden met gehandicapte
werknemers.
Dit geldt met name voor deuren, verkeersroutes, trappen, douches, wastafels, toiletten en werkplekken die
door gehandicapte werknemers worden gebruikt en werkplekken waar zij rechtstreeks werkzaam zijn.
18. Voorschriften van uiteenlopende aard.
18. a. De omgeving en de omtrek van de bouwplaats dienen te worden gemarkeerd en te zijn omgeven door
afzettingen, zodat zij duidelijk zichtbaar en als zodanig herkenbaar zijn.
18. b. De werknemers dienen zowel op de bouwplaats, als in de verschillende ruimten en in de nabijheid van de
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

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

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### flemish-vlarema-2012 p-91028574efa37b6962f182df (context by lk-fdb5ae9d-c112-4636-ab99-61ffe0ce65bd)

```text
De toepassing van één van de volgende verwijderingshandelingen of de afvoer van afvalstoffen met het oog op het toepassen van één van de volgende verwijderingshandelingen, is verboden :
EU-code
handelingen
D2
uitrijden (bijvoorbeeld biologische afbraak van vloeibaar of slibachtig afval in de bodem)
D3
injectie in de diepe ondergrond (bijvoorbeeld injectie van verpompbare afvalstoffen in putten, zoutkoepels of in natuurlijk gevormde holten)
D11
verbranding op zee
```

### flemish-vlarema-2012 p-abd0b71b906a8873a9ef23cb (cited by lk-fdb5ae9d-c112-4636-ab99-61ffe0ce65bd)

```text
Het is verboden om een afvalstof of beoogde grondstof te mengen met een of meer andere materialen om door de lagere concentratie van een of meer in de afvalstof aanwezige stoffen :
1° voor de aldus verdunde afvalstof een verwijderingsmethode in aanmerking te laten komen die voor de niet-verdunde afvalstof niet is toegelaten;
2° een afvalstof die moet worden verwijderd, alsnog nuttig te kunnen toepassen;
3° een afvalstof of beoogde grondstof die niet in aanmerking komt om te worden aangewend als of om te worden omgevormd tot een grondstof, alsnog te kunnen aanwenden als of om te vormen tot een grondstof.
```

### flemish-vlarema-2012 p-52d71bc504eb02c4b56490d4 (context by lk-fdb5ae9d-c112-4636-ab99-61ffe0ce65bd)

```text
Het gebruik van stortkokers om huishoudelijke afvalstoffen af te voeren in appartementsgebouwen, is verboden.
```

