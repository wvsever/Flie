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

## lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e

- inputSha256: `6df8bfa3d6fdc42058c6073abf9f8ee857aed9b6c1fef2b216aa1d991fdeb171`
- dependencyDigests: `{}`
- passages: bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (context), bad-weather-wages-royal-decree-1981/p-90bc8687ca550c35b7a6d66a (cited), bad-weather-wages-royal-decree-1981/p-f20c12e46c9d7c8f42ffd19e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e","kind":"obligation","title":"Weather interruption: resumption, availability and reasonable alternative tasks","actor":{"text":"Employer or delegate; worker to whom an instruction is given.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Employer or delegate determines resumption and may require the worker to remain available for reasonable tasks within the employment contract.","evidenceIds":["e3"]},"conditions":[{"text":"Alternative task is reasonably assignable under the contract, in a sheltered place or after provision of suitable protective clothing, as stated in article 3(2).","evidenceIds":["e3"]}],"timing":[{"text":"Employer or delegate determines when work resumes.","evidenceIds":["e3"]}],"limitations":["This is an extraction limitation, not a change to the legal wording.","Research package rq-ca3b14dd28deca3687ea9f5a80444c30; reading of archived consolidated royal decree 16 December 1981, NUMAC 1982000051. Article 1 lists specific normal activities; PC 124 membership alone is not sufficient. Check complete list including continuation, applicable collective agreements, the authentic publication and later amendments.","Archived metadata indicates entry into force on 16 January 1982; articles 1bis and 2 show amendment effective 1 October 1999. Current applicability and effective period for this proposition remain unverified. No executable rule; empty collections do not imply absence.","This is conditional on actual instructions and applicable safety law. It is not a general duty to perform unsafe work. Verify the article 4 payment exception separately.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from bad-weather-wages-royal-decree-1981 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit"},{"id":"e2","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt"},{"id":"e3","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"wat de vaststelling betreft van het ogenblik waarop het werk dient hervat en de verplichting welke de werkman kan worden opgelegd, zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij"}]}
```

## lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd

- inputSha256: `1a72c59b29d4f985e3da2693e10ae3e822703c1de7cd7ad951c5b7890c88c708`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-422b648b7437bca5b4dde184 (context), brussels-air-climate-energy-code-2013/p-807c36568b4babb88056e597 (cited), brussels-air-climate-energy-code-2013/p-0c134078e3ab195d4a2bb406 (cited), brussels-air-climate-energy-code-2013/p-aa20eea70a592a6059ac9fba (context), brussels-air-climate-energy-code-2013/p-ec80f3dd519626048657ef42 (cited), brussels-air-climate-energy-code-2013/p-3d29ee0bf7de0bbc1e997d09 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd","kind":"deadline","title":"COBRACE arts. 3.2.21 to 3.2.23: an LEZ breach found by an appointed official gives rise to an official report, sent to the offender with a request to pay within two months counted from the seventh day after sending (or handed over at a roadside check); an unpaid fine is increased by 20 % plus interest and may be enforced, including by seizure of the vehicle; the person fined or jointly liable may lodge a reasoned written objection within 30 days from the seventh day after the payment request, the roadside finding or the refusal of a derogation, and a derogation request unanswered within 62 days counts as refused; objection does not suspend the payment term but blocks forced collection until a final decision","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-807c36568b4babb88056e597","quote":"Het proces-verbaal, vergezeld van een verzoek tot betaling binnen een termijn van twee maanden te tellen vanaf de zevende dag die volgt op de verzending, wordt verstuurd aan de overtreder."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0c134078e3ab195d4a2bb406","quote":"wordt deze vermeerderd met 20 % van het bedrag van de niet of buiten de termijn betaalde boete."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0c134078e3ab195d4a2bb406","quote":"eventueel overgaan tot het leggen van uitvoerend roerend beslag op het voertuig of tot iedere andere uitvoeringsmaatregel."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"De bezwaren moeten gemotiveerd zijn en, op straffe van verval, ingediend worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op :"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"In het geval dat geen antwoord of beslissing verkregen werd binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar, wordt het ontbreken van enige reactie gelijkgesteld aan een stilzwijgende weigering van de afwijking."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"Het indienen van een administratief bezwaarschrift schorst de betalingstermijn van de boete niet, doch er mag geen enkele maatregel voor gedwongen invordering ten uitvoer gebracht worden vooraleer er een onherroepelijke beslissing is genomen."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-ec80f3dd519626048657ef42","quote":"De persoon aan wie een administratieve boete opgelegd werd op basis van de artikelen 3.2.16 tot en met [2 3.2.26]2, artikel 3.4.1/1 en de uitvoeringsbesluiten ervan, of desgevallend de persoon die hoofdelijk gehouden is tot betaling, kan een schriftelijke bezwaar indienen tegen het bedrag van de boete"}],"actor":{"text":"The person fined for an LEZ breach or jointly liable, e.g. a company owning the vehicle.","evidenceIds":["e1","e8"]},"action":{"text":"Pay within two months or lodge a reasoned written objection within 30 days.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Late payment adds 20 % and interest; enforcement may include seizure of the vehicle.","evidenceIds":["e2","e3"]},{"text":"An objection does not suspend the payment term but blocks forced collection until a final decision.","evidenceIds":["e6"]}],"timing":[{"text":"Payment: two months from the seventh day after sending; objection: 30 days from the seventh day after the request, roadside finding or derogation refusal; derogation silence: 62 days.","evidenceIds":["e1","e4","e5","e7"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 3.2.21, 3.2.22 §§ 1-2 and 3.2.23 §§ 1-2 and 7. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Arts. 3.2.19 and 3.2.20 (official powers, roadside collection) were read but not turned into propositions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-2c6ed5b4-f27d-4102-8512-fc59d313b443

- inputSha256: `6354ffdf6c464344093b642a2db84f86c1c0cfbf3d0f1a6ce8bfabb7a5dd45c8`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-8ebe76771f44c018cc6fdc8b (context), brussels-air-climate-energy-code-2013/p-e68e9180300eee005e8492eb (cited), brussels-air-climate-energy-code-2013/p-a3fdfda5975c777093816190 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2c6ed5b4-f27d-4102-8512-fc59d313b443","kind":"obligation","title":"COBRACE art. 2.4.2 § 3: where the person for whose account the works are carried out is a public administration, new EPB units have met the 'zero energy' EPB requirements since 1 January 2019; from 31 December 2026 new EPB units belonging to, used by or intended for public authorities must meet the zero-emission EPB requirements and be equipped with appropriate solar energy production systems","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e68e9180300eee005e8492eb","quote":"Wanneer de persoon voor wiens rekening de werken worden uitgevoerd een openbaar bestuur is, beantwoorden de nieuwe EPB-eenheden vanaf 1 januari 2019 aan de EPB-eisen van \" zero energieverbruik \"."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e68e9180300eee005e8492eb","quote":"Vanaf 31 december 2026 moeten nieuwe EPB-eenheden die toebehoren aan de overheden, of worden gebruikt door één of meerdere overheden of daarvoor zijn bestemd, voldoen aan de EPB-eisen zero-emissie en met passende productiesystemen van zonne-energie zijn uitgerust.]1"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e68e9180300eee005e8492eb","quote":"(1)<ORD 2024-03-07/16, art. 48, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"Public clients commissioning new buildings in Brussels and the design-and-build teams executing them.","evidenceIds":["e1","e2"]},"action":{"text":"New EPB units must meet zero-energy requirements and, from 31 December 2026, zero-emission requirements with solar production.","evidenceIds":["e1","e2"]},"timing":[{"text":"Zero energy since 1 January 2019; zero emission plus solar from 31 December 2026 (paragraph inserted by the ordinance of 7 March 2024, in force 1 April 2024).","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.4.2 § 3. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The 31 December 2026 date is 22 days after the 2026-12-09 research date; whether it applies by permit application date or completion date is not stated in the passage.","Relevant to public tenders; Flie stores no EPB values and must not mark a project as compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75

- inputSha256: `b45a6b7b7a89e5727fe6d0330dc78cb915185ef7b706bbe8b64559e797564501`
- dependencyDigests: `{}`
- passages: bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (cited), bad-weather-wages-royal-decree-1981/p-90bc8687ca550c35b7a6d66a (context), bad-weather-wages-royal-decree-1981/p-f20c12e46c9d7c8f42ffd19e (cited), bad-weather-wages-royal-decree-1981/p-8f2e3f52dbab2158457bad7f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75","kind":"financial","title":"Guaranteed wages when construction work already started is interrupted by bad weather","actor":{"text":"Worker in an enterprise within the decree's activity-specific construction joint committee scope.","evidenceIds":["e1","e2"]},"action":{"text":"Entitled to the normal daily wage that would have been earned had the daily task been completed, subject to the payment mechanism and exceptions in articles 2 and 4.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Fit for work when travelling to work; able to commence the normal task on arrival; ongoing work then cannot continue due to bad weather.","evidenceIds":["e2"]}],"exceptions":[{"text":"Strike excluded; article 2 provides conditional half payment by the employer and article 4 provides a specific release from that payment.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Interruption occurs after the worker starts the task.","evidenceIds":["e2"]}],"limitations":["This is an extraction limitation, not a change to the legal wording.","Research package rq-ca3b14dd28deca3687ea9f5a80444c30; reading of archived consolidated royal decree 16 December 1981, NUMAC 1982000051. Article 1 lists specific normal activities; PC 124 membership alone is not sufficient. Check complete list including continuation, applicable collective agreements, the authentic publication and later amendments.","Archived metadata indicates entry into force on 16 January 1982; articles 1bis and 2 show amendment effective 1 October 1999. Current applicability and effective period for this proposition remain unverified. No executable rule; empty collections do not imply absence.","Do not equate this situation with work that cannot start at all, or with temporary unemployment entitlement; verify article 27 of the Employment Contracts Act and RVA E29.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from bad-weather-wages-royal-decree-1981 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit"},{"id":"e2","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e3","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."},{"id":"e4","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"}]}
```

