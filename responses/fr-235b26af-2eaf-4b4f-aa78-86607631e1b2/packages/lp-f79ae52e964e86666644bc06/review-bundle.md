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
  "detail": "run by the remote factory executor at 04697adac06f54e6a978fbfbd8a817cbcf96a259"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at 04697adac06f54e6a978fbfbd8a817cbcf96a259"
 }
]
```

## lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616

- inputSha256: `2b98d5050952417400f52d8d5aee6942a84a42d384a6f91bfc3a7a74d7675dbe`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-rules-decree-2015-07-16-gazette/p-6b3d1c6fe2965370b0ab9a60 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-3ddbd30dc4e7e7557c4ce8ab (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-945e24f04fab3ee5f4842203 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-98faba5fa9e37dac0ba1290f (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-194f38ed58888df65fdba1fa (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-c67defcc1f08fdbd262c85b8 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2bc894f3cfd2e49679c40cce (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-af73e24a693b5eb3329ab0d6 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-3f06103c571171dc37819845 (context), walloon-road-works-decree-2009/p-79a74d1fe4ba64ea695808d6 (context), walloon-road-works-decree-2009/p-1cbd260c92c66eeb64556dff (cited), walloon-road-works-decree-2009/p-dbc1e8970bf3f3f996c1e4f2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616","kind":"obligation","title":"Persons referred to in art. 8 of the Walloon decree of 30 April 2009 must register with the Site Coordination Commission with name, contact person, enterprise number, services and installations operated and their areas, and report changes within thirty calendar days (technical regulation of 20 March 2015, art. 2)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-3ddbd30dc4e7e7557c4ce8ab","quote":"De personen bedoeld in artikel 8 van het decreet moet zich bij de Coördinatiecommissie van de werven doen"},{"id":"e2","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-194f38ed58888df65fdba1fa","quote":"Les personnes visées à l'article 8 du décret se font connaître auprès de la Commission de coordination des chantiers"},{"id":"e3","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-3ddbd30dc4e7e7557c4ce8ab","quote":"3o het ondernemingsnummer, indien bestaand;"},{"id":"e4","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-194f38ed58888df65fdba1fa","quote":"les aires géographiques où les installations sont exploitées, en précisant les communes et les localités."},{"id":"e5","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-3ddbd30dc4e7e7557c4ce8ab","quote":"Elke wijziging van de punten 1o tot 5o van het vorig lid, wordt uiterlijk binnen dertig kalenderdagen van hun"},{"id":"e6","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-194f38ed58888df65fdba1fa","quote":"au plus tard dans les trente jours calendrier de leur entrée en vigueur, à la Commission."},{"id":"e7","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-af73e24a693b5eb3329ab0d6","quote":"En vigueur du 12/09/2015 au ..."},{"id":"e8","sourceId":"walloon-road-works-decree-2009","passageId":"p-1cbd260c92c66eeb64556dff","quote":"Sont tenues de se faire connaître auprès de la Commission, dans les cent vingt jours de l'entrée en vigueur du présent décret, par envoi, les personnes (...) suivantes:"},{"id":"e9","sourceId":"walloon-road-works-decree-2009","passageId":"p-1cbd260c92c66eeb64556dff","quote":"les gestionnaires ainsi que les personnes morales qui en dépendent et qui disposent du droit d'utiliser la voirie ou le cours d'eau pour y exécuter des chantiers;"},{"id":"e10","sourceId":"walloon-road-works-decree-2009","passageId":"p-1cbd260c92c66eeb64556dff","quote":"celles qui disposent du droit d'utiliser la voirie ou le cours d'eau pour y exécuter des chantiers."},{"id":"e11","sourceId":"walloon-road-works-decree-2009","passageId":"p-1cbd260c92c66eeb64556dff","quote":"Toute personne (...)visée à l'alinéa 1er est tenue de se faire connaître dans les cent vingt jours qui suivent la date à laquelle elle acquiert le droit d'utiliser la voirie ou le cours d'eau pour y exécuter des chantiers."}],"actor":{"text":"The persons referred to in art. 8 of the decree of 30 April 2009: telecommunications network operators, radio and television distribution operators, managers of energy transport and distribution networks, carriers, distributors and collectors of fluids, the road or watercourse managers and the legal persons depending on them that have the right to use the road or watercourse to execute sites there, and other persons that have that right.","evidenceIds":["e1","e2","e8","e9","e10"]},"action":{"text":"Submit a file to the Commission with at least: name or company name, address, e-mail and telephone; the contact person's details; the enterprise number if any; the nature of the services provided and installations operated; the geographic areas (municipalities and localities) where they are operated.","evidenceIds":["e3","e4"]},"timing":[{"text":"Changes to these items are communicated to the Commission at the latest within thirty calendar days of their taking effect.","evidenceIds":["e5","e6"]},{"text":"Under art. 8 of the decree of 30 April 2009 itself, registration is due within 120 days of the decree's entry into force or, later, within 120 days of the date on which the person acquires the right to use the road or watercourse to execute sites.","evidenceIds":["e8","e11"]},{"text":"Wallex shows the approving decree in force from 12 September 2015.","evidenceIds":["e7"]}],"limitations":["Read in the Wallex French text of the Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the Site Coordination Commission (LEGISLATION; Wallex shows it in force from 12 September 2015) and in the Belgian Official Gazette of 2 September 2015 (SECONDARY extraction with the French, German and Dutch versions). The decree of 30 April 2009 on the information, coordination and organisation of sites under, on or above roads and watercourses, to which every article refers, is archived as walloon-road-works-decree-2009 (Wallex consolidated French text); only its art. 8 was read for this proposition. Later amendments and force on 8 December 2026 were not verified. The gazette OCR renders the euro sign as 'S'.","The Dutch gazette text is a translation; the French Wallex text was used to check meaning. Art. 8 of the decree lists the persons; whether a given construction company has 'the right to use the road or watercourse to execute sites' (art. 8, 6°) depends on its situation and is not established here.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."]}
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

## lk-3000ca45-8060-4e8e-be2d-b10253976ad8

- inputSha256: `11ffc635831cd714e642d50358202337e8631cb842100f3b74c1703fefb7fb0f`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-rules-decree-2015-07-16-gazette/p-61e01b625579f77d54cdbf86 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-ddb9136117abebb0808ff641 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-5d76daab2e8c8c1cdfc4aec1 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-9e3ddbfacb67e8cb30234c49 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-8baac9dd8e35121898ff39e9 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-212eee2cde0f322f2fbae593 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-3c21f739dbb4955677e838be (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-0cdec41727889c356f7b3ec2 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2bc894f3cfd2e49679c40cce (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-af73e24a693b5eb3329ab0d6 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-3f06103c571171dc37819845 (context), walloon-road-works-decree-2009/p-caf10d43940fcf158ebac4b9 (context), walloon-road-works-decree-2009/p-1a7d691934f5e41cc71f70f5 (cited), walloon-road-works-decree-2009/p-5ace0dbe1dc846348ebbc010 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3000ca45-8060-4e8e-be2d-b10253976ad8","kind":"obligation","title":"Minutes of a Walloon site coordination meeting list the project, the pilot coordinator, project changes, the description and phasing of the works, invitees and attendees, tender-document items and the coordination agreement, and are dated and signed by the coordination applicant (technical regulation of 20 March 2015, art. 6)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-ddb9136117abebb0808ff641","quote":"Het proces-verbaal wordt gedagtekend en ondertekend door de aanvrager van de coördinatie."},{"id":"e2","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-8baac9dd8e35121898ff39e9","quote":"Le procès-verbal est daté et signé par le demandeur de coordination."},{"id":"e3","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-ddb9136117abebb0808ff641","quote":"Het proces-verbaal bedoeld in artikel 15 van het decreet bevat :"},{"id":"e4","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-ddb9136117abebb0808ff641","quote":"2o de naam van de coördinerende persoon"},{"id":"e5","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-ddb9136117abebb0808ff641","quote":"6o de lijst van de personen die uitgenodigd zijn en van de personen aanwezig of vertegenwoordigd op de"},{"id":"e6","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-3c21f739dbb4955677e838be","quote":"le procès-verbal de la réunion de coordination."},{"id":"e7","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-af73e24a693b5eb3329ab0d6","quote":"En vigueur du 12/09/2015 au ..."},{"id":"e8","sourceId":"walloon-road-works-decree-2009","passageId":"p-1a7d691934f5e41cc71f70f5","quote":"Le demandeur de coordination dresse un procès-verbal de la réunion de coordination lequel est envoyé à l'ensemble des parties présentes ou convoquées, dans les sept jours de la réunion."}],"actor":{"text":"The applicant for coordination under art. 15 of the decree of 30 April 2009.","evidenceIds":["e1","e2","e8"]},"action":{"text":"Draw up minutes of the coordination meeting containing the project title, the pilot coordinator and contact details, changes to the projects or perimeter, the description of the works with phasing and execution constraints, the list of persons invited and present or represented, any items for tender documents under the code of good practice, and the agreement of art. 15, § 2 of the decree; date and sign them.","evidenceIds":["e8","e3","e4","e5"]},"conditions":[{"text":"The minutes form part of the common application dossier for site-execution authorisation.","evidenceIds":["e6"]}],"timing":[{"text":"Under art. 15, § 7 of the decree of 30 April 2009 the applicant sends the minutes to all parties present or convened within seven days of the meeting.","evidenceIds":["e8"]},{"text":"Wallex shows the approving decree in force from 12 September 2015.","evidenceIds":["e7"]}],"limitations":["Read in the Wallex French text of the Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the Site Coordination Commission (LEGISLATION; Wallex shows it in force from 12 September 2015) and in the Belgian Official Gazette of 2 September 2015 (SECONDARY extraction with the French, German and Dutch versions). The decree of 30 April 2009 on the information, coordination and organisation of sites under, on or above roads and watercourses, to which every article refers, is archived as walloon-road-works-decree-2009 (Wallex consolidated French text); only its art. 15, § 7 was read for this proposition, not the rest of art. 15 (the agreement of § 2 and the pilot coordinator of § 3). Later amendments and force on 8 December 2026 were not verified. The gazette OCR renders the euro sign as 'S'.","The Dutch translation calls the 'coordinateur-pilote' 'coördinerende persoon'. Relevance to Flie is limited to storing the minutes with a site.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."]}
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

## lk-7078dd45-3882-440a-8be8-aeb8b42583e6

- inputSha256: `229d6c104f70e6c92bbfe1c86db27f0a68146ea072d7554478a49fce8cfa8595`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (context), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (cited), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7078dd45-3882-440a-8be8-aeb8b42583e6","kind":"obligation","title":"Besluit Vlaamse Codex Wonen art. 5.189 § 2, first paragraph, 6°, a) (version from 1 January 2026): for the electrical installation works of the renovation allowance (installing or replacing the elements that distribute power and telecom in the dwelling, including connection to the public grid and placing the meter installation), the installation's conformity with the AREI must be shown by an attestation of an accredited inspection body dated after the works and before the application date","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"6° voorbereidingswerken in functie van elektriciteit en sanitair:"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;"}],"actor":{"text":"Applicant for the allowance; in practice the electrical contractor's work must be inspected by an accredited inspection body (erkend keuringsorgaan).","evidenceIds":["e1"]},"action":{"text":"Electrical installation works count only with an AREI conformity attestation from an accredited inspection body.","evidenceIds":["e1"]},"conditions":[{"text":"Category 6° also covers replacing central-heating pipes (including floor or wall heating) and renewing plumbing pipes and drains.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The attestation must date from after the works and before the application date.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.189 is shown in its version from 1 January 2026 (version ID 1535853). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","The AREI inspection itself (who may inspect, what is checked) is under REG-36746b90 and was not read here.","Flie could remind the office that the customer will need an inspection attestation dated after the works; it must not state that an installation is compliant or that the attestation exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d5be8197-d119-47c3-808e-26db50d52306

- inputSha256: `4c6cc1e9a6842afbb99a527ba1edb54bba4a39d0a1cc186f3a859e05bc64a9a0`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-rules-decree-2015-07-16-fr/p-8c227cd993e19da0f7f88ef0 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-4512485660bc6b50207616e9 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-6f0c8a846c84e9cf8cdabca2 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-575e5bf718643e96490ce487 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-fa867ac09b0eff01b7bdcb26 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-a4fba1bf2dbbafc290cc4ff4 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-fd2c725de6874b9f127dcdf2 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-f5e93e3edf4f8decacf87531 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-1c4dd16276ced2c0bd4a820b (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2bc894f3cfd2e49679c40cce (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-af73e24a693b5eb3329ab0d6 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-3f06103c571171dc37819845 (context), walloon-road-works-decree-2009/p-89208988b16d8950fd78edf8 (context), walloon-road-works-decree-2009/p-8f9f870319e59c0e550e4485 (cited), walloon-road-works-decree-2009/p-35a18e2094a3fd0213a50868 (cited), walloon-road-works-decree-2009/p-2dea38022a6c79513532be44 (context), walloon-road-works-decree-2009/p-fb9ebfdd854912efccdaada2 (context), walloon-road-works-decree-2009/p-a63abf4eb48dedac3c1ec60a (cited), walloon-road-works-decree-2009/p-287b1870deec34dc12ea2c8e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d5be8197-d119-47c3-808e-26db50d52306","kind":"obligation","title":"Walloon site-execution authorisation decision (grant, partial grant or refusal) contains at least the application information, the guarantee amount absent another agreed form, and the conditions of grant (technical regulation of 20 March 2015, art. 11)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"La décision d'autorisation, d'autorisation partielle ou de refus d'exécution de chantier prise sur la demande d'autorisation visée à l'article 23 du décret comprend au minimum:"},{"id":"e2","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"les informations et les documents visés selon le cas à l'article 8 ou 9 du présent règlement"},{"id":"e3","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"le montant de la garantie qui doit être constituée pour répondre au prescrit de l'article 29 du décret"},{"id":"e4","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"les conditions d'octroi de l'autorisation."},{"id":"e5","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-fa867ac09b0eff01b7bdcb26","quote":"3o les conditions d’octroi de l’autorisation."},{"id":"e6","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-f5e93e3edf4f8decacf87531","quote":"3o de toekenningsvoorwaarden van de machtiging."},{"id":"e7","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"à défaut d'accord entre le ou les gestionnaires et le bénéficiaire de l'autorisation d'exécution de chantier sur une autre forme de constitution"},{"id":"e8","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-af73e24a693b5eb3329ab0d6","quote":"En vigueur du 12/09/2015 au ..."},{"id":"e9","sourceId":"walloon-road-works-decree-2009","passageId":"p-8f9f870319e59c0e550e4485","quote":"la décision du gestionnaire octroyant ou refusant l'autorisation d'exécution de chantier est notifiée par envoi au coordinateur-pilote, au demandeur de coordination ou au maître d'ouvrage visé à l'article 17"},{"id":"e10","sourceId":"walloon-road-works-decree-2009","passageId":"p-8f9f870319e59c0e550e4485","quote":"Le gestionnaire peut également octroyer une autorisation partielle d'exécution de chantier."},{"id":"e11","sourceId":"walloon-road-works-decree-2009","passageId":"p-35a18e2094a3fd0213a50868","quote":"Cet article entrera en vigueur le 1er décembre 2017 (voyez l'article 52, al. 3 )."},{"id":"e12","sourceId":"walloon-road-works-decree-2009","passageId":"p-a63abf4eb48dedac3c1ec60a","quote":"personne qui entend effectuer les travaux et a introduit, seule ou par l'intermédiaire d'un coordinateur-pilote, et obtenu une autorisation d'exécution de chantier"}],"actor":{"text":"The road or waterway manager (gestionnaire), who decides on an application for authorisation to execute a site and has the decision notified to the coordinator-pilot, the coordination requester or the client (decree of 30 April 2009, art. 23, § 1).","evidenceIds":["e1","e9","e10"]},"action":{"text":"Include in the decision at least: (1) the information and documents of the common (art. 8) or simplified (art. 9) application dossier; (2) unless the road or waterway manager(s) and the beneficiary agreed another form, the amount of the guarantee to be constituted under art. 29 of the decree; (3) the conditions on which the authorisation is granted.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"The guarantee amount is stated only where the manager(s) and the beneficiary of the site-execution authorisation have not agreed another form of constitution.","evidenceIds":["e7"]},{"text":"The beneficiary of the authorisation is the person who intends to carry out the works and who applied for and obtained the authorisation, alone or through a coordinator-pilot (decree art. 1, 12°).","evidenceIds":["e12"]}],"timing":[{"text":"Wallex shows the decree approving the regulation in force from 12 September 2015, with no end date.","evidenceIds":["e8"]},{"text":"The Wallex copy of the decree of 30 April 2009 notes under art. 23 that this article enters into force on 1 December 2017 (art. 52, third paragraph).","evidenceIds":["e11"]}],"limitations":["Read in the Wallex French text of the Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the Site Coordination Commission (LEGISLATION; Wallex shows it in force from 12 September 2015) and in the Belgian Official Gazette of 2 September 2015 (SECONDARY extraction with the French, German and Dutch versions). The decree of 30 April 2009 on the information, coordination and organisation of sites under, on or above roads and watercourses, to which every article refers, is archived as walloon-road-works-decree-2009 (Wallex French consolidation, shown in force from 1 January 2021); its arts. 1, 8, 16, 17, 23 and 29 were read in a second reading on 9 December 2026, the rest was not. Later amendments and force on 8 December 2026 were not verified. The gazette OCR renders the euro sign as 'S'.","Relevance to Flie: a company holding a Walloon site-execution authorisation could record its conditions and guarantee amount with the site. Under art. 1, 12° of the decree the beneficiary is the person who intends to carry out the works and who applied for and obtained the authorisation, alone or through a coordinator-pilot; a contractor working for a cable or pipe manager or another client is the beneficiary only if it holds the authorisation itself, which depends on the facts of each site.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-6b3d1c6fe2965370b0ab9a60 (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
8o ligging van het netwerk : ligging op het plan en in de diepte;
9o oppervlakte van de werf : ze wordt bepaald door de lengte van de werf vermenigvuldigd door de breedte van
het openbaar domein.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-3ddbd30dc4e7e7557c4ce8ab (cited by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 2. Verplichting om zich te doen kennen.
De personen bedoeld in artikel 8 van het decreet moet zich bij de Coördinatiecommissie van de werven doen
kennen, door hun dossier in te dienen dat o.a. de volgende informatie bevat :
1o hun naam of handelsnaam, adres, e-mailadres en telefonische gegevens;
2o de naam van de contactpersoon, zijn postadres, zijn e-mailadres en zijn telefonische gegevens;
3o het ondernemingsnummer, indien bestaand;
4o de aard van de verzekerde diensten (beheer van het openbaar domein, watervoorziening of waterdistributie,
riolering en opvang van afvalwater, ontwatering, vervoer of distributie van energie, het vervoer, het ophalen of de
verdeling van vloeistoffen, telecommunicaties,...) en van de uitgebate installaties;
5o de geografische plaatsen waar de installaties worden uitgebaat, met vermelding van de gemeenten en plaatsen.
Elke wijziging van de punten 1o tot 5o van het vorig lid, wordt uiterlijk binnen dertig kalenderdagen van hun
inwerkintreding, aan de Commissie meegedeeld.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-945e24f04fab3ee5f4842203 (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 3. Programmering van de werven.
De programmering van de werven wordt naar de Commissie gestuurd overeenkomstig de bepalingen van
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-98faba5fa9e37dac0ba1290f (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 1 er. Dispositions générales.
Pour l'application du présent règlement, on entend par:
1° décret: le décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers, sous, sur et au-dessus des voiries ou des cours d'eau;
2° gestionnaire: l'autorité publique dont relève la voirie ou le cours d'eau sous, sur ou au-dessus duquel les travaux sont exécutés ou la personne à laquelle l'autorité en question a concédé la mise à disposition ou la gestion de cette voirie ou de ce cours d'eau;
3° localisation du chantier: la localisation reprend pour les voiries et les cours d'eau, le nom de la ou des commune(s) concernée(s), de la ou des rue(s) et du ou des tronçon(s) inclus dans le périmètre. Pour les cours d'eau, elle reprend le nom de la ou des commune(s) concernée(s), la dénomination du cours d'eau et du tronçon inclus dans le périmètre;
4° périmètre: la ou les zones délimitées par la longueur des travaux envisagés et la largeur du domaine public;
5° réseau et tronçon de réseau: les câbles, canalisations et gaines gérés par les gestionnaires de câbles et canalisations et destinés au transport, à la distribution ou à la collecte de matière, de fluides ou de signaux de télécommunication;
6° raccordement: point de connexion de l'utilisateur du réseau au réseau ou tronçon de réseau;
7° installations: les réseaux, tronçons de réseau et raccordements, en ce compris leurs équipements et leurs ouvrages connexes;
8° position du réseau: localisation en plan et en profondeur;
9° surface de chantier: elle est déterminée par la longueur du chantier multipliée par la largeur du domaine public;
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-194f38ed58888df65fdba1fa (cited by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 2. Obligation de se faire connaître.
Les personnes visées à l'article 8 du décret se font connaître auprès de la Commission de coordination des chantiers, en introduisant leur dossier qui reprend notamment les informations suivantes:
1° leur nom ou dénomination sociale, adresse, adresse e-mail et coordonnées téléphoniques;
2° le nom de la personne de contact, son adresse postale, son adresse e-mail et ses coordonnées téléphoniques;
3° le numéro d'entreprise, si existant;
4° la nature des services assurés (gestion du domaine public, adduction ou distribution d'eau, égouttage et collecte d'eau usée, démergement, transport ou distribution d'énergie, transport, collecte ou distribution de fluides, télécommunications,...) et des installations exploitées;
5° les aires géographiques où les installations sont exploitées, en précisant les communes et les localités.
Toutes les modifications à apporter aux points 1° à 5° de l'alinéa précédent sont communiquées, au plus tard dans les trente jours calendrier de leur entrée en vigueur, à la Commission.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-c67defcc1f08fdbd262c85b8 (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 3. La programmation des chantiers.
La programmation des chantiers est envoyée à la Commission conformément aux dispositions de l'article 11 du décret et reprend les éléments suivants pour chaque chantier:
1° le nom ou la dénomination sociale des personnes physiques ou morales visées à l'article 8 du décret;
2° le nom de la personne de contact responsable du programme communiqué, son adresse postale, son adresse e-mail et ses coordonnées téléphoniques;
3° l'intitulé du projet;
4° la localisation des travaux envisagés;
5° la description des travaux envisagés assortie, le cas échéant, des contraintes internes et externes;
6° La période d'exécution au cours de laquelle le début des travaux est envisagé en précisant au minimum l'année de leur réalisation et leur durée estimée en jours ouvrables.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2bc894f3cfd2e49679c40cce (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616, lk-3000ca45-8060-4e8e-be2d-b10253976ad8, lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
§2. Le cautionnement global est reconduit tacitement d'année en année.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-af73e24a693b5eb3329ab0d6 (cited by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616, lk-3000ca45-8060-4e8e-be2d-b10253976ad8, lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 16. Plan de récolement.
La remise des attestions prévues aux articles 35 et 38 du décret entraîne la libération du cautionnement.
Vu pour être annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 fixant les modalités d'application prévues aux articles 8, 11, 14, 15, 16, 17, 23 et 29 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président, P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55947
(Numac : 2015203921)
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

### walloon-site-coordination-rules-decree-2015-07-16-fr p-3f06103c571171dc37819845 (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616, lk-3000ca45-8060-4e8e-be2d-b10253976ad8, lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Accès rapides
Gallilex
```

