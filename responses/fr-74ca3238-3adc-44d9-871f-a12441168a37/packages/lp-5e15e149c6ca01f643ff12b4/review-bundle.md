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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 7902ae6280dd07f5c3c77bda397380e9e32bfe62"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 7902ae6280dd07f5c3c77bda397380e9e32bfe62"
 }
]
```

## lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec

- inputSha256: `195dd2630c01250d763703fff1d5ff1e22ee660f1f9b0862bfcbfdb4858f96d4`
- dependencyDigests: `{}`
- passages: flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b8749ff0e5f6ca8552a7fcab (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-63b97ce200a8237d7528ffbd (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b18340795e56ad625a163684 (context), pipelines-works-royal-decree-1988/p-0d7bd2b5b1c5ac751ee5298f (context), pipelines-works-royal-decree-1988/p-e306bcb22b1291ec6570a257 (cited), pipelines-works-royal-decree-1988/p-d706e4d2bb6c0e5462a4b30c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec","kind":"definition","title":"Flemish natural-gas distribution safety decree of 29 May 2026, art. 2, 8°, read with the royal decree of 21 September 1988 on works near pipelines for gaseous and other products, art. 1, 2° to 4°: a third party (derde) is any person who, as designer, client (bouwheer) or contractor, draws up a site design, has works carried out or carries them out near pipelines; the client is whoever decides to have works carried out, whether or not using others; the designer is whoever is charged with studying the works and drawing up a design; the contractor is whoever carries out works for own account or for a client, but outside an employment contract","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"8� derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1, 2� tot en met 4�, van het koninklijk besluit van 21 september 1988"},{"id":"e2","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-63b97ce200a8237d7528ffbd","quote":"een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;"},{"id":"e3","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"2� de bouwheer: elke natuurlijke of rechtspersoon die beslist werken te verwezenlijken, ongeacht of die voor het ontwerp of de uitvoering van de werken een beroep doet op derden;"},{"id":"e4","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"3� de ontwerper: elke natuurlijke persoon of rechtspersoon belast met de studie van de uit te voeren werken en het opstellen van een ontwerp;"},{"id":"e5","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-e306bcb22b1291ec6570a257","quote":"4� de aannemer: elke natuurlijke persoon of rechtspersoon die werken uitvoert, hetzij voor eigen rekening, hetzij voor rekening van een bouwheer doch buiten een arbeidsovereenkomst;"}],"actor":{"text":"Designers, clients and contractors who draw up a site design for, order or carry out works near natural-gas distribution pipes in Flanders.","evidenceIds":["e1","e2"]},"action":{"text":"Are \"third parties\" in the sense of the natural-gas distribution safety decree, to whom its duties for works near pipes are addressed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Client (bouwheer): any natural or legal person who decides to have works carried out, whether or not it calls on others for their design or execution.","evidenceIds":["e3"]},{"text":"Designer (ontwerper): any natural or legal person charged with studying the works and drawing up a design.","evidenceIds":["e4"]},{"text":"Contractor (aannemer): any natural or legal person who carries out works for its own account or for a client, but outside an employment contract; read literally, a construction company is the contractor and its employees working under an employment contract are not contractors in this sense.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the royal decree of 21 September 1988 (pipelines-works-royal-decree-1988, SHA-256 5f0c06c7…, text updated to 9 May 2019); the passage carries no version dates and the extraction replaces the degree sign with a replacement character. That decree governs works near transmission installations (holders of a transport permit); the Flemish decree borrows only its definitions of designer, client and contractor. Later amendments of the royal decree were not checked.","Archived text of the Flemish Government decree of 29 May 2026 on the safety of natural-gas distribution (flemish-natural-gas-distribution-safety-decree-2026-05-29); the passage carries no version dates. The duties addressed to third parties are in the companion propositions on arts. 48 and 51 (lk-a8539c88-0403-4b8d-96f3-27dda8cd2ef5, lk-acd4e6bf-bab3-43d1-b0a2-28b8e2521140, lk-cbed727d-16b8-4096-800b-7daaf46c9c05). The special technical provisions of art. 75 that those duties refer to were not found in the archive and remain open.","Whether a worker personally bears a duty under other rules (for example well-being at work) is outside this definition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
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

## lk-3000ca45-8060-4e8e-be2d-b10253976ad8

- inputSha256: `11ffc635831cd714e642d50358202337e8631cb842100f3b74c1703fefb7fb0f`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-rules-decree-2015-07-16-gazette/p-61e01b625579f77d54cdbf86 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-ddb9136117abebb0808ff641 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-5d76daab2e8c8c1cdfc4aec1 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-9e3ddbfacb67e8cb30234c49 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-8baac9dd8e35121898ff39e9 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-212eee2cde0f322f2fbae593 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-3c21f739dbb4955677e838be (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-0cdec41727889c356f7b3ec2 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2bc894f3cfd2e49679c40cce (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-af73e24a693b5eb3329ab0d6 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-3f06103c571171dc37819845 (context), walloon-road-works-decree-2009/p-caf10d43940fcf158ebac4b9 (context), walloon-road-works-decree-2009/p-1a7d691934f5e41cc71f70f5 (cited), walloon-road-works-decree-2009/p-5ace0dbe1dc846348ebbc010 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3000ca45-8060-4e8e-be2d-b10253976ad8","kind":"obligation","title":"Minutes of a Walloon site coordination meeting list the project, the pilot coordinator, project changes, the description and phasing of the works, invitees and attendees, tender-document items and the coordination agreement, and are dated and signed by the coordination applicant (technical regulation of 20 March 2015, art. 6)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-ddb9136117abebb0808ff641","quote":"Het proces-verbaal wordt gedagtekend en ondertekend door de aanvrager van de coördinatie."},{"id":"e2","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-8baac9dd8e35121898ff39e9","quote":"Le procès-verbal est daté et signé par le demandeur de coordination."},{"id":"e3","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-ddb9136117abebb0808ff641","quote":"Het proces-verbaal bedoeld in artikel 15 van het decreet bevat :"},{"id":"e4","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-ddb9136117abebb0808ff641","quote":"2o de naam van de coördinerende persoon"},{"id":"e5","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-ddb9136117abebb0808ff641","quote":"6o de lijst van de personen die uitgenodigd zijn en van de personen aanwezig of vertegenwoordigd op de"},{"id":"e6","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-3c21f739dbb4955677e838be","quote":"le procès-verbal de la réunion de coordination."},{"id":"e7","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-af73e24a693b5eb3329ab0d6","quote":"En vigueur du 12/09/2015 au ..."},{"id":"e8","sourceId":"walloon-road-works-decree-2009","passageId":"p-1a7d691934f5e41cc71f70f5","quote":"Le demandeur de coordination dresse un procès-verbal de la réunion de coordination lequel est envoyé à l'ensemble des parties présentes ou convoquées, dans les sept jours de la réunion."}],"actor":{"text":"The applicant for coordination under art. 15 of the decree of 30 April 2009.","evidenceIds":["e1","e2","e8"]},"action":{"text":"Draw up minutes of the coordination meeting containing the project title, the pilot coordinator and contact details, changes to the projects or perimeter, the description of the works with phasing and execution constraints, the list of persons invited and present or represented, any items for tender documents under the code of good practice, and the agreement of art. 15, § 2 of the decree; date and sign them.","evidenceIds":["e8","e3","e4","e5"]},"conditions":[{"text":"The minutes form part of the common application dossier for site-execution authorisation.","evidenceIds":["e6"]}],"timing":[{"text":"Under art. 15, § 7 of the decree of 30 April 2009 the applicant sends the minutes to all parties present or convened within seven days of the meeting.","evidenceIds":["e8"]},{"text":"Wallex shows the approving decree in force from 12 September 2015.","evidenceIds":["e7"]}],"limitations":["Read in the Wallex French text of the Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the Site Coordination Commission (LEGISLATION; Wallex shows it in force from 12 September 2015) and in the Belgian Official Gazette of 2 September 2015 (SECONDARY extraction with the French, German and Dutch versions). The decree of 30 April 2009 on the information, coordination and organisation of sites under, on or above roads and watercourses, to which every article refers, is archived as walloon-road-works-decree-2009 (Wallex consolidated French text); only its art. 15, § 7 was read for this proposition, not the rest of art. 15 (the agreement of § 2 and the pilot coordinator of § 3). Later amendments and force on 8 December 2026 were not verified. The gazette OCR renders the euro sign as 'S'.","The Dutch translation calls the 'coordinateur-pilote' 'coördinerende persoon'. Relevance to Flie is limited to storing the minutes with a site.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."]}
```

