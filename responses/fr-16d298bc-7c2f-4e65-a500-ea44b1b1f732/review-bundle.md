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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 }
]
```

## lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e

- inputSha256: `2a0c4a8062bedfb8d8d0364301d8655398a5eab2b61e5dfa7ccb6b3a72495ba3`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-c3eeee1ed92ccf89523e8a19 (context), brussels-air-climate-energy-code-2013/p-5fa5fc6e4a25dd0246870a0e (cited), brussels-air-climate-energy-code-2013/p-8370bc61bc79b883f4bbefa9 (context), brussels-air-climate-energy-code-2013/p-bdb5ca319102f305c092fca8 (cited), brussels-air-climate-energy-code-2013/p-6cc1afaef22c59eee8353d41 (cited), brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (cited), brussels-air-climate-energy-code-2013/p-84a1d8c74795ebf43f2e33cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e","kind":"obligation","title":"COBRACE arts. 2.2.8 to 2.2.10: at the latest eight days before works start the declarant sends the notice of start of works and the calculation file (to Brussels Environment, or to the permitting authority for simply renovated units); the declarant gives the EPB adviser or architect all data, and the adviser has free access to the site; once works start the adviser or architect recalculates and warns the declarant when execution departs from the EPB calculation, records on site the measures taken to meet the EPB requirements and, after completion, draws up the EPB declaration matching reality; the adviser, the architect or (for a simply renovated unit exempt from an architect) the declarant keeps the data and calculation files for five years from sending the declaration","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5fa5fc6e4a25dd0246870a0e","quote":"Uiterlijk acht dagen voor het begin van de werkzaamheden, verstuurt de aangever [3 schriftelijk]3 de kennisgeving van het begin van de werkzaamheden [3 en het rekenbestand]3 naar [2 Leefmilieu Brussel]2 voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in § 4 bedoelde geval,]1 of naar de vergunningverlenende overheid voor de eenvoudig gerenoveerde EPB-eenheden"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-bdb5ca319102f305c092fca8","quote":"De EPB-adviseur heeft vrij toegang tot de werf."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"De aangever informeert de EPB-adviseur of de architect over alle gegevens die hij nodig heeft voor de berekening van de energieprestatie en de follow-up van de EPB-eisen, op basis waarvan deze laatste een berekening maakt die hij aan de aangever bezorgt vóór het begin van de werf."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"Zodra de werkzaamheden aanvangen en de EPB-adviseur of de architect tijdens de uitvoering van het project vaststelt dat dit afwijkt van de EPB-eisen zoals berekend vóór het begin van de werkzaamheden, maakt hij een nieuwe berekening en verwittigt hij de aangever."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"De EPB-adviseur of de architect evalueert en neemt op de plaats van de werkzaamheden akte van de maatregelen die getroffen worden om aan de EPB-eisen te voldoen en die nodig zijn voor het opstellen van de EPB-aangifte."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"bewaart de gegevens en vaststellingen die nodig zijn voor de berekening, de technische rechtvaardigingen en de rekenbestanden gedurende een termijn van vijf jaar, te rekenen vanaf de verzending van de EPB-aangifte."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-480c8c445af5c648fba1ccdc","quote":"Zodra de werkzaamheden aanvangen en de [5 EPB-deskundige]5 of de architect tijdens de uitvoering van het project vaststelt"}],"actor":{"text":"Declarant, EPB adviser or architect on a Brussels EPB site.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Notify the start of works at least eight days ahead; supply data; let the adviser on site; recalculate on deviations; record measures on site; draw up the EPB declaration after completion; keep files for five years.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"Notice of start: at the latest eight days before works begin.","evidenceIds":["e1"]},{"text":"Retention: five years from sending the EPB declaration.","evidenceIds":["e7"]},{"text":"Future version of art. 2.2.10 (p-480c8c…): same duties with 'EPB-deskundige'.","evidenceIds":["e8"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.2.8 § 1, 2.2.9 § 3 and 2.2.10 §§ 1-5. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints a second version of arts. 2.2.8 and 2.2.10 headed 'TOEKOMSTIG RECHT' (future law) in which 'EPB-deskundige' replaces 'EPB-adviseur'; apart from that term the two versions are identical. The footnote for that change (ORD 2024-03-07/16, art. 10) gives 'Inwerkingtreding : 01-04-2024', not 'onbepaald', and other articles printed as current (e.g. art. 2.2.11 § 3) already say 'EPB-deskundige'. Whether the 'EPB-adviseur' or the 'EPB-deskundige' wording is the one in force could not be settled from this copy.","Arts. 2.2.8 (p-5fa5fc6e4a25dd0246870a0e) and 2.2.9 (p-bdb5ca319102f305c092fca8) are context passages outside the assigned packages.","Possible Flie function (REG-4819b631): per site, collect the technical sheets and photos the adviser asks for during the works and let the office note the date the start notice was sent; Flie does not calculate EPB and must not show the site as EPB-compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-766bc02f-0305-4a79-92e1-9460925d1c16

- inputSha256: `a4e7d85a49de78dcbed7aed820c132560ad0d16c61ee70152e439bb6aa3e11a9`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-711776a812fb9497d0747af8 (context), brussels-air-climate-energy-code-2013/p-6afc8fd670db5e6fa3bd5283 (cited), brussels-air-climate-energy-code-2013/p-1716ac5cc80dced0f6897aa3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-766bc02f-0305-4a79-92e1-9460925d1c16","kind":"obligation","title":"COBRACE art. 3.2.18: the LEZ fine is owed by the driver at the time of the facts, presumed until proof to the contrary to be the person in whose name the vehicle is registered; to rebut the presumption that person must also give the driver's identity; the registration holder remains jointly liable when the driver is insolvent, in a listed social situation or has not paid in time; where a legal person contests the presumption, its legal representatives must identify the driver or, failing that, the natural person responsible for the vehicle","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6afc8fd670db5e6fa3bd5283","quote":"De persoon die de boete waarin voorzien in artikel 3.4.1/1 verschuldigd is, is de bestuurder van het voertuig op het moment van de feiten."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6afc8fd670db5e6fa3bd5283","quote":"Er wordt vermoed, tot bewijs van het tegendeel, dat dit de persoon is op wiens naam het voertuig ingeschreven of geregistreerd is"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6afc8fd670db5e6fa3bd5283","quote":"Om het vermoeden om te keren, dient voornoemde persoon bovendien de identiteit van de bestuurder op het ogenblik van de feiten mee te delen."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6afc8fd670db5e6fa3bd5283","quote":"de betaling van de boete is niet binnen de voorgeschreven termijn uitgevoerd."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6afc8fd670db5e6fa3bd5283","quote":"Indien het vermoeden betwist wordt door een rechtspersoon, zijn de natuurlijke personen die de rechtspersoon in rechte vertegenwoordigen verplicht de identiteit van de bestuurder op het ogenblik van de betrokken feiten mee te delen of, indien ze deze niet kennen, de identiteit van de natuurlijke persoon verantwoordelijk voor het voertuig.]1"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6afc8fd670db5e6fa3bd5283","quote":"blijft hoofdelijk gehouden tot betaling van de boete wegens het gebruik van zijn voertuig in een lage-emissiezone in het geval dat hij niet de bestuurder was en aan één van onderstaande voorwaarden voldaan is :"}],"actor":{"text":"Driver of the vehicle; the registration holder, including a company owning the fleet, and its legal representatives.","evidenceIds":["e1","e2","e5"]},"action":{"text":"The driver owes the fine; to rebut the presumption, the holder identifies the driver; a legal person's representatives identify the driver or the person responsible for the vehicle.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"The holder remains jointly liable if the driver is insolvent, in a listed social situation, or did not pay in time.","evidenceIds":["e6","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 3.2.18 §§ 1 and 3. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Possible Flie function (E3): the existing vehicle assignment history could help the office identify who drove a company vehicle at a given time; disclosing a worker's identity to an authority is a personal-data decision for the company and must stay a manual office action.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-93297964-31d7-488b-b4b3-b784a9acadcf

- inputSha256: `2c744aebcdd8db64138b8464a24135c21ad4c3b8b8a0d4c338e7dfe7ba5f335d`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (context), brussels-air-climate-energy-code-2013/p-84a1d8c74795ebf43f2e33cb (cited), brussels-air-climate-energy-code-2013/p-643eb5bce24d78685895a834 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93297964-31d7-488b-b4b3-b784a9acadcf","kind":"deadline","title":"COBRACE art. 2.2.11: the declarant submits the EPB declaration in writing at the latest two months after the end of the works (and, where applicable, at the latest two months after provisional acceptance of the works) to Brussels Environment for new, assimilated or heavily renovated units and in the art. 2.2.10 § 5/1 case, or to the permitting authority for simply renovated units; the adviser or architect sends the electronic calculation file within the same period; after works on a new, assimilated or heavily renovated unit an EPB certificate is drawn up and sent within 30 days after Brussels Environment declares the declaration complete; installations or constructions in the declaration may only be changed or replaced if this has no adverse effect on the compliance calculation","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"De EPB-aangifte wordt door de aangever [3 schriftelijk]3 , bezorgd aan [2 Leefmilieu Brussel]2 uiterlijk [1 twee]1 maanden na het einde van de werkzaamheden en, in voorkomend geval, uiterlijk twee maanden na de voorlopige oplevering van de werken wanneer het gaat om nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in artikel 2.2.10, § 5/1 bedoelde geval,]1"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"of aan de vergunningverlenende overheid voor eenvoudig gerenoveerde EPB-eenheden."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"De EPB-adviseur of de architect die de EPB-aangifte overeenkomstig artikel 2.2.10 heeft opgemaakt, bezorgt, binnen dezelfde termijn, het rekenbestand in elektronische vorm"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"wordt op basis van de EPB-aangifte een EPB-certificaat opgesteld en door de EPB-deskundige aan de aangever en aan de vereniging van mede-eigenaars in het geval van EPB-eenheden in mede-eigendom toegezonden, binnen 30 dagen nadat de EPB-aangifte en het berekeningsdossier door Leefmilieu Brussel volledig zijn verklaard]3."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"De installaties of constructies vermeld in de EPB-aangifte mogen slechts worden gewijzigd of vervangen in de mate dat die wijzigingen of vervangingen geen nadelige gevolgen hebben voor de berekening van de naleving van de EPB-eisen, zoals vermeld in de EPB-aangifte."}],"actor":{"text":"Declarant (submits the declaration); EPB adviser or architect (calculation file); EPB expert (certificate).","evidenceIds":["e1","e3","e4"]},"action":{"text":"Submit the EPB declaration and calculation file within two months; later changes to declared installations must not worsen compliance.","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"Recipient: Brussels Environment for new, assimilated or heavily renovated units and in the art. 2.2.10 § 5/1 case (simply renovated unit in the same permit application as such a unit); the permitting authority for other simply renovated units.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Two months after the end of works and, where applicable, two months after provisional acceptance.","evidenceIds":["e1"]},{"text":"EPB certificate within 30 days after Brussels Environment declares the file complete.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.11 §§ 1-3 and 5. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Provisional acceptance is a contract-law event; a Flie site record could hold its date and compute the two-month date as a reminder for the client, labelled as the customer's own date.","§ 5 could matter for after-sales replacements (e.g. a boiler or windows): the text gives no procedure for checking the effect.","The Dutch sentence of § 1 can be read with 'wanneer het gaat om nieuwe … of zwaar gerenoveerde EPB-eenheden' qualifying either the provisional-acceptance term or the recipient (Brussels Environment); the title follows the recipient reading, which matches the closing 'of aan de vergunningverlenende overheid voor eenvoudig gerenoveerde EPB-eenheden'. The French text was not compared.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-99e1de2a-52eb-4afe-8db4-244164adcb27

- inputSha256: `94547fcac1a0f03dcdd08afb575ef59b26b6910c626f26bec7d059280dcafff2`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-daf1d9468df417740f8d87f8 (context), brussels-air-climate-energy-code-2013/p-78a0d187cd956a6a0405c235 (cited), brussels-air-climate-energy-code-2013/p-6e36f739df380ac4fccb6c14 (cited), brussels-air-climate-energy-code-2013/p-a4a03928845958190939f3a2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99e1de2a-52eb-4afe-8db4-244164adcb27","kind":"obligation","title":"COBRACE arts. 2.2.4/2 and 2.2.4/3, future version (not yet in force): at the latest five years after entry into force every holder of a real right in an EPB unit must have a valid EPB certificate or have one drawn up by an EPB expert, and the holder of a real right or of a personal right of enjoyment gives the expert the data, documents and access to the premises; every association of co-owners appoints an EPB expert who certifies the units, coordinates the technical data and sends Brussels Environment a summary report with at least recommendations for renovation works to meet the art. 2.2.3 § 2 requirements","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-78a0d187cd956a6a0405c235","quote":"Art. 2.2.4/2 TOEKOMSTIG RECHT."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-78a0d187cd956a6a0405c235","quote":"Ten laatste vijf jaar na de inwerkingtreding van deze bepaling moet elke titularis van een zakelijk recht op een EPB-eenheid over een geldig EPB-certificaat beschikken of, bij gebreke daarvan, dit door een EPB-deskundige laten opstellen."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-78a0d187cd956a6a0405c235","quote":"De titularis van een zakelijk recht op de EPB-eenheid of de titularis van een persoonlijk genotsrecht op de EPB-eenheid, verstrekt de benodigde gegevens, documenten en toegang tot de lokalen voor het opmaken van het EPB-certificaat aan de EPB-deskundige"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-78a0d187cd956a6a0405c235","quote":"(1)<Ingevoegd bij ORD 2024-03-07/16, art. 21, 017; Inwerkingtreding : onbepaald >"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"zij wijst een EPB-deskundige aan om de in paragraaf 2 bedoelde verplichtingen na te komen;"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"op basis van de door hem verzamelde gegevens stelt hij een samenvattend rapport op dat ten minste aanbevelingen bevat over de renovatiewerkzaamheden die moeten worden uitgevoerd om te voldoen aan de EPB-eisen bedoeld in artikel 2.2.3, § 2;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"(1)<Ingevoegd bij ORD 2024-03-07/16, art. 22, 017; Inwerkingtreding : onbepaald >"}],"actor":{"text":"Holders of real rights in Brussels EPB units, holders of a personal right of enjoyment (for data, documents and access) and associations of co-owners, once the provisions enter into force.","evidenceIds":["e2","e3","e5"]},"action":{"text":"Obtain a valid EPB certificate within five years; co-ownerships appoint an EPB expert who produces a summary report with renovation recommendations.","evidenceIds":["e2","e3","e5","e6"]},"timing":[{"text":"Not yet in force (date not set); certificate due at the latest five years after entry into force.","evidenceIds":["e1","e2","e4","e7"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.2.4/2 and 2.2.4/3 (inserted by the ordinance of 7 March 2024, entry into force not set). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Arts. 2.2.4/2 and 2.2.4/3 exist only as 'TOEKOMSTIG RECHT' (future law): both were inserted by the ordinance of 7 March 2024 (arts. 21 and 22) with 'Inwerkingtreding : onbepaald', so there is no current version and the five-year period has not started. Where the association of co-owners has no legal personality, its duties rest jointly and severally on all co-owners (art. 2.2.4/3 § 1); that rule is not quoted here.","Not a contractor duty; relevant to Flie only as context for renovation demand and the co-ownership summary report.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-a2c661ce-ce3d-4db1-a43d-12c133e06830

- inputSha256: `d617b81017b519fcd440e121722e56979fe01bde4c66cacb2d20fd82456fa42b`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-e0280702f5aae16dae6e8638 (context), brussels-air-climate-energy-code-2013/p-b4aeea2df51ca56fb27ee22f (cited), brussels-air-climate-energy-code-2013/p-904f02300d0dac2ec4af7a4a (context), brussels-air-climate-energy-code-2013/p-f49d2ab5f12ff3e1dbc031d2 (cited), brussels-air-climate-energy-code-2013/p-75a9a8b0d5369ea352cf3ece (cited), brussels-air-climate-energy-code-2013/p-8c2964c037eaab92d456ab7f (context), brussels-air-climate-energy-code-2013/p-d8932016a17c90f3c42477ac (cited), brussels-air-climate-energy-code-2013/p-008d2d314f2a415b4a60c865 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a2c661ce-ce3d-4db1-a43d-12c133e06830","kind":"obligation","title":"COBRACE arts. 2.5.1 to 2.5.5: the government subjects EPB experts, EPB controllers, auditors and the technician responsible for acceptance of the installations referred to in art. 2.1.1, 39° (renewable-energy systems) to an approval, granted, suspended or withdrawn by Brussels Environment; each approval application costs a 50 euro file fee due on filing; the government may impose a quality framework on contractors of construction and renovation works; appeal against approval decisions lies to the Environment College by registered post within thirty days of receipt","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"De Regering onderwerpt de volgende personen aan de toekenning van een erkenning :"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"de [4 EPB-controleur]4 bedoeld in artikel 2.1.1, 18° ;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"de technicus belast met de oplevering van de installaties bedoeld in artikel 2.1.1, 39°."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"De Regering kan in het kader van de uitvoering van de door of krachtens onderhavig boek opgelegde verplichtingen, de organisatie van een kwaliteitskader opleggen aan aannemers van bouw- en renovatiewerkzaamheden of -diensten."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-f49d2ab5f12ff3e1dbc031d2","quote":"[1 Leefmilieu Brussel]1 verleent, schorst of trekt de erkenning van de in § 1 bedoelde personen in."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-75a9a8b0d5369ea352cf3ece","quote":"Het dossierrecht bedoeld in het eerste lid is verschuldigd op de datum waarop de natuurlijke of rechtspersoon de erkenningsaanvraag indient."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-75a9a8b0d5369ea352cf3ece","quote":"Het bedrag van het dossierrecht bedoeld in het eerste lid is vastgelegd op [1 50]1 euro voor een erkenningsaanvraag."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-d8932016a17c90f3c42477ac","quote":"het beroep dient binnen dertig dagen na ontvangst van de beslissing aan het Milieucollege te worden gericht per ter post aangetekend schrijven;"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-f49d2ab5f12ff3e1dbc031d2","quote":"De Regering kan een specifieke door [1 Leefmilieu Brussel]1 erkende opleiding opleggen aan de persoon die over een erkenning moet beschikken."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"de [5 EPB-deskundige]5 bedoeld in artikel 2.1.1, 15° ;"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"de auditor bedoeld in artikel 2.2.20 [1 en artikel 2.5.7]1;"}],"actor":{"text":"Professionals who must be approved in Brussels: EPB experts, EPB controllers (heating installers acting as controllers), auditors and the technician responsible for acceptance of the installations of art. 2.1.1, 39° (renewable-energy systems); contractors subject to a possible quality framework.","evidenceIds":["e1","e10","e2","e11","e3","e4"]},"action":{"text":"Obtain and keep an approval from Brussels Environment, pay the 50 euro file fee per application and follow any required training.","evidenceIds":["e5","e6","e7","e9"]},"conditions":[{"text":"A quality framework for construction and renovation contractors applies only if the government imposes one.","evidenceIds":["e4"]}],"timing":[{"text":"Fee due on the filing date; appeal within thirty days of receiving the decision.","evidenceIds":["e6","e8"]}],"quantities":[{"text":"50 euro per approval application.","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.5.1 § 1 and § 3, 2.5.2 §§ 1-2, 2.5.3 and 2.5.5. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints second versions of arts. 2.5.1 and 2.5.2 headed 'TOEKOMSTIG RECHT' (future law, 'Inwerkingtreding : onbepaald'). They differ from the current text quoted here only in art. 2.5.1 § 1, 2° (deleted) and in the training sentence of art. 2.5.2 § 1 (training either approved by Brussels Environment or given by a body the government designates); the future text is not otherwise covered.","Art. 2.5.1 (p-b4aeea2df51ca56fb27ee22f) is a context passage outside the assigned packages.","Possible Flie function: a worker's qualification record with an approval number and expiry, entered by the office; Flie cannot verify an approval with Brussels Environment.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-ac1f7adc-23b8-4030-bc88-006026a6590b

- inputSha256: `440fae994d06554cb84c9b3097b9cd36bb00aecb7f23f304c9ff899a8316404f`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-1dfd44d16140fb54ded6604c (context), brussels-air-climate-energy-code-2013/p-8c0ccfba0629ed69f254b5a4 (cited), brussels-air-climate-energy-code-2013/p-6b351b6cae18f3f71ec40ac3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac1f7adc-23b8-4030-bc88-006026a6590b","kind":"threshold","title":"COBRACE art. 2.2.3 § 4 (current version): new EPB units meet the 'zero energy' EPB requirements from 31 December 2020 and the zero-emission EPB requirements from 31 December 2029; the government sets the EPB requirements for new, assimilated-to-new, heavily and simply renovated units by reference to the cost-optimal level, expressed for energy performance in kWh/m² per year and revised at least every five years; under § 5 Parliament may suspend these obligations for the duration of a force-majeure impossibility found by the government","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.\nDe EPB-eisen op het vlak van energieprestatie worden uitgedrukt in kWh/m2 per jaar."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen \"zero energieverbruik\".\nVanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of één van de elementen ervan."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2"}],"actor":{"text":"Declarants of new EPB units in Brussels and their design teams.","evidenceIds":["e3"]},"action":{"text":"New EPB units must meet the zero-energy EPB requirements now and the zero-emission requirements from 31 December 2029.","evidenceIds":["e3"]},"conditions":[{"text":"The detailed requirements are set by the government for each category of works, by reference to the cost-optimal level established on the estimated economic lifetime of the unit or one of its elements.","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"§ 5: where the government finds a case of force majeure (unforeseeable and unavoidable obstacle) making compliance with these EPB requirements impossible, it informs Parliament, which may after evaluation suspend the obligations for the duration of the impossibility.","evidenceIds":["e6"]}],"timing":[{"text":"Zero energy from 31 December 2020; zero emission from 31 December 2029.","evidenceIds":["e3"]},{"text":"§§ 3-5 as replaced or inserted by the ordinance of 7 March 2024, in force 1 April 2024.","evidenceIds":["e4"]},{"text":"Requirements revised at least every five years.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.3 §§ 1, 2 and 4 (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The current version prints § 2 and a replaced § 3 with overlapping text; the copy is ambiguous about which § 2 wording applies today.","What 'zero emission' requires in numbers is defined by the government (art. 2.1.1, 8°/1), not read.","The 'TOEKOMSTIG RECHT' version of this article (same passages) is covered in a separate proposition on renovation targets.","In § 1 the archived copy reads 'Deze vereisten [2 ...]2 het kostenoptimaal niveau': the verb was removed with the 2024 amendment marker, so exactly how the requirements relate to the cost-optimal level cannot be read from this copy.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247

- inputSha256: `41ef2e9164463091bb74efbdc65fbeda0376b3b966449423c286e49570420c21`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-0535a6b225d16a5b4ca866d0 (context), brussels-air-climate-energy-code-2013/p-cc8d884dd5121ab7d2c7d0e8 (cited), brussels-air-climate-energy-code-2013/p-c3eeee1ed92ccf89523e8a19 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247","kind":"obligation","title":"COBRACE art. 2.2.7 §§ 1 and 4: for a permit application with one or more new, assimilated-to-new or heavily renovated EPB units, the EPB adviser carries out a feasibility study of high-efficiency alternative systems, at least those using renewable energy, examines how to optimise solar energy production on the site, and sends the study to the applicant before the application is filed; the design team pays attention to healthy indoor climate, climate change, fire safety and seismic risks","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"meerdere nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheden bestaat]4, verricht de EPB-adviseur [3 een haalbaarheidsstudie naar de technische, milieugerelateerde en economische haalbaarheid van eventuele alternatieve systemen, met een hoog rendement, waarvan minstens de systemen die gebruik maken van energie uit hernieuwbare bronnen]3."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"De EPB-adviseur maakt de haalbaarheidsstudie over aan de aanvrager vooraleer de aanvraag wordt ingediend."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"onderzoekt de EPB-deskundige hoe het potentieel voor de productie van zonne-energie kan worden geoptimaliseerd op basis van de zonne-instraling op de site"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"besteedt het ontwerpteam bij de opstelling van het ontwerp aandacht aan de problematiek van een gezond binnenklimaat, [4 klimaatverandering,]4 brandveiligheid en risico's in verband met intense seismische activiteit.]3"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"In afwijking van § 1, kan [2 Leefmilieu Brussel]2 een algemene haalbaarheidsstudie verrichten waarvan het de resultaten aan de aanvrager bezorgt."}],"actor":{"text":"EPB adviser (EPB expert) and design team of a project with new, assimilated or heavily renovated units.","evidenceIds":["e1","e4"]},"action":{"text":"Carries out and sends the applicant a feasibility study of high-efficiency and renewable alternatives, including solar optimisation, before the permit application.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Brussels Environment may carry out a general feasibility study instead.","evidenceIds":["e5"]}],"timing":[{"text":"Before the permit application is filed.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.7 §§ 1, 3 and 4. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints a second version of this article headed 'TOEKOMSTIG RECHT' (future law) in which 'EPB-deskundige' replaces 'EPB-adviseur'; apart from that term the two versions are identical. The footnote for that change (ORD 2024-03-07/16, art. 10) gives 'Inwerkingtreding : 01-04-2024', not 'onbepaald', and other articles printed as current (e.g. art. 2.2.11 § 3) already say 'EPB-deskundige'. Whether the 'EPB-adviseur' or the 'EPB-deskundige' wording is the one in force could not be settled from this copy.","The future version (passages p-cc8d… second half and p-c3eeee…) has the same text with 'EPB-deskundige'.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31

- inputSha256: `d2661a29c071b360ff0549447e265d2d74056f78daf23d4045a48677b7993457`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-8d0cf4dedf8512d0ccad99de (context), brussels-air-climate-energy-code-2013/p-0634cd19e3681d8de4af853d (cited), brussels-air-climate-energy-code-2013/p-7fc381cf4484761ac2c48e5c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31","kind":"obligation","title":"COBRACE art. 2.2.28 § 1/1: from 1 January 2025 the heating systems of a project filed for an urban planning permit that consists only of new or assimilated-to-new EPB units must have heat generators meeting ecodesign requirements that produce heat only from electricity and/or renewable energy, and/or be connected to an efficient thermal energy network as defined by the government; from 1 January 2030 this also applies to projects that also or only contain heavily renovated EPB units; derogations follow § 2","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"Vanaf 1 januari 2025 beantwoorden de verwarmingssystemen van een project waarvoor een aanvraag van een stedenbouwkundige vergunning is ingediend, dat uitsluitend uit één of meerdere nieuwe of met nieuw gelijkgestelde EPB-eenheden bestaat, aan de volgende voorwaarden:"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"hun warmtegeneratoren voldoen aan de eisen inzake ecodesign en produceren warmte enkel vanaf elektriciteit en/of energie uit hernieuwbare bronnen;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"en/of ze zijn aangesloten op een efficiënt thermisch energienet zoals bepaald door de Regering."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"Vanaf 1 januari 2030 beantwoorden de verwarmingssystemen van een project zoals vermeld in het eerste lid, dat ook of uitsluitend uit één of meerdere zwaar gerenoveerde EPB-eenheden bestaat, aan de in het eerste lid genoemde voorwaarden."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De Regering bepaalt de afwijkingscriteria, wanneer de naleving van de in de voorgaande paragrafen genoemde voorwaarden technisch, economisch of functioneel niet haalbaar is]2."}],"actor":{"text":"Designers, declarants and heating installers of Brussels projects under urban planning permit consisting of new or assimilated-to-new units (from 2030 also heavily renovated units).","evidenceIds":["e1","e4"]},"action":{"text":"Provide heating systems whose generators meet ecodesign and produce heat only from electricity and/or renewables, and/or connect to an efficient thermal network.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Derogation criteria set by the government where compliance is technically, economically or functionally not feasible.","evidenceIds":["e5"]}],"timing":[{"text":"Projects filed for a permit, new or assimilated units only: from 1 January 2025; projects also or only with heavily renovated units: from 1 January 2030.","evidenceIds":["e1","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.28 § 1/1. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Read literally, the 2025 date attaches to the project whose permit application has been filed; whether it means applications filed from that date was not verified.","'Efficient thermal energy network' is defined by government decree, not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-efaf6103-79c0-4181-9210-30ee630290d2

- inputSha256: `7d86fc72e2adf58ac4cb409ab51bf4aeb3dae9721bb668be38d774bbfde45107`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-1dfd44d16140fb54ded6604c (context), brussels-air-climate-energy-code-2013/p-8c0ccfba0629ed69f254b5a4 (cited), brussels-air-climate-energy-code-2013/p-6b351b6cae18f3f71ec40ac3 (cited), brussels-air-climate-energy-code-2013/p-66b43cfa6486f437b0e49556 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-efaf6103-79c0-4181-9210-30ee630290d2","kind":"threshold","title":"COBRACE art. 2.2.3 § 2, future version (not yet in force): the government will set EPB requirements that EPB units must meet within ten and twenty years of the provision's entry into force; units in the building category of annex 2.1, 5, a) must reach a primary energy consumption of at most 275 kWh/m² per year within ten years 'en of' (and/or) at the latest in 2033, and 150 kWh/m² per year within twenty years","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Art. 2_2.3.TOEKOMSTIG_RECHT."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"[3 De Regering legt de EPB-eisen vast waaraan de EPB-eenheden binnen tien en twintig jaar na de inwerkingtreding van deze bepaling moeten voldoen. De EPB-eenheden in de gebouwencategorie onder bijlage 2.1, 5, a), van dit Wetboek voldoen minstens aan een primair energieverbruik dat lager ligt of gelijk is aan 275 kWh/m2 per jaar binnen tien jaar en of ten laatste in 2033 en aan 150 kWh/m2 per jaar binnen twintig jaar na de inwerkingtreding van deze bepaling.]3."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6b351b6cae18f3f71ec40ac3","quote":"(3)<ORD 2024-03-07/16, art. 16,§2, 017; Inwerkingtreding : onbepaald >"}],"actor":{"text":"Holders of rights in existing EPB units in Brussels (category of annex 2.1, 5, a)), once the provision enters into force.","evidenceIds":["e2"]},"action":{"text":"Will have to reach at most 275 kWh/m² per year of primary energy within ten years ('en of', and/or, at the latest in 2033) and 150 kWh/m² per year within twenty years.","evidenceIds":["e2"]},"timing":[{"text":"Not yet in force: 'Inwerkingtreding : onbepaald'.","evidenceIds":["e1","e3"]},{"text":"Ten years ('en of', and/or, at the latest in 2033) and twenty years after entry into force.","evidenceIds":["e2"]}],"quantities":[{"text":"275 and 150 kWh/m² per year primary energy.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.3 § 2 in the 'TOEKOMSTIG RECHT' version. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints a second version of this article headed 'TOEKOMSTIG RECHT' (future law) whose changes enter into force on a date not yet set ('Inwerkingtreding : onbepaald'); the proposition separates what the current version says from that future text.","Annex 2.1, 5, a) (the building category, understood as residential but not verified) was not read.","This is a likely driver of renovation demand, not a duty of contractors; Flie must not present it as in force.","The Dutch text reads 'binnen tien jaar en of ten laatste in 2033'; whether 2033 is a cumulative or an alternative limit is not clear from this wording, and the French text was not compared.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-f5745b27-5b16-4d8b-812b-a0730c118e2a

- inputSha256: `ea0a49792297fccc6726f48637cc76dfadbf930581bb75c6e784f8f849b1188d`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-643eb5bce24d78685895a834 (cited), brussels-air-climate-energy-code-2013/p-4a4204438725e90e66907948 (cited), brussels-air-climate-energy-code-2013/p-031f6ebc06af6d04962d24bb (context), brussels-air-climate-energy-code-2013/p-84a1d8c74795ebf43f2e33cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5745b27-5b16-4d8b-812b-a0730c118e2a","kind":"obligation","title":"COBRACE arts. 2.2.12 and 2.2.13: on a real-estate transaction (sale, rental, lease, transfer of real rights and similar, with listed exceptions) the person transacting for its own account or as intermediary shows the unit's energy performance information in the advertisement, gives a free copy of the EPB certificate or interim report on request and ensures the certificate information is in the deed; the holder has a valid certificate at signing, and for a new, assimilated or heavily renovated unit sold before the certificate exists an interim report under art. 2.2.12 suffices; the future holder becomes the declarant who files the EPB declaration if the deed says so, an interim report under one year old, by the EPB expert or architect, is attached and the transacting person gives the future holder the necessary information on the works","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"Elke persoon die, voor eigen rekening of als tussenpersoon, wenst over te gaan tot een vastgoedtransactie van EPB-eenheden, met inbegrip van de gedeeltelijke verkoop, de verhuring, de overdracht en de verlenging van een huurcontract"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"duidt in de bekendmaking hiervan ondubbelzinnig de informatie betreffende de energieprestatie van het goed aan zoals nader bepaald door de Regering;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"bezorgt op elk verzoek gratis een kopie van het EPB-certificaat en/of van het tussentijdse verslag"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"beschikt de houder of de overdrager van de rechten op de EPB-eenheid over een geldig EPB-certificaat bij de ondertekening van de akte tussen de partijen."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"Indien de transactie betrekking heeft op een nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheid en plaatsvindt vooraleer het in artikel 2.2.11, § 3, bedoelde EPB-certificaat beschikbaar is, wordt het tussentijdse verslag opgesteld krachtens artikel 2.2.12, voldoende geacht."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"verwerft de hoedanigheid van aangever en dient de EPB-aangifte in wanneer aan de volgende drie voorwaarden is voldaan:"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"wordt opgesteld door de EPB-deskundige of de architect;"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"verzekert er zich van dat de informatie over het EPB-certificaat of het tussentijdse verslag en in voorkomend geval het samenvattende rapport in de akte van de vastgoedtransactie wordt opgenomen."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"de persoon die voor eigen rekening, of als tussenpersoon de in artikel 2.2.13, § 1, bedoelde vastgoedtransactie verricht, verstrekt aan de toekomstige houder of overnemer van het recht op de EPB-eenheid de nodige informatie over de werkzaamheden"},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"de akte van de vastgoedtransactie bepaalt dat de toekomstige houder of de overnemer van het recht op de EPB-eenheid die het voorwerp uitmaakt van een vastgoedtransactie, zoals bedoeld in artikel 2.2.13, § 1, de aangever is;"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"een tussentijds verslag van minder dan één jaar:"},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"is gekoppeld aan de akte van de vastgoedtransactie;"},{"id":"e13","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"wordt ondertekend met de bijhorende bewijsstukken en het rekenbestand door de partijen bij de akte van de vastgoedtransactie;"},{"id":"e14","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"waarvoor een EPB-voorstel bij de aanvraag van een stedenbouwkundige vergunning werd gevoegd,"}],"actor":{"text":"Seller, landlord or intermediary of a Brussels EPB unit, including a contractor-developer selling units it built.","evidenceIds":["e1"]},"action":{"text":"Shows energy performance information in adverts, provides the certificate or interim report on request, has a valid certificate at signing and ensures it is mentioned in the deed.","evidenceIds":["e2","e3","e4","e8"]},"conditions":[{"text":"For a unit sold before its post-works certificate exists, an art. 2.2.12 interim report suffices; where an EPB proposal was attached to the urban planning permit application, the buyer then becomes declarant when three conditions are met: the deed so provides, an interim report under one year old drawn up by the EPB expert or architect is attached to the deed (signed by the parties, with the supporting documents and calculation file), and the person carrying out the transaction gives the buyer the necessary information on the works.","evidenceIds":["e5","e6","e14","e10","e11","e7","e12","e13","e9"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.2.12 and 2.2.13 §§ 1-2 (as replaced by the ordinance of 7 March 2024, in force 1 April 2024). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Excluded transactions (expropriation, partition, servitudes, mortgages, marriage contracts) are listed in § 1 and not repeated here.","Relevant to contractors only when they sell or let units (developer role).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-air-climate-energy-code-2013 p-c3eeee1ed92ccf89523e8a19 (context by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e, lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247)

```text
§ 3. De Regering definieert de inhoud van de haalbaarheidsstudie [3 ...]3 en kan de draagwijdte ervan beperken in functie van kosten-batencriteria en de kenmerken van de nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheid.
In afwijking van § 1, kan [2 Leefmilieu Brussel]2 een algemene haalbaarheidsstudie verrichten waarvan het de resultaten aan de aanvrager bezorgt.
§ 4. [3 Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 werd ingediend bestaat uit één of meerdere nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheden, besteedt het ontwerpteam bij de opstelling van het ontwerp aandacht aan de problematiek van een gezond binnenklimaat, [4 klimaatverandering,]4 brandveiligheid en risico's in verband met intense seismische activiteit.]3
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
Art. 2.2.8.§ 1. Uiterlijk acht dagen voor het begin van de werkzaamheden, verstuurt de aangever [3 schriftelijk]3 de kennisgeving van het begin van de werkzaamheden [3 en het rekenbestand]3 naar [2 Leefmilieu Brussel]2 voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in § 4 bedoelde geval,]1 of naar de vergunningverlenende overheid voor de eenvoudig gerenoveerde EPB-eenheden [3 ...]3. [3 ...]3.
§ 2. De kennisgeving van het begin van de werkzaamheden vermeldt de datum van het begin van de werkzaamheden en, desgevallend, de melding dat de berekeningen inzake de naleving van de EPB-eisen werden verricht en beschikbaar zijn.
De Regering kan de vorm en de inhoud van de kennisgeving van het begin van de werkzaamheden nader bepalen.
§ 3. Deze kennisgeving van het begin van de werkzaamheden wordt opgesteld door :
1° de EPB-adviseur voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2° de architect of de EPB-adviseur als hij door de aangever aangewezen wordt, voor de eenvoudig gerenoveerde EPB-eenheden;
3° de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect.
[1 § 4. In het geval waarin, bij afwijking van de vorige paragraaf, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de EPB-adviseur de kennisgeving van het begin van de werkzaamheden voor de eenvoudig gerenoveerde EPB-eenheid op.]1
----------
(1)<ORD 2018-07-23/10, art. 9, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 31, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.8.TOEKOMSTIG_RECHT.
§ 1. Uiterlijk acht dagen voor het begin van de werkzaamheden, verstuurt de aangever [3 schriftelijk]3 de kennisgeving van het begin van de werkzaamheden [3 en het rekenbestand]3 naar [2 Leefmilieu Brussel]2 voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in § 4 bedoelde geval,]1 of naar de vergunningverlenende overheid voor de eenvoudig gerenoveerde EPB-eenheden [3 ...]3. [3 ...]3.
§ 2. De kennisgeving van het begin van de werkzaamheden vermeldt de datum van het begin van de werkzaamheden en, desgevallend, de melding dat de berekeningen inzake de naleving van de EPB-eisen werden verricht en beschikbaar zijn.
De Regering kan de vorm en de inhoud van de kennisgeving van het begin van de werkzaamheden nader bepalen.
§ 3. Deze kennisgeving van het begin van de werkzaamheden wordt opgesteld door :
1° de [5 EPB-deskundige]5 voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2° de architect of de [5 EPB-deskundige]5 als hij door de aangever aangewezen wordt, voor de eenvoudig gerenoveerde EPB-eenheden;
```

### brussels-air-climate-energy-code-2013 p-8370bc61bc79b883f4bbefa9 (context by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e)

```text
3° de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect.
[1 § 4. In het geval waarin, bij afwijking van de vorige paragraaf, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de [5 EPB-deskundige]5 de kennisgeving van het begin van de werkzaamheden voor de eenvoudig gerenoveerde EPB-eenheid op.]1
----------
(1)<ORD 2018-07-23/10, art. 9, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 31, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-bdb5ca319102f305c092fca8 (cited by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e)

