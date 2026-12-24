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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 }
]
```

## lk-81aea9df-539a-4573-9f86-473fe6a61a75

- inputSha256: `1ff09d1e547987296a8558623d4122f1d9998136c9a0d0605da12b4d9752dabb`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-aa20eea70a592a6059ac9fba (context), brussels-air-climate-energy-code-2013/p-ec80f3dd519626048657ef42 (cited), brussels-air-climate-energy-code-2013/p-3d29ee0bf7de0bbc1e997d09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81aea9df-539a-4573-9f86-473fe6a61a75","kind":"deadline","title":"COBRACE art. 3.2.23 § 1, second paragraph: a request for a low-emission-zone derogation under art. 3.2.16 § 2 counts as tacitly refused if no answer or decision is obtained within 62 days counted from the seventh day after the official receives the request","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"De persoon wiens verzoek tot afwijking op basis van artikel 3.2.16, § 2 geweigerd werd, kan een schriftelijk bezwaar indienen tegen deze weigering"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"In het geval dat geen antwoord of beslissing verkregen werd binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar, wordt het ontbreken van enige reactie gelijkgesteld aan een stilzwijgende weigering van de afwijking."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"(1)<Ingevoegd bij ORD 2017-12-07/03, art. 10, 006; Inwerkingtreding : 01-01-2018>"}],"actor":{"text":"The person who requested a derogation under art. 3.2.16 § 2; the request is handled by the official appointed by the government.","evidenceIds":["e1","e2"]},"action":{"text":"Treat the absence of any reaction within the term as a tacit refusal of the derogation, against which an objection can be lodged.","evidenceIds":["e2","e1"]},"timing":[{"text":"62 days, counted from the seventh day after the official receives the request.","evidenceIds":["e2"]},{"text":"Inserted by the ordinance of 7 December 2017, in force 1 January 2018.","evidenceIds":["e3"]}],"quantities":[{"text":"62 days.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 3.2.23 § 1, second paragraph. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Silence never grants a derogation. The objection itself is in lk-209aa1f8-6c41-4eeb-b995-3de354e8ee61. § 2 starts the objection term from 'the decision refusing the derogation'; how that term starts after a tacit refusal is not stated and is UNKNOWN.","Split on 23 December 2026 from lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd; this record states only the effect of silence on a request for a low-emission-zone derogation (art. 3.2.23 § 1, second paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd","evidenceIds":["e2"],"note":"Atomic successor: the effect of silence on a request for a low-emission-zone derogation (art. 3.2.23 § 1, second paragraph)."}]}
```

## lk-9600de5e-bdc0-44ce-a46b-2adea9302523

- inputSha256: `f30ce8f9f3eb5228f17393e295e41ef9e66e9e5b5d1c7bc672190076c6abc86c`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-422b648b7437bca5b4dde184 (context), brussels-air-climate-energy-code-2013/p-807c36568b4babb88056e597 (cited), brussels-air-climate-energy-code-2013/p-0c134078e3ab195d4a2bb406 (cited), brussels-air-climate-energy-code-2013/p-aa20eea70a592a6059ac9fba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9600de5e-bdc0-44ce-a46b-2adea9302523","kind":"deadline","title":"COBRACE arts. 3.2.21 and 3.2.22 §§ 1-2: a low-emission-zone fine is payable within two months counted from the seventh day after the official report and payment request are sent; if it is not paid in time it rises by 20 %, interest runs by operation of law, and the collecting official may enforce it, including by seizing the vehicle","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-807c36568b4babb88056e597","quote":"Wanneer een overtreding van de artikelen 3.2.16 tot en met [2 3.2.26]2, artikel 3.4.1/1 en de uitvoeringsbesluiten ervan wordt vastgesteld door een ambtenaar"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-807c36568b4babb88056e597","quote":"Het proces-verbaal, vergezeld van een verzoek tot betaling binnen een termijn van twee maanden te tellen vanaf de zevende dag die volgt op de verzending, wordt verstuurd aan de overtreder."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-807c36568b4babb88056e597","quote":"Desgevallend, bij een controle op de openbare weg, wordt het proces-verbaal persoonlijk aan de overtreder overhandigd en opgestuurd naar de persoon op wiens naam het voertuig ingeschreven of geregistreerd staat, indien dit een andere persoon is."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0c134078e3ab195d4a2bb406","quote":"wordt deze vermeerderd met 20 % van het bedrag van de niet of buiten de termijn betaalde boete."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0c134078e3ab195d4a2bb406","quote":"Er is van rechtswege interest verschuldigd indien de boete niet binnen de termijn betaald wordt ; deze wordt maandelijks berekend, tegen een tarief dat één twaalfde bedraagt van de wettelijke interest in fiscale zaken, op alle verschuldigde boeten en vermeerderingen. Elke fractie wordt berekend voor één maand. De interest is slechts verschuldigd als deze 2,50 euro bedraagt."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0c134078e3ab195d4a2bb406","quote":"In geval van niet-betaling van de boete, zoals vermeerderd krachtens § 1, binnen de termijnen, kan de statutaire of contractuele ambtenaar die door de Regering belast werd met de invordering, een dwangschrift uitvaardigen en overgaan tot de betekening van een dwangbevel en eventueel overgaan tot het leggen van uitvoerend roerend beslag op het voertuig of tot iedere andere uitvoeringsmaatregel."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0c134078e3ab195d4a2bb406","quote":"eventueel overgaan tot het leggen van uitvoerend roerend beslag op het voertuig of tot iedere andere uitvoeringsmaatregel."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0c134078e3ab195d4a2bb406","quote":"Het beslag wordt opgeheven na de betaling van alle bedragen en hieruit voortvloeiende kosten, opgenomen in het dwangbevel."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-807c36568b4babb88056e597","quote":"(1)<Ingevoegd bij ORD 2017-12-07/03, art. 8, 006; Inwerkingtreding : 01-01-2018>"}],"actor":{"text":"The person fined for a breach of the low-emission-zone rules of arts. 3.2.16 to 3.2.26 and art. 3.4.1/1, for example a company in whose name the vehicle is registered.","evidenceIds":["e1","e2"]},"action":{"text":"Pay the fine within the term stated in the payment request that accompanies the official report.","evidenceIds":["e2"]},"conditions":[{"text":"Trigger: an appointed official finds the breach and draws up an official report, which is sent to the offender with the payment request. At a check on the public road the report is handed to the offender in person and sent to the registered holder of the vehicle if that is someone else.","evidenceIds":["e1","e2","e3"]},{"text":"Late or no payment: the fine is increased by 20 % of the unpaid or late amount; interest is due by operation of law, calculated per month at one twelfth of the statutory interest rate in tax matters, and only if it reaches EUR 2.50.","evidenceIds":["e4","e5"]},{"text":"If the increased fine is still not paid in time, the official in charge of collection may issue a warrant and a writ and may proceed to seizure of the vehicle or any other enforcement measure. A seizure is lifted once all amounts and resulting costs in the writ are paid.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Two months, counted from the seventh day after sending.","evidenceIds":["e2"]},{"text":"Arts. 3.2.21 to 3.2.23 were inserted by the ordinance of 7 December 2017, in force 1 January 2018.","evidenceIds":["e9"]}],"quantities":[{"text":"20 % increase; interest only from EUR 2.50.","evidenceIds":["e4","e5"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), arts. 3.2.21 and 3.2.22 §§ 1-2. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","For a roadside check the text does not say separately from which moment the payment term runs. Arts. 3.2.19 and 3.2.20 (powers of officials, collection at the roadside) and art. 3.2.22 §§ 3-8 are not covered. The amounts of the fines are in art. 3.4.1/1.","An objection does not suspend the payment term, but blocks forced collection until an irrevocable decision; that rule is in the sibling record on objections (lk-209aa1f8-6c41-4eeb-b995-3de354e8ee61).","Split on 23 December 2026 from lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd; this record states only the payment term of a low-emission-zone fine and what follows late payment (arts. 3.2.21 and 3.2.22).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd","evidenceIds":["e2"],"note":"Atomic successor: the payment term of a low-emission-zone fine and what follows late payment (arts. 3.2.21 and 3.2.22)."}]}
```

## lk-96c7aa97-fd92-41a0-bea2-b958ab4000ec

- inputSha256: `5fd65f17b8d5c50237747e5adb58f94537240f682c6bc3cf419821650f558a53`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-f49d2ab5f12ff3e1dbc031d2 (context), brussels-air-climate-energy-code-2013/p-75a9a8b0d5369ea352cf3ece (cited), brussels-air-climate-energy-code-2013/p-8c2964c037eaab92d456ab7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96c7aa97-fd92-41a0-bea2-b958ab4000ec","kind":"financial","title":"COBRACE art. 2.5.3: whoever files an approval application under the ordinance pays a file fee of 50 euro, due on the date of filing","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-75a9a8b0d5369ea352cf3ece","quote":"Elke natuurlijke of rechtspersoon die een erkenningsaanvraag bedoeld in onderhavige ordonnantie indient, moet een dossierrecht betalen"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-75a9a8b0d5369ea352cf3ece","quote":"Het bedrag van het dossierrecht bedoeld in het eerste lid is vastgelegd op [1 50]1 euro voor een erkenningsaanvraag."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-75a9a8b0d5369ea352cf3ece","quote":"Het dossierrecht bedoeld in het eerste lid is verschuldigd op de datum waarop de natuurlijke of rechtspersoon de erkenningsaanvraag indient."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-75a9a8b0d5369ea352cf3ece","quote":"(1)<ORD 2018-07-23/10, art. 22, 007; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"Every natural or legal person who files an approval application under the ordinance.","evidenceIds":["e1"]},"action":{"text":"Pay the file fee.","evidenceIds":["e1","e2"]},"timing":[{"text":"Due on the date on which the application is filed.","evidenceIds":["e3"]},{"text":"The amount was set by the ordinance of 23 July 2018, in force 1 November 2018.","evidenceIds":["e4"]}],"quantities":[{"text":"50 euro per approval application.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.5.3. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Whether the amount is indexed is not stated in the article.","Split on 23 December 2026 from lk-a2c661ce-ce3d-4db1-a43d-12c133e06830; this record states only the file fee for an approval application (art. 2.5.3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a2c661ce-ce3d-4db1-a43d-12c133e06830","evidenceIds":["e1"],"note":"Atomic successor: the file fee for an approval application (art. 2.5.3)."}]}
```