## lk-7078dd45-3882-440a-8be8-aeb8b42583e6

- inputSha256: `229d6c104f70e6c92bbfe1c86db27f0a68146ea072d7554478a49fce8cfa8595`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (context), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (cited), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7078dd45-3882-440a-8be8-aeb8b42583e6","kind":"obligation","title":"Besluit Vlaamse Codex Wonen art. 5.189 § 2, first paragraph, 6°, a) (version from 1 January 2026): for the electrical installation works of the renovation allowance (installing or replacing the elements that distribute power and telecom in the dwelling, including connection to the public grid and placing the meter installation), the installation's conformity with the AREI must be shown by an attestation of an accredited inspection body dated after the works and before the application date","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"6° voorbereidingswerken in functie van elektriciteit en sanitair:"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;"}],"actor":{"text":"Applicant for the allowance; in practice the electrical contractor's work must be inspected by an accredited inspection body (erkend keuringsorgaan).","evidenceIds":["e1"]},"action":{"text":"Electrical installation works count only with an AREI conformity attestation from an accredited inspection body.","evidenceIds":["e1"]},"conditions":[{"text":"Category 6° also covers replacing central-heating pipes (including floor or wall heating) and renewing plumbing pipes and drains.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The attestation must date from after the works and before the application date.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.189 is shown in its version from 1 January 2026 (version ID 1535853). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","The AREI inspection itself (who may inspect, what is checked) is under REG-36746b90 and was not read here.","Flie could remind the office that the customer will need an inspection attestation dated after the works; it must not state that an installation is compliant or that the attestation exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4