```text
Art. 2.2.9.§ 1. Uiterlijk op het tijdstip waarop het EPB-voorstel voor de nieuwe [2 , met nieuw gelijkgestelde of zwaar gerenoveerde]2 EPB-eenheden wordt opgesteld, wijst de aangever een EPB-adviseur aan.
§ 2. De aangever verwittigt [1 Leefmilieu Brussel]1, voor de nieuwe [2 , met nieuw gelijkgestelde" ingevoegd tussen het woord]2 of zwaar gerenoveerde EPB-eenheden, of de vergunningverlenende overheid, voor de eenvoudig gerenoveerde EPB-eenheden [2 ...]2, van elke verandering van aangever, EPB-adviseur of architect wanneer die verandering vóór het indienen van de EPB-aangifte plaatsvindt.
§ 3. De EPB-adviseur heeft vrij toegang tot de werf.
§ 4. De aangever verstrekt de EPB-adviseur elk document en alle nodige informatie voor de follow-up van het project en de opstelling van de EPB-aangifte. Vanaf de aanvang van zijn opdracht wordt de EPB-adviseur schriftelijk ingelicht over alle wijzigingen die aan het project worden aangebracht.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 32, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-6cc1afaef22c59eee8353d41 (cited by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e)

```text
Art. 2.2.10.§ 1. De aangever informeert de EPB-adviseur of de architect over alle gegevens die hij nodig heeft voor de berekening van de energieprestatie en de follow-up van de EPB-eisen, op basis waarvan deze laatste een berekening maakt die hij aan de aangever bezorgt vóór het begin van de werf.
Voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden, houden de EPB-adviseur en de architect de gegevens die nodig zijn voor de berekening ter beschikking van [2 Leefmilieu Brussel]2 of, voor de eenvoudig gerenoveerde EPB-eenheden, van de vergunningverlenende overheid.
§ 2. Zodra de werkzaamheden aanvangen en de EPB-adviseur of de architect tijdens de uitvoering van het project vaststelt dat dit afwijkt van de EPB-eisen zoals berekend vóór het begin van de werkzaamheden, maakt hij een nieuwe berekening en verwittigt hij de aangever.
§ 3. De EPB-adviseur of de architect evalueert en neemt op de plaats van de werkzaamheden akte van de maatregelen die getroffen worden om aan de EPB-eisen te voldoen en die nodig zijn voor het opstellen van de EPB-aangifte. Hij berekent of de EPB-eisen van de nieuwe [3 , met nieuw gelijkgestelde]3 of gerenoveerde EPB-eenheden, zoals ze gerealiseerd werden, nageleefd worden.
§ 4. Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :
1° de EPB-adviseur voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2° de architect of de EPB-adviseur indien hij werd aangesteld door de aangever, voor eenvoudig gerenoveerde EPB-eenheden;
3° de aangever, voor eenvoudig gerenoveerde EPB-eenheden, waarvoor de [4 aanvraag van een stedenbouwkundige vergunning]4 is vrijgesteld van de tussenkomst van een architect.
De EPB-adviseur of architect verzendt naar de aangever de eindberekening van de EPB-eisen en de EPB-aangifte die ze op basis van alle voor de berekening noodzakelijke gegevens en vaststellingen opstellen.
§ 5. De EPB-adviseur, de architect of de aangever, in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, bewaart de gegevens en vaststellingen die nodig zijn voor de berekening, de technische rechtvaardigingen en de rekenbestanden gedurende een termijn van vijf jaar, te rekenen vanaf de verzending van de EPB-aangifte.
Op vraag van [2 Leefmilieu Brussel]2 of de vergunningverlenende overheid, zal de EPB-adviseur, de architect of de aangever in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, een exemplaar van die documenten ter beschikking stellen.
[1 § 5/1. In het geval waarin, bij afwijking van § 4, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de EPB-adviseur de EPB-aangifte voor de eenvoudig gerenoveerde EPB-eenheid op.]1
§ 6. De Regering kan de toepassingsmodaliteiten van de vorige paragrafen nader bepalen.
----------
(1)<ORD 2018-07-23/10, art. 10, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 33, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.10.TOEKOMSTIG_RECHT.
§ 1. De aangever informeert de [5 EPB-deskundige]5 of de architect over alle gegevens die hij nodig heeft voor de berekening van de energieprestatie en de follow-up van de EPB-eisen, op basis waarvan deze laatste een berekening maakt die hij aan de aangever bezorgt vóór het begin van de werf.
```

### brussels-air-climate-energy-code-2013 p-480c8c445af5c648fba1ccdc (cited by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e, lk-93297964-31d7-488b-b4b3-b784a9acadcf)

```text
Voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden, houden de [5 EPB-deskundige]5 en de architect de gegevens die nodig zijn voor de berekening ter beschikking van [2 Leefmilieu Brussel]2 of, voor de eenvoudig gerenoveerde EPB-eenheden, van de vergunningverlenende overheid.
§ 2. Zodra de werkzaamheden aanvangen en de [5 EPB-deskundige]5 of de architect tijdens de uitvoering van het project vaststelt dat dit afwijkt van de EPB-eisen zoals berekend vóór het begin van de werkzaamheden, maakt hij een nieuwe berekening en verwittigt hij de aangever.
§ 3. De [5 EPB-deskundige]5 of de architect evalueert en neemt op de plaats van de werkzaamheden akte van de maatregelen die getroffen worden om aan de EPB-eisen te voldoen en die nodig zijn voor het opstellen van de EPB-aangifte. Hij berekent of de EPB-eisen van de nieuwe [3 , met nieuw gelijkgestelde]3 of gerenoveerde EPB-eenheden, zoals ze gerealiseerd werden, nageleefd worden.
§ 4. Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :
1° de [5 EPB-deskundige]5 voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2° de architect of de [5 EPB-deskundige]5 indien hij werd aangesteld door de aangever, voor eenvoudig gerenoveerde EPB-eenheden;
3° de aangever, voor eenvoudig gerenoveerde EPB-eenheden, waarvoor de [4 aanvraag van een stedenbouwkundige vergunning]4 is vrijgesteld van de tussenkomst van een architect.
De [5 EPB-deskundige]5 of architect verzendt naar de aangever de eindberekening van de EPB-eisen en de EPB-aangifte die ze op basis van alle voor de berekening noodzakelijke gegevens en vaststellingen opstellen.
§ 5. De [5 EPB-deskundige]5, de architect of de aangever, in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, bewaart de gegevens en vaststellingen die nodig zijn voor de berekening, de technische rechtvaardigingen en de rekenbestanden gedurende een termijn van vijf jaar, te rekenen vanaf de verzending van de EPB-aangifte.
Op vraag van [2 Leefmilieu Brussel]2 of de vergunningverlenende overheid, zal de [5 EPB-deskundige]5, de architect of de aangever in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, een exemplaar van die documenten ter beschikking stellen.
[1 § 5/1. In het geval waarin, bij afwijking van § 4, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de [5 EPB-deskundige]5 de EPB-aangifte voor de eenvoudig gerenoveerde EPB-eenheid op.]1
§ 6. De Regering kan de toepassingsmodaliteiten van de vorige paragrafen nader bepalen.
----------
(1)<ORD 2018-07-23/10, art. 10, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 33, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-84a1d8c74795ebf43f2e33cb (cited by lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e, lk-93297964-31d7-488b-b4b3-b784a9acadcf, lk-f5745b27-5b16-4d8b-812b-a0730c118e2a)

