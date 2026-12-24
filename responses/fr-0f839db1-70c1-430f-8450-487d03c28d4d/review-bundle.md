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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 }
]
```

## lk-00e863d8-137c-470a-b65b-c4bbd76399ce

- inputSha256: `06b6940a24e54fc2cd0e26660d758738e6544e4040c1cc92b22bb99860d058db`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-447b7af81a86b2a8b60d5abe (context), flemish-energy-decree-2009/p-3de825b086e947dd67c7336a (cited), flemish-energy-decree-2009/p-73366566bce9764024d6cd44 (context), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (cited), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00e863d8-137c-470a-b65b-c4bbd76399ce","kind":"obligation","title":"Flemish Energy Decree art. 11.2.1, § 2: a valid energy performance certificate is displayed in a prominent place clearly visible to the public in buildings with a usable floor area greater than 250 m² (from 1 January 2015) that house public services and institutions providing public services to a large number of persons, and from 1 January 2013 in non-residential buildings with a total usable floor area of more than 500 m² frequently visited by the public; the decree names no duty-holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"§ 2. In gebouwen met een bruikbare vloeroppervlakte groter dan 1 000 m2 en waarin overheidsdiensten en instellingen gevestigd zijn die aan een groot aantal personen overheidsdiensten verstrekken, en die derhalve vaak door het publiek bezocht worden, wordt een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"Vanaf 1 januari 2013 wordt de oppervlaktegrens, vermeld in het eerste lid, verlaagd tot 500 m2 en vanaf 1 januari 2015 tot 250 m2."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"Met ingang van 1 januari 2013 wordt in niet-residentiële gebouwen met een totale bruikbare vloeroppervlakte van meer dan 500 m2, die frequent door het publiek worden bezocht, een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt de nadere regels om de bruikbare vloeroppervlakte te bepalen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan bepalen welke delen van het energieprestatiecertificaat aangebracht worden op een opvallende plaats die duidelijk zichtbaar is voor het publiek."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft."}],"actor":{"text":"Not named: art. 11.2.1, § 2 is worded in the passive ('wordt ... aangebracht') and names no duty-holder. It concerns buildings housing public services and institutions that provide public services to a large number of persons and are therefore often visited by the public, and non-residential buildings frequently visited by the public. The implementing Energy Decision, art. 9.2.10/2, puts the display duty on the user of a public building of at least 250 m² (stated in lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75).","evidenceIds":["e1","e3","e6"]},"action":{"text":"A valid energy performance certificate is displayed in a prominent place clearly visible to the public, in buildings housing public services with a usable floor area greater than 250 m² (from 1 January 2015) and in non-residential buildings with a total usable floor area of more than 500 m² frequently visited by the public (from 1 January 2013).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The Flemish Government sets the detailed rules for determining the usable floor area.","evidenceIds":["e4"]},{"text":"The Flemish Government may determine which parts of the certificate are displayed; the Energy Decision, art. 9.2.10/2 requires the front page of a valid non-residential certificate.","evidenceIds":["e5","e6"]}],"timing":[{"text":"For buildings housing public services the floor-area limit (originally greater than 1,000 m²) was lowered to 500 m² from 1 January 2013 and to 250 m² from 1 January 2015; the non-residential limb applies from 1 January 2013.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Buildings housing public services: usable floor area greater than ('groter dan') 250 m² from 1 January 2015.","evidenceIds":["e1","e2"]},{"text":"Non-residential buildings frequently visited by the public: total usable floor area of more than ('meer dan') 500 m².","evidenceIds":["e3"]}],"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Art. 11.2.1 is read in the archived Codex version 1540860 (from 21 March 2026, no end date); the archived Codex JSON lists no other version of this article. Art. 11.2/2.1 is a separate article and does not change art. 11.2.1.","The decree's public-service limit is 'groter dan' 250 m² (strictly greater), while the implementing Energy Decision, art. 9.2.10/2 applies to public buildings with a usable floor area of 'minstens' 250 m² (at least); a public building of exactly 250 m² is covered by the Energy Decision. The user's display duty, the alternative of a valid certificate from construction covering the whole building or unit, and the owner's or right holder's duty to give the user a copy are stated in lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75 and lk-f38892ba-f78b-4ede-9c7c-35de470f567c and are not repeated here. Art. 9.2.10/2 as read regulates public buildings only; whether another implementing provision covers the decree's non-residential limb (more than 500 m²) was not checked.","Check actual usable floor area, public-visit and institutional conditions, certificate type and implementing rules on visible portions. Do not apply to every office or construction site.","LR5 improvement 2026-12-24: the decree's passive wording is stated (no duty-holder), the two area tests are given as worded ('groter dan' 250 m², 'meer dan' 500 m²) and separated from the implementing rule's 'at least 250 m²', the implementing records are referenced, and the stale commencement note on art. 11.2/2.1 was replaced.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7

- inputSha256: `599a3c940c14b50878c67dc90012f89cae512327edaf0e901a4cae511676dcb4`
- dependencyDigests: `{"lk-ea2865be-9437-4fe8-b504-38ba451e1e72": "16322c7f79fcdcdb754114d7660be1b5b3f2812080ceec1bc482dc8067640476"}`
- passages: brussels-air-climate-energy-code-2013/p-03601477bc93960a44b94021 (context), brussels-air-climate-energy-code-2013/p-aa014181145c5c13d5b24e6c (cited), brussels-air-climate-energy-code-2013/p-21b3c583b5ba9447fd37390f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7","kind":"obligation","title":"COBRACE art. 2.2.17, §§ 1 and 2: the accessible parts of heating systems (such as heat generators, control systems and circulation pumps) and of air-conditioning systems (such as cooling installations, control systems and circulation pumps) are checked by an EPB controller at installation, at modification and at regular intervals; the checks cover compliance with the requirements set for those systems under art. 2.2.15, and the government sets the frequency, content and implementing conditions","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"De toegankelijke delen van de verwarmingssystemen zoals de [2 warmtegenerator(en)]2, het (de) controlesyste(e)-m(en) en de circulatiepomp(en) worden bij de installatie, wijziging en met regelmatige tussenpozen gecontroleerd door een [4 EPB-controleur]4."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"Deze controles omvatten de controle van de inachtneming van de eisen die voor de verwarmingssystemen zijn vastgesteld krachtens artikel 2.2.15."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"De toegankelijke delen van de klimaatregelingssystemen zoals de koelinstallaties, de controlesystemen, de circulatiepompen worden bij de installatie, wijziging en op regelmatige tijdstippen door een EPB-controleur gecontroleerd]3."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"Deze controles omvatten de controle van de inachtneming van de eisen die voor de klimaatregelingssystemen zijn vastgesteld krachtens artikel 2.2.15."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"De Regering stelt de regelmaat en de inhoud van de controle vast in functie van het type technische installatie, haar afmetingen en rekening gehouden met de kosten van de controle en de waarde van de energiebesparingen die worden geacht te kunnen voortvloeien uit de controle."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"§ 4. De Regering stelt de uitvoeringsvoorwaarden van de bovenstaande paragrafen vast en kan ook de controle van andere technische installaties opleggen."}],"actor":{"text":"Not named: the article is passive ('worden ... gecontroleerd door een EPB-controleur'); who must have the check carried out is left to the government's implementing conditions (§ 4), which were not read.","evidenceIds":["e1","e6"]},"action":{"text":"The accessible parts of heating and air-conditioning systems are checked by an EPB controller at installation, at modification and at regular intervals; the checks cover compliance with the requirements set under art. 2.2.15.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Checks at installation, at modification and at regular intervals; the government sets the frequency and content according to the type and size of installation, the cost of the check and the expected energy savings.","evidenceIds":["e1","e3","e5"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.17, §§ 1, 2 and 4. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Where relevant the heating check also evaluates the efficiency and sizing of the heat generators, and the air-conditioning check the energy performance and sizing of the cold production (art. 2.2.17, §§ 1 and 2, third paragraphs); § 4 lets the government impose checks of other technical installations and lighten or reduce them where a building automation and control system is installed; § 5 lets it impose maintenance. These parts are not stated as separate records here.","The concrete requirements and check intervals are in the government decree on heating and air-conditioning systems (not read). The controller's reporting duty is in lk-65edacfb-8bf4-4b23-800d-d01249387ce6; the fine for a breach shown by the check document is in art. 2.6.2 (lk-8cd56516-3aef-4a13-a258-a199c6866487).","A heating installer's job in Flie could carry a field for the EPB controller's acceptance report reference; Flie must not state that a check was not required.","LR5 improvement 2026-12-24: split from lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1; this record holds the art. 2.2.17, §§ 1-2 checks of heating and air-conditioning systems.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1","evidenceIds":["e1","e3"],"note":"Art. 2.2.17, §§ 1-2: checks by an EPB controller."},{"type":"DEPENDS_ON","target":"lk-ea2865be-9437-4fe8-b504-38ba451e1e72","evidenceIds":["e2","e4"],"note":"The checks cover compliance with the requirements set under art. 2.2.15."}]}
```

## lk-1f398836-7ee1-4dd4-bfa2-d119a58e91fd