## lk-9a6194a1-56fa-41d3-9268-084844672c1a

- inputSha256: `a14e957dfebf7a6f22b61043ca6251ad906fab1a58890c30258ed1ac5f83c248`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-e0280702f5aae16dae6e8638 (context), brussels-air-climate-energy-code-2013/p-b4aeea2df51ca56fb27ee22f (cited), brussels-air-climate-energy-code-2013/p-904f02300d0dac2ec4af7a4a (context), brussels-air-climate-energy-code-2013/p-f49d2ab5f12ff3e1dbc031d2 (cited), brussels-air-climate-energy-code-2013/p-75a9a8b0d5369ea352cf3ece (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a6194a1-56fa-41d3-9268-084844672c1a","kind":"obligation","title":"COBRACE arts. 2.5.1 § 1 and 2.5.2: the government makes EPB experts, EPB controllers, auditors and the technician responsible for the acceptance of the installations of art. 2.1.1, 39° subject to an approval, which Brussels Environment grants, suspends or withdraws","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"De Regering onderwerpt de volgende personen aan de toekenning van een erkenning :"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"de [5 EPB-deskundige]5 bedoeld in artikel 2.1.1, 15° ;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"2° de [5 EPB-deskundige]5 bedoeld in artikel 2.1.1, 16° ;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"de [4 EPB-controleur]4 bedoeld in artikel 2.1.1, 18° ;"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"de auditor bedoeld in artikel 2.2.20 [1 en artikel 2.5.7]1;"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"de technicus belast met de oplevering van de installaties bedoeld in artikel 2.1.1, 39°."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-f49d2ab5f12ff3e1dbc031d2","quote":"[1 Leefmilieu Brussel]1 verleent, schorst of trekt de erkenning van de in § 1 bedoelde personen in."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-f49d2ab5f12ff3e1dbc031d2","quote":"De Regering bepaalt de verplichtingen van de personen die over een erkenning moeten beschikken."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-f49d2ab5f12ff3e1dbc031d2","quote":"De Regering legt de procedure en voorwaarden vast voor de toekenning, schorsing en intrekking van de erkenning"},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-f49d2ab5f12ff3e1dbc031d2","quote":"De Regering kan een specifieke door [1 Leefmilieu Brussel]1 erkende opleiding opleggen aan de persoon die over een erkenning moet beschikken."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"De Regering kan nog andere professionals onderwerpen aan de toekenning van een erkenning in uitvoering van de artikelen 2.2.17 en 2.2.19."}],"actor":{"text":"EPB experts of art. 2.1.1, 15° and 16°, EPB controllers of art. 2.1.1, 18°, auditors of arts. 2.2.20 and 2.5.7, and the technician responsible for the acceptance of the installations of art. 2.1.1, 39°.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Be subject to an approval granted, suspended or withdrawn by Brussels Environment.","evidenceIds":["e1","e7"]},"conditions":[{"text":"The government sets the duties of approved persons and the procedure and conditions for granting, suspending and withdrawing the approval; it may require specific training recognised by Brussels Environment, and may subject other professionals to approval under arts. 2.2.17 and 2.2.19.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), arts. 2.5.1 § 1 and 2.5.2 §§ 1-2. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The French text (source brussels-air-climate-energy-code-2013-fr) was read alongside: for 1° and 2° it still says 'conseiller PEB' and 'certificateur', and it already prints the future wording on training in the current art. 2.5.2 § 1, with entry into force 'indéterminée'. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints second versions of arts. 2.5.1 and 2.5.2 headed 'TOEKOMSTIG RECHT' (future law, 'Inwerkingtreding : onbepaald'). They differ from the current text quoted here only in art. 2.5.1 § 1, 2° (deleted) and in the training sentence of art. 2.5.2 § 1 (training either approved by Brussels Environment or given by a body the government designates); the future text is not otherwise covered.","The implementing decrees with the approval conditions were not read. § 2 of art. 2.5.1 (impact assessors) is not covered.","Possible Flie function: a worker's qualification record with an approval number and expiry, entered by the office; Flie cannot verify an approval with Brussels Environment.","Split on 23 December 2026 from lk-a2c661ce-ce3d-4db1-a43d-12c133e06830; this record states only the approval of EPB professionals (arts. 2.5.1 § 1 and 2.5.2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a2c661ce-ce3d-4db1-a43d-12c133e06830","evidenceIds":["e1"],"note":"Atomic successor: the approval of EPB professionals (arts. 2.5.1 § 1 and 2.5.2)."}]}
```

## lk-a15692b4-0a89-48be-9f12-bcc8bc70cae2

- inputSha256: `912b08dff204aff73731998fff2cd66d9d62f11c9b12c5b44ec1a85bd6bdcb6d`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (context), brussels-air-climate-energy-code-2013/p-84a1d8c74795ebf43f2e33cb (cited), brussels-air-climate-energy-code-2013/p-643eb5bce24d78685895a834 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a15692b4-0a89-48be-9f12-bcc8bc70cae2","kind":"prohibition","title":"COBRACE art. 2.2.11 § 5: installations or constructions mentioned in the EPB declaration may be changed or replaced only insofar as this has no adverse effect on the calculation of compliance with the EPB requirements in that declaration","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-84a1d8c74795ebf43f2e33cb","quote":"De installaties of constructies vermeld in de EPB-aangifte mogen slechts worden gewijzigd of vervangen in de mate dat die wijzigingen of vervangingen geen nadelige gevolgen hebben voor de berekening van de naleving van de EPB-eisen, zoals vermeld in de EPB-aangifte."}],"actor":{"text":"Whoever changes or replaces an installation or construction mentioned in the EPB declaration; the text names no one.","evidenceIds":["e1"]},"action":{"text":"Change or replace such installations or constructions only insofar as this has no adverse effect on the calculation of compliance with the EPB requirements, as stated in the EPB declaration.","evidenceIds":["e1"]},"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.11 § 5. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Provisional acceptance is a contract-law event; a Flie site record could hold its date and compute the two-month date as a reminder for the client, labelled as the customer's own date.","The article sets no end date for this restriction.","Split on 23 December 2026 from lk-93297964-31d7-488b-b4b3-b784a9acadcf; this record states only later changes to installations and constructions in the declaration (art. 2.2.11 § 5).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-93297964-31d7-488b-b4b3-b784a9acadcf","evidenceIds":["e1"],"note":"Atomic successor: later changes to installations and constructions in the declaration (art. 2.2.11 § 5)."}]}
```

## lk-a9378a2b-fc85-4906-aeaa-0033f462cd77