```text
Art. 2.2.11.§ 1. De EPB-aangifte wordt door de aangever [3 schriftelijk]3 , bezorgd aan [2 Leefmilieu Brussel]2 uiterlijk [1 twee]1 maanden na het einde van de werkzaamheden en, in voorkomend geval, uiterlijk twee maanden na de voorlopige oplevering van de werken wanneer het gaat om nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in artikel 2.2.10, § 5/1 bedoelde geval,]1 of aan de vergunningverlenende overheid voor eenvoudig gerenoveerde EPB-eenheden. In voorkomend geval voegt de aangever de afwijking bedoeld in artikel 2.2.4, §§ 1 en 2 bij de EPB-aangifte.
§ 2. De EPB-adviseur of de architect die de EPB-aangifte overeenkomstig artikel 2.2.10 heeft opgemaakt, bezorgt, binnen dezelfde termijn, het rekenbestand in elektronische vorm respectievelijk aan [2 Leefmilieu Brussel]2 of aan de vergunningverlenende overheid.
§ 3. [3 § 3. Na de werkzaamheden aan een nieuwe, met nieuw gelijkgestelde, of zwaar gerenoveerde EPB-eenheid, wordt op basis van de EPB-aangifte een EPB-certificaat opgesteld en door de EPB-deskundige aan de aangever en aan de vereniging van mede-eigenaars in het geval van EPB-eenheden in mede-eigendom toegezonden, binnen 30 dagen nadat de EPB-aangifte en het berekeningsdossier door Leefmilieu Brussel volledig zijn verklaard]3.
§ 4. De Regering bepaalt de inhoud en de vorm van de EPB-aangifte.
§ 5. De installaties of constructies vermeld in de EPB-aangifte mogen slechts worden gewijzigd of vervangen in de mate dat die wijzigingen of vervangingen geen nadelige gevolgen hebben voor de berekening van de naleving van de EPB-eisen, zoals vermeld in de EPB-aangifte.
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

### brussels-air-climate-energy-code-2013 p-711776a812fb9497d0747af8 (context by lk-766bc02f-0305-4a79-92e1-9460925d1c16)

```text
Art. 3.2.17/1. [1 § 1. Voorafgaand aan de inwerkingtreding van een nieuwe mijlpaal van de lage-emissiezone, kan de dienst, die optreedt als verwerkingsverantwoordelijke in de zin van artikel 4,7, van de AVG, door de regering aangewezen voor de uitvoering van de in dit artikel bedoelde opdrachten de eigenaars van de voertuigen die niet meer zullen voldoen aan de toegangscriteria, zoals bepaald door de Regering, informeren over het nakende verbod.
§ 2. De volgende persoonsgegevens zullen hiervoor worden verwerkt:
1° de identificatiegegevens van de eigenaar van het betrokken voertuig; en, in voorkomend geval, met inbegrip van het rijksregisternummer bedoeld in artikel 2, § 3, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen en het identificatienummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
2° de nummerplaat en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld in uitvoering van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig in kwestie.
§ 3. Bovengenoemde persoonsgegevens worden verkregen, met inachtneming van de wettelijke bepalingen die de toegang en het gebruik ervan regelen:
1° wat de identificatiegegevens van de betrokken natuurlijke personen betreft: van de overheidsinstantie belast met het Rijksregister van de natuurlijke personen bedoeld in artikel 2 van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen en van de overheidsinstantie belast met de Kruispuntbankregisters bedoeld in artikel 4, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
2° wat de identificatiegegevens en technische kenmerken van motorvoertuigen betreft: bij de overheidsinstantie belast met het beheer van het repertorium van de voertuigen in toepassing van artikel 8 van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen of, in voorkomend geval, bij de buitenlandse overheidsinstantie belast met het beheer van een vergelijkbare databank.
§ 4. Deze gegevens kunnen maximaal één maand tot na het inwerkingtreden van een nieuwe mijlpaal, zoals bepaald door de Regering, worden bewaard.
§ 5. De Regering kan de modaliteiten van de informatieverlening aan de voertuigeigenaars en het gebruik van persoonsgegevens verder preciseren.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 70, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-6afc8fd670db5e6fa3bd5283 (cited by lk-766bc02f-0305-4a79-92e1-9460925d1c16)

```text
Art. 3.2.18. [1 § 1. De persoon die de boete waarin voorzien in artikel 3.4.1/1 verschuldigd is, is de bestuurder van het voertuig op het moment van de feiten. Er wordt vermoed, tot bewijs van het tegendeel, dat dit de persoon is op wiens naam het voertuig ingeschreven of geregistreerd is bij de overheid die belast is met de inschrijving van voertuigen of het buitenlandse equivalent hiervan.
Het bewijs van het tegendeel kan geleverd worden door alle wettelijke bewijsmiddelen, met uitzondering van de eed. Om het vermoeden om te keren, dient voornoemde persoon bovendien de identiteit van de bestuurder op het ogenblik van de feiten mee te delen.
De persoon op wiens naam het voertuig is ingeschreven of geregistreerd bij de instantie verantwoordelijk voor de inschrijving van voertuigen of haar buitenlandse tegenhanger, blijft hoofdelijk gehouden tot betaling van de boete wegens het gebruik van zijn voertuig in een lage-emissiezone in het geval dat hij niet de bestuurder was en aan één van onderstaande voorwaarden voldaan is :
1° de bestuurder is op het ogenblik van de feiten onvermogend ;
2° de bestuurder bevindt zich op het ogenblik van de feiten in één van de situaties zoals bedoeld in artikel 8 van het koninklijk besluit van 15 januari 2014 betreffende de verhoogde verzekeringstegemoetkoming, bedoeld in artikel 37, § 19 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994 ;
3° de betaling van de boete is niet binnen de voorgeschreven termijn uitgevoerd.
§ 2. In het geval van een samenstel van voertuigen, dient er rekening gehouden te worden met de inschrijving van het motorvoertuig.
§ 3. Indien het vermoeden betwist wordt door een rechtspersoon, zijn de natuurlijke personen die de rechtspersoon in rechte vertegenwoordigen verplicht de identiteit van de bestuurder op het ogenblik van de betrokken feiten mee te delen of, indien ze deze niet kennen, de identiteit van de natuurlijke persoon verantwoordelijk voor het voertuig.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 5, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-1716ac5cc80dced0f6897aa3 (context by lk-766bc02f-0305-4a79-92e1-9460925d1c16)

```text
Art. 3.2.19.[1 § 1. Onverminderd de bevoegdheden toegekend aan de andere officieren of agenten van gerechtelijke politie en aan de leden van het operationeel kader van de lokale en federale politie, zijn de ambtenaren die belast zijn met het toezicht op de naleving van de artikelen 3.2.16 tot en met [2 3.2.26]2, artikel 3.4.1/1 en de uitvoeringsbesluiten ervan, voor wat betreft de voertuigen die zich op de openbare weg bevinden, statutaire of contractuele ambtenaren die aangeduid zijn door de Regering.
§ 2. De ambtenaren vermeld in § 1 hebben slechts de hoedanigheid van agent of officier van de gerechtelijke politie nadat ze de eed hebben afgelegd.
De formule van de af te leggen eed luidt als volgt : " Ik zweer de verplichtingen van mijn ambt trouw na te komen. ".
De Regering bepaalt de modaliteiten voor de eedaflegging, de wijze en de aanwervingsvoorwaarden voor de bovenvermelde ambtenaren.
§ 3. De ambtenaren bedoeld in § 1 moeten zich bekendmaken, op vraag, door een legitimatie- of verantwoordingsbewijs voor te leggen dat tenminste de naam, voornaam en foto van de titularis van het bewijs bevat, met de vermelding van de reglementering in uitvoering van welke zij handelen. Zij kunnen zich eveneens kenbaar maken door eventueel een uniform te dragen, waarvan de kenmerken en het verplicht karakter ervan bepaald worden door de Regering.
§ 4. Voor de toepassing van dit hoofdstuk, wordt onder de " in te vorderen bedragen " verstaan : de hierna vermelde schulden, in zoverre ze zeker, vaststaand en opeisbaar zijn :
1. de kosten ;
2. de toebehoren ;
3. de opdeciemen ;
4. de opcentiemen ;
5. de gewestelijke taksen ;
6. de boetes ;
7. interesten ;
8. elke andere schuld verschuldigd aan het Gewest.
§ 5. In het kader van de uitoefening van hun taken, zijn de ambtenaren bedoeld in § 1 bevoegd om :
1° instructies te geven aan de bestuurders en het verkeer te regelen, zoals bepaald in artikel 11 van de wet van 16 maart 1968 betreffende de politie over het wegverkeer, en met name aan de bestuurder het bevel te geven het voertuig tot stilstand te brengen ;
2° de nodige administratieve gegevens te laten voorleggen, te raadplegen en er een kopie van te nemen, zoals de wettelijk voorgeschreven documenten die de bestuurder van een voertuig in zijn bezit moet hebben en, in ruimere zin, alle documenten die nuttig zijn voor de identificatie van het voertuig, de bestuurder of de persoon op wiens naam het voertuig staat ingeschreven ;
3° informatie te verzamelen en controles uit te voeren middels het ondervragen van personen en middels het raadplegen van documenten en andere informatiedragers ;
4° de assistentie van de lokale en de federale politie te vorderen in het kader van controles ;
5° over te gaan tot vaststellingen door middel van audiovisuele middelen of vaste en mobiele automatische controletoestellen ;
```

### brussels-air-climate-energy-code-2013 p-643eb5bce24d78685895a834 (cited by lk-93297964-31d7-488b-b4b3-b784a9acadcf, lk-f5745b27-5b16-4d8b-812b-a0730c118e2a)

```text
Art. 2.2.12.[1 De toekomstige houder of overnemer van het recht op de EPB-eenheid, die het voorwerp uitmaakt van een vastgoedtransactie zoals bedoeld in artikel 2.2.13, § 1, waarvoor een EPB-voorstel bij de aanvraag van een stedenbouwkundige vergunning werd gevoegd, verwerft de hoedanigheid van aangever en dient de EPB-aangifte in wanneer aan de volgende drie voorwaarden is voldaan:
1° de akte van de vastgoedtransactie bepaalt dat de toekomstige houder of de overnemer van het recht op de EPB-eenheid die het voorwerp uitmaakt van een vastgoedtransactie, zoals bedoeld in artikel 2.2.13, § 1, de aangever is;
2° een tussentijds verslag van minder dan één jaar:
a) wordt opgesteld door de EPB-deskundige of de architect;
b) is gekoppeld aan de akte van de vastgoedtransactie;
c) wordt ondertekend met de bijhorende bewijsstukken en het rekenbestand door de partijen bij de akte van de vastgoedtransactie;
d) omvat alle maatregelen die zijn uitgevoerd of moeten worden uitgevoerd om aan de EPB-eisen te voldoen en de berekening van de naleving van de EPB-eisen; en
e) geeft aan wie verantwoordelijk is voor de uitvoering van de verschillende maatregelen;
3° de persoon die voor eigen rekening, of als tussenpersoon de in artikel 2.2.13, § 1, bedoelde vastgoedtransactie verricht, verstrekt aan de toekomstige houder of overnemer van het recht op de EPB-eenheid de nodige informatie over de werkzaamheden die de titularis van het recht op de EPB-eenheid heeft uitgevoerd of die voor zijn rekening werden uitgevoerd met het oog op het opstellen van de EPB-aangifte.]1
----------
(1)<ORD 2024-03-07/16, art. 37, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 2. [1 - Algemene bepalingen]1
----------
(1)<ORD 2024-03-07/16, art. 38, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-daf1d9468df417740f8d87f8 (context by lk-99e1de2a-52eb-4afe-8db4-244164adcb27)