## lk-3be68494-db6f-409b-9a07-a5350f23ec74

- inputSha256: `24bf16a5e4e273dc72fad8d01eb41dd62bce48d07aec5d130c4832b23bd04806`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-5bce9dee6506e5425770c6ca (context), brussels-air-climate-energy-code-2013/p-483b83aea2c3bb683c206722 (cited), brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (context), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (cited), brussels-air-climate-energy-code-2013/p-0a18e3c4040fc7d363f5d4ae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3be68494-db6f-409b-9a07-a5350f23ec74","kind":"definition","title":"COBRACE art. 2.1.1, 3° to 5° (current version): an EPB unit is 'new' when it is the subject of building works requiring an urban planning permit; 'assimilated to new' when works at least partly subject to a permit cover at least 75% of its heat-loss surface (construction and/or demolition-reconstruction) and include works on the technical installations; 'heavily renovated' when such works affect the energy performance of at least 50% of its heat-loss surface and include works on the technical installations; 'simply renovated' when permit works affect the energy performance of its heat-loss surface without meeting the heavy-renovation criteria","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"\" Nieuw \" : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"\"Met nieuw gelijkgesteld\": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie beïnvloeden"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.\nDeze criteria kunnen nader bepaald worden door de Regering;]7"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie beïnvloeden"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie beïnvloeden"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-483b83aea2c3bb683c206722","quote":"b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9ee1ef4f2da877d54fb5c987","quote":"\" Warmteverliesoppervlakte \" : de som van alle wanden die het beschermd volume scheiden van het buitenklimaat, van de grond en van een aanpalende ruimte die niet tot het beschermd volume behoort"}],"actor":{"text":"Declarant, architect, EPB adviser and contractor qualifying works on an EPB unit in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Classify each EPB unit under permit as new, assimilated to new, heavily renovated or simply renovated, which decides the EPB requirements and procedure.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"Assimilated to new: works on at least 75% of the heat-loss surface plus works on the technical installations.","evidenceIds":["e2","e3","e4"]},{"text":"Heavily renovated: works affecting energy performance on at least 50% of the heat-loss surface plus works on the technical installations.","evidenceIds":["e5"]},{"text":"Simply renovated: works on the heat-loss surface affecting energy performance that do not meet the heavy-renovation criteria.","evidenceIds":["e6","e7"]},{"text":"Heat-loss surface: all walls separating the protected volume from outside air, the ground and adjacent spaces outside the protected volume.","evidenceIds":["e8"]}],"timing":[{"text":"Point 3°/1 (assimilated to new) was inserted by the ordinance of 7 March 2024 (marker 7, in force 1 April 2024 according to the footnotes in the neighbouring passage).","evidenceIds":["e2"]}],"quantities":[{"text":"75% and 50% of the heat-loss surface.","evidenceIds":["e3","e5"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 3°, 3°/1, 4°, 5° and 27° (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The government may specify the criteria further; the implementing decrees were not read.","Passages p-d0c231e97ab1819000d6f76a and p-0b8eb5a8282093dd262f3c14 repeat the same points in the 'TOEKOMSTIG RECHT' version of art. 2.1.1 with the same wording; they are not cited separately.","Flie could let the office record the qualification the EPB adviser gave a unit; Flie must not compute it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-3e52295f-bad5-4b35-a642-dae67f0ab972

- inputSha256: `ed1ab71829fe2684751f6b574c866f39f928009848c5319d14cb791e3bdd55bc`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-d0985d6a6d45769ab225a70a (context), brussels-air-climate-energy-code-2013/p-26e2a4273e7da018681731d0 (cited), brussels-air-climate-energy-code-2013/p-1dfd44d16140fb54ded6604c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3e52295f-bad5-4b35-a642-dae67f0ab972","kind":"exception","title":"COBRACE art. 2.2.1: the energy performance chapter applies to all EPB units of a building in which energy is used to condition the indoor climate, except existing places of worship, EPB units for agricultural, industrial or artisanal activities or storage with a low energy demand as defined by the government, stand-alone buildings with a gross floor area below 50 m² unless they contain a dwelling unit, temporary constructions permitted for two years or less, and residential buildings used or meant to be used less than four months a year outside winter","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"Onderhavig hoofdstuk is van toepassing op alle EPB-eenheden van een gebouw waarin energie wordt gebruikt om het binnenklimaat te regelen, met uitzondering van :"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"1° de [3 bestaande]3 lokalen gebruikt als erkende plaatsen voor erediensten en zedenleer;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"EPB-eenheden bestemd voor landbouw-, industriële of artisanale activiteiten of bestemd voor opslag, bewaring]2, wanneer deze [2 EPB-eenheden een lage energiebehoefte]2 hebben, zoals gedefinieerd door de Regering;]1"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"de alleenstaande gebouwen met een [3 bruto]3 oppervlakte van minder dan 50 m2 tenzij ze een EPB-eenheid bevatten die als wooneenheid wordt bestemd;"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"de voorlopige constructies vergund voor een gebruiksduur van twee jaar of minder;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-26e2a4273e7da018681731d0","quote":"de residentiële gebouwen die worden gebruikt of bestemd zijn om voor minder dan vier maanden per jaar buiten de winterperiode te worden gebruikt."}],"actor":{"text":"EPB units of Brussels buildings in which energy is used to condition the indoor climate.","evidenceIds":["e1"]},"action":{"text":"Fall under the EPB chapter of the Code unless one of the listed exclusions applies.","evidenceIds":["e1"]},"exceptions":[{"text":"Existing places of recognised worship and secular moral assistance.","evidenceIds":["e2"]},{"text":"Agricultural, industrial, artisanal or storage EPB units with a low energy demand as defined by the government.","evidenceIds":["e3"]},{"text":"Stand-alone buildings below 50 m² gross unless they contain a dwelling unit.","evidenceIds":["e5"]},{"text":"Temporary constructions permitted for two years or less.","evidenceIds":["e6"]},{"text":"Residential buildings used less than four months a year outside the winter period.","evidenceIds":["e7"]}],"quantities":[{"text":"50 m² gross area; two years; four months.","evidenceIds":["e5","e6","e7"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.1. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","'Low energy demand' is defined by government decree, not read. Site huts and temporary site offices may fall under the temporary-construction exclusion only if permitted for two years or less; that was not checked against the permit rules.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-5816b11a-212f-4dc1-9fce-b03d1ef44059

