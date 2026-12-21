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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at a26ae9f462d2fcd898539596b04f349f31d03512"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at a26ae9f462d2fcd898539596b04f349f31d03512"
 }
]
```

## lk-1912c637-a43f-4f8c-a1db-d0df97d50ed9

- inputSha256: `c8247282ae8769b23fc10b34e12f3994134daebe0f7cd4daa74dfca7c212da67`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-785aa806d78647066b41ea03 (context), brussels-air-climate-energy-code-2013/p-e5c809c6897ac241ae68d82d (cited), brussels-air-climate-energy-code-2013/p-ac39b592d8d45d118e409d36 (cited), brussels-air-climate-energy-code-2013/p-0535a6b225d16a5b4ca866d0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1912c637-a43f-4f8c-a1db-d0df97d50ed9","kind":"obligation","title":"COBRACE art. 2.2.5 (current version): every urban planning permit application for a new, assimilated-to-new, heavily or simply renovated EPB unit must include an EPB proposal and the calculation file; the EPB proposal is drawn up by the EPB adviser for new, assimilated and heavily renovated units, by the architect or an EPB adviser designated by the declarant for simply renovated units, and by the declarant for simply renovated units whose permit application is exempt from an architect; the adviser draws it up for a simply renovated unit in the same application as a new, assimilated or heavily renovated unit","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e5c809c6897ac241ae68d82d","quote":"Bij elke aanvraag [3 van een stedenbouwkundige vergunning]3 met betrekking tot een nieuwe, [3 , met nieuw gelijkgestelde]3 zwaar gerenoveerde of eenvoudig gerenoveerde EPB-eenheid, moet een EPB-voorstel [3 en het rekenbestand]3 worden gevoegd."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e5c809c6897ac241ae68d82d","quote":"de EPB-adviseur voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e5c809c6897ac241ae68d82d","quote":"de architect of de EPB-adviseur als hij door de aangever aangewezen wordt, voor de eenvoudig gerenoveerde EPB-eenheden;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e5c809c6897ac241ae68d82d","quote":"de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e5c809c6897ac241ae68d82d","quote":"maakt de EPB-adviseur het EPB-voorstel voor de eenvoudig gerenoveerde EPB-eenheid op ingeval een eenvoudig gerenoveerde EPB-eenheid zich in [1 dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4]1 bevindt als een nieuwe"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ac39b592d8d45d118e409d36","quote":"maakt de [5 EPB-deskundige]5 het EPB-voorstel voor de eenvoudig gerenoveerde EPB-eenheid op"}],"actor":{"text":"Permit applicant (declarant) and the person drawing up the EPB proposal: EPB adviser, architect or the declarant itself.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Attach an EPB proposal and calculation file to the urban planning permit application.","evidenceIds":["e1"]},"conditions":[{"text":"Who drafts depends on the category: adviser for new/assimilated/heavily renovated; architect or designated adviser for simply renovated; the declarant where no architect is required.","evidenceIds":["e2","e3","e4"]},{"text":"An adviser drafts the proposal for a simply renovated unit that is in the same application as a new, assimilated or heavily renovated unit.","evidenceIds":["e5"]}],"timing":[{"text":"Future version ('TOEKOMSTIG RECHT', passages p-e5c809… second half and p-ac39b5…): the same duties with 'EPB-deskundige' replacing 'EPB-adviseur'.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.5 §§ 1-3. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints a second version of this article headed 'TOEKOMSTIG RECHT' (future law) in which 'EPB-deskundige' replaces 'EPB-adviseur'; apart from that term the two versions are identical. The footnote for that change (ORD 2024-03-07/16, art. 10) gives 'Inwerkingtreding : 01-04-2024', not 'onbepaald', and other articles printed as current (e.g. art. 2.2.11 § 3) already say 'EPB-deskundige'. Whether the 'EPB-adviseur' or the 'EPB-deskundige' wording is the one in force could not be settled from this copy.","Relevant to design-and-build contractors who file permits; a contractor merely executing works is normally not the declarant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-22af8fb3-1739-4903-9b84-17875f08f863

- inputSha256: `81f319dc0f859e90cbdbfa81db1d71f9f4c712b07d251990990d07a2332c9b73`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-6694aaf38cb603bbefd8627e (context), brussels-air-climate-energy-code-2013/p-65639372adb3b1e8505b3fe5 (cited), brussels-air-climate-energy-code-2013/p-449bb07de393b23eb828903f (context), brussels-air-climate-energy-code-2013/p-bc113754bdb05b02f928567a (context), brussels-air-climate-energy-code-2013/p-4b89a3b5bd347b5ef765b9ee (cited), brussels-air-climate-energy-code-2013/p-6d92a0a1c98e9fac889b245c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-22af8fb3-1739-4903-9b84-17875f08f863","kind":"financial","title":"COBRACE arts. 2.6.1 and 2.6.4: where the EPB declaration shows the art. 2.2.3 § 1 EPB requirements are not met, Brussels Environment imposes on the declarant, up to five years after filing the declaration, an administrative fine (60 euro per W/K insulation shortfall, 60 euro per deviation of 1 m2 for the K level, 2.5 euro per kWh/year primary energy or net need, 4 euro per m3/h ventilation, 0.48 euro per 1,000 Kh per m3 overheating, 125 to 25,000 euro for airtightness and other requirements), only if the total is at least 125 euro; payment ends the possibility of a new fine for the same finding, and a new breach within three years may double the fine","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-65639372adb3b1e8505b3fe5","quote":"legt [2 Leefmilieu Brussel]2 de aangever tot vijf jaar na de indiening van de EPB-aangifte een administratieve boete op voor een bedrag van :"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-65639372adb3b1e8505b3fe5","quote":"60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-65639372adb3b1e8505b3fe5","quote":"4 euro per afwijking van 1 m3/u op het vlak van de ventilatievoorzieningen"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-65639372adb3b1e8505b3fe5","quote":"125 tot 25.000 euro naargelang de afwijking tussen de EPB-vereiste inzake luchtdichtheid en de gemeten luchtdichtheid;"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-65639372adb3b1e8505b3fe5","quote":"Er wordt slechts een boete opgelegd indien de totale berekende administratieve boete krachtens dit artikel ten minste 125 euro bedraagt."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4b89a3b5bd347b5ef765b9ee","quote":"De betaling van de administratieve boete maakt een einde aan de mogelijkheid om een nieuwe boete op te leggen"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4b89a3b5bd347b5ef765b9ee","quote":"Wordt er opnieuw een geval van gebrek aan inachtneming vastgesteld binnen de drie jaar vanaf de datum van het document zoals bedoeld in de artikelen 2.6.1, 2.6.2 of 2.6.3, dan kan het bedrag van de boete worden verdubbeld."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-65639372adb3b1e8505b3fe5","quote":"60 euro per afwijking van 1 m2 op het vlak van niveau K"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-65639372adb3b1e8505b3fe5","quote":"[3 2,5]3 euro per afwijking van 1 kWh/jaar op het vlak van de totale primaire energie"}],"actor":{"text":"The EPB declarant (normally the building owner or developer, not the executing contractor).","evidenceIds":["e1"]},"action":{"text":"Is fined by Brussels Environment for EPB requirements not met according to the EPB declaration.","evidenceIds":["e1"]},"conditions":[{"text":"Only if the total calculated fine is at least 125 euro.","evidenceIds":["e5"]},{"text":"Payment ends further fines for the same finding; a repeat within three years may double the amount.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Up to five years after filing the EPB declaration.","evidenceIds":["e1"]}],"quantities":[{"text":"60 euro per W/K insulation; 60 euro per m2 K-level; 2.5 euro per kWh/year primary energy (the '2,5' amount is bracketed in the copy); 4 euro per m3/h ventilation; 125 to 25,000 euro for airtightness.","evidenceIds":["e2","e8","e9","e3","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.6.1 and 2.6.4 §§ 3-4. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Overheating (0.48 euro per 1,000 Kh per m3) and net-need amounts are in the same list and are not separately quoted.","Contractual recourse by the declarant against a contractor whose execution caused the shortfall is a private-law matter not covered here; Flie should not compute fines.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-2c6ed5b4-f27d-4102-8512-fc59d313b443

- inputSha256: `7de073cec733f835689c33d226eb3351e4c564b54295cb1c6e2b6b335377ac3d`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-8ebe76771f44c018cc6fdc8b (context), brussels-air-climate-energy-code-2013/p-e68e9180300eee005e8492eb (cited), brussels-air-climate-energy-code-2013/p-a3fdfda5975c777093816190 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2c6ed5b4-f27d-4102-8512-fc59d313b443","kind":"obligation","title":"COBRACE art. 2.4.2 § 3: where the person for whose account the works are carried out is a public administration, new EPB units have met the 'zero energy' EPB requirements since 1 January 2019; from 31 December 2026 new EPB units belonging to, used by or intended for public authorities must meet the zero-emission EPB requirements and be equipped with appropriate solar energy production systems","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e68e9180300eee005e8492eb","quote":"Wanneer de persoon voor wiens rekening de werken worden uitgevoerd een openbaar bestuur is, beantwoorden de nieuwe EPB-eenheden vanaf 1 januari 2019 aan de EPB-eisen van \" zero energieverbruik \"."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e68e9180300eee005e8492eb","quote":"Vanaf 31 december 2026 moeten nieuwe EPB-eenheden die toebehoren aan de overheden, of worden gebruikt door ��n of meerdere overheden of daarvoor zijn bestemd, voldoen aan de EPB-eisen zero-emissie en met passende productiesystemen van zonne-energie zijn uitgerust.]1"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e68e9180300eee005e8492eb","quote":"(1)<ORD 2024-03-07/16, art. 48, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"Public clients commissioning new buildings in Brussels and the design-and-build teams executing them.","evidenceIds":["e1","e2"]},"action":{"text":"New EPB units must meet zero-energy requirements and, from 31 December 2026, zero-emission requirements with solar production.","evidenceIds":["e1","e2"]},"timing":[{"text":"Zero energy since 1 January 2019; zero emission plus solar from 31 December 2026 (paragraph inserted by the ordinance of 7 March 2024, in force 1 April 2024).","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.4.2 § 3. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The 31 December 2026 date is 22 days after the 2026-12-09 research date; whether it applies by permit application date or completion date is not stated in the passage.","Relevant to public tenders; Flie stores no EPB values and must not mark a project as compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3be68494-db6f-409b-9a07-a5350f23ec74

- inputSha256: `a86b85440bfdfb0cb0f6d0c82e84c1be9fcde8f73d035b1879aaa213d46e95c4`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-5bce9dee6506e5425770c6ca (context), brussels-air-climate-energy-code-2013/p-483b83aea2c3bb683c206722 (cited), brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (context), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (cited), brussels-air-climate-energy-code-2013/p-0a18e3c4040fc7d363f5d4ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3be68494-db6f-409b-9a07-a5350f23ec74","kind":"definition","title":"COBRACE art. 2.1.1, 3° to 5° (current version): an EPB unit is 'new' when it is the subject of building works requiring an urban planning permit; 'assimilated to new' when works at least partly subject to a permit cover at least 75% of its heat-loss surface (construction and/or demolition-reconstruction) and include works on the technical installations; 'heavily renovated' when such works affect the energy performance of at least 50% of its heat-loss surface and include works on the technical installations; 'simply renovated' when permit works affect the energy performance of its heat-loss surface without meeting the heavy-renovation criteria","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"\" Nieuw \" : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"\"Met nieuw gelijkgesteld\": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie be�nvloeden"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.\nDeze criteria kunnen nader bepaald worden door de Regering;]7"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie be�nvloeden"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie be�nvloeden"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9ee1ef4f2da877d54fb5c987","quote":"\" Warmteverliesoppervlakte \" : de som van alle wanden die het beschermd volume scheiden van het buitenklimaat, van de grond en van een aanpalende ruimte die niet tot het beschermd volume behoort"}],"actor":{"text":"Declarant, architect, EPB adviser and contractor qualifying works on an EPB unit in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Classify each EPB unit under permit as new, assimilated to new, heavily renovated or simply renovated, which decides the EPB requirements and procedure.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"Assimilated to new: works on at least 75% of the heat-loss surface plus works on the technical installations.","evidenceIds":["e2","e3","e4"]},{"text":"Heavily renovated: works affecting energy performance on at least 50% of the heat-loss surface plus works on the technical installations.","evidenceIds":["e5"]},{"text":"Simply renovated: works on the heat-loss surface affecting energy performance that do not meet the heavy-renovation criteria.","evidenceIds":["e6","e7"]},{"text":"Heat-loss surface: all walls separating the protected volume from outside air, the ground and adjacent spaces outside the protected volume.","evidenceIds":["e8"]}],"timing":[{"text":"Point 3°/1 (assimilated to new) was inserted by the ordinance of 7 March 2024 (marker 7, in force 1 April 2024 according to the footnotes in the neighbouring passage).","evidenceIds":["e2"]}],"quantities":[{"text":"75% and 50% of the heat-loss surface.","evidenceIds":["e3","e5"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 3°, 3°/1, 4°, 5° and 27° (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The government may specify the criteria further; the implementing decrees were not read.","Passages p-d0c231e97ab1819000d6f76a and p-0b8eb5a8282093dd262f3c14 repeat the same points in the 'TOEKOMSTIG RECHT' version of art. 2.1.1 with the same wording; they are not cited separately.","Flie could let the office record the qualification the EPB adviser gave a unit; Flie must not compute it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3d963930-5338-4934-a2a7-29c91344ad93

- inputSha256: `31fa9526fd7a6fd883d7cd4e75e85ce53c178e65c97a576dffaa0c3826362e7d`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-449bb07de393b23eb828903f (context), brussels-air-climate-energy-code-2013/p-19bb691d03dad5d8c7a61eb0 (cited), brussels-air-climate-energy-code-2013/p-91b2bbddf0c10c224debc303 (cited), brussels-air-climate-energy-code-2013/p-bc113754bdb05b02f928567a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d963930-5338-4934-a2a7-29c91344ad93","kind":"financial","title":"COBRACE arts. 2.6.2 and 2.6.2/1: for technical installations not classified under the environmental permit ordinance, Brussels Environment fines the person who must meet the EPB requirements for the installation 125 to 25,000 euro (depending on power and gap) where the maintenance or check document under art. 2.2.17 shows a breach of the art. 2.2.15 requirements other than those of art. 2.6.5, g), up to five years after the filing of the document; where the EPB declaration, certificate or check document shows breach of the art. 2.2.28 boiler obligations, the fine is 3,000 to 125,000 euro per boiler placed according to its power, up to five years after the finding","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"de persoon die [1 deze EPB-eisen]1 voor de betrokken technische installatie in acht moet nemen [1 , tot vijf jaar na de [3 indiening]3 van het document,]1 een [3 administratieve boete]3 op van 125 tot 25.000 euro naargelang het vermogen van de betrokken installaties"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"het document opgemaakt na afloop van het [1 ...]1 onderhoud en de controle bedoeld in artikel 2.2.17 aan het licht brengt dat de EPB-eisen bedoeld in artikel 2.2.15"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"blijkt dat de in artikel 2.2.28 bedoelde verplichtingen niet zijn nageleefd, legt Leefmilieu Brussel de persoon die deze verplichtingen moet naleven, tot vijf jaar na deze vaststelling een administratieve boete op van 3.000 tot 125.000 euro per geplaatste ketel naargelang haar vermogen."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"(1)<Ingevoegd bij ORD 2024-03-07/16, art. 62, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"andere dan deze bedoeld in artikel 2.6.5, g),"}],"actor":{"text":"The person who must meet the EPB requirements or the art. 2.2.28 obligations for a technical installation (the text does not say whether this is the owner or the installer).","evidenceIds":["e1","e3"]},"action":{"text":"Is fined by Brussels Environment when a check document, EPB declaration or certificate shows the breach.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only installations not classified under art. 4 of the environmental permit ordinance of 5 June 1997.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 2.6.2 does not cover the art. 2.2.15 EPB requirements referred to in art. 2.6.5, g) (criminal provision).","evidenceIds":["e6"]}],"timing":[{"text":"Up to five years after the document or finding; art. 2.6.2/1 in force since 1 April 2024.","evidenceIds":["e1","e3","e5"]}],"quantities":[{"text":"125 to 25,000 euro (art. 2.6.2); 3,000 to 125,000 euro per boiler placed (art. 2.6.2/1).","evidenceIds":["e1","e3"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.6.2 and 2.6.2/1. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Who 'must comply' with art. 2.2.28 is not defined in these passages; whether an installer can be fined alongside the owner was not verified.","Art. 2.6.5 (criminal penalties) is now numbered 1° to 18° in this copy, so the reference 'artikel 2.6.5, g)' no longer matches a lettered point; it appears to correspond to 7° (art. 2.2.15 requirements whose breach can cause danger or nuisance to the environment and health), but that was not verified.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3e52295f-bad5-4b35-a642-dae67f0ab972

- inputSha256: `fce30352391e450d451717f70a8d1aa34e124c266e7ec276f8720e48dd7c4982`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-d0985d6a6d45769ab225a70a (context), brussels-air-climate-energy-code-2013/p-26e2a4273e7da018681731d0 (cited), brussels-air-climate-energy-code-2013/p-1dfd44d16140fb54ded6604c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3e52295f-bad5-4b35-a642-dae67f0ab972","kind":"exception","title":"COBRACE art. 2.2.1: the energy performance chapter applies to all EPB units of a building in which energy is used to condition the indoor climate, except existing places of worship, EPB units for agricultural, industrial or artisanal activities or storage with a low energy demand as defined by the government, stand-alone buildings with a gross floor area below 50 m² unless they contain a dwelling unit, temporary constructions permitted for two years or less, and residential buildings used or meant to be used less than four months a year outside winter","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"Onderhavig hoofdstuk is van toepassing op alle EPB-eenheden van een gebouw waarin energie wordt gebruikt om het binnenklimaat te regelen, met uitzondering van :"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"1� de [3 bestaande]3 lokalen gebruikt als erkende plaatsen voor erediensten en zedenleer;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"EPB-eenheden bestemd voor landbouw-, industri�le of artisanale activiteiten of bestemd voor opslag, bewaring]2, wanneer deze [2 EPB-eenheden een lage energiebehoefte]2 hebben, zoals gedefinieerd door de Regering;]1"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"de alleenstaande gebouwen met een [3 bruto]3 oppervlakte van minder dan 50 m2 tenzij ze een EPB-eenheid bevatten die als wooneenheid wordt bestemd;"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"de voorlopige constructies vergund voor een gebruiksduur van twee jaar of minder;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"de residenti�le gebouwen die worden gebruikt of bestemd zijn om voor minder dan vier maanden per jaar buiten de winterperiode te worden gebruikt."}],"actor":{"text":"EPB units of Brussels buildings in which energy is used to condition the indoor climate.","evidenceIds":["e1"]},"action":{"text":"Fall under the EPB chapter of the Code unless one of the listed exclusions applies.","evidenceIds":["e1"]},"exceptions":[{"text":"Existing places of recognised worship and secular moral assistance.","evidenceIds":["e2"]},{"text":"Agricultural, industrial, artisanal or storage EPB units with a low energy demand as defined by the government.","evidenceIds":["e3"]},{"text":"Stand-alone buildings below 50 m² gross unless they contain a dwelling unit.","evidenceIds":["e5"]},{"text":"Temporary constructions permitted for two years or less.","evidenceIds":["e6"]},{"text":"Residential buildings used less than four months a year outside the winter period.","evidenceIds":["e7"]}],"quantities":[{"text":"50 m² gross area; two years; four months.","evidenceIds":["e5","e6","e7"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.1. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","'Low energy demand' is defined by government decree, not read. Site huts and temporary site offices may fall under the temporary-construction exclusion only if permitted for two years or less; that was not checked against the permit rules.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd

- inputSha256: `8d6959725a1fa406664bccce4ac2c591f388b57cd809cf294de12be33d1e77bd`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-8d0cf4dedf8512d0ccad99de (context), brussels-air-climate-energy-code-2013/p-0634cd19e3681d8de4af853d (cited), brussels-air-climate-energy-code-2013/p-7fc381cf4484761ac2c48e5c (cited), brussels-air-climate-energy-code-2013/p-7761f05bd798495dcfdd783f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd","kind":"prohibition","title":"COBRACE art. 2.2.28 § 1: every liquid-fuel boiler installed from 1 June 2025 (the word before the date is garbled in the saved copy, so 'from' or 'after' is not settled) must run exclusively on a renewable liquid fuel (made exclusively from biomass and meeting sustainability criteria) and have a thermal efficiency and particle emissions equivalent to gas condensing boilers; the government sets derogation criteria where compliance is technically, economically or functionally not feasible, requests go to Brussels Environment, and appeal lies to the Environment College within thirty working days","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"Elke verwarmingsketel aangedreven met vloeibare brandstof die nss 1 juni 2025 wordt ge"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"hij wordt uitsluitend aangedreven door een hernieuwbare vloeibare brandstof; en"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"zijn thermisch rendement en zijn deeltjesuitstoot zijn gelijkwaardig aan die van gascondensatieketels."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"een vloeibare brandstof voor verwarming die uitsluitend gemaakt is op basis van biomassa en die voldoet aan de duurzaamheidscriteria"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De Regering bepaalt de afwijkingscriteria, wanneer de naleving van de in de voorgaande paragrafen genoemde voorwaarden technisch, economisch of functioneel niet haalbaar is]2."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De verzoeken tot afwijking worden bij Leefmilieu Brussel ingediend."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"het beroep dient binnen dertig werkdagen na de ontvangst van de kennisgeving van de beslissing of na het verstrijken van de termijn om een uitspraak te doen aan het Milieucollege te worden gericht per aangetekend schrijven ;"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-7fc381cf4484761ac2c48e5c","quote":"(2)<ORD 2024-03-07/16, art. 45, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"Installers and owners placing liquid-fuel (oil) boilers in Brussels.","evidenceIds":["e1"]},"action":{"text":"Install only liquid-fuel boilers that run exclusively on renewable liquid fuel and match gas condensing boilers in efficiency and particle emissions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Renewable liquid fuel: heating fuel made exclusively from biomass meeting the sustainability criteria.","evidenceIds":["e4"]}],"exceptions":[{"text":"Derogation granted by Brussels Environment under government criteria where compliance is technically, economically or functionally not feasible.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Boilers installed from 1 June 2025 (the copy reads 'nss', apparently 'vanaf' with lost characters).","evidenceIds":["e1"]},{"text":"Appeal to the Environment College by registered letter within thirty working days.","evidenceIds":["e7"]},{"text":"Wording from the ordinance of 7 March 2024 (in force 1 April 2024).","evidenceIds":["e8"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.28 §§ 1 and 2. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The footnotes for art. 2.2.28 are in the next passage p-7fc381cf4484761ac2c48e5c (context).","Fines for breaches are in art. 2.6.2/1 (separate proposition). Flie must not block a quote for an oil boiler; it may show the rule with its source as information.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e

- inputSha256: `8eafb34db382901795f13a60d2874c64ccb69f7838940df959821b3ed474963f`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-c3eeee1ed92ccf89523e8a19 (context), brussels-air-climate-energy-code-2013/p-5fa5fc6e4a25dd0246870a0e (cited), brussels-air-climate-energy-code-2013/p-8370bc61bc79b883f4bbefa9 (context), brussels-air-climate-energy-code-2013/p-bdb5ca319102f305c092fca8 (cited), brussels-air-climate-energy-code-2013/p-6cc1afaef22c59eee8353d41 (cited), brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (cited), brussels-air-climate-energy-code-2013/p-84a1d8c74795ebf43f2e33cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e","kind":"obligation","title":"COBRACE arts. 2.2.8 to 2.2.10: at the latest eight days before works start the declarant sends the notice of start of works and the calculation file (to Brussels Environment, or to the permitting authority for simply renovated units); the declarant gives the EPB adviser or architect all data, and the adviser has free access to the site; once works start the adviser or architect recalculates and warns the declarant when execution departs from the EPB calculation, records on site the measures taken to meet the EPB requirements and, after completion, draws up the EPB declaration matching reality; the adviser, the architect or (for a simply renovated unit exempt from an architect) the declarant keeps the data and calculation files for five years from sending the declaration","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5fa5fc6e4a25dd0246870a0e","quote":"Uiterlijk acht dagen voor het begin van de werkzaamheden, verstuurt de aangever [3 schriftelijk]3 de kennisgeving van het begin van de werkzaamheden [3 en het rekenbestand]3 naar [2 Leefmilieu Brussel]2 voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in � 4 bedoelde geval,]1 of naar de vergunningverlenende overheid voor de eenvoudig gerenoveerde EPB-eenheden"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-bdb5ca319102f305c092fca8","quote":"De EPB-adviseur heeft vrij toegang tot de werf."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"De aangever informeert de EPB-adviseur of de architect over alle gegevens die hij nodig heeft voor de berekening van de energieprestatie en de follow-up van de EPB-eisen, op basis waarvan deze laatste een berekening maakt die hij aan de aangever bezorgt v��r het begin van de werf."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"Zodra de werkzaamheden aanvangen en de EPB-adviseur of de architect tijdens de uitvoering van het project vaststelt dat dit afwijkt van de EPB-eisen zoals berekend v��r het begin van de werkzaamheden, maakt hij een nieuwe berekening en verwittigt hij de aangever."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"De EPB-adviseur of de architect evalueert en neemt op de plaats van de werkzaamheden akte van de maatregelen die getroffen worden om aan de EPB-eisen te voldoen en die nodig zijn voor het opstellen van de EPB-aangifte."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"bewaart de gegevens en vaststellingen die nodig zijn voor de berekening, de technische rechtvaardigingen en de rekenbestanden gedurende een termijn van vijf jaar, te rekenen vanaf de verzending van de EPB-aangifte."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-480c8c445af5c648fba1ccdc","quote":"Zodra de werkzaamheden aanvangen en de [5 EPB-deskundige]5 of de architect tijdens de uitvoering van het project vaststelt"}],"actor":{"text":"Declarant, EPB adviser or architect on a Brussels EPB site.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Notify the start of works at least eight days ahead; supply data; let the adviser on site; recalculate on deviations; record measures on site; draw up the EPB declaration after completion; keep files for five years.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"Notice of start: at the latest eight days before works begin.","evidenceIds":["e1"]},{"text":"Retention: five years from sending the EPB declaration.","evidenceIds":["e7"]},{"text":"Future version of art. 2.2.10 (p-480c8c…): same duties with 'EPB-deskundige'.","evidenceIds":["e8"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.2.8 § 1, 2.2.9 § 3 and 2.2.10 §§ 1-5. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints a second version of arts. 2.2.8 and 2.2.10 headed 'TOEKOMSTIG RECHT' (future law) in which 'EPB-deskundige' replaces 'EPB-adviseur'; apart from that term the two versions are identical. The footnote for that change (ORD 2024-03-07/16, art. 10) gives 'Inwerkingtreding : 01-04-2024', not 'onbepaald', and other articles printed as current (e.g. art. 2.2.11 § 3) already say 'EPB-deskundige'. Whether the 'EPB-adviseur' or the 'EPB-deskundige' wording is the one in force could not be settled from this copy.","Arts. 2.2.8 (p-5fa5fc6e4a25dd0246870a0e) and 2.2.9 (p-bdb5ca319102f305c092fca8) are context passages outside the assigned packages.","Possible Flie function (REG-4819b631): per site, collect the technical sheets and photos the adviser asks for during the works and let the office note the date the start notice was sent; Flie does not calculate EPB and must not show the site as EPB-compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-71b090da-6c31-4634-9fd3-2021da923625

- inputSha256: `65d9a8507f9f0c3ecdf932e86c54157eb6d6b6c181e6a563076bf17e9012651a`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-483b83aea2c3bb683c206722 (context), brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (cited), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (cited), brussels-air-climate-energy-code-2013/p-0a18e3c4040fc7d363f5d4ae (context), brussels-air-climate-energy-code-2013/p-d0c231e97ab1819000d6f76a (context), brussels-air-climate-energy-code-2013/p-f72e9d8bb406563a4a98dd5e (cited), brussels-air-climate-energy-code-2013/p-0b8eb5a8282093dd262f3c14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71b090da-6c31-4634-9fd3-2021da923625","kind":"definition","title":"COBRACE art. 2.1.1, 9°, 10°, 15°, 18° and 39° (current version): the EPB declaration describes the measures carried out on site to meet the EPB requirements and determines by calculation whether they are met; the declarant is the person bound to meet the EPB requirements in whose name and for whose account the works are carried out; the EPB adviser is approved to draw up the EPB proposal, the notice of start of works and the EPB declaration; the EPB controller is an approved person checking technical installations; the 'installateur HE' places renewable-energy systems such as biomass boilers, PV or solar thermal, shallow geothermal systems, wind turbines or heat pumps; in the future version the EPB adviser becomes the 'EPB-deskundige'","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-3f1e6a806880c00e6b194740","quote":"\" EPB-aangifte \" : het document dat de [3 op werf uitgevoerde maatregelen, met het oog op de naleving van de EPB-eisen beschrijft,]3 en dat door berekening bepaalt of die eisen [3 al dan niet]3 nageleefd zijn;"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-3f1e6a806880c00e6b194740","quote":"\" Aangever \" : natuurlijke of rechtspersoon die ertoe gehouden is de EPB-eisen na te leven en in wiens naam en voor wiens rekening de bouwwerkzaamheden of de renovatie worden uitgevoerd;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-3f1e6a806880c00e6b194740","quote":"\" EPB-adviseur \" : natuurlijke of rechtspersoon erkend om het EPB-voorstel, de kennisgeving van het begin van de werkzaamheden en de EPB-aangifte op te maken;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-3f1e6a806880c00e6b194740","quote":"EPB-controleur]8\" : erkende natuurlijke persoon, [3 ...]3 [7 of rechtspersoon]7 belast met de controle van technische installaties;"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9ee1ef4f2da877d54fb5c987","quote":"\" Installateur HE \" : [2 natuurlijke of rechtspersoon]2 belast met het plaatsen van systemen voor het gebruik van energie geproduceerd op basis van hernieuwbare energiebronnen zoals verwarmingsketels en kachels op biomassa, fotovolta"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-f72e9d8bb406563a4a98dd5e","quote":"[8 \"EPB-deskundige\": natuurlijke of rechtspersoon erkend om, naargelang het geval, het EPB-voorstel, de kennisgeving van het begin van de werkzaamheden, de EPB-aangifte, het samenvattend rapport, het EPB-certificaat of het EPB-certificaat openbaar gebouw op te stellen; waarbij de Regering de voorwaarden van zijn actieterrein preciseert]8"}],"actor":{"text":"Parties to EPB works in Brussels: the declarant (building owner or client), the EPB adviser, the EPB controller and the 'installateur HE'.","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"These definitions allocate EPB roles: the declarant must meet the EPB requirements; the approved adviser draws up the EPB documents; the controller checks technical installations; the HE installer places renewable systems.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"Future version ('TOEKOMSTIG RECHT', date not set): point 15° defines an 'EPB-deskundige' who draws up the EPB proposal, start notice, EPB declaration, summary report, EPB certificate or public-building certificate.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 9°, 10°, 15°, 18° and 39°. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints a second version of this article headed 'TOEKOMSTIG RECHT' (future law) whose changes enter into force on a date not yet set ('Inwerkingtreding : onbepaald'); the proposition separates what the current version says from that future text.","The contractor carrying out the works is not the declarant unless the works are done in its own name and for its own account.","Point 18° in the current version shows marker 8 ('EPB-controleur'), and other articles (e.g. art. 2.2.11 § 3) already use 'EPB-deskundige'; the exact switch-over dates between adviser and expert were not resolved from this copy.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8608fc91-1059-4f21-9d04-12ca87e8d7cf

- inputSha256: `fe99b13892161570c0314e358beb6a2f7778a71b0a1ffce0b4bd4e6eab9e90a1`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-cf5f118747aba3091f0a8aa2 (context), brussels-air-climate-energy-code-2013/p-daf1d9468df417740f8d87f8 (cited), brussels-air-climate-energy-code-2013/p-78a0d187cd956a6a0405c235 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8608fc91-1059-4f21-9d04-12ca87e8d7cf","kind":"threshold","title":"COBRACE art. 2.2.4/1: the EPB certificate gives reference values to compare a unit's energy performance with units of the same use, recommendations for cost-effective improvement and reduction of operational greenhouse-gas emissions (except for units meeting the requirements for new units), an energy-use indicator in kWh/m² per year and at least a renewable-energy percentage and a CO2 indicator in kgCO2/m² per year; it is valid for at most ten years","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-daf1d9468df417740f8d87f8","quote":"Het EPB-certificaat bevat referentiewaarden op basis waarvan de belanghebbenden de energieprestatie van de EPB-eenheid kunnen bekijken en deze kunnen vergelijken met die van andere EPB-eenheden met dezelfde bestemming."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-daf1d9468df417740f8d87f8","quote":"Het EPB-certificaat geeft ook aanbevelingen voor de rendabele verbetering van de energieprestatie en de vermindering van de operationele broeikasgasemissies van de EPB-eenheid, behalve voor de EPB-eenheden die voldoen aan de EPB-eisen voor nieuwe EPB-eenheden."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-daf1d9468df417740f8d87f8","quote":"Het EPB-certificaat bevat nog andere indicatoren, zoals ten minste een indicator voor hernieuwbare energie in percentage en een indicator voor de CO2-uitstoot in kgCO2/m2 per jaar."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-daf1d9468df417740f8d87f8","quote":"De geldigheidsduur van het EPB-certificaat is maximaal tien jaar."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-daf1d9468df417740f8d87f8","quote":"(1)<Ingevoegd bij ORD 2024-03-07/16, art. 20, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-daf1d9468df417740f8d87f8","quote":"De energieprestatie van een EPB-eenheid wordt uitgedrukt door een indicator voor het energieverbruik in kWh/m2 per jaar."}],"actor":{"text":"EPB certificate for a Brussels EPB unit (drawn up by an approved expert).","evidenceIds":["e1"]},"action":{"text":"Contains reference values, improvement recommendations and energy, renewable and CO2 indicators.","evidenceIds":["e1","e2","e3","e6"]},"exceptions":[{"text":"No improvement recommendations for units meeting the requirements for new units.","evidenceIds":["e2"]}],"timing":[{"text":"Valid for at most ten years; article in force from 1 April 2024.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Maximum validity ten years.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.4/1. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Recommendations in an existing certificate may be useful context for a renovation quote; Flie should not compute or restate certificate values.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-air-climate-energy-code-2013 p-785aa806d78647066b41ea03 (context by lk-1912c637-a43f-4f8c-a1db-d0df97d50ed9)

```text
Art. 2.2.4/5. TOEKOMSTIG RECHT.
[1 � 1. Energiebesparende werkzaamheden worden uitgevoerd opdat de EPB-eenheid voldoet aan de EPB-eisen bedoeld in artikel 2.2.3, � 2, op basis van de indicatoren van het geldige EPB-certificaat.
� 2. De naleving van de in paragraaf 1 bedoelde verplichting valt onder de verantwoordelijkheid van:
1� de titularis(sen) van een zakelijk recht op de EPB-eenheid; en;
2� de vereniging van de mede-eigenaars wanneer het samenvattend rapport bedoeld in artikel 2.2.4/3, � 2, 3� elementen in de gemeenschappelijke delen heeft ge�dentificeerd die de energieprestatie kunnen be�nvloeden.
Wanneer niet aan de EPB-eisen bedoeld in artikel 2.2.3, � 2, is voldaan, wordt de vereniging van de mede-eigenaars geacht haar verplichting niet te zijn nagekomen. Ze kan dit vermoeden omkeren door aan te tonen dat zij de nodige zorgvuldigheid heeft betracht en dat zij geen enkele fout heeft begaan.
Voor de in het eerste lid, 1�, beoogde personen, indien overeenkomstig deze paragraaf, meerdere personen door deze verplichting zijn gebonden, is hun aansprakelijkheid hoofdelijk.
Indien de vereniging van mede-eigenaars geen rechtspersoonlijkheid heeft, rust deze verplichting hoofdelijk op alle mede-eigenaars.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 25, 017; Inwerkingtreding : onbepaald >
Onderafdeling 2. [1 - Procedure bij aanvraag van een stedenbouwkundige vergunning]1
----------
(1)<ORD 2024-03-07/16, art. 26, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-e5c809c6897ac241ae68d82d (cited by lk-1912c637-a43f-4f8c-a1db-d0df97d50ed9)

```text
Art. 2.2.5.� 1. Bij elke aanvraag [3 van een stedenbouwkundige vergunning]3 met betrekking tot een nieuwe, [3 , met nieuw gelijkgestelde]3 zwaar gerenoveerde of eenvoudig gerenoveerde EPB-eenheid, moet een EPB-voorstel [3 en het rekenbestand]3 worden gevoegd. [3 ...]3.
� 2. Het EPB-voorstel wordt opgemaakt door :
1� de EPB-adviseur voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2� de architect of de EPB-adviseur als hij door de aangever aangewezen wordt, voor de eenvoudig gerenoveerde EPB-eenheden;
3� de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect.
� 3. In afwijking van de vorige paragraaf, maakt de EPB-adviseur het EPB-voorstel voor de eenvoudig gerenoveerde EPB-eenheid op ingeval een eenvoudig gerenoveerde EPB-eenheid zich in [1 dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4]1 bevindt als een nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheid [1 ...]1.
� 4. Op vraag van de EPB-adviseur of van de architect, verstrekt [2 Leefmilieu Brussel]2 een advies over de keuze van de kwalificatie van de bestemming en de aard van de werken die aan de EPB-eenheid gegeven worden.
� 5. Indien uit het EPB-voorstel blijkt dat de [3 EPB-eenheden waarvoor een stedenbouwkundige vergunning wordt aangevraagd, onderworpen zijn aan de EPB-eisen bedoeld in artikel 2.2.3, � 1]3, informeert de vergunningverlenende overheid [2 Leefmilieu Brussel]2 over de aard van de werken in de [4 aanvraag van een stedenbouwkundige vergunning]4.
[3 � 6. De Regering specificeert de inhoud van het EPB-voorstel. Ze kan de inhoud van het EPB-voorstel aanpassen volgens het belang van de werkzaamheden, de omvang en de bestemming van de EPB-eenheid.]3
----------
(1)<ORD 2018-07-23/10, art. 7, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 27, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.5.TOEKOMSTIG_RECHT.
� 1. Bij elke aanvraag [3 van een stedenbouwkundige vergunning]3 met betrekking tot een nieuwe, [3 , met nieuw gelijkgestelde]3 zwaar gerenoveerde of eenvoudig gerenoveerde EPB-eenheid, moet een EPB-voorstel [3 en het rekenbestand]3 worden gevoegd. [3 ...]3.
� 2. Het EPB-voorstel wordt opgemaakt door :
1� de [5 EPB-deskundige]5 voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2� de architect of de [5 EPB-deskundige]5 als hij door de aangever aangewezen wordt, voor de eenvoudig gerenoveerde EPB-eenheden;
3� de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect.
```

### brussels-air-climate-energy-code-2013 p-ac39b592d8d45d118e409d36 (cited by lk-1912c637-a43f-4f8c-a1db-d0df97d50ed9)

```text
� 3. In afwijking van de vorige paragraaf, maakt de [5 EPB-deskundige]5 het EPB-voorstel voor de eenvoudig gerenoveerde EPB-eenheid op ingeval een eenvoudig gerenoveerde EPB-eenheid zich in [1 dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4]1 bevindt als een nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheid [1 ...]1.
� 4. Op vraag van de [5 EPB-deskundige]5 of van de architect, verstrekt [2 Leefmilieu Brussel]2 een advies over de keuze van de kwalificatie van de bestemming en de aard van de werken die aan de EPB-eenheid gegeven worden.
� 5. Indien uit het EPB-voorstel blijkt dat de [3 EPB-eenheden waarvoor een stedenbouwkundige vergunning wordt aangevraagd, onderworpen zijn aan de EPB-eisen bedoeld in artikel 2.2.3, � 1]3, informeert de vergunningverlenende overheid [2 Leefmilieu Brussel]2 over de aard van de werken in de [4 aanvraag van een stedenbouwkundige vergunning]4.
[3 � 6. De Regering specificeert de inhoud van het EPB-voorstel. Ze kan de inhoud van het EPB-voorstel aanpassen volgens het belang van de werkzaamheden, de omvang en de bestemming van de EPB-eenheid.]3
----------
(1)<ORD 2018-07-23/10, art. 7, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 27, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-0535a6b225d16a5b4ca866d0 (context by lk-1912c637-a43f-4f8c-a1db-d0df97d50ed9)

```text
Art. 2.2.6.
<Opgeheven bij ORD 2024-03-07/16, art. 28, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-6694aaf38cb603bbefd8627e (context by lk-22af8fb3-1739-4903-9b84-17875f08f863)

```text
Art. 2.5.9. [1 De eigenaars en exploitanten van een datacentrum, met een ge�nstalleerd IT-stroomverbruik van ten minste 500 kW, dat zich op het grondgebied van het Brussels Hoofdstedelijk Gewest bevindt, publiceren en delen elk jaar uiterlijk op 31 maart aan Leefmilieu Brussel de nuttige gegevens mee voor rapporteringsdoeleinden onder de voorwaarden van de verordening (EU) 2018/1999 van het Europees Parlement en de Raad van 11 december 2018 inzake de governance van de energie-unie en van de klimaatactie, tot wijziging van Richtlijn 94/22/EG, Richtlijn 98/70/EG, Richtlijn 2009/31/EG, Verordening (EG) nr. 663/2009, Verordening (EG) nr. 715/2009, Richtlijn 2009/73/EG, Richtlijn 2009/119/EG van de Raad, Richtlijn 2010/31/EU, Richtlijn 2012/27/EU, Richtlijn 2013/30/EU en Richtlijn (EU) 2015/652 van de Raad, en tot intrekking van Verordening (EU) nr. 525/2013 of voor statistische, evaluatie- of studiedoeleinden die vereist zijn krachtens Europese of internationale regelgeving.
Deze nuttige gegevens zijn onder meer:
1� het eindenergieverbruik;
2� duurzaamheidsprestatie-indicatoren.
De Regering specificeert de lijst van gegevens en de wijze van verzameling.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 58, 017; Inwerkingtreding : 01-04-2024>
TITEL 6. - Overtredingen en sancties
HOOFDSTUK 1. - Administratieve boeten
```

### brussels-air-climate-energy-code-2013 p-65639372adb3b1e8505b3fe5 (cited by lk-22af8fb3-1739-4903-9b84-17875f08f863)

```text
Art. 2.6.1.Wanneer uit de EPB-aangifte blijkt dat de EPB-eisen bedoeld in [3 artikel 2.2.3, � 1]3 niet zijn nageleefd, legt [2 Leefmilieu Brussel]2 de aangever tot vijf jaar na de indiening van de EPB-aangifte een administratieve boete op voor een bedrag van :
- 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de [3 constructiedelen]3, zoals bepaald in punt 2.1.1 van bijlage [1 2.4]1;
- 60 euro per afwijking van 1 m2 op het vlak van niveau K, zoals bepaald in punt 2.1.2 van bijlage [1 2.4]1;
- [3 2,5]3 euro per afwijking van 1 kWh/jaar op het vlak van de totale primaire energie zoals bepaald in [3 punt 2.2]3 van bijlage [1 2.4]1;
- 4 euro per afwijking van 1 m3/u op het vlak van de ventilatievoorzieningen zoals bepaald in punt 2.4 van bijlage [1 2.4]1;
- 0,48 euro per afwijking van 1.000 Kh per m3 op het vlak van het risico op oververhitting zoals bepaald in punt 2.3 van bijlage [1 2.4]1;
- [3 2,5]3 euro per afwijking van 1 kWh/jaar op het vlak van de nettobehoefte zoals bepaald in punt 2.5 van bijlage [1 2.4]1;
- 125 tot 25.000 euro naargelang de afwijking tussen de EPB-vereiste inzake luchtdichtheid en de gemeten luchtdichtheid;
- 125 tot 25.000 euro in functie van het vermogen van de betrokken installaties en van het verschil tussen de EPB-eisen en de vastgestelde situatie voor wat de andere eisen betreft.
Er wordt slechts een boete opgelegd indien de totale berekende administratieve boete krachtens dit artikel ten minste 125 euro bedraagt.
----------
(1)<ORD 2018-07-23/10, art. 25, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 59, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-449bb07de393b23eb828903f (context by lk-22af8fb3-1739-4903-9b84-17875f08f863, lk-3d963930-5338-4934-a2a7-29c91344ad93)

```text
Art. 2.6.1/1. [1 Wanneer uit het EPB-certificaat blijkt dat de EPB-eisen bedoeld in artikel 2.2.3, � 2, niet zijn nageleefd, legt Leefmilieu Brussel de houder van het EPB-certificaat en, in voorkomend geval, de vereniging van mede-eigenaars tot vijf jaar na de vervaldatum die is vastgesteld in de in artikel 2.2.3, � 2, bedoelde EPB-eis een administratieve boete op voor een bedrag van:
1� 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-delen, zoals bepaald in punt 2.1.1 van bijlage 2.4;
2� 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen zoals bepaald in punt 2.4 van bijlage 2.4;
3� 2,5 euro per afwijking van 1 kWh/jaar op het vlak van de totale primaire energie zoals bepaald in punt 2.2 van bijlage 2.4;
4� 0,48 euro per afwijking van 1.000 Kh per m3 op het vlak van het risico op oververhitting zoals bepaald in punt 2.3 van bijlage 2.4;
5� 2,5 euro per afwijking van 1 kWh/jaar op het vlak van de nettobehoefte zoals bepaald in punt 2.5 van bijlage 2.4.
Er wordt slechts een boete opgelegd indien de totale berekende administratieve boete krachtens dit artikel ten minste 125 euro bedraagt.
Voor de EPB-eenheden in de gebouwencategorie onder bijlage 2.1, 5, a), van dit Wetboek:
1� bij de toepassing van de bedragen vermeld in het eerste lid, 3� en 5�, mag de boete niet hoger zijn dan een bedrag berekend op basis van een verschil in primaire energieverbruik of nettobehoefte van meer dan 125 kWh/m2 per jaar;
2� het eerste lid is niet van toepassing op de naleving van de binnen tien jaar of uiterlijk in 2033 te bereiken EPB-eis als het EPB-certificaat aan de volgende voorwaarden voldoet:
a) het blijkt dat aan de EPB-eis is voldaan; en
b) het is afgegeven na 1 januari 2017; en
c) de vervaldatum is aangegeven om een reden die geen verband houdt met kwaliteitscontrole.
Leefmilieu Brussel mag de administratieve boete, berekend overeenkomstig de voorgaande leden, opleggen en daarbij een onderscheid maken tussen het deel gelijk aan of minder dan de helft van het bedrag van deze boete dat rechtstreeks wordt betaald overeenkomstig artikel 2.6.4 en het deel van de boete dat slechts zal worden betaald overeenkomstig artikel 2.6.4 indien de overtreder nalaat de overtreding geheel of gedeeltelijk in conformiteit te stellen binnen twee jaar na de kennisgeving van het besluit tot oplegging van de administratieve boete. Bij het vastleggen van het bedrag van het eventueel later deel van de boete wordt rekening gehouden met de handelingen en de werkzaamheden die reeds zijn verricht om in conformiteit te stellen. De delen van het boetebedrag worden verdeeld in percentages die bepaald worden volgens het feit of de houder van het zakelijk recht al dan niet de energiekosten van de EPB-eenheid draagt.
In het geval van administratieve boetes in verband met energiewerkzaamheden die samenhangen met het mede-eigendom zullen de mede-eigenaars die te goeder trouw handelen en die met alle rechtsmiddelen zullen aantonen dat ze alle nodige stappen hebben ondernomen om de energierenovatiewerkzaamheden te laten goedkeuren door de vereniging van mede-eigenaars die nodig zijn om het vereiste niveau van het EPB-certificaat te verkrijgen, van rechtswege worden vrijgesteld, elk voor zijn eigen deel indien van toepassing. Elke mede-eigenaar zal echter verantwoordelijk blijven voor het energiegedeelte op het niveau van het EPB-certificaat voor de energiewerkzaamheden die niet gebonden zijn aan het mede-eigendom en die uitsluitend samenhangen met zijn priv�gedeelte.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 60, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-bc113754bdb05b02f928567a (context by lk-22af8fb3-1739-4903-9b84-17875f08f863, lk-3d963930-5338-4934-a2a7-29c91344ad93)