- inputSha256: `575aa9f4125169d324ec85faec7ff3b94ceec6e0eaa15c09f8ffee539afe310c`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-78a0d187cd956a6a0405c235 (context), brussels-air-climate-energy-code-2013/p-6e36f739df380ac4fccb6c14 (cited), brussels-air-climate-energy-code-2013/p-a4a03928845958190939f3a2 (context), brussels-air-climate-energy-code-2013-fr/p-70b398538e738a7c3f4aad18 (context), brussels-air-climate-energy-code-2013-fr/p-3abaffa16bfc8b25e15ca67c (cited), brussels-air-climate-energy-code-2013-fr/p-b92985bc30ec3fee3a345a49 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9378a2b-fc85-4906-aeaa-0033f462cd77","kind":"obligation","title":"COBRACE art. 2.2.4/3, future law (entry into force not set): every association of co-owners appoints an EPB expert and gives that expert data, documents and access; the expert coordinates the technical data, handles the EPB certificates of the private units and sends Brussels Environment a summary report with at least recommendations for the renovation works needed to meet art. 2.2.3 § 2","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"Onverminderd artikel 2.2.4/2 voldoet elke vereniging van mede-eigenaars aan de volgende verplichtingen:"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"Indien de vereniging van mede-eigenaars geen rechtspersoonlijkheid heeft, rusten deze verplichtingen hoofdelijk op alle mede-eigenaars."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"zij wijst een EPB-deskundige aan om de in paragraaf 2 bedoelde verplichtingen na te komen;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"2° zij verstrekt de EPB-deskundige de gegevens, de documenten en de toegang tot de lokalen die nodig zijn voor de uitvoering van de in paragraaf 2 bedoelde taken van de EPB-deskundige."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"1° hij coördineert de technische gegevens van het mede-eigendom, verzamelt de bewijsstukken en identificeert alle EPB-eenheden van het mede-eigendom en de elementen in gemeenschappelijke delen;"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"2° hij stelt een EPB-certificaat op voor elke EPB-eenheid, die overeenkomt met een particuliere kavel die over een geldig EPB-certificaat beschikt en werkt gegevens over bestaande EPB-certificaten bij;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"op basis van de door hem verzamelde gegevens stelt hij een samenvattend rapport op dat ten minste aanbevelingen bevat over de renovatiewerkzaamheden die moeten worden uitgevoerd om te voldoen aan de EPB-eisen bedoeld in artikel 2.2.3, § 2;"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"4° hij stuurt het samenvattende rapport naar Leefmilieu Brussel."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-3abaffa16bfc8b25e15ca67c","quote":"2° il établit un certificat PEB pour chaque unité PEB correspondant à un lot privatif qui ne dispose pas d'un certificat PEB valide et met à jour les données des certificats PEB existants;"},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"Art. 2.2.4/3 TOEKOMSTIG RECHT."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6e36f739df380ac4fccb6c14","quote":"(1)<Ingevoegd bij ORD 2024-03-07/16, art. 22, 017; Inwerkingtreding : onbepaald >"}],"actor":{"text":"Every association of co-owners; if it has no legal personality, all co-owners jointly and severally. The tasks of § 2 fall on the EPB expert it appoints.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Appoint an EPB expert to fulfil the duties of § 2 and give that expert the data, documents and access to the premises needed for those tasks.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Tasks of the EPB expert (§ 2): coordinate the technical data of the co-ownership, collect the supporting documents and identify all EPB units and common elements (1°); certificates of the private units (2°); a summary report with at least recommendations for the renovation works needed to meet the EPB requirements of art. 2.2.3 § 2 (3°); send that report to Brussels Environment (4°).","evidenceIds":["e5","e6","e7","e8"]},{"text":"Language difference in § 2, 2°: the Dutch text has the expert draw up a certificate for each unit that HAS a valid certificate ('die over een geldig EPB-certificaat beschikt'), the French text for each unit that does NOT have one ('qui ne dispose pas d'un certificat PEB valide'). The French wording fits the purpose, but both texts are authentic; which prevails is not decided here.","evidenceIds":["e6","e9"]}],"timing":[{"text":"Future law: inserted by the ordinance of 7 March 2024 (art. 22), entry into force not set ('onbepaald').","evidenceIds":["e10","e11"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.4/3 (future law only). Later amendments and whether this wording is in force on 23 December 2026 were not verified. The French text (source brussels-air-climate-energy-code-2013-fr) was read alongside; it differs in § 2, 2° (see the condition) and otherwise says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The article itself sets no term for the association. Not a contractor duty; relevant to Flie only as context for renovation demand and the summary report.","Split on 23 December 2026 from lk-99e1de2a-52eb-4afe-8db4-244164adcb27; this record states only the duties of associations of co-owners and their EPB expert (art. 2.2.4/3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-99e1de2a-52eb-4afe-8db4-244164adcb27","evidenceIds":["e3"],"note":"Atomic successor: the duties of associations of co-owners and their EPB expert (art. 2.2.4/3)."}]}
```

## lk-ac1f7adc-23b8-4030-bc88-006026a6590b

- inputSha256: `d36780c5d46317fecd38c54579a0b2265146bddb9107b376e2ca3412a976b6de`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-1dfd44d16140fb54ded6604c (context), brussels-air-climate-energy-code-2013/p-8c0ccfba0629ed69f254b5a4 (cited), brussels-air-climate-energy-code-2013/p-6b351b6cae18f3f71ec40ac3 (context), brussels-air-climate-energy-code-2013/p-66b43cfa6486f437b0e49556 (cited), brussels-air-climate-energy-code-2013/p-cf5f118747aba3091f0a8aa2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac1f7adc-23b8-4030-bc88-006026a6590b","kind":"threshold","title":"COBRACE art. 2.2.3 § 4 (current version): new EPB units meet the 'zero energy' EPB requirements from 31 December 2020 and the zero-emission EPB requirements from 31 December 2029; the government sets the EPB requirements for new, assimilated-to-new, heavily and simply renovated units by reference to the cost-optimal level, expressed for energy performance in kWh/m² per year and revised at least every five years; under § 5 Parliament may suspend these obligations for the duration of a force-majeure impossibility found by the government; art. 2.2.4 allows prior derogations where compliance is not feasible","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.\nDe EPB-eisen op het vlak van energieprestatie worden uitgedrukt in kWh/m2 per jaar."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen \"zero energieverbruik\".\nVanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of één van de elementen ervan."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"De [2 ...]2 EPB-eenheden kunnen vooraf een volledige of gedeeltelijke afwijking van de EPB-eisen bekomen wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"De verzoeken tot afwijking [2 aan de EPB-eisen bedoeld in artikel 2.2.3, § 1,]2 worden ingediend bij de overheid waaraan de kennisgeving van het begin van de werkzaamheden bedoeld in artikel 2.2.8 wordt bezorgd en dit vóór het indienen van de kennisgeving van het begin van de werkzaamheden."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"De afwijkingen worden toegekend door [1 Leefmilieu Brussel]1 of de vergunningverlenende overheid."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die onderhavig Wetboek oplegt."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"Voor de goederen die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst en die het voorwerp uitmaken van renovatie, mag de uitreikende overheid gedeeltelijk of volledig afwijken van de eisen voorzien in artikel 2.2.3 binnen het kader van de toekenning van de vergunning, in het geval dat het volledig naleven van die eisen het behoud van het beschermde erfgoed op het spel zet."}],"actor":{"text":"Declarants of new EPB units in Brussels and their design teams.","evidenceIds":["e3"]},"action":{"text":"New EPB units must meet the zero-energy EPB requirements now and the zero-emission requirements from 31 December 2029.","evidenceIds":["e3"]},"conditions":[{"text":"The detailed requirements are set by the government for each category of works, by reference to the cost-optimal level established on the estimated economic lifetime of the unit or one of its elements.","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"§ 5: where the government finds a case of force majeure (unforeseeable and unavoidable obstacle) making compliance with these EPB requirements impossible, it informs Parliament, which may after evaluation suspend the obligations for the duration of the impossibility.","evidenceIds":["e6"]},{"text":"Art. 2.2.4 §§ 1-3: EPB units may obtain a prior full or partial derogation from the EPB requirements where meeting them in part or in full is not technically, functionally or economically feasible. The request goes to the authority that receives the notice of the start of works, before that notice is filed, and concerns the EPB requirements of art. 2.2.3 § 1. Brussels Environment or the permitting authority grants it. It does not release the applicant from the other duties of the Code.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Art. 2.2.4 § 4: for goods protected under the Brussels planning code (BWRO) or on the safeguard list that are being renovated, the issuing authority may derogate in full or in part from the art. 2.2.3 requirements when granting the permit, if full compliance would endanger the preservation of the protected heritage.","evidenceIds":["e11"]}],"timing":[{"text":"Zero energy from 31 December 2020; zero emission from 31 December 2029.","evidenceIds":["e3"]},{"text":"§§ 3-5 as replaced or inserted by the ordinance of 7 March 2024, in force 1 April 2024.","evidenceIds":["e4"]},{"text":"Requirements revised at least every five years.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.3 §§ 1, 2 and 4 (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Art. 2.2.4 § 2 ties the derogation request to the EPB requirements 'bedoeld in artikel 2.2.3, § 1'. Whether a derogation can also lift the zero-energy and zero-emission targets that § 4 itself sets for new units is not stated and is UNKNOWN. The government's criteria, thresholds and procedure for derogations were not read.","The current version prints § 2 and a replaced § 3 with overlapping text; the copy is ambiguous about which § 2 wording applies today.","What 'zero emission' requires in numbers is defined by the government (art. 2.1.1, 8°/1), not read.","The 'TOEKOMSTIG RECHT' version of this article (same passages) is covered in a separate proposition on renovation targets.","In § 1 the archived copy reads 'Deze vereisten [2 ...]2 het kostenoptimaal niveau': the verb was removed with the 2024 amendment marker, so exactly how the requirements relate to the cost-optimal level cannot be read from this copy.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: added the derogations of art. 2.2.4 as exceptions, with their conditions."]}
```