```text
Art. 2.2.4/1. [1 § 1. Het EPB-certificaat bevat referentiewaarden op basis waarvan de belanghebbenden de energieprestatie van de EPB-eenheid kunnen bekijken en deze kunnen vergelijken met die van andere EPB-eenheden met dezelfde bestemming. Het EPB-certificaat geeft ook aanbevelingen voor de rendabele verbetering van de energieprestatie en de vermindering van de operationele broeikasgasemissies van de EPB-eenheid, behalve voor de EPB-eenheden die voldoen aan de EPB-eisen voor nieuwe EPB-eenheden. De energieprestatie van een EPB-eenheid wordt uitgedrukt door een indicator voor het energieverbruik in kWh/m2 per jaar. Het EPB-certificaat bevat nog andere indicatoren, zoals ten minste een indicator voor hernieuwbare energie in percentage en een indicator voor de CO2-uitstoot in kgCO2/m2 per jaar.
§ 2. De geldigheidsduur van het EPB-certificaat is maximaal tien jaar.
§ 3. De Regering preciseert de vorm en de inhoud van het EPB-certificaat.
§ 4. De Regering bepaalt de omstandigheden en de voorwaarden waaronder:
1° het einde van de geldigheidsduur van het EPB-certificaat door Leefmilieu Brussel wordt verklaard; en
2° het EPB-certificaat door Leefmilieu Brussel opgesteld kan worden.
§ 5. Leefmilieu Brussel stelt een indicatieve prijslijst voor het EPB-certificaat ter beschikking van het publiek, waarbij een onderscheid mag gemaakt worden volgens de bestemming, de ouderdom en de grootte van de gecertificeerde EPB-eenheid.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 20, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-78a0d187cd956a6a0405c235 (cited by lk-99e1de2a-52eb-4afe-8db4-244164adcb27)

```text
Art. 2.2.4/2 TOEKOMSTIG RECHT.
[1 § 1. Ten laatste vijf jaar na de inwerkingtreding van deze bepaling moet elke titularis van een zakelijk recht op een EPB-eenheid over een geldig EPB-certificaat beschikken of, bij gebreke daarvan, dit door een EPB-deskundige laten opstellen.
§ 2. De titularis van een zakelijk recht op de EPB-eenheid of de titularis van een persoonlijk genotsrecht op de EPB-eenheid, verstrekt de benodigde gegevens, documenten en toegang tot de lokalen voor het opmaken van het EPB-certificaat aan de EPB-deskundige, die de benodigde informatie coördineert en ter plaatse vaststelt voor het opmaken van het EPB-certificaat. De EPB-deskundige houdt alle opgestelde documenten in het kader van deze opdracht in digitaal formaat ter beschikking van Leefmilieu Brussel gedurende een periode die gelijk is aan de geldigheidsduur van het EPB-certificaat.
§ 3. De Regering bepaalt de uitvoeringsmodaliteiten van de voorgaande paragrafen, rekening houdend met de bestemming en bepaalt het soort informatie en documenten die moeten worden bezorgd en de te volgen richtlijnen.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 21, 017; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-6e36f739df380ac4fccb6c14 (cited by lk-99e1de2a-52eb-4afe-8db4-244164adcb27)

```text
Art. 2.2.4/3 TOEKOMSTIG RECHT.
[1 § 1. Onverminderd artikel 2.2.4/2 voldoet elke vereniging van mede-eigenaars aan de volgende verplichtingen:
1° zij wijst een EPB-deskundige aan om de in paragraaf 2 bedoelde verplichtingen na te komen;
2° zij verstrekt de EPB-deskundige de gegevens, de documenten en de toegang tot de lokalen die nodig zijn voor de uitvoering van de in paragraaf 2 bedoelde taken van de EPB-deskundige.
Indien de vereniging van mede-eigenaars geen rechtspersoonlijkheid heeft, rusten deze verplichtingen hoofdelijk op alle mede-eigenaars.
§ 2. De EPB-deskundige vervult de volgende verplichtingen:
1° hij coördineert de technische gegevens van het mede-eigendom, verzamelt de bewijsstukken en identificeert alle EPB-eenheden van het mede-eigendom en de elementen in gemeenschappelijke delen;
2° hij stelt een EPB-certificaat op voor elke EPB-eenheid, die overeenkomt met een particuliere kavel die over een geldig EPB-certificaat beschikt en werkt gegevens over bestaande EPB-certificaten bij;
3° op basis van de door hem verzamelde gegevens stelt hij een samenvattend rapport op dat ten minste aanbevelingen bevat over de renovatiewerkzaamheden die moeten worden uitgevoerd om te voldoen aan de EPB-eisen bedoeld in artikel 2.2.3, § 2;
4° hij stuurt het samenvattende rapport naar Leefmilieu Brussel.
§ 3. De Regering bepaalt de uitvoeringsmodaliteiten van de voorgaande paragrafen, rekening houdend met de bestemming en specificeert de coördinatieopdracht van de EPB-deskundige, en de inhoud en de vorm van het samenvattende rapport.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 22, 017; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-a4a03928845958190939f3a2 (context by lk-99e1de2a-52eb-4afe-8db4-244164adcb27)

```text
Art. 2.2.4/4. [1 § 1. Wanneer de som van de bruto oppervlakken van de EPB-eenheden die veelvuldig door het publiek worden bezocht in eenzelfde gebouw groter is dan 500 m2 en wanneer deze EPB-eenheden over een geldig EPB-certificaat beschikken, wordt het EPB-certificaat (worden de EPB-certificaten) geafficheerd op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
§ 2. De Regering kan de uitvoeringsmodaliteiten van paragraaf 1 nader bepalen, met inbegrip van de definitie van de woorden "veelvuldig door het publiek bezocht".]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 23, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 3. [1 - Renovatiewerkzaamheden]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 24, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-e0280702f5aae16dae6e8638 (context by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.4.12. [1 De overheden delen jaarlijks uiterlijk op 30 juni aan Leefmilieu Brussel de gegevens mee die relevant zijn voor de verslaggeving om te voldoen aan de eisen van de verordening (EU) 2018/1999 van het Europees Parlement en de Raad van 11 december 2018 inzake de governance van de energie-unie en van de klimaatactie, tot wijziging van Richtlijn 94/22/EG, Richtlijn 98/70/EG, Richtlijn 2009/31/EG, Verordening (EG) nr. 663/2009, Verordening (EG) nr. 715/2009, Richtlijn 2009/73/EG, Richtlijn 2009/119/EG van de Raad, Richtlijn 2010/31/EU, Richtlijn 2012/27/EU, Richtlijn 2013/30/EU en Richtlijn (EU) 2015/652 van de Raad, en tot intrekking van Verordening (EU) nr. 525/2013 of voor statistische, evaluatie- of studiedoeleinden die krachtens Europese of internationale regelgeving vereist zijn.
Deze nuttige gegevens zijn onder meer:
1° eindenergieverbruik per overheid en per NACE-code;
2° een lijst van uitgevoerde energiebesparende maatregelen.
De Regering kan de lijst van gegevens en de verzamelmethoden nader specificeren en aanvullen.
Voor de toepassing van dit artikel kan de Regering het toepassingsgebied nader bepalen, met name door te bepalen wat onder de definitie van overheid valt en kan ze deze verder uitbreiden dan wat in artikel 1.3.1, 4°, is bedoeld.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 54, 017; Inwerkingtreding : 01-04-2024>
TITEL 5. - Bepalingen betreffende de professionals [1 en de ondernemingen]1
----------
(1)<ORD 2015-12-18/51, art. 8, 004; Inwerkingtreding : 23-01-2016>
HOOFDSTUK 1. - Erkenning en certificering van de professionals
```

### brussels-air-climate-energy-code-2013 p-b4aeea2df51ca56fb27ee22f (cited by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.5.1.§ 1. De Regering onderwerpt de volgende personen aan de toekenning van een erkenning :
1° de [5 EPB-deskundige]5 bedoeld in artikel 2.1.1, 15° ;
2° de [5 EPB-deskundige]5 bedoeld in artikel 2.1.1, 16° ;
3° [2 ...]2
4° de [4 EPB-controleur]4 bedoeld in artikel 2.1.1, 18° ;
5° de auditor bedoeld in artikel 2.2.20 [1 en artikel 2.5.7]1;
6° [2 ...]2
7° de technicus belast met de oplevering van de installaties bedoeld in artikel 2.1.1, 39°.
De Regering kan nog andere professionals onderwerpen aan de toekenning van een erkenning in uitvoering van de artikelen 2.2.17 en 2.2.19.
§ 2. De Regering onderwerpt de publiekrechtelijke of privaatrechtelijke natuurlijke of rechtspersonen, die voor de effectenbeoordeling bedoeld in artikel 2.3.54, § 4 aangesteld kunnen worden, aan een erkenning of registratie.
De Regering bepaalt de procedure en de voorwaarden van de erkenning of de registratie.
[3 § 3. De Regering kan in het kader van de uitvoering van de door of krachtens onderhavig boek opgelegde verplichtingen, de organisatie van een kwaliteitskader opleggen aan aannemers van bouw- en renovatiewerkzaamheden of -diensten. In dat geval bepaalt de Regering de modaliteiten van het kwaliteitskader, alsmede de procedure en de voorwaarden voor de erkenning van de organisator van dat kwaliteitskader.]3
----------
(1)<ORD 2015-12-18/51, art. 9, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 21, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2024-03-07/16, art. 55, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_5.1.TOEKOMSTIG_RECHT.
§ 1. De Regering onderwerpt de volgende personen aan de toekenning van een erkenning :
```

### brussels-air-climate-energy-code-2013 p-904f02300d0dac2ec4af7a4a (context by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
1° de [6 EPB-deskundige]6 bedoeld in artikel 2.1.1, 15° ;
2° [5 ...]5
3° [2 ...]2
4° de [4 EPB-controleur]4 bedoeld in artikel 2.1.1, 18° ;
5° de auditor bedoeld in artikel 2.2.20 [1 en artikel 2.5.7]1;
6° [2 ...]2
7° de technicus belast met de oplevering van de installaties bedoeld in artikel 2.1.1, 39°.
De Regering kan nog andere professionals onderwerpen aan de toekenning van een erkenning in uitvoering van de artikelen 2.2.17 en 2.2.19.
§ 2. De Regering onderwerpt de publiekrechtelijke of privaatrechtelijke natuurlijke of rechtspersonen, die voor de effectenbeoordeling bedoeld in artikel 2.3.54, § 4 aangesteld kunnen worden, aan een erkenning of registratie.
De Regering bepaalt de procedure en de voorwaarden van de erkenning of de registratie.
[3 § 3. De Regering kan in het kader van de uitvoering van de door of krachtens onderhavig boek opgelegde verplichtingen, de organisatie van een kwaliteitskader opleggen aan aannemers van bouw- en renovatiewerkzaamheden of -diensten. In dat geval bepaalt de Regering de modaliteiten van het kwaliteitskader, alsmede de procedure en de voorwaarden voor de erkenning van de organisator van dat kwaliteitskader.]3
----------
(1)<ORD 2015-12-18/51, art. 9, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 21, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2024-03-07/16, art. 55, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 55,1°, 017; Inwerkingtreding : onbepaald >
(6)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-f49d2ab5f12ff3e1dbc031d2 (cited by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.5.2.§ 1. De Regering bepaalt de verplichtingen van de personen die over een erkenning moeten beschikken. Deze verplichtingen hebben meer bepaald betrekking op de kennisgeving van bepaalde gegevens aan [1 Leefmilieu Brussel]1.
De Regering kan een specifieke door [1 Leefmilieu Brussel]1 erkende opleiding opleggen aan de persoon die over een erkenning moet beschikken.
§ 2. [1 Leefmilieu Brussel]1 verleent, schorst of trekt de erkenning van de in § 1 bedoelde personen in.
De Regering legt de procedure en voorwaarden vast voor de toekenning, schorsing en intrekking van de erkenning, evenals de procedure en voorwaarden voor de toekenning, schorsing en intrekking van de erkenning van de opleiding bedoeld in het tweede lid van § 1.
[2 § 3. Wanneer de Regering het organisme aanwijst dat belast is met het verstrekken van de specifieke opleiding onder de voorwaarden die zij bepaalt, kan zij de organisatie toevertrouwen aan derden die onafhankelijk zijn van de organismen waarvan de opleiding door Leefmilieu Brussel wordt erkend, volgens transparante procedures en met inachtneming van het gelijkheidsbeginsel. De Regering bepaalt de voorwaarden en de aanwijzingsprocedure, alsmede de samenwerkingsmodaliteiten met de andere opleidingscentra.]2
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 56, 017; Inwerkingtreding : 01-04-2024>
Art. 2_5.2.TOEKOMSTIG_RECHT.
§ 1. De Regering bepaalt de verplichtingen van de personen die over een erkenning moeten beschikken. Deze verplichtingen hebben meer bepaald betrekking op de kennisgeving van bepaalde gegevens aan [1 Leefmilieu Brussel]1.
[2 De Regering kan aan de persoon, die over een erkenning moet beschikken, een specifieke opleiding opleggen die, ofwel door Leefmilieu Brussel erkend is, ofwel door een door de Regering aangewezen organisme wordt verzorgd, onder de respectievelijk in paragrafen 2 en 3 bepaalde voorwaarden]2.
§ 2. [1 Leefmilieu Brussel]1 verleent, schorst of trekt de erkenning van de in § 1 bedoelde personen in.
De Regering legt de procedure en voorwaarden vast voor de toekenning, schorsing en intrekking van de erkenning, evenals de procedure en voorwaarden voor de toekenning, schorsing en intrekking van de erkenning van de opleiding bedoeld in het tweede lid van § 1.
[2 § 3. Wanneer de Regering het organisme aanwijst dat belast is met het verstrekken van de specifieke opleiding onder de voorwaarden die zij bepaalt, kan zij de organisatie toevertrouwen aan derden die onafhankelijk zijn van de organismen waarvan de opleiding door Leefmilieu Brussel wordt erkend, volgens transparante procedures en met inachtneming van het gelijkheidsbeginsel. De Regering bepaalt de voorwaarden en de aanwijzingsprocedure, alsmede de samenwerkingsmodaliteiten met de andere opleidingscentra.]2
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 56, 017; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-75a9a8b0d5369ea352cf3ece (cited by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.5.3.Elke natuurlijke of rechtspersoon die een erkenningsaanvraag bedoeld in onderhavige ordonnantie indient, moet een dossierrecht betalen waarvan de opbrengst rechtstreeks en volledig doorgestort wordt aan het Fonds inzake Energiebeleid bedoeld in artikel 2, 16° van de ordonnantie van 12 december 1991 houdende oprichting van begrotingsfondsen.
Het dossierrecht bedoeld in het eerste lid is verschuldigd op de datum waarop de natuurlijke of rechtspersoon de erkenningsaanvraag indient.
Het bedrag van het dossierrecht bedoeld in het eerste lid is vastgelegd op [1 50]1 euro voor een erkenningsaanvraag.
----------
(1)<ORD 2018-07-23/10, art. 22, 007; Inwerkingtreding : 01-11-2018>
```

### brussels-air-climate-energy-code-2013 p-8c2964c037eaab92d456ab7f (context by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.5.4. De Regering kan beslissen om de organen inzake kwaliteitscontrole te gelasten de kwaliteit van de activiteiten van de personen die krachtens artikel 2.5.1 aan erkenning onderworpen zijn na te gaan en de modaliteiten voor hun aanwijzing en opdrachten nader te bepalen.
Om de nodige verificaties te verrichten, hebben die organen toegang tot de werf en tot de gebouwen. Wanneer het om bewoonde lokalen gaat, geldt die toegang tussen 8 en 20 uur, middels de schriftelijke en voorafgaande instemming van de eigenaar of de gebruiker van de werf en de gebouwen. Bij weigering, kan het orgaan het bezoek enkel verrichten middels de voorafgaande toestemming van de vrederechter die bevoegd is naargelang de ligging van het pand in kwestie.
```

### brussels-air-climate-energy-code-2013 p-d8932016a17c90f3c42477ac (cited by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.5.5.De Regering organiseert de wijze waarop beroep kan worden ingesteld tegen de beslissingen tot toekenning, weigering, schorsing of intrekking van de erkenning of tegen de afwezigheid van beslissing binnen de voorziene termijn rekening houdend met de volgende elementen :
1) het beroep is mogelijk bij het Milieucollege;
2) het beroep dient binnen dertig dagen na ontvangst van de beslissing aan het Milieucollege te worden gericht per ter post aangetekend schrijven;
3) de beslissing van het Milieucollege wordt aan de indiener bekendgemaakt binnen zestig dagen na de postdatum van de aangetekende brief waarbij beroep werd ingesteld;
4) wanneer er binnen deze termijn geen beslissing wordt bekendgemaakt, wordt de aangevochten beslissing, zij het stilzwijgend, als bevestigd beschouwd;
5) de indiener of zijn raadsman, alsook de overheidsdienst die de beslissing heeft genomen waartegen beroep werd aangetekend, worden op hun verzoek gehoord door het Milieucollege. Wanneer de partijen gehoord worden, wordt de termijn bedoeld in punt 3) verlengd tot vijfenzeventig dagen;
[1 5)/1 de termijn voor kennisgeving van de beslissing van het Milieucollege wordt verlengd met vijfenveertig dagen wanneer het beroep wordt ingediend via de post in de periode van 15 juni tot 15 augustus;]1
6) de beslissing van het Milieucollege vervangt de beslissing die bij hem aanhangig is gemaakt.
----------
(1)<ORD 2014-05-08/54, art. 149, 002; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
```

### brussels-air-climate-energy-code-2013 p-008d2d314f2a415b4a60c865 (context by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.5.6.§ 1. De Regering voert een certificeringssysteem in voor installateurs HE voor kleine installaties.
§ 2. Het certificeringssysteem is op de volgende principes gebaseerd :
1° Er bestaan verschillende categorieën certificeringen. Die categorieën hebben ten minste betrekking op installateurs van ketels en kachels op biomassa, fotovoltaïsche zonne- of thermische systemen, [1 ondiepe geothermische systemen en warmtepompen]1.
2° De certificering is ondergeschikt aan het volgen van een opleiding en het slagen voor een examen erkend door een orgaan dat aangesteld is door de Regering.
3° De certificering wordt afgeleverd voor een bepaalde duur en kan hernieuwd worden.
§ 3. In uitvoering van § 1 en in overeenstemming met § 2, treft de Regering een besluit over met name :
1° de procedure en de voorwaarden voor de toekenning, schorsing, intrekking en hernieuwing van de certificering;
2° de procedure en de voorwaarden voor de toekenning, de schorsing en de intrekking van de erkenning van de opleiding en het examen zoals bedoeld in § 2, 2°.
§ 4. De Regering kan beslissen om een kwaliteitscontroleorgaan te belasten met het controleren van de kwaliteit van de activiteiten van de installateurs HE en kan de modaliteiten voor de aanstelling alsook de opdrachten bepalen.
§ 5. In het kader van het certificeringssysteem bedoeld in § 1, kan de Regering deelnemen in een vereniging zonder winstoogmerk die hoofdzakelijk zal instaan voor de volgende opdrachten :
1° de toekenning, hernieuwing, schorsing en intrekking van de certificering;
2° de toekenning, schorsing en intrekking van de erkenning van de opleiding en het examen zoals bedoeld in § 2, 2° ;
3° een kwaliteitscontrole van het werk dat verricht werd door de installateurs HE.
§ 6. De certificaten afgeleverd door een andere lidstaat van de Europese Unie of een ermee gelijkgestelde Staat of een ander Gewest in overeenstemming met de criteria vastgelegd in Richtlijn 2009/28/EG, zijn erkend als zijnde gelijkwaardig met de certificaten die krachtens deze bepaling worden afgeleverd.
----------
(1)<ORD 2018-07-23/10, art. 23, 007; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 2. [1 - Verplichte energieaudit voor de grote ondernemingen]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/51, art. 10, 004; Inwerkingtreding : 23-01-2016>
```