### walloon-road-works-decree-2009 p-79a74d1fe4ba64ea695808d6 (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 7 bis .
Le Gouvernement nomme les membres du Comité sur proposition de la Commission. Il peut financer le fonctionnement du Comité technique (modifié par décret du 28 novembre 2013) .
Titre II
Obligations préalables à l'exécution d'un chantier
Chapitre premier
Obligation de se faire connaître
```

### walloon-road-works-decree-2009 p-1cbd260c92c66eeb64556dff (cited by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

```text
Art. 8.
Sont tenues de se faire connaître auprès de la Commission, dans les cent vingt jours de l'entrée en vigueur du présent décret, par envoi, les personnes (...) suivantes:
1° les opérateurs de réseaux de télécommunications;
2° les opérateurs de radio-télédistribution;
DRW du 28 novembre 2013, art. 9, 2°
3° Les gestionnaires de réseaux de transport et de distribution d'énergie;
4° les transporteurs, les distributeurs et les collecteurs de fluides;
5° les gestionnaires ainsi que les personnes morales qui en dépendent et qui disposent du droit d'utiliser la voirie ou le cours d'eau pour y exécuter des chantiers;
6° celles qui disposent du droit d'utiliser la voirie ou le cours d'eau pour y exécuter des chantiers.
Toute personne (...)visée à l'alinéa 1er est tenue de se faire connaître dans les cent vingt jours qui suivent la date à laquelle elle acquiert le droit d'utiliser la voirie ou le cours d'eau pour y exécuter des chantiers.
DRW du 28 novembre 2013, art. 9, 3°
La Commission définit dans un règlement la manière dont les personnes définies aux alinéas précédents se font connaître auprès de la Commission ainsi que les informations qui doivent lui être envoyées. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge (modifié par décret du 28 novembre 2013)
```

### walloon-road-works-decree-2009 p-dbc1e8970bf3f3f996c1e4f2 (context by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616)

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

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-61e01b625579f77d54cdbf86 (context by lk-3000ca45-8060-4e8e-be2d-b10253976ad8)

```text
Art. 5. De oproeping.
De oproeping voor de coördinatievergadering bedoeld in artikel 15 van het decreet, bevat de volgende informatie :
1o de naam en handelsnaam van de personen die de coördinatieaanvraag hebben gekregen en van diegene die
geantwoord hebben alsook hun antwoorden;
2o de identificatie van de beheerher(s) betrokken bij de werf;
3o het opschrift van het project;
4o de plaats, datum en uur van de coördinatievergadering;
5ode agenda van de vergadering, met op zijn minst de elementen bedoeld in artikel 15, § 2 en 3 van het decreet;
6o voor de personen die positief geantwoord hebben op het coördinatieverzoek, een aanvraag om tijdens deze
vergadering, op een plan op schaal 1/2 500e of groter het project van de werken in een schetsstadium mee te delen
alsook alle nuttige informatie;
7o voor de personen die geen informatie hebben meegedeeld overeenkomstig artikel 1, 8o, een aanvraag om vóór
de coördinatievergadering, de bijkomende informatie die nuttig is voor de ligging van hun netwerken (detectie,
boringen, enz...) mee te delen of in te zamelen.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-ddb9136117abebb0808ff641 (cited by lk-3000ca45-8060-4e8e-be2d-b10253976ad8)