```text
Art. 2.6.3.[1 Wanneer uit de in artikel 2.2.23, � 4, derde lid bedoelde verslagen van het orgaan en van de PLAGE-revisor blijkt dat het orgaan]1 de doelstelling van vermindering van het energieverbruik bepaald overeenkomstig artikel 2.2.23, � 3 niet behaalt, [1 legt Leefmilieu Brussel dit orgaan, tot vijf jaar na de ontvangst van de bovenvermelde verslagen,]1 een administratieve boete op van 0,06 euro per overtollige kWh [1 in primaire energie]1. Op 1 januari van elk jaar, wordt het bedrag van de boete aangepast aan het indexcijfer der consumptieprijzen van het Koninkrijk van de maand december die eraan voorafgaat.
----------
(1)<ORD 2018-07-23/10, art. 27, 007; Inwerkingtreding : 01-11-2018>
```

### brussels-air-climate-energy-code-2013 p-4b89a3b5bd347b5ef765b9ee (cited by lk-22af8fb3-1739-4903-9b84-17875f08f863)

```text
Art. 2.6.4.[2 � 1.]2 [2 Onder voorbehoud van � 2, zijn de artikelen 45, leden 1, 2, 4 en 6 ; 47, 49, 51 en 54, �� 1, 2 en 3]2 [1 van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven en milieuaansprakelijkheid]1 van toepassing op de boeten bedoeld in dit hoofdstuk.
[2 � 2.]2 In afwijking [1 van artikel 45, [2 tweede lid]2 van dat wetboek]1, [2 wordt de geldboete gestort op het rekeningnummer van]2 het Fonds inzake Energiebeleid bedoeld in artikel 2, 16� van de ordonnantie van 12 december 1991 houdende oprichting van begrotingsfondsen en [1 in afwijking van artikel 45, zesde lid van dat wetboek]1 de beslissing om een administratieve boete op te leggen wordt niet meegedeeld aan de Procureur des Konings.
[2 � 3. De betaling van de administratieve boete maakt een einde aan de mogelijkheid om een nieuwe boete op te leggen voor het gebrek aan inachtneming zoals bedoeld in het document of de vaststelling op basis waarvan de boete werd opgelegd.]2
[2 � 4. Wordt er opnieuw een geval van gebrek aan inachtneming vastgesteld binnen de drie jaar vanaf de datum van het document zoals bedoeld in de artikelen 2.6.1, 2.6.2 of 2.6.3, dan kan het bedrag van de boete worden verdubbeld.]2
[3 � 5. In het kader van de verwerking van de administratieve boetes, zoals bedoeld in dit hoofdstuk, kunnen de persoonsgegevens door Leefmilieu Brussel worden verzameld en verwerkt om de niet-naleving van de in artikelen 2.2.3 tot en met 2.2.17/1 en 2.2.28 hernomen verplichtingen te bestraffen:
1� de identiteit van de overtreder (naam, voornaam, hoofdverblijfplaats);
2� het identificatienummer van het Rijksregister van de overtreder, in het kader van een gebruiksvergunning door Leefmilieu Brussel in de zin van artikel 8 van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen;
3� de kadastrale perceelsidentificatie, toegekend overeenkomstig artikel 10 van het koninklijk besluit van 30 juli 2018 betreffende het aanleggen en bijhouden van de kadastrale documentatie en tot vaststelling van de modaliteiten voor het afleveren van kadastrale uittreksels, betreffende de betrokken EPB-eenheid of het betrokken gebouw.
Deze gegevens worden bewaard tot het einde van de in de artikelen 2.6.1, 2.6.1/1 en 2.6.2 bedoelde periode van vijf jaar. In geval van niet-naleving worden deze gegevens bewaard tot het einde van de in artikel 2.6.4, � 4, bedoelde periode van drie jaar, vanaf de bovengenoemde periode van vijf jaar.]3
----------
(1)<ORD 2015-12-18/51, art. 12, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 28, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2024-03-07/16, art. 63, 017; Inwerkingtreding : 01-04-2024>
HOOFDSTUK 2. - Strafrechtelijke sancties
```

