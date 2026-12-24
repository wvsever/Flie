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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at b9e05b99d7e3bacb348e29dbc25243de4fa3db5d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at b9e05b99d7e3bacb348e29dbc25243de4fa3db5d"
 }
]
```

## lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7

- inputSha256: `599a3c940c14b50878c67dc90012f89cae512327edaf0e901a4cae511676dcb4`
- dependencyDigests: `{"lk-ea2865be-9437-4fe8-b504-38ba451e1e72": "16322c7f79fcdcdb754114d7660be1b5b3f2812080ceec1bc482dc8067640476"}`
- passages: brussels-air-climate-energy-code-2013/p-03601477bc93960a44b94021 (context), brussels-air-climate-energy-code-2013/p-aa014181145c5c13d5b24e6c (cited), brussels-air-climate-energy-code-2013/p-21b3c583b5ba9447fd37390f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7","kind":"obligation","title":"COBRACE art. 2.2.17, §§ 1 and 2: the accessible parts of heating systems (such as heat generators, control systems and circulation pumps) and of air-conditioning systems (such as cooling installations, control systems and circulation pumps) are checked by an EPB controller at installation, at modification and at regular intervals; the checks cover compliance with the requirements set for those systems under art. 2.2.15, and the government sets the frequency, content and implementing conditions","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"De toegankelijke delen van de verwarmingssystemen zoals de [2 warmtegenerator(en)]2, het (de) controlesyste(e)-m(en) en de circulatiepomp(en) worden bij de installatie, wijziging en met regelmatige tussenpozen gecontroleerd door een [4 EPB-controleur]4."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"Deze controles omvatten de controle van de inachtneming van de eisen die voor de verwarmingssystemen zijn vastgesteld krachtens artikel 2.2.15."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"De toegankelijke delen van de klimaatregelingssystemen zoals de koelinstallaties, de controlesystemen, de circulatiepompen worden bij de installatie, wijziging en op regelmatige tijdstippen door een EPB-controleur gecontroleerd]3."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"Deze controles omvatten de controle van de inachtneming van de eisen die voor de klimaatregelingssystemen zijn vastgesteld krachtens artikel 2.2.15."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"De Regering stelt de regelmaat en de inhoud van de controle vast in functie van het type technische installatie, haar afmetingen en rekening gehouden met de kosten van de controle en de waarde van de energiebesparingen die worden geacht te kunnen voortvloeien uit de controle."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"§ 4. De Regering stelt de uitvoeringsvoorwaarden van de bovenstaande paragrafen vast en kan ook de controle van andere technische installaties opleggen."}],"actor":{"text":"Not named: the article is passive ('worden ... gecontroleerd door een EPB-controleur'); who must have the check carried out is left to the government's implementing conditions (§ 4), which were not read.","evidenceIds":["e1","e6"]},"action":{"text":"The accessible parts of heating and air-conditioning systems are checked by an EPB controller at installation, at modification and at regular intervals; the checks cover compliance with the requirements set under art. 2.2.15.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Checks at installation, at modification and at regular intervals; the government sets the frequency and content according to the type and size of installation, the cost of the check and the expected energy savings.","evidenceIds":["e1","e3","e5"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.17, §§ 1, 2 and 4. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Where relevant the heating check also evaluates the efficiency and sizing of the heat generators, and the air-conditioning check the energy performance and sizing of the cold production (art. 2.2.17, §§ 1 and 2, third paragraphs); § 4 lets the government impose checks of other technical installations and lighten or reduce them where a building automation and control system is installed; § 5 lets it impose maintenance. These parts are not stated as separate records here.","The concrete requirements and check intervals are in the government decree on heating and air-conditioning systems (not read). The controller's reporting duty is in lk-65edacfb-8bf4-4b23-800d-d01249387ce6; the fine for a breach shown by the check document is in art. 2.6.2 (lk-8cd56516-3aef-4a13-a258-a199c6866487).","A heating installer's job in Flie could carry a field for the EPB controller's acceptance report reference; Flie must not state that a check was not required.","LR5 improvement 2026-12-24: split from lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1; this record holds the art. 2.2.17, §§ 1-2 checks of heating and air-conditioning systems.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1","evidenceIds":["e1","e3"],"note":"Art. 2.2.17, §§ 1-2: checks by an EPB controller."},{"type":"DEPENDS_ON","target":"lk-ea2865be-9437-4fe8-b504-38ba451e1e72","evidenceIds":["e2","e4"],"note":"The checks cover compliance with the requirements set under art. 2.2.15."}]}
```

## lk-65edacfb-8bf4-4b23-800d-d01249387ce6

- inputSha256: `e11254d65d39eda7b88d65c7468cb5e6bcb1347121409a3c9686f7b0bc886542`
- dependencyDigests: `{"lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7": "599a3c940c14b50878c67dc90012f89cae512327edaf0e901a4cae511676dcb4"}`
- passages: brussels-air-climate-energy-code-2013/p-03601477bc93960a44b94021 (context), brussels-air-climate-energy-code-2013/p-aa014181145c5c13d5b24e6c (cited), brussels-air-climate-energy-code-2013/p-21b3c583b5ba9447fd37390f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65edacfb-8bf4-4b23-800d-d01249387ce6","kind":"obligation","title":"COBRACE art. 2.2.17, § 3: the EPB controller gives the users the results of the check and recommendations for a cost-efficient improvement of the energy performance of the checked system","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"§ 3. De [4 EPB-controleur]4 levert aan de gebruikers de resultaten van de controle en aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gecontroleerde systeem."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"(4)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"The EPB controller.","evidenceIds":["e1"]},"action":{"text":"Give the users the results of the check and recommendations for a cost-efficient improvement of the energy performance of the checked system.","evidenceIds":["e1"]},"conditions":[{"text":"A check under art. 2.2.17 has been carried out.","evidenceIds":["e1"]}],"timing":[{"text":"The term 'EPB-controleur' in § 3 carries marker 4 (ordinance of 7 March 2024, art. 10, 3°, in force 1 April 2024).","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.17, § 3. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","The form and time limit of the report are left to the government's implementing conditions (§ 4), which were not read. The checks are stated in lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7.","LR5 improvement 2026-12-24: split from lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1; this record holds the controller's reporting duty of art. 2.2.17, § 3.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1","evidenceIds":["e1"],"note":"Art. 2.2.17, § 3: the EPB controller's reporting duty."},{"type":"DEPENDS_ON","target":"lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7","evidenceIds":["e1"],"note":"The results reported are those of the art. 2.2.17 check."}]}
```

## lk-8cd56516-3aef-4a13-a258-a199c6866487

- inputSha256: `ca82e6f788659dcf636e964c1c13a7e7b0b023626173e9a0d0f32e07d773bd5e`
- dependencyDigests: `{"lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7": "599a3c940c14b50878c67dc90012f89cae512327edaf0e901a4cae511676dcb4", "lk-ea2865be-9437-4fe8-b504-38ba451e1e72": "16322c7f79fcdcdb754114d7660be1b5b3f2812080ceec1bc482dc8067640476"}`
- passages: brussels-air-climate-energy-code-2013/p-449bb07de393b23eb828903f (context), brussels-air-climate-energy-code-2013/p-19bb691d03dad5d8c7a61eb0 (cited), brussels-air-climate-energy-code-2013/p-91b2bbddf0c10c224debc303 (context), brussels-air-climate-energy-code-2013/p-bc113754bdb05b02f928567a (context), brussels-air-climate-energy-code-2013/p-4b89a3b5bd347b5ef765b9ee (cited), brussels-air-climate-energy-code-2013/p-6d92a0a1c98e9fac889b245c (context), brussels-air-climate-energy-code-2013-fr/p-100b7d16f276ffb2d6c97618 (context), brussels-air-climate-energy-code-2013-fr/p-4ecaf2c4863bab9f1b3fd34c (cited), brussels-air-climate-energy-code-2013-fr/p-715782bbc1bdbb61535e7172 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cd56516-3aef-4a13-a258-a199c6866487","kind":"financial","title":"COBRACE art. 2.6.2: for technical installations whose activities are not classified under art. 4 of the environmental permit ordinance of 5 June 1997, where the document drawn up after the maintenance and check under art. 2.2.17 shows that the EPB requirements of art. 2.2.15 (other than those referred to in art. 2.6.5, g)) are not met, Brussels Environment imposes on the person who must meet those requirements for the installation, up to five years after the filing of the document, an administrative fine of 125 to 25,000 euro according to the power of the installations and the gap between the requirements and the situation found; the government may set the amount per deviation according to the requirement and the power","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"het document opgemaakt na afloop van het [1 ...]1 onderhoud en de controle bedoeld in artikel 2.2.17 aan het licht brengt dat de EPB-eisen bedoeld in artikel 2.2.15"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"andere dan deze bedoeld in artikel 2.6.5, g),"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"de persoon die [1 deze EPB-eisen]1 voor de betrokken technische installatie in acht moet nemen [1 , tot vijf jaar na de [3 indiening]3 van het document,]1 een [3 administratieve boete]3 op van 125 tot 25.000 euro naargelang het vermogen van de betrokken installaties"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"[3 De Regering kan het bedrag per afwijking vaststellen naargelang de eis en het vermogen.]3"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4b89a3b5bd347b5ef765b9ee","quote":"[2 § 4. Wordt er opnieuw een geval van gebrek aan inachtneming vastgesteld binnen de drie jaar vanaf de datum van het document zoals bedoeld in de artikelen 2.6.1, 2.6.2 of 2.6.3, dan kan het bedrag van de boete worden verdubbeld.]2"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"(3)<ORD 2024-03-07/16, art. 61, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-4ecaf2c4863bab9f1b3fd34c","quote":"[1 , autres que celles visées à l'article 2.6.5, g)]1"}],"actor":{"text":"The person who must meet the art. 2.2.15 EPB requirements for the technical installation concerned (the article does not say whether this is the owner, the user or the installer).","evidenceIds":["e4"]},"action":{"text":"Is fined by Brussels Environment when the document drawn up after the art. 2.2.17 maintenance and check shows that the art. 2.2.15 EPB requirements are not met.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Only technical installations whose activities are not classified under art. 4 of the environmental permit ordinance of 5 June 1997.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 2.6.2 does not cover the art. 2.2.15 EPB requirements referred to in art. 2.6.5, g) (criminal provision); the French text has the same reference.","evidenceIds":["e3","e8"]}],"timing":[{"text":"Up to five years after the filing of the document; wording of the ordinance of 7 March 2024 (marker 3, in force 1 April 2024).","evidenceIds":["e4","e7"]}],"quantities":[{"text":"125 to 25,000 euro according to the power of the installations concerned and the gap between the EPB requirements and the situation found; the government may set the amount per deviation according to the requirement and the power.","evidenceIds":["e4","e5"]},{"text":"If a new failure is found within three years from the date of the document referred to in art. 2.6.2, the amount of the fine may be doubled (art. 2.6.4, § 4).","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.6.2 and art. 2.6.4, § 4. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text of art. 2.6.2 was compared and has the same amounts, period and 'g)' reference.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Art. 2.6.5 (criminal penalties) is numbered 1° to 24° in this copy (the numbers carry marker 5, ORD 2024-03-07/16, art. 64), so the reference 'artikel 2.6.5, g)' no longer matches a lettered point; it appears to correspond to 7° (the person who does not meet the art. 2.2.17 obligations or the art. 2.2.15 requirements that can cause danger or nuisance to the environment and human health), but that was not verified. Classified installations are covered by art. 2.6.5, 17° and 18°, not by art. 2.6.2.","Art. 2.6.4, § 1 applies listed articles of the Brussels Code of environmental inspection to the fines of this chapter; they were not read for this record. The requirements themselves are set by the government under art. 2.2.15 (lk-ea2865be-9437-4fe8-b504-38ba451e1e72) and the checks under art. 2.2.17 (lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7).","LR5 improvement 2026-12-24: split from lk-3d963930-5338-4934-a2a7-29c91344ad93 (art. 2.6.2 only); the art. 2.6.2/1 boiler fine is lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8. Added the government's power to set the amount per deviation and the art. 2.6.4, § 4 doubling.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d963930-5338-4934-a2a7-29c91344ad93","evidenceIds":["e2","e4"],"note":"The art. 2.6.2 fine for breach of the art. 2.2.15 requirements shown by the art. 2.2.17 document."},{"type":"DEPENDS_ON","target":"lk-ea2865be-9437-4fe8-b504-38ba451e1e72","evidenceIds":["e2"],"note":"The fine sanctions the EPB requirements the government sets under art. 2.2.15."},{"type":"DEPENDS_ON","target":"lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7","evidenceIds":["e2"],"note":"The breach is shown by the document drawn up after the art. 2.2.17 maintenance and check."}]}
```