```text
Art. 6. Het proces-verbaal.
Het proces-verbaal bedoeld in artikel 15 van het decreet bevat :
1o het opschrift van het project;
2o de naam van de coördinerende persoon, een natuurlijke of rechtspersoon die krachtens artikel 15, § 3, van het
decreet wordt aangewezen, zijn handelsnaam, zijn postadres, zijn e-mailadres en zijn telefonische gegevens;
3o als de coördinerende persoon een rechtspersoon is, de naam van de contactpersoon, zijn postadres,
zijn e-mailadres en zijn telefonische gegevens;
4o de vermelding van de wijzigingen aangebracht aan de projecten en in voorkomend geval, aan de betrokken
omtrek;
5o de omchrijving van de werken, hun faseringen en uitvoeringsverplichtingen waarin o.a. de aard van de
installaties van de af te danken of te verplaatsen en uit te voeren werken wordt aangeduid, alsook de geplande
ontmanteling van de bestaande afgedankte installaties en de voor de uitvoering van de werken voorgestelde
technieken;
6o de lijst van de personen die uitgenodigd zijn en van de personen aanwezig of vertegenwoordigd op de
coördinatievergadering;
7o in voorkomend geval, de elementen die in de documenten moeten voorkomen overeenkomstig de goede
praktijkcode zoals bepaald in artikel 1, 13o, van het decreet;
8o de overeenkomst zoals bedoeld in artikel 15, § 2, van het decreet;
Het proces-verbaal wordt gedagtekend en ondertekend door de aanvrager van de coördinatie.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-5d76daab2e8c8c1cdfc4aec1 (context by lk-3000ca45-8060-4e8e-be2d-b10253976ad8)

```text
Art. 7. De overeenkomst.
Krachtens artikel 15, § 2, van het decreet, maakt de coördinerende persoon een overeenkomst op die de rechten en
verplichtingen van de deelnemers aan de coördinatie bepaalt, alsook de modaliteiten en verdeling van de kosten i.v.m.
de coördinatie.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-9e3ddbfacb67e8cb30234c49 (context by lk-3000ca45-8060-4e8e-be2d-b10253976ad8)