### brussels-air-climate-energy-code-2013 p-6d92a0a1c98e9fac889b245c (context by lk-22af8fb3-1739-4903-9b84-17875f08f863)

```text
Art. 2.6.5.Wordt gestraft [1 met de straf voorzien in artikel 31, � 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, hij die :
[5 1�]5 als aangever nalaat een EPB-adviseur aan te wijzen overeenkomstig het voorschrift van artikel 2.2.9, � 1;
[5 2�]5 als aangever nalaat de wijziging mee te delen van de aangever, EPB-adviseur of architect overeenkomstig de voorschriften van artikel 2.2.9, � 2;
[5 3�]5 als aangever de kennisgeving van het begin van de werkzaamheden niet bezorgt overeenkomstig de voorschriften van artikel 2.2.8;
[5 4�]5 als architect [5 of EPB-deskundige]5 de verplichtingen waarin artikel 2.2.10 voorziet of die vastgelegd werden door de Regering krachtens artikel 2.2.10 niet nakomt;
[5 5�]5 als aangever de verplichtingen opgelegd door artikel 2.2.9, � 4 [2 , artikel 2.2.10, �� 1 en 5 en de krachtens artikel 2.2.10, � 6 opgelegde verplichtingen]2 niet nakomt;
[5 6�]5 [5 als aangever, na het verstrijken van de in artikel 2.2.11 bedoelde termijn in gebreke blijft de EPB-aangifte te bezorgen]5;
[5 7�]5 als de persoon die de plicht heeft de verplichting volgens de voorwaarden vastgesteld door de Regering krachtens artikel 2.2.17 niet naleeft [2 of de eisen niet in acht neemt die de Regering heeft vastgesteld krachtens artikel 2.2.15 wat aanleiding kan geven tot gevaren of hinder voor het milieu en de menselijke gezondheid]2;
[5 8�]5 zijnde onderworpen aan de verplichting opgelegd in artikel [5 2.2.13]5, � 1, 1� deze niet naleeft;
[5 9�]5 zijnde onderworpen aan de verplichting opgelegd in artikel [5 2.2.13]5, � 1, 2� deze niet naleeft;
[5 10�]5 zijnde onderworpen aan de verplichting opgelegd in artikel [5 2.2.13]5, � 1, 3� deze niet naleeft;
[5 11�]5 zijnde onderworpen aan de verplichting opgelegd in artikel [5 2.4.11, � 1]5 deze niet naleeft;
[5 12�]5 [5 als aangever, EPB-deskundige of architect een EPB-aangifte opmaakt die niet beantwoordt aan de voorschriften van artikel 2.2.11 of die niet beantwoordt aan de werkelijkheid]5;
[5 13�]5 zijnde onderworpen aan de erkenning bedoeld in artikel 2.5.1. zonder erkenning werkt;
[5 14�]5 als aangever de EPB-adviseur of het kwaliteitscontroleorgaan belet zijn recht op vrije toegang tot de werf uit te oefenen overeenkomstig respectievelijk artikelen 2.2.9, � 3 en 2.5.4;
o) [4 ...]4
[5 15� als EPB-deskundige een EPB-certificaat opmaakt die niet beantwoordt aan de werkelijkheid;]5
[5 16� als architect of EPB-deskundige na het verstrijken van de in artikel 2.2.11 bedoelde termijn in gebreke blijft het rekenbestand te bezorgen;]5
[5 17� als verantwoordelijke voor de naleving van de door de Regering vastgelegde EPB-eisen krachtens artikel 2.2.15, in het geval van technische installaties waarvan de activiteiten zijn ingedeeld krachtens artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, deze niet naleeft;]5
[5 18� als verantwoordelijke voor de naleving van de door de Regering vastgelegde EPB-eisen krachtens artikel 2.2.15, in het geval van technische installaties waarvan de activiteiten zijn ingedeeld krachtens artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, in de vorm en binnen de termijnen die de Regering ingevolge artikel 2.2.17 heeft vastgelegd, het attest van conformiteitsstelling niet indient;]5
```