## lk-ea2865be-9437-4fe8-b504-38ba451e1e72

- inputSha256: `16322c7f79fcdcdb754114d7660be1b5b3f2812080ceec1bc482dc8067640476`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-031f6ebc06af6d04962d24bb (context), brussels-air-climate-energy-code-2013/p-831d838873db058fccb3e3ed (cited), brussels-air-climate-energy-code-2013/p-03601477bc93960a44b94021 (cited), brussels-air-climate-energy-code-2013/p-aa014181145c5c13d5b24e6c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea2865be-9437-4fe8-b504-38ba451e1e72","kind":"reference","title":"COBRACE art. 2.2.15 (with the art. 2.2.16 derogation): the government sets the EPB requirements that technical installations must meet at installation, use, replacement or modernisation, setting criteria that can lead to danger or nuisance to the environment and human health, and may require that, where technically and economically feasible, heating, air-conditioning and space ventilation systems are equipped with building automation and control systems from 31 December 2024; a full or partial derogation may be granted by Brussels Environment where compliance is technically, functionally or economically not feasible, on a request filed before the art. 2.2.17 check or within the time limit the government sets, with appeal to the Environment College","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"De Regering bepaalt de EPB-eisen waaraan de technische installaties moeten voldoen tijdens hun installatie, hun gebruik of hun vervanging of modernisering."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"[2 Wanneer ze EPB-eisen vastlegt, legt de Regering de criteria vast die kunnen leiden tot gevaren of hinder voor het milieu en de menselijke gezondheid. De Regering kan ook een onderscheid maken volgens het type, de ouderdom, de omvang van de uitrusting, de gebruikte energiedrager en kan rekening houden met de technische, economische en functionele haalbaarheid]2."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"[1 De Regering kan EPB-eisen vaststellen om ervoor te zorgen dat, voor zover dat technisch en economisch haalbaar is, [2 de verwarmingssystemen, de klimaatregelingsystemen en de ruimteventilatiesystemen, vanaf 31 december 2024]2 met systemen voor gebouwautomatisering en -controle zijn uitgerust.]1"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"(2)<ORD 2024-03-07/16, art. 41, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"Een volledige of gedeeltelijke afwijking van de EPB-eisen kan worden toegekend voor technische installaties wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"De verzoeken tot afwijking worden ingediend bij [2 Leefmilieu Brussel]2 vóór [1 ...]1 de controle bedoeld in artikel 2.2.17 [3 of uiterlijk binnen de door de Regering vastgelegde termijn vanaf de datum van de controle]3."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"De afwijkingen worden toegekend door [2 Leefmilieu Brussel]2. Ze kunnen het voorwerp uitmaken van beroep bij het Milieucollege. De modaliteiten van dat beroep worden bepaald door de Regering."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor de toekenning ervan."}],"actor":{"text":"The Brussels Government (enabling power); persons responsible for technical installations are bound only by the requirements it sets under it.","evidenceIds":["e1"]},"action":{"text":"The government sets the EPB requirements that technical installations must meet at installation, use, replacement or modernisation, including the criteria that can lead to danger or nuisance to the environment and human health; it may distinguish by type, age, size and energy carrier and take technical, economic and functional feasibility into account.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The government may set EPB requirements so that, where technically and economically feasible, heating, air-conditioning and space ventilation systems are equipped with building automation and control systems from 31 December 2024.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. 2.2.16: a full or partial derogation from the EPB requirements may be granted for technical installations where full or partial compliance is technically, functionally or economically not feasible. Requests go to Brussels Environment before the art. 2.2.17 check or at the latest within the time limit the government sets from the date of the check; Brussels Environment grants derogations, the government sets the examination procedure, criteria and thresholds, and an appeal lies to the Environment College on terms the government sets.","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"Wording of the second and third paragraphs as amended by the ordinance of 7 March 2024 (marker 2, in force 1 April 2024).","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.2.15 and 2.2.16. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Art. 2.2.15 imposes no duty on installers or users by itself; the concrete requirements are in the government's implementing decree on technical installations, which was not read. Art. 2.2.16, § 3 adds that a derogation does not release the applicant from the other obligations of the ordinance.","Fines and criminal penalties for breach of the requirements: art. 2.6.2 (lk-8cd56516-3aef-4a13-a258-a199c6866487, non-classified installations) and art. 2.6.5, 7°, 17° and 18°.","LR5 improvement 2026-12-24: split from lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1, which joined art. 2.2.15 with the art. 2.2.17 checks; this record holds the art. 2.2.15 government power, stated as a power, and adds the art. 2.2.16 derogation.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1","evidenceIds":["e1","e3"],"note":"Art. 2.2.15: the government's power to set EPB requirements for technical installations."}]}
```

## lk-ea8ca066-3053-45a4-9bfa-3e2eca677624

- inputSha256: `05c7853cd6b097ee88fd0034ac71aabe6c70d4693d474ef86fd15c7552650fd4`
- dependencyDigests: `{}`
- passages: walloon-worksite-signalling-decree-2020/p-f6f3cb47fb95c4850baf0ff3 (context), walloon-worksite-signalling-decree-2020/p-1206b65be970f04d3f061a3f (cited), walloon-worksite-signalling-decree-2020/p-2c5a52b18030856f1c18767b (context), walloon-worksite-signalling-decree-2020/p-cea5c47c8dd002e6772deb4d (context), walloon-worksite-signalling-decree-2020/p-696b5e99c71a70edc6f60d37 (cited), walloon-worksite-signalling-decree-2020/p-2166faa657dace2dcccd87a7 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea8ca066-3053-45a4-9bfa-3e2eca677624","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, arts. 6, § 1, and 11: where works divert traffic, the complete route is signed, with diversion signs at its start, at changes of direction, at important or ambiguous junctions and at least every 5 km","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-1206b65be970f04d3f061a3f","quote":"Wanneer de inplanting van een werk een omleiding van het verkeer meebrengt, wordt een volledige reisweg van deze omleiding gesignaleerd."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-696b5e99c71a70edc6f60d37","quote":"§ 1. Het omleidingsbord wordt aan het begin van de omleidingsweg geplaatst, evenals langs de hele omleiding bij richtingsveranderingen, op alle belangrijke of dubbelzinnige kruispunten en minstens om de 5 km."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-696b5e99c71a70edc6f60d37","quote":"Er moeten omleidingsborden worden aangebracht tot de terugkeer naar de normale weg of op een punt waar de bestaande borden de bestemmingen aangeven die op de tijdelijke borden zijn aangegeven."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-1206b65be970f04d3f061a3f","quote":"Indien het begin van de omleiding niet samenvalt met dat van het werk, moet de signalisatie geplaatst worden op de plaats waar deze omleiding aanvangt."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-1206b65be970f04d3f061a3f","quote":"De vermelding \"omleiding\" wordt alleen gebruikt als er één enkele reisweg is vastgesteld voor alle soorten gebruikers. Anders worden alle bestemmingen op de uiteindelijke signalisatie aangegeven, evenals, indien van toepassing, het type gebruiker waarvoor de signalisatie is bedoeld."},{"id":"e6","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e6"]},"action":{"text":"Sign the whole diversion route.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Signs continue until traffic is back on the normal road, or until existing signs show the destinations on the temporary signs.","evidenceIds":["e3"]},{"text":"If the diversion does not start at the works, the signs are placed where the diversion starts.","evidenceIds":["e4"]},{"text":"The word \"omleiding\" alone is used only if there is one route for all kinds of users; otherwise the signs show all destinations and, where relevant, the kind of user.","evidenceIds":["e5"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e7"]}],"quantities":[{"text":"At least every 5 km.","evidenceIds":["e2"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e7"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ec2e2347-0900-4352-9409-65bd97c21663

- inputSha256: `7584724de2eff5c1a76cffdbb82b79f4bfacc1e1015cd19396f0eb2481034d08`
- dependencyDigests: `{}`
- passages: walloon-worksite-signalling-decree-2020/p-c696257c0b650bf5f79dc836 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (cited), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec2e2347-0900-4352-9409-65bd97c21663","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 71, seventh paragraph: one side of a container on the public road shows, in yellow on black, the name and telephone number of the person responsible for the signalling","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-2b557b142f8cfaa1ada797d5","quote":"Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container."},{"id":"e2","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des obstacles à la circulation incombe à celui qui crée l'obstacle."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever places the container on the public road in the Walloon Region.","evidenceIds":["e1","e2"]},"action":{"text":"Put the name and telephone number on one side of the container, as lettering or a board.","evidenceIds":["e1"]},"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e3"]}],"limitations":["No character height is given here. The paragraph speaks of containers only, not of other obstacles.","Archive note: this paragraph of art. 71 is indexed under the label \"Art. 45\" because the paragraph before it opens with \"Artikel 45\".","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e3"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f365a5da-4b2e-4a9b-85b5-7a8908a4c0ef

- inputSha256: `f918bb95b0234266bb6eec67ec29a1bfb4307aee030c7d343abb6fabb6e099d3`
- dependencyDigests: `{}`
- passages: walloon-worksite-signalling-decree-2020/p-cea5c47c8dd002e6772deb4d (context), walloon-worksite-signalling-decree-2020/p-696b5e99c71a70edc6f60d37 (cited), walloon-worksite-signalling-decree-2020/p-2166faa657dace2dcccd87a7 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f365a5da-4b2e-4a9b-85b5-7a8908a4c0ef","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 6, § 2: where works require guiding or locally diverting pedestrians and possibly cyclists, the new route is prepared with care for comfort, shortest detour, people with a disability or impaired sight, and safety","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-696b5e99c71a70edc6f60d37","quote":"§ 2. Afhankelijk van de locatie en configuratie van de werken kan het nodig zijn om het voetgangers- en eventueel fietsverkeer te begeleiden of zelfs lokaal om te leiden."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-696b5e99c71a70edc6f60d37","quote":"De reorganisatie van het voetgangers- en fietsverkeer moet zorgvuldig worden voorbereid:"},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-696b5e99c71a70edc6f60d37","quote":"1° om het gebruikscomfort te garanderen;"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-696b5e99c71a70edc6f60d37","quote":"2° om de lengte van het omleidingstraject tot een minimum te beperken;"},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-696b5e99c71a70edc6f60d37","quote":"3° om het aan te passen aan gehandicapten of slechtzienden;"},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-696b5e99c71a70edc6f60d37","quote":"4° om de weg veilig te maken voor verkeer en beweging op de werken."},{"id":"e7","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e7"]},"action":{"text":"Prepare the changed pedestrian and cycle route carefully: comfortable, as short as possible, adapted to people with a disability or impaired sight, and safe from site traffic.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Where the place and layout of the works make guiding or diverting necessary.","evidenceIds":["e1"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e8"]}],"limitations":["No measurable standard (width, slope, surface) is given here; the corridor widths are in the category chapters.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e8"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f6695dc2-9d12-462f-81bc-fa93f0fcacd8

- inputSha256: `12d22c956005c92a5af492efa2eb350fce8ad00963c6367d55e3008983af5522`
- dependencyDigests: `{}`
- passages: walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6695dc2-9d12-462f-81bc-fa93f0fcacd8","kind":"amendment","title":"Walloon government decree of 16 December 2020 on signalling works, arts. 72 and 73: the decree applies from 1 March 2021 and repeals the ministerial decree of 7 May 1999 on signalling works; works other than category 1 under a signalling authorisation issued before that date may still follow the 1999 decree","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg."},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e3"]},"action":{"text":"Follow the decree of 16 December 2020 instead of the ministerial decree of 7 May 1999.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"Authorisations issued before 1 March 2021: the signalling may follow the 1999 decree, except for category 1 works.","evidenceIds":["e2"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e4"]}],"limitations":["The repeal has effect for the Walloon Region only; the federal consolidation of the 1999 decree carries the same note.","The transitional rule has no end date, so an old authorisation still in use would keep it.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e4"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9bbf3c5-dde9-487a-99ee-8a45746c831a

- inputSha256: `a13173b723a3cf6ade494591a1d2a9b7ae483d2d4d1a47dee13d8e9e552409db`
- dependencyDigests: `{}`
- passages: walloon-worksite-signalling-decree-2020/p-727e576ff0dd8a504f559e76 (context), walloon-worksite-signalling-decree-2020/p-a0a1e0d209b0e48c2e905a1e (cited), walloon-worksite-signalling-decree-2020/p-f94ad33ae0bd7db4e667186b (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9bbf3c5-dde9-487a-99ee-8a45746c831a","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 14: mobile impact absorbers may be used at works; on motorways and roads with a limit of 90 km/h or more they meet Speed Class 100 of CEN/TS 16786 or equivalent, and the vehicle carries nothing that a collision could throw off","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-a0a1e0d209b0e48c2e905a1e","quote":"Mobiele inrichtingen bestemd om botsingen te absorberen, al dan niet op een voertuig bevestigd, mogen gebruikt worden."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-a0a1e0d209b0e48c2e905a1e","quote":"Op autosnelwegen en openbare wegen waar de maximaal toegestane snelheid 90 km/u of meer bedraagt, moeten deze mobiele schokdempers voldoen aan de \"Speed Class 100\" (Snelheidsklasse 100) volgens de specificatie CEN/TS 16786 (tabel 5) of gelijkwaardig."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-a0a1e0d209b0e48c2e905a1e","quote":"Dit voertuig mag geen bouwmateriaal of voorwerpen bevatten die bij een botsing kunnen worden weggeslingerd."},{"id":"e4","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e4"]},"action":{"text":"Use an absorber of the prescribed class and keep its vehicle free of building material or objects that a collision could throw off.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Use is optional under this article; the class applies on motorways and on roads with a limit of 90 km/h or more.","evidenceIds":["e1","e2"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e5"]}],"quantities":[{"text":"90 km/h or more: Speed Class 100.","evidenceIds":["e2"]}],"limitations":["Art. 68, § 2, requires an absorber on certain signalling vehicles for category 6 works; that paragraph's speed scope is unresolved (see the batch report).","CEN/TS 16786 is not archived.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e5"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fa4c9d7f-7eb7-4b5d-b7dc-4ef9e22e5967

- inputSha256: `016d71326b9cf9a4e080bd35b250fc6728d04256346deab47e903216f7f1f59b`
- dependencyDigests: `{}`
- passages: walloon-worksite-signalling-decree-2020/p-9ec2059d1a2ef087414d1a2c (context), walloon-worksite-signalling-decree-2020/p-56b8fb716d110f804377e155 (cited), walloon-worksite-signalling-decree-2020/p-0b5add49cf7bc46a71e797bd (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa4c9d7f-7eb7-4b5d-b7dc-4ef9e22e5967","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 3, § 3, second paragraph: the road signs are adapted to the progress of the works and to the signalling authorisation","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-56b8fb716d110f804377e155","quote":"De verkeerstekens worden ook aangepast aan de evolutie van het werk en de voorschriften van de toelating"},{"id":"e2","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-56b8fb716d110f804377e155","quote":"(1)<BWG 2024-06-06/35, art. 4, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e2"]},"action":{"text":"Adapt the road signs as the works progress, within the authorisation.","evidenceIds":["e1"]},"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e3","e4"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e3"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e4"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-air-climate-energy-code-2013 p-03601477bc93960a44b94021 (cited by lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7, lk-65edacfb-8bf4-4b23-800d-d01249387ce6, lk-ea2865be-9437-4fe8-b504-38ba451e1e72)

```text
Art. 2.2.16.§ 1. Een volledige of gedeeltelijke afwijking van de EPB-eisen kan worden toegekend voor technische installaties wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is.
§ 2. De verzoeken tot afwijking worden ingediend bij [2 Leefmilieu Brussel]2 vóór [1 ...]1 de controle bedoeld in artikel 2.2.17 [3 of uiterlijk binnen de door de Regering vastgelegde termijn vanaf de datum van de controle]3.
De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor de toekenning ervan.
De afwijkingen worden toegekend door [2 Leefmilieu Brussel]2. Ze kunnen het voorwerp uitmaken van beroep bij het Milieucollege. De modaliteiten van dat beroep worden bepaald door de Regering.
§ 3. De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die zijn opgelegd door onderhavige ordonnantie.
----------
(1)<ORD 2018-07-23/10, art. 14, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 42, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-aa014181145c5c13d5b24e6c (cited by lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7, lk-65edacfb-8bf4-4b23-800d-d01249387ce6, lk-ea2865be-9437-4fe8-b504-38ba451e1e72)