- inputSha256: `ac6a3296e9716cf38f510c8f89c7ec97d8c9fbaddc907466cdf0bf45ad99ced2`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-483b83aea2c3bb683c206722 (context), brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (cited), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f398836-7ee1-4dd4-bfa2-d119a58e91fd","kind":"definition","title":"COBRACE art. 2.1.1, 9° (current version): the 'EPB-aangifte' (EPB declaration) is the document that describes the measures carried out on site with a view to meeting the EPB requirements and that determines by calculation whether or not those requirements are met","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-3f1e6a806880c00e6b194740","quote":"\" EPB-aangifte \" : het document dat de [3 op werf uitgevoerde maatregelen, met het oog op de naleving van de EPB-eisen beschrijft,]3 en dat door berekening bepaalt of die eisen [3 al dan niet]3 nageleefd zijn;"}],"actor":{"text":"Not named in the definition; it defines a document used in the EPB procedure for building and renovation works in Brussels.","evidenceIds":["e1"]},"action":{"text":"The EPB declaration is the document that describes the measures carried out on site to meet the EPB requirements and determines by calculation whether or not those requirements are met.","evidenceIds":["e1"]},"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 9° (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Justel prints a second version of art. 2.1.1 headed 'TOEKOMSTIG RECHT' (future law) whose changes enter into force on a date not yet set ('Inwerkingtreding : onbepaald', ORD 2024-03-07/16, art. 9, §§ 12-13); the proposition separates what the current version says from that future text.","The 'TOEKOMSTIG RECHT' version has the same wording for point 9° (passage p-f72e9d8bb406563a4a98dd5e); who draws up and files the declaration is set in other articles, not read for this record.","LR5 improvement 2026-12-24: split from lk-71b090da-6c31-4634-9fd3-2021da923625, which joined five definitions of art. 2.1.1; this record holds point 9° only (EPB-aangifte).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-71b090da-6c31-4634-9fd3-2021da923625","evidenceIds":["e1"],"note":"Point 9° (EPB declaration)."}]}
```

## lk-2c00d6fb-6e75-4476-8a5c-c31bcf89f12b

- inputSha256: `38b4e669306382a80d6938b4ebd4fda3c5bcf73a417b1e69762ef602de3a3f6a`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-483b83aea2c3bb683c206722 (context), brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (cited), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (context), brussels-air-climate-energy-code-2013/p-d0c231e97ab1819000d6f76a (context), brussels-air-climate-energy-code-2013/p-f72e9d8bb406563a4a98dd5e (cited), brussels-air-climate-energy-code-2013/p-0b8eb5a8282093dd262f3c14 (context), brussels-air-climate-energy-code-2013/p-b5e5c8a46e7f8ed1c05f1bf8 (cited), brussels-air-climate-energy-code-2013/p-d0985d6a6d45769ab225a70a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2c00d6fb-6e75-4476-8a5c-c31bcf89f12b","kind":"definition","title":"COBRACE art. 2.1.1, 15° (current version): the 'EPB-adviseur' (EPB adviser) is the natural or legal person approved to draw up the EPB proposal, the notice of start of works and the EPB declaration; in the future version (date of entry into force not set) point 15° defines instead the 'EPB-deskundige' (EPB expert), approved to draw up, as the case may be, the EPB proposal, the start notice, the EPB declaration, the summary report, the EPB certificate or the public-building EPB certificate, the government specifying the conditions of its field of action","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-3f1e6a806880c00e6b194740","quote":"\" EPB-adviseur \" : natuurlijke of rechtspersoon erkend om het EPB-voorstel, de kennisgeving van het begin van de werkzaamheden en de EPB-aangifte op te maken;"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-f72e9d8bb406563a4a98dd5e","quote":"[8 \"EPB-deskundige\": natuurlijke of rechtspersoon erkend om, naargelang het geval, het EPB-voorstel, de kennisgeving van het begin van de werkzaamheden, de EPB-aangifte, het samenvattend rapport, het EPB-certificaat of het EPB-certificaat openbaar gebouw op te stellen; waarbij de Regering de voorwaarden van zijn actieterrein preciseert]8"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b5e5c8a46e7f8ed1c05f1bf8","quote":"(8)<ORD 2024-03-07/16, art. 9,§12-§13, 017; Inwerkingtreding : onbepaald >"}],"actor":{"text":"The EPB adviser: a natural or legal person approved to draw up the EPB proposal, the notice of start of works and the EPB declaration.","evidenceIds":["e1"]},"action":{"text":"Defines the EPB adviser as the approved person who draws up the EPB proposal, the start notice and the EPB declaration.","evidenceIds":["e1"]},"timing":[{"text":"Future version ('TOEKOMSTIG RECHT', entry into force not set): point 15° defines an 'EPB-deskundige' who draws up, as the case may be, the EPB proposal, start notice, EPB declaration, summary report, EPB certificate or public-building EPB certificate, with the government specifying the conditions of its field of action.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 15° (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Justel prints a second version of art. 2.1.1 headed 'TOEKOMSTIG RECHT' (future law) whose changes enter into force on a date not yet set ('Inwerkingtreding : onbepaald', ORD 2024-03-07/16, art. 9, §§ 12-13); the proposition separates what the current version says from that future text.","Art. 2.6.5, 4°, 12°, 15° and 16°, as numbered by the ordinance of 7 March 2024 (in force 1 April 2024), already use 'EPB-deskundige' while the current art. 2.1.1, 15° still defines 'EPB-adviseur'; how the two terms relate before the future version enters into force was not resolved from this copy.","LR5 improvement 2026-12-24: split from lk-71b090da-6c31-4634-9fd3-2021da923625, which joined five definitions of art. 2.1.1; this record holds point 15° only (EPB-adviseur; future 'EPB-deskundige').","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-71b090da-6c31-4634-9fd3-2021da923625","evidenceIds":["e1"],"note":"Point 15° (EPB adviser; future EPB expert)."}]}
```

## lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd

- inputSha256: `1d85df4cf903674ffb41aca0cbf95d7d707b1e8307a8c12181060cdaf5c80221`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-8d0cf4dedf8512d0ccad99de (context), brussels-air-climate-energy-code-2013/p-0634cd19e3681d8de4af853d (cited), brussels-air-climate-energy-code-2013/p-7fc381cf4484761ac2c48e5c (cited), brussels-air-climate-energy-code-2013/p-7761f05bd798495dcfdd783f (context), brussels-air-climate-energy-code-2013-fr/p-b192a2a9c7e444162026b30e (context), brussels-air-climate-energy-code-2013-fr/p-6a370b099e886d2d8ab944de (cited), brussels-air-climate-energy-code-2013-fr/p-e46ffb8d0e3f72dac5d04d01 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd","kind":"prohibition","title":"COBRACE art. 2.2.28 § 1: every liquid-fuel boiler placed after 1 June 2025 (French text 'placée après le 1er juin 2025'; the Dutch word before the date is garbled in the saved copy) must run exclusively on a renewable liquid fuel (made exclusively from biomass and meeting sustainability criteria) and have a thermal efficiency and particle emissions equivalent to gas condensing boilers; the government sets derogation criteria where compliance is technically, economically or functionally not feasible and the examination procedure, requests go to Brussels Environment, and the government organises an appeal to the Environment College along the elements the article lists (among them a registered letter within thirty working days)","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"Elke verwarmingsketel aangedreven met vloeibare brandstof die nss 1 juni 2025 wordt ge"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"hij wordt uitsluitend aangedreven door een hernieuwbare vloeibare brandstof; en"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"zijn thermisch rendement en zijn deeltjesuitstoot zijn gelijkwaardig aan die van gascondensatieketels."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"een vloeibare brandstof voor verwarming die uitsluitend gemaakt is op basis van biomassa en die voldoet aan de duurzaamheidscriteria"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De Regering bepaalt de afwijkingscriteria, wanneer de naleving van de in de voorgaande paragrafen genoemde voorwaarden technisch, economisch of functioneel niet haalbaar is]2."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De verzoeken tot afwijking worden bij Leefmilieu Brussel ingediend."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"het beroep dient binnen dertig werkdagen na de ontvangst van de kennisgeving van de beslissing of na het verstrijken van de termijn om een uitspraak te doen aan het Milieucollege te worden gericht per aangetekend schrijven ;"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-7fc381cf4484761ac2c48e5c","quote":"(2)<ORD 2024-03-07/16, art. 45, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-6a370b099e886d2d8ab944de","quote":"Toute chaudière alimentée par un combustible liquide, placée après le 1er juin 2025, répond aux conditions suivantes:"},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De Regering [2 ...]2 bepaalt de onderzoeksprocedure voor de verzoeken tot afwijking."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De Regering organiseert de wijze waarop beroep kan worden ingesteld tegen de afwezigheid van een beslissing binnen de voorziene termijn of tegen de beslissing van Leefmilieu Brussel tot weigering van de afwijking, rekening houdend met de volgende elementen :"}],"actor":{"text":"Installers and owners placing liquid-fuel (oil) boilers in Brussels; art. 2.2.28 § 1 is framed on the boiler and does not name who must comply.","evidenceIds":["e1","e9"]},"action":{"text":"Install only liquid-fuel boilers that run exclusively on renewable liquid fuel and match gas condensing boilers in efficiency and particle emissions.","evidenceIds":["e1","e2","e3","e9"]},"conditions":[{"text":"Renewable liquid fuel: heating fuel made exclusively from biomass meeting the sustainability criteria.","evidenceIds":["e4"]}],"exceptions":[{"text":"Derogation where compliance with the conditions is technically, economically or functionally not feasible: the government sets the derogation criteria and the examination procedure, and requests are filed with Brussels Environment; the implementing government decree was not read.","evidenceIds":["e5","e6","e10"]}],"timing":[{"text":"Boilers placed after 1 June 2025: the equally authentic French text reads 'placée après le 1er juin 2025'; the Dutch copy reads 'nss 1 juni 2025', a garbled word, and cannot settle the boundary by itself.","evidenceIds":["e1","e9"]},{"text":"Appeal: the government organises the appeal against a refusal of a derogation by Brussels Environment or against the absence of a decision in time, taking into account the elements the article lists, among them an appeal to the Environment College by registered letter within thirty working days; the implementing decree was not read.","evidenceIds":["e7","e11"]},{"text":"Wording from the ordinance of 7 March 2024 (in force 1 April 2024).","evidenceIds":["e8"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.28 §§ 1 and 2. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the equally authentic French text (brussels-air-climate-energy-code-2013-fr, updated to the same date) was compared for the date in § 1.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","The footnotes for art. 2.2.28 are in the next passage p-7fc381cf4484761ac2c48e5c (context).","Fines for breaches are in art. 2.6.2/1 (lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8; art. 2.6.2/1 applies to installations not classified under the environmental permit ordinance). Flie must not block a quote for an oil boiler; it may show the rule with its source as information.","LR5 improvement 2026-12-24: the date boundary now follows the French text ('after 1 June 2025', not 'from'); the stale U+FFFD extraction note was replaced; the derogation and appeal are stated as rules the government organises along the listed elements.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2