### brussels-air-climate-energy-code-2013 p-8ebe76771f44c018cc6fdc8b (context by lk-2c6ed5b4-f27d-4102-8512-fc59d313b443)

```text
Art. 2.4.1.[2 � 1. De gewestelijke [3 en lokale]3 overheden kopen alleen gebouwen met een [3 "zero-energieverbruik" v��r 1 januari 2030 en zero-emissie gebouwen nss 1 januari 2030]3, voor zover dit in overeenstemming is met de kosteneffectiviteit, de economische haalbaarheid, de duurzaamheid in een breder verband, de technische geschiktheid, alsmede met de aanwezigheid van voldoende concurrentie [3 ...]3.]2
[3 De gewestelijke en lokale overheden kunnen van het eerste lid afwijken:
1� als ze binnen zeven jaar energiebesparende werkzaamheden uitvoeren om v��r 1 januari 2030 een "zero-energieverbruik" te bereiken en vanaf 1 januari 2030 de zero-emissie te bereiken;
2� wanneer ze van plan zijn het gebouw door te verkopen zonder het voor hun eigen doeleinden te gebruiken;
3� wanneer het gaat om een beschermd gebouw, een op de bewaarlijst ingeschreven gebouw, een gebouw dat deel uitmaakt van een beschermd(e) of op de bewaarlijst ingeschreven site of geheel, in overeenstemming met de bepalingen van titel V van het BWRO.]3
[2 � 2.]2 [3 De gewestelijke en lokale overheden huren alleen gebouwen met een "zero-energieverbruik" v��r 1 januari 2030 en zero-emissie gebouwen nss 1 januari 2030, voor zover dit in overeenstemming is met de kosteneffectiviteit en de technische geschiktheid, alsmede met de aanwezigheid van voldoende concurrentie.
De gewestelijke en lokale overheden kunnen van het eerste lid afwijken:
1� indien de huurovereenkomst als doel heeft binnen zeven jaar energiebesparende werkzaamheden uit te voeren om v��r 1 januari 2030 dit "zero-energieverbruik" te bereiken en vanaf 1 januari 2030 de zero-emissie te bereiken;
2� wanneer het gaat om een beschermd gebouw, een op de bewaarlijst ingeschreven gebouw, een gebouw dat deel uitmaakt van een beschermd(e) of op de bewaarlijst ingeschreven site of geheel, in overeenstemming met de bepalingen van titel V van het BWRO.
Deze paragraaf is van toepassing op huurovereenkomsten die na de inwerkingtreding van deze paragraaf worden gesloten]3.
[3 � 3. De naleving van het vereiste energieprestatieniveau wordt gecontroleerd door middel van de EPB-certificaten.]3
----------
(1)<ORD 2015-12-18/51, art. 6, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2015-12-18/51, art. 7, 004; Inwerkingtreding : 23-01-2016>
(3)<ORD 2024-03-07/16, art. 47, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-e68e9180300eee005e8492eb (cited by lk-2c6ed5b4-f27d-4102-8512-fc59d313b443)

```text
Art. 2.4.2.� 1. De Regering neemt de nodige maatregelen opdat [1 de gebouwen die behoren tot de overheden of]1 die worden gebruikt of bestemd zijn om door de overheden te worden gebruikt een voorbeeldrol zouden spelen op het vlak van energie- en milieuprestatie.
Hiertoe legt zij, voor de in het vorig lid bedoelde gebouwen, strengere EPB-eisen op dan die welke krachtens artikel 2.2.3 van onderhavig Wetboek van toepassing zijn voor de overige gebouwen [1 ...]1.
[1 In afwijking van artikel 2.2.3, � 2, voldoen de EPB-eenheden in de gebouwencategorie van bijlage 2.1, 5, a), en die toebehoren aan een openbaar vastgoedbeheerder minstens aan een primair energieverbruik dat lager ligt of gelijk is aan 150 kWh/m2 per jaar in 2040.
Onverminderd het derde lid, voldoen alle in dat lid bedoelde EPB-eenheden, met uitzondering van EPB-eenheden die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst, die behoren tot dezelfde openbaar vastgoedbeheerder, aan een minimaal primair energieverbruik van minder dan of gelijk aan 100 kWh/m2 per jaar in 2040.]1
� 2. Zodra het beoordelingssysteem van de energie- en milieukwaliteit van de gebouwen bedoeld in artikel 2.2.19 van onderhavig Wetboek ingevoerd is, zal de Regering de energie- en milieuvereisten [1 op basis van dat beoordelingssysteem bepalen]1 van de nieuwe [1 , met nieuw gelijkgestelde gebouwen of]1 die zwaar gerenoveerd worden of door overheden gebruikt zullen worden op basis van dat beoordelingssysteem bepalen.
� 3. Wanneer de persoon voor wiens rekening de werken worden uitgevoerd een openbaar bestuur is, beantwoorden de nieuwe EPB-eenheden vanaf 1 januari 2019 aan de EPB-eisen van " zero energieverbruik ".
[1 Vanaf 31 december 2026 moeten nieuwe EPB-eenheden die toebehoren aan de overheden, of worden gebruikt door ��n of meerdere overheden of daarvoor zijn bestemd, voldoen aan de EPB-eisen zero-emissie en met passende productiesystemen van zonne-energie zijn uitgerust.]1
----------
(1)<ORD 2024-03-07/16, art. 48, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-a3fdfda5975c777093816190 (context by lk-2c6ed5b4-f27d-4102-8512-fc59d313b443)