- inputSha256: `c11c3f0a6f71e37afd4b7a1dae180488ba45ca7f8847e026ac61025d9ed74fd6`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-3f280159fd7fe29e7918fafd (context), brussels-air-climate-energy-code-2013/p-6cd7c4fe494b046fb665204e (cited), brussels-air-climate-energy-code-2013/p-7777280b50433a5dd41eb87e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5816b11a-212f-4dc1-9fce-b03d1ef44059","kind":"obligation","title":"COBRACE art. 3.2.16 §§ 1-3 and 5: the government sets permanent low-emission zones in the Brussels-Capital Region, restricting access by pollutant emissions of the motor vehicle; it may define derogations by the vehicle's nature, type, use, socio-economic criteria and time-limited exceptional situations; certain vehicle types must register to enter; every vehicle not registered in the Belgian vehicle register must register beforehand to access the zone; and the government may introduce paid temporary access","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De Regering bepaalt één of meerdere lage-emissiezones op het grondgebied van het Brussels Hoofdstedelijk Gewest die permanent van toepassing is (zijn) om de luchtkwaliteit te verbeteren."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De Regering kan voorts afwijkingen definiëren op de beperking van het toegangsrecht tot de lage-emissiezone(s) in functie van de aard, het type, het gebruik van het betreffende motorvoertuig, socio-economische criteria, evenals in geval van uitzonderlijke situaties welke beperkt zijn in de tijd."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"Elk voertuig dat niet is geregistreerd in het repertorium van de voertuigen zoals vermeld in de artikelen 6 tot en met 9 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen, moet voorafgaandelijk geregistreerd worden om toegang te verkrijgen tot de lage-emissiezone(s)."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De Regering kan een systeem van tijdelijke toegang tot de lage-emissiezone(s) tegen betaling invoeren."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"dienen bepaalde door de Regering te bepalen types van voertuigen geregistreerd te worden om toegang te krijgen tot de LEZ."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De beperking van het toegangsrecht van voertuigen tot de lage-emissiezone(s) wordt verbonden aan de emissies van luchtverontreinigende stoffen van het gemotoriseerde voertuig, zoals [2 , onder voorbehoud van de toepassing van paragraaf 6,]2 bepaald door de Regering."}],"actor":{"text":"Drivers and owners of motor vehicles entering the Brussels LEZ, notably vehicles not in the Belgian register (foreign-registered vans of posted or foreign subcontractors).","evidenceIds":["e3"]},"action":{"text":"Register beforehand where required; access is restricted by emissions as set by the government.","evidenceIds":["e1","e6","e3","e5"]},"exceptions":[{"text":"Derogations defined by the government; paid temporary access if introduced.","evidenceIds":["e2","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 3.2.16 §§ 1-3 and 5. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Concrete criteria, derogations and the day pass are in the government decree of 25 January 2018 as amended, not read here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194