- inputSha256: `cdc4cab4c2950834d1e9d4da21e328204dae818ee9652da983975ed7bc4329a4`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-483b83aea2c3bb683c206722 (context), brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (cited), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (context), brussels-air-climate-energy-code-2013/p-0a18e3c4040fc7d363f5d4ae (cited), brussels-air-climate-energy-code-2013/p-d0c231e97ab1819000d6f76a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2","kind":"definition","title":"COBRACE art. 2.1.1, 18° (current version): the 'EPB-controleur' (EPB controller) is an approved natural or legal person charged with checking technical installations","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-3f1e6a806880c00e6b194740","quote":"EPB-controleur]8\" : erkende natuurlijke persoon, [3 ...]3 [7 of rechtspersoon]7 belast met de controle van technische installaties;"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0a18e3c4040fc7d363f5d4ae","quote":"(8)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"The EPB controller: an approved natural or legal person charged with checking technical installations.","evidenceIds":["e1"]},"action":{"text":"Defines the EPB controller as the approved person charged with checking technical installations.","evidenceIds":["e1"]},"timing":[{"text":"The term 'EPB-controleur' in point 18° carries marker 8 of the current version (ordinance of 7 March 2024, art. 10, 3°, in force 1 April 2024).","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 18° (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Justel prints a second version of art. 2.1.1 headed 'TOEKOMSTIG RECHT' (future law) whose changes enter into force on a date not yet set ('Inwerkingtreding : onbepaald', ORD 2024-03-07/16, art. 9, §§ 12-13); the proposition separates what the current version says from that future text.","The 'TOEKOMSTIG RECHT' version has the same wording for point 18° with marker 7 instead of 8 (passage p-f72e9d8bb406563a4a98dd5e). The checks the controller carries out are in art. 2.2.17 (lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7).","LR5 improvement 2026-12-24: split from lk-71b090da-6c31-4634-9fd3-2021da923625, which joined five definitions of art. 2.1.1; this record holds point 18° only (EPB-controleur).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-71b090da-6c31-4634-9fd3-2021da923625","evidenceIds":["e1"],"note":"Point 18° (EPB controller)."}]}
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

## lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8

- inputSha256: `ffe7981a618d316edf5cf3336ec51a0ef24a68a61f118f5b96ed1e1eac831077`
- dependencyDigests: `{"lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd": "1d85df4cf903674ffb41aca0cbf95d7d707b1e8307a8c12181060cdaf5c80221", "lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31": "d2661a29c071b360ff0549447e265d2d74056f78daf23d4045a48677b7993457"}`
- passages: brussels-air-climate-energy-code-2013/p-19bb691d03dad5d8c7a61eb0 (context), brussels-air-climate-energy-code-2013/p-91b2bbddf0c10c224debc303 (cited), brussels-air-climate-energy-code-2013/p-bc113754bdb05b02f928567a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8","kind":"financial","title":"COBRACE art. 2.6.2/1: for technical installations whose activities are not classified under art. 4 of the environmental permit ordinance of 5 June 1997, where the EPB declaration, the EPB certificate or the document drawn up after the art. 2.2.17 maintenance and check shows that the art. 2.2.28 obligations are not met, Brussels Environment imposes on the person who must comply with those obligations, up to five years after that finding, an administrative fine of 3,000 to 125,000 euro per boiler placed according to its power; the government may specify the amount by a fixed band according to the nominal power of the boiler; inserted with effect from 1 April 2024","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"wanneer uit de EPB-aangifte, uit het EPB-certificaat of het document opgemaakt na afloop van het onderhoud en de controle bedoeld in artikel 2.2.17, blijkt dat de in artikel 2.2.28 bedoelde verplichtingen niet zijn nageleefd"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"legt Leefmilieu Brussel de persoon die deze verplichtingen moet naleven, tot vijf jaar na deze vaststelling een administratieve boete op van 3.000 tot 125.000 euro per geplaatste ketel naargelang haar vermogen."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"De Regering kan het bedrag van de boete specificeren door een vaste bandbreedte vast te leggen naargelang het nominale vermogen van de geplaatste ketel.]1"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"(1)<Ingevoegd bij ORD 2024-03-07/16, art. 62, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"The person who must comply with the art. 2.2.28 obligations (the article does not say whether this is the owner, the user or the installer).","evidenceIds":["e3"]},"action":{"text":"Is fined by Brussels Environment when the EPB declaration, the EPB certificate or the art. 2.2.17 maintenance and check document shows that the art. 2.2.28 obligations are not met.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Only technical installations whose activities are not classified under art. 4 of the environmental permit ordinance of 5 June 1997.","evidenceIds":["e1"]}],"timing":[{"text":"Up to five years after the finding; article inserted by the ordinance of 7 March 2024, in force 1 April 2024.","evidenceIds":["e3","e5"]}],"quantities":[{"text":"3,000 to 125,000 euro per boiler placed, according to its power; the government may specify the amount by fixing a fixed band according to the nominal power of the boiler placed.","evidenceIds":["e3","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.6.2/1. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Who 'must comply' with art. 2.2.28 is not defined in this passage; whether an installer can be fined alongside the owner was not verified.","The art. 2.2.28 obligations are stated in lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd (§ 1, liquid-fuel boilers) and lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31 (§ 1/1, heating systems of new projects). Art. 2.6.4, § 4 (doubling for a repeat within three years) names arts. 2.6.1, 2.6.2 and 2.6.3 but not art. 2.6.2/1; whether it applies was not settled. Classified installations are covered by art. 2.6.5, 24° (criminal provision).","LR5 improvement 2026-12-24: split from lk-3d963930-5338-4934-a2a7-29c91344ad93 (art. 2.6.2/1 only); the art. 2.6.2 fine is lk-8cd56516-3aef-4a13-a258-a199c6866487. Added the government's power to specify the amount by a fixed band.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d963930-5338-4934-a2a7-29c91344ad93","evidenceIds":["e2","e3"],"note":"The art. 2.6.2/1 fine per boiler for breach of the art. 2.2.28 obligations."},{"type":"DEPENDS_ON","target":"lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd","evidenceIds":["e2"],"note":"The fine sanctions the art. 2.2.28 obligations, including the § 1 liquid-fuel boiler conditions."},{"type":"DEPENDS_ON","target":"lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31","evidenceIds":["e2"],"note":"The fine sanctions the art. 2.2.28 obligations, including the § 1/1 heating-system conditions."}]}
```

## lk-ea2865be-9437-4fe8-b504-38ba451e1e72

- inputSha256: `16322c7f79fcdcdb754114d7660be1b5b3f2812080ceec1bc482dc8067640476`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-031f6ebc06af6d04962d24bb (context), brussels-air-climate-energy-code-2013/p-831d838873db058fccb3e3ed (cited), brussels-air-climate-energy-code-2013/p-03601477bc93960a44b94021 (cited), brussels-air-climate-energy-code-2013/p-aa014181145c5c13d5b24e6c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea2865be-9437-4fe8-b504-38ba451e1e72","kind":"reference","title":"COBRACE art. 2.2.15 (with the art. 2.2.16 derogation): the government sets the EPB requirements that technical installations must meet at installation, use, replacement or modernisation, setting criteria that can lead to danger or nuisance to the environment and human health, and may require that, where technically and economically feasible, heating, air-conditioning and space ventilation systems are equipped with building automation and control systems from 31 December 2024; a full or partial derogation may be granted by Brussels Environment where compliance is technically, functionally or economically not feasible, on a request filed before the art. 2.2.17 check or within the time limit the government sets, with appeal to the Environment College","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"De Regering bepaalt de EPB-eisen waaraan de technische installaties moeten voldoen tijdens hun installatie, hun gebruik of hun vervanging of modernisering."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"[2 Wanneer ze EPB-eisen vastlegt, legt de Regering de criteria vast die kunnen leiden tot gevaren of hinder voor het milieu en de menselijke gezondheid. De Regering kan ook een onderscheid maken volgens het type, de ouderdom, de omvang van de uitrusting, de gebruikte energiedrager en kan rekening houden met de technische, economische en functionele haalbaarheid]2."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"[1 De Regering kan EPB-eisen vaststellen om ervoor te zorgen dat, voor zover dat technisch en economisch haalbaar is, [2 de verwarmingssystemen, de klimaatregelingsystemen en de ruimteventilatiesystemen, vanaf 31 december 2024]2 met systemen voor gebouwautomatisering en -controle zijn uitgerust.]1"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"(2)<ORD 2024-03-07/16, art. 41, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"Een volledige of gedeeltelijke afwijking van de EPB-eisen kan worden toegekend voor technische installaties wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"De verzoeken tot afwijking worden ingediend bij [2 Leefmilieu Brussel]2 vóór [1 ...]1 de controle bedoeld in artikel 2.2.17 [3 of uiterlijk binnen de door de Regering vastgelegde termijn vanaf de datum van de controle]3."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"De afwijkingen worden toegekend door [2 Leefmilieu Brussel]2. Ze kunnen het voorwerp uitmaken van beroep bij het Milieucollege. De modaliteiten van dat beroep worden bepaald door de Regering."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor de toekenning ervan."}],"actor":{"text":"The Brussels Government (enabling power); persons responsible for technical installations are bound only by the requirements it sets under it.","evidenceIds":["e1"]},"action":{"text":"The government sets the EPB requirements that technical installations must meet at installation, use, replacement or modernisation, including the criteria that can lead to danger or nuisance to the environment and human health; it may distinguish by type, age, size and energy carrier and take technical, economic and functional feasibility into account.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The government may set EPB requirements so that, where technically and economically feasible, heating, air-conditioning and space ventilation systems are equipped with building automation and control systems from 31 December 2024.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. 2.2.16: a full or partial derogation from the EPB requirements may be granted for technical installations where full or partial compliance is technically, functionally or economically not feasible. Requests go to Brussels Environment before the art. 2.2.17 check or at the latest within the time limit the government sets from the date of the check; Brussels Environment grants derogations, the government sets the examination procedure, criteria and thresholds, and an appeal lies to the Environment College on terms the government sets.","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"Wording of the second and third paragraphs as amended by the ordinance of 7 March 2024 (marker 2, in force 1 April 2024).","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.2.15 and 2.2.16. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Art. 2.2.15 imposes no duty on installers or users by itself; the concrete requirements are in the government's implementing decree on technical installations, which was not read. Art. 2.2.16, § 3 adds that a derogation does not release the applicant from the other obligations of the ordinance.","Fines and criminal penalties for breach of the requirements: art. 2.6.2 (lk-8cd56516-3aef-4a13-a258-a199c6866487, non-classified installations) and art. 2.6.5, 7°, 17° and 18°.","LR5 improvement 2026-12-24: split from lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1, which joined art. 2.2.15 with the art. 2.2.17 checks; this record holds the art. 2.2.15 government power, stated as a power, and adds the art. 2.2.16 derogation.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1","evidenceIds":["e1","e3"],"note":"Art. 2.2.15: the government's power to set EPB requirements for technical installations."}]}
```

## lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba

- inputSha256: `ab5cf402c6fe8c5e6ffe02bdd7cb18a00339599500456b422e23f1fe1aeaf4f5`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-483b83aea2c3bb683c206722 (context), brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (cited), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba","kind":"definition","title":"COBRACE art. 2.1.1, 10° (current version): the 'aangever' (declarant) is the natural or legal person who is bound to meet the EPB requirements and in whose name and for whose account the building works or the renovation are carried out","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-3f1e6a806880c00e6b194740","quote":"\" Aangever \" : natuurlijke of rechtspersoon die ertoe gehouden is de EPB-eisen na te leven en in wiens naam en voor wiens rekening de bouwwerkzaamheden of de renovatie worden uitgevoerd;"}],"actor":{"text":"The declarant: a natural or legal person bound to meet the EPB requirements, in whose name and for whose account the building works or the renovation are carried out.","evidenceIds":["e1"]},"action":{"text":"Defines who is the declarant for EPB purposes: the person bound to meet the EPB requirements in whose name and for whose account the works are carried out.","evidenceIds":["e1"]},"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 10° (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Justel prints a second version of art. 2.1.1 headed 'TOEKOMSTIG RECHT' (future law) whose changes enter into force on a date not yet set ('Inwerkingtreding : onbepaald', ORD 2024-03-07/16, art. 9, §§ 12-13); the proposition separates what the current version says from that future text.","The 'TOEKOMSTIG RECHT' version has the same wording for point 10° (passage p-f72e9d8bb406563a4a98dd5e).","The contractor carrying out the works is not the declarant unless the works are done in its own name and for its own account.","LR5 improvement 2026-12-24: split from lk-71b090da-6c31-4634-9fd3-2021da923625, which joined five definitions of art. 2.1.1; this record holds point 10° only (Aangever).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-71b090da-6c31-4634-9fd3-2021da923625","evidenceIds":["e1"],"note":"Point 10° (declarant)."}]}
```

## lk-fba24987-40dd-4704-821e-1d59767fcfcb

- inputSha256: `c170a920a9db115aae7d084b42e63dbf04203242e249845b802b57e336718426`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (context), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (cited), brussels-air-climate-energy-code-2013/p-0a18e3c4040fc7d363f5d4ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fba24987-40dd-4704-821e-1d59767fcfcb","kind":"definition","title":"COBRACE art. 2.1.1, 39° (current version): the 'installateur HE' is the natural or legal person charged with placing systems for the use of energy produced from renewable energy sources, such as biomass boilers and stoves, photovoltaic or solar thermal systems, shallow geothermal systems, wind turbines or heat pumps","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9ee1ef4f2da877d54fb5c987","quote":"\" Installateur HE \" : [2 natuurlijke of rechtspersoon]2 belast met het plaatsen van systemen voor het gebruik van energie geproduceerd op basis van hernieuwbare energiebronnen zoals verwarmingsketels en kachels op biomassa, fotovoltaïsche of thermische systemen op zonne-energie, ondiepe geothermische systemen, windmolens of warmtepompen."}],"actor":{"text":"The 'installateur HE': a natural or legal person charged with placing systems for the use of energy produced from renewable sources.","evidenceIds":["e1"]},"action":{"text":"Defines the 'installateur HE' as the person who places renewable-energy systems such as biomass boilers and stoves, photovoltaic or solar thermal systems, shallow geothermal systems, wind turbines or heat pumps.","evidenceIds":["e1"]},"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 39° (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Justel prints a second version of art. 2.1.1 headed 'TOEKOMSTIG RECHT' (future law) whose changes enter into force on a date not yet set ('Inwerkingtreding : onbepaald', ORD 2024-03-07/16, art. 9, §§ 12-13); the proposition separates what the current version says from that future text.","Whether an 'installateur HE' needs an approval or certification, and under which article, was not read for this record.","LR5 improvement 2026-12-24: split from lk-71b090da-6c31-4634-9fd3-2021da923625, which joined five definitions of art. 2.1.1; this record holds point 39° only (Installateur HE).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-71b090da-6c31-4634-9fd3-2021da923625","evidenceIds":["e1"],"note":"Point 39° (installateur HE)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (context by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
```

### flemish-energy-decree-2009 p-3de825b086e947dd67c7336a (cited by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
§ 2. In gebouwen met een bruikbare vloeroppervlakte groter dan 1 000 m2 en waarin overheidsdiensten en instellingen gevestigd zijn die aan een groot aantal personen overheidsdiensten verstrekken, en die derhalve vaak door het publiek bezocht worden, wordt een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
Vanaf 1 januari 2013 wordt de oppervlaktegrens, vermeld in het eerste lid, verlaagd tot 500 m2 en vanaf 1 januari 2015 tot 250 m2.
Met ingang van 1 januari 2013 wordt in niet-residentiële gebouwen met een totale bruikbare vloeroppervlakte van meer dan 500 m2, die frequent door het publiek worden bezocht, een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
De Vlaamse Regering bepaalt de nadere regels om de bruikbare vloeroppervlakte te bepalen.
De Vlaamse Regering kan bepalen welke delen van het energieprestatiecertificaat aangebracht worden op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
```

### flemish-energy-decree-2009 p-73366566bce9764024d6cd44 (context by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
§3. Elke verkoper, verhuurder, erfpachtgever, opstalgever, houder van een zakelijk recht, en ook de opdrachthouder, lasthebber of gevolmachtigde, vermeldt de volgende gegevens in alle commerciële advertenties die hij plaatst of laat plaatsen voor de verkoop of verhuur van een gebouw of de vestiging van een zakelijk recht erop, dat conform paragraaf 1 over een energieprestatiecertificaat beschikt:
1° de energiescore of het label, bepaald op basis van de energiescore, zoals vermeld op het energieprestatiecertificaat;
2° het aandeel hernieuwbare energie of het label, bepaald op basis van het aandeel hernieuwbare energie, zoals vermeld op het energieprestatiecertificaat;
3° de unieke code van het energieprestatiecertificaat of het adres van het gebouw.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (context by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (cited by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-fa106950edd35e135b228501 (context by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1.
```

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

### brussels-air-climate-energy-code-2013 p-483b83aea2c3bb683c206722 (context by lk-1f398836-7ee1-4dd4-bfa2-d119a58e91fd, lk-2c00d6fb-6e75-4476-8a5c-c31bcf89f12b, lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2, lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba)

```text
Art. 2.1.1.In de zin van onderhavig boek, verstaat men onder :
1° " [7 Energieprestatie]7 " : [7 de evaluatie van]7 de hoeveelheid energie die effectief wordt verbruikt of nodig geacht wordt om te voldoen aan de verschillende behoeften bij een standaard gebruik [7 ...]7, met onder andere verwarming, warm water, koelsysteem, ventilatie en verlichting. [7 Deze evaluatie wordt vertaald]7 in één of meer cijfermatige indicatoren die door berekening worden verkregen, [3 uitgevoerd volgens een van de in bijlage 2.1 gedefinieerde berekeningsmethodes]3;
2° " EPB-eenheid " : een verzameling van [1 lokalen in eenzelfde beschermd volume, ontworpen of gewijzigd om afzonderlijk gebruikt te worden]1 en dat beantwoordt aan de definitie van een bestemming vastgelegd door de Regering;
3° " Nieuw " : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;
[7 3° /1 "Met nieuw gelijkgesteld": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:
a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.
Deze criteria kunnen nader bepaald worden door de Regering;]7
4° " Zwaar gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties ;
deze criteria kunnen nader bepaald worden door de Regering ;]3
5° " Eenvoudig gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3
6° " EPB-eisen " : alle voorwaarden waaraan een EPB-eenheid en/of een technische installatie moet voldoen op het vlak van energieprestatie, thermische isolatie, binnenklimaat [7 , ventilatie, gebruikte energiedrager of aardopwarmingsvermogen]7;
[7 6° /1 "Aardopwarmingsvermogen" of "GWP": indicator voor de kwantificering van de potentiële bijdrage van een EPB-eenheid en/of een technische installatie aan de opwarming van de aarde gedurende hun gehele levenscyclus. Deze indicator wordt berekend volgens een in bijlage 2.1 gedefinieerde berekeningsmethode]7;
7° " Kostenoptimaal niveau " : het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, die worden bepaald aan de hand van de energiegerelateerde investeringskosten en, desgevallend de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de categorie van het desbetreffende gebouw, de opbrengst van de energieproductie) en verwijderingskosten. Het kostenoptimaal niveau ligt binnen het scala van prestatieniveaus waarvoor de berekende kosten-batenanalyse over de geraamde economische levensduur van een gebouw positief is;
8° " Zero energieverbruik " : geen of zeer laag energieverbruik, verkregen dankzij een hoge energie-efficiëntie en die in zeer aanzienlijke mate dient te worden geleverd uit hernieuwbare bronnen, met name de energie die [7 in situ]7 of dichtbij uit hernieuwbare bronnen wordt geproduceerd [2 ; het woord " dichtbij " kan door de Regering nader bepaald worden]2;
[7 8° /1 "Zero emissie": een zeer hoge energieprestatie, die geen of een zeer laag energieverbruik vereist, die geen enkel broeikasgasemissie uit fossiele brandstoffen in situ produceert en die geen of een zeer lage hoeveelheid operationele broeikasgasemissie produceert, zoals nader bepaald door de Regering;]7
```