```text
Art. 2.4.3.De overheden die aan de volgende voorwaarden beantwoorden, moeten een PLAGE uitvoeren overeenkomstig de artikelen 2.2.21 tot 2.2.25 :
a) ze zijn eigenaar en/of betrekken gebouwen die gelegen zijn op het grondgebied van het Gewest en;
b) ofwel vertegenwoordigen die gebouwen samen een totale [1 bruto]1 oppervlakte van 50.000 m2, ofwel zijn ze het bezit van en/of worden ze betrokken door een federale, gewestelijke of gemeenschapsinstantie.
Een van de acties in het kader van het PLAGE die de Regering aan de overheden kan opleggen is het treffen van maatregelen die specifiek de verbetering van de energieprestatie van hun gebouwen beogen en meer bepaald een renovatiepercentage.
----------
(1)<ORD 2024-03-07/16, art. 49, 017; Inwerkingtreding : 01-04-2024>
HOOFDSTUK 2. - Openbare verlichting
```

### brussels-air-climate-energy-code-2013 p-5bce9dee6506e5425770c6ca (context by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

```text
(1)<ORD 2021-06-17/10, art. 17, 012; Inwerkingtreding : 05-07-2021>
```

### brussels-air-climate-energy-code-2013 p-483b83aea2c3bb683c206722 (cited by lk-3be68494-db6f-409b-9a07-a5350f23ec74, lk-71b090da-6c31-4634-9fd3-2021da923625)

```text
Art. 2.1.1.In de zin van onderhavig boek, verstaat men onder :
1� " [7 Energieprestatie]7 " : [7 de evaluatie van]7 de hoeveelheid energie die effectief wordt verbruikt of nodig geacht wordt om te voldoen aan de verschillende behoeften bij een standaard gebruik [7 ...]7, met onder andere verwarming, warm water, koelsysteem, ventilatie en verlichting. [7 Deze evaluatie wordt vertaald]7 in ��n of meer cijfermatige indicatoren die door berekening worden verkregen, [3 uitgevoerd volgens een van de in bijlage 2.1 gedefinieerde berekeningsmethodes]3;
2� " EPB-eenheid " : een verzameling van [1 lokalen in eenzelfde beschermd volume, ontworpen of gewijzigd om afzonderlijk gebruikt te worden]1 en dat beantwoordt aan de definitie van een bestemming vastgelegd door de Regering;
3� " Nieuw " : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;
[7 3� /1 "Met nieuw gelijkgesteld": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:
a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie be�nvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.
Deze criteria kunnen nader bepaald worden door de Regering;]7
4� " Zwaar gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie be�nvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties ;
deze criteria kunnen nader bepaald worden door de Regering ;]3
5� " Eenvoudig gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie be�nvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3
6� " EPB-eisen " : alle voorwaarden waaraan een EPB-eenheid en/of een technische installatie moet voldoen op het vlak van energieprestatie, thermische isolatie, binnenklimaat [7 , ventilatie, gebruikte energiedrager of aardopwarmingsvermogen]7;
[7 6� /1 "Aardopwarmingsvermogen" of "GWP": indicator voor de kwantificering van de potenti�le bijdrage van een EPB-eenheid en/of een technische installatie aan de opwarming van de aarde gedurende hun gehele levenscyclus. Deze indicator wordt berekend volgens een in bijlage 2.1 gedefinieerde berekeningsmethode]7;
7� " Kostenoptimaal niveau " : het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, die worden bepaald aan de hand van de energiegerelateerde investeringskosten en, desgevallend de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de categorie van het desbetreffende gebouw, de opbrengst van de energieproductie) en verwijderingskosten. Het kostenoptimaal niveau ligt binnen het scala van prestatieniveaus waarvoor de berekende kosten-batenanalyse over de geraamde economische levensduur van een gebouw positief is;
8� " Zero energieverbruik " : geen of zeer laag energieverbruik, verkregen dankzij een hoge energie-effici�ntie en die in zeer aanzienlijke mate dient te worden geleverd uit hernieuwbare bronnen, met name de energie die [7 in situ]7 of dichtbij uit hernieuwbare bronnen wordt geproduceerd [2 ; het woord " dichtbij " kan door de Regering nader bepaald worden]2;
[7 8� /1 "Zero emissie": een zeer hoge energieprestatie, die geen of een zeer laag energieverbruik vereist, die geen enkel broeikasgasemissie uit fossiele brandstoffen in situ produceert en die geen of een zeer lage hoeveelheid operationele broeikasgasemissie produceert, zoals nader bepaald door de Regering;]7
```

### brussels-air-climate-energy-code-2013 p-3f1e6a806880c00e6b194740 (cited by lk-3be68494-db6f-409b-9a07-a5350f23ec74, lk-71b090da-6c31-4634-9fd3-2021da923625)

```text
[7 8� /2 "Operationele broeikasgasemissie": broeikasgasemissie die samenhangt met het energieverbruik van de technische installaties tijdens het gebruik en de exploitatie van de EPB-eenheid;]7
9� " EPB-aangifte " : het document dat de [3 op werf uitgevoerde maatregelen, met het oog op de naleving van de EPB-eisen beschrijft,]3 en dat door berekening bepaalt of die eisen [3 al dan niet]3 nageleefd zijn;
10� " Aangever " : natuurlijke of rechtspersoon die ertoe gehouden is de EPB-eisen na te leven en in wiens naam en voor wiens rekening de bouwwerkzaamheden of de renovatie worden uitgevoerd;
11� " EPB-certificaat " : document dat de indicatoren voor de energieprestatie van een EPB-eenheid in numerieke, alfabetische en grafische vorm weergeeft;
12� " EPB-certificaat openbaar gebouw " : document dat de indicatoren voor de energieprestatie van alle EPB-eenheden die [7 toebehoren aan of gebruikt worden door ��n of meerdere overheden]7 in eenzelfde gebouw, in numerieke, alfabetische en grafische vorm weergeeft, en daarbij rekening houdt met het [7 gemeten]7 jaarlijkse verbruik;
13� [7 ...]7;
14� " Aanvrager " : natuurlijke of rechtspersoon, openbaar of priv�, die een aanvraag [7 van een stedenbouwkundige vergunning, zoals bedoeld in artikel 98 van het BWRO,]7 indient;
15� " EPB-adviseur " : natuurlijke of rechtspersoon erkend om het EPB-voorstel, de kennisgeving van het begin van de werkzaamheden en de EPB-aangifte op te maken;
16� " Certificateur " : natuurlijke of rechtspersoon die erkend is om de EPB-certificaten en of EPB-certificaten openbaar gebouw uit te reiken;
17� [3 ...]3
18� "[8 EPB-controleur]8" : erkende natuurlijke persoon, [3 ...]3 [7 of rechtspersoon]7 belast met de controle van technische installaties;
19� " Kwaliteitswarmtekrachtkoppeling " : de gelijktijdige omzetting van primaire brandstoffen in mechanische of elektrische en thermische energie waarbij voldaan wordt aan de criteria vastgelegd conform artikel 16 van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest;
20� " Klimaatregelingssysteem " : een combinatie van alle noodzakelijke componenten om een vorm van luchtbehandeling te verzekeren in een gebouw, waardoor de temperatuur wordt gecontroleerd of kan worden verlaagd, eventueel in combinatie met een regeling van de verluchting, de vochtigheid en/of de zuiverheid van de lucht;
21� " Verwarmingssysteem " : combinatie van de noodzakelijke componenten om de lucht van een gebouw en/of het sanitaire warme water te verwarmen, met inbegrip van de warmtegenerator(en), [7 de warmtewisselaars, de thermische zonnecollectoren,]7 de verdeel-, opslag- en emissiecircuits en de regelsystemen;
22� " Ketel " : warmtegenerator bestaande uit een brander en een ketellichaam, bedoeld om de door verbranding vrijgekomen warmte af te geven aan een vloeistof;
23� " Technische installatie " :
a) ventilatiesystemen;
b) klimaatregelingssystemen;
c) verwarmingssystemen;
d) [4 ingebouwde]4 verlichtingssystemen;
```

### brussels-air-climate-energy-code-2013 p-9ee1ef4f2da877d54fb5c987 (cited by lk-3be68494-db6f-409b-9a07-a5350f23ec74, lk-71b090da-6c31-4634-9fd3-2021da923625)

```text
e) vaste systemen voor het vervoeren van personen of lasten van de ene verdieping naar de andere in het gebouw;
f) [7 systemen voor opwekking en opslag van energie uit hernieuwbare bronnen]7;
[4 g) systemen voor gebouwautomatisering en -controle ;]4
[2 h) een combinatie van de van [4 a) tot en met g)]42 24� [5 systeem voor gebouwautomatisering en -controle " : een systeem dat alle producten, software en technische diensten omvat die het energie-effici�nt, zuinig en veilig functioneren van technische bouwinstallaties kunnen ondersteunen door middel van automatische controles en het vergemakkelijken van het handmatig beheer van die technische bouwinstallaties ]5
25� " Warmtepomp " : een inrichting of installatie die bij lage temperatuur warmte opneemt uit de lucht, het water of de aarde en deze afgeeft aan het gebouw;
26� " Beschermd volume " : [3 het volume van de ruimten waarin doorlopend of met tussenpozen energie wordt verbruikt, en zoals bepaald door de regering krachtens artikel 2.2.2, � 3 van onderhavig Wetboek ;]3
27� " Warmteverliesoppervlakte " : de som van alle wanden die het beschermd volume scheiden van het buitenklimaat, van de grond en van een aanpalende ruimte die niet tot het beschermd volume behoort [7 , en zoals bepaald door de Regering krachtens artikel 2.2.2, � 3, van dit Wetboek]7;
28� " PLAGE " : Plan voor lokale actie voor het gebruik van energie;
29� " Energiekadaster " : vergelijkende jaarlijkse inventaris van de energie-effici�ntie van de gebouwen;
30� " Energieboekhouding " : periodieke staat van het energieverbruik, per energievector en per gebouw, volgens een frequentie die door de Regering moet worden bepaald;
31� " PLAGE-co�rdinator " : natuurlijke persoon die de organen bedoeld in artikel 2.2.22 onder hun personeel aanstellen, en die belast is met de co�rdinatie en de uitvoering van het PLAGE;
32� " PLAGE-revisor " : [2 ...]2 persoon, onafhankelijk van de instellingen bedoeld in artikel 2.2.22, belast met de controle van de informatie die wordt verstrekt door die instellingen in het kader van de uitvoering van het PLAGE;
33� " Motorvoertuig " : elk voertuig dat is uitgerust met een motor en bestemd is om op eigen kracht te rijden, zoals gedefinieerd door het koninklijk besluit van 1 september 1975 houdende algemeen reglement op de politie van het wegverkeer;
34� " MIVB " : de Maatschappij voor Intercommunaal Vervoer van Brussel, publiekrechtelijke vereniging opgericht krachtens de ordonnantie van 22 november 1990 betreffende de organisatie van het openbaar vervoer in het Brussels Hoofdstedelijk Gewest;
35� " Taxidiensten " : de diensten die het bezoldigde vervoer van personen met bestuurder verzekeren in de zin van de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
36� " Diensten voor het verhuren van voertuigen met chauffeur " : alle diensten van bezoldigd vervoer van personen door middel van autovoertuigen die geen taxidiensten zijn en die voldoen aan de voorwaarden vastgelegd in de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
37� " Autodeeldienst " : een voor het publiek toegankelijke dienst voor het systematische en beurtelingse door vooraf bepaalde personen gebruik van ��n of meerdere auto's tegen betaling via een vereniging voor autodelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
38� " Toeristische busdiensten " : de diensten van geregeld vervoer en de bijzondere vormen van geregeld vervoer per autobus of autocar die geheel of gedeeltelijk verzekerd worden in het Brussels Hoofdstedelijk Gewest, zoals bedoeld in de Besluitwet van 30 december 1946 betreffende het bezoldigd vervoer van personen over de weg met autobussen en met autocars, en die door de keuze van het traject en de stopplaatsen of door het aanbieden van aanvullende diensten in hoofdzaak gericht zijn op reizigers die bezienswaardigheden van het Brussels Hoofdstedelijk Gewest wensen te bezichtigen of er informatie over wensen te verkrijgen;
39� " Installateur HE " : [2 natuurlijke of rechtspersoon]2 belast met het plaatsen van systemen voor het gebruik van energie geproduceerd op basis van hernieuwbare energiebronnen zoals verwarmingsketels en kachels op biomassa, fotovolta�sche of thermische systemen op zonne-energie, ondiepe geothermische systemen, windmolens of warmtepompen.
[6 40� " warmtegenerator " : het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via ��n of meerdere van de volgende processen :
```