```text
Art. 5. La convocation.
La convocation à la réunion de coordination visée à l'article 15 du décret, comprend les informations suivantes:
1° le nom ou la dénomination sociale des personnes, qui ont reçu la demande de coordination et de celles qui y ont répondu ainsi que leurs réponses;
2° l'identification du ou des gestionnaires concernés par le chantier;
3° l'intitulé du projet;
4° le lieu, la date et l'heure de la réunion de coordination;
5° l'ordre du jour de la réunion, reprenant au minimum les éléments visés à l'article 15, §2 et 3 du décret;
6° pour les personnes ayant répondu positivement à la demande de coordination, une demande à communiquer lors de cette réunion, un plan à l'échelle 1/2 500 e ou plus grande, le projet des travaux au stade de l'esquisse crayon ainsi que toutes les informations utiles;
7° pour les personnes n'ayant pas communiqué des informations conformément à l'article 1 er, 8°, une demande de communiquer avant la réunion de coordination ou à collecter, les informations complémentaires utiles à la localisation de leurs réseaux (détection, sondages, etc...).
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-8baac9dd8e35121898ff39e9 (cited by lk-3000ca45-8060-4e8e-be2d-b10253976ad8)

```text
Art. 6. Le procès-verbal.
Le procès-verbal visé à l'article 15 du décret contient:
1° l'intitulé du projet;
2° le nom du coordinateur-pilote, personne physique ou morale désignée en vertu de l'article 15, §3 du décret, sa dénomination sociale, son adresse postale, son adresse e-mail et ses coordonnées téléphoniques;
3° si le coordinateur-pilote est une personne morale, le nom de la personne de contact, son adresse postale, son adresse e-mail et ses coordonnées téléphoniques;
4° la mention des modifications apportées aux projets et le cas échéant, au périmètre concerné;
5° le descriptif des travaux, leurs phasages et contraintes d'exécution indiquant notamment la nature des installations des ouvrages à désaffecter ou à déplacer et à réaliser, le démontage projeté des installations existantes désaffectées et les techniques proposées pour la réalisation des travaux;
6° la liste des personnes invitées et des personnes présentes ou représentées à la réunion de coordination;
7° le cas échéant, les éléments à faire figurer dans les documents de marché conformément au Code de bonne pratique tel que défini à l'article 1 er, 13° du décret;
8° la convention telle que prévue à l'article 15, §2 du décret;
Le procès-verbal est daté et signé par le demandeur de coordination.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-212eee2cde0f322f2fbae593 (context by lk-3000ca45-8060-4e8e-be2d-b10253976ad8)