- inputSha256: `25d1d51a3429b270620aecf73d8a4e466db8dc48d4f96e62ca2cf19e890f2746`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-3f280159fd7fe29e7918fafd (context), brussels-air-climate-energy-code-2013/p-6cd7c4fe494b046fb665204e (cited), brussels-air-climate-energy-code-2013/p-7777280b50433a5dd41eb87e (context), constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context), constitutional-court-2025-174/p-65a3e5b300cb4a38a3d961ec (context), constitutional-court-2025-174/p-dd1f8558cdecd411b99ba9a9 (cited), constitutional-court-2025-174/p-395aca3b886c5ccf844cb3b5 (cited), constitutional-court-2025-174/p-ee1cc3c310caaa96f0602bce (cited), constitutional-court-2025-174/p-2352f17391c74f369ea3e84b (context), constitutional-court-2025-174/p-b06b278a6ec3e1c84b592d2f (context), constitutional-court-2025-174/p-9b5076e86c4bd51c7f930729 (cited), constitutional-court-special-act-1989-01-06/p-8c2195896ca316d073d7f76a (context), constitutional-court-special-act-1989-01-06/p-c3615120f92e2778333bf984 (cited), constitutional-court-special-act-1989-01-06/p-5e8ce41780f34ff015886051 (cited), constitutional-court-special-act-1989-01-06/p-ba12bfa95c182f776ff21336 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194","kind":"exception","title":"COBRACE art. 3.2.16, § 6 in the wording of the ordinance of 21 March 2025 (Justel consolidation updated to 28 March 2025), annulled by Constitutional Court ruling 174/2025 of 11 December 2025 without any effect maintained: the annulled wording admitted to the Brussels low-emission zone until 31 December 2026, besides vehicles already admitted after 1 January 2025 under the 2018 LEZ decree, M1, M2, M3 and N1 (classes I-III) vehicles with a diesel engine meeting at least Euro 5/5a/5b or a petrol or natural gas engine meeting at least Euro 2, and all N2, N3 and L1-L7 vehicles; historical wording, not an access right","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"zijn toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026:"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"indien ze een dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7.]2"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na 1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"(2)<ORD 2024-10-17/01, art. 2, 019; Inwerkingtreding : 01-01-2025>"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III"},{"id":"e7","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025\n« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,\nKlimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone\ntot 31 december 2026 »."},{"id":"e8","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"Grondwettelijk Hof, op 11 december 2025."},{"id":"e9","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"Wetboek van Lucht, Klimaat en Energiebeheersing wordt paragraaf 6, ingevoegd bij de\nordonnantie van 17 oktober 2024, vervangen als volgt :"},{"id":"e10","sourceId":"constitutional-court-2025-174","passageId":"p-395aca3b886c5ccf844cb3b5","quote":"2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7. ’."},{"id":"e11","sourceId":"constitutional-court-2025-174","passageId":"p-ee1cc3c310caaa96f0602bce","quote":"Art. 3. Deze ordonnantie heeft uitwerking met ingang van 1 januari 2025 »."},{"id":"e12","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"B.1.5. Met toepassing van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing\nzijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van\n30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025."},{"id":"e13","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"dat er geen enkele wijziging werd\ndoorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-\nemissiezone."},{"id":"e14","sourceId":"constitutional-court-2025-174","passageId":"p-9b5076e86c4bd51c7f930729","quote":"L4, L5, L6 en L7 die beantwoorden aan de normen bedoeld in [artikel] 5, § 1, 3°, derde kolom\nvan het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die\nbeantwoorden aan hogere normen, zijn toegelaten tot de lage-emissiezone tot en met\n31 december 2026."},{"id":"e15","sourceId":"constitutional-court-special-act-1989-01-06","passageId":"p-c3615120f92e2778333bf984","quote":"Zo het Hof dit nodig oordeelt, wijst het, bij wege van algemene beschikking, die gevolgen van de vernietigde bepalingen aan welke als gehandhaafd moeten worden beschouwd of voorlopig gehandhaafd worden voor de termijn die het vaststelt."},{"id":"e16","sourceId":"constitutional-court-special-act-1989-01-06","passageId":"p-5e8ce41780f34ff015886051","quote":"De door het [1 Grondwettelijk Hof]1 gewezen vernietigingsarresten hebben een absoluut gezag van gewijsde vanaf hun bekendmaking in het Belgisch Staatsblad."},{"id":"e17","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"(3)<ORD 2025-03-21/05, art. 2, 018; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"Drivers and fleet owners of vans, lorries and cars entering the Brussels LEZ, including construction companies' fleets.","evidenceIds":["e6","e3"]},"action":{"text":"Under the annulled wording only: could enter the LEZ until 31 December 2026 with the listed vehicles in addition to those admitted under the 2018 decree. The Constitutional Court annulled the ordinance that gave § 6 this wording, so the wording grants no access.","evidenceIds":["e1","e4","e7"]},"conditions":[{"text":"Annulled wording: M1-M3 and N1: diesel at least Euro 5/5a/5b, petrol or natural gas at least Euro 2; all N2, N3 and L1-L7.","evidenceIds":["e2","e3","e6"]},{"text":"The quoted § 6 is the wording that art. 2 of the ordinance of 21 March 2025 substituted for the § 6 inserted by the ordinance of 17 October 2024; the ruling reproduces it word for word. Constitutional Court ruling 174/2025 of 11 December 2025 annuls that ordinance in its operative part and indicates no effect of it to be maintained, which art. 8, third paragraph, of the special act of 6 January 1989 would have allowed it to do.","evidenceIds":["e9","e10","e7","e8","e15"]},{"text":"The Court holds that the access restrictions of the timetable introduced by the decree of 30 June 2022 entered into force on 1 January 2025, and reads the § 6 inserted by the ordinance of 17 October 2024 (vehicles meeting the standards of the third column of art. 5, § 1, 3° of the decree of 25 January 2018, or higher standards, admitted until 31 December 2026) as making no change for the vehicles admitted and banned from 2025.","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"Annulled wording: until and including 31 December 2026. Justel marks § 6 with the markers of the ordinance of 17 October 2024 (footnote 2) and also lists art. 2 of the ordinance of 21 March 2025 with entry into force 1 January 2025 (footnote 3); art. 3 of the annulled ordinance gave it effect from 1 January 2025.","evidenceIds":["e1","e5","e17","e11"]},{"text":"Annulment by the judgment of 11 December 2025; an annulment judgment has absolute authority of res judicata from its publication in the Belgian Official Gazette (art. 9, § 1 of the special act of 6 January 1989).","evidenceIds":["e8","e16"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 3.2.16 § 6. The copy predates ruling 174/2025 and still prints the annulled wording; no later consolidation is archived. What § 6 reads after the annulment (the ruling does not say whether the 17 October 2024 wording it quotes in B.1.4 applies again) and any Brussels act after 11 December 2025 were not verified. The Gazette publication date of the ruling is not archived. The French text, equally authentic, was not compared.","Ended version: Constitutional Court ruling 174/2025 of 11 December 2025 annulled the ordinance of 21 March 2025 that gave § 6 the quoted wording, without maintaining any of its effects. Successor proposition: lk-33a546b7-bec6-41cf-934f-40b783a71a78 (the annulment). For the rules that apply instead see lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26 and lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d (criteria from 1 January 2025 in the decree of 25 January 2018) and lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b (transition period of art. 20 of that decree). This proposition is kept as history and must not be used to admit any vehicle.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","This proposition does not state what applies from 1 January 2027 or the date from which fines were imposed for the vehicles concerned; see the propositions named above.","Possible Flie function (E3 vehicles): show for each company vehicle its Euro standard and fuel as entered by the office, with a note that LEZ access depends on the current decree; Flie must not state that a vehicle is allowed and must not rely on this annulled paragraph.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d

- inputSha256: `238321d8756ecf5699cce9ec7be9825f25d861befcd8c484ebeb6d23d2ffd111`
- dependencyDigests: `{}`
- passages: bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (context), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (cited), bad-weather-wages-royal-decree-1981/p-90bc8687ca550c35b7a6d66a (context), bad-weather-wages-royal-decree-1981/p-f20c12e46c9d7c8f42ffd19e (cited), bad-weather-wages-royal-decree-1981/p-8f2e3f52dbab2158457bad7f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d","kind":"financial","title":"Conditional employer half-payment for unworked bad-weather hours","actor":{"text":"Employer of a worker covered by article 1.","evidenceIds":["e1","e2"]},"action":{"text":"May pay half the normal wage for unworked hours only where the construction workers' subsistence security fund pays the complement.","evidenceIds":["e2"]},"conditions":[{"text":"Worker fit on presenting for work; cannot continue work already in progress due to bad weather; fund pays complement.","evidenceIds":["e2"]}],"exceptions":[{"text":"Article 4 releases the employer from the article 2 payment if the worker disregards the specified instructions that day: stopping, resumption, availability or article 3(2) tasks.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Applies to hours not worked following interruption.","evidenceIds":["e2"]}],"quantities":[{"text":"One half (50%) of normal wage for unworked hours, not half of the entire day's wage.","evidenceIds":["e2"]}],"limitations":["This is an extraction limitation, not a change to the legal wording.","Research package rq-ca3b14dd28deca3687ea9f5a80444c30; reading of archived consolidated royal decree 16 December 1981, NUMAC 1982000051. Article 1 lists specific normal activities; PC 124 membership alone is not sufficient. Check complete list including continuation, applicable collective agreements, the authentic publication and later amendments.","Archived metadata indicates entry into force on 16 January 1982; articles 1bis and 2 show amendment effective 1 October 1999. Current applicability and effective period for this proposition remain unverified. No executable rule; empty collections do not imply absence.","Verify fund coverage, relevant employer categories, weather-stamp arrangements, actual payroll method, and relationship to guaranteed wage and unemployment. Never reduce wages on the basis of weather data alone. Official corroboration: https://www.socialsecurity.be/employer/instructions/drs/fr/latest/instructions/onemrva/scenario_06/what.html and https://www.rva.be/werkgevers/tijdelijke-werkloosheid/tijdelijke-werkloosheid---bouwsector---slecht-weer.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from bad-weather-wages-royal-decree-1981 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit"},{"id":"e2","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."},{"id":"e3","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"},{"id":"e4","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"1° de stopzetting van het werk;\n2° de hervatting van het werk;\n3° het ter beschikking blijven van de werkgever;\n4° de vervulling van de in artikel 3, tweede lid, bedoelde taken."}]}
```

## lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd

- inputSha256: `76e69aebe5e3e1108dfef5e2c34c4865b9dd76e7c88f8fae76a6dc53c2573864`
- dependencyDigests: `{}`
- passages: bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (cited), bad-weather-wages-royal-decree-1981/p-90bc8687ca550c35b7a6d66a (cited), bad-weather-wages-royal-decree-1981/p-f20c12e46c9d7c8f42ffd19e (cited), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-8f2e3f52dbab2158457bad7f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd","kind":"obligation","title":"Bad-weather wage in construction (royal decree of 16 December 1981, art. 3): the employer or its delegate decides whether bad weather requires the work to stop, the decision that gives rise to the bad-weather wage payment, with full discretion over when work resumes and over requiring the worker to stay available for reasonable tasks under shelter or with suitable protective clothing","actor":{"text":"The employer or its delegate, in an undertaking whose employers and manual workers fall under the decree (art. 1: undertakings under the Joint Committee for construction with one of the listed normal activities).","evidenceIds":["e1","e2"]},"action":{"text":"Decides whether bad weather entails suspension of the work; that decision is what gives rise to the bad-weather wage payment of the decree (art. 3, first paragraph). With full discretion, it also decides when the work must resume and may require the worker to remain at its disposal to perform any task that can reasonably be imposed under the employment contract, either in a sheltered place or after being given suitable protective clothing (art. 3, second paragraph).","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The payment concerned is the bad-weather wage: under art. 1bis, the full wage the worker would have earned for a normal working day, for a worker who was fit for work when leaving for work, found on presenting at the site that he could start his normal task, but cannot continue the work in progress because of bad weather (except in case of strike); under art. 2, the employer may instead pay half the normal wage for the hours not worked if the Subsistence Security Fund for construction workers (Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf) pays the complement. Arts. 1bis and 2 derogate from art. 27, first paragraph, of the Act of 3 July 1978.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"The employer is released from the art. 2 payment if, during the day concerned, the worker fails to follow the instructions given to him on stopping the work, resuming the work, remaining at the employer's disposal or performing the tasks of art. 3, second paragraph (art. 4).","evidenceIds":["e8"]}],"timing":[{"text":"Arts. 1bis and 2 in their current wording were inserted or replaced by the royal decree of 3 May 1999 with effect from 1 October 1999; art. 3 carries no amendment marker in the archived consolidated text.","evidenceIds":["e9","e10"]}],"limitations":["This is an extraction limitation, not a change to the legal wording.","Research package rq-ca3b14dd28deca3687ea9f5a80444c30; reading of archived consolidated royal decree 16 December 1981, NUMAC 1982000051. Article 1 lists specific normal activities; PC 124 membership alone is not sufficient. Check complete list including continuation, applicable collective agreements, the authentic publication and later amendments.","Arts. 1, 1bis, 2, 3 and 4 were read in the archived consolidated text (NUMAC 1982000051); archived metadata gives entry into force on 16 January 1982. Art. 3 still refers to the payment 'bedoeld in artikel 1', although since 1 October 1999 art. 1 is the scope article and the payments are in arts. 1bis and 2; the cross-reference is kept as written and not silently corrected. Art. 4 names only the art. 2 payment; whether it also releases the employer from the art. 1bis wage is not stated.","Art. 3 does not govern temporary unemployment for bad weather under art. 50 of the Act of 3 July 1978 or the RVA practice in leaflet E29; those are separate records. Separate workplace safety obligations apply; this proposition does not permit unsafe continuation or autonomous suspension by software. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w14-f865-a and -b, package lp-f865967f4651dfbbe0842294) found the record stated only who decides, without the payment effect of the decision, the second paragraph (discretion over resumption and the duty to stay available for reasonable tasks) and art. 4. Rebuilt from arts. 1, 1bis, 2, 3 and 4 of the decree: title, action, condition (statutory conditions of arts. 1bis and 2 instead of 'bad weather affects work'), exception (art. 4) and timing added; kind changed from definition to obligation (the indicative 'beslist' assigns the decision to the employer or its delegate). The former limitation on unverified applicability was replaced by what was read.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from bad-weather-wages-royal-decree-1981 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit"},{"id":"e2","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt"},{"id":"e3","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft"},{"id":"e4","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat"},{"id":"e5","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij"},{"id":"e6","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e7","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."},{"id":"e8","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"},{"id":"e9","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"(Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>)"},{"id":"e10","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"<KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999>"}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### bad-weather-wages-royal-decree-1981 p-f9dcd3047ed98ece95fd9a82 (context by lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e, lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Tekst
```

### bad-weather-wages-royal-decree-1981 p-5753c1e1abfaa2c7cc0efbff (cited by lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e, lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit:
_ geregeld optrekken van gebouwen door ondernemingen en particulieren voor eigen rekening of voor de verkoop van deze gebouwen;
_ verhuren van materieel aan bouwondernemingen;
_ zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
_ baggerwerken;
_ grondwerken, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand;
_ funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
_ werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
_ metsel- en betonwerk, leggen van riolen en het bouwen van fabrieksschoorstenen;
_ de fabricage en tevens het plaatsen van prefabelementen zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
_ het plaatsen van prefabelementen;
_ werken voor het restaureren, reinigen en wassen van gevels en monumenten;
_ slopings- en slechtingswerken;
_ werken van asfalteren en bitumeren;
_ werken van aanleg en onderhoud van spoorwegen;
_ werken van oprichting van steigers;
_ werken tot geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken en tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming, die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
_ werken van aanlegging van allerlei ondergrondse leidingen zoals watervoorziening, electrische kabels;
_ plaatsen van afsluitingen;
_ het vervoer te water eventueel door één der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
```

### bad-weather-wages-royal-decree-1981 p-dd8beaf8bb54f8208a2d809b (context by lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e, lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
_ voegwerken;
_ dakbedekkingen.
```

### bad-weather-wages-royal-decree-1981 p-5e7e9c625e2bc683e8b5e800 (cited by lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e, lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 2. <KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999> Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt.
```

### bad-weather-wages-royal-decree-1981 p-90bc8687ca550c35b7a6d66a (cited by lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e, lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 3. De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt, welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft.
De in het eerste lid bedoelde personen beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat en de verplichting welke de werkman kan worden opgelegd, zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij.
```

### bad-weather-wages-royal-decree-1981 p-f20c12e46c9d7c8f42ffd19e (cited by lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e, lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 4. De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:
1° de stopzetting van het werk;
2° de hervatting van het werk;
3° het ter beschikking blijven van de werkgever;
4° de vervulling van de in artikel 3, tweede lid, bedoelde taken.
```

### brussels-air-climate-energy-code-2013 p-422b648b7437bca5b4dde184 (context by lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd)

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

### brussels-air-climate-energy-code-2013 p-807c36568b4babb88056e597 (cited by lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd)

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

### brussels-air-climate-energy-code-2013 p-0c134078e3ab195d4a2bb406 (cited by lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd)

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

### brussels-air-climate-energy-code-2013 p-aa20eea70a592a6059ac9fba (context by lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd)

```text
3° op de administratieve boetes ;
4° op de verschuldigde taksen en de opcentiemen of opdeciemen.
Het eventuele saldo wordt terugbetaald aan de persoon aan wie het voertuig toebehoorde.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 9, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-ec80f3dd519626048657ef42 (cited by lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd)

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

### brussels-air-climate-energy-code-2013 p-3d29ee0bf7de0bbc1e997d09 (context by lk-18137dc7-aaf6-4cf4-8864-9fc2143f2efd)

```text
Art. 3.2.24. [1 § 1. De in artikel 3.4.1/1 bedoelde invordering van de boete, de interesten en de vermeerderingen verjaart na vijf jaar, te rekenen vanaf de dag waarop deze vastgelegd werd.
De invordering van de in het kader van de boete te veel ontvangen bedragen, verjaart binnen de vijf jaar, te rekenen vanaf het moment van de betaling van het niet-verschuldigde bedrag.
Indien de gegevens kunnen bijdragen aan het bewijs van een overtreding, zijn de verjaringstermijnen voor de invordering van de administratieve boete, zoals bepaald in dit artikel, van toepassing.
§ 2. Elke rechtsvordering betreffende de vestiging of de invordering van de boete en de vermeerderingen, ingesteld door het Gewest, door de schuldenaar van de boete of door enige andere persoon, schorst de verjaring. De schorsing vangt aan op het ogenblik van de inleidende akte en wordt beëindigd als de gerechtelijke beslissing in kracht van gewijsde is getreden.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 11, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-8ebe76771f44c018cc6fdc8b (context by lk-2c6ed5b4-f27d-4102-8512-fc59d313b443)

```text
Art. 2.4.1.[2 § 1. De gewestelijke [3 en lokale]3 overheden kopen alleen gebouwen met een [3 "zero-energieverbruik" vóór 1 januari 2030 en zero-emissie gebouwen nss 1 januari 2030]3, voor zover dit in overeenstemming is met de kosteneffectiviteit, de economische haalbaarheid, de duurzaamheid in een breder verband, de technische geschiktheid, alsmede met de aanwezigheid van voldoende concurrentie [3 ...]3.]2
[3 De gewestelijke en lokale overheden kunnen van het eerste lid afwijken:
1° als ze binnen zeven jaar energiebesparende werkzaamheden uitvoeren om vóór 1 januari 2030 een "zero-energieverbruik" te bereiken en vanaf 1 januari 2030 de zero-emissie te bereiken;
2° wanneer ze van plan zijn het gebouw door te verkopen zonder het voor hun eigen doeleinden te gebruiken;
3° wanneer het gaat om een beschermd gebouw, een op de bewaarlijst ingeschreven gebouw, een gebouw dat deel uitmaakt van een beschermd(e) of op de bewaarlijst ingeschreven site of geheel, in overeenstemming met de bepalingen van titel V van het BWRO.]3
[2 § 2.]2 [3 De gewestelijke en lokale overheden huren alleen gebouwen met een "zero-energieverbruik" vóór 1 januari 2030 en zero-emissie gebouwen nss 1 januari 2030, voor zover dit in overeenstemming is met de kosteneffectiviteit en de technische geschiktheid, alsmede met de aanwezigheid van voldoende concurrentie.
De gewestelijke en lokale overheden kunnen van het eerste lid afwijken:
1° indien de huurovereenkomst als doel heeft binnen zeven jaar energiebesparende werkzaamheden uit te voeren om vóór 1 januari 2030 dit "zero-energieverbruik" te bereiken en vanaf 1 januari 2030 de zero-emissie te bereiken;
2° wanneer het gaat om een beschermd gebouw, een op de bewaarlijst ingeschreven gebouw, een gebouw dat deel uitmaakt van een beschermd(e) of op de bewaarlijst ingeschreven site of geheel, in overeenstemming met de bepalingen van titel V van het BWRO.
Deze paragraaf is van toepassing op huurovereenkomsten die na de inwerkingtreding van deze paragraaf worden gesloten]3.
[3 § 3. De naleving van het vereiste energieprestatieniveau wordt gecontroleerd door middel van de EPB-certificaten.]3
----------
(1)<ORD 2015-12-18/51, art. 6, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2015-12-18/51, art. 7, 004; Inwerkingtreding : 23-01-2016>
(3)<ORD 2024-03-07/16, art. 47, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-e68e9180300eee005e8492eb (cited by lk-2c6ed5b4-f27d-4102-8512-fc59d313b443)

```text
Art. 2.4.2.§ 1. De Regering neemt de nodige maatregelen opdat [1 de gebouwen die behoren tot de overheden of]1 die worden gebruikt of bestemd zijn om door de overheden te worden gebruikt een voorbeeldrol zouden spelen op het vlak van energie- en milieuprestatie.
Hiertoe legt zij, voor de in het vorig lid bedoelde gebouwen, strengere EPB-eisen op dan die welke krachtens artikel 2.2.3 van onderhavig Wetboek van toepassing zijn voor de overige gebouwen [1 ...]1.
[1 In afwijking van artikel 2.2.3, § 2, voldoen de EPB-eenheden in de gebouwencategorie van bijlage 2.1, 5, a), en die toebehoren aan een openbaar vastgoedbeheerder minstens aan een primair energieverbruik dat lager ligt of gelijk is aan 150 kWh/m2 per jaar in 2040.
Onverminderd het derde lid, voldoen alle in dat lid bedoelde EPB-eenheden, met uitzondering van EPB-eenheden die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst, die behoren tot dezelfde openbaar vastgoedbeheerder, aan een minimaal primair energieverbruik van minder dan of gelijk aan 100 kWh/m2 per jaar in 2040.]1
§ 2. Zodra het beoordelingssysteem van de energie- en milieukwaliteit van de gebouwen bedoeld in artikel 2.2.19 van onderhavig Wetboek ingevoerd is, zal de Regering de energie- en milieuvereisten [1 op basis van dat beoordelingssysteem bepalen]1 van de nieuwe [1 , met nieuw gelijkgestelde gebouwen of]1 die zwaar gerenoveerd worden of door overheden gebruikt zullen worden op basis van dat beoordelingssysteem bepalen.
§ 3. Wanneer de persoon voor wiens rekening de werken worden uitgevoerd een openbaar bestuur is, beantwoorden de nieuwe EPB-eenheden vanaf 1 januari 2019 aan de EPB-eisen van " zero energieverbruik ".
[1 Vanaf 31 december 2026 moeten nieuwe EPB-eenheden die toebehoren aan de overheden, of worden gebruikt door één of meerdere overheden of daarvoor zijn bestemd, voldoen aan de EPB-eisen zero-emissie en met passende productiesystemen van zonne-energie zijn uitgerust.]1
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

### bad-weather-wages-royal-decree-1981 p-1c438d3f4110a625f0872ad3 (cited by lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 1bis. (Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>) In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten.
```

### bad-weather-wages-royal-decree-1981 p-8f2e3f52dbab2158457bad7f (context by lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 5. Het koninklijk besluit van 27 december 1963 betreffende de bezoldiging van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, wordt opgeheven.
```

### brussels-air-climate-energy-code-2013 p-5bce9dee6506e5425770c6ca (context by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

```text
(1)<ORD 2021-06-17/10, art. 17, 012; Inwerkingtreding : 05-07-2021>
```

### brussels-air-climate-energy-code-2013 p-483b83aea2c3bb683c206722 (cited by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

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

### brussels-air-climate-energy-code-2013 p-3f1e6a806880c00e6b194740 (context by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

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

### brussels-air-climate-energy-code-2013 p-9ee1ef4f2da877d54fb5c987 (cited by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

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

### brussels-air-climate-energy-code-2013 p-0a18e3c4040fc7d363f5d4ae (context by lk-3be68494-db6f-409b-9a07-a5350f23ec74)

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

### brussels-air-climate-energy-code-2013 p-d0985d6a6d45769ab225a70a (context by lk-3e52295f-bad5-4b35-a642-dae67f0ab972)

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

### brussels-air-climate-energy-code-2013 p-26e2a4273e7da018681731d0 (cited by lk-3e52295f-bad5-4b35-a642-dae67f0ab972)

```text
Art. 2.2.1.Onderhavig hoofdstuk is van toepassing op alle EPB-eenheden van een gebouw waarin energie wordt gebruikt om het binnenklimaat te regelen, met uitzondering van :
1° de [3 bestaande]3 lokalen gebruikt als erkende plaatsen voor erediensten en zedenleer;
2° [1 [2 EPB-eenheden bestemd voor landbouw-, industriële of artisanale activiteiten of bestemd voor opslag, bewaring]2, wanneer deze [2 EPB-eenheden een lage energiebehoefte]2 hebben, zoals gedefinieerd door de Regering;]1
[1 3°]1 [2 ...]2
[1 4°]1 de alleenstaande gebouwen met een [3 bruto]3 oppervlakte van minder dan 50 m2 tenzij ze een EPB-eenheid bevatten die als wooneenheid wordt bestemd;
[1 5°]1 de voorlopige constructies vergund voor een gebruiksduur van twee jaar of minder;
[1 6°]1 de residentiële gebouwen die worden gebruikt of bestemd zijn om voor minder dan vier maanden per jaar buiten de winterperiode te worden gebruikt.
----------
(1)<ORD 2015-12-18/51, art. 4, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 5, 007; Inwerkingtreding : 01-01-2019>
(3)<ORD 2024-03-07/16, art. 12, 017; Inwerkingtreding : 01-04-2024>
Afdeling 2. - Berekeningsmethodes
```

### brussels-air-climate-energy-code-2013 p-1dfd44d16140fb54ded6604c (context by lk-3e52295f-bad5-4b35-a642-dae67f0ab972)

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

### brussels-air-climate-energy-code-2013 p-3f280159fd7fe29e7918fafd (context by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059, lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 3.2.15.Bij overschrijding van één of meer alarmdrempels, wordt het persbericht gepubliceerd in twee Nederlandstalige kranten en in twee Franstalige kranten die in het Gewest worden verspreid en officieel op radio en televisie aangekondigd op een uur met grote luister- en kijkdichtheid. Dat bericht wordt ook gepubliceerd op de internetsite van [1 Leefmilieu Brussel]1.
Bovendien kan [1 Leefmilieu Brussel]1 de Regering bijkomende informatiemaatregelen voorstellen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
HOOFDSTUK 8. - Lage-emissiezones
```

### brussels-air-climate-energy-code-2013 p-6cd7c4fe494b046fb665204e (cited by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059, lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 3.2.16.[1 § 1. De Regering bepaalt één of meerdere lage-emissiezones op het grondgebied van het Brussels Hoofdstedelijk Gewest die permanent van toepassing is (zijn) om de luchtkwaliteit te verbeteren.
§ 2. De beperking van het toegangsrecht van voertuigen tot de lage-emissiezone(s) wordt verbonden aan de emissies van luchtverontreinigende stoffen van het gemotoriseerde voertuig, zoals [2 , onder voorbehoud van de toepassing van paragraaf 6,]2 bepaald door de Regering.
De Regering kan voorts afwijkingen definiëren op de beperking van het toegangsrecht tot de lage-emissiezone(s) in functie van de aard, het type, het gebruik van het betreffende motorvoertuig, socio-economische criteria, evenals in geval van uitzonderlijke situaties welke beperkt zijn in de tijd.
De Regering bepaalt de procedure voor de toekenning van de afwijkingen en stelt de statutaire of contractuele ambtenaren aan die deze zullen toekennen.
Onverminderd de registratie zoals bedoeld in § 3, dienen bepaalde door de Regering te bepalen types van voertuigen geregistreerd te worden om toegang te krijgen tot de LEZ.
De Regering bepaalt de voorwaarden van de registratie.
§ 3. Elk voertuig dat niet is geregistreerd in het repertorium van de voertuigen zoals vermeld in de artikelen 6 tot en met 9 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen, moet voorafgaandelijk geregistreerd worden om toegang te verkrijgen tot de lage-emissiezone(s).
De Regering bepaalt de voorwaarden van de registratie.
§ 4. Het plaatsen van verkeerstekens die de lage-emissiezone(s) aangeven, met name de verkeerstekens F117 en F118, bedoeld in artikel 71.2 van de Wegcode, gebeurt overeenkomstig de bepalingen van de ordonnantie van 3 april 2014 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens.
§ 5. De Regering kan een systeem van tijdelijke toegang tot de lage-emissiezone(s) tegen betaling invoeren.
De Regering :
1° legt de modaliteiten van dit systeem vast en legt de procedure voor aanvraag, toekenning en betaling van deze tijdelijke toegang tegen betaling vast ;
2° bepaalt desgevallend het bedrag van de retributie die voor deze toegang verschuldigd is.]1
[2 § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na 1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026:
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7.]2
----------
(1)<ORD 2017-12-07/03, art. 3, 006; Inwerkingtreding : 01-01-2018>
(2)<ORD 2024-10-17/01, art. 2, 019; Inwerkingtreding : 01-01-2025>
(3)<ORD 2025-03-21/05, art. 2, 018; Inwerkingtreding : 01-01-2025>
```

### brussels-air-climate-energy-code-2013 p-7777280b50433a5dd41eb87e (context by lk-5816b11a-212f-4dc1-9fce-b03d1ef44059, lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 3.2.17.[1 § 1. De uitvoering van de bepalingen van dit hoofdstuk en zijn uitvoeringsbesluiten, met uitzondering van artikel 3.2.27, en van artikel 3.4.1/1, leidt tot de verwerking van persoonsgegevens door de dienst, die optreedt als verwerkingsverantwoordelijke in de zin van artikel 4,7), van de AVG, die door de Regering is aangewezen voor de uitvoering van de in artikel 3.2.16 bedoelde taken.
Deze verwerking van persoonsgegevens streeft de volgende doeleinden na:
1° het verlenen van afwijkingen op de door de Regering met toepassing van artikel 3.2.16, § 2, tweede lid, vastgestelde beperkingen van het toegangsrecht;
2° de registratie van motorvoertuigen bedoeld in artikel 3.2.16, § 3;
3° het verlenen van tijdelijke toegang tegen betaling bepaald door de Regering met toepassing van artikel 3.4.16, § 5;
4° het toezicht op de naleving van de door de Regering krachtens artikel 3.2.16, § 1, vastgestelde beperkingen inzake de toegang tot lage-emissiezones en, in geval van niet-naleving, het bestraffen van de niet-naleving van deze beperkingen overeenkomstig artikel 3.4.1/1;
5° het toezicht op de naleving van de registratie van motorvoertuigen bedoeld in artikel 3.2.16, § 3, en, in voorkomend geval, het bestraffen van de niet-naleving van deze verplichting overeenkomstig artikel 3.1.1/1, § 6;
6° het uitvoeren van statistische en wetenschappelijke onderzoeken om de effecten van de invoering van de lage-emissiezones op de luchtkwaliteit in het Brussels Hoofdstedelijk Gewest te analyseren.
§ 2. De categorieën van persoonsgegevens waarop de in paragraaf 1 bedoelde verwerking betrekking heeft en de categorieën van betrokkenen op wie deze verwerking betrekking heeft, zijn:
1° met het oog op de toekenning van afwijkingen die door de Regering zijn bepaald in toepassing van artikel 3.2.16, § 2, tweede lid:
a) de identificatiegegevens van de persoon die de afwijkingsaanvraag indient, van de nummerplaathouder van het motorvoertuig waarop de afwijkingsaanvraag betrekking heeft en, in voorkomend geval, de identificatiegegevens van de persoon wiens situatie in aanmerking wordt genomen voor het verlenen van de afwijking, met inbegrip van het identificatienummer van het Rijksregister bedoeld in artikel 2, § 3, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen en het identificatienummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
b) de nummerplaat en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld in uitvoering van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig dat het voorwerp vormt van de afwijkingsaanvraag alsmede, indien de door de Regering vastgestelde afwijking daarmee rekening houdt, de bewijzen van het gebruik van het motorvoertuig of van de bijzondere aanpassingen die aan het motorvoertuig zijn aangebracht;
c) de gegevens die nodig zijn voor de verificatie van de situatie van de betrokkene die in aanmerking wordt genomen voor het verlenen van de afwijking, met inbegrip van gegevens over gezondheid in de zin van artikel 4, 15) van de AVG, die verband houden met een bijzondere, door de bevoegde overheidsinstantie erkende, toestand van kwetsbaarheid of lichamelijke of mentale beperking, wanneer de door de Regering vastgestelde afwijking rekening houdt met dergelijke omstandigheden;
2° voor de registratie van voertuigen als bedoeld in artikel 3.2.16, § 3:
a) de identificatiegegevens van de persoon die de inschrijving van het motorvoertuig verricht en de identificatiegegevens van de nummerplaathouder van het motorvoertuig dat het voorwerp uitmaakt van de registratie;
b) de nummerplaat van het motorvoertuig en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld overeenkomstig artikel 3.2.16, § 2, eerste lid, van het motorvoertuig dat het voorwerp uitmaakt van de registratie;
3° voor het verlenen van tijdelijke toegang tegen betaling in uitvoering van artikel 3.2.16, § 5:
a) de identificatiegegevens van de persoon die de aanvraag van tijdelijke toegang tegen betaling heeft ingediend;
b) de nummerplaat van het motorvoertuig en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld met toepassing van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig waarvoor tijdelijke toegang tegen betaling wordt gevraagd;
4° met het oog op de controle op de naleving van de toegangsbeperkingen tot lage-emissiezones die de Regering met toepassing van artikel 3.2.16, § 1, heeft vastgelegd en op de naleving van de verplichting tot registratie van de voertuigen bedoeld in artikel 3.2.16, § 3:
```