### brussels-air-climate-energy-code-2013 p-0a18e3c4040fc7d363f5d4ae (context by lk-3be68494-db6f-409b-9a07-a5350f23ec74, lk-71b090da-6c31-4634-9fd3-2021da923625)

```text
a) de verbranding van brandstof in bijvoorbeeld een cv-ketel ;
b) het joule-effect, dat plaatsvindt in de verwarmingselementen van een verwarmingssysteem met elektrische weerstand ;
c) het opvangen van warmte uit de lucht, ventilatieafvoerlucht, of een water- of aardwarmtebron) met behulp van een warmtepomp]6;
[7 41� "Openbaar vastgoedbeheerder": een gemeente, een O.C.M.W., een autonome gemeentelijke regie, de Grondregie van het Brussels Hoofdstedelijk Gewest, de Brusselse Gewestelijke Huisvestingsmaatschappij (BGHM), een openbare vastgoedmaatschappij (OVM), het Woningfonds van het Brussels Hoofdstedelijk Gewest en de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest (GOMB);
42� "Gebouwenpaspoort": ruimte voor een gebouw en/of EPB-eenheid op een digitaal platform voor dienstenuitwisseling, waar alle relevante gegevens over het gebouw et de EPB-eenheden ervan, waaronder de gegevens over energieprestatie, beschikbaar zijn, waardoor informatie over het gebouw en de EPB-eenheid gemakkelijker kunnen worden gedeeld;
43� "Datacentrum": structuur of groep van structuren die wordt gebruikt voor de hosting, aansluiting en bediening van computersystemen/servers en gelinkte apparatuur voor de opslag, verwerking en/of verspreiding van gegevens, en gerelateerde activiteiten;
44� "EPB-voorstel": document dat voor het project, waarvoor een stedenbouwkundige vergunning wordt aangevraagd, de verdeling in EPB-eenheden en de EPB-eisen waaraan ze onderworpen zijn, bevat;
45� "Titularis van een zakelijk recht": de persoon die titularis is van een van de volgende zakelijke rechten op het bedoelde gebouw of EPB-eenheid: eigendomsrecht, mede-eigendom, recht van vruchtgebruik, erfpachtrecht, opstalrecht;
46� "Bruto oppervlakte": meting uitgedrukt in m2 van de bruto oppervlakken, zoals bepaald door de Regering krachtens artikel 2.2.2, � 3, van dit Wetboek.]7
----------
(1)<ORD 2015-12-18/51, art. 3, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 4,4�,8�,11�,12�, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2018-07-23/10, art. 4,1�-4,3� ; 4,5�-4,7� ; 4,9�-4,10�, 007; Inwerkingtreding : 01-01-2019>
(4)<ORD 2020-12-18/18, art. 6, 011; Inwerkingtreding : 21-01-2021>
(5)<ORD 2020-12-18/18, art. 7, 011; Inwerkingtreding : 21-01-2021>
(6)<ORD 2020-12-18/18, art. 8, 011; Inwerkingtreding : 21-01-2021>
(7)<ORD 2024-03-07/16, art. 9, 017; Inwerkingtreding : 01-04-2024>
(8)<ORD 2024-03-07/16, art. 10,3�, 017; Inwerkingtreding : 01-04-2024>
Art. 2_1.1.TOEKOMSTIG_RECHT.
In de zin van onderhavig boek, verstaat men onder :
```

### brussels-air-climate-energy-code-2013 p-19bb691d03dad5d8c7a61eb0 (cited by lk-3d963930-5338-4934-a2a7-29c91344ad93)

```text
Art. 2.6.2.[3 In het geval van technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen en wanneer]3 het document opgemaakt na afloop van het [1 ...]1 onderhoud en de controle bedoeld in artikel 2.2.17 aan het licht brengt dat de EPB-eisen bedoeld in artikel 2.2.15 [1 andere dan deze bedoeld in artikel 2.6.5, g),]1 niet zijn nageleefd, legt [2 Leefmilieu Brussel]2 de persoon die [1 deze EPB-eisen]1 voor de betrokken technische installatie in acht moet nemen [1 , tot vijf jaar na de [3 indiening]3 van het document,]1 een [3 administratieve boete]3 op van 125 tot 25.000 euro naargelang het vermogen van de betrokken installaties en van het verschil [1 tussen deze EPB-eisen]1 en de vastgestelde situatie.
[3 De Regering kan het bedrag per afwijking vaststellen naargelang de eis en het vermogen.]3
----------
(1)<ORD 2018-07-23/10, art. 26, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 61, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-91b2bbddf0c10c224debc303 (cited by lk-3d963930-5338-4934-a2a7-29c91344ad93)

```text
Art. 2.6.2/1. [1 In het geval van technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen en wanneer uit de EPB-aangifte, uit het EPB-certificaat of het document opgemaakt na afloop van het onderhoud en de controle bedoeld in artikel 2.2.17, blijkt dat de in artikel 2.2.28 bedoelde verplichtingen niet zijn nageleefd, legt Leefmilieu Brussel de persoon die deze verplichtingen moet naleven, tot vijf jaar na deze vaststelling een administratieve boete op van 3.000 tot 125.000 euro per geplaatste ketel naargelang haar vermogen.
De Regering kan het bedrag van de boete specificeren door een vaste bandbreedte vast te leggen naargelang het nominale vermogen van de geplaatste ketel.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 62, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-d0985d6a6d45769ab225a70a (context by lk-3e52295f-bad5-4b35-a642-dae67f0ab972)

```text
Art. 2.1.2.[1 In 2050 bedraagt het gemiddelde verbruik van primaire energie van alle residenti�le gebouwen die gelegen zijn op het grondgebied van het Gewest 100 kWh/m2/jaar.
In 2050 streeft het volledige park van tertiaire gebouwen op het grondgebied van het Gewest naar [2 zero emissie]2.
[2 ...]2]1
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 18, 012; Inwerkingtreding : 05-07-2021>
(2)<ORD 2024-03-07/16, art. 11, 017; Inwerkingtreding : 01-04-2024>
TITEL 2. - Bepalingen betreffende de gebouwen
HOOFDSTUK 1. - Energieprestatie van de gebouwen
Afdeling 1. - Toepassingsgebied
```

### brussels-air-climate-energy-code-2013 p-26e2a4273e7da018681731d0 (cited by lk-3e52295f-bad5-4b35-a642-dae67f0ab972)

```text
Art. 2.2.1.Onderhavig hoofdstuk is van toepassing op alle EPB-eenheden van een gebouw waarin energie wordt gebruikt om het binnenklimaat te regelen, met uitzondering van :
1� de [3 bestaande]3 lokalen gebruikt als erkende plaatsen voor erediensten en zedenleer;
2� [1 [2 EPB-eenheden bestemd voor landbouw-, industri�le of artisanale activiteiten of bestemd voor opslag, bewaring]2, wanneer deze [2 EPB-eenheden een lage energiebehoefte]2 hebben, zoals gedefinieerd door de Regering;]1
[1 3�]1 [2 ...]2
[1 4�]1 de alleenstaande gebouwen met een [3 bruto]3 oppervlakte van minder dan 50 m2 tenzij ze een EPB-eenheid bevatten die als wooneenheid wordt bestemd;
[1 5�]1 de voorlopige constructies vergund voor een gebruiksduur van twee jaar of minder;
[1 6�]1 de residenti�le gebouwen die worden gebruikt of bestemd zijn om voor minder dan vier maanden per jaar buiten de winterperiode te worden gebruikt.
----------
(1)<ORD 2015-12-18/51, art. 4, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 5, 007; Inwerkingtreding : 01-01-2019>
(3)<ORD 2024-03-07/16, art. 12, 017; Inwerkingtreding : 01-04-2024>
Afdeling 2. - Berekeningsmethodes
```

### brussels-air-climate-energy-code-2013 p-1dfd44d16140fb54ded6604c (context by lk-3e52295f-bad5-4b35-a642-dae67f0ab972)

```text
Art. 2.2.2.� 1. De Regering legt de berekeningsmethodes vast voor de energieprestatie [1 , de operationele broeikasgasemissies en de GWP]1 van de EPB-eenheden op basis van de elementen vermeld in bijlage 2.1.
� 2. De Regering kan bepalen dat EPB-eenheden die gebruik maken van concepten of bouwtechnologie�n die niet in aanmerking worden genomen door de methodes die de Regering krachtens paragraaf ��n heeft vastgelegd, een alternatieve berekeningsmethode mogen toepassen. De Regering bepaalt de principes die aan de basis liggen van de alternatieve berekeningsmethodes en de categorie�n van EPB-eenheden die ze kunnen genieten.
� 3. De Regering bepaalt alle Richtlijnen en criteria die nodig zijn voor het berekenen van de energieprestatie [1 , de operationele broeikasgasemissies en de GWP]1 van de EPB-eenheden en van de naleving van de EPB-eisen.
----------
(1)<ORD 2024-03-07/16, art. 13, 017; Inwerkingtreding : 01-04-2024>
Afdeling 3. - EPB-eisen [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 14, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 15, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-8d0cf4dedf8512d0ccad99de (context by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
Art. 2.2.27. [1 anaf 1 september 2021 is het verboden kolengestookte warmtegeneratoren te plaatsen voor de verwarming van lokalen en/of voor de productie van sanitair warm water. ]1
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 20, 012; Inwerkingtreding : 05-07-2021>
```

### brussels-air-climate-energy-code-2013 p-0634cd19e3681d8de4af853d (cited by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
Art. 2.2.28.[1 ]1� 1. [2 Elke verwarmingsketel aangedreven met vloeibare brandstof die nss 1 juni 2025 wordt ge�nstalleerd, moet aan de volgende voorwaarden voldoen:
1� hij wordt uitsluitend aangedreven door een hernieuwbare vloeibare brandstof; en
2� zijn thermisch rendement en zijn deeltjesuitstoot zijn gelijkwaardig aan die van gascondensatieketels.
Voor de toepassing van dit artikel wordt onder "hernieuwbare vloeibare brandstof" verstaan: een vloeibare brandstof voor verwarming die uitsluitend gemaakt is op basis van biomassa en die voldoet aan de duurzaamheidscriteria aangetoond in overeenstemming met de krachtens artikel 28 van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest opgestelde bepalingen]2.
[2 � 1/1. Vanaf 1 januari 2025 beantwoorden de verwarmingssystemen van een project waarvoor een aanvraag van een stedenbouwkundige vergunning is ingediend, dat uitsluitend uit ��n of meerdere nieuwe of met nieuw gelijkgestelde EPB-eenheden bestaat, aan de volgende voorwaarden:
1� hun warmtegeneratoren voldoen aan de eisen inzake ecodesign en produceren warmte enkel vanaf elektriciteit en/of energie uit hernieuwbare bronnen;
2� en/of ze zijn aangesloten op een effici�nt thermisch energienet zoals bepaald door de Regering.
Vanaf 1 januari 2030 beantwoorden de verwarmingssystemen van een project zoals vermeld in het eerste lid, dat ook of uitsluitend uit ��n of meerdere zwaar gerenoveerde EPB-eenheden bestaat, aan de in het eerste lid genoemde voorwaarden.]2
[2 � 1/2. Onverminderd de voorgaande paragrafen, kunnen voorwaarden gericht op het beperken van de plaatsing en het gebruik van ineffici�nte warmtegeneratoren, in termen van energierendement of deeltjesuitstoot, worden vastgelegd door de Regering die ze naargelang de categorie, de ouderdom en de grootte van de uitrusting kan onderscheiden.]2
� 2. [2 De Regering bepaalt de afwijkingscriteria, wanneer de naleving van de in de voorgaande paragrafen genoemde voorwaarden technisch, economisch of functioneel niet haalbaar is]2.
De verzoeken tot afwijking worden bij Leefmilieu Brussel ingediend.
De Regering [2 ...]2 bepaalt de onderzoeksprocedure voor de verzoeken tot afwijking.
De Regering organiseert de wijze waarop beroep kan worden ingesteld tegen de afwezigheid van een beslissing binnen de voorziene termijn of tegen de beslissing van Leefmilieu Brussel tot weigering van de afwijking, rekening houdend met de volgende elementen :
1� het beroep wordt aangetekend bij het Milieucollege ;
2� het beroep dient binnen dertig werkdagen na de ontvangst van de kennisgeving van de beslissing of na het verstrijken van de termijn om een uitspraak te doen aan het Milieucollege te worden gericht per aangetekend schrijven ;
3� de beslissing van het Milieucollege wordt aan de indiener bekendgemaakt binnen zestig dagen na de instellingsdatum van het beroep ;
4� wanneer er binnen deze termijn geen beslissing wordt bekendgemaakt, wordt de aangevochten beslissing, zij het stilzwijgend, als bevestigd beschouwd ;
5� de indiener of zijn raadsman, alsook de overheidsdienst die de beslissing heeft genomen waartegen beroep werd aangetekend, worden op hun verzoek gehoord door het Milieucollege. Wanneer de partijen gehoord worden, wordt de termijn bedoeld in punt 3� verlengd tot vijfenzeventig dagen ;
6� de termijn voor de kennisgeving van de beslissing van het Milieucollege wordt verlengd met vijfenveertig dagen wanneer het beroep wordt ingediend in de periode van 15 juni tot 15 augustus ;
7� de beslissing van het Milieucollege vervangt de beslissing die bij hem aanhangig is gemaakt.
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
1� "uithangbord": ieder opschrift, vorm, beeld of een geheel van deze elementen evenals het apparaat dat het ondersteunt, die geplaatst zijn op een gebouw en die betrekking hebben op een activiteit die er wordt uitgeoefend;
2� "lichtgevend uithangbord": uithangbord bestaande uit een of meerdere lichtbronnen, of waar de boodschap verlichting ontvangt die zij niet zelf produceert, in het bijzonder tekens die verlicht worden door projectie of transparantie;
3� "handelszaak": geheel van voor het publiek toegankelijke lokalen waarin diensten aan het publiek worden verleend of roerende goederen aan het publiek worden verkocht, met inbegrip van de bijbehorende kantoren en lokalen;
4� "kantoren": gebouwen of delen van gebouwen die niet bij een woning horen en die bestemd zijn:
a) hetzij voor beheers- of administratie-werkzaamheden van een onderneming of een openbare dienst;
b) hetzij voor de uitoefening van een vrij beroep;
c) hetzij voor de activiteiten van ondernemingen voor intellectuele dienstverlening;
5� "reclame": ieder opschrift, vorm, beeld of een geheel van deze elementen met als doel het publiek te informeren of de aandacht ervan te trekken, met inbegrip van de drager, uitgezonderd de uithangborden en de bewegwijzering voor wegen, plaatsen en toeristische gebouwen of gebouwen van algemeen nut;
6� "lichtgevende reclame": reclame bestaande uit een of meerdere lichtbronnen of waar de boodschap verlichting ontvangt die zij niet zelf produceert, in het bijzonder tekens die verlicht worden door projectie of transparantie.]1
----------
(1)<Ingevoegd bij ORD 2025-02-13/04, art. 5, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-air-climate-energy-code-2013 p-c3eeee1ed92ccf89523e8a19 (context by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e)