## lk-b55abbf5-d8cc-4914-a7ad-f2e25290ebe7

- inputSha256: `7e69dd880eb1842bcd2135fdb84df242389fc9c447f1faa6b1c8654fbf45037f`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-c3eeee1ed92ccf89523e8a19 (context), brussels-air-climate-energy-code-2013/p-5fa5fc6e4a25dd0246870a0e (cited), brussels-air-climate-energy-code-2013/p-8370bc61bc79b883f4bbefa9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b55abbf5-d8cc-4914-a7ad-f2e25290ebe7","kind":"deadline","title":"COBRACE art. 2.2.8: at the latest eight days before works begin, the declarant sends the notice of the start of works and the calculation file, in writing, to Brussels Environment for new, assimilated or heavily renovated EPB units, or to the permitting authority for simply renovated units","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5fa5fc6e4a25dd0246870a0e","quote":"Uiterlijk acht dagen voor het begin van de werkzaamheden, verstuurt de aangever [3 schriftelijk]3 de kennisgeving van het begin van de werkzaamheden [3 en het rekenbestand]3 naar [2 Leefmilieu Brussel]2 voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in § 4 bedoelde geval,]1 of naar de vergunningverlenende overheid voor de eenvoudig gerenoveerde EPB-eenheden"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5fa5fc6e4a25dd0246870a0e","quote":"[1 § 4. In het geval waarin, bij afwijking van de vorige paragraaf, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de EPB-adviseur de kennisgeving van het begin van de werkzaamheden voor de eenvoudig gerenoveerde EPB-eenheid op.]1"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5fa5fc6e4a25dd0246870a0e","quote":"Deze kennisgeving van het begin van de werkzaamheden wordt opgesteld door :\n1° de EPB-adviseur voor de nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;\n2° de architect of de EPB-adviseur als hij door de aangever aangewezen wordt, voor de eenvoudig gerenoveerde EPB-eenheden;\n3° de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5fa5fc6e4a25dd0246870a0e","quote":"De kennisgeving van het begin van de werkzaamheden vermeldt de datum van het begin van de werkzaamheden en, desgevallend, de melding dat de berekeningen inzake de naleving van de EPB-eisen werden verricht en beschikbaar zijn."}],"actor":{"text":"The declarant (aangever) of EPB units in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Send the written notice of the start of works and the calculation file to the competent recipient.","evidenceIds":["e1"]},"conditions":[{"text":"Recipient: Brussels Environment for new, assimilated-to-new or heavily renovated units and in the case of § 4 (a simply renovated unit in the same planning permit application as such a unit); the permitting authority for other simply renovated units.","evidenceIds":["e1","e2"]},{"text":"Who draws the notice up: the EPB adviser for new, assimilated or heavily renovated units and in the case of § 4; the architect, or the EPB adviser if the declarant appoints one, for simply renovated units; the declarant for simply renovated units whose permit application needs no architect.","evidenceIds":["e3","e2"]},{"text":"Content: the date on which the works begin and, where applicable, the statement that the calculations on compliance with the EPB requirements were made and are available.","evidenceIds":["e4"]}],"timing":[{"text":"At the latest eight days before the works begin.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.8 §§ 1-4. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The Dutch current text of arts. 2.2.8 and 2.2.10 says 'EPB-adviseur' (adviser); the version Justel heads as future law says 'EPB-deskundige' (expert), with a footnote that gives 1 April 2024. Which term is the one in force could not be settled from this copy; the duty is the same in both.","The government may lay down the form and content of the notice (§ 2); such a decree was not read.","Split on 23 December 2026 from lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e; this record states only the notice of the start of works (art. 2.2.8).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e","evidenceIds":["e1"],"note":"Atomic successor: the notice of the start of works (art. 2.2.8)."}]}
```

## lk-b9c03729-c7fd-4e6a-9b28-fa1ebf0b0845

- inputSha256: `d59660e8b2f72b8305fdb497812cd433c2a61988a414ba85ebd23da5d15b40d0`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-bdb5ca319102f305c092fca8 (context), brussels-air-climate-energy-code-2013/p-6cc1afaef22c59eee8353d41 (cited), brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9c03729-c7fd-4e6a-9b28-fa1ebf0b0845","kind":"obligation","title":"COBRACE art. 2.2.10 § 3: the EPB adviser or the architect assesses and records on site the measures taken to meet the EPB requirements that are needed for the EPB declaration, and calculates whether the units as built meet those requirements","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"De EPB-adviseur of de architect evalueert en neemt op de plaats van de werkzaamheden akte van de maatregelen die getroffen worden om aan de EPB-eisen te voldoen en die nodig zijn voor het opstellen van de EPB-aangifte."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"Hij berekent of de EPB-eisen van de nieuwe [3 , met nieuw gelijkgestelde]3 of gerenoveerde EPB-eenheden, zoals ze gerealiseerd werden, nageleefd worden."}],"actor":{"text":"The EPB adviser or the architect.","evidenceIds":["e1"]},"action":{"text":"Assess and record on site the measures taken to meet the EPB requirements and needed for the EPB declaration; calculate whether the EPB requirements of the new, assimilated or renovated units, as built, are met.","evidenceIds":["e1","e2"]},"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.2.10 § 3. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The Dutch current text of arts. 2.2.8 and 2.2.10 says 'EPB-adviseur' (adviser); the version Justel heads as future law says 'EPB-deskundige' (expert), with a footnote that gives 1 April 2024. Which term is the one in force could not be settled from this copy; the duty is the same in both.","Possible Flie function (REG-4819b631): per site, collect the technical sheets and photos the adviser asks for during the works and let the office note the date the start notice was sent; Flie does not calculate EPB and must not show the site as EPB-compliant.","Split on 23 December 2026 from lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e; this record states only the assessment and recording on site of the measures taken (art. 2.2.10 § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e","evidenceIds":["e1"],"note":"Atomic successor: the assessment and recording on site of the measures taken (art. 2.2.10 § 3)."}]}
```

## lk-d45b5442-49a9-48e7-b926-bc287eb457eb