### brussels-air-climate-energy-code-2013 p-3f1e6a806880c00e6b194740 (cited by lk-1f398836-7ee1-4dd4-bfa2-d119a58e91fd, lk-2c00d6fb-6e75-4476-8a5c-c31bcf89f12b, lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2, lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba, lk-fba24987-40dd-4704-821e-1d59767fcfcb)

```text
[7 8° /2 "Operationele broeikasgasemissie": broeikasgasemissie die samenhangt met het energieverbruik van de technische installaties tijdens het gebruik en de exploitatie van de EPB-eenheid;]7
9° " EPB-aangifte " : het document dat de [3 op werf uitgevoerde maatregelen, met het oog op de naleving van de EPB-eisen beschrijft,]3 en dat door berekening bepaalt of die eisen [3 al dan niet]3 nageleefd zijn;
10° " Aangever " : natuurlijke of rechtspersoon die ertoe gehouden is de EPB-eisen na te leven en in wiens naam en voor wiens rekening de bouwwerkzaamheden of de renovatie worden uitgevoerd;
11° " EPB-certificaat " : document dat de indicatoren voor de energieprestatie van een EPB-eenheid in numerieke, alfabetische en grafische vorm weergeeft;
12° " EPB-certificaat openbaar gebouw " : document dat de indicatoren voor de energieprestatie van alle EPB-eenheden die [7 toebehoren aan of gebruikt worden door één of meerdere overheden]7 in eenzelfde gebouw, in numerieke, alfabetische en grafische vorm weergeeft, en daarbij rekening houdt met het [7 gemeten]7 jaarlijkse verbruik;
13° [7 ...]7;
14° " Aanvrager " : natuurlijke of rechtspersoon, openbaar of privé, die een aanvraag [7 van een stedenbouwkundige vergunning, zoals bedoeld in artikel 98 van het BWRO,]7 indient;
15° " EPB-adviseur " : natuurlijke of rechtspersoon erkend om het EPB-voorstel, de kennisgeving van het begin van de werkzaamheden en de EPB-aangifte op te maken;
16° " Certificateur " : natuurlijke of rechtspersoon die erkend is om de EPB-certificaten en of EPB-certificaten openbaar gebouw uit te reiken;
17° [3 ...]3
18° "[8 EPB-controleur]8" : erkende natuurlijke persoon, [3 ...]3 [7 of rechtspersoon]7 belast met de controle van technische installaties;
19° " Kwaliteitswarmtekrachtkoppeling " : de gelijktijdige omzetting van primaire brandstoffen in mechanische of elektrische en thermische energie waarbij voldaan wordt aan de criteria vastgelegd conform artikel 16 van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest;
20° " Klimaatregelingssysteem " : een combinatie van alle noodzakelijke componenten om een vorm van luchtbehandeling te verzekeren in een gebouw, waardoor de temperatuur wordt gecontroleerd of kan worden verlaagd, eventueel in combinatie met een regeling van de verluchting, de vochtigheid en/of de zuiverheid van de lucht;
21° " Verwarmingssysteem " : combinatie van de noodzakelijke componenten om de lucht van een gebouw en/of het sanitaire warme water te verwarmen, met inbegrip van de warmtegenerator(en), [7 de warmtewisselaars, de thermische zonnecollectoren,]7 de verdeel-, opslag- en emissiecircuits en de regelsystemen;
22° " Ketel " : warmtegenerator bestaande uit een brander en een ketellichaam, bedoeld om de door verbranding vrijgekomen warmte af te geven aan een vloeistof;
23° " Technische installatie " :
a) ventilatiesystemen;
b) klimaatregelingssystemen;
c) verwarmingssystemen;
d) [4 ingebouwde]4 verlichtingssystemen;
```

### brussels-air-climate-energy-code-2013 p-9ee1ef4f2da877d54fb5c987 (cited by lk-1f398836-7ee1-4dd4-bfa2-d119a58e91fd, lk-2c00d6fb-6e75-4476-8a5c-c31bcf89f12b, lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2, lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba, lk-fba24987-40dd-4704-821e-1d59767fcfcb)

```text
e) vaste systemen voor het vervoeren van personen of lasten van de ene verdieping naar de andere in het gebouw;
f) [7 systemen voor opwekking en opslag van energie uit hernieuwbare bronnen]7;
[4 g) systemen voor gebouwautomatisering en -controle ;]4
[2 h) een combinatie van de van [4 a) tot en met g)]42 24° [5 systeem voor gebouwautomatisering en -controle " : een systeem dat alle producten, software en technische diensten omvat die het energie-efficiënt, zuinig en veilig functioneren van technische bouwinstallaties kunnen ondersteunen door middel van automatische controles en het vergemakkelijken van het handmatig beheer van die technische bouwinstallaties ]5
25° " Warmtepomp " : een inrichting of installatie die bij lage temperatuur warmte opneemt uit de lucht, het water of de aarde en deze afgeeft aan het gebouw;
26° " Beschermd volume " : [3 het volume van de ruimten waarin doorlopend of met tussenpozen energie wordt verbruikt, en zoals bepaald door de regering krachtens artikel 2.2.2, § 3 van onderhavig Wetboek ;]3
27° " Warmteverliesoppervlakte " : de som van alle wanden die het beschermd volume scheiden van het buitenklimaat, van de grond en van een aanpalende ruimte die niet tot het beschermd volume behoort [7 , en zoals bepaald door de Regering krachtens artikel 2.2.2, § 3, van dit Wetboek]7;
28° " PLAGE " : Plan voor lokale actie voor het gebruik van energie;
29° " Energiekadaster " : vergelijkende jaarlijkse inventaris van de energie-efficiëntie van de gebouwen;
30° " Energieboekhouding " : periodieke staat van het energieverbruik, per energievector en per gebouw, volgens een frequentie die door de Regering moet worden bepaald;
31° " PLAGE-coördinator " : natuurlijke persoon die de organen bedoeld in artikel 2.2.22 onder hun personeel aanstellen, en die belast is met de coördinatie en de uitvoering van het PLAGE;
32° " PLAGE-revisor " : [2 ...]2 persoon, onafhankelijk van de instellingen bedoeld in artikel 2.2.22, belast met de controle van de informatie die wordt verstrekt door die instellingen in het kader van de uitvoering van het PLAGE;
33° " Motorvoertuig " : elk voertuig dat is uitgerust met een motor en bestemd is om op eigen kracht te rijden, zoals gedefinieerd door het koninklijk besluit van 1 september 1975 houdende algemeen reglement op de politie van het wegverkeer;
34° " MIVB " : de Maatschappij voor Intercommunaal Vervoer van Brussel, publiekrechtelijke vereniging opgericht krachtens de ordonnantie van 22 november 1990 betreffende de organisatie van het openbaar vervoer in het Brussels Hoofdstedelijk Gewest;
35° " Taxidiensten " : de diensten die het bezoldigde vervoer van personen met bestuurder verzekeren in de zin van de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
36° " Diensten voor het verhuren van voertuigen met chauffeur " : alle diensten van bezoldigd vervoer van personen door middel van autovoertuigen die geen taxidiensten zijn en die voldoen aan de voorwaarden vastgelegd in de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
37° " Autodeeldienst " : een voor het publiek toegankelijke dienst voor het systematische en beurtelingse door vooraf bepaalde personen gebruik van één of meerdere auto's tegen betaling via een vereniging voor autodelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
38° " Toeristische busdiensten " : de diensten van geregeld vervoer en de bijzondere vormen van geregeld vervoer per autobus of autocar die geheel of gedeeltelijk verzekerd worden in het Brussels Hoofdstedelijk Gewest, zoals bedoeld in de Besluitwet van 30 december 1946 betreffende het bezoldigd vervoer van personen over de weg met autobussen en met autocars, en die door de keuze van het traject en de stopplaatsen of door het aanbieden van aanvullende diensten in hoofdzaak gericht zijn op reizigers die bezienswaardigheden van het Brussels Hoofdstedelijk Gewest wensen te bezichtigen of er informatie over wensen te verkrijgen;
39° " Installateur HE " : [2 natuurlijke of rechtspersoon]2 belast met het plaatsen van systemen voor het gebruik van energie geproduceerd op basis van hernieuwbare energiebronnen zoals verwarmingsketels en kachels op biomassa, fotovoltaïsche of thermische systemen op zonne-energie, ondiepe geothermische systemen, windmolens of warmtepompen.
[6 40° " warmtegenerator " : het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via één of meerdere van de volgende processen :
```

### brussels-air-climate-energy-code-2013 p-d0c231e97ab1819000d6f76a (context by lk-2c00d6fb-6e75-4476-8a5c-c31bcf89f12b, lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2)