### constitutional-court-2025-174 p-2958b4db38b046a869fd0928 (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
die studie zijn er doelgroepen die kunnen worden afgebakend, met dien verstande dat « in het
Brussels Gewest […] 5,7 % van de gedepriveerde huishoudens een auto [bezit] » (ibid., p. 45).
Rekening houdend met hetgeen in B.8.2 is vermeld, kan de aangevoerde hoogdringendheid,
namelijk de zeer korte tijdspanne tussen de verkiezingen van 2024 en de datum van
1 januari 2025, op zich niet volstaan om de ontstentenis van specifieke
begeleidingsmaatregelen te verantwoorden.
Een groot aantal personen kan dus, als gevolg van de bestreden veralgemeende maatregel,
verontreinigende stoffen blijven uitstoten die in de eerste plaats de personen zullen treffen die
de maatregel evenwel beoogt te beschermen. In dat opzicht kan de loutere opeenvolging van
gezondheids-, energie- en inflatiecrisissen niet zulk een onevenredige weerslag van de
doorgevoerde wijziging verantwoorden. Ook de verwijzing naar het draagvlak bij de bevolking
kan geen verantwoording bieden voor een maatregel die afbreuk doet aan de rechten van een
bepaalde bevolkingscategorie.
ECLI:BE:GHCC:2025:ARR.174
22
B.8.4. Rekening houdend met die elementen, kan het argument dat is afgeleid uit de
bescherming van de gezinnen met een laag inkomen, de aanzienlijke achteruitgang van het
beschermingsniveau van het recht op gezondheid en van het recht op een gezond leefmilieu die
de bestreden veralgemeende maatregel met zich meebrengt, niet verantwoorden.
B.9. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
```

### constitutional-court-2025-174 p-e6ab5d3f1932a75eddede661 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
met name van de context van het daar bestaande drukke wegverkeer, en bij ontstentenis van
een verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu niet verantwoorden. Het is overigens niet aangetoond dat het niet uitstellen
van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een economische
afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van pendelaars
zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt getroffen,
doet daaraan geen afbreuk.
B.10. Het enige middel is gegrond.
ECLI:BE:GHCC:2025:ARR.174
23
Om die redenen,
het Hof
vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025
« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 december 2025.
```