```text
Art. 7. La Convention.
En vertu de l'article 15, §2 du décret, le coordinateur-pilote établit une convention qui définit les droits et obligations des participants à la coordination, les modalités et la répartition des coûts liés à la coordination.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-3c21f739dbb4955677e838be (cited by lk-3000ca45-8060-4e8e-be2d-b10253976ad8)

```text
Art. 8. Le dossier commun de demande d'autorisation d'exécution de chantier.
Le dossier commun de demande d'autorisation d'exécution de chantier visé à l'article 16, §1 er du décret est établi au moyen d'un formulaire qui reprend notamment les informations suivantes et/ou documents suivants:
1° le nom ou dénomination sociale, adresse postale, adresse e-mail et coordonnées téléphoniques du coordinateur désigné et s'il s'agit d'une personne morale, le nom de la personne de contact responsable de la coordination, son adresse postale, adresse e-mail et coordonnées téléphoniques;
2° la localisation du chantier;
3° l'intitulé du projet;
4° le périmètre du chantier;
5° sur le périmètre ou sur une partie de celui-ci convenue avec le gestionnaire lors de la réunion de coordination, le ou les plan(s) à l'échelle 1/500 e ou à l'échelle convenue lors de la réunion de coordination, qui reprend le projet des travaux ainsi que les coupes transversales au 1/100 e des installations projetées, dont le tracé tient compte des informations reçues visées aux articles 4, 8°, et 5, 6° du présent arrêté;
6° une note descriptive indiquant la nature des installations, les ouvrages à désaffecter, à déplacer et à réaliser, le cas échéant, le démontage projeté des installations existantes désaffectées ou à déplacer et les techniques proposées pour la réalisation des travaux;
7° la durée et la période d'exécution prévue du chantier;
8° les phases éventuelles de réalisation des travaux en précisant la période en jours ouvrables de début de chaque phase;
9° le procès-verbal de la réunion de coordination.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-0cdec41727889c356f7b3ec2 (context by lk-3000ca45-8060-4e8e-be2d-b10253976ad8)