- inputSha256: `fbca582b5e1b85ccdf01c923a3ea98da3c143240dc8fc88c2e3cd37b358f10db`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8cc66a675f0624f5c307b6b2 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-0b509f84ab2e4c5e84d2b78f (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-251a285329ed9de229b2232d (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7dcd1189d9f424f8722d6ff1 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9763077a2ee40f69e781cbea (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c75efd77d34f46efa3a80ff5 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-f161cd4f90465a0af494154b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-d4aa362bf87ff009328f9e1a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-bf64d14a40e46cd671ba0743 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-a494a623a26bdbb426286b03 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-a5e9e5d152c748c5c84b6f1c (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature headings M (fences, boundary walls and retaining walls that delimit the property) and J6 and J7 (fences and walls that do not delimit it): all these rows are marked as not requiring an architect, including boundary fences of at most 2,00 m of the listed types, gates of at most 2,00 m, retaining walls under 0,70 m, and, with the limited-impact mark, other fences and gates, retaining walls over 0,70 m and boundary walls next to an authorised construction","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-0b509f84ab2e4c5e84d2b78f","quote":"M Clôtures, murs de La pose de clôtures de 2,00 m de hauteur\nclôtures, murs de maximum constituées soit\nsoutènement qui a) de piquets reliés entre eux par des fils ou\ndélimitent la treillis avec, éventuellement, à la base,\npropriété. une plaque de béton ou un muret de 1,00\nm de hauteur maximum ;\nb) de piquets reliés entre eux par une ou"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-251a285329ed9de229b2232d","quote":"deux traverses horizontales\nc) de palissades en bois de 1,00 m de\n1 x x\nhauteur maximum ;\nd) de gabions d’une épaisseur maximale de\n20 cm et de 1,00 m de hauteur maximum.\nLa pose de portiques, portillons ou portails\nd'une hauteur maximale de 2,00 m permettant\nune large vue sur la propriété.\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-251a285329ed9de229b2232d","quote":"La pose de clôtures de 2,00 m de hauteur\nmaximum non visibles depuis la voirie ou à\nl’arrière d’un bâtiment.\n2 x x"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7dcd1189d9f424f8722d6ff1","quote":"portillons qui ne remplissent pas les conditions\n3 x x\nvisées aux points 1 à 2 ou qui ne sont pas visés\nau point 1 et 2.\nLa construction ou la transformation de murs\n4 de soutènement de moins de 0,70 m de haut, x x\nen ce compris en gabions.\nLa construction ou la transformation de murs de\nsoutènement de plus de 0,70 m de haut ou de\n5 x x\nmurs de clôture aux abords d’une construction\nou d’une installation dûment autorisée.\nA l’exception de la démolition des murs\nentourant un cimetière, la démolition ou\n6 l’enlèvement des éléments visés aux points 1 à 3 x x"},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-f161cd4f90465a0af494154b","quote":"S’ils sont visibles depuis le domaine public, pour\nautant qu’ils ne délimitent pas la propriété :"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-f161cd4f90465a0af494154b","quote":"iii) de palissades en bois de 1,00 m de\nhauteur maximum ;\niv) de gabions d’une épaisseur\nmaximale de 20 cm et de 1,00 m de"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d4aa362bf87ff009328f9e1a","quote":"b) la pose de portique, portail, portillon\nd’une hauteur maximale de 2,00 m ;\nc) la construction et la transformation de\nmurs de soutènement, en ce compris en"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bf64d14a40e46cd671ba0743","quote":"d) la construction et la transformation de\nmurs d’une hauteur maximale de 1,00 m."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bf64d14a40e46cd671ba0743","quote":"S’ils ne sont pas visibles depuis le domaine\npublic, pour autant qu’ils ne délimitent pas la\npropriété :"},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bf64d14a40e46cd671ba0743","quote":"iii) de palissades en bois ;\niv) de gabions d’une épaisseur\n7 x x"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-a494a623a26bdbb426286b03","quote":"murs de soutènement, en ce compris en\ngabions, d’une hauteur maximale de 1.00\nm;\nd) la construction et la transformation de\nmurs d’une hauteur maximale de 2,00 m."},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-f161cd4f90465a0af494154b","quote":"6 ou deux traverses horizontales ; x x"},{"id":"e16","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e17","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e18","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-251a285329ed9de229b2232d","quote":"l’arrière d’un bâtiment.\n2 x x\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e19","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bf64d14a40e46cd671ba0743","quote":"murs d’une hauteur maximale de 1,00 m.\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e20","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-a494a623a26bdbb426286b03","quote":"murs d’une hauteur maximale de 2,00 m.\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e21","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-a494a623a26bdbb426286b03","quote":"maximale de 20 cm;\nb) la pose de portique, portail, portillon\nd’une hauteur maximale de 2,00 m ;"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e2","e3"]},"action":{"text":"For rows M1 to M6 and J6 and J7 the table marks the column of works that do not require the compulsory intervention of an architect; M1, M2, M4, M6, J6 and J7 are also marked exempt from a planning permit, and M3 and M5 of limited impact.","evidenceIds":["e1","e3","e5","e6","e7","e13","e15"]},"conditions":[{"text":"M1: fences delimiting the property of at most 2,00 m made of posts linked by wire or mesh (possibly with a concrete plate or low wall of at most 1,00 m at the base), of posts with one or two horizontal rails, of wooden palisades of at most 1,00 m, or of gabions at most 20 cm thick and 1,00 m high; and gates of at most 2,00 m allowing a wide view of the property; not in a high flood-hazard zone.","evidenceIds":["e4","e5"]},{"text":"M2: fences of at most 2,00 m not visible from the road or at the rear of a building, not in a high flood-hazard zone. M3 (limited impact): fences and gates that do not meet or are not covered by points 1 and 2.","evidenceIds":["e6","e7","e18"]},{"text":"M4: building or transforming retaining walls of less than 0,70 m, gabions included. M5 (limited impact): retaining walls of more than 0,70 m, or boundary walls next to a duly authorised construction or installation. M6: demolishing or removing the elements of points 1 to 3, except walls around a cemetery, provided the waste is removed.","evidenceIds":["e7"]},{"text":"J6, where visible from the public domain and not delimiting the property: fences of the listed types (wooden palisades and gabions at most 1,00 m high), gates of at most 2,00 m, retaining walls of at most 1.00 m and walls of at most 1,00 m; not in a high flood-hazard zone.","evidenceIds":["e8","e9","e10","e11","e15","e19"]},{"text":"J7, where not visible from the public domain and not delimiting the property: the same fence types (wooden palisades and gabions without a height limit in the row; gabions at most 20 cm thick), gates of at most 2,00 m, retaining walls of at most 1.00 m and walls of at most 2,00 m; not in a high flood-hazard zone.","evidenceIds":["e12","e13","e14","e20","e21"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived table is the version applicable from that date.","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Thresholds quoted: boundary fences and gates 2,00 m, base wall, palisades and gabions 1,00 m, gabions 20 cm thick (M1); retaining walls 0,70 m (M4, M5); walls 1,00 m if visible and 2,00 m if not (J6, J7).","evidenceIds":["e4","e5","e7","e11","e14"]}],"limitations":["How the marks were read: the archived Wallex PDF gives each row an 'x' in up to three columns, headed 'Sont exonérés du permis d’urbanisme', 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'. The extracted text quoted here keeps the marks ('1 x x') but not their horizontal position, so the quotes themselves do not show which column each 'x' is in. The columns were read from the PDF's text positions (pdftotext -layout) and checked by Fable on 10 December 2026 on a copy of the archived PDF, from the word coordinates (pdftotext -tsv) and from rendered pages: the marks sit at three horizontal positions only (about 425, 471 and 530 pt), under the three headings in that order, and the columns stated for the rows of this proposition match. Of the 175 mark lines found on the 43 pages, 135 fall in the permit-exempt and architect columns, 35 in the limited-impact and architect columns, 3 in the architect column alone (B5, K1, K2) and 2 in the limited-impact column alone (B7 and D2, which therefore do not carry the architect exemption); each of the 175 numbered rows has a mark line. A spot check of the Gazette's own table of 29 April 2025 as page images (pp. 45483 to 45486: rows A9 to A13, B1 to B9, C1 to C3, D1, D2 and E1) showed the same marks; the other rows were not compared with the Gazette, whose table has no usable text layer in the archived copy.","M5 groups retaining walls over 0,70 m with boundary walls 'aux abords d’une construction ou d’une installation dûment autorisée'; whether that location qualifier applies to both is not settled by the wording. The table writes '1.00 m' (with a point) for retaining walls in J6 and J7 and '1,00 m' elsewhere; quoted as written. M4 covers retaining walls of less than 0,70 m and M5 those of more than 0,70 m; a wall of exactly 0,70 m is named by neither row. Art. R.IV.1-1 takes certain works on heritage-protected property out of the permit exemption (see lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5); whether that reaches fences and walls was not assessed. M7 (demolition of the walls of points 4 and 5) is also marked but not described here.","Source: Wallex consolidated annex to art. R.IV.1-1 (v.41.2, 'version applicable à partir du 1er mai 2025'), archived as walloon-codt-r-iv-1-1-nomenclature-wallex-2025; it begins in the definitions (11° onwards), so the first paragraphs of art. R.IV.1-1 are quoted from the Gazette of 29 April 2025. Whether the table changed after the version archived, and force on 10 December 2026, were not verified. Rubrics U1, V1 and V2 entered into force on 1 July 2025 and are not covered here. The German-speaking Community's own version of R.IV.1-1 is not covered.","Art. R.IV.1-2 adds further acts that need no architect (see lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'structure portante', 'non visible depuis la voirie', 'mêmes matériaux' or 'tonalité similaire' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d5be8197-d119-47c3-808e-26db50d52306

- inputSha256: `4c6cc1e9a6842afbb99a527ba1edb54bba4a39d0a1cc186f3a859e05bc64a9a0`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-rules-decree-2015-07-16-fr/p-8c227cd993e19da0f7f88ef0 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-4512485660bc6b50207616e9 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-6f0c8a846c84e9cf8cdabca2 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-575e5bf718643e96490ce487 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-fa867ac09b0eff01b7bdcb26 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-a4fba1bf2dbbafc290cc4ff4 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-fd2c725de6874b9f127dcdf2 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-f5e93e3edf4f8decacf87531 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-1c4dd16276ced2c0bd4a820b (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2bc894f3cfd2e49679c40cce (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-af73e24a693b5eb3329ab0d6 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-3f06103c571171dc37819845 (context), walloon-road-works-decree-2009/p-89208988b16d8950fd78edf8 (context), walloon-road-works-decree-2009/p-8f9f870319e59c0e550e4485 (cited), walloon-road-works-decree-2009/p-35a18e2094a3fd0213a50868 (cited), walloon-road-works-decree-2009/p-2dea38022a6c79513532be44 (context), walloon-road-works-decree-2009/p-fb9ebfdd854912efccdaada2 (context), walloon-road-works-decree-2009/p-a63abf4eb48dedac3c1ec60a (cited), walloon-road-works-decree-2009/p-287b1870deec34dc12ea2c8e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d5be8197-d119-47c3-808e-26db50d52306","kind":"obligation","title":"Walloon site-execution authorisation decision (grant, partial grant or refusal) contains at least the application information, the guarantee amount absent another agreed form, and the conditions of grant (technical regulation of 20 March 2015, art. 11)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"La décision d'autorisation, d'autorisation partielle ou de refus d'exécution de chantier prise sur la demande d'autorisation visée à l'article 23 du décret comprend au minimum:"},{"id":"e2","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"les informations et les documents visés selon le cas à l'article 8 ou 9 du présent règlement"},{"id":"e3","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"le montant de la garantie qui doit être constituée pour répondre au prescrit de l'article 29 du décret"},{"id":"e4","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"les conditions d'octroi de l'autorisation."},{"id":"e5","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-fa867ac09b0eff01b7bdcb26","quote":"3o les conditions d’octroi de l’autorisation."},{"id":"e6","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-f5e93e3edf4f8decacf87531","quote":"3o de toekenningsvoorwaarden van de machtiging."},{"id":"e7","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"à défaut d'accord entre le ou les gestionnaires et le bénéficiaire de l'autorisation d'exécution de chantier sur une autre forme de constitution"},{"id":"e8","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-af73e24a693b5eb3329ab0d6","quote":"En vigueur du 12/09/2015 au ..."},{"id":"e9","sourceId":"walloon-road-works-decree-2009","passageId":"p-8f9f870319e59c0e550e4485","quote":"la décision du gestionnaire octroyant ou refusant l'autorisation d'exécution de chantier est notifiée par envoi au coordinateur-pilote, au demandeur de coordination ou au maître d'ouvrage visé à l'article 17"},{"id":"e10","sourceId":"walloon-road-works-decree-2009","passageId":"p-8f9f870319e59c0e550e4485","quote":"Le gestionnaire peut également octroyer une autorisation partielle d'exécution de chantier."},{"id":"e11","sourceId":"walloon-road-works-decree-2009","passageId":"p-35a18e2094a3fd0213a50868","quote":"Cet article entrera en vigueur le 1er décembre 2017 (voyez l'article 52, al. 3 )."},{"id":"e12","sourceId":"walloon-road-works-decree-2009","passageId":"p-a63abf4eb48dedac3c1ec60a","quote":"personne qui entend effectuer les travaux et a introduit, seule ou par l'intermédiaire d'un coordinateur-pilote, et obtenu une autorisation d'exécution de chantier"}],"actor":{"text":"The road or waterway manager (gestionnaire), who decides on an application for authorisation to execute a site and has the decision notified to the coordinator-pilot, the coordination requester or the client (decree of 30 April 2009, art. 23, § 1).","evidenceIds":["e1","e9","e10"]},"action":{"text":"Include in the decision at least: (1) the information and documents of the common (art. 8) or simplified (art. 9) application dossier; (2) unless the road or waterway manager(s) and the beneficiary agreed another form, the amount of the guarantee to be constituted under art. 29 of the decree; (3) the conditions on which the authorisation is granted.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"The guarantee amount is stated only where the manager(s) and the beneficiary of the site-execution authorisation have not agreed another form of constitution.","evidenceIds":["e7"]},{"text":"The beneficiary of the authorisation is the person who intends to carry out the works and who applied for and obtained the authorisation, alone or through a coordinator-pilot (decree art. 1, 12°).","evidenceIds":["e12"]}],"timing":[{"text":"Wallex shows the decree approving the regulation in force from 12 September 2015, with no end date.","evidenceIds":["e8"]},{"text":"The Wallex copy of the decree of 30 April 2009 notes under art. 23 that this article enters into force on 1 December 2017 (art. 52, third paragraph).","evidenceIds":["e11"]}],"limitations":["Read in the Wallex French text of the Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the Site Coordination Commission (LEGISLATION; Wallex shows it in force from 12 September 2015) and in the Belgian Official Gazette of 2 September 2015 (SECONDARY extraction with the French, German and Dutch versions). The decree of 30 April 2009 on the information, coordination and organisation of sites under, on or above roads and watercourses, to which every article refers, is archived as walloon-road-works-decree-2009 (Wallex French consolidation, shown in force from 1 January 2021); its arts. 1, 8, 16, 17, 23 and 29 were read in a second reading on 9 December 2026, the rest was not. Later amendments and force on 8 December 2026 were not verified. The gazette OCR renders the euro sign as 'S'.","Relevance to Flie: a company holding a Walloon site-execution authorisation could record its conditions and guarantee amount with the site. Under art. 1, 12° of the decree the beneficiary is the person who intends to carry out the works and who applied for and obtained the authorisation, alone or through a coordinator-pilot; a contractor working for a cable or pipe manager or another client is the beneficiary only if it holds the authorisation itself, which depends on the facts of each site.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."]}
```

## lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26

- inputSha256: `e34716339c4c51f88b215f900d5d02e359d0ad95f35c1d6eae7b5a391b3368d5`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-a5e9e5d152c748c5c84b6f1c (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9ea79ac17a26ab6e37f09534 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-35a7e6bdee899c9cd532d22a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-df845e252b4c30cd98ed9edd (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-cc599ed1cfcfa828f3947fc7 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-79f0d6e9da0c461600e65fed (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-1b1218e9366d8472dd357a8c (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b0781c1c75c8400de7d41eb (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8cc66a675f0624f5c307b6b2 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-79cade15fb89515c43082ec2 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-b4163dfcd9652b0c86736d12 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-0ddf56b2b290a1ee3538649a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-bc5d2ca7c1ca680457e46cca (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c56c5636bd4019b39a3d2928 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9435e3941b57a2b6fec7252c (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-007aa1962c19141655de733f (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-e331f72baa1d1f0d888c0424 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature headings L (solar modules and heat pumps), X (private connections, buried tanks and septic tanks outside the public road) and P1 (temporary site installations): the rows read are marked as not requiring an architect, including solar modules integrated in or placed on an existing building (projection at most 0,30 m and slope difference at most 15 degrees on a pitched roof), heat pumps placed 3 m from the boundaries and not visible from the road, private connections to buried networks on the property, aerial tanks, and temporary site huts, canteens and sanitary units during authorised works","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-9ea79ac17a26ab6e37f09534","quote":"Energies Le placement d'un ou de plusieurs modules de\nrenouvelables production d'électricité ou de chaleur dont la\nModules de source d’énergie est solaire, ainsi que\nproduction l’installation de stockage d'énergie qui y est\nd'électricité ou de associée et qui est localisée sur la même\nchaleur propriété telle une batterie, lorsque le ou les\nmodules :\na) soit sont intégrés dans ou placés sur un\nbâtiment existant, en façade ou en\ntoiture ;"},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-35a7e6bdee899c9cd532d22a","quote":"Un module est intégré :\n1 x x\na) soit lorsqu’il est fixé sur une toiture à\nL\nversant(s), la projection du débordement\ndans le plan vertical est inférieure ou\négale à 0,30 m et la différence entre les\npentes du module et de la toiture de ce\nbâtiment est inférieure ou égale à 15\ndegrés ;\nb) soit lorsqu’il est fixé sur une toiture plate,\nle débordement vertical est de 1,50 m\nmaximum et la pente du module est de 35\ndegrés maximum ;\nc) soit lorsqu’il est fixé sur une élévation, la\nprojection du débordement dans le plan\nhorizontal est comprise entre 1,20 et 1,50\nm et la pente du module est comprise\nentre 25 et 45 degrés."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-79f0d6e9da0c461600e65fed","quote":"Le remplacement d'un ou de plusieurs modules\nde production d'électricité ou de chaleur dont la\n3 x x"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-1b1218e9366d8472dd357a8c","quote":"la même propriété lorsqu’ils n'impliquent pas\nl'utilisation d'espace supplémentaire et sont\nconformes aux mesures d'atténuation des\nincidences sur l'environnement applicables\nétablies pour l'installation d'origine."},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-8b0781c1c75c8400de7d41eb","quote":"4 y est associée telle une batterie et qui est x x\nlocalisée sur la même propriété qui ne\nremplissent pas les conditions visées aux points\n1 à 3 et qui ne sont pas visées à l’article D.IV.48,\nalinéas 5 à 7.\nL'installation d’une pompe à chaleur non liée à\nun processus industriel en ce compris la pompe\nà chaleur géothermique qui atteint une\nprofondeur maximale de 500 mètres.\nSituation :\n• au sol, en toiture plate ou fixé en façade\n5 x x\nà une distance de 3 m par rapport aux\nlimites mitoyennes et non visible depuis\nla voirie de desserte.\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-b4163dfcd9652b0c86736d12","quote":"X Egouttage, L’installation, le déplacement, la transformation\ncanalisation et de raccordements privés, en ce compris les\nréseaux en 1 armoires techniques, aux réseaux enterrés de x x\ndehors du fluide, d'énergie, de télécommunication ainsi\ndomaine public que l’installation, le déplacement, la"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-0ddf56b2b290a1ee3538649a","quote":"de la voirie, des transformation de citernes à eau ou\nvoies ferrées et combustibles enfouies, drains, avaloirs, filets\ndes cours d’eau, d'eau, regards, taques et fosses septiques et\nforages et prises tout autre système d'épuration individuelle des\nd’eau eaux usées domestiques pour autant que,\ncumulativement :\na) les déblais éventuels nécessaires à ces\naménagements n’entrainent aucune\nmodification sensible du relief du sol au\nsens de l’article R.IV.4-3 sur le restant de\nla propriété ;\nb) ces dispositifs soient en rapport avec\nl'infrastructure nécessaire à\nl'aménagement de la propriété et situés\nexclusivement sur celle-ci."},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bc5d2ca7c1ca680457e46cca","quote":"ne remplissent pas les conditions visées au point\n1.\n3 Le placement de citernes aériennes. x x"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-007aa1962c19141655de733f","quote":"P Constructions et Les constructions provisoires d'infrastructures\ninstallations de chantiers relatifs à des actes et travaux\nprovisoires autorisés, en ce compris les réfectoires,\nlogements et sanitaires ainsi que les pavillons\nd'accueil, pendant la durée des actes et travaux\n1 x x\net pour autant que le chantier se poursuive de\nmanière continue.\nSituation :\nLes actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout\nou en partie dans une zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa\nélevé par ruissellement concentré identifié dans la cartographie de l’aléa d’inondation"},{"id":"e14","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-bc5d2ca7c1ca680457e46cca","quote":"Les actes et travaux ne sont pas situés dans une\nzone soumise à un aléa élevé d’inondation.\n2 Les raccordements privés, en ce compris les"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e2","e3"]},"action":{"text":"For rows L1, L3, L4 and L5, X1 to X3 and P1 the table marks the column of works that do not require the compulsory intervention of an architect; L1, L3, L5, X1 and P1 are also marked exempt from a planning permit, and L4, X2 and X3 of limited impact.","evidenceIds":["e1","e3","e5","e6","e8","e9","e11","e12"]},"conditions":[{"text":"L1: placing one or more solar electricity or heat modules, with the associated storage such as a battery on the same property, integrated in or placed on an existing building, in the façade or roof (or on an existing artificial structure whose main purpose is not solar production or storage). A module is integrated on a pitched roof where the vertical projection of the overhang is at most 0,30 m and the slope difference is at most 15 degrees; on a flat roof where the vertical overhang is at most 1,50 m and the module's slope at most 35 degrees; on an elevation where the horizontal projection is between 1,20 and 1,50 m and the slope between 25 and 45 degrees.","evidenceIds":["e4","e5"]},{"text":"L3: replacing solar modules and their storage where no additional space is used and the mitigation measures set for the original installation are met. L4 (limited impact): placing or replacing solar modules that do not meet points 1 to 3 and are not covered by art. D.IV.48, paragraphs 5 to 7.","evidenceIds":["e6","e7","e8"]},{"text":"L5: a heat pump not linked to an industrial process, geothermal ones included up to 500 metres deep, on the ground, on a flat roof or fixed to a façade, at a distance of 3 m from the boundaries and not visible from the serving road, not in a high flood-hazard zone.","evidenceIds":["e8","e13"]},{"text":"X1: installing, moving or transforming private connections, technical cabinets included, to buried fluid, energy and telecommunication networks, and buried water or fuel tanks, drains, gullies, inspection chambers, septic tanks and other individual domestic waste-water treatment, provided, cumulatively, the excavation causes no significant change of ground relief on the rest of the property and the devices serve the property's own infrastructure and lie only on it, and the works are not in a high flood-hazard zone. X2 (limited impact): such works that do not meet X1's conditions. X3 (limited impact): placing aerial tanks.","evidenceIds":["e9","e10","e11","e16"]},{"text":"P1: temporary site infrastructure for authorised acts and works, including canteens, accommodation, sanitary units and reception pavilions, for the duration of the works and provided the site continues without interruption, not in a high flood-hazard zone.","evidenceIds":["e12","e13"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived table is the version applicable from that date. P1 applies only for the duration of the authorised works.","evidenceIds":["e12","e14","e15"]}],"quantities":[{"text":"Thresholds quoted: overhang at most 0,30 m and slope difference at most 15 degrees (pitched roof), overhang at most 1,50 m and slope at most 35 degrees (flat roof), projection between 1,20 and 1,50 m and slope between 25 and 45 degrees (elevation) (L1); heat pump 3 m from the boundaries, geothermal depth at most 500 metres (L5).","evidenceIds":["e5","e8"]}],"limitations":["How the marks were read: the archived Wallex PDF gives each row an 'x' in up to three columns, headed 'Sont exonérés du permis d’urbanisme', 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'. The extracted text quoted here keeps the marks ('1 x x') but not their horizontal position, so the quotes themselves do not show which column each 'x' is in. The columns were read from the PDF's text positions (pdftotext -layout) and checked by Fable on 10 December 2026 on a copy of the archived PDF, from the word coordinates (pdftotext -tsv) and from rendered pages: the marks sit at three horizontal positions only (about 425, 471 and 530 pt), under the three headings in that order, and the columns stated for the rows of this proposition match. Of the 175 mark lines found on the 43 pages, 135 fall in the permit-exempt and architect columns, 35 in the limited-impact and architect columns, 3 in the architect column alone (B5, K1, K2) and 2 in the limited-impact column alone (B7 and D2, which therefore do not carry the architect exemption); each of the 175 numbered rows has a mark line. A spot check of the Gazette's own table of 29 April 2025 as page images (pp. 45483 to 45486: rows A9 to A13, B1 to B9, C1 to C3, D1, D2 and E1) showed the same marks; the other rows were not compared with the Gazette, whose table has no usable text layer in the archived copy.","Rows L2 (ground-mounted or floating modules in economic activity zones and similar sites), L6 to L8, X4 to X9, P2 to P5 and heading Y (telecommunications, gas and electricity cabinets and antennas) are also marked but not described here. In L5 the situation reads 'à une distance de 3 m' rather than 'au moins'; whether 3 m is a minimum is not stated in so many words. The chimney, flue and exhaust rows A11 to A13 are in lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5. Art. R.IV.1-1 takes changes to a building's envelope on heritage-protected property out of the permit exemption (see lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5); whether solar modules on a roof or façade count as such a change is not settled by the passages read. Electrical, gas or environmental rules that apply to these installations are outside this table and were not researched.","Source: Wallex consolidated annex to art. R.IV.1-1 (v.41.2, 'version applicable à partir du 1er mai 2025'), archived as walloon-codt-r-iv-1-1-nomenclature-wallex-2025; it begins in the definitions (11° onwards), so the first paragraphs of art. R.IV.1-1 are quoted from the Gazette of 29 April 2025. Whether the table changed after the version archived, and force on 10 December 2026, were not verified. Rubrics U1, V1 and V2 entered into force on 1 July 2025 and are not covered here. The German-speaking Community's own version of R.IV.1-1 is not covered.","Art. R.IV.1-2 adds further acts that need no architect (see lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'structure portante', 'non visible depuis la voirie', 'mêmes matériaux' or 'tonalité similaire' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71

- inputSha256: `3d377291152b8eae53b3ab3e418e0c2f8d98931cddab4416750ddd47aeb9c962`
- dependencyDigests: `{}`
- passages: walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-476a163eb66cd3573d4934f2 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-53a059af109fff713db0722b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-548f2001bc0732a435b8329f (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-d9cc1453e327ff0324f46a55 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-4104c2d32f193ca43388b68b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-0de9d8ff9d695fa88e3c43b6 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7315c565ffbde643dc30b67a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-79747d0142ba1bc8bd9a6f84 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-027e91992e42aa133ac96177 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature headings B (transformation of an existing construction), C (veranda) and D (creating dwellings): rows B1 to B6, B8 and B9, C1 to C3 and D1 are marked as not requiring an architect, including replacing a roof structure without changing the volume, transformations without extension that do not affect the load-bearing structure, an extension of at most 40,00 m² without upper floor at least 2,00 m from the boundary, an outside staircase and a rear veranda of at most 40,00 m²; B7 (transformation at most doubling the footprint) and D2 (other creation of dwellings) are not so marked","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"B Transformation Le remplacement de la structure portante\nd’une d’une toiture sans modification du volume\n1 x x\nconstruction construit et pour autant que les points A1 et A8\nexistante soient respectés."},{"id":"e5","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"La transformation sans agrandissement d’une\nconstruction existante en vue de créer une ou\nplusieurs pièces non destinées à l’habitation ou\n2 x x\nà l’hébergement touristique, pour autant que, le\ncas échéant, les actes et travaux soient repris\naux points A1, A2, A4, A5, A7, A8, A9 et A11."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-476a163eb66cd3573d4934f2","quote":"La transformation sans agrandissement d’une\nconstruction existante non visée aux points 1 et"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-53a059af109fff713db0722b","quote":"3 x x\n2 et qui ne portent pas atteinte à la structure\nportante de la construction."},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-53a059af109fff713db0722b","quote":"La transformation avec agrandissement\nconforme aux prescriptions décrétales et\nréglementaires du plan de secteur ou aux\nnormes du guide régional d’urbanisme d’une\nconstruction existante en vue de créer une pièce\nnon destinée à l’habitation ou à l’hébergement\ntouristique, aux conditions cumulatives\nsuivantes :"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-53a059af109fff713db0722b","quote":"a) un seul volume secondaire par propriété,\nc’est-à-dire qu’il n’existe pas d’autre\nvolume secondaire sur la propriété, et\nqu’il n’existe pas plus d’une véranda sur\n4 la propriété ; x x\nb) l’extension est d’une emprise au sol\ninférieure ou égale 40,00 m² et est :\ni) soit un volume secondaire sans\nétage, ni sous-sol ;"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-548f2001bc0732a435b8329f","quote":"ii) soit la prolongation du volume\nprincipal et l’ensemble formé est\nsans étage, ni sous-sol ;\nc) l’extension est effectuée dans des\nmatériaux de tonalité similaire à ceux de\nla construction existante ;\nd) l’extension est implantée à 2,00 m\nminimum de la limite mitoyenne ;"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d9cc1453e327ff0324f46a55","quote":"e) les actes et travaux ne sont pas situés\ndans une zone soumise à un aléa élevé\nd’inondation.\nLa transformation d’une construction existante\nqui répond aux conditions cumulatives reprises\nau point 4 et qui n’est pas conforme aux\n5 x"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d9cc1453e327ff0324f46a55","quote":"6 Le placement d’un escalier extérieur. x x\nLa transformation d’une construction existante\nautre que celles visées aux points 1 à 6 pour\n7 x\nautant que l’emprise au sol de l’ensemble formé\nsoit au maximum doublée."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-d9cc1453e327ff0324f46a55","quote":"La démolition ou l’enlèvement d’un volume\nsecondaire, d’un escalier extérieur ou d’un"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-4104c2d32f193ca43388b68b","quote":"8 appareil de conditionnement d’air, pour autant x x\nque les déchets provenant de la démolition\nsoient évacués."},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-4104c2d32f193ca43388b68b","quote":"C Véranda Conforme aux prescriptions décrétales et\nréglementaires du plan de secteur ou aux\nnormes du guide régional d’urbanisme.\nUne seule par propriété c’est-à-dire qu’il n’existe\npas d’autre véranda sur la propriété et qu’il\nn’existe pas plus d’un volume secondaire sur la"},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-0de9d8ff9d695fa88e3c43b6","quote":"1 x x\nSituation : érigée en contiguïté avec un bâtiment\nexistant, à l'arrière de ce bâtiment par rapport à\nla voirie de desserte. Les actes et travaux ne sont\npas situés dans une zone soumise à un aléa élevé\nd’inondation.\nImplantation : à 2,00 m minimum de la limite\nmitoyenne."},{"id":"e17","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7315c565ffbde643dc30b67a","quote":"Superficie maximale : 40,00 m².\nVolumétrie : sans étage, toiture plate ou à un\nversant ou plusieurs versants\nHauteurs maximales calculées par rapport au\nniveau naturel du sol et pour autant que le\nniveau de gouttière soit inférieur au niveau de\ngouttière du volume principal et aux conditions\ncumulatives suivantes :\na) 3,00 m sous corniche ;\nb) 5,00 m au faîte ;\nc) le cas échéant, 3,20 m à l'acrotère."},{"id":"e18","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7315c565ffbde643dc30b67a","quote":"Matériaux : structure légère et parois\nmajoritairement en verre ou en polycarbonate\ntant en élévation qu’en toiture"},{"id":"e19","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7315c565ffbde643dc30b67a","quote":"La construction d’une véranda d’une superficie\n2 maximale de 40,00 m² qui ne remplit pas les x x\nconditions visées au point 1."},{"id":"e20","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-79747d0142ba1bc8bd9a6f84","quote":"La démolition d’une véranda pour autant que les\n3 déchets provenant de la démolition soient x x"},{"id":"e21","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-79747d0142ba1bc8bd9a6f84","quote":"D Création d’un ou La création d’un deuxième logement dans un\nplusieurs bâtiment pour autant que les actes et travaux\n1 x x\nlogements de transformation ne requièrent pas\nl’intervention obligatoire d’un architecte.\nLa création d’un logement qui ne remplit pas\n2 les conditions visées au point 1 ou la création x\nde plusieurs logements dans un bâtiment."},{"id":"e22","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-65b4ac53be4e0e79f8f90ba6","quote":"13° volume secondaire : un volume contigu au bâtiment principal, autre qu’une véranda et\nqui forme une unité fonctionnelle avec celui-ci ;"},{"id":"e23","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout\nou en partie dans une zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa\nélevé par ruissellement concentré identifié dans la cartographie de l’aléa d’inondation"},{"id":"e24","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e25","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e2","e3"]},"action":{"text":"For rows B1 to B6, B8, B9, C1 to C3 and D1 the table marks the column of works that do not require the compulsory intervention of an architect; rows B7 and D2 carry only the limited-impact mark, so the table does not exempt them from the architect.","evidenceIds":["e1","e3","e12","e21"]},"conditions":[{"text":"B1: replacing the load-bearing structure of a roof without changing the built volume, provided points A1 and A8 are respected.","evidenceIds":["e4"]},{"text":"B2: transformation without extension of an existing construction to create one or more rooms not intended for housing or tourist accommodation, provided the works, where relevant, are those of points A1, A2, A4, A5, A7, A8, A9 and A11. B3 (limited impact): other transformations without extension that do not affect the construction's load-bearing structure.","evidenceIds":["e5","e6","e7"]},{"text":"B4: extension, conforming to the sector plan or the regional planning guide, to create a room not intended for housing or tourist accommodation, on cumulative conditions: only one secondary volume and at most one veranda on the property; a footprint of at most 40,00 m², either a secondary volume or a prolongation of the main volume, without upper floor or basement; materials of a tone similar to the existing construction; at least 2,00 m from the boundary; not in a zone exposed to a high flood hazard. B5 (architect mark only): the same transformation where it does not conform to the sector plan or the regional planning guide.","evidenceIds":["e8","e9","e10","e11","e22","e23"]},{"text":"B6 (limited impact): placing an outside staircase. B8: demolishing or removing a secondary volume, outside staircase or air-conditioning unit, provided the demolition waste is removed.","evidenceIds":["e12","e13","e14"]},{"text":"C1: one veranda per property, conforming to the sector plan or the regional planning guide, with no other veranda and at most one secondary volume on the property; attached to an existing building at its rear relative to the serving road; not in a high flood-hazard zone; at least 2,00 m from the boundary; at most 40,00 m²; without upper floor; heights measured from natural ground level, with the gutter below that of the main volume, of at most 3,00 m under the cornice, 5,00 m at the ridge and, where relevant, 3,20 m at the parapet; a light structure with walls mainly of glass or polycarbonate. C2 (limited impact): a veranda of at most 40,00 m² that does not meet C1's conditions. C3: demolishing a veranda, provided the waste is removed.","evidenceIds":["e15","e16","e17","e18","e19","e20"]},{"text":"D1 (limited impact): creating a second dwelling in a building, provided the transformation works do not require the compulsory intervention of an architect.","evidenceIds":["e21"]}],"exceptions":[{"text":"B7 (transformation of an existing construction other than points 1 to 6, provided the footprint of the whole is at most doubled) and D2 (a dwelling that does not meet D1's conditions, or several dwellings in a building) carry no architect mark.","evidenceIds":["e12","e21"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived table is the version applicable from that date.","evidenceIds":["e24","e25"]}],"quantities":[{"text":"Thresholds quoted: extension footprint at most 40,00 m² and at least 2,00 m from the boundary (B4); veranda at most 40,00 m², at least 2,00 m from the boundary, heights 3,00 m under the cornice, 5,00 m at the ridge and 3,20 m at the parapet (C1); footprint at most doubled (B7).","evidenceIds":["e9","e10","e12","e16","e17"]}],"limitations":["How the marks were read: the archived Wallex PDF gives each row an 'x' in up to three columns, headed 'Sont exonérés du permis d’urbanisme', 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'. The extracted text quoted here keeps the marks ('1 x x') but not their horizontal position, so the quotes themselves do not show which column each 'x' is in. The columns were read from the PDF's text positions (pdftotext -layout) and checked by Fable on 10 December 2026 on a copy of the archived PDF, from the word coordinates (pdftotext -tsv) and from rendered pages: the marks sit at three horizontal positions only (about 425, 471 and 530 pt), under the three headings in that order, and the columns stated for the rows of this proposition match. Of the 175 mark lines found on the 43 pages, 135 fall in the permit-exempt and architect columns, 35 in the limited-impact and architect columns, 3 in the architect column alone (B5, K1, K2) and 2 in the limited-impact column alone (B7 and D2, which therefore do not carry the architect exemption); each of the 175 numbered rows has a mark line. A spot check of the Gazette's own table of 29 April 2025 as page images (pp. 45483 to 45486: rows A9 to A13, B1 to B9, C1 to C3, D1, D2 and E1) showed the same marks; the other rows were not compared with the Gazette, whose table has no usable text layer in the archived copy.","B9 (demolition or repair ordered by the mayor after a recognised natural calamity) is marked but not described further here. The nomenclature has no row for purely interior works; whether such works need a permit at all is governed by art. D.IV.4 of the decretal part and was not researched here. Art. R.IV.1-1 excludes from the permit exemption the enlargement, demolition and veranda works on heritage-protected property (see lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5); the passage read does not say whether the architect mark still applies to them.","Source: Wallex consolidated annex to art. R.IV.1-1 (v.41.2, 'version applicable à partir du 1er mai 2025'), archived as walloon-codt-r-iv-1-1-nomenclature-wallex-2025; it begins in the definitions (11° onwards), so the first paragraphs of art. R.IV.1-1 are quoted from the Gazette of 29 April 2025. Whether the table changed after the version archived, and force on 10 December 2026, were not verified. Rubrics U1, V1 and V2 entered into force on 1 July 2025 and are not covered here. The German-speaking Community's own version of R.IV.1-1 is not covered.","Art. R.IV.1-2 adds further acts that need no architect (see lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'structure portante', 'non visible depuis la voirie', 'mêmes matériaux' or 'tonalité similaire' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b8749ff0e5f6ca8552a7fcab (context by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Artikel 1. Dit besluit wordt aangehaald als: de Veiligheidscode Aardgasdistributie van 2026.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-63b97ce200a8237d7528ffbd (cited by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Art. 2. In dit besluit wordt verstaan onder:
1� aansluiting: de dienstleiding en de meter;
2� aansluitingspunt: de fysieke plaats van het punt waar de aansluiting is verbonden met de aardgasdistributieleiding of de verdeelleiding van het gesloten distributienet voor aardgas;
3� bedrijfsdruk: de druk van het aardgasdistributienet onder normale bedrijfsvoorwaarden, die altijd lager dan of gelijk aan de maximale bedrijfsdruk is;
4� bestaande distributie-installatie: het geheel of een deel van een distributie-installatie dat in gebruik genomen of ontworpen is v��r de inwerkingtreding van deze veiligheidscode;
5� bijzondere technische bepalingen: de bijzondere technische bepalingen, vermeld in artikel 75 van dit besluit;
6� binneninstallatie: de leiding met toebehoren na de meter;
7� componenten: constructie-elementen van een distributie-installatie;
8� derde: elke persoon die in de hoedanigheid van ontwerper, bouwheer of aannemer, vermeld in artikel 1, 2� tot en met 4�, van het koninklijk besluit van 21 september 1988 betreffende de voorschriften en de verplichtingen van raadpleging en informatie bij het uitvoeren van werken in de nabijheid van installaties van vervoer van gasachtige en andere produkten door middel van leidingen, een ontwerp van bouwplaats opmaakt, het doet uitvoeren of zelf uitvoert in de nabijheid van leidingen;
9� dienstleiding: de leiding die de verbinding vormt tussen de distributieleiding, vanaf het aansluitingspunt, en de meter;
10� distributie-installatie: de leidingen, de stations, de opslagmiddelen, de gebouwen, de machines, en in het algemeen, alle toestellen en elementen die nodig zijn voor de aardgasdistributie;
11� distributieleiding: de leiding gelegen tussen de stations en de dienstleiding;
12� distributienetbeheerder: de aardgasdistributienetbeheerder, vermeld in artikel 1.1.3, 7�, van het Energiedecreet van 8 mei 2009;
13� distributienetgebruiker: de netgebruiker, vermeld in artikel 1.1.3, 91� /1, van het Energiedecreet van 8 mei 2009, die aardgas injecteert op of afneemt van een distributienet;
14� druk: de druk die gemeten wordt boven de atmosferische druk, ook overdruk genoemd;
15� groot incident: een incident met een of meer van volgende gevolgen:
a) een brand of explosie;
b) een overlijden of ernstige verwondingen;
c) materi�le schade die de integriteit van de distributie-installatie in gevaar kan brengen;
d) ernstige materi�le schade bij derden;
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b18340795e56ad625a163684 (context by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
e) een langdurige onderbreking van de aardgastoevoer naar een groot aantal distributienetgebruikers;
f) beschadiging van een middendrukleiding, categorie C, met lekkage tot gevolg;
g) verontrusting van de publieke opinie;
h) elke andere gebeurtenis waarover de distributienetbeheerder het nuttig acht om de toezichthouders te informeren;
16� incident: een ongewenste gebeurtenis met betrekking tot een distributie-installatie;
17� KLIP: het Kabel en Leiding Informatie Portaal, vermeld in artikel 2, � 1, 1�, van het KLIP-decreet van 14 maart 2008;
18� kunstwerk: een door de mens vervaardigd bouwwerk waarvan bewoning niet de hoofdfunctie is;
19� lagedrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk geen honderd mbar overschrijdt;
20� leiding: het deel van een distributie-installatie dat bestemd is voor de distributie van aardgas, met inbegrip van zowel de distributieleiding als de dienstleiding;
21� maximale bedrijfsdruk: de maximumdruk waarbij een systeem onder normale bedrijfsvoorwaarden continu uitgebaat kan worden;
22� middendrukdistributieleiding: distributieleiding waarvan de maximale bedrijfsdruk meer dan honderd mbar bedraagt zonder zestien bar te overschrijden;
23� middendrukleiding, categorie C: leiding waarvan de maximale bedrijfsdruk meer dan vijf bar bedraagt zonder zestien bar te overschrijden;
24� nieuwe distributie-installatie: het geheel of een deel van een distributie-installatie ontworpen vanaf de inwerkingtreding van dit besluit;
25� normale bedrijfsvoorwaarden: de afwezigheid van storing in enig apparaat of in enig regelsysteem;
26� noodplan: het noodplan, vermeld in artikel 70;
27� station: een installatie waarvan de belangrijkste functie het regelen van het debiet of de druk, het meten, het verwerken of het beheren van de stromen is;
28� toezichthouders: de personen, vermeld in artikel 16.1.3, � 3, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
29� werken: werken die onder, op of boven domeingoederen of private goederen worden uitgevoerd en distributie-installaties kunnen schaden.
Afdeling 2. - Toepassingsgebied
```

### pipelines-works-royal-decree-1988 p-0d7bd2b5b1c5ac751ee5298f (context by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Tekst
HOOFDSTUK I. - Begripsbepalingen.
```

### pipelines-works-royal-decree-1988 p-e306bcb22b1291ec6570a257 (cited by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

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

### pipelines-works-royal-decree-1988 p-d706e4d2bb6c0e5462a4b30c (context by lk-0895bfb1-95ea-4389-a4e8-e1e1b1d957ec)

```text
Art. 2.[1 De bepalingen van dit hoofdstuk zijn van toepassing wanneer de werken niet onder hoofdstuk III vallen.]1
----------
(1)<KB 2019-04-22/17, art. 2, 004; Inwerkingtreding : 01-07-2019>
```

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

### brussels-air-climate-energy-code-2013 p-449bb07de393b23eb828903f (context by lk-22af8fb3-1739-4903-9b84-17875f08f863)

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

### brussels-air-climate-energy-code-2013 p-bc113754bdb05b02f928567a (context by lk-22af8fb3-1739-4903-9b84-17875f08f863)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4, lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26, lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71)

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