### constitutional-court-2025-174 p-f8b0173257b0f9dd44e7abae (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
De griffier, De voorzitter,
Frank Meersschaut Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.174
```

### constitutional-court-2025-174 p-65a3e5b300cb4a38a3d961ec (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025 ».
Niettegenstaande de bewoordingen van de voormelde ordonnantie blijkt uit de lezing van
```

### constitutional-court-2025-174 p-dd1f8558cdecd411b99ba9a9 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd
doorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-
emissiezone.
B.1.5. Met toepassing van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing
zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van
30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025.
B.1.6. De bestreden ordonnantie van het Brusselse Hoofdstedelijke Gewest van
21 maart 2025 « tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in
de lage-emissiezone tot 31 december 2026 » (hierna : de ordonnantie van 21 maart 2025)
bepaalt :
ECLI:BE:GHCC:2025:ARR.174
13
« Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing wordt paragraaf 6, ingevoegd bij de
ordonnantie van 17 oktober 2024, vervangen als volgt :
‘ § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na
1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke
Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn
toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026 :
```

### constitutional-court-2025-174 p-395aca3b886c5ccf844cb3b5 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II,
Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een
dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of
aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7. ’.
```

### constitutional-court-2025-174 p-ee1cc3c310caaa96f0602bce (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 3. Deze ordonnantie heeft uitwerking met ingang van 1 januari 2025 ».
B.2.1. De parlementaire voorbereiding van de bestreden ordonnantie vermeldt :
« Door de goedkeuring van de ordonnantie van 17 oktober 2024 die ertoe strekt de
uitvoeringsdatum van de volgende fase van de lage-emissiezone (LEZ) vast te stellen op
1 januari 2027, heeft het parlement reeds de wens geuit om de inwerkingtreding van de nieuwe
fase van de lage-emissiezone uit te stellen.
Deze ordonnantie voegde met name een zesde paragraaf toe aan artikel 3.2.16 van het
BWLKE [Brussels Wetboek van Lucht, Klimaat en Energiebeheersing], die tot doel had om de
inwerkingtreding van de volgende fase van de LEZ uit te stellen van 1 januari 2025 naar
1 januari 2027.
Het is evenwel gebleken dat deze nieuwe zesde paragraaf van artikel 3.2.16 van het
BWLKE die intentie, vanuit juridisch oogpunt, niet duidelijk genoeg vertaalde.
Om alle twijfels of interpretaties met betrekking tot het uitstel van de volgende fase van de
LEZ te voorkomen en om de in de pers aangekondigde gerechtelijke betwistingen hieromtrent
te voorkomen, wordt artikel 3.2.16, § 6, van het BWLKE aangepast.
Deze aanpassing zal, met terugwerkende kracht, in werking treden op 1 januari 2025, de
datum van de inwerkingtreding van de ordonnantie van 17 oktober 2024 die ertoe strekt de
uitvoeringsdatum van de volgende fase van de lage-emissiezone (LEZ) vast te stellen op
1 januari 2027.
De wil van de wetgever om de volgende fase van de LEZ uit te stellen werd duidelijk
```

### constitutional-court-2025-174 p-2352f17391c74f369ea3e84b (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
uitgedrukt in de voorbereidende werkzaamheden en deze werd ook via de pers aangekondigd
op het moment van de goedkeuring van deze ordonnantie. Het is ook op deze manier dat de
betrokken administraties de ordonnantie hebben geïnterpreteerd. Zij zijn overgegaan tot de
aanpassing van hun communicatie, gedrag en planning. Ook de burgers werden in die zin
geïnformeerd.
ECLI:BE:GHCC:2025:ARR.174
14
Dit voorstel van ordonnantie beoogt dan ook om de rechtszekerheid te garanderen vanaf
1 januari 2025 » (Parl. St., Brussels Hoofdstedelijk Parlement, 2024-2025, A-79/1, p. 2).
B.2.2. In haar advies nr. 77.511/1 van 28 februari 2025 heeft de afdeling wetgeving van
de Raad van State opgemerkt :
« Zelfs wanneer men zich op het standpunt zou stellen dat het relevante tijdstip voor het
beoordelen van de standstill-verplichting zich zou situeren bij de aanname van de ordonnantie
van 17 oktober 2024, mag, anders dan lijkt te worden aangevoerd in de toelichting bij het
voorstel dat daartoe leidde, uit het feit dat de uitgestelde beperkingen nog niet van toepassing
waren, niet worden afgeleid dat er geen achteruitgang in het beschermingsniveau zou kunnen
zijn. Teneinde de inachtneming van de in artikel 23 van de Grondwet vervatte standstill-
verplichting te toetsen, dient rekening te worden gehouden met de eventuele achteruitgang die
zou worden waargenomen tussen het waarborgniveau dat werd geboden door de regelgeving
vóór de wijzigingen en het waarborgniveau dat wordt geboden na diezelfde wijzigingen. Het
```