```text
Art. 9. Le dossier simplifié de demande d'autorisation d'exécution de chantier.
Le dossier simplifié de demande d'autorisation d'exécution de chantier visé à l'article 17 du décret est établi au moyen d'un formulaire reprenant notamment les informations suivantes et/ou documents suivants:
1° les noms ou dénomination sociale, adresse postale, adresse e-mail et coordonnées téléphoniques du maître d'ouvrage et s'il s'agit d'une personne morale, le nom de la personne de contact responsable, son adresse postale, adresse e-mail et ses coordonnées téléphoniques;
2° Les motifs parmi ceux visés à l'article 17 justifiant que le recours au dossier simplifié de demande d'autorisation d'exécution de chantier est bien applicable;
3° la localisation du chantier;
4° l'intitulé du projet;
5° le périmètre du chantier;
6° sur le périmètre ou sur une partie de celui-ci convenue avec le gestionnaire, le ou les plan(s) à l'échelle 1/500 E ou à l'échelle convenue avec le gestionnaire, qui reprend le projet des travaux ainsi que les coupes transversales au 1/100 e des installations projetées dont le tracé tient compte des informations reçues telles que prévues à l'article 4, 8°;
7° une note descriptive indiquant la nature des installations, les ouvrages à désaffecter, à déplacer et à réaliser, le cas échéant, le démontage projeté des installations existantes désaffectées et les techniques proposées pour la réalisation des travaux;
8° la durée et la période d'exécution prévue du chantier en jours ouvrables;
9° les phases éventuelles de réalisation des travaux en précisant la période de début de chaque phase.
```

### walloon-road-works-decree-2009 p-caf10d43940fcf158ebac4b9 (context by lk-3000ca45-8060-4e8e-be2d-b10253976ad8)

```text
§6. La Commission établit, dans un règlement, le barème du coordinateur-pilote. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge.
```

### walloon-road-works-decree-2009 p-1a7d691934f5e41cc71f70f5 (cited by lk-3000ca45-8060-4e8e-be2d-b10253976ad8)

```text
§7. Le demandeur de coordination dresse un procès-verbal de la réunion de coordination lequel est envoyé à l'ensemble des parties présentes ou convoquées, dans les sept jours de la réunion.
DRW du 28 novembre 2013, art. 16, 9°
La Commission établit, dans un règlement, le modèle du procès-verbal. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge.
```

### walloon-road-works-decree-2009 p-5ace0dbe1dc846348ebbc010 (context by lk-3000ca45-8060-4e8e-be2d-b10253976ad8)

```text
§8. Les personnes présentes ou convoquées lors de la réunion de coordination envoient leur accord, leurs observations ou les renseignements sollicités dans les sept jours de la réception du procès-verbal visé au §7.
----
(modifié par décret du 28 novembre 2013)
Chapitre IV
L'autorisation d'exécution de chantier
Section première
Élaboration du dossier de demande d'autorisation d'exécution de chantier
Sous-section première
Élaboration du dossier commun de demande d'autorisation d'exécution de chantier
```

### brussels-air-climate-energy-code-2013 p-5bce9dee6506e5425770c6ca (context by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

```text
(1)<ORD 2021-06-17/10, art. 17, 012; Inwerkingtreding : 05-07-2021>
```

### brussels-air-climate-energy-code-2013 p-483b83aea2c3bb683c206722 (cited by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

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

### brussels-air-climate-energy-code-2013 p-3f1e6a806880c00e6b194740 (context by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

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

### brussels-air-climate-energy-code-2013 p-9ee1ef4f2da877d54fb5c987 (cited by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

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

### brussels-air-climate-energy-code-2013 p-0a18e3c4040fc7d363f5d4ae (context by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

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

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (context by lk-7078dd45-3882-440a-8be8-aeb8b42583e6)

```text
§2. De werkzaamheden worden hierna limitatief opgesomd in de volgende categorieën:
1° dakrenovatie:
a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;
b) de afbraak van dakstructuren en de vervanging door draagkrachtige elementen;
c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;
d) het aanbrengen van een onderdak bij hellende daken en de waterdichte bedekking;
e) de behandeling van houten dakstructuren tegen zwammen en insecten;
f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;
g) het vervangen en plaatsen van dakgoten en afvoerpijpen;
2° buitenmuurrenovatie:
a) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°, van het Energiebesluit van 19 november 2010;
b) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010;
c) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010;
d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);
e) de verwijdering van asbesthoudende gevelbekleding;
f) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;
g) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);
h) ...;
i) ...;
j) ...;
```

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (cited by lk-7078dd45-3882-440a-8be8-aeb8b42583e6)

```text
3° renovatie van buitenschrijnwerk:
a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) ...;
f) ....
5° voorbereiding in functie van isolatie:
a) de behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met de producten die de muur waterdicht maken;
b) de behandeling van muren tegen kelder- of huiszwam;
c) de behandeling van draagvloeren tegen zwammen en insecten;
d) de behandeling van ondergrondse muren tegen insijpelend vocht;
6° voorbereidingswerken in functie van elektriciteit en sanitair:
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming waaronder ook vloer- of wandverwarming;
```

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (cited by lk-7078dd45-3882-440a-8be8-aeb8b42583e6)

```text
c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;
7° sanitaire toestellen:
a) de vernieuwing van de bestaande sanitaire toestellen of de plaatsing van maximaal één douche, één ligbad, twee wastafels en één wc, als die nog niet aanwezig zijn in de woning;
b) het plaatsen en vervangen van een regenwaterinstallatie;
8° binnenrenovatie:
a) de afbraak van binnenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien;
b) de afbraak en opbouw van draagkrachtige vloerelementen en dekvloeren tussen de woonverdiepingen;
c) de natte of droge bepleistering op de binnenmuren, de binnenkant van de buitenmuren met gips-, kalk- en leembepleistering, de onderkant van draagvloeren en de onderkant van de dakstructuren;
d) het plaatsen van vaste trappen in de woning zodat de verbinding tussen de verdiepingen veilig beloopbaar is, met inbegrip van het plaatsen van leuningen en borstweringen.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°.
Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:
1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen.
```

### flemish-housing-code-government-decree-2021 p-9bce90d1d83e76fdcab6ad29 (context by lk-7078dd45-3882-440a-8be8-aeb8b42583e6)