- inputSha256: `2e2908ee9f42f5ce1350ccf5a02b6f964d99050128c7cd85449b2cc366a6ad2d`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-8c2964c037eaab92d456ab7f (context), brussels-air-climate-energy-code-2013/p-d8932016a17c90f3c42477ac (cited), brussels-air-climate-energy-code-2013/p-008d2d314f2a415b4a60c865 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d45b5442-49a9-48e7-b926-bc287eb457eb","kind":"deadline","title":"COBRACE art. 2.5.5: appeal against a decision granting, refusing, suspending or withdrawing an approval, or against the absence of a decision, lies to the Environment College by registered post within thirty days of receiving the decision; without a decision on appeal in time, the contested decision counts as confirmed","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-d8932016a17c90f3c42477ac","quote":"De Regering organiseert de wijze waarop beroep kan worden ingesteld tegen de beslissingen tot toekenning, weigering, schorsing of intrekking van de erkenning of tegen de afwezigheid van beslissing binnen de voorziene termijn rekening houdend met de volgende elementen :"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-d8932016a17c90f3c42477ac","quote":"1) het beroep is mogelijk bij het Milieucollege;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-d8932016a17c90f3c42477ac","quote":"het beroep dient binnen dertig dagen na ontvangst van de beslissing aan het Milieucollege te worden gericht per ter post aangetekend schrijven;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-d8932016a17c90f3c42477ac","quote":"5) de indiener of zijn raadsman, alsook de overheidsdienst die de beslissing heeft genomen waartegen beroep werd aangetekend, worden op hun verzoek gehoord door het Milieucollege. Wanneer de partijen gehoord worden, wordt de termijn bedoeld in punt 3) verlengd tot vijfenzeventig dagen;"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-d8932016a17c90f3c42477ac","quote":"6) de beslissing van het Milieucollege vervangt de beslissing die bij hem aanhangig is gemaakt."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-d8932016a17c90f3c42477ac","quote":"4) wanneer er binnen deze termijn geen beslissing wordt bekendgemaakt, wordt de aangevochten beslissing, zij het stilzwijgend, als bevestigd beschouwd;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-d8932016a17c90f3c42477ac","quote":"3) de beslissing van het Milieucollege wordt aan de indiener bekendgemaakt binnen zestig dagen na de postdatum van de aangetekende brief waarbij beroep werd ingesteld;"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-d8932016a17c90f3c42477ac","quote":"[1 5)/1 de termijn voor kennisgeving van de beslissing van het Milieucollege wordt verlengd met vijfenveertig dagen wanneer het beroep wordt ingediend via de post in de periode van 15 juni tot 15 augustus;]1"}],"actor":{"text":"The person appealing against a decision on an approval, or against the absence of a decision within the set term.","evidenceIds":["e1"]},"action":{"text":"Address the appeal to the Environment College by registered post.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The appellant or counsel, and the authority that took the decision, are heard at their request.","evidenceIds":["e4"]},{"text":"The decision of the Environment College replaces the contested decision. If no decision is notified in time, the contested decision, even a tacit one, counts as confirmed.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Appeal: within thirty days of receiving the decision.","evidenceIds":["e3"]},{"text":"Decision on appeal: notified within sixty days of the posting date of the registered appeal; seventy-five days when the parties are heard; forty-five days more when the appeal is posted between 15 June and 15 August.","evidenceIds":["e7","e4","e8"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), art. 2.5.5. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The article sets elements the government must take into account when it organises the appeal; the implementing decree was not read. From when the thirty days run when no decision was taken is not stated and is UNKNOWN.","Split on 23 December 2026 from lk-a2c661ce-ce3d-4db1-a43d-12c133e06830; this record states only the appeal against approval decisions (art. 2.5.5).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a2c661ce-ce3d-4db1-a43d-12c133e06830","evidenceIds":["e2"],"note":"Atomic successor: the appeal against approval decisions (art. 2.5.5)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-air-climate-energy-code-2013 p-aa20eea70a592a6059ac9fba (context by lk-81aea9df-539a-4573-9f86-473fe6a61a75, lk-9600de5e-bdc0-44ce-a46b-2adea9302523)