### constitutional-court-2025-174 p-b06b278a6ec3e1c84b592d2f (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
B.1.3. Dat besluit werd vervolgens gewijzigd bij het besluit van de Brusselse
Hoofdstedelijke Regering van 30 juni 2022 « tot wijziging van het besluit van de Brusselse
Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-
emissiezone gericht op de invoering van de criteria voor 2025-2036 » (hierna : het besluit van
30 juni 2022), waarin een preciezer tijdschema wordt bepaald, vastgesteld in een tabel voor de
jaren 2025, 2028, 2030, 2035 en 2036.
B.1.4. Op 17 oktober 2024 werd de ordonnantie van het Brusselse Hoofdstedelijke Gewest
« [die] ertoe strekt de uitvoeringsdatum van de volgende fase van de lage-emissiezone (LEZ)
vast te stellen op 1 januari 2027 » (hierna : de ordonnantie van 17 oktober 2024) aangenomen.
Die bepaalt :
ECLI:BE:GHCC:2025:ARR.174
12
« Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing, ingevoegd bij de ordonnantie van
7 december 2017, worden de volgende wijzigingen aangebracht :
1° in paragraaf 2, eerste lid, worden de woorden ‘ , onder voorbehoud van de toepassing
van paragraaf 6, ’ ingevoegd tussen het woord ‘ zoals ’ en de woorden ‘ bepaald door de
Regering. ’;
2° het artikel wordt aangevuld met een paragraaf 6, luidende :
‘ § 6. Motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II,
```

### constitutional-court-2025-174 p-9b5076e86c4bd51c7f930729 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II et N1-III, N2, N3, L1, L2, L3,
L4, L5, L6 en L7 die beantwoorden aan de normen bedoeld in [artikel] 5, § 1, 3°, derde kolom
van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die
beantwoorden aan hogere normen, zijn toegelaten tot de lage-emissiezone tot en met
31 december 2026.
Elke titularis van de nummerplaat van het motorvoertuig dat in de voormelde periode in de
lage-emissiezone rijdt en door middel van nummer-plaatherkenning geïdentificeerd wordt,
wordt in kennis gesteld van de datum waarop het motorvoertuig niet meer toegelaten is in de
lage-emissiezone, de gevolgen van het rijden met een niet-toegelaten motorvoertuig na deze
datum in de lage-emissiezone en de voorziene begeleidende maatregelen. De Regering kan de
vorm en de inhoud van de kennisgeving nader bepalen. ’.
```