```text
§3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en met g), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als:
1° ze samen worden uitgevoerd met de dakisolatie, vermeld in paragraaf 2, eerste lid 1°, a) en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, worden uitgevoerd aan hetzelfde constructieonderdeel van de premiewoning zodat dit constructieonderdeel voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010;
2° ze samen worden uitgevoerd met de zoldervloerisolatie, vermeld in paragraaf 2, eerste lid, 1°, a), en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en g), betrekking hebben op het constructieonderdeel dat de geïsoleerde zoldervloer die voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010, omhult.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a) of d).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a).
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-8c227cd993e19da0f7f88ef0 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
§2. Ce tarif est établi au 1 er janvier 2015 et sera adapté au 1 er janvier de chaque année en fonction de l'indice des prix à la consommation du mois de janvier de l'année en cours.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-4512485660bc6b50207616e9 (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 11. La décision.
La décision d'autorisation, d'autorisation partielle ou de refus d'exécution de chantier prise sur la demande d'autorisation visée à l'article 23 du décret comprend au minimum:
1° les informations et les documents visés selon le cas à l'article 8 ou 9 du présent règlement;
2° à défaut d'accord entre le ou les gestionnaires et le bénéficiaire de l'autorisation d'exécution de chantier sur une autre forme de constitution, le montant de la garantie qui doit être constituée pour répondre au prescrit de l'article 29 du décret;
3° les conditions d'octroi de l'autorisation.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-6f0c8a846c84e9cf8cdabca2 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 12. L'information concernant les travaux dispensés de l'autorisation préalable d'exécution de chantiers.
Le dossier d'information concernant les travaux dispensés de l'autorisation préalable d'exécution de chantiers visé à l'article 19 du décret reprend notamment les informations suivantes et/ou documents suivants:
1° le nom ou dénomination sociale, adresse postale, numéro de téléphone, numéro de fax et adresse e-mail du coordinateur désigné et s'il s'agit d'une personne morale, le nom de la personne de contact responsable de la coordination, son adresse postale, numéro de téléphone, numéro de fax et adresse e-mail;
2° la localisation du chantier;
3° l'intitulé du projet;
4° le périmètre du chantier;
5° le cas échéant, sur le périmètre ou sur une partie de celui-ci convenue avec le gestionnaire, un plan à l'échelle 1/500 e ou à l'échelle demandée par le gestionnaire, le projet des travaux dont le tracé tient compte des informations reçues telles que prévues à l'article 4, 8°;
6° une note descriptive indiquant la nature des installations, les ouvrages à désaffecter et à réaliser, le démontage projeté des installations existantes désaffectées et les techniques proposées pour la réalisation des travaux;
7° la durée du chantier en jours ouvrables.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-575e5bf718643e96490ce487 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
§ 2. Ce tarif est établi au 1er janvier 2015 et sera adapté au 1er janvier de chaque année en fonction de l’indice des
prix à la consommation du mois de janvier de l’année en cours.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-fa867ac09b0eff01b7bdcb26 (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 11. La décision.
La décision d’autorisation, d’autorisation partielle ou de refus d’exécution de chantier prise sur la demande
d’autorisation visée à l’article 23 du décret comprend au minimum :
1o les informations et les documents visés selon le cas à l’article 8 ou 9 du présent règlement;
2o à défaut d’accord entre le ou les gestionnaires et le bénéficiaire de l’autorisation d’exécution de chantier sur une
autre forme de constitution, le montant de la garantie qui doit être constituée pour répondre au prescrit de l’article 29
du décret;
3o les conditions d’octroi de l’autorisation.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-a4fba1bf2dbbafc290cc4ff4 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 12. L’information concernant les travaux dispensés de l’autorisation préalable d’exécution de chantiers.
Le dossier d’information concernant les travaux dispensés de l’autorisation préalable d’exécution de chantiers visé
à l’article 19 du décret reprend notamment les informations suivantes et/ou documents suivants :
1o le nom ou dénomination sociale, adresse postale, numéro de téléphone, numéro de fax et adresse e-mail du
coordinateur désigné et s’il s’agit d’une personne morale, le nom de la personne de contact responsable de la
coordination, son adresse postale, numéro de téléphone, numéro de fax et adresse e-mail;
2o la localisation du chantier;
3o l’intitulé du projet;
4o le périmètre du chantier;
5o le cas échéant, sur le périmètre ou sur une partie de celui-ci convenue avec le gestionnaire, un plan à l’échelle
1/500e ou à l’échelle demandée par le gestionnaire, le projet des travaux dont le tracé tient compte des informations
reçues telles que prévues à l’article 4, 8o;
6o une note descriptive indiquant la nature des installations, les ouvrages à désaffecter et à réaliser, le démontage
projeté des installations existantes désaffectées et les techniques proposées pour la réalisation des travaux;
7o la durée du chantier en jours ouvrables.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-fd2c725de6874b9f127dcdf2 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
§ 2. Dit tarief wordt vastgelegd op 1 januari 2015 en zal op 1 januari van elk jaar worden aangepast op basis van
het indexcijfer der consumptieprijzen van de maand januari van het lopende jaar.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-f5e93e3edf4f8decacf87531 (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 11. De beslissing.
De beslissing tot machtiging, gedeeltelijke machtiging of weigering van de machtiging tot uitvoering van een werf
genomen op de aanvraag tot machtiging bedoeld in artikel 23 van het decreet bevat minstens :
1o de informatie en de documenten bedoeld volgens het geval in artikel 8 of 9 van dit reglement;
2o bij gebrek aan overeenkomst tussen de beheerder(s) en de begunstigde van de machtiging tot uitvoering van een
werf over een andere vorm van samenstelling, het bedrag van de waarborg die verstrekt moet worden om te voldoen
aan de voorschriften van artikel 29 van het decreet;
3o de toekenningsvoorwaarden van de machtiging.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-1c4dd16276ced2c0bd4a820b (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 12. Informatie betreffende de werken die vrijgesteld zijn van de voorafgaandelijke machtiging tot uitvoering
van de werven.
Het informatiedossier betreffende de werken die vrijgesteld zijn van de voorafgaandelijk machtiging tot uitvoering
van de werven bedoeld in artikel 19 van het decreet bevat o.a. de volgende informatie en/of documenten :
1o de naam of handelsnaam, postadres, telefoonnummer, faxnummer en e-mailadres van de aangewezen
coördinerende persoon en als het gaat om een rechtspersoon, de naam van de contactpersoon die verantwoordelijk is
voor de coördinatie, zijn postadres, telefoonnummer, faxnummer en e-mailadres;
2o de ligging van de werf;
3o het opschrift van het project;
4o de omtrek van de werf;
5o in voorkomende geval, op de omtrek of een deel ervan dat overeengekomen is met de beheerder, een plan op
schaal 1/500e of op de schaal aangevraagd door de beheerder, het project van de werken waarvan het tracé rekening
houdt met de ontvangen informatie zoals bedoeld in artikel 4, 8o;
6o een omschrijvingsnota waarin wordt vermeld : de aard van de installaties, de af te danken en uit te voeren
werken, de geplande ontmanteling van de bestaande afgedankte installaties en de voor de uitvoering van de werken
voorgestelde technieken;
7o de duur van de werf in werkdagen.
```