```text
1° " [7 Energieprestatie]7 " : [7 de evaluatie van]7 de hoeveelheid energie die effectief wordt verbruikt of nodig geacht wordt om te voldoen aan de verschillende behoeften bij een standaard gebruik [7 ...]7, met onder andere verwarming, warm water, koelsysteem, ventilatie en verlichting. [7 Deze evaluatie wordt vertaald]7 in één of meer cijfermatige indicatoren die door berekening worden verkregen, [3 uitgevoerd volgens een van de in bijlage 2.1 gedefinieerde berekeningsmethodes]3;
2° " EPB-eenheid " : een verzameling van [1 lokalen in eenzelfde beschermd volume, ontworpen of gewijzigd om afzonderlijk gebruikt te worden]1 en dat beantwoordt aan de definitie van een bestemming vastgelegd door de Regering;
3° " Nieuw " : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;
[7 3° /1 "Met nieuw gelijkgesteld": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:
a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.
Deze criteria kunnen nader bepaald worden door de Regering;]7
4° " Zwaar gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties ;
deze criteria kunnen nader bepaald worden door de Regering ;]3
5° " Eenvoudig gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3
6° " EPB-eisen " : alle voorwaarden waaraan een EPB-eenheid en/of een technische installatie moet voldoen op het vlak van energieprestatie, thermische isolatie, binnenklimaat [7 , ventilatie, gebruikte energiedrager of aardopwarmingsvermogen]7;
[7 6° /1 "Aardopwarmingsvermogen" of "GWP": indicator voor de kwantificering van de potentiële bijdrage van een EPB-eenheid en/of een technische installatie aan de opwarming van de aarde gedurende hun gehele levenscyclus. Deze indicator wordt berekend volgens een in bijlage 2.1 gedefinieerde berekeningsmethode]7;
7° " Kostenoptimaal niveau " : het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, die worden bepaald aan de hand van de energiegerelateerde investeringskosten en, desgevallend de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de categorie van het desbetreffende gebouw, de opbrengst van de energieproductie) en verwijderingskosten. Het kostenoptimaal niveau ligt binnen het scala van prestatieniveaus waarvoor de berekende kosten-batenanalyse over de geraamde economische levensduur van een gebouw positief is;
8° " Zero energieverbruik " : geen of zeer laag energieverbruik, verkregen dankzij een hoge energie-efficiëntie en die in zeer aanzienlijke mate dient te worden geleverd uit hernieuwbare bronnen, met name de energie die [7 in situ]7 of dichtbij uit hernieuwbare bronnen wordt geproduceerd [2 ; het woord " dichtbij " kan door de Regering nader bepaald worden]2;
[7 8° /1 "Zero emissie": een zeer hoge energieprestatie, die geen of een zeer laag energieverbruik vereist, die geen enkel broeikasgasemissie uit fossiele brandstoffen in situ produceert en die geen of een zeer lage hoeveelheid operationele broeikasgasemissie produceert, zoals nader bepaald door de Regering;]7
[7 8° /2 "Operationele broeikasgasemissie": broeikasgasemissie die samenhangt met het energieverbruik van de technische installaties tijdens het gebruik en de exploitatie van de EPB-eenheid;]7
```

### brussels-air-climate-energy-code-2013 p-f72e9d8bb406563a4a98dd5e (cited by lk-2c00d6fb-6e75-4476-8a5c-c31bcf89f12b)

```text
9° " EPB-aangifte " : het document dat de [3 op werf uitgevoerde maatregelen, met het oog op de naleving van de EPB-eisen beschrijft,]3 en dat door berekening bepaalt of die eisen [3 al dan niet]3 nageleefd zijn;
10° " Aangever " : natuurlijke of rechtspersoon die ertoe gehouden is de EPB-eisen na te leven en in wiens naam en voor wiens rekening de bouwwerkzaamheden of de renovatie worden uitgevoerd;
11° " EPB-certificaat " : document dat de indicatoren voor de energieprestatie van een EPB-eenheid in numerieke, alfabetische en grafische vorm weergeeft;
12° " EPB-certificaat openbaar gebouw " : document dat de indicatoren voor de energieprestatie van alle EPB-eenheden die [7 toebehoren aan of gebruikt worden door één of meerdere overheden]7 in eenzelfde gebouw, in numerieke, alfabetische en grafische vorm weergeeft, en daarbij rekening houdt met het [7 gemeten]7 jaarlijkse verbruik;
13° [7 ...]7;
14° " Aanvrager " : natuurlijke of rechtspersoon, openbaar of privé, die een aanvraag [7 van een stedenbouwkundige vergunning, zoals bedoeld in artikel 98 van het BWRO,]7 indient;
15° [8 "EPB-deskundige": natuurlijke of rechtspersoon erkend om, naargelang het geval, het EPB-voorstel, de kennisgeving van het begin van de werkzaamheden, de EPB-aangifte, het samenvattend rapport, het EPB-certificaat of het EPB-certificaat openbaar gebouw op te stellen; waarbij de Regering de voorwaarden van zijn actieterrein preciseert]8;
16° [8 ...]8;
17° [3 ...]3
18° "[7 EPB-controleur]7" : erkende natuurlijke persoon, [3 ...]3 [7 of rechtspersoon]7 belast met de controle van technische installaties;
19° " Kwaliteitswarmtekrachtkoppeling " : de gelijktijdige omzetting van primaire brandstoffen in mechanische of elektrische en thermische energie waarbij voldaan wordt aan de criteria vastgelegd conform artikel 16 van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest;
20° " Klimaatregelingssysteem " : een combinatie van alle noodzakelijke componenten om een vorm van luchtbehandeling te verzekeren in een gebouw, waardoor de temperatuur wordt gecontroleerd of kan worden verlaagd, eventueel in combinatie met een regeling van de verluchting, de vochtigheid en/of de zuiverheid van de lucht;
21° " Verwarmingssysteem " : combinatie van de noodzakelijke componenten om de lucht van een gebouw en/of het sanitaire warme water te verwarmen, met inbegrip van de warmtegenerator(en), [7 de warmtewisselaars, de thermische zonnecollectoren,]7 de verdeel-, opslag- en emissiecircuits en de regelsystemen;
22° " Ketel " : warmtegenerator bestaande uit een brander en een ketellichaam, bedoeld om de door verbranding vrijgekomen warmte af te geven aan een vloeistof;
23° " Technische installatie " :
a) ventilatiesystemen;
b) klimaatregelingssystemen;
c) verwarmingssystemen;
d) [4 ingebouwde]4 verlichtingssystemen;
e) vaste systemen voor het vervoeren van personen of lasten van de ene verdieping naar de andere in het gebouw;
```

### brussels-air-climate-energy-code-2013 p-0b8eb5a8282093dd262f3c14 (context by lk-2c00d6fb-6e75-4476-8a5c-c31bcf89f12b)

```text
f) [7 systemen voor opwekking en opslag van energie uit hernieuwbare bronnen]7;
[4 g) systemen voor gebouwautomatisering en -controle ;]4
[2 h) een combinatie van de van [4 a) tot en met g)]42;
24° [5 systeem voor gebouwautomatisering en -controle " : een systeem dat alle producten, software en technische diensten omvat die het energie-efficiënt, zuinig en veilig functioneren van technische bouwinstallaties kunnen ondersteunen door middel van automatische controles en het vergemakkelijken van het handmatig beheer van die technische bouwinstallaties ]5
25° " Warmtepomp " : een inrichting of installatie die bij lage temperatuur warmte opneemt uit de lucht, het water of de aarde en deze afgeeft aan het gebouw;
26° " Beschermd volume " : [3 het volume van de ruimten waarin doorlopend of met tussenpozen energie wordt verbruikt, en zoals bepaald door de regering krachtens artikel 2.2.2, § 3 van onderhavig Wetboek ;]3
27° " Warmteverliesoppervlakte " : de som van alle wanden die het beschermd volume scheiden van het buitenklimaat, van de grond en van een aanpalende ruimte die niet tot het beschermd volume behoort [7 , en zoals bepaald door de Regering krachtens artikel 2.2.2, § 3, van dit Wetboek]7;
28° " PLAGE " : Plan voor lokale actie voor het gebruik van energie;
29° " Energiekadaster " : vergelijkende jaarlijkse inventaris van de energie-efficiëntie van de gebouwen;
30° " Energieboekhouding " : periodieke staat van het energieverbruik, per energievector en per gebouw, volgens een frequentie die door de Regering moet worden bepaald;
31° " PLAGE-coördinator " : natuurlijke persoon die de organen bedoeld in artikel 2.2.22 onder hun personeel aanstellen, en die belast is met de coördinatie en de uitvoering van het PLAGE;
32° " PLAGE-revisor " : [2 ...]2 persoon, onafhankelijk van de instellingen bedoeld in artikel 2.2.22, belast met de controle van de informatie die wordt verstrekt door die instellingen in het kader van de uitvoering van het PLAGE;
33° " Motorvoertuig " : elk voertuig dat is uitgerust met een motor en bestemd is om op eigen kracht te rijden, zoals gedefinieerd door het koninklijk besluit van 1 september 1975 houdende algemeen reglement op de politie van het wegverkeer;
34° " MIVB " : de Maatschappij voor Intercommunaal Vervoer van Brussel, publiekrechtelijke vereniging opgericht krachtens de ordonnantie van 22 november 1990 betreffende de organisatie van het openbaar vervoer in het Brussels Hoofdstedelijk Gewest;
35° " Taxidiensten " : de diensten die het bezoldigde vervoer van personen met bestuurder verzekeren in de zin van de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
36° " Diensten voor het verhuren van voertuigen met chauffeur " : alle diensten van bezoldigd vervoer van personen door middel van autovoertuigen die geen taxidiensten zijn en die voldoen aan de voorwaarden vastgelegd in de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
37° " Autodeeldienst " : een voor het publiek toegankelijke dienst voor het systematische en beurtelingse door vooraf bepaalde personen gebruik van één of meerdere auto's tegen betaling via een vereniging voor autodelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
38° " Toeristische busdiensten " : de diensten van geregeld vervoer en de bijzondere vormen van geregeld vervoer per autobus of autocar die geheel of gedeeltelijk verzekerd worden in het Brussels Hoofdstedelijk Gewest, zoals bedoeld in de Besluitwet van 30 december 1946 betreffende het bezoldigd vervoer van personen over de weg met autobussen en met autocars, en die door de keuze van het traject en de stopplaatsen of door het aanbieden van aanvullende diensten in hoofdzaak gericht zijn op reizigers die bezienswaardigheden van het Brussels Hoofdstedelijk Gewest wensen te bezichtigen of er informatie over wensen te verkrijgen;
39° " Installateur HE " : [2 natuurlijke of rechtspersoon]2 belast met het plaatsen van systemen voor het gebruik van energie geproduceerd op basis van hernieuwbare energiebronnen zoals verwarmingsketels en kachels op biomassa, fotovoltaïsche of thermische systemen op zonne-energie, ondiepe geothermische systemen, windmolens of warmtepompen.
[6 40° " warmtegenerator " : het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via één of meerdere van de volgende processen :
```

### brussels-air-climate-energy-code-2013 p-b5e5c8a46e7f8ed1c05f1bf8 (cited by lk-2c00d6fb-6e75-4476-8a5c-c31bcf89f12b)