```text
3° op de administratieve boetes ;
4° op de verschuldigde taksen en de opcentiemen of opdeciemen.
Het eventuele saldo wordt terugbetaald aan de persoon aan wie het voertuig toebehoorde.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 9, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-ec80f3dd519626048657ef42 (cited by lk-81aea9df-539a-4573-9f86-473fe6a61a75)

```text
Art. 3.2.23.[1 § 1. De persoon aan wie een administratieve boete opgelegd werd op basis van de artikelen 3.2.16 tot en met [2 3.2.26]2, artikel 3.4.1/1 en de uitvoeringsbesluiten ervan, of desgevallend de persoon die hoofdelijk gehouden is tot betaling, kan een schriftelijke bezwaar indienen tegen het bedrag van de boete bij de door de Regering aangestelde contractuele of statutaire ambtenaar.
De persoon wiens verzoek tot afwijking op basis van artikel 3.2.16, § 2 geweigerd werd, kan een schriftelijk bezwaar indienen tegen deze weigering bij de door de Regering aangestelde contractuele of statutaire ambtenaar. In het geval dat geen antwoord of beslissing verkregen werd binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar, wordt het ontbreken van enige reactie gelijkgesteld aan een stilzwijgende weigering van de afwijking.
§ 2. De bezwaren moeten gemotiveerd zijn en, op straffe van verval, ingediend worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op :
1° het versturen van het betalingsverzoek bedoeld in artikel 3.2.21 ;
2° de vaststelling van de overtreding in geval van een controle op de openbare weg ;
3° de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2.
Er kan met terugwerkende kracht een afwijking vastgesteld worden die werd aangevraagd vóór of tijdens een overgangsperiode, in het geval deze laattijdig aanvaard zou zijn, om de betaling van de boete te doen uitdoven.
§ 3. Aan de personen die de bezwaren ingediend hebben, wordt een ontvangstbewijs afgeleverd, dat de datum van ontvangst van het administratief beroep vermeldt.
§ 4. Indien de persoon die het bezwaar indient of zijn raadsman hierom heeft verzocht, wordt hij gehoord. Daartoe wordt hij uitgenodigd om zich te melden binnen de aangegeven termijn.
§ 5. Zolang er geen beslissing genomen is, kan de persoon die het bezwaar ingediend heeft zijn oorspronkelijke bezwaar aanvullen met nieuwe, schriftelijk opgemaakte grieven, zelfs indien voorgelegd buiten de in § 2 voorziene termijnen.
§ 6. De ambtenaar bedoeld in § 1 doet als administratieve overheid een uitspraak over de grieven geformuleerd door de bezwaarindiener. Als hij de middelen van de bezwaarindiener ongegrond acht, deelt hij hem dit in een gemotiveerde beslissing mee.
§ 7. Het indienen van een administratief bezwaarschrift schorst de betalingstermijn van de boete niet, doch er mag geen enkele maatregel voor gedwongen invordering ten uitvoer gebracht worden vooraleer er een onherroepelijke beslissing is genomen.
§ 8. De beslissing met betrekking tot een bezwaarschrift is onherroepelijk bij ontstentenis van het inleiden van een vordering bij de politierechtbank uiterlijk binnen een termijn van drie maanden vanaf de kennisgeving ervan.
De beslissing wordt definitief en uitvoerbaar na het verstrijken van de gerechtelijke beroepstermijnen en wordt betekend per aangetekende zending per post of elektronisch aangetekende zending.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 10, 006; Inwerkingtreding : 01-01-2018>
(2)<ORD 2024-03-07/16, art. 74, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-3d29ee0bf7de0bbc1e997d09 (context by lk-81aea9df-539a-4573-9f86-473fe6a61a75)

```text
Art. 3.2.24. [1 § 1. De in artikel 3.4.1/1 bedoelde invordering van de boete, de interesten en de vermeerderingen verjaart na vijf jaar, te rekenen vanaf de dag waarop deze vastgelegd werd.
De invordering van de in het kader van de boete te veel ontvangen bedragen, verjaart binnen de vijf jaar, te rekenen vanaf het moment van de betaling van het niet-verschuldigde bedrag.
Indien de gegevens kunnen bijdragen aan het bewijs van een overtreding, zijn de verjaringstermijnen voor de invordering van de administratieve boete, zoals bepaald in dit artikel, van toepassing.
§ 2. Elke rechtsvordering betreffende de vestiging of de invordering van de boete en de vermeerderingen, ingesteld door het Gewest, door de schuldenaar van de boete of door enige andere persoon, schorst de verjaring. De schorsing vangt aan op het ogenblik van de inleidende akte en wordt beëindigd als de gerechtelijke beslissing in kracht van gewijsde is getreden.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 11, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-422b648b7437bca5b4dde184 (context by lk-9600de5e-bdc0-44ce-a46b-2adea9302523)

```text
Art. 3.2.20.[1 § 1. De krachtens artikel 3.2.19, § 1 aangestelde ambtenaren zijn gemachtigd om door alle middelen van recht, getuigenissen en vermoedens inbegrepen, maar met uitzondering van de eed, en door de processen-verbaal die ze opstellen, elke overtreding van de artikelen 3.2.16 tot en met [2 3.2.26]2, artikel 3.4.1/1 en de uitvoeringsbesluiten ervan vast te stellen, evenals elk feit dat de verschuldigdheid van de in te vorderen bedragen vaststelt of bijdraagt tot de vaststelling ervan.
§ 2. Elke inlichting, elk stuk, elk proces-verbaal of elke akte door de ambtenaren bedoeld in § 1 verkregen in de uitoefening van hun functie, hetzij rechtstreeks, hetzij door tussenkomst van één van de administratieve diensten, instellingen van publiekrechtelijke aard, vennootschappen van publiek recht, organisaties die van het Gewest afhangen of administratieve diensten van de Staat, met inbegrip van de parketten en de griffies van alle rechtscolleges, van de Gemeenschappen, de Gewesten, de provincies of gemeenten, kan worden ingeroepen voor het onderzoek naar elk feit dat voormelde verschuldigdheid vaststelt of bijdraagt tot de vaststelling daarvan.
§ 3. De bestuursdiensten van het Brussels Hoofdstedelijk Gewest, evenals de openbare instellingen en organisaties die ervan afhangen, zijn gehouden om, wanneer zij daartoe worden aangezocht door een door de Regering aangeduide ambtenaar, hem alle in hun bezit zijnde inlichtingen te verstrekken, hem zonder verplaatsing, alle akten, stukken, registers en allerhande documenten te verstrekken en om hem alle inlichtingen in te laten winnen of afschriften of uittreksels te laten nemen die hij noodzakelijk acht om de vestiging of de inning te verzekeren van de in § 1 vermelde bedragen.
Onder " openbare instellingen " of " organisaties " dient te worden verstaan : de instellingen, vennootschappen, verenigingen, inrichtingen en diensten van de administratie welke het Brussels Hoofdstedelijk Gewest medebeheert, waaraan het Brussels Hoofdstedelijk Gewest een waarborg verstrekt, op wier werkzaamheden het Brussels Hoofdstedelijk Gewest toezicht uitoefent of waarvan het leidinggevend personeel aangesteld wordt door de Regering van het Brussels Hoofdstedelijk Gewest, op haar voordracht of met haar goedkeuring.
De verplichtingen opgenomen in deze paragraaf gelden ook voor de agglomeratie, de federaties van gemeenten en de gemeenten van het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 7, 006; Inwerkingtreding : 01-01-2018>
(2)<ORD 2024-03-07/16, art. 72, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-807c36568b4babb88056e597 (cited by lk-9600de5e-bdc0-44ce-a46b-2adea9302523)

```text
Art. 3.2.21.[1 Wanneer een overtreding van de artikelen 3.2.16 tot en met [2 3.2.26]2, artikel 3.4.1/1 en de uitvoeringsbesluiten ervan wordt vastgesteld door een ambtenaar aangesteld krachtens artikel 3.2.19, § 1, stelt deze een proces-verbaal op met bewijskracht tot bewijs van het tegendeel.
Dit proces-verbaal vermeldt minstens de overtreding en de verschuldigde bedragen, eventueel samengeteld met deze bedoeld in artikel 3.2.20 waarvan hij kennis zou hebben, alsook de elementen die de identificatie moeten mogelijk maken van de persoon op wiens naam het voertuig ingeschreven of geregistreerd staat en, in voorkomend geval, van de bestuurder van het voertuig bij een controle op de openbare weg.
Het proces-verbaal, vergezeld van een verzoek tot betaling binnen een termijn van twee maanden te tellen vanaf de zevende dag die volgt op de verzending, wordt verstuurd aan de overtreder.
Desgevallend, bij een controle op de openbare weg, wordt het proces-verbaal persoonlijk aan de overtreder overhandigd en opgestuurd naar de persoon op wiens naam het voertuig ingeschreven of geregistreerd staat, indien dit een andere persoon is.
De Regering kan de modaliteiten voor de betaling bepalen.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 8, 006; Inwerkingtreding : 01-01-2018>
(2)<ORD 2024-03-07/16, art. 73, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-0c134078e3ab195d4a2bb406 (cited by lk-9600de5e-bdc0-44ce-a46b-2adea9302523)

```text
Art. 3.2.22. [1 § .1. In het geval dat de boete waarin voorzien in artikel 3.4.1/1 niet betaald wordt binnen de termijn waarin voorzien in artikel 3.2.21, wordt deze vermeerderd met 20 % van het bedrag van de niet of buiten de termijn betaalde boete.
Er is van rechtswege interest verschuldigd indien de boete niet binnen de termijn betaald wordt ; deze wordt maandelijks berekend, tegen een tarief dat één twaalfde bedraagt van de wettelijke interest in fiscale zaken, op alle verschuldigde boeten en vermeerderingen. Elke fractie wordt berekend voor één maand. De interest is slechts verschuldigd als deze 2,50 euro bedraagt.
Bij terugbetaling van de boete, is van rechtswege een interest verschuldigd ; hij wordt maandelijks berekend, tegen een tarief dat één twaalfde bedraagt van de wettelijke interest in fiscale zaken, op het bedrag van de terug te betalen boete. Ieder gedeelte van een maand wordt berekend voor één maand. De interest wordt slechts terugbetaald als deze 2,50 euro bedraagt.
§ 2. In geval van niet-betaling van de boete, zoals vermeerderd krachtens § 1, binnen de termijnen, kan de statutaire of contractuele ambtenaar die door de Regering belast werd met de invordering, een dwangschrift uitvaardigen en overgaan tot de betekening van een dwangbevel en eventueel overgaan tot het leggen van uitvoerend roerend beslag op het voertuig of tot iedere andere uitvoeringsmaatregel. Het uitgevaardigde dwangbevel wordt geviseerd en uitvoerbaar verklaard door de bovengenoemde ambtenaar.
Het dwangschrift en het dwangbevel kunnen naast de bedragen bedoeld in voorgaand lid ook andere onbetaalde schulden bevatten die betrekking hebben op taksen, boetes, opcentiemen, opdeciemen, interesten, kosten en toebehoren die door de fiscale administratie geïnd worden, en dit voor zover deze schulden zeker, vaststaand en opeisbaar zijn.
Het risico en de eventuele kosten die voortvloeien uit het beslag zijn ten laste van de persoon die op grond van artikel 3.2.18. de betaling verschuldigd is. Het beslag wordt opgeheven na de betaling van alle bedragen en hieruit voortvloeiende kosten, opgenomen in het dwangbevel.
Op verzoek van de fiscale administratie kan de politierechtbank de verbeurdverklaring van de nummerplaat van het voertuig uitspreken en bevelen dat deze teruggegeven wordt aan de instantie belast met de inschrijving van voertuigen.
Het dwangbevel wordt betekend via gerechtsdeurwaardersexploot, bij aangetekende zending per post, of elektronisch aangetekende zending.
§ 3. De betekening vermeld in § 2 heeft de effecten vermelde in artikel 15, § 2 van de ordonnantie van 21 december 2012 tot vaststelling van de fiscale procedure in het Brussels Hoofdstedelijk Gewest.
§ 4. De artikelen 16 en 17 van de ordonnantie van 21 december 2012 tot vaststelling van de fiscale procedure in het Brussels Hoofdstedelijk Gewest zijn van toepassing in de gevallen bedoeld in huidig artikel.
De uitvoering van het dwangbevel kan slechts worden onderbroken door een gemotiveerd verzet, ingediend door de persoon die de betaling verschuldigd is. Dit verzet is enkel geldig voor daarin uitdrukkelijk betwiste en gemotiveerde vorderingen.
Dit verzet dient te worden ingeleid bij gemotiveerd verzoekschrift op tegenspraak voor de politierechtbank. Deze vordering dient te worden ingesteld overeenkomstig de artikelen 1034bis tot sexies van het Gerechtelijk Wetboek.
§ 5. Voor de toepassing van §§ 3 en 4, dient de ordonnantie van 21 december 2012 tot instelling van de fiscale procedure in het Brussels Hoofdstedelijk Gewest begrepen te worden als volgt :
1° onder de begrippen " belasting " en " gewestbelasting " : de krachtens artikel 3.4.1/1 verschuldigde bedragen ;
2° onder de bewoordingen " de in artikel 15, § 1, bedoelde kennisgeving ", zoals vermeld in artikel 16, § 1, eerste lid : " de betekening vermeld in § 2 van artikel 3.2.22 ;
3° onder de begrippen " artikel 15 " en " artikel 15, § 1 " vermeld in artikel 17, § 3 : artikel 2.21.
§ 6. Het is aan de door de Regering aangestelde contractuele of statutaire ambtenaren om de moeilijkheden op te lossen die zich zouden kunnen voordoen bij de inning van de boete vóór het inleiden van de vordering. Zij kunnen minnelijke schikkingen treffen met de personen die de betaling verschuldigd zijn, mits deze geen vrijstelling of matiging van de belasting of een vermindering van de boetes bedoeld in § 2, tweede lid inhouden.
§ 7. Onverminderd artikel 1627 van het Gerechtelijk Wetboek, wordt het resultaat van de verkoop van het voertuig in de volgende volgorde verrekend :
1° op de kosten van alle aard, ook al betreffen deze andere verschuldigde boetes of taksen ;
2° op de verwijlinteresten ;
```

### brussels-air-climate-energy-code-2013 p-f49d2ab5f12ff3e1dbc031d2 (cited by lk-96c7aa97-fd92-41a0-bea2-b958ab4000ec, lk-9a6194a1-56fa-41d3-9268-084844672c1a)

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

### brussels-air-climate-energy-code-2013 p-75a9a8b0d5369ea352cf3ece (cited by lk-96c7aa97-fd92-41a0-bea2-b958ab4000ec, lk-9a6194a1-56fa-41d3-9268-084844672c1a)

```text
Art. 2.5.3.Elke natuurlijke of rechtspersoon die een erkenningsaanvraag bedoeld in onderhavige ordonnantie indient, moet een dossierrecht betalen waarvan de opbrengst rechtstreeks en volledig doorgestort wordt aan het Fonds inzake Energiebeleid bedoeld in artikel 2, 16° van de ordonnantie van 12 december 1991 houdende oprichting van begrotingsfondsen.
Het dossierrecht bedoeld in het eerste lid is verschuldigd op de datum waarop de natuurlijke of rechtspersoon de erkenningsaanvraag indient.
Het bedrag van het dossierrecht bedoeld in het eerste lid is vastgelegd op [1 50]1 euro voor een erkenningsaanvraag.
----------
(1)<ORD 2018-07-23/10, art. 22, 007; Inwerkingtreding : 01-11-2018>
```

### brussels-air-climate-energy-code-2013 p-8c2964c037eaab92d456ab7f (context by lk-96c7aa97-fd92-41a0-bea2-b958ab4000ec, lk-d45b5442-49a9-48e7-b926-bc287eb457eb)

```text
Art. 2.5.4. De Regering kan beslissen om de organen inzake kwaliteitscontrole te gelasten de kwaliteit van de activiteiten van de personen die krachtens artikel 2.5.1 aan erkenning onderworpen zijn na te gaan en de modaliteiten voor hun aanwijzing en opdrachten nader te bepalen.
Om de nodige verificaties te verrichten, hebben die organen toegang tot de werf en tot de gebouwen. Wanneer het om bewoonde lokalen gaat, geldt die toegang tussen 8 en 20 uur, middels de schriftelijke en voorafgaande instemming van de eigenaar of de gebruiker van de werf en de gebouwen. Bij weigering, kan het orgaan het bezoek enkel verrichten middels de voorafgaande toestemming van de vrederechter die bevoegd is naargelang de ligging van het pand in kwestie.
```

### brussels-air-climate-energy-code-2013 p-e0280702f5aae16dae6e8638 (context by lk-9a6194a1-56fa-41d3-9268-084844672c1a)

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

### brussels-air-climate-energy-code-2013 p-b4aeea2df51ca56fb27ee22f (cited by lk-9a6194a1-56fa-41d3-9268-084844672c1a)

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

### brussels-air-climate-energy-code-2013 p-904f02300d0dac2ec4af7a4a (context by lk-9a6194a1-56fa-41d3-9268-084844672c1a)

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

### brussels-air-climate-energy-code-2013 p-480c8c445af5c648fba1ccdc (context by lk-a15692b4-0a89-48be-9f12-bcc8bc70cae2, lk-b9c03729-c7fd-4e6a-9b28-fa1ebf0b0845)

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

### brussels-air-climate-energy-code-2013 p-84a1d8c74795ebf43f2e33cb (cited by lk-a15692b4-0a89-48be-9f12-bcc8bc70cae2)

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

### brussels-air-climate-energy-code-2013 p-643eb5bce24d78685895a834 (context by lk-a15692b4-0a89-48be-9f12-bcc8bc70cae2)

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

### brussels-air-climate-energy-code-2013 p-78a0d187cd956a6a0405c235 (context by lk-a9378a2b-fc85-4906-aeaa-0033f462cd77)

```text
Art. 2.2.4/2 TOEKOMSTIG RECHT.
[1 § 1. Ten laatste vijf jaar na de inwerkingtreding van deze bepaling moet elke titularis van een zakelijk recht op een EPB-eenheid over een geldig EPB-certificaat beschikken of, bij gebreke daarvan, dit door een EPB-deskundige laten opstellen.
§ 2. De titularis van een zakelijk recht op de EPB-eenheid of de titularis van een persoonlijk genotsrecht op de EPB-eenheid, verstrekt de benodigde gegevens, documenten en toegang tot de lokalen voor het opmaken van het EPB-certificaat aan de EPB-deskundige, die de benodigde informatie coördineert en ter plaatse vaststelt voor het opmaken van het EPB-certificaat. De EPB-deskundige houdt alle opgestelde documenten in het kader van deze opdracht in digitaal formaat ter beschikking van Leefmilieu Brussel gedurende een periode die gelijk is aan de geldigheidsduur van het EPB-certificaat.
§ 3. De Regering bepaalt de uitvoeringsmodaliteiten van de voorgaande paragrafen, rekening houdend met de bestemming en bepaalt het soort informatie en documenten die moeten worden bezorgd en de te volgen richtlijnen.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 21, 017; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-6e36f739df380ac4fccb6c14 (cited by lk-a9378a2b-fc85-4906-aeaa-0033f462cd77)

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

### brussels-air-climate-energy-code-2013 p-a4a03928845958190939f3a2 (context by lk-a9378a2b-fc85-4906-aeaa-0033f462cd77)

```text
Art. 2.2.4/4. [1 § 1. Wanneer de som van de bruto oppervlakken van de EPB-eenheden die veelvuldig door het publiek worden bezocht in eenzelfde gebouw groter is dan 500 m2 en wanneer deze EPB-eenheden over een geldig EPB-certificaat beschikken, wordt het EPB-certificaat (worden de EPB-certificaten) geafficheerd op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
§ 2. De Regering kan de uitvoeringsmodaliteiten van paragraaf 1 nader bepalen, met inbegrip van de definitie van de woorden "veelvuldig door het publiek bezocht".]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 23, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 3. [1 - Renovatiewerkzaamheden]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 24, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-70b398538e738a7c3f4aad18 (context by lk-a9378a2b-fc85-4906-aeaa-0033f462cd77)

```text
Art. 2.2.4/1. [1 § 1er. Le certificat PEB contient des valeurs de référence sur la base desquelles les intéressés peuvent visualiser la performance énergétique de l'unité PEB et la comparer avec celle d'autres unités PEB de même affectation. Le certificat PEB comprend aussi des recommandations concernant l'amélioration rentable de la performance énergétique et la réduction des émissions opérationnelles de gaz à effet de serre de l'unité PEB, excepté pour les unités PEB qui atteignent les exigences PEB applicables aux unités PEB neuves. La performance énergétique d'une unité PEB est exprimée par un indicateur de consommation énergétique en kWh/m2 par an. Le certificat PEB contient d'autres indicateurs, tels qu'au minimum un indicateur d'énergie renouvelable en pourcentage et un indicateur d'émission de CO2 en kgCO2 /m2 par an.
§ 2. La durée de validité du certificat PEB est au maximum de dix ans.
§ 3. Le Gouvernement précise la forme et le contenu du certificat PEB.
§ 4. Le Gouvernement détermine les circonstances et les conditions dans lesquelles:
1° la fin de la validité du certificat PEB est déclarée par Bruxelles Environnement; et
2° le certificat PEB peut être établi par Bruxelles Environnement.
§ 5. Bruxelles Environnement veille à mettre à disposition du public une grille indicative des prix du certificat PEB, en pouvant faire une distinction suivant l'affectation, l'âge et la taille de l'unité PEB certifiée.]1
----------
(1)<Inséré par ORD 2024-03-07/16, art. 20, 017; En vigueur : 01-04-2024>
Art. 2_2.4/2.DROIT_FUTUR.
[1 § 1er. Au plus tard cinq ans après l'entrée en vigueur de la présente disposition, tout titulaire d'un droit réel sur une unité PEB dispose d'un certificat PEB valide et, à défaut, le fait établir par un expert PEB.
§ 2. Le titulaire d'un droit réel sur l'unité PEB ou le titulaire d'un droit personnel de jouissance sur l'unité PEB fournit les données, les documents et l'accès aux locaux, nécessaires à l'établissement du certificat PEB, à l'expert PEB lequel coordonne et constate sur site les informations nécessaires à l'établissement du certificat PEB. L'expert PEB tient à disposition de Bruxelles Environnement sous format numérique tous les documents établis dans le cadre de cette mission, pendant une durée équivalente à la durée de validité du certificat PEB.
§ 3. Le Gouvernement détermine les modalités d'exécution des paragraphes précédents, en tenant compte de l'affectation et en déterminant notamment le type d'informations et de documents à fournir, ainsi que les lignes directrices à suivre.]1
----------
(1)<Inséré par ORD 2024-03-07/16, art. 21, 017; En vigueur : indéterminée >
Art. 2_2.4/3.DROIT_FUTUR.
[1 § 1er. Sans préjudice de l'article 2.2.4/2, toute association de copropriétaires remplit les obligations suivantes:
1° elle désigne un expert PEB pour remplir les obligations visées au paragraphe 2;
2° elle fournit à l'expert PEB les données, les documents et l'accès aux locaux, nécessaires à l'exécution des obligations de l'expert PEB visées au paragraphe 2.
Dans l'hypothèse où l'association des copropriétaires n'a pas de personnalité juridique, ces obligations incombent solidairement à tous les copropriétaires.
```

### brussels-air-climate-energy-code-2013-fr p-3abaffa16bfc8b25e15ca67c (cited by lk-a9378a2b-fc85-4906-aeaa-0033f462cd77)

```text
§ 2. L'expert PEB remplit les obligations suivantes:
1° il coordonne les données techniques de la copropriété, en rassemblant les documents justificatifs et en identifiant toutes les unités PEB de la copropriété et les éléments en parties communes;
2° il établit un certificat PEB pour chaque unité PEB correspondant à un lot privatif qui ne dispose pas d'un certificat PEB valide et met à jour les données des certificats PEB existants;
3° il établit, sur la base des données qu'il a rassemblées, un rapport de synthèse qui contient au minimum des recommandations sur les travaux de rénovation à effectuer pour atteindre les exigences PEB visées à l'article 2.2.3, § 2;
4° il transmet le rapport de synthèse à Bruxelles Environnement.
§ 3. Le Gouvernement détermine les modalités d'exécution des paragraphes précédents, en tenant compte de l'affectation et en précisant notamment la mission de coordination de l'expert PEB ainsi que le contenu et la forme du rapport de synthèse.]1
----------
(1)<Inséré par ORD 2024-03-07/16, art. 22, 017; En vigueur : indéterminée >
```

### brussels-air-climate-energy-code-2013-fr p-b92985bc30ec3fee3a345a49 (context by lk-a9378a2b-fc85-4906-aeaa-0033f462cd77)

```text
Art. 2.2.4/4. [1 § 1er. Quand la somme des superficies brutes des unités PEB fréquemment visitées par le public dans un même bâtiment dépasse 500 m2 et lorsque ces unités PEB disposent d'un certificat PEB valide, le ou les certificats PEB sont affichés à un emplacement et d'une manière clairement visibles pour le public.
§ 2. Le Gouvernement peut préciser les modalités d'exécution du paragraphe 1er, notamment la définition des termes " fréquemment visitées par le public ".]1
----------
(1)<Inséré par ORD 2024-03-07/16, art. 23, 017; En vigueur : 01-04-2024>
Sous-section 2. [1 - Travaux de rénovation]1
----------
(1)<Inséré par ORD 2024-03-07/16, art. 24, 017; En vigueur : 01-04-2024>
Art. 2_2.4/5.DROIT_FUTUR.
[1 § 1er. Des travaux économiseurs d'énergie sont réalisés afin que l'unité PEB atteigne les exigences PEB visées à l'article 2.2.3, § 2, en se basant sur les indicateurs du certificat PEB valide.
§ 2. Le respect de l'obligation visée au paragraphe 1er incombe:
1° au(x) titulaire(s) d'un droit réel sur l'unité PEB; et
2° à l'association des copropriétaires lorsque le rapport de synthèse visé à l'article 2.2.4/3, § 2, 3° a identifié des éléments en parties communes pouvant influencer la performance énergétique.
Lorsque les exigences PEB visées à l'article 2.2.3, § 2, ne sont pas atteintes, l'association des copropriétaires est présumée avoir manqué à son obligation. Elle peut renverser cette présomption en démontrant qu'elle a fait preuve de diligence et qu'elle n'a commis aucune faute.
Pour les personnes visées à l'alinéa 1er, 1°, si, en application du présent paragraphe, plusieurs personnes sont tenues au respect de cette obligation, leur responsabilité est engagée de manière solidaire.
Dans l'hypothèse où l'association des copropriétaires n'a pas de personnalité juridique, cette obligation incombe solidairement à tous les copropriétaires. ]1
----------
(1)<Inséré par ORD 2024-03-07/16, art. 25, 017; En vigueur : indéterminée >
Sous-section 3. [1 - Procédure en cas de demande de permis d'urbanisme]1
----------
(1)<ORD 2024-03-07/16, art. 26, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-1dfd44d16140fb54ded6604c (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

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

### brussels-air-climate-energy-code-2013 p-8c0ccfba0629ed69f254b5a4 (cited by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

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

### brussels-air-climate-energy-code-2013 p-6b351b6cae18f3f71ec40ac3 (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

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

### brussels-air-climate-energy-code-2013 p-66b43cfa6486f437b0e49556 (cited by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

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

### brussels-air-climate-energy-code-2013 p-cf5f118747aba3091f0a8aa2 (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
(3)<ORD 2024-03-07/16, art. 17,3°, 017; Inwerkingtreding : onbepaald >
Afdeling 3/1. [1 - EPB-verplichtingen]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 18, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 - Opstellen van het EPB-certificaat]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 19, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-c3eeee1ed92ccf89523e8a19 (context by lk-b55abbf5-d8cc-4914-a7ad-f2e25290ebe7)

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

### brussels-air-climate-energy-code-2013 p-5fa5fc6e4a25dd0246870a0e (cited by lk-b55abbf5-d8cc-4914-a7ad-f2e25290ebe7)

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

### brussels-air-climate-energy-code-2013 p-8370bc61bc79b883f4bbefa9 (context by lk-b55abbf5-d8cc-4914-a7ad-f2e25290ebe7)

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

### brussels-air-climate-energy-code-2013 p-bdb5ca319102f305c092fca8 (context by lk-b9c03729-c7fd-4e6a-9b28-fa1ebf0b0845)

```text
Art. 2.2.9.§ 1. Uiterlijk op het tijdstip waarop het EPB-voorstel voor de nieuwe [2 , met nieuw gelijkgestelde of zwaar gerenoveerde]2 EPB-eenheden wordt opgesteld, wijst de aangever een EPB-adviseur aan.
§ 2. De aangever verwittigt [1 Leefmilieu Brussel]1, voor de nieuwe [2 , met nieuw gelijkgestelde" ingevoegd tussen het woord]2 of zwaar gerenoveerde EPB-eenheden, of de vergunningverlenende overheid, voor de eenvoudig gerenoveerde EPB-eenheden [2 ...]2, van elke verandering van aangever, EPB-adviseur of architect wanneer die verandering vóór het indienen van de EPB-aangifte plaatsvindt.
§ 3. De EPB-adviseur heeft vrij toegang tot de werf.
§ 4. De aangever verstrekt de EPB-adviseur elk document en alle nodige informatie voor de follow-up van het project en de opstelling van de EPB-aangifte. Vanaf de aanvang van zijn opdracht wordt de EPB-adviseur schriftelijk ingelicht over alle wijzigingen die aan het project worden aangebracht.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 32, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-6cc1afaef22c59eee8353d41 (cited by lk-b9c03729-c7fd-4e6a-9b28-fa1ebf0b0845)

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

### brussels-air-climate-energy-code-2013 p-d8932016a17c90f3c42477ac (cited by lk-d45b5442-49a9-48e7-b926-bc287eb457eb)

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

### brussels-air-climate-energy-code-2013 p-008d2d314f2a415b4a60c865 (context by lk-d45b5442-49a9-48e7-b926-bc287eb457eb)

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