### walloon-road-works-decree-2009 p-89208988b16d8950fd78edf8 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 23.
DRW du 28 novembre 2013, art. 23, 1°
```

### walloon-road-works-decree-2009 p-8f9f870319e59c0e550e4485 (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
§1er. Selon que le chantier fait ou non l'objet d'une coordination, la décision du gestionnaire octroyant ou refusant l'autorisation d'exécution de chantier est notifiée par envoi au coordinateur-pilote, au demandeur de coordination ou au maître d'ouvrage visé à l'article 17, au Comité technique et, le cas échéant, aux autres gestionnaires visés à l'article 22.
Le gestionnaire peut également octroyer une autorisation partielle d'exécution de chantier.
```

### walloon-road-works-decree-2009 p-35a18e2094a3fd0213a50868 (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
§2. La Commission détermine dans un règlement, lequel est approuvé par le Gouvernement et publié au Moniteur belge, la forme et le contenu de la décision, laquelle sur le plan des conditions techniques d'exécution du chantier ne peut pas avoir pour conséquence de remettre les lieux autrement que dans leur pristin état et contient, au minimum, les informations suivantes
(modifié par décret du 28 novembre 2013) :
1° la localisation du chantier;
DRW du 28 novembre 2013, art. 23, 3°DRW du 28 novembre 2013, art. 23, 3°
2° le périmètredu chantier et plus particulièrement une vue en plan des travaux projetés ainsi que , le cas échéant le démontage projeté des installations existantes désaffectées;
3° la durée et la période prévue d'exécution du chantier;
4° le montant de la garantie qui doit être constituée pour satisfaire au prescrit de l'article 29;
DRW du 28 novembre 2013, art. 23, 4°
5° les phases éventuelles de réalisation des travaux en indiquant le début de chaque phase.
Cet article entrera en vigueur le 1er décembre 2017 (voyez l'article 52, al. 3 ).
```

### walloon-road-works-decree-2009 p-2dea38022a6c79513532be44 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 24.
```

### walloon-road-works-decree-2009 p-fb9ebfdd854912efccdaada2 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 52
Voir plus
Le Parlement wallon a adopté et Nous, Gouvernement, sanctionnons ce qui suit:
Titre premier
Généralités
Chapitre premier
Dispositions générales
```

### walloon-road-works-decree-2009 p-a63abf4eb48dedac3c1ec60a (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 1er.
Pour l'application du présent décret, on entend par:
1° « chantier »: tout travail isolé ou tout ensemble de travaux à exécuter sous, sur ou au-dessus de la voirie ou d'un cours d'eau ou le lieu de leur exécution;
2° « maître d'ouvrage »: la personne (...) , utilisateur du sol ou du sous-sol de la voirie ou du cours d'eau, qui initie des travaux sons, sur ou au-dessus de la voirie ou d'un cours d'eau et qui exécute ou fait exécuter ces travaux;
3° « maître d'œuvre »: la personne (...) qui assure l'étude, la conception ou la direction de l'exécution des travaux sous, sur ou au-dessus d'une voirie ou d'un cours d'eau;
4° « voirie »: la voirie publique terrestre routière, y compris celle destinée à être incorporée dans le domaine public, composée de toutes aires ou de toutes voies destinées à des fins de circulation publique, par quelque mode de déplacement que ce soit, ainsi que ses dépendances et l'espace aérien et souterrain y afférents;
5° « cours d'eau »: une voie navigable ou un canal ou un cours d'eau non navigable et leurs dépendances;
6° « gestionnaire »: l'autorité publique dont relève la voirie ou le cours d'eau sous, sur ou au-dessus duquel les travaux sont exécutés ou la personne à laquelle l'autorité en question a concédé la mise à disposition ou la gestion de cette voirie ou de ce cours d'eau ;
7° « gestionnaire de câbles et de canalisations »: la personne qui, dans le cadre de ses activités professionnelles ou tâches d'intérêt public, gère des câbles et/ou des canalisations sous, sur ou au-dessus de la voirie ou d'un cours d'eau;
8° « coordinateur-pilote »: la personne (...) désignée en vertu de l'article 15, chargée de la coordination, de l'élaboration et de l'introduction d'un dossier de demande d'autorisation d'exécution de chantier ainsi que de l'organisation de l'exécution d'un chantier lorsque plusieurs personnes physiques ou morales visées à l'article 8 manifestent l'intention d'exécuter un chantier au même endroit;
9° « envoi »: tout mode d'expédition et de réception permettant de donner date certaine à l'envoi et à la réception de celui-ci, quel que soit le service de distribution du courrier utilisé;
10° « plan de récolement »: plan visé à l'article 35 indiquant les installations situées sous, sur ou au-dessus de la voirie ou du cours d'eau;
11° « plate-forme d'échange d'information » : portail informatique sécurisé permettant la collecte, la validation, la structuration et la circulation des informations nécessaires à l'exécution du présent décret, la gestion de la programmation, de la coordination et des autorisations d'ouverture de chantier;
12° « bénéficiaire de l'autorisation d'exécution de chantier » ou « bénéficiaire »: personne qui entend effectuer les travaux et a introduit, seule ou par l'intermédiaire d'un coordinateur-pilote, et obtenu une autorisation d'exécution de chantier en vertu de la procédure prévue au chapitre IV du Titre II;
13° « Code de bonne pratique »: code de bonne pratique pour la prévention des dégâts aux installations souterraines à l'occasion de travaux exécutés à proximité de celles-ci, document de référenceA-5 du Cahier des charges type de la Région wallonne en matière de travaux de voiries; (...)
14° « Emprise de chantier »: la ou les zones délimitées par le volume nécessaire à la bonne mise en œuvre du chantier;
15° « Périmètre de chantier »: la ou les zones délimitées par la longueur des travaux envisagés et par la largeur du domaine public;
16° « Règlement »: document élaboré par la Commission instituée par l'article 2 du décret qui a une portée générale et est obligatoire dans tous ses éléments. Il ne peut être adopté que dans les cas expressément prévus par le présent décret et ne sort ses effets qu'après avoir été approuvé par arrêté du Gouvernement wallon et publié au Moniteur belge.
----
(modifié par décret du 28 novembre 2013)
```

### walloon-road-works-decree-2009 p-287b1870deec34dc12ea2c8e (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Chapitre II
La Commission
Section première
La Commission
```