```text
a) de verbranding van brandstof in bijvoorbeeld een cv-ketel ;
b) het joule-effect, dat plaatsvindt in de verwarmingselementen van een verwarmingssysteem met elektrische weerstand ;
c) het opvangen van warmte uit de lucht, ventilatieafvoerlucht, of een water- of aardwarmtebron) met behulp van een warmtepomp]6;
[7 41° "Openbaar vastgoedbeheerder": een gemeente, een O.C.M.W., een autonome gemeentelijke regie, de Grondregie van het Brussels Hoofdstedelijk Gewest, de Brusselse Gewestelijke Huisvestingsmaatschappij (BGHM), een openbare vastgoedmaatschappij (OVM), het Woningfonds van het Brussels Hoofdstedelijk Gewest en de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest (GOMB);
42° "Gebouwenpaspoort": ruimte voor een gebouw en/of EPB-eenheid op een digitaal platform voor dienstenuitwisseling, waar alle relevante gegevens over het gebouw et de EPB-eenheden ervan, waaronder de gegevens over energieprestatie, beschikbaar zijn, waardoor informatie over het gebouw en de EPB-eenheid gemakkelijker kunnen worden gedeeld;
43° "Datacentrum": structuur of groep van structuren die wordt gebruikt voor de hosting, aansluiting en bediening van computersystemen/servers en gelinkte apparatuur voor de opslag, verwerking en/of verspreiding van gegevens, en gerelateerde activiteiten;
44° "EPB-voorstel": document dat voor het project, waarvoor een stedenbouwkundige vergunning wordt aangevraagd, de verdeling in EPB-eenheden en de EPB-eisen waaraan ze onderworpen zijn, bevat;
45° "Titularis van een zakelijk recht": de persoon die titularis is van een van de volgende zakelijke rechten op het bedoelde gebouw of EPB-eenheid: eigendomsrecht, mede-eigendom, recht van vruchtgebruik, erfpachtrecht, opstalrecht;
46° "Bruto oppervlakte": meting uitgedrukt in m2 van de bruto oppervlakken, zoals bepaald door de Regering krachtens artikel 2.2.2, § 3, van dit Wetboek.]7
----------
(1)<ORD 2015-12-18/51, art. 3, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 4,4°,8°,11°,12°, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2018-07-23/10, art. 4,1°-4,3° ; 4,5°-4,7° ; 4,9°-4,10°, 007; Inwerkingtreding : 01-01-2019>
(4)<ORD 2020-12-18/18, art. 6, 011; Inwerkingtreding : 21-01-2021>
(5)<ORD 2020-12-18/18, art. 7, 011; Inwerkingtreding : 21-01-2021>
(6)<ORD 2020-12-18/18, art. 8, 011; Inwerkingtreding : 21-01-2021>
(7)<ORD 2024-03-07/16, art. 9, 017; Inwerkingtreding : 01-04-2024>
(8)<ORD 2024-03-07/16, art. 9,§12-§13, 017; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-d0985d6a6d45769ab225a70a (context by lk-2c00d6fb-6e75-4476-8a5c-c31bcf89f12b)

```text
Art. 2.1.2.[1 In 2050 bedraagt het gemiddelde verbruik van primaire energie van alle residentiële gebouwen die gelegen zijn op het grondgebied van het Gewest 100 kWh/m2/jaar.
In 2050 streeft het volledige park van tertiaire gebouwen op het grondgebied van het Gewest naar [2 zero emissie]2.
[2 ...]2]1
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 18, 012; Inwerkingtreding : 05-07-2021>
(2)<ORD 2024-03-07/16, art. 11, 017; Inwerkingtreding : 01-04-2024>
TITEL 2. - Bepalingen betreffende de gebouwen
HOOFDSTUK 1. - Energieprestatie van de gebouwen
Afdeling 1. - Toepassingsgebied
```

### brussels-air-climate-energy-code-2013 p-8d0cf4dedf8512d0ccad99de (context by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
Art. 2.2.27. [1 anaf 1 september 2021 is het verboden kolengestookte warmtegeneratoren te plaatsen voor de verwarming van lokalen en/of voor de productie van sanitair warm water. ]1
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 20, 012; Inwerkingtreding : 05-07-2021>
```

### brussels-air-climate-energy-code-2013 p-0634cd19e3681d8de4af853d (cited by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
Art. 2.2.28.[1 ]1§ 1. [2 Elke verwarmingsketel aangedreven met vloeibare brandstof die nss 1 juni 2025 wordt geïnstalleerd, moet aan de volgende voorwaarden voldoen:
1° hij wordt uitsluitend aangedreven door een hernieuwbare vloeibare brandstof; en
2° zijn thermisch rendement en zijn deeltjesuitstoot zijn gelijkwaardig aan die van gascondensatieketels.
Voor de toepassing van dit artikel wordt onder "hernieuwbare vloeibare brandstof" verstaan: een vloeibare brandstof voor verwarming die uitsluitend gemaakt is op basis van biomassa en die voldoet aan de duurzaamheidscriteria aangetoond in overeenstemming met de krachtens artikel 28 van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest opgestelde bepalingen]2.
[2 § 1/1. Vanaf 1 januari 2025 beantwoorden de verwarmingssystemen van een project waarvoor een aanvraag van een stedenbouwkundige vergunning is ingediend, dat uitsluitend uit één of meerdere nieuwe of met nieuw gelijkgestelde EPB-eenheden bestaat, aan de volgende voorwaarden:
1° hun warmtegeneratoren voldoen aan de eisen inzake ecodesign en produceren warmte enkel vanaf elektriciteit en/of energie uit hernieuwbare bronnen;
2° en/of ze zijn aangesloten op een efficiënt thermisch energienet zoals bepaald door de Regering.
Vanaf 1 januari 2030 beantwoorden de verwarmingssystemen van een project zoals vermeld in het eerste lid, dat ook of uitsluitend uit één of meerdere zwaar gerenoveerde EPB-eenheden bestaat, aan de in het eerste lid genoemde voorwaarden.]2
[2 § 1/2. Onverminderd de voorgaande paragrafen, kunnen voorwaarden gericht op het beperken van de plaatsing en het gebruik van inefficiënte warmtegeneratoren, in termen van energierendement of deeltjesuitstoot, worden vastgelegd door de Regering die ze naargelang de categorie, de ouderdom en de grootte van de uitrusting kan onderscheiden.]2
§ 2. [2 De Regering bepaalt de afwijkingscriteria, wanneer de naleving van de in de voorgaande paragrafen genoemde voorwaarden technisch, economisch of functioneel niet haalbaar is]2.
De verzoeken tot afwijking worden bij Leefmilieu Brussel ingediend.
De Regering [2 ...]2 bepaalt de onderzoeksprocedure voor de verzoeken tot afwijking.
De Regering organiseert de wijze waarop beroep kan worden ingesteld tegen de afwezigheid van een beslissing binnen de voorziene termijn of tegen de beslissing van Leefmilieu Brussel tot weigering van de afwijking, rekening houdend met de volgende elementen :
1° het beroep wordt aangetekend bij het Milieucollege ;
2° het beroep dient binnen dertig werkdagen na de ontvangst van de kennisgeving van de beslissing of na het verstrijken van de termijn om een uitspraak te doen aan het Milieucollege te worden gericht per aangetekend schrijven ;
3° de beslissing van het Milieucollege wordt aan de indiener bekendgemaakt binnen zestig dagen na de instellingsdatum van het beroep ;
4° wanneer er binnen deze termijn geen beslissing wordt bekendgemaakt, wordt de aangevochten beslissing, zij het stilzwijgend, als bevestigd beschouwd ;
5° de indiener of zijn raadsman, alsook de overheidsdienst die de beslissing heeft genomen waartegen beroep werd aangetekend, worden op hun verzoek gehoord door het Milieucollege. Wanneer de partijen gehoord worden, wordt de termijn bedoeld in punt 3° verlengd tot vijfenzeventig dagen ;
6° de termijn voor de kennisgeving van de beslissing van het Milieucollege wordt verlengd met vijfenveertig dagen wanneer het beroep wordt ingediend in de periode van 15 juni tot 15 augustus ;
7° de beslissing van het Milieucollege vervangt de beslissing die bij hem aanhangig is gemaakt.
```

### brussels-air-climate-energy-code-2013 p-7fc381cf4484761ac2c48e5c (cited by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 28, 012; Inwerkingtreding : 05-07-2021>
(2)<ORD 2024-03-07/16, art. 45, 017; Inwerkingtreding : 01-04-2024>
HOOFDSTUK 7. [1 Energiezuinig-heidsmaatregelen]1
----------
(1)<Ingevoegd bij ORD 2025-02-13/04, art. 4, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-air-climate-energy-code-2013 p-7761f05bd798495dcfdd783f (context by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
Art. 2.2.29. [1 In de zin van onderhavig hoofdstuk, verstaat men onder:
1° "uithangbord": ieder opschrift, vorm, beeld of een geheel van deze elementen evenals het apparaat dat het ondersteunt, die geplaatst zijn op een gebouw en die betrekking hebben op een activiteit die er wordt uitgeoefend;
2° "lichtgevend uithangbord": uithangbord bestaande uit een of meerdere lichtbronnen, of waar de boodschap verlichting ontvangt die zij niet zelf produceert, in het bijzonder tekens die verlicht worden door projectie of transparantie;
3° "handelszaak": geheel van voor het publiek toegankelijke lokalen waarin diensten aan het publiek worden verleend of roerende goederen aan het publiek worden verkocht, met inbegrip van de bijbehorende kantoren en lokalen;
4° "kantoren": gebouwen of delen van gebouwen die niet bij een woning horen en die bestemd zijn:
a) hetzij voor beheers- of administratie-werkzaamheden van een onderneming of een openbare dienst;
b) hetzij voor de uitoefening van een vrij beroep;
c) hetzij voor de activiteiten van ondernemingen voor intellectuele dienstverlening;
5° "reclame": ieder opschrift, vorm, beeld of een geheel van deze elementen met als doel het publiek te informeren of de aandacht ervan te trekken, met inbegrip van de drager, uitgezonderd de uithangborden en de bewegwijzering voor wegen, plaatsen en toeristische gebouwen of gebouwen van algemeen nut;
6° "lichtgevende reclame": reclame bestaande uit een of meerdere lichtbronnen of waar de boodschap verlichting ontvangt die zij niet zelf produceert, in het bijzonder tekens die verlicht worden door projectie of transparantie.]1
----------
(1)<Ingevoegd bij ORD 2025-02-13/04, art. 5, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-air-climate-energy-code-2013-fr p-b192a2a9c7e444162026b30e (context by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
Art. 2.2.27. [1 A partir du 1er septembre 2021, il est interdit de placer des générateurs de chaleur alimentés au charbon destinés au chauffage des locaux et/ou au chauffage d'eau chaude sanitaire. ]1
----------
(1)<Inséré par ORD 2021-06-17/10, art. 20, 012; En vigueur : 05-07-2021>
```