```text
Art. 2.2.17.[1 § 1. De toegankelijke delen van de verwarmingssystemen zoals de [2 warmtegenerator(en)]2, het (de) controlesyste(e)-m(en) en de circulatiepomp(en) worden bij de installatie, wijziging en met regelmatige tussenpozen gecontroleerd door een [4 EPB-controleur]4.
Deze controles omvatten de controle van de inachtneming van de eisen die voor de verwarmingssystemen zijn vastgesteld krachtens artikel 2.2.15.
In voorkomend geval omvatten deze controles een evaluatie van het rendement van de [2 warmtegenerator(en)]2 en van haar (hun) afmeting ten opzichte van de eisen inzake verwarming van de EPB-eenheid.
De evaluatie van de afmeting van [2 warmtegenerator(en)]2 wordt meer bepaald niet herhaald indien er in de tussentijd geen enkele wijziging is aangebracht aan het verwarmingssysteem of aan de eisen inzake verwarming die op het systeem van toepassing zijn.
§ 2. [3 De toegankelijke delen van de klimaatregelingssystemen zoals de koelinstallaties, de controlesystemen, de circulatiepompen worden bij de installatie, wijziging en op regelmatige tijdstippen door een EPB-controleur gecontroleerd]3.
Deze controles omvatten de controle van de inachtneming van de eisen die voor de klimaatregelingssystemen zijn vastgesteld krachtens artikel 2.2.15.
In voorkomend geval omvatten deze controles een evaluatie van de energieprestaties van de koudeproductie en van haar afmeting ten opzichte van de behoeften inzake koeling van de EPB-eenheid.
De evaluatie van de afmeting wordt meer bepaald niet herhaald indien er in de tussentijd geen enkele wijziging is aangebracht aan het klimaatregelingssysteem of aan de eisen inzake afkoeling die op het systeem van toepassing zijn.
§ 3. De [4 EPB-controleur]4 levert aan de gebruikers de resultaten van de controle en aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gecontroleerde systeem.
§ 4. De Regering stelt de uitvoeringsvoorwaarden van de bovenstaande paragrafen vast en kan ook de controle van andere technische installaties opleggen.
De Regering stelt de regelmaat en de inhoud van de controle vast in functie van het type technische installatie, haar afmetingen en rekening gehouden met de kosten van de controle en de waarde van de energiebesparingen die worden geacht te kunnen voortvloeien uit de controle. De Regering kan de regelmaat van de controle verminderen of kan die controle lichter maken [3 wanneer een systeem voor gebouwautomatisering en -controle is geïnstalleerd en eveneens de voorwaarden te specificeren waaronder de nominale vermogens worden bepaald]3.
§ 5. De Regering kan de technische installaties onderwerpen aan onderhoud volgens de voorwaarden die zij vaststelt.]1
----------
(1)<ORD 2018-07-23/10, art. 15, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2020-12-18/18, art. 11, 011; Inwerkingtreding : 21-01-2021>
(3)<ORD 2024-03-07/16, art. 43, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-21b3c583b5ba9447fd37390f (context by lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7, lk-65edacfb-8bf4-4b23-800d-d01249387ce6)

```text
Art. 2.2.17/1. [1 Met het oog op de controle van de naleving van de verplichtingen in de voorwaarden die zijn vastgelegd door de Regering krachtens artikel 2.2.17, § 1 van onderhavig Wetboek, wordt elk actief gasleveringspunt - die door de netbeheerder beschouwd wordt als waarschijnlijk aangesloten op een verwarmingsketel op basis van de volgende gegevens betreffende het bovenvermelde gasleveringspunt : de grootte en het adres van de teller en het verbruik.
Om dit vermoeden aan te tonen, verwerkt de netbeheerder de bovenvermelde gegevens en deelt de adressen over de gasleveringspunten die als waarschijnlijk aangesloten op een verwarmingsketel beschouwd worden jaarlijks mee aan Leefmilieu Brussel, teneinde de in het eerste lid beoogde controle mogelijk te maken. Ze worden bijgehouden gedurende een jaar na de ontvangst ervan of tot de beëindiging van de eventuele strafvervolging als een in artikel 2.6.5, g) aangeklaagde overtreding vastgesteld is.
Deze gegevens komen uit het toegangsregister van de netbeheerder.
Ze worden bezorgd aan de ambtenaren die belast zijn met het toezicht.
Voor de toepassing van onderhavige paragraaf wordt verstaan onder :
1° " actief gasleveringspunt " : een open toegangspunt op het gasdistributienet waarvoor een leveringscontract actief is ;
2° " netbeheerder " : de netbeheerder gedefinieerd in artikel 3, 5°, van de ordonnantie van 1 april 2004 betreffende de organisatie van de gasmarkt in het Brussels Hoofdstedelijk Gewest, betreffende wegenisretributies inzake gas en elektriciteit en houdende wijziging van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest ;
3° " toegangsregister : het toegangsregister van de netbeheerder bedoeld in artikel 9bis van de ordonnantie van 1 april 2004 betreffende de organisatie van de gasmarkt in het Brussels Hoofdstedelijk Gewest, betreffende wegenisretributies inzake gas en elektriciteit en houdende wijziging van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest ;
4° " ambtenaren belast met het toezicht " : ambtenaren van Leefmilieu Brussel, aangeduid conform artikel 5, 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid.]1
----------
(1)<Ingevoegd bij ORD 2020-12-18/18, art. 12, 011; Inwerkingtreding : 21-01-2021>
Afdeling 6. - Bewaring en verwerking van de gegevens
```

### brussels-air-climate-energy-code-2013 p-449bb07de393b23eb828903f (context by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.1/1. [1 Wanneer uit het EPB-certificaat blijkt dat de EPB-eisen bedoeld in artikel 2.2.3, § 2, niet zijn nageleefd, legt Leefmilieu Brussel de houder van het EPB-certificaat en, in voorkomend geval, de vereniging van mede-eigenaars tot vijf jaar na de vervaldatum die is vastgesteld in de in artikel 2.2.3, § 2, bedoelde EPB-eis een administratieve boete op voor een bedrag van:
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-delen, zoals bepaald in punt 2.1.1 van bijlage 2.4;
2° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen zoals bepaald in punt 2.4 van bijlage 2.4;
3° 2,5 euro per afwijking van 1 kWh/jaar op het vlak van de totale primaire energie zoals bepaald in punt 2.2 van bijlage 2.4;
4° 0,48 euro per afwijking van 1.000 Kh per m3 op het vlak van het risico op oververhitting zoals bepaald in punt 2.3 van bijlage 2.4;
5° 2,5 euro per afwijking van 1 kWh/jaar op het vlak van de nettobehoefte zoals bepaald in punt 2.5 van bijlage 2.4.
Er wordt slechts een boete opgelegd indien de totale berekende administratieve boete krachtens dit artikel ten minste 125 euro bedraagt.
Voor de EPB-eenheden in de gebouwencategorie onder bijlage 2.1, 5, a), van dit Wetboek:
1° bij de toepassing van de bedragen vermeld in het eerste lid, 3° en 5°, mag de boete niet hoger zijn dan een bedrag berekend op basis van een verschil in primaire energieverbruik of nettobehoefte van meer dan 125 kWh/m2 per jaar;
2° het eerste lid is niet van toepassing op de naleving van de binnen tien jaar of uiterlijk in 2033 te bereiken EPB-eis als het EPB-certificaat aan de volgende voorwaarden voldoet:
a) het blijkt dat aan de EPB-eis is voldaan; en
b) het is afgegeven na 1 januari 2017; en
c) de vervaldatum is aangegeven om een reden die geen verband houdt met kwaliteitscontrole.
Leefmilieu Brussel mag de administratieve boete, berekend overeenkomstig de voorgaande leden, opleggen en daarbij een onderscheid maken tussen het deel gelijk aan of minder dan de helft van het bedrag van deze boete dat rechtstreeks wordt betaald overeenkomstig artikel 2.6.4 en het deel van de boete dat slechts zal worden betaald overeenkomstig artikel 2.6.4 indien de overtreder nalaat de overtreding geheel of gedeeltelijk in conformiteit te stellen binnen twee jaar na de kennisgeving van het besluit tot oplegging van de administratieve boete. Bij het vastleggen van het bedrag van het eventueel later deel van de boete wordt rekening gehouden met de handelingen en de werkzaamheden die reeds zijn verricht om in conformiteit te stellen. De delen van het boetebedrag worden verdeeld in percentages die bepaald worden volgens het feit of de houder van het zakelijk recht al dan niet de energiekosten van de EPB-eenheid draagt.
In het geval van administratieve boetes in verband met energiewerkzaamheden die samenhangen met het mede-eigendom zullen de mede-eigenaars die te goeder trouw handelen en die met alle rechtsmiddelen zullen aantonen dat ze alle nodige stappen hebben ondernomen om de energierenovatiewerkzaamheden te laten goedkeuren door de vereniging van mede-eigenaars die nodig zijn om het vereiste niveau van het EPB-certificaat te verkrijgen, van rechtswege worden vrijgesteld, elk voor zijn eigen deel indien van toepassing. Elke mede-eigenaar zal echter verantwoordelijk blijven voor het energiegedeelte op het niveau van het EPB-certificaat voor de energiewerkzaamheden die niet gebonden zijn aan het mede-eigendom en die uitsluitend samenhangen met zijn privégedeelte.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 60, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-19bb691d03dad5d8c7a61eb0 (cited by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.2.[3 In het geval van technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen en wanneer]3 het document opgemaakt na afloop van het [1 ...]1 onderhoud en de controle bedoeld in artikel 2.2.17 aan het licht brengt dat de EPB-eisen bedoeld in artikel 2.2.15 [1 andere dan deze bedoeld in artikel 2.6.5, g),]1 niet zijn nageleefd, legt [2 Leefmilieu Brussel]2 de persoon die [1 deze EPB-eisen]1 voor de betrokken technische installatie in acht moet nemen [1 , tot vijf jaar na de [3 indiening]3 van het document,]1 een [3 administratieve boete]3 op van 125 tot 25.000 euro naargelang het vermogen van de betrokken installaties en van het verschil [1 tussen deze EPB-eisen]1 en de vastgestelde situatie.
[3 De Regering kan het bedrag per afwijking vaststellen naargelang de eis en het vermogen.]3
----------
(1)<ORD 2018-07-23/10, art. 26, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 61, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-91b2bbddf0c10c224debc303 (context by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.2/1. [1 In het geval van technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen en wanneer uit de EPB-aangifte, uit het EPB-certificaat of het document opgemaakt na afloop van het onderhoud en de controle bedoeld in artikel 2.2.17, blijkt dat de in artikel 2.2.28 bedoelde verplichtingen niet zijn nageleefd, legt Leefmilieu Brussel de persoon die deze verplichtingen moet naleven, tot vijf jaar na deze vaststelling een administratieve boete op van 3.000 tot 125.000 euro per geplaatste ketel naargelang haar vermogen.
De Regering kan het bedrag van de boete specificeren door een vaste bandbreedte vast te leggen naargelang het nominale vermogen van de geplaatste ketel.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 62, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-bc113754bdb05b02f928567a (context by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.3.[1 Wanneer uit de in artikel 2.2.23, § 4, derde lid bedoelde verslagen van het orgaan en van de PLAGE-revisor blijkt dat het orgaan]1 de doelstelling van vermindering van het energieverbruik bepaald overeenkomstig artikel 2.2.23, § 3 niet behaalt, [1 legt Leefmilieu Brussel dit orgaan, tot vijf jaar na de ontvangst van de bovenvermelde verslagen,]1 een administratieve boete op van 0,06 euro per overtollige kWh [1 in primaire energie]1. Op 1 januari van elk jaar, wordt het bedrag van de boete aangepast aan het indexcijfer der consumptieprijzen van het Koninkrijk van de maand december die eraan voorafgaat.
----------
(1)<ORD 2018-07-23/10, art. 27, 007; Inwerkingtreding : 01-11-2018>
```