### constitutional-court-special-act-1989-01-06 p-8c2195896ca316d073d7f76a (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 7. De verzoekende partij voegt bij haar verzoekschrift een afschrift van de wet, het decreet of de in (artikel 134 van de Grondwet) bedoelde regel waartegen het beroep gericht is, en, in voorkomend geval, van de bijlagen ervan. <W 2003-03-09/47, art. 27, 006; Inwerkingtreding : 21-04-2003>
Indien het beroep wordt ingesteld door de Ministerraad, door de Executieve van een Gemeenschap of een Gewest of door de voorzitter van een wetgevende vergadering, voegt de verzoekende partij daarenboven bij haar verzoekschrift een voor eensluidend verklaard afschrift van de beslissing waarbij zij besloten heeft het beroep in te stellen.
Indien een rechtspersoon het beroep instelt of in het geding tussenkomt, legt deze partij, op het eerste verzoek, het bewijs voor, (van de beslissing om het beroep in te stellen of voort te zetten of om tussen te komen en, wanneer haar statuten moeten worden bekendgemaakt in de bijlagen bij het Belgisch Staatsblad, een kopie van die bekendmaking). <W 2003-03-09/47, art. 4, 006; Inwerkingtreding : 21-04-2003>
```

### constitutional-court-special-act-1989-01-06 p-c3615120f92e2778333bf984 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 8.Indien het beroep gegrond is, vernietigt het [1 Grondwettelijk Hof]1 geheel of ten dele de wet, het decreet of de in (artikel 134 van de Grondwet) bedoelde regel waartegen het beroep is gericht. <W 2003-03-09/47, art. 27, 006; Inwerkingtreding : 21-04-2003>
[2 Indien het Hof een decreet of een in artikel 134 van de Grondwet bedoelde regel, die overeenkomstig artikel 92bis/1 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen werd aangenomen, geheel of gedeeltelijk vernietigt, vernietigt het ook de overeenstemmende bepalingen die in het decreet of de decreten, of de regel of regels als bedoeld in artikel 134 van de Grondwet, voorkomen die gelijktijdig werd(en) aangenomen.]2
Zo het Hof dit nodig oordeelt, wijst het, bij wege van algemene beschikking, die gevolgen van de vernietigde bepalingen aan welke als gehandhaafd moeten worden beschouwd of voorlopig gehandhaafd worden voor de termijn die het vaststelt.
----------
(1)<W 2010-02-21/01, art. 9, 009; Inwerkingtreding : 08-03-2010>
(2)<W 2014-01-06/52, art. 4, 010; Inwerkingtreding : 10-02-2014>
Afdeling II. - Gevolgen van de vernietigingsarresten.
```

### constitutional-court-special-act-1989-01-06 p-5e8ce41780f34ff015886051 (cited by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 9. § 1. De door het [1 Grondwettelijk Hof]1 gewezen vernietigingsarresten hebben een absoluut gezag van gewijsde vanaf hun bekendmaking in het Belgisch Staatsblad.
§ 2. De door het [1 Grondwettelijk Hof]1 gewezen arresten waarbij beroepen tot vernietiging verworpen worden, zijn bindend voor de rechtscolleges wat de door die arresten beslechte rechtspunten betreft.
----------
(1)<W 2010-02-21/01, art. 10, 009; Inwerkingtreding : 08-03-2010>
```

### constitutional-court-special-act-1989-01-06 p-ba12bfa95c182f776ff21336 (context by lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194)

```text
Art. 10.De in kracht van gewijsde gegane beslissing van een strafgerecht kan, in zoverre zij gegrond is op een bepaling van een wet, een decreet of een in (artikel 134 van de Grondwet) bedoelde regel die vervolgens door het [1 Grondwettelijk Hof]1 is vernietigd, of op een verordening ter uitvoering van zodanige wet, decreet of in (artikel 134 van de Grondwet) bedoelde regel, geheel of ten dele worden ingetrokken door het gerecht dat die beslissing heeft gewezen. <W 2003-03-09/47, art. 27, 006; Inwerkingtreding : 21-04-2003>
----------
(1)<W 2010-02-21/01, art. 11, 009; Inwerkingtreding : 08-03-2010>
```