### brussels-air-climate-energy-code-2013-fr p-6a370b099e886d2d8ab944de (cited by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
Art. 2.2.28.[1 § 1er. [2 Toute chaudière alimentée par un combustible liquide, placée après le 1er juin 2025, répond aux conditions suivantes:
1° elle est alimentée uniquement par un combustible liquide renouvelable; et
2° son rendement thermique ainsi que ses émissions de particules sont équivalents à ceux des chaudières à condensation alimentées en gaz.
Pour l'application du présent article, on entend par " combustible liquide renouvelable ": un combustible liquide destiné au chauffage produit uniquement à partir de la biomasse et respectant les critères de durabilité démontrés suivant les dispositions établies en vertu de l'article 28 de l'ordonnance du 19 juillet 2001 relative à l'organisation du marché de l'électricité en Région de Bruxelles-Capitale]2.
[2 § 1er/1. A partir du 1er janvier 2025, les systèmes de chauffage d'un projet, pour lequel il existe une demande de permis d'urbanisme, qui est constitué uniquement d'une ou plusieurs unités PEB neuves ou assimilées à du neuf, répondent aux conditions suivantes:
1° leurs générateurs de chaleur répondent aux exigences en matière d'écoconception et produisent de la chaleur uniquement à partir d'électricité et/ou d'une énergie produite à partir de sources renouvelables;
2° et/ou ils sont raccordés à un réseau d'énergie thermique efficace tel que défini par le Gouvernement.
A partir du 1er janvier 2030, les systèmes de chauffage d'un projet tel que mentionné à l'alinéa 1er, constitué également ou uniquement d'une ou plusieurs unités PEB rénovées lourdement, répondent aux conditions visées à l'alinéa 1er.]2
[2 § 1er/2. Sans préjudice des paragraphes précédents, des conditions visant à restreindre le placement et l'utilisation de générateurs de chaleur peu performants en termes de rendement énergétique ou d'émissions de particules peuvent être définies par le Gouvernement, qui peut les distinguer suivant la catégorie, l'âge et la taille de l'équipement.]2
§ 2. [2 Le Gouvernement détermine les critères de dérogation, lorsque le respect des conditions formulées aux paragraphes précédents est irréalisable du point de vue technique, économique ou fonctionnel]2.
Les requêtes de dérogation sont introduites auprès de Bruxelles Environnement.
Le Gouvernement [2 ...]2 fixe la procédure d'instruction des requêtes de dérogation.
Le Gouvernement organise les modalités de recours contre l'absence de décision dans le délai imparti ou contre la décision de Bruxelles Environnement de refuser la dérogation, en tenant compte des éléments suivants :
1° le recours est ouvert auprès du Collège d'environnement ;
2° il est adressé au Collège d'environnement, par envoi recommandé dans les trente jours ouvrables de la réception de la décision ou de l'expiration du délai pour statuer ;
3° la décision du Collège d'environnement est notifiée au requérant dans les soixante jours de la date de dépôt du recours ;
4° à défaut de notification de la décision dans ce délai, la décision attaquée, fût-elle tacite, est réputée confirmée ;
5° le requérant ou son conseil ainsi que l'autorité qui a pris la décision, objet de recours, sont, à leur demande, entendus par le Collège d'environnement. Lorsque les parties sont entendues, le délai visé au 3° est porté à septante-cinq jours ;
6° le délai de notification de la décision du Collège d'environnement est prolongé de quarante-cinq jours lorsque le recours est déposé dans la période allant du 15 juin au 15 août ;
7° la décision du Collège d'environnement remplace la décision dont il est saisi. ]1
```

### brussels-air-climate-energy-code-2013-fr p-e46ffb8d0e3f72dac5d04d01 (context by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
----------
(1)<Inséré par ORD 2021-06-17/10, art. 21, 012; En vigueur : 05-07-2021>
(2)<ORD 2024-03-07/16, art. 45, 017; En vigueur : 01-04-2024>
CHAPITRE 7. [1 Mesures de sobriété énergétique]1
----------
(1)<Inséré par ORD 2025-02-13/04, art. 4, 020; En vigueur : 18-02-2025>
```

### brussels-air-climate-energy-code-2013 p-0a18e3c4040fc7d363f5d4ae (cited by lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2, lk-fba24987-40dd-4704-821e-1d59767fcfcb)

```text
a) de verbranding van brandstof in bijvoorbeeld een cv-ketel ;
b) het joule-effect, dat plaatsvindt in de verwarmingselementen van een verwarmingssysteem met elektrische weerstand ;
c) het opvangen van warmte uit de lucht, ventilatieafvoerlucht, of een water- of aardwarmtebron) met behulp van een warmtepomp]6;
[7 41° "Openbaar vastgoedbeheerder": een gemeente, een O.C.M.W., een autonome gemeentelijke regie, de Grondregie van het Brussels Hoofdstedelijk Gewest, de Brusselse Gewestelijke Huisvestingsmaatschappij (BGHM), een openbare vastgoedmaatschappij (OVM), het Woningfonds van het Brussels Hoofdstedelijk Gewest en de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest (GOMB);
42° "Gebouwenpaspoort": ruimte voor een gebouw en/of EPB-eenheid op een digitaal platform voor dienstenuitwisseling, waar alle relevante gegevens over het gebouw et de EPB-eenheden ervan, waaronder de gegevens over energieprestatie, beschikbaar zijn, waardoor informatie over het gebouw en de EPB-eenheid gemakkelijker kunnen worden gedeeld;
43° "Datacentrum": structuur of groep van structuren die wordt gebruikt voor de hosting, aansluiting en bediening van computersystemen/servers en gelinkte apparatuur voor de opslag, verwerking en/of verspreiding van gegevens, en gerelateerde activiteiten;
44° "EPB-voorstel": document dat voor het project, waarvoor een stedenbouwkundige vergunning wordt aangevraagd, de verdeling in EPB-eenheden en de EPB-eisen waaraan ze onderworpen zijn, bevat;
45° "Titularis van een zakelijk recht": de persoon die titularis is van een van de volgende zakelijke rechten op het bedoelde gebouw of EPB-eenheid: eigendomsrecht, mede-eigendom, recht van vruchtgebruik, erfpachtrecht, opstalrecht;
46° "Bruto oppervlakte": meting uitgedrukt in m2 van de bruto oppervlakken, zoals bepaald door de Regering krachtens artikel 2.2.2, § 3, van dit Wetboek.]7
----------
(1)<ORD 2015-12-18/51, art. 3, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 4,4°,8°,11°,12°, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2018-07-23/10, art. 4,1°-4,3° ; 4,5°-4,7° ; 4,9°-4,10°, 007; Inwerkingtreding : 01-01-2019>
(4)<ORD 2020-12-18/18, art. 6, 011; Inwerkingtreding : 21-01-2021>
(5)<ORD 2020-12-18/18, art. 7, 011; Inwerkingtreding : 21-01-2021>
(6)<ORD 2020-12-18/18, art. 8, 011; Inwerkingtreding : 21-01-2021>
(7)<ORD 2024-03-07/16, art. 9, 017; Inwerkingtreding : 01-04-2024>
(8)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>
Art. 2_1.1.TOEKOMSTIG_RECHT.
In de zin van onderhavig boek, verstaat men onder :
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

### brussels-air-climate-energy-code-2013 p-19bb691d03dad5d8c7a61eb0 (cited by lk-8cd56516-3aef-4a13-a258-a199c6866487, lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8)

```text
Art. 2.6.2.[3 In het geval van technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen en wanneer]3 het document opgemaakt na afloop van het [1 ...]1 onderhoud en de controle bedoeld in artikel 2.2.17 aan het licht brengt dat de EPB-eisen bedoeld in artikel 2.2.15 [1 andere dan deze bedoeld in artikel 2.6.5, g),]1 niet zijn nageleefd, legt [2 Leefmilieu Brussel]2 de persoon die [1 deze EPB-eisen]1 voor de betrokken technische installatie in acht moet nemen [1 , tot vijf jaar na de [3 indiening]3 van het document,]1 een [3 administratieve boete]3 op van 125 tot 25.000 euro naargelang het vermogen van de betrokken installaties en van het verschil [1 tussen deze EPB-eisen]1 en de vastgestelde situatie.
[3 De Regering kan het bedrag per afwijking vaststellen naargelang de eis en het vermogen.]3
----------
(1)<ORD 2018-07-23/10, art. 26, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 61, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-91b2bbddf0c10c224debc303 (cited by lk-8cd56516-3aef-4a13-a258-a199c6866487, lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8)

```text
Art. 2.6.2/1. [1 In het geval van technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen en wanneer uit de EPB-aangifte, uit het EPB-certificaat of het document opgemaakt na afloop van het onderhoud en de controle bedoeld in artikel 2.2.17, blijkt dat de in artikel 2.2.28 bedoelde verplichtingen niet zijn nageleefd, legt Leefmilieu Brussel de persoon die deze verplichtingen moet naleven, tot vijf jaar na deze vaststelling een administratieve boete op van 3.000 tot 125.000 euro per geplaatste ketel naargelang haar vermogen.
De Regering kan het bedrag van de boete specificeren door een vaste bandbreedte vast te leggen naargelang het nominale vermogen van de geplaatste ketel.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 62, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-bc113754bdb05b02f928567a (context by lk-8cd56516-3aef-4a13-a258-a199c6866487, lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8)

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