### brussels-air-climate-energy-code-2013 p-4b89a3b5bd347b5ef765b9ee (cited by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.4.[2 § 1.]2 [2 Onder voorbehoud van § 2, zijn de artikelen 45, leden 1, 2, 4 en 6 ; 47, 49, 51 en 54, §§ 1, 2 en 3]2 [1 van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven en milieuaansprakelijkheid]1 van toepassing op de boeten bedoeld in dit hoofdstuk.
[2 § 2.]2 In afwijking [1 van artikel 45, [2 tweede lid]2 van dat wetboek]1, [2 wordt de geldboete gestort op het rekeningnummer van]2 het Fonds inzake Energiebeleid bedoeld in artikel 2, 16° van de ordonnantie van 12 december 1991 houdende oprichting van begrotingsfondsen en [1 in afwijking van artikel 45, zesde lid van dat wetboek]1 de beslissing om een administratieve boete op te leggen wordt niet meegedeeld aan de Procureur des Konings.
[2 § 3. De betaling van de administratieve boete maakt een einde aan de mogelijkheid om een nieuwe boete op te leggen voor het gebrek aan inachtneming zoals bedoeld in het document of de vaststelling op basis waarvan de boete werd opgelegd.]2
[2 § 4. Wordt er opnieuw een geval van gebrek aan inachtneming vastgesteld binnen de drie jaar vanaf de datum van het document zoals bedoeld in de artikelen 2.6.1, 2.6.2 of 2.6.3, dan kan het bedrag van de boete worden verdubbeld.]2
[3 § 5. In het kader van de verwerking van de administratieve boetes, zoals bedoeld in dit hoofdstuk, kunnen de persoonsgegevens door Leefmilieu Brussel worden verzameld en verwerkt om de niet-naleving van de in artikelen 2.2.3 tot en met 2.2.17/1 en 2.2.28 hernomen verplichtingen te bestraffen:
1° de identiteit van de overtreder (naam, voornaam, hoofdverblijfplaats);
2° het identificatienummer van het Rijksregister van de overtreder, in het kader van een gebruiksvergunning door Leefmilieu Brussel in de zin van artikel 8 van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen;
3° de kadastrale perceelsidentificatie, toegekend overeenkomstig artikel 10 van het koninklijk besluit van 30 juli 2018 betreffende het aanleggen en bijhouden van de kadastrale documentatie en tot vaststelling van de modaliteiten voor het afleveren van kadastrale uittreksels, betreffende de betrokken EPB-eenheid of het betrokken gebouw.
Deze gegevens worden bewaard tot het einde van de in de artikelen 2.6.1, 2.6.1/1 en 2.6.2 bedoelde periode van vijf jaar. In geval van niet-naleving worden deze gegevens bewaard tot het einde van de in artikel 2.6.4, § 4, bedoelde periode van drie jaar, vanaf de bovengenoemde periode van vijf jaar.]3
----------
(1)<ORD 2015-12-18/51, art. 12, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 28, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2024-03-07/16, art. 63, 017; Inwerkingtreding : 01-04-2024>
HOOFDSTUK 2. - Strafrechtelijke sancties
```

### brussels-air-climate-energy-code-2013 p-6d92a0a1c98e9fac889b245c (context by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.5.Wordt gestraft [1 met de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, hij die :
[5 1°]5 als aangever nalaat een EPB-adviseur aan te wijzen overeenkomstig het voorschrift van artikel 2.2.9, § 1;
[5 2°]5 als aangever nalaat de wijziging mee te delen van de aangever, EPB-adviseur of architect overeenkomstig de voorschriften van artikel 2.2.9, § 2;
[5 3°]5 als aangever de kennisgeving van het begin van de werkzaamheden niet bezorgt overeenkomstig de voorschriften van artikel 2.2.8;
[5 4°]5 als architect [5 of EPB-deskundige]5 de verplichtingen waarin artikel 2.2.10 voorziet of die vastgelegd werden door de Regering krachtens artikel 2.2.10 niet nakomt;
[5 5°]5 als aangever de verplichtingen opgelegd door artikel 2.2.9, § 4 [2 , artikel 2.2.10, §§ 1 en 5 en de krachtens artikel 2.2.10, § 6 opgelegde verplichtingen]2 niet nakomt;
[5 6°]5 [5 als aangever, na het verstrijken van de in artikel 2.2.11 bedoelde termijn in gebreke blijft de EPB-aangifte te bezorgen]5;
[5 7°]5 als de persoon die de plicht heeft de verplichting volgens de voorwaarden vastgesteld door de Regering krachtens artikel 2.2.17 niet naleeft [2 of de eisen niet in acht neemt die de Regering heeft vastgesteld krachtens artikel 2.2.15 wat aanleiding kan geven tot gevaren of hinder voor het milieu en de menselijke gezondheid]2;
[5 8°]5 zijnde onderworpen aan de verplichting opgelegd in artikel [5 2.2.13]5, § 1, 1° deze niet naleeft;
[5 9°]5 zijnde onderworpen aan de verplichting opgelegd in artikel [5 2.2.13]5, § 1, 2° deze niet naleeft;
[5 10°]5 zijnde onderworpen aan de verplichting opgelegd in artikel [5 2.2.13]5, § 1, 3° deze niet naleeft;
[5 11°]5 zijnde onderworpen aan de verplichting opgelegd in artikel [5 2.4.11, § 1]5 deze niet naleeft;
[5 12°]5 [5 als aangever, EPB-deskundige of architect een EPB-aangifte opmaakt die niet beantwoordt aan de voorschriften van artikel 2.2.11 of die niet beantwoordt aan de werkelijkheid]5;
[5 13°]5 zijnde onderworpen aan de erkenning bedoeld in artikel 2.5.1. zonder erkenning werkt;
[5 14°]5 als aangever de EPB-adviseur of het kwaliteitscontroleorgaan belet zijn recht op vrije toegang tot de werf uit te oefenen overeenkomstig respectievelijk artikelen 2.2.9, § 3 en 2.5.4;
o) [4 ...]4
[5 15° als EPB-deskundige een EPB-certificaat opmaakt die niet beantwoordt aan de werkelijkheid;]5
[5 16° als architect of EPB-deskundige na het verstrijken van de in artikel 2.2.11 bedoelde termijn in gebreke blijft het rekenbestand te bezorgen;]5
[5 17° als verantwoordelijke voor de naleving van de door de Regering vastgelegde EPB-eisen krachtens artikel 2.2.15, in het geval van technische installaties waarvan de activiteiten zijn ingedeeld krachtens artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, deze niet naleeft;]5
[5 18° als verantwoordelijke voor de naleving van de door de Regering vastgelegde EPB-eisen krachtens artikel 2.2.15, in het geval van technische installaties waarvan de activiteiten zijn ingedeeld krachtens artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, in de vorm en binnen de termijnen die de Regering ingevolge artikel 2.2.17 heeft vastgelegd, het attest van conformiteitsstelling niet indient;]5
```