```text
� 3. De Regering definieert de inhoud van de haalbaarheidsstudie [3 ...]3 en kan de draagwijdte ervan beperken in functie van kosten-batencriteria en de kenmerken van de nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheid.
In afwijking van � 1, kan [2 Leefmilieu Brussel]2 een algemene haalbaarheidsstudie verrichten waarvan het de resultaten aan de aanvrager bezorgt.
� 4. [3 Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 werd ingediend bestaat uit ��n of meerdere nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheden, besteedt het ontwerpteam bij de opstelling van het ontwerp aandacht aan de problematiek van een gezond binnenklimaat, [4 klimaatverandering,]4 brandveiligheid en risico's in verband met intense seismische activiteit.]3
----------
(1)<ORD 2018-07-23/10, art. 8, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2020-12-18/18, art. 9, 011; Inwerkingtreding : 21-01-2021>
(4)<ORD 2024-03-07/16, art. 29, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(6)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 3. [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 30, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-5fa5fc6e4a25dd0246870a0e (cited by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e)

```text
Art. 2.2.8.� 1. Uiterlijk acht dagen voor het begin van de werkzaamheden, verstuurt de aangever [3 schriftelijk]3 de kennisgeving van het begin van de werkzaamheden [3 en het rekenbestand]3 naar [2 Leefmilieu Brussel]2 voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in � 4 bedoelde geval,]1 of naar de vergunningverlenende overheid voor de eenvoudig gerenoveerde EPB-eenheden [3 ...]3. [3 ...]3.
� 2. De kennisgeving van het begin van de werkzaamheden vermeldt de datum van het begin van de werkzaamheden en, desgevallend, de melding dat de berekeningen inzake de naleving van de EPB-eisen werden verricht en beschikbaar zijn.
De Regering kan de vorm en de inhoud van de kennisgeving van het begin van de werkzaamheden nader bepalen.
� 3. Deze kennisgeving van het begin van de werkzaamheden wordt opgesteld door :
1� de EPB-adviseur voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2� de architect of de EPB-adviseur als hij door de aangever aangewezen wordt, voor de eenvoudig gerenoveerde EPB-eenheden;
3� de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect.
[1 � 4. In het geval waarin, bij afwijking van de vorige paragraaf, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de EPB-adviseur de kennisgeving van het begin van de werkzaamheden voor de eenvoudig gerenoveerde EPB-eenheid op.]1
----------
(1)<ORD 2018-07-23/10, art. 9, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 31, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.8.TOEKOMSTIG_RECHT.
� 1. Uiterlijk acht dagen voor het begin van de werkzaamheden, verstuurt de aangever [3 schriftelijk]3 de kennisgeving van het begin van de werkzaamheden [3 en het rekenbestand]3 naar [2 Leefmilieu Brussel]2 voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in � 4 bedoelde geval,]1 of naar de vergunningverlenende overheid voor de eenvoudig gerenoveerde EPB-eenheden [3 ...]3. [3 ...]3.
� 2. De kennisgeving van het begin van de werkzaamheden vermeldt de datum van het begin van de werkzaamheden en, desgevallend, de melding dat de berekeningen inzake de naleving van de EPB-eisen werden verricht en beschikbaar zijn.
De Regering kan de vorm en de inhoud van de kennisgeving van het begin van de werkzaamheden nader bepalen.
� 3. Deze kennisgeving van het begin van de werkzaamheden wordt opgesteld door :
1� de [5 EPB-deskundige]5 voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2� de architect of de [5 EPB-deskundige]5 als hij door de aangever aangewezen wordt, voor de eenvoudig gerenoveerde EPB-eenheden;
```

### brussels-air-climate-energy-code-2013 p-8370bc61bc79b883f4bbefa9 (context by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e)

```text
3� de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect.
[1 � 4. In het geval waarin, bij afwijking van de vorige paragraaf, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de [5 EPB-deskundige]5 de kennisgeving van het begin van de werkzaamheden voor de eenvoudig gerenoveerde EPB-eenheid op.]1
----------
(1)<ORD 2018-07-23/10, art. 9, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 31, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-bdb5ca319102f305c092fca8 (cited by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e)

```text
Art. 2.2.9.� 1. Uiterlijk op het tijdstip waarop het EPB-voorstel voor de nieuwe [2 , met nieuw gelijkgestelde of zwaar gerenoveerde]2 EPB-eenheden wordt opgesteld, wijst de aangever een EPB-adviseur aan.
� 2. De aangever verwittigt [1 Leefmilieu Brussel]1, voor de nieuwe [2 , met nieuw gelijkgestelde" ingevoegd tussen het woord]2 of zwaar gerenoveerde EPB-eenheden, of de vergunningverlenende overheid, voor de eenvoudig gerenoveerde EPB-eenheden [2 ...]2, van elke verandering van aangever, EPB-adviseur of architect wanneer die verandering v��r het indienen van de EPB-aangifte plaatsvindt.
� 3. De EPB-adviseur heeft vrij toegang tot de werf.
� 4. De aangever verstrekt de EPB-adviseur elk document en alle nodige informatie voor de follow-up van het project en de opstelling van de EPB-aangifte. Vanaf de aanvang van zijn opdracht wordt de EPB-adviseur schriftelijk ingelicht over alle wijzigingen die aan het project worden aangebracht.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 32, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-6cc1afaef22c59eee8353d41 (cited by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e)

```text
Art. 2.2.10.� 1. De aangever informeert de EPB-adviseur of de architect over alle gegevens die hij nodig heeft voor de berekening van de energieprestatie en de follow-up van de EPB-eisen, op basis waarvan deze laatste een berekening maakt die hij aan de aangever bezorgt v��r het begin van de werf.
Voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden, houden de EPB-adviseur en de architect de gegevens die nodig zijn voor de berekening ter beschikking van [2 Leefmilieu Brussel]2 of, voor de eenvoudig gerenoveerde EPB-eenheden, van de vergunningverlenende overheid.
� 2. Zodra de werkzaamheden aanvangen en de EPB-adviseur of de architect tijdens de uitvoering van het project vaststelt dat dit afwijkt van de EPB-eisen zoals berekend v��r het begin van de werkzaamheden, maakt hij een nieuwe berekening en verwittigt hij de aangever.
� 3. De EPB-adviseur of de architect evalueert en neemt op de plaats van de werkzaamheden akte van de maatregelen die getroffen worden om aan de EPB-eisen te voldoen en die nodig zijn voor het opstellen van de EPB-aangifte. Hij berekent of de EPB-eisen van de nieuwe [3 , met nieuw gelijkgestelde]3 of gerenoveerde EPB-eenheden, zoals ze gerealiseerd werden, nageleefd worden.
� 4. Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :
1� de EPB-adviseur voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2� de architect of de EPB-adviseur indien hij werd aangesteld door de aangever, voor eenvoudig gerenoveerde EPB-eenheden;
3� de aangever, voor eenvoudig gerenoveerde EPB-eenheden, waarvoor de [4 aanvraag van een stedenbouwkundige vergunning]4 is vrijgesteld van de tussenkomst van een architect.
De EPB-adviseur of architect verzendt naar de aangever de eindberekening van de EPB-eisen en de EPB-aangifte die ze op basis van alle voor de berekening noodzakelijke gegevens en vaststellingen opstellen.
� 5. De EPB-adviseur, de architect of de aangever, in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, bewaart de gegevens en vaststellingen die nodig zijn voor de berekening, de technische rechtvaardigingen en de rekenbestanden gedurende een termijn van vijf jaar, te rekenen vanaf de verzending van de EPB-aangifte.
Op vraag van [2 Leefmilieu Brussel]2 of de vergunningverlenende overheid, zal de EPB-adviseur, de architect of de aangever in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, een exemplaar van die documenten ter beschikking stellen.
[1 � 5/1. In het geval waarin, bij afwijking van � 4, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de EPB-adviseur de EPB-aangifte voor de eenvoudig gerenoveerde EPB-eenheid op.]1
� 6. De Regering kan de toepassingsmodaliteiten van de vorige paragrafen nader bepalen.
----------
(1)<ORD 2018-07-23/10, art. 10, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 33, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.10.TOEKOMSTIG_RECHT.
� 1. De aangever informeert de [5 EPB-deskundige]5 of de architect over alle gegevens die hij nodig heeft voor de berekening van de energieprestatie en de follow-up van de EPB-eisen, op basis waarvan deze laatste een berekening maakt die hij aan de aangever bezorgt v��r het begin van de werf.
```

### brussels-air-climate-energy-code-2013 p-480c8c445af5c648fba1ccdc (cited by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e)

```text
Voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden, houden de [5 EPB-deskundige]5 en de architect de gegevens die nodig zijn voor de berekening ter beschikking van [2 Leefmilieu Brussel]2 of, voor de eenvoudig gerenoveerde EPB-eenheden, van de vergunningverlenende overheid.
� 2. Zodra de werkzaamheden aanvangen en de [5 EPB-deskundige]5 of de architect tijdens de uitvoering van het project vaststelt dat dit afwijkt van de EPB-eisen zoals berekend v��r het begin van de werkzaamheden, maakt hij een nieuwe berekening en verwittigt hij de aangever.
� 3. De [5 EPB-deskundige]5 of de architect evalueert en neemt op de plaats van de werkzaamheden akte van de maatregelen die getroffen worden om aan de EPB-eisen te voldoen en die nodig zijn voor het opstellen van de EPB-aangifte. Hij berekent of de EPB-eisen van de nieuwe [3 , met nieuw gelijkgestelde]3 of gerenoveerde EPB-eenheden, zoals ze gerealiseerd werden, nageleefd worden.
� 4. Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :
1� de [5 EPB-deskundige]5 voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2� de architect of de [5 EPB-deskundige]5 indien hij werd aangesteld door de aangever, voor eenvoudig gerenoveerde EPB-eenheden;
3� de aangever, voor eenvoudig gerenoveerde EPB-eenheden, waarvoor de [4 aanvraag van een stedenbouwkundige vergunning]4 is vrijgesteld van de tussenkomst van een architect.
De [5 EPB-deskundige]5 of architect verzendt naar de aangever de eindberekening van de EPB-eisen en de EPB-aangifte die ze op basis van alle voor de berekening noodzakelijke gegevens en vaststellingen opstellen.
� 5. De [5 EPB-deskundige]5, de architect of de aangever, in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, bewaart de gegevens en vaststellingen die nodig zijn voor de berekening, de technische rechtvaardigingen en de rekenbestanden gedurende een termijn van vijf jaar, te rekenen vanaf de verzending van de EPB-aangifte.
Op vraag van [2 Leefmilieu Brussel]2 of de vergunningverlenende overheid, zal de [5 EPB-deskundige]5, de architect of de aangever in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, een exemplaar van die documenten ter beschikking stellen.
[1 � 5/1. In het geval waarin, bij afwijking van � 4, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de [5 EPB-deskundige]5 de EPB-aangifte voor de eenvoudig gerenoveerde EPB-eenheid op.]1
� 6. De Regering kan de toepassingsmodaliteiten van de vorige paragrafen nader bepalen.
----------
(1)<ORD 2018-07-23/10, art. 10, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 33, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-84a1d8c74795ebf43f2e33cb (context by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e)