### brussels-air-climate-energy-code-2013 p-1dfd44d16140fb54ded6604c (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b, lk-efaf6103-79c0-4181-9210-30ee630290d2)

```text
Art. 2.2.2.§ 1. De Regering legt de berekeningsmethodes vast voor de energieprestatie [1 , de operationele broeikasgasemissies en de GWP]1 van de EPB-eenheden op basis van de elementen vermeld in bijlage 2.1.
§ 2. De Regering kan bepalen dat EPB-eenheden die gebruik maken van concepten of bouwtechnologieën die niet in aanmerking worden genomen door de methodes die de Regering krachtens paragraaf één heeft vastgelegd, een alternatieve berekeningsmethode mogen toepassen. De Regering bepaalt de principes die aan de basis liggen van de alternatieve berekeningsmethodes en de categorieën van EPB-eenheden die ze kunnen genieten.
§ 3. De Regering bepaalt alle Richtlijnen en criteria die nodig zijn voor het berekenen van de energieprestatie [1 , de operationele broeikasgasemissies en de GWP]1 van de EPB-eenheden en van de naleving van de EPB-eisen.
----------
(1)<ORD 2024-03-07/16, art. 13, 017; Inwerkingtreding : 01-04-2024>
Afdeling 3. - EPB-eisen [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 14, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 15, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-8c0ccfba0629ed69f254b5a4 (cited by lk-ac1f7adc-23b8-4030-bc88-006026a6590b, lk-efaf6103-79c0-4181-9210-30ee630290d2)

```text
Art. 2.2.3.§ 1. De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen. Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of één van de elementen ervan.
§ 2. Bij het bepalen van de EPB-eisen, mag de Regering een onderscheid maken tussen verschillende categorieën van EPB-eenheden, rekening houdend met de bestemming, de uitgevoerde werken en de omvang.
De EPB-eisen mogen voor de volledige gerenoveerde EPB-eenheid worden vastgelegd of enkel voor de gerenoveerde systemen of onderdelen.
De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.
De EPB-eisen op het vlak van energieprestatie worden uitgedrukt in kWh/m2 per jaar.
De EPB-eisen beoogd in § 1 mogen ook slaan op de inrichtingen die het beheer van de energiebehoefte van de EPB-eenheid verbeteren.
§ 3. [2 § 3. Bij het bepalen van de EPB-eisen, mag de Regering een onderscheid maken tussen verschillende categorieën van EPB-eenheden, rekening houdend met de bestemming, de uitgevoerde werken en de omvang.
De EPB-eisen mogen worden vastgelegd op een algemeen niveau voor de gehele EPB-eenheid of specifiek voor de elementen van de EPB-eenheid.
De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.]2
[2 § 4. Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen "zero energieverbruik".
Vanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2
[2 § 5. Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2
----------
(1)<ORD 2018-07-23/10, art. 6, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.3.TOEKOMSTIG_RECHT.
§ 1. De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen. Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of één van de elementen ervan.
§ 2. [3 De Regering legt de EPB-eisen vast waaraan de EPB-eenheden binnen tien en twintig jaar na de inwerkingtreding van deze bepaling moeten voldoen. De EPB-eenheden in de gebouwencategorie onder bijlage 2.1, 5, a), van dit Wetboek voldoen minstens aan een primair energieverbruik dat lager ligt of gelijk is aan 275 kWh/m2 per jaar binnen tien jaar en of ten laatste in 2033 en aan 150 kWh/m2 per jaar binnen twintig jaar na de inwerkingtreding van deze bepaling.]3.
§ 3. [2 § 3. Bij het bepalen van de EPB-eisen, mag de Regering een onderscheid maken tussen verschillende categorieën van EPB-eenheden, rekening houdend met de bestemming, de uitgevoerde werken en de omvang.
De EPB-eisen mogen worden vastgelegd op een algemeen niveau voor de gehele EPB-eenheid of specifiek voor de elementen van de EPB-eenheid.
```

### brussels-air-climate-energy-code-2013 p-6b351b6cae18f3f71ec40ac3 (cited by lk-ac1f7adc-23b8-4030-bc88-006026a6590b, lk-efaf6103-79c0-4181-9210-30ee630290d2)

```text
De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.]2
[2 § 4. Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen "zero energieverbruik".
Vanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2
[2 § 5. Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2
----------
(1)<ORD 2018-07-23/10, art. 6, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>
(3)<ORD 2024-03-07/16, art. 16,§2, 017; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-0535a6b225d16a5b4ca866d0 (context by lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247)

```text
Art. 2.2.6.
<Opgeheven bij ORD 2024-03-07/16, art. 28, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-cc8d884dd5121ab7d2c7d0e8 (cited by lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247)

```text
Art. 2.2.7.§ 1. Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 is ingediend uit één of [4 meerdere nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheden bestaat]4, verricht de EPB-adviseur [3 een haalbaarheidsstudie naar de technische, milieugerelateerde en economische haalbaarheid van eventuele alternatieve systemen, met een hoog rendement, waarvan minstens de systemen die gebruik maken van energie uit hernieuwbare bronnen]3.
[3 ...]3
De EPB-adviseur maakt de haalbaarheidsstudie over aan de aanvrager vooraleer de aanvraag wordt ingediend.
[4 In dit verband onderzoekt de EPB-deskundige hoe het potentieel voor de productie van zonne-energie kan worden geoptimaliseerd op basis van de zonne-instraling op de site, zodat vervolgens rendabele zonnetechnologieën kunnen worden geplaatst.]4
§ 2. [3 ...]3
§ 3. De Regering definieert de inhoud van de haalbaarheidsstudie [3 ...]3 en kan de draagwijdte ervan beperken in functie van kosten-batencriteria en de kenmerken van de nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheid.
In afwijking van § 1, kan [2 Leefmilieu Brussel]2 een algemene haalbaarheidsstudie verrichten waarvan het de resultaten aan de aanvrager bezorgt.
§ 4. [3 Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 werd ingediend bestaat uit één of meerdere nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheden, besteedt het ontwerpteam bij de opstelling van het ontwerp aandacht aan de problematiek van een gezond binnenklimaat, [4 klimaatverandering,]4 brandveiligheid en risico's in verband met intense seismische activiteit.]3
----------
(1)<ORD 2018-07-23/10, art. 8, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2020-12-18/18, art. 9, 011; Inwerkingtreding : 21-01-2021>
(4)<ORD 2024-03-07/16, art. 29, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.7.TOEKOMSTIG_RECHT.
§ 1. Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 is ingediend uit één of [4 meerdere nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheden bestaat]4, verricht de [6 EPB-deskundige]6 [3 een haalbaarheidsstudie naar de technische, milieugerelateerde en economische haalbaarheid van eventuele alternatieve systemen, met een hoog rendement, waarvan minstens de systemen die gebruik maken van energie uit hernieuwbare bronnen]3.
[3 ...]3
De [6 EPB-deskundige]6 maakt de haalbaarheidsstudie over aan de aanvrager vooraleer de aanvraag wordt ingediend.
[4 In dit verband onderzoekt de EPB-deskundige hoe het potentieel voor de productie van zonne-energie kan worden geoptimaliseerd op basis van de zonne-instraling op de site, zodat vervolgens rendabele zonnetechnologieën kunnen worden geplaatst.]4
§ 2. [3 ...]3
```

### brussels-air-climate-energy-code-2013 p-8d0cf4dedf8512d0ccad99de (context by lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31)

```text
Art. 2.2.27. [1 anaf 1 september 2021 is het verboden kolengestookte warmtegeneratoren te plaatsen voor de verwarming van lokalen en/of voor de productie van sanitair warm water. ]1
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 20, 012; Inwerkingtreding : 05-07-2021>
```

### brussels-air-climate-energy-code-2013 p-0634cd19e3681d8de4af853d (cited by lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31)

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

### brussels-air-climate-energy-code-2013 p-7fc381cf4484761ac2c48e5c (context by lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31)

```text
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 28, 012; Inwerkingtreding : 05-07-2021>
(2)<ORD 2024-03-07/16, art. 45, 017; Inwerkingtreding : 01-04-2024>
HOOFDSTUK 7. [1 Energiezuinig-heidsmaatregelen]1
----------
(1)<Ingevoegd bij ORD 2025-02-13/04, art. 4, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-air-climate-energy-code-2013 p-66b43cfa6486f437b0e49556 (context by lk-efaf6103-79c0-4181-9210-30ee630290d2)

```text
Art. 2.2.4.§ 1. De [2 ...]2 EPB-eenheden kunnen vooraf een volledige of gedeeltelijke afwijking van de EPB-eisen bekomen wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is.
§ 2. De verzoeken tot afwijking [2 aan de EPB-eisen bedoeld in artikel 2.2.3, § 1,]2 worden ingediend bij de overheid waaraan de kennisgeving van het begin van de werkzaamheden bedoeld in artikel 2.2.8 wordt bezorgd en dit vóór het indienen van de kennisgeving van het begin van de werkzaamheden.
De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor het toekennen van die afwijking.
De afwijkingen worden toegekend door [1 Leefmilieu Brussel]1 of de vergunningverlenende overheid. Ze kunnen het voorwerp uitmaken van hoger beroep bij het Milieucollege behalve als de uitreikende overheid de Regering is. De modaliteiten van het hoger beroep worden vastgelegd door de Regering.
§ 3. De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die onderhavig Wetboek oplegt.
§ 4. Voor de goederen die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst en die het voorwerp uitmaken van renovatie, mag de uitreikende overheid gedeeltelijk of volledig afwijken van de eisen voorzien in artikel 2.2.3 binnen het kader van de toekenning van de vergunning, in het geval dat het volledig naleven van die eisen het behoud van het beschermde erfgoed op het spel zet. De toekenning van de afwijking wordt via elektronische weg meegedeeld aan [1 Leefmilieu Brussel]1.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 17, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.4.TOEKOMSTIG_RECHT.
§ 1. De [2 ...]2 EPB-eenheden kunnen vooraf een volledige of gedeeltelijke afwijking van de EPB-eisen bekomen wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is.
§ 2. De verzoeken tot afwijking [2 aan de EPB-eisen bedoeld in artikel 2.2.3, § 1,]2 worden ingediend bij de overheid waaraan de kennisgeving van het begin van de werkzaamheden bedoeld in artikel 2.2.8 wordt bezorgd en dit vóór het indienen van de kennisgeving van het begin van de werkzaamheden.
[3 De verzoeken tot afwijking aan de EPB-eisen bedoeld in artikel 2.2.3, § 2, en in artikel 2.4.2, § 1, derde lid, worden ingediend bij Leefmilieu Brussel en dit één jaar vóór de termijn om aan deze eisen te voldoen.]3
De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor het toekennen van die afwijking.
De afwijkingen worden toegekend door [1 Leefmilieu Brussel]1 of de vergunningverlenende overheid. Ze kunnen het voorwerp uitmaken van hoger beroep bij het Milieucollege behalve als de uitreikende overheid de Regering is. De modaliteiten van het hoger beroep worden vastgelegd door de Regering.
§ 3. De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die onderhavig Wetboek oplegt.
§ 4. Voor de goederen die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst en die het voorwerp uitmaken van renovatie, mag de uitreikende overheid gedeeltelijk of volledig afwijken van de eisen voorzien in artikel 2.2.3 binnen het kader van de toekenning van de vergunning, in het geval dat het volledig naleven van die eisen het behoud van het beschermde erfgoed op het spel zet. De toekenning van de afwijking wordt via elektronische weg meegedeeld aan [1 Leefmilieu Brussel]1.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 17, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-4a4204438725e90e66907948 (cited by lk-f5745b27-5b16-4d8b-812b-a0730c118e2a)

```text
Art. 2.2.13.[1 § 1. Elke persoon die, voor eigen rekening of als tussenpersoon, wenst over te gaan tot een vastgoedtransactie van EPB-eenheden, met inbegrip van de gedeeltelijke verkoop, de verhuring, de overdracht en de verlenging van een huurcontract, het afsluiten van een onroerend leasingovereenkomst, de overdracht van een zakelijk recht of de vestiging van een zakelijk recht onder levenden onder bezwarende titel, met uitzondering van onteigeningen, verdeling of met verdeling gelijkgestelde akte, erfdienstbaarheden, hypotheekvestiging en huwelijkscontracten en de wijzigingen ervan:
1° duidt in de bekendmaking hiervan ondubbelzinnig de informatie betreffende de energieprestatie van het goed aan zoals nader bepaald door de Regering;
2° bezorgt op elk verzoek gratis een kopie van het EPB-certificaat en/of van het tussentijdse verslag bedoeld in paragraaf 2 en in voorkomend geval het samenvattende rapport zoals bedoeld in artikel 2.2.4/3, § 2;
3° verzekert er zich van dat de informatie over het EPB-certificaat of het tussentijdse verslag en in voorkomend geval het samenvattende rapport in de akte van de vastgoedtransactie wordt opgenomen.
Indien de onroerendgoedtransactie valt onder het toepassingsgebied van artikel 3.94 van het Burgerlijk Wetboek, voegt de syndicus het samenvattend rapport toe aan de verzending van de inlichtingen en de documenten bedoeld in artikel 3.94, § 1, van het Burgerlijk Wetboek.
§ 2. Om aan de in paragraaf 1 bedoelde verplichtingen te kunnen voldoen, beschikt de houder of de overdrager van de rechten op de EPB-eenheid over een geldig EPB-certificaat bij de ondertekening van de akte tussen de partijen.
Indien de transactie betrekking heeft op een nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheid en plaatsvindt vooraleer het in artikel 2.2.11, § 3, bedoelde EPB-certificaat beschikbaar is, wordt het tussentijdse verslag opgesteld krachtens artikel 2.2.12, voldoende geacht.
§ 3. De Regering kan de uitvoeringsmodaliteiten van de vorige paragrafen nader bepalen, meer bepaald de inhoud van de informatie betreffende het EPB-certificaat opgenomen in de akte van de vastgoedtransactie.]1
----------
(1)<ORD 2024-03-07/16, art. 39, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 3.
<Opgeheven bij ORD 2024-03-07/16, art. 40, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-031f6ebc06af6d04962d24bb (context by lk-f5745b27-5b16-4d8b-812b-a0730c118e2a)

```text
Art. 2.2.14.
<Opgeheven bij ORD 2024-03-07/16, art. 40, 017; Inwerkingtreding : 01-04-2024>
Afdeling 5. - EPB-eisen van de technische installaties
```