### brussels-air-climate-energy-code-2013-fr p-100b7d16f276ffb2d6c97618 (context by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.1/1. [1 Lorsqu'il ressort du certificat PEB valide que les exigences PEB visées à l'article 2.2.3, § 2, ne sont pas respectées, Bruxelles Environnement impose au titulaire du certificat PEB et le cas échéant à l'association des copropriétaires, jusqu'à cinq ans après la date d'échéance fixée dans l'exigence PEB visée à l'article 2.2.3, § 2, une amende administrative d'un montant de:
1° 60 euros par écart de 1 W/K dans le domaine de l'isolation thermique des éléments de construction, telle que définie au point 2.1.1 de l'annexe 2.4;
2° 4 euros par écart de 1 m3/h dans le domaine des équipements de ventilation tels que définis au point 2.4 de l'annexe 2.4;
3° 2,5 euros par écart de 1 kWh/an dans le domaine de l'énergie primaire totale telle que définie au point 2.2 de l'annexe 2.4;
4° 0,48 euros par écart de 1.000 Kh par m3 dans le domaine du risque de surchauffe tel que défini au point 2.3 de l'annexe 2.4;
5° 2,5 euros par écart de 1 kWh/an dans le domaine du besoin net tel que défini au point 2.5 de l'annexe 2.4.
Une amende ne sera imposée que si l'amende administrative totale calculée en vertu du présent article s'élève à 125 euros au moins.
Pour les unités PEB rentrant dans la catégorie de bâtiment visée à l'annexe 2.1, 5, a), du présent Code:
1° dans l'application des montants visés à l'alinéa 1er, 3° et 5°, l'amende ne peut dépasser un montant calculé sur un écart de consommation d'énergie primaire ou de besoin net supérieur à 125 kWh/m2 par an;
2° l'alinéa 1er ne s'applique pas pour le respect de l'exigence PEB à atteindre dans les dix ans ou au plus tard en 2033 lorsque le certificat PEB répond aux conditions suivantes:
a) il en ressort que l'exigence PEB est respectée; et
b) il a été établi après le 1e janvier 2017; et
c) sa fin de validité a été déclarée pour une circonstance qui n'est pas liée au contrôle de sa qualité.
Bruxelles Environnement peut infliger l'amende administrative calculée conformément aux alinéas précédents, en distinguant la partie inférieure ou égale à la moitié du montant de cette amende qui est payée directement conformément à l'article 2.6.4 et la partie de l'amende qui ne sera payée conformément à l'article 2.6.4 qu'à défaut pour le contrevenant de s'être mis en tout ou en partie en conformité dans les deux ans de la notification de la décision d'infliger l'amende administrative. La détermination du montant de la partie successive éventuelle de l'amende tient compte des actes et travaux déjà réalisés en vue de se mettre en conformité. Les parties du montant de l'amende sont distinguées en pourcentages déterminés en fonction du fait que le titulaire du droit réel supporte ou non les coûts énergétiques de l'unité PEB.
En cas d'amendes administratives, liés à des travaux énergétiques dépendant de la copropriété, seront exonérés de plein droit, et, le cas échéant, chacun pour sa part, les copropriétaires de bonne foi qui démontreront par toute voie de droit avoir mis tous les moyens en oeuvre pour faire approuver par l'association de copropriétaires les travaux de rénovation énergétiques nécessaires à l'obtention du niveau de certificat PEB imposé. Chaque copropriétaire restera toutefois responsable de la part énergétique du niveau de certificat PEB pour les travaux énergétiques non liés à la copropriété et dépendant uniquement de sa partie privative.]1
----------
(1)<Inséré par ORD 2024-03-07/16, art. 60, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-4ecaf2c4863bab9f1b3fd34c (cited by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.2.[3 Lorsqu'il s'agit d'installations techniques dont les activités ne sont pas classées en vertu de l'article 4 de l'ordonnance du 5 juin 1997 relative aux permis d'environnement et lorsqu'il ressort]3 du document établi à l'issue de l'entretien ou du contrôle [1 ...]1 visés à l'article 2.2.17 que les exigences PEB visées à l'article 2.2.15 [1 , autres que celles visées à l'article 2.6.5, g)]1 n'ont pas été respectées, [2 Bruxelles Environnement]2 impose à la personne à qui il incombe de respecter [1 ces exigences PEB pour l'installation technique]1 concernée [1 , jusqu'à cinq ans après [3 l'introduction]3 du document,]1 une [3 amende administrative]3 de 125 à 25.000 euros en fonction de la puissance des installations concernées et de l'écart [1 entre ces exigences PEB]1 et la situation constatée.
[3 Le Gouvernement peut préciser le montant par écart selon l'exigence et la puissance.]3
----------
(1)<ORD 2018-07-23/10, art. 26, 007; En vigueur : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; En vigueur : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 61, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-715782bbc1bdbb61535e7172 (context by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.2/1. [1 Lorsqu'il s'agit d'installations techniques dont les activités ne sont pas classées en vertu de l'article 4 de l'ordonnance du 5 juin 1997 relative aux permis d'environnement et lorsqu'il ressort de la déclaration PEB, du certificat PEB ou du document établi à l'issue de l'entretien ou du contrôle visés à l'article 2.2.17, que les obligations visées à l'article 2.2.28 n'ont pas été respectées, Bruxelles Environnement impose à la personne à qui il incombe de respecter ces obligations, jusqu'à cinq ans après ce constat, une amende administrative de 3.000 euros à 125.000 euros par chaudière placée et en fonction de la puissance de celle-ci.
Le Gouvernement peut préciser le montant de l'amende en fixant une tranche fixe selon la puissance nominale de la chaudière placée.]1
----------
(1)<Inséré par ORD 2024-03-07/16, art. 62, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-031f6ebc06af6d04962d24bb (context by lk-ea2865be-9437-4fe8-b504-38ba451e1e72)

```text
Art. 2.2.14.
<Opgeheven bij ORD 2024-03-07/16, art. 40, 017; Inwerkingtreding : 01-04-2024>
Afdeling 5. - EPB-eisen van de technische installaties
```

### brussels-air-climate-energy-code-2013 p-831d838873db058fccb3e3ed (cited by lk-ea2865be-9437-4fe8-b504-38ba451e1e72)

```text
Art. 2.2.15.De Regering bepaalt de EPB-eisen waaraan de technische installaties moeten voldoen tijdens hun installatie, hun gebruik of hun vervanging of modernisering.
[2 Wanneer ze EPB-eisen vastlegt, legt de Regering de criteria vast die kunnen leiden tot gevaren of hinder voor het milieu en de menselijke gezondheid. De Regering kan ook een onderscheid maken volgens het type, de ouderdom, de omvang van de uitrusting, de gebruikte energiedrager en kan rekening houden met de technische, economische en functionele haalbaarheid]2.
[1 De Regering kan EPB-eisen vaststellen om ervoor te zorgen dat, voor zover dat technisch en economisch haalbaar is, [2 de verwarmingssystemen, de klimaatregelingsystemen en de ruimteventilatiesystemen, vanaf 31 december 2024]2 met systemen voor gebouwautomatisering en -controle zijn uitgerust.]1
----------
(1)<ORD 2020-12-18/18, art. 10, 011; Inwerkingtreding : 21-01-2021>
(2)<ORD 2024-03-07/16, art. 41, 017; Inwerkingtreding : 01-04-2024>
```

### walloon-worksite-signalling-decree-2020 p-f6f3cb47fb95c4850baf0ff3 (context by lk-ea8ca066-3053-45a4-9bfa-3e2eca677624)

```text
Art. 10. Indien aan het begin van het werk een hek geplaatst wordt, beslaat het een breedte die minstens gelijk is aan deze welke nodig is om het werk in alle veiligheid te kunnen uitvoeren.
```

### walloon-worksite-signalling-decree-2020 p-1206b65be970f04d3f061a3f (cited by lk-ea8ca066-3053-45a4-9bfa-3e2eca677624)

```text
Art. 11. Wanneer de inplanting van een werk een omleiding van het verkeer meebrengt, wordt een volledige reisweg van deze omleiding gesignaleerd.
De vermelding "omleiding" wordt alleen gebruikt als er één enkele reisweg is vastgesteld voor alle soorten gebruikers. Anders worden alle bestemmingen op de uiteindelijke signalisatie aangegeven, evenals, indien van toepassing, het type gebruiker waarvoor de signalisatie is bedoeld.
Indien het begin van de omleiding niet samenvalt met dat van het werk, moet de signalisatie geplaatst worden op de plaats waar deze omleiding aanvangt.
```

### walloon-worksite-signalling-decree-2020 p-2c5a52b18030856f1c18767b (context by lk-ea8ca066-3053-45a4-9bfa-3e2eca677624)

```text
Art. 12. Behoudens in uitzonderlijke gevallen mogen de verkeersborden C43 geen andere snelheidsbeperkingen aanduiden dan die welke door dit besluit voorzien zijn.
```

### walloon-worksite-signalling-decree-2020 p-cea5c47c8dd002e6772deb4d (context by lk-ea8ca066-3053-45a4-9bfa-3e2eca677624, lk-f365a5da-4b2e-4a9b-85b5-7a8908a4c0ef)

```text
Art. 5. § 1. Het referentiepunt (0 m) voor de plaatsing van de in deze volgorde voorziene signalisatie bevindt zich aan het begin van de omleiding, vermindering of verwijdering van rijstroken als er een is of op het niveau van het begin van de fysieke werken.
§ 2. Onverminderd artikel 19, mogen de verkeersborden links herhaald worden.
```

### walloon-worksite-signalling-decree-2020 p-696b5e99c71a70edc6f60d37 (cited by lk-ea8ca066-3053-45a4-9bfa-3e2eca677624, lk-f365a5da-4b2e-4a9b-85b5-7a8908a4c0ef)

```text
Art. 6. § 1. Het omleidingsbord wordt aan het begin van de omleidingsweg geplaatst, evenals langs de hele omleiding bij richtingsveranderingen, op alle belangrijke of dubbelzinnige kruispunten en minstens om de 5 km.
Er moeten omleidingsborden worden aangebracht tot de terugkeer naar de normale weg of op een punt waar de bestaande borden de bestemmingen aangeven die op de tijdelijke borden zijn aangegeven. In dit geval is het raadzaam om een signaal te plaatsen dat het einde van de omleiding aangeeft.
§ 2. Afhankelijk van de locatie en configuratie van de werken kan het nodig zijn om het voetgangers- en eventueel fietsverkeer te begeleiden of zelfs lokaal om te leiden.
De reorganisatie van het voetgangers- en fietsverkeer moet zorgvuldig worden voorbereid:
1° om het gebruikscomfort te garanderen;
2° om de lengte van het omleidingstraject tot een minimum te beperken;
3° om het aan te passen aan gehandicapten of slechtzienden;
4° om de weg veilig te maken voor verkeer en beweging op de werken.
```

### walloon-worksite-signalling-decree-2020 p-2166faa657dace2dcccd87a7 (context by lk-ea8ca066-3053-45a4-9bfa-3e2eca677624, lk-f365a5da-4b2e-4a9b-85b5-7a8908a4c0ef)

```text
Art. 7. Op de autosnelwegen is de breedte van de door de markering aangegeven rijstroken minimaal 3,25 m voor de rechterrijstrook en minimaal 2,50 m voor de overige rijstroken. De rijbaanversmallingen naar één rijstrook hebben een minimale breedte van 3,25m.
Buiten de autosnelweg is de breedte van de door de markering aangegeven rijstroken minimaal 2,75 m.
De rijbaanmarkeringen zijn opgenomen in de rijbaanbreedtes. Randmarkeringen zijn niet inbegrepen in de rijbaanbreedte.
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-50bf46de0b08edf3b68131b9 (context by lk-ea8ca066-3053-45a4-9bfa-3e2eca677624, lk-ec2e2347-0900-4352-9409-65bd97c21663, lk-f365a5da-4b2e-4a9b-85b5-7a8908a4c0ef, lk-f6695dc2-9d12-462f-81bc-fa93f0fcacd8, lk-f9bbf3c5-dde9-487a-99ee-8a45746c831a, lk-fa4c9d7f-7eb7-4b5d-b7dc-4ef9e22e5967)

```text
Art. 9. [1 Le placement des signaux routiers qui imposent une obligation ou qui marquent une interdiction incombe à l'autorité qui a pris la mesure. Toute autre signalisation incombe à l'autorité qui a la gestion de la voirie.
Par dérogation à l'alinéa 1er, le placement des signaux routiers formalisant les règlements complémentaires arrêtés en vertu de l'article 2, 2° et 3°, et de l'article 5, alinéa 3, incombe à l'autorité qui a la gestion de la voirie.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VI. [1 - La signalisation des obstacles et des chantiers]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-c5c5255fe54fb54356153af5 (cited by lk-ea8ca066-3053-45a4-9bfa-3e2eca677624, lk-ec2e2347-0900-4352-9409-65bd97c21663, lk-f365a5da-4b2e-4a9b-85b5-7a8908a4c0ef, lk-f6695dc2-9d12-462f-81bc-fa93f0fcacd8, lk-f9bbf3c5-dde9-487a-99ee-8a45746c831a, lk-fa4c9d7f-7eb7-4b5d-b7dc-4ef9e22e5967)

```text
Art. 10. [1 § 1er. La signalisation des obstacles à la circulation incombe à celui qui crée l'obstacle.
La personne visée à l'alinéa 1er enlève la signalisation routière dès que l'obstacle est évacué.
En cas de carence de la personne visée à l'alinéa 1er ou si l'obstacle n'est pas dû au fait d'un tiers, l'autorité qui a la gestion de la voirie assume cette obligation.
§ 2. La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux.
S'il est fait usage de signaux lumineux de circulation, de signaux relatifs à la priorité, de signaux d'interdiction, de signaux d'obligation, de signaux relatifs à l'arrêt et au stationnement, de marques longitudinales provisoires indiquant les bandes de circulation ou de marques transversales, cette signalisation peut être placée uniquement moyennant autorisation donnée :
1° par le Gouvernement, lorsqu'il s'agit d'une autoroute;
2° par le bourgmestre, lorsqu'il s'agit d'une autre voirie publique, sauf dérogations prévues par le Gouvernement et selon les modalités qu'il détermine.
L'autorisation visée à l'alinéa 1er détermine dans chaque cas, la signalisation routière à utiliser.
Celui qui exécute les travaux enlève la signalisation routière dès que ceux-ci sont terminés.
§ 3. En cas d'urgence, les gestionnaires de voirie, les services de police et d'intervention peuvent, sans attendre l'autorisation visée au paragraphe 2, alinéa 2, placer des signaux destinés à interdire ou régler temporairement la circulation.
Ces signaux et dispositifs sont enlevés dès que la situation est redevenue normale.
§ 4. Le Gouvernement peut arrêter des règles générales en vue de déterminer la signalisation routière à utiliser pour les chantiers courants et les interventions d'urgence.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VII. [1 - La prise en charge des frais liés à la signalisation routière]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-6503517099f8168cf958f953 (context by lk-ea8ca066-3053-45a4-9bfa-3e2eca677624, lk-ec2e2347-0900-4352-9409-65bd97c21663, lk-f365a5da-4b2e-4a9b-85b5-7a8908a4c0ef, lk-f6695dc2-9d12-462f-81bc-fa93f0fcacd8, lk-f9bbf3c5-dde9-487a-99ee-8a45746c831a, lk-fa4c9d7f-7eb7-4b5d-b7dc-4ef9e22e5967)

```text
Art. 11. [1 Les frais liés au placement, à l'entretien et au renouvellement de la signalisation routière sont à charge de l'autorité qui l'a placée.
Par dérogation à l'alinéa 1er, les frais :
1° résultant du placement des dispositifs de commande à distance des signaux lumineux de circulation par les véhicules des transports en commun incombent au Gouvernement, les charges résultant de l'entretien et du renouvellement de ces dispositifs incombent à la société de transports en commun désignée par le Gouvernement;
2° de la signalisation des obstacles, placée par l'autorité qui a la gestion de la voirie en cas de carence de celui qui crée l'obstacle, incombent à ce dernier.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VIII. [1 - La circulation dans les ports]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (cited by lk-ea8ca066-3053-45a4-9bfa-3e2eca677624, lk-ec2e2347-0900-4352-9409-65bd97c21663, lk-f365a5da-4b2e-4a9b-85b5-7a8908a4c0ef, lk-f6695dc2-9d12-462f-81bc-fa93f0fcacd8, lk-f9bbf3c5-dde9-487a-99ee-8a45746c831a, lk-fa4c9d7f-7eb7-4b5d-b7dc-4ef9e22e5967)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-ea8ca066-3053-45a4-9bfa-3e2eca677624, lk-ec2e2347-0900-4352-9409-65bd97c21663, lk-f365a5da-4b2e-4a9b-85b5-7a8908a4c0ef, lk-f6695dc2-9d12-462f-81bc-fa93f0fcacd8, lk-f9bbf3c5-dde9-487a-99ee-8a45746c831a, lk-fa4c9d7f-7eb7-4b5d-b7dc-4ef9e22e5967)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-ea8ca066-3053-45a4-9bfa-3e2eca677624, lk-ec2e2347-0900-4352-9409-65bd97c21663, lk-f365a5da-4b2e-4a9b-85b5-7a8908a4c0ef, lk-f6695dc2-9d12-462f-81bc-fa93f0fcacd8, lk-f9bbf3c5-dde9-487a-99ee-8a45746c831a, lk-fa4c9d7f-7eb7-4b5d-b7dc-4ef9e22e5967)

```text
Art. 74. De Minister bevoegd voor Verkeersveiligheid is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. De verkeersborden
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13101)
IL. Vermelding van de lengte van de werken
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
IS. Aanduiding uitrit
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
F79c et F79d : korte invoeging
Art. N2. Bijlage 2. De bakens en kegels
Bij de types Ia.2, Ib.2 en IIc (bakens) voldoet de retroreflectie van de afwisselend rode en witte strepen aan klasse RA2 van de norm NBN EN 12899-1 of gelijkwaardig.
Voor type IId (kegels) voldoet de retroreflectie van de afwisselend rode en witte strepen aan de klasse R2A van de norm NBN EN 13422 of gelijkwaardig.
Afmetingen zijn in millimeters.
TYPE I. Bakens voor de signalisatie vóór het werk
Type Ia.2. Rechts van de bestuurder Type Ib.2. Links van de bestuurder
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
TYPE II. Bakens voor zijdelingse signalisatie
Type IIc Type IId. Kegels
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13103)
TYPE III. Bakens of vasthoudinrichting voor fysieke afscheiding.
```

### walloon-worksite-signalling-decree-2020 p-c696257c0b650bf5f79dc836 (context by lk-ec2e2347-0900-4352-9409-65bd97c21663)

```text
Art. 71.De containers en de verkeersbelemmeringen die worden geplaatst op de openbare weg moeten op de voor- en achterkanten voorzien zijn van afwisselende rode en witte strepen van ten minste 0,10 m breed die met de verticale as [1 ...]1 een hoek van ongeveer 45° vormen.
Indien de container of de verkeersbelemmering niet toelaat een oppervlakte van ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde afwisselende strepen, met een hoogte van ten minste 0,50 m en een breedte die ongeveer gelijk is aan die van de container, aan de zogenaamde container of verkeersbelemmering vastgemaakt.
De retroreflectie van die strepen moet tenminste voldoen aan de klasse RA1 van de norm NBN EN 12899-1 of gelijkwaardig.
Een verkeersbord D1 met een diameter van ten minste 0,70 m, waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, wordt aangebracht aan de kant waar het verkeer toegelaten is. Boven dit verkeersbord D1 wordt een lamp geplaatst.
De container wordt zodanig geplaatst dat het verkeer slechts aan één zijde mogelijk is.
```

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (cited by lk-ec2e2347-0900-4352-9409-65bd97c21663, lk-f6695dc2-9d12-462f-81bc-fa93f0fcacd8)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```

### walloon-worksite-signalling-decree-2020 p-727e576ff0dd8a504f559e76 (context by lk-f9bbf3c5-dde9-487a-99ee-8a45746c831a)

```text
Art. 13. De signalisatie vóór de het werk wordt slechts aangebracht op de openbare weg waar het werk uitgevoerd wordt.
Wanneer de plaatsgesteldheid het rechtvaardigt, mag zij eveneens op andere openbare wegen aangebracht worden.
```

### walloon-worksite-signalling-decree-2020 p-a0a1e0d209b0e48c2e905a1e (cited by lk-f9bbf3c5-dde9-487a-99ee-8a45746c831a)

```text
Art. 14. Mobiele inrichtingen bestemd om botsingen te absorberen, al dan niet op een voertuig bevestigd, mogen gebruikt worden. Op autosnelwegen en openbare wegen waar de maximaal toegestane snelheid 90 km/u of meer bedraagt, moeten deze mobiele schokdempers voldoen aan de "Speed Class 100" (Snelheidsklasse 100) volgens de specificatie CEN/TS 16786 (tabel 5) of gelijkwaardig.
Dit voertuig mag geen bouwmateriaal of voorwerpen bevatten die bij een botsing kunnen worden weggeslingerd.
```

### walloon-worksite-signalling-decree-2020 p-f94ad33ae0bd7db4e667186b (context by lk-f9bbf3c5-dde9-487a-99ee-8a45746c831a)

```text
Art. 15.Wanneer verkeersregelingslichten op de rijweg worden geplaatst om voor afwisselend verkeer te zorgen, moeten deze lichten zijn voorzien van een inrichting waarmee de gebruikers de resterende duur van [1 de huidige "stopfase"]1 kunnen kennen.
----------
(1)<BWG 2024-06-06/35, art. 7, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-9ec2059d1a2ef087414d1a2c (context by lk-fa4c9d7f-7eb7-4b5d-b7dc-4ef9e22e5967)

```text
Art. 2.§ 1. Ter verzekering van de veiligheid van het verkeer mag de machtiging, voorzien in artikel 10, § 2, tweede lid, van het decreet van 19 [1 december]1 2007, naast de door dit besluit opgelegde maatregelen, aanvullende verkeerstekens voorzien.
In de toelating kan worden bepaald dat de snelheidslimiet wordt aangepast aan de tijd, de positie en de activiteits- en rusttijden op de werken. In de toelating kan worden bepaald dat het signaleren op een geprogrammeerde of voorspelbare wijze wordt aangepast aan de voortgang van de werken.
De toelating moet op elk verzoek van de bevoegde overheid vertoond worden.
§ 2. De bepalingen betreffende de afmetingen en de plaatsing van de verkeerstekens en van de onderborden, voorzien in het ministerieel besluit van 11 oktober 1976, waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald, zijn van toepassing.
----------
(1)<BWG 2024-06-06/35, art. 3, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-56b8fb716d110f804377e155 (cited by lk-fa4c9d7f-7eb7-4b5d-b7dc-4ef9e22e5967)

```text
Art. 3.§ 1. Het werk mag slechts beginnen wanneer de signalisatie aangebracht is.
§ 2. Deze verkeerstekens worden, overeenkomstig de bepalingen van artikel 10, § 2, vierde lid, van het decreet van 19 december 2007, verwijderd zodra de werken beëindigd zijn. Dit geldt eveneens voor het signalisatiemateriaal en voor de borden waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
§ 3. Buiten de werkuren, ondermeer 's avonds evenals gedurende de weekends en telkens als het werk voor een bepaalde tijd onderbroken wordt, worden de verkeersborden die er alsdan niet meer nodig zijn, afdoende bedekt over het gehele oppervlak of weggenomen.
De verkeerstekens worden ook aangepast aan de evolutie van het werk en de voorschriften van de toelating voorzien in artikel 10, § 2, lid 2, van het decreet van 19 [1 december]1 2007.
----------
(1)<BWG 2024-06-06/35, art. 4, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-0b5add49cf7bc46a71e797bd (context by lk-fa4c9d7f-7eb7-4b5d-b7dc-4ef9e22e5967)

```text
Art. 4. De signalisatie van de werken moet aangebracht worden met de meeste zorg en moet tijdens de volledige duur van de werken zuiver en instandgehouden worden zodanig dat zij voor de weggebruikers identificeerbaar en leesbaar blijft.
De verkeerstekens kunnen niet worden afgebroken of beschadigd.
Een dagelijkse controle van de toestand en de plaatsing van de signalisatie wordt uitgevoerd, alsook na elke meteorologische episode die de signalisatie kan verstoren of beschadigen (storm, onweersbuien, sneeuw, ...).
```