```text
Art. 2.2.11.� 1. De EPB-aangifte wordt door de aangever [3 schriftelijk]3 , bezorgd aan [2 Leefmilieu Brussel]2 uiterlijk [1 twee]1 maanden na het einde van de werkzaamheden en, in voorkomend geval, uiterlijk twee maanden na de voorlopige oplevering van de werken wanneer het gaat om nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in artikel 2.2.10, � 5/1 bedoelde geval,]1 of aan de vergunningverlenende overheid voor eenvoudig gerenoveerde EPB-eenheden. In voorkomend geval voegt de aangever de afwijking bedoeld in artikel 2.2.4, �� 1 en 2 bij de EPB-aangifte.
� 2. De EPB-adviseur of de architect die de EPB-aangifte overeenkomstig artikel 2.2.10 heeft opgemaakt, bezorgt, binnen dezelfde termijn, het rekenbestand in elektronische vorm respectievelijk aan [2 Leefmilieu Brussel]2 of aan de vergunningverlenende overheid.
� 3. [3 � 3. Na de werkzaamheden aan een nieuwe, met nieuw gelijkgestelde, of zwaar gerenoveerde EPB-eenheid, wordt op basis van de EPB-aangifte een EPB-certificaat opgesteld en door de EPB-deskundige aan de aangever en aan de vereniging van mede-eigenaars in het geval van EPB-eenheden in mede-eigendom toegezonden, binnen 30 dagen nadat de EPB-aangifte en het berekeningsdossier door Leefmilieu Brussel volledig zijn verklaard]3.
� 4. De Regering bepaalt de inhoud en de vorm van de EPB-aangifte.
� 5. De installaties of constructies vermeld in de EPB-aangifte mogen slechts worden gewijzigd of vervangen in de mate dat die wijzigingen of vervangingen geen nadelige gevolgen hebben voor de berekening van de naleving van de EPB-eisen, zoals vermeld in de EPB-aangifte.
----------
(1)<ORD 2018-07-23/10, art. 11, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 34, 017; Inwerkingtreding : 01-04-2024>
Afdeling 4. [1 - Verplichtingen bij transactie]1
----------
(1)<ORD 2024-03-07/16, art. 35, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 - Bij werkzaamheden met EPB-aangifte]1
----------
(1)<ORD 2024-03-07/16, art. 36, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-d0c231e97ab1819000d6f76a (context by lk-71b090da-6c31-4634-9fd3-2021da923625)

```text
1� " [7 Energieprestatie]7 " : [7 de evaluatie van]7 de hoeveelheid energie die effectief wordt verbruikt of nodig geacht wordt om te voldoen aan de verschillende behoeften bij een standaard gebruik [7 ...]7, met onder andere verwarming, warm water, koelsysteem, ventilatie en verlichting. [7 Deze evaluatie wordt vertaald]7 in ��n of meer cijfermatige indicatoren die door berekening worden verkregen, [3 uitgevoerd volgens een van de in bijlage 2.1 gedefinieerde berekeningsmethodes]3;
2� " EPB-eenheid " : een verzameling van [1 lokalen in eenzelfde beschermd volume, ontworpen of gewijzigd om afzonderlijk gebruikt te worden]1 en dat beantwoordt aan de definitie van een bestemming vastgelegd door de Regering;
3� " Nieuw " : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;
[7 3� /1 "Met nieuw gelijkgesteld": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:
a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie be�nvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.
Deze criteria kunnen nader bepaald worden door de Regering;]7
4� " Zwaar gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie be�nvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties ;
deze criteria kunnen nader bepaald worden door de Regering ;]3
5� " Eenvoudig gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie be�nvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3
6� " EPB-eisen " : alle voorwaarden waaraan een EPB-eenheid en/of een technische installatie moet voldoen op het vlak van energieprestatie, thermische isolatie, binnenklimaat [7 , ventilatie, gebruikte energiedrager of aardopwarmingsvermogen]7;
[7 6� /1 "Aardopwarmingsvermogen" of "GWP": indicator voor de kwantificering van de potenti�le bijdrage van een EPB-eenheid en/of een technische installatie aan de opwarming van de aarde gedurende hun gehele levenscyclus. Deze indicator wordt berekend volgens een in bijlage 2.1 gedefinieerde berekeningsmethode]7;
7� " Kostenoptimaal niveau " : het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, die worden bepaald aan de hand van de energiegerelateerde investeringskosten en, desgevallend de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de categorie van het desbetreffende gebouw, de opbrengst van de energieproductie) en verwijderingskosten. Het kostenoptimaal niveau ligt binnen het scala van prestatieniveaus waarvoor de berekende kosten-batenanalyse over de geraamde economische levensduur van een gebouw positief is;
8� " Zero energieverbruik " : geen of zeer laag energieverbruik, verkregen dankzij een hoge energie-effici�ntie en die in zeer aanzienlijke mate dient te worden geleverd uit hernieuwbare bronnen, met name de energie die [7 in situ]7 of dichtbij uit hernieuwbare bronnen wordt geproduceerd [2 ; het woord " dichtbij " kan door de Regering nader bepaald worden]2;
[7 8� /1 "Zero emissie": een zeer hoge energieprestatie, die geen of een zeer laag energieverbruik vereist, die geen enkel broeikasgasemissie uit fossiele brandstoffen in situ produceert en die geen of een zeer lage hoeveelheid operationele broeikasgasemissie produceert, zoals nader bepaald door de Regering;]7
[7 8� /2 "Operationele broeikasgasemissie": broeikasgasemissie die samenhangt met het energieverbruik van de technische installaties tijdens het gebruik en de exploitatie van de EPB-eenheid;]7
```

### brussels-air-climate-energy-code-2013 p-f72e9d8bb406563a4a98dd5e (cited by lk-71b090da-6c31-4634-9fd3-2021da923625)

```text
9� " EPB-aangifte " : het document dat de [3 op werf uitgevoerde maatregelen, met het oog op de naleving van de EPB-eisen beschrijft,]3 en dat door berekening bepaalt of die eisen [3 al dan niet]3 nageleefd zijn;
10� " Aangever " : natuurlijke of rechtspersoon die ertoe gehouden is de EPB-eisen na te leven en in wiens naam en voor wiens rekening de bouwwerkzaamheden of de renovatie worden uitgevoerd;
11� " EPB-certificaat " : document dat de indicatoren voor de energieprestatie van een EPB-eenheid in numerieke, alfabetische en grafische vorm weergeeft;
12� " EPB-certificaat openbaar gebouw " : document dat de indicatoren voor de energieprestatie van alle EPB-eenheden die [7 toebehoren aan of gebruikt worden door ��n of meerdere overheden]7 in eenzelfde gebouw, in numerieke, alfabetische en grafische vorm weergeeft, en daarbij rekening houdt met het [7 gemeten]7 jaarlijkse verbruik;
13� [7 ...]7;
14� " Aanvrager " : natuurlijke of rechtspersoon, openbaar of priv�, die een aanvraag [7 van een stedenbouwkundige vergunning, zoals bedoeld in artikel 98 van het BWRO,]7 indient;
15� [8 "EPB-deskundige": natuurlijke of rechtspersoon erkend om, naargelang het geval, het EPB-voorstel, de kennisgeving van het begin van de werkzaamheden, de EPB-aangifte, het samenvattend rapport, het EPB-certificaat of het EPB-certificaat openbaar gebouw op te stellen; waarbij de Regering de voorwaarden van zijn actieterrein preciseert]8;
16� [8 ...]8;
17� [3 ...]3
18� "[7 EPB-controleur]7" : erkende natuurlijke persoon, [3 ...]3 [7 of rechtspersoon]7 belast met de controle van technische installaties;
19� " Kwaliteitswarmtekrachtkoppeling " : de gelijktijdige omzetting van primaire brandstoffen in mechanische of elektrische en thermische energie waarbij voldaan wordt aan de criteria vastgelegd conform artikel 16 van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest;
20� " Klimaatregelingssysteem " : een combinatie van alle noodzakelijke componenten om een vorm van luchtbehandeling te verzekeren in een gebouw, waardoor de temperatuur wordt gecontroleerd of kan worden verlaagd, eventueel in combinatie met een regeling van de verluchting, de vochtigheid en/of de zuiverheid van de lucht;
21� " Verwarmingssysteem " : combinatie van de noodzakelijke componenten om de lucht van een gebouw en/of het sanitaire warme water te verwarmen, met inbegrip van de warmtegenerator(en), [7 de warmtewisselaars, de thermische zonnecollectoren,]7 de verdeel-, opslag- en emissiecircuits en de regelsystemen;
22� " Ketel " : warmtegenerator bestaande uit een brander en een ketellichaam, bedoeld om de door verbranding vrijgekomen warmte af te geven aan een vloeistof;
23� " Technische installatie " :
a) ventilatiesystemen;
b) klimaatregelingssystemen;
c) verwarmingssystemen;
d) [4 ingebouwde]4 verlichtingssystemen;
e) vaste systemen voor het vervoeren van personen of lasten van de ene verdieping naar de andere in het gebouw;
```

### brussels-air-climate-energy-code-2013 p-0b8eb5a8282093dd262f3c14 (context by lk-71b090da-6c31-4634-9fd3-2021da923625)

```text
f) [7 systemen voor opwekking en opslag van energie uit hernieuwbare bronnen]7;
[4 g) systemen voor gebouwautomatisering en -controle ;]4
[2 h) een combinatie van de van [4 a) tot en met g)]42;
24� [5 systeem voor gebouwautomatisering en -controle " : een systeem dat alle producten, software en technische diensten omvat die het energie-effici�nt, zuinig en veilig functioneren van technische bouwinstallaties kunnen ondersteunen door middel van automatische controles en het vergemakkelijken van het handmatig beheer van die technische bouwinstallaties ]5
25� " Warmtepomp " : een inrichting of installatie die bij lage temperatuur warmte opneemt uit de lucht, het water of de aarde en deze afgeeft aan het gebouw;
26� " Beschermd volume " : [3 het volume van de ruimten waarin doorlopend of met tussenpozen energie wordt verbruikt, en zoals bepaald door de regering krachtens artikel 2.2.2, � 3 van onderhavig Wetboek ;]3
27� " Warmteverliesoppervlakte " : de som van alle wanden die het beschermd volume scheiden van het buitenklimaat, van de grond en van een aanpalende ruimte die niet tot het beschermd volume behoort [7 , en zoals bepaald door de Regering krachtens artikel 2.2.2, � 3, van dit Wetboek]7;
28� " PLAGE " : Plan voor lokale actie voor het gebruik van energie;
29� " Energiekadaster " : vergelijkende jaarlijkse inventaris van de energie-effici�ntie van de gebouwen;
30� " Energieboekhouding " : periodieke staat van het energieverbruik, per energievector en per gebouw, volgens een frequentie die door de Regering moet worden bepaald;
31� " PLAGE-co�rdinator " : natuurlijke persoon die de organen bedoeld in artikel 2.2.22 onder hun personeel aanstellen, en die belast is met de co�rdinatie en de uitvoering van het PLAGE;
32� " PLAGE-revisor " : [2 ...]2 persoon, onafhankelijk van de instellingen bedoeld in artikel 2.2.22, belast met de controle van de informatie die wordt verstrekt door die instellingen in het kader van de uitvoering van het PLAGE;
33� " Motorvoertuig " : elk voertuig dat is uitgerust met een motor en bestemd is om op eigen kracht te rijden, zoals gedefinieerd door het koninklijk besluit van 1 september 1975 houdende algemeen reglement op de politie van het wegverkeer;
34� " MIVB " : de Maatschappij voor Intercommunaal Vervoer van Brussel, publiekrechtelijke vereniging opgericht krachtens de ordonnantie van 22 november 1990 betreffende de organisatie van het openbaar vervoer in het Brussels Hoofdstedelijk Gewest;
35� " Taxidiensten " : de diensten die het bezoldigde vervoer van personen met bestuurder verzekeren in de zin van de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
36� " Diensten voor het verhuren van voertuigen met chauffeur " : alle diensten van bezoldigd vervoer van personen door middel van autovoertuigen die geen taxidiensten zijn en die voldoen aan de voorwaarden vastgelegd in de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
37� " Autodeeldienst " : een voor het publiek toegankelijke dienst voor het systematische en beurtelingse door vooraf bepaalde personen gebruik van ��n of meerdere auto's tegen betaling via een vereniging voor autodelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
38� " Toeristische busdiensten " : de diensten van geregeld vervoer en de bijzondere vormen van geregeld vervoer per autobus of autocar die geheel of gedeeltelijk verzekerd worden in het Brussels Hoofdstedelijk Gewest, zoals bedoeld in de Besluitwet van 30 december 1946 betreffende het bezoldigd vervoer van personen over de weg met autobussen en met autocars, en die door de keuze van het traject en de stopplaatsen of door het aanbieden van aanvullende diensten in hoofdzaak gericht zijn op reizigers die bezienswaardigheden van het Brussels Hoofdstedelijk Gewest wensen te bezichtigen of er informatie over wensen te verkrijgen;
39� " Installateur HE " : [2 natuurlijke of rechtspersoon]2 belast met het plaatsen van systemen voor het gebruik van energie geproduceerd op basis van hernieuwbare energiebronnen zoals verwarmingsketels en kachels op biomassa, fotovolta�sche of thermische systemen op zonne-energie, ondiepe geothermische systemen, windmolens of warmtepompen.
[6 40� " warmtegenerator " : het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via ��n of meerdere van de volgende processen :
```

### brussels-air-climate-energy-code-2013 p-cf5f118747aba3091f0a8aa2 (context by lk-8608fc91-1059-4f21-9d04-12ca87e8d7cf)

```text
(3)<ORD 2024-03-07/16, art. 17,3�, 017; Inwerkingtreding : onbepaald >
Afdeling 3/1. [1 - EPB-verplichtingen]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 18, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 - Opstellen van het EPB-certificaat]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 19, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-daf1d9468df417740f8d87f8 (cited by lk-8608fc91-1059-4f21-9d04-12ca87e8d7cf)

```text
Art. 2.2.4/1. [1 � 1. Het EPB-certificaat bevat referentiewaarden op basis waarvan de belanghebbenden de energieprestatie van de EPB-eenheid kunnen bekijken en deze kunnen vergelijken met die van andere EPB-eenheden met dezelfde bestemming. Het EPB-certificaat geeft ook aanbevelingen voor de rendabele verbetering van de energieprestatie en de vermindering van de operationele broeikasgasemissies van de EPB-eenheid, behalve voor de EPB-eenheden die voldoen aan de EPB-eisen voor nieuwe EPB-eenheden. De energieprestatie van een EPB-eenheid wordt uitgedrukt door een indicator voor het energieverbruik in kWh/m2 per jaar. Het EPB-certificaat bevat nog andere indicatoren, zoals ten minste een indicator voor hernieuwbare energie in percentage en een indicator voor de CO2-uitstoot in kgCO2/m2 per jaar.
� 2. De geldigheidsduur van het EPB-certificaat is maximaal tien jaar.
� 3. De Regering preciseert de vorm en de inhoud van het EPB-certificaat.
� 4. De Regering bepaalt de omstandigheden en de voorwaarden waaronder:
1� het einde van de geldigheidsduur van het EPB-certificaat door Leefmilieu Brussel wordt verklaard; en
2� het EPB-certificaat door Leefmilieu Brussel opgesteld kan worden.
� 5. Leefmilieu Brussel stelt een indicatieve prijslijst voor het EPB-certificaat ter beschikking van het publiek, waarbij een onderscheid mag gemaakt worden volgens de bestemming, de ouderdom en de grootte van de gecertificeerde EPB-eenheid.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 20, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-78a0d187cd956a6a0405c235 (context by lk-8608fc91-1059-4f21-9d04-12ca87e8d7cf)

```text
Art. 2.2.4/2 TOEKOMSTIG RECHT.
[1 � 1. Ten laatste vijf jaar na de inwerkingtreding van deze bepaling moet elke titularis van een zakelijk recht op een EPB-eenheid over een geldig EPB-certificaat beschikken of, bij gebreke daarvan, dit door een EPB-deskundige laten opstellen.
� 2. De titularis van een zakelijk recht op de EPB-eenheid of de titularis van een persoonlijk genotsrecht op de EPB-eenheid, verstrekt de benodigde gegevens, documenten en toegang tot de lokalen voor het opmaken van het EPB-certificaat aan de EPB-deskundige, die de benodigde informatie co�rdineert en ter plaatse vaststelt voor het opmaken van het EPB-certificaat. De EPB-deskundige houdt alle opgestelde documenten in het kader van deze opdracht in digitaal formaat ter beschikking van Leefmilieu Brussel gedurende een periode die gelijk is aan de geldigheidsduur van het EPB-certificaat.
� 3. De Regering bepaalt de uitvoeringsmodaliteiten van de voorgaande paragrafen, rekening houdend met de bestemming en bepaalt het soort informatie en documenten die moeten worden bezorgd en de te volgen richtlijnen.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 21, 017; Inwerkingtreding : onbepaald >
```

